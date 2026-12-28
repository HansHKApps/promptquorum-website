import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/mac-mini-m4-local-llm-overview-hero-en.webp',
    title: 'Is the Mac Mini M4 Good for Local LLMs in 2026?',
    seoTitle: 'Mac Mini M4 for Local LLMs: 16GB vs 24GB vs 48GB Guide 2026',
    metaDescription: 'Mac Mini M4 for local LLMs: 16GB fits 7-8B models, 24GB is the sweet spot for 14B, 48GB (M4 Pro) reaches 32B class. Apple announced a new M6/M5 Pro generation Aug 25, 2026 — compare before buying.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    last_full_refresh: '2026-12-13',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-13',
    current_models_mentioned: ['qwen3', 'qwen3.6', 'qwen2.5'],
    current_hardware_mentioned: ['Mac Mini M4', 'Mac Mini M4 Pro', 'Mac Mini M6', 'Mac Mini M5 Pro'],
    educationalLevel: 'Intermediate',
    audience: 'Buyers considering a Mac Mini M4 to run LLMs locally',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/local-llms/best-mini-pcs-local-llm',
    siblingBites: ['best-mini-pc-for-local-llm', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5 min read',
    leadAnswerBlock:
      'Yes, the Mac Mini M4 still handles local LLMs well if you find one at a clear discount. Apple\'s store now lists only M6 and M5 Pro models, so an M4 is remaining stock, refurbished or used. Buy 24GB for room for 14B-class models: memory cannot be upgraded. The M4 offers 16, 24 or 32GB, the M4 Pro 24, 48 or 64GB.',
    toc: [
      { label: 'Quick Answer', anchor: '#quick-answer' },
      { label: 'Best Configuration', anchor: '#best-pick' },
      { label: '16GB vs 24GB vs 48GB', anchor: '#memory-tiers' },
      { label: 'M4 vs M4 Pro', anchor: '#m4-vs-pro' },
      { label: 'What About the Newer Mac Mini?', anchor: '#newer-gen' },
      { label: 'Local LLM Software', anchor: '#software' },
      { label: 'Is It Right for You?', anchor: '#right-for-you' },
      { label: 'Bottom Line', anchor: '#bottom-line' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'Related Reading', anchor: '#related' },
    ],
    intro:
      'The Mac Mini M4 uses unified memory: one pool of RAM serves both CPU and GPU, so there is no separate VRAM pool like on a discrete-GPU mini PC. Two questions matter: which memory tier to buy, and whether to buy the M6 or M5 Pro Mac mini (on sale since September 22, 2026) instead.',
    quickAnswerTop: {
      en: {
        question: 'Is the Mac Mini M4 good for running local LLMs in 2026?',
        answer: 'Yes, for compact local-LLM use at a good price. Apple has replaced the M4 with M6 and M5 Pro models, so buy an M4 only at a clear discount. Good value: 24GB of unified memory. For anything past 14B-class models, put memory before CPU speed.',
        bullets: [
          'Base M4 (16GB) runs 7-8B models with about 8GB left after the 8GB macOS reserve; 24GB (about 16GB left) gives real headroom for 14B models.',
          'Main advantage: unified memory shared between CPU and GPU — no separate VRAM ceiling.',
          'Main disadvantage: memory is fixed at purchase and cannot be upgraded later.',
          'Works out of the box with Ollama, LM Studio, and MLX via Apple Metal — no driver setup.',
          'The M6 and M5 Pro Mac mini went on sale September 22, 2026 (M6 from $899, M5 Pro from $1,699). Compare before buying an M4.',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.com/s?k=Mac+Mini+M4+16GB',
        productName: 'Apple Mac Mini M4 16GB',
        productCategory: 'mini-pc',
        priceRange: 'Check current price',
        label: 'Check Mac Mini M4 16GB price',
      },
      {
        url: 'https://www.amazon.com/s?k=Mac+Mini+M4+24GB',
        productName: 'Apple Mac Mini M4 24GB',
        productCategory: 'mini-pc',
        priceRange: 'Check current price',
        label: 'Check Mac Mini M4 24GB price',
      },
      {
        url: 'https://www.amazon.com/s?k=Mac+Mini+M4+Pro+24GB',
        productName: 'Apple Mac Mini M4 Pro 24GB',
        productCategory: 'mini-pc',
        priceRange: 'Check current price',
        label: 'Check Mac Mini M4 Pro price',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Best value: Mac Mini M4 with 24GB unified memory — comfortably fits 7-8B models with real headroom for 14B at Q4.',
          'Budget option: base M4 16GB if you only plan to run 7-8B models and want the lowest entry price.',
          'Larger models: the M4 Pro goes to 48GB or 64GB and runs 30B-class models at Q4; a discrete NVIDIA GPU is often faster if the model fits in its VRAM.',
          'Supported software: Ollama, LM Studio, and MLX all run natively via Apple Metal — no CUDA setup.',
          'Memory is not upgradeable after purchase — buy for the largest model you expect to run, not just today\'s needs.',
          'Apple replaced the M4 line: the M6 Mac mini (from $899) and M5 Pro Mac mini (from $1,699) have been on sale since September 22, 2026.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Best Configuration for Local LLMs',
        content: [
          '<strong>The Mac Mini M4 with 24GB of unified memory is the target configuration for local LLMs — if it is priced well below the newer M6 generation.</strong> 24GB comfortably runs 7-8B models and leaves headroom for most 14B models at Q4 quantization, plus context window and OS overhead.',
          'Buy this if: you mainly run 7B-14B models, want Ollama or LM Studio without driver setup, and the M4 24GB you find is clearly cheaper than the M6 Mac mini (from $899 with 16GB).',
          'Skip this if: you plan to run 30B+ models regularly (get 48GB or 64GB, or a discrete NVIDIA GPU), or the M4 offer is not clearly cheaper than the new models.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M4+24GB',
            productName: 'Apple Mac Mini M4 24GB',
            productCategory: 'mini-pc',
            priceRange: 'Check current price',
            label: 'Check Mac Mini M4 24GB price',
          },
        ],
      },
      memoryTiers: {
        id: 'memory-tiers',
        title: '16GB vs 24GB vs 48GB: Which Memory Tier Fits Your Models',
        content: [
          '<strong>Buy the memory you expect to need — it is not upgradeable after purchase on Apple Silicon.</strong> The numbers below are approximate Q4-quantization footprints; actual usable headroom depends on context length, quantization level, and runtime overhead, so leave a margin rather than buying exactly to the edge.',
          'The M4 is sold with 16, 24 or 32GB at 120GB/s memory bandwidth; the M4 Pro with 24, 48 or 64GB at 273GB/s. The model sizes in the table are [Ollama](https://ollama.com/library/qwen3/tags) download sizes, not tests: PromptQuorum has not tested them on these Macs.',
        ],
        columns: ['Memory', 'Fits comfortably', 'Example model (Ollama)', 'Best for'],
        rows: [
          { 'Memory': '16GB (M4)', 'Fits comfortably': '7-8B models (Q4)', 'Example model (Ollama)': 'qwen3:8b (5.2 GB)', 'Best for': 'Lowest price, one small model' },
          { 'Memory': '24GB (M4, M4 Pro)', 'Fits comfortably': '7-8B with headroom, most 14B', 'Example model (Ollama)': 'qwen3:14b (9.3 GB)', 'Best for': 'Recommended tier' },
          { 'Memory': '32GB (M4)', 'Fits comfortably': '14B with headroom, about 27B', 'Example model (Ollama)': 'qwen3.6:27b (18 GB)', 'Best for': 'Larger models on the base chip' },
          { 'Memory': '48GB (M4 Pro)', 'Fits comfortably': '30-35B (Q4)', 'Example model (Ollama)': 'qwen3.6:35b (23 GB)', 'Best for': 'Room for long context' },
          { 'Memory': '64GB (M4 Pro)', 'Fits comfortably': '30-35B with long context', 'Example model (Ollama)': 'qwen3.6:35b (23 GB)', 'Best for': 'Largest Mac mini M4 tier' },
        ],
      },
      m4VsPro: {
        id: 'm4-vs-pro',
        title: 'Mac Mini M4 vs. M4 Pro',
        content: [
          '<strong>The base M4 is the value pick; the M4 Pro adds a faster GPU, more than double the memory bandwidth and the 48GB and 64GB tiers.</strong> The M4 comes with 16, 24 or 32GB (120GB/s), the M4 Pro with 24, 48 or 64GB (273GB/s). Both exist with 24GB, so check which chip a listing has.',
          'Choose the base M4 if your budget is tight and you stay in the 7-14B range. Choose the M4 Pro if you want faster token generation or 30B-class models.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M4+16GB',
            productName: 'Apple Mac Mini M4 16GB',
            productCategory: 'mini-pc',
            priceRange: 'Check current price',
            label: 'Check base M4 price',
          },
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M4+Pro+24GB',
            productName: 'Apple Mac Mini M4 Pro 24GB',
            productCategory: 'mini-pc',
            priceRange: 'Check current price',
            label: 'Check M4 Pro price',
          },
        ],
      },
      newerGen: {
        id: 'newer-gen',
        title: 'What About the Newer Mac Mini?',
        content: [
          '<strong>Apple\'s new Mac mini with M6 and M5 Pro has been on sale since September 22, 2026, from $899 and $1,699 in the US.</strong> The M6 takes 16, 24 or 32GB (153GB/s with 16GB, 170GB/s above), the M5 Pro 24, 48 or 64GB (307GB/s). Apple claims the M6 processes LLM prompts up to 4.8x faster than the M4 in LM Studio.',
          'The Japanese site [Gorime tested an M5 Pro Mac mini with 24GB](https://gori.me/?p=170492) in Ollama: about 56 tokens/s with qwen2.5 7B, 30 with 14B and under 2 with 32B, which swapped to disk. Memory size, not only the chip, sets the model limit. PromptQuorum has not tested this.',
          'Do not buy an M4 just because it is older. Compare the offer price with the M6 and M5 Pro prices; if the gap is small, the newer chip is usually the better buy.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.apple.com/shop/buy-mac/mac-mini',
            productName: 'Apple Mac Mini (current lineup)',
            productCategory: 'mini-pc',
            priceRange: 'From $899 (M6) / $1,699 (M5 Pro)',
            label: 'Compare current Mac mini prices on Apple.com',
          },
        ],
      },
      software: {
        id: 'software',
        title: 'Local LLM Software: Ollama, LM Studio, MLX',
        content: [
          'Ollama, LM Studio, and Apple\'s own MLX framework all run natively on Apple Silicon via Metal GPU acceleration — no separate VRAM pool to configure and no CUDA drivers to install.',
          'The typical flow: install Ollama or LM Studio, download a model and run it; Metal acceleration is automatic. MLX is Apple\'s own framework for users comfortable with Python; Ollama is a simple starting point.',
          'To try it with Ollama, run ollama run qwen3:8b and then ollama ps to see memory use. For a home server, Ollama only listens on the Mac itself by default; the [Ollama FAQ](https://docs.ollama.com/faq) shows how to set OLLAMA_HOST. Open it only to a network you trust.',
        ],
      },
      rightForYou: {
        id: 'right-for-you',
        title: 'Is the Mac Mini M4 Right for You?',
        content: [
          '<strong>Buy an M4 Mac Mini if</strong> you want a quiet, compact, low-power machine for local AI, already use Apple devices, and your target models fit in 16-64GB.',
          '<strong>Choose a PC with a discrete GPU instead if</strong> you need maximum tokens per second (many inference engines support CUDA first), want upgradeable RAM or a second GPU later, or plan a multi-GPU setup for 70B+ models.',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: 'Bottom Line',
        content: [
          '<strong>If an M4 24GB is clearly cheaper than the M6 Mac mini, it is still a solid local-LLM buy.</strong> If its price is close, buy the newer model. If speed matters more than size and power draw, a discrete NVIDIA GPU system is often faster for models that fit in its VRAM; see our <a href="/local-llms/apple-silicon-vs-nvidia-gpu-local-llm">Apple Silicon vs. NVIDIA GPU comparison</a>.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About the Mac Mini M4 for Local LLMs',
        faqs: [
          {
            q: 'Can the Mac Mini M4 run 8B models?',
            a: 'Yes. The base Mac Mini M4 with 16GB of unified memory runs 8B models at Q4 quantization, but only about 8GB is left for the model once 8GB is reserved for macOS. 24GB (about 16GB left) gives more headroom and also handles most 14B models.',
          },
          {
            q: 'What does unified memory mean for local LLMs?',
            a: 'Unified memory is RAM shared between the CPU and GPU on Apple Silicon. There is no separate VRAM pool, so models can use most of it, but not all: macOS shares the same memory and limits how much the GPU may take. It also cannot be upgraded after purchase.',
          },
          {
            q: 'How much memory should I buy in a Mac Mini M4 for LLMs?',
            a: '24GB is the recommended tier: it fits 7-8B models with headroom and most 14B models at Q4. For 30B-class models buy 48GB or 64GB on an M4 Pro. Size for the largest model you expect to run, since memory is fixed at purchase.',
          },
          {
            q: 'Should I buy an M4 Mac mini now or wait for the new generation?',
            a: 'Apple\'s store now lists only the M6 (from $899) and M5 Pro (from $1,699) Mac mini. An M4 is still reasonable if it is clearly cheaper; if the gap is small, the newer chip is usually the better long-term choice.',
          },
          {
            q: 'Do I need extra software to run LLMs on a Mac Mini M4?',
            a: 'No special drivers are needed. Ollama, LM Studio, and MLX all support Apple Metal GPU acceleration on the M4 out of the box. Install the app, pull a model, and run it.',
          },
          {
            q: 'Which model should I run on each Mac mini memory size?',
            a: 'As a starting point: qwen3:8b on 16GB, qwen3:14b on 24GB, qwen3.6:27b on 32GB and qwen3.6:35b on 48GB or 64GB. These follow Ollama download sizes plus room for macOS and context; PromptQuorum has not tested them on these Macs.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Apple Support: Mac mini (2024) technical specifications](https://support.apple.com/en-us/121555)',
          '[Apple Newsroom: Mac mini with M6 and M5 Pro](https://www.apple.com/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/)',
          '[Ollama library: qwen3 and qwen3.6 model sizes](https://ollama.com/library/qwen3.6/tags)',
          '[Gorime: M5 Pro Mac mini review (Japanese)](https://gori.me/?p=170492)',
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[Best Mini PC for Local LLM](/prompt-bites/best-mini-pc-for-local-llm) — Mac Mini M4 compared with AMD mini PCs',
          '[Best eGPU for Ollama on a MacBook](/prompt-bites/best-egpu-ollama-macbook) — why eGPUs do not help Apple Silicon LLM inference',
          '[Apple Silicon vs. NVIDIA GPU for Local LLMs](/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm) — when a discrete GPU beats a Mac mini',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/mac-mini-m4-local-llm-overview-hero-de.webp',
    title: 'Ist der Mac Mini M4 2026 gut für lokale LLMs?',
    seoTitle: 'Mac Mini M4 für lokale LLMs 2026 | Prompt Bites',
    metaDescription: 'Mac Mini M4 für lokale LLMs: 16 GB für 7-8B-Modelle, 24 GB ist der Sweet Spot für 14B, 48 GB (M4 Pro) erreicht 32B. Apple kündigte am 25.8.2026 eine neue M6/M5-Pro-Generation an — Preise vergleichen.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    current_models_mentioned: ['qwen3', 'qwen3.6', 'qwen2.5'],
    current_hardware_mentioned: ['Mac Mini M4', 'Mac Mini M4 Pro', 'Mac Mini M6', 'Mac Mini M5 Pro'],
    educationalLevel: 'Intermediate',
    audience: 'Käufer, die einen Mac Mini M4 für lokale LLM-Inferenz erwägen',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-mini-pcs-local-llm',
    siblingBites: ['best-mini-pc-for-local-llm', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5 Min. Lesezeit',
    leadAnswerBlock:
      'Ja, der Mac Mini M4 bewältigt lokale LLMs weiterhin gut, wenn er deutlich günstiger zu haben ist. Apples Store führt nur noch M6- und M5-Pro-Modelle, ein M4 ist also Restbestand, generalüberholt oder gebraucht. Kaufen Sie 24 GB für 14B-Modelle: Der Speicher ist nicht nachrüstbar. Den M4 gibt es mit 16, 24 oder 32 GB, den M4 Pro mit 24, 48 oder 64 GB.',
    toc: [
      { label: 'Schnelle Antwort', anchor: '#quick-answer' },
      { label: 'Beste Konfiguration', anchor: '#best-pick' },
      { label: '16 GB vs. 24 GB vs. 48 GB', anchor: '#memory-tiers' },
      { label: 'M4 vs. M4 Pro', anchor: '#m4-vs-pro' },
      { label: 'Was ist mit dem neuen Mac Mini?', anchor: '#newer-gen' },
      { label: 'Software für lokale LLMs', anchor: '#software' },
      { label: 'Ist er das Richtige für Sie?', anchor: '#right-for-you' },
      { label: 'Fazit', anchor: '#bottom-line' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'Weiterführende Artikel', anchor: '#related' },
    ],
    intro:
      'Der Mac Mini M4 nutzt Unified Memory: Ein gemeinsamer RAM-Pool bedient CPU und GPU, es gibt also keinen separaten VRAM wie bei Mini-PCs mit diskreter GPU. Zwei Fragen zählen: welche Speicherstufe Sie kaufen und ob Sie stattdessen den Mac mini mit M6 oder M5 Pro nehmen (seit dem 22. September 2026 im Handel).',
    quickAnswerTop: {
      de: {
        question: 'Ist der Mac Mini M4 2026 gut für lokale LLMs?',
        answer: 'Ja, für kompakte lokale LLM-Nutzung zu einem guten Preis. Apple hat den M4 durch M6- und M5-Pro-Modelle ersetzt, daher lohnt ein M4 nur mit deutlichem Preisvorteil. Gutes Preis-Leistungs-Verhältnis: 24 GB Unified Memory. Jenseits von 14B-Modellen geht Speicher vor CPU-Tempo.',
        bullets: [
          'Basis-M4 (16 GB) führt 7-8B-Modelle aus (nach 8 GB macOS-Reserve bleiben etwa 8 GB); 24 GB (etwa 16 GB frei) geben echten Spielraum für 14B.',
          'Hauptvorteil: Unified Memory zwischen CPU und GPU geteilt — keine separate VRAM-Grenze.',
          'Hauptnachteil: Speicher ist beim Kauf fest und lässt sich später nicht nachrüsten.',
          'Funktioniert sofort mit Ollama, LM Studio und MLX über Apple Metal — keine Treiber nötig.',
          'Der Mac mini mit M6 und M5 Pro ist seit dem 22. September 2026 erhältlich (M6 ab 1.049 €, M5 Pro ab 1.999 €). Vor dem M4-Kauf vergleichen.',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.de/s?k=Mac+Mini+M4+16GB',
        productName: 'Apple Mac Mini M4 16GB',
        productCategory: 'mini-pc',
        priceRange: 'Aktuellen Preis prüfen',
        label: 'Mac Mini M4 16GB Preis prüfen',
      },
      {
        url: 'https://www.amazon.de/s?k=Mac+Mini+M4+24GB',
        productName: 'Apple Mac Mini M4 24GB',
        productCategory: 'mini-pc',
        priceRange: 'Aktuellen Preis prüfen',
        label: 'Mac Mini M4 24GB Preis prüfen',
      },
      {
        url: 'https://www.amazon.de/s?k=Mac+Mini+M4+Pro+24GB',
        productName: 'Apple Mac Mini M4 Pro 24GB',
        productCategory: 'mini-pc',
        priceRange: 'Aktuellen Preis prüfen',
        label: 'Mac Mini M4 Pro Preis prüfen',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Bester Wert: Mac Mini M4 mit 24 GB Unified Memory — komfortabel für 7-8B-Modelle mit echtem Spielraum für 14B bei Q4.',
          'Budget-Option: Basis-M4 mit 16 GB, wenn Sie nur 7-8B-Modelle planen und den niedrigsten Einstiegspreis wollen.',
          'Größere Modelle: Der M4 Pro reicht bis 48 GB oder 64 GB und führt 30B-Modelle bei Q4 aus; eine diskrete NVIDIA-GPU ist oft schneller, wenn das Modell in ihren VRAM passt.',
          'Unterstützte Software: Ollama, LM Studio und MLX laufen alle nativ über Apple Metal — keine CUDA-Einrichtung.',
          'Speicher ist nach dem Kauf nicht nachrüstbar — kaufen Sie für das größte geplante Modell, nicht nur für den heutigen Bedarf.',
          'Apple hat die M4-Reihe ersetzt: Der Mac mini mit M6 (ab 1.049 €) und mit M5 Pro (ab 1.999 €) ist seit dem 22. September 2026 im Handel.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Beste Konfiguration für lokale LLMs',
        content: [
          '<strong>Der Mac Mini M4 mit 24 GB Unified Memory ist die Zielkonfiguration für lokale LLMs — sofern der Preis deutlich unter der neuen M6-Generation liegt.</strong> 24 GB führt 7-8B-Modelle komfortabel aus und lässt Spielraum für die meisten 14B-Modelle bei Q4-Quantisierung, plus Kontextfenster und Systemaufwand.',
          'Kaufen Sie, wenn: Sie hauptsächlich 7B-14B-Modelle nutzen, Ollama oder LM Studio ohne Treiber-Einrichtung wollen und der angebotene M4 mit 24 GB deutlich günstiger ist als der Mac mini M6 (ab 1.049 € mit 16 GB).',
          'Verzichten Sie, wenn: Sie regelmäßig 30B+-Modelle nutzen wollen (dann 48 oder 64 GB oder eine diskrete NVIDIA-GPU) oder das M4-Angebot nicht klar günstiger ist als die neuen Modelle.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=Mac+Mini+M4+24GB',
            productName: 'Apple Mac Mini M4 24GB',
            productCategory: 'mini-pc',
            priceRange: 'Aktuellen Preis prüfen',
            label: 'Mac Mini M4 24GB Preis prüfen',
          },
        ],
      },
      memoryTiers: {
        id: 'memory-tiers',
        title: '16 GB vs. 24 GB vs. 48 GB: Welche Speicherstufe passt zu Ihren Modellen',
        content: [
          '<strong>Kaufen Sie den Speicher, den Sie voraussichtlich brauchen — bei Apple Silicon lässt er sich nach dem Kauf nicht nachrüsten.</strong> Die Zahlen unten sind grobe Q4-Quantisierungswerte; der tatsächlich nutzbare Spielraum hängt von Kontextlänge, Quantisierungsstufe und Laufzeit-Overhead ab — planen Sie also einen Puffer statt exakt an der Grenze zu kaufen.',
          'Den M4 gibt es mit 16, 24 oder 32 GB bei 120 GB/s Speicherbandbreite, den M4 Pro mit 24, 48 oder 64 GB bei 273 GB/s. Die Modellgrößen in der Tabelle sind Download-Größen aus [Ollama](https://ollama.com/library/qwen3/tags), keine Tests: PromptQuorum hat sie auf diesen Macs nicht getestet.',
        ],
        columns: ['Speicher', 'Passt komfortabel', 'Beispielmodell (Ollama)', 'Am besten für'],
        rows: [
          { 'Speicher': '16 GB (M4)', 'Passt komfortabel': '7-8B-Modelle (Q4)', 'Beispielmodell (Ollama)': 'qwen3:8b (5,2 GB)', 'Am besten für': 'Niedrigster Preis, ein kleines Modell' },
          { 'Speicher': '24 GB (M4, M4 Pro)', 'Passt komfortabel': '7-8B mit Spielraum, meiste 14B', 'Beispielmodell (Ollama)': 'qwen3:14b (9,3 GB)', 'Am besten für': 'Empfohlene Stufe' },
          { 'Speicher': '32 GB (M4)', 'Passt komfortabel': '14B mit Spielraum, etwa 27B', 'Beispielmodell (Ollama)': 'qwen3.6:27b (18 GB)', 'Am besten für': 'Größere Modelle mit Basis-Chip' },
          { 'Speicher': '48 GB (M4 Pro)', 'Passt komfortabel': '30-35B (Q4)', 'Beispielmodell (Ollama)': 'qwen3.6:35b (23 GB)', 'Am besten für': 'Platz für langen Kontext' },
          { 'Speicher': '64 GB (M4 Pro)', 'Passt komfortabel': '30-35B mit langem Kontext', 'Beispielmodell (Ollama)': 'qwen3.6:35b (23 GB)', 'Am besten für': 'Größte Stufe beim Mac mini M4' },
        ],
      },
      m4VsPro: {
        id: 'm4-vs-pro',
        title: 'Mac Mini M4 vs. M4 Pro',
        content: [
          '<strong>Der Basis-M4 ist die Preis-Leistungs-Wahl; der M4 Pro bietet eine schnellere GPU, mehr als die doppelte Speicherbandbreite und die Stufen 48 und 64 GB.</strong> Den M4 gibt es mit 16, 24 oder 32 GB (120 GB/s), den M4 Pro mit 24, 48 oder 64 GB (273 GB/s). Beide gibt es mit 24 GB, prüfen Sie also den Chip im Angebot.',
          'Wählen Sie den Basis-M4 bei knappem Budget und Modellen bis 14B. Wählen Sie den M4 Pro, wenn Sie schnellere Token-Ausgabe oder 30B-Modelle wollen.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=Mac+Mini+M4+16GB',
            productName: 'Apple Mac Mini M4 16GB',
            productCategory: 'mini-pc',
            priceRange: 'Aktuellen Preis prüfen',
            label: 'Basis-M4-Preis prüfen',
          },
          {
            url: 'https://www.amazon.de/s?k=Mac+Mini+M4+Pro+24GB',
            productName: 'Apple Mac Mini M4 Pro 24GB',
            productCategory: 'mini-pc',
            priceRange: 'Aktuellen Preis prüfen',
            label: 'M4-Pro-Preis prüfen',
          },
        ],
      },
      newerGen: {
        id: 'newer-gen',
        title: 'Was ist mit dem neuen Mac Mini?',
        content: [
          '<strong>Der neue Mac mini mit M6 und M5 Pro ist seit dem 22. September 2026 erhältlich, in Deutschland ab 1.049 € und 1.999 €.</strong> Den M6 gibt es mit 16, 24 oder 32 GB (153 GB/s bei 16 GB, 170 GB/s darüber), den M5 Pro mit 24, 48 oder 64 GB (307 GB/s). Laut Apple verarbeitet der M6 LLM-Prompts in LM Studio bis zu 4,8-mal schneller als der M4.',
          'Die japanische Seite [Gorime hat einen Mac mini M5 Pro mit 24 GB getestet](https://gori.me/?p=170492): in Ollama etwa 56 Tokens/s mit qwen2.5 7B, 30 mit 14B und unter 2 mit 32B, wobei auf die SSD ausgelagert wurde. Die Speichergröße begrenzt das Modell, nicht nur der Chip. PromptQuorum hat das nicht getestet.',
          'Kaufen Sie einen M4 nicht nur, weil er älter ist. Vergleichen Sie den Angebotspreis mit den M6- und M5-Pro-Preisen; bei kleinem Abstand ist der neuere Chip meist der bessere Kauf.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.apple.com/de/shop/buy-mac/mac-mini',
            productName: 'Apple Mac Mini (aktuelle Reihe)',
            productCategory: 'mini-pc',
            priceRange: 'Ab 1.049 € (M6) / 1.999 € (M5 Pro)',
            label: 'Aktuelle Mac-Mini-Preise auf Apple.com vergleichen',
          },
        ],
      },
      software: {
        id: 'software',
        title: 'Software für lokale LLMs: Ollama, LM Studio, MLX',
        content: [
          'Ollama, LM Studio und Apples eigenes MLX-Framework laufen alle nativ auf Apple Silicon über Metal-GPU-Beschleunigung — kein separater VRAM-Pool zu konfigurieren, keine CUDA-Treiber zu installieren.',
          'Typischer Ablauf: Ollama oder LM Studio installieren, ein Modell laden und starten; die Metal-Beschleunigung läuft automatisch. MLX ist Apples eigenes Framework für Nutzer mit Python-Kenntnissen, Ollama ein einfacher Einstieg.',
          'Zum Ausprobieren mit Ollama führen Sie ollama run qwen3:8b aus und prüfen mit ollama ps den Speicherbedarf. Als Heimserver: Ollama ist standardmäßig nur auf dem Mac selbst erreichbar; die [Ollama-FAQ](https://docs.ollama.com/faq) erklärt OLLAMA_HOST. Öffnen Sie den Zugang nur in einem vertrauenswürdigen Netz.',
        ],
      },
      rightForYou: {
        id: 'right-for-you',
        title: 'Ist der Mac Mini M4 das Richtige für Sie?',
        content: [
          '<strong>Kaufen Sie einen M4 Mac Mini, wenn</strong> Sie eine leise, kompakte, sparsame Maschine für lokale KI wollen, bereits Apple-Geräte nutzen und Ihre Modelle in 16-64 GB passen.',
          '<strong>Wählen Sie stattdessen einen PC mit diskreter GPU, wenn</strong> Sie maximale Tokens pro Sekunde brauchen (viele Inferenz-Engines unterstützen CUDA zuerst), später RAM aufrüsten oder eine zweite GPU nachstecken wollen oder ein Multi-GPU-Setup für 70B+-Modelle planen.',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: 'Fazit',
        content: [
          '<strong>Ist ein M4 mit 24 GB deutlich günstiger als der Mac mini M6, bleibt er ein solider Kauf für lokale LLMs.</strong> Liegt der Preis nah dran, nehmen Sie das neue Modell. Zählt Tempo mehr als Größe und Stromverbrauch, ist ein System mit diskreter NVIDIA-GPU oft schneller, sofern das Modell in den VRAM passt; siehe unseren <a href="/de/local-llms/apple-silicon-vs-nvidia-gpu-local-llm">Vergleich Apple Silicon vs. NVIDIA-GPU</a>.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Kurze Antworten zum Mac Mini M4 für lokale LLMs',
        faqs: [
          {
            q: 'Kann der Mac Mini M4 8B-Modelle ausführen?',
            a: 'Ja. Der Basis-Mac-Mini M4 mit 16 GB Unified Memory führt 8B-Modelle bei Q4-Quantisierung aus, doch nach 8 GB Reserve für macOS bleiben nur etwa 8 GB für das Modell. 24 GB (etwa 16 GB frei) geben mehr Spielraum und bewältigen auch die meisten 14B-Modelle.',
          },
          {
            q: 'Was bedeutet Unified Memory für lokale LLMs?',
            a: 'Unified Memory ist RAM, der zwischen CPU und GPU auf Apple Silicon geteilt wird. Es gibt keinen separaten VRAM-Pool, sodass Modelle den größten Teil davon nutzen können, aber nicht alles: macOS teilt sich denselben Speicher und begrenzt den Anteil der GPU. Nachrüsten lässt er sich nach dem Kauf nicht.',
          },
          {
            q: 'Wie viel Speicher sollte ich im Mac Mini M4 für LLMs kaufen?',
            a: '24 GB ist die empfohlene Stufe: Sie passt für 7-8B-Modelle mit Spielraum und die meisten 14B-Modelle bei Q4. Für 30B-Modelle kaufen Sie 48 oder 64 GB beim M4 Pro. Dimensionieren Sie für das größte geplante Modell, da der Speicher beim Kauf fest ist.',
          },
          {
            q: 'Sollte ich jetzt einen M4 Mac Mini kaufen oder auf die neue Generation warten?',
            a: 'Apples Store führt nur noch den Mac mini mit M6 (ab 1.049 €) und M5 Pro (ab 1.999 €). Ein M4 bleibt vernünftig, wenn er deutlich günstiger ist; bei kleinem Abstand ist der neuere Chip meist langfristig die bessere Wahl.',
          },
          {
            q: 'Brauche ich Zusatzsoftware, um LLMs auf einem Mac Mini M4 auszuführen?',
            a: 'Keine speziellen Treiber. Ollama, LM Studio und MLX unterstützen Apple Metal GPU-Beschleunigung auf dem M4 sofort. App installieren, Modell laden, starten.',
          },
          {
            q: 'Welches Modell passt zu welcher Speichergröße beim Mac mini?',
            a: 'Als Startpunkt: qwen3:8b bei 16 GB, qwen3:14b bei 24 GB, qwen3.6:27b bei 32 GB und qwen3.6:35b bei 48 oder 64 GB. Grundlage sind die Download-Größen in Ollama plus Platz für macOS und Kontext; PromptQuorum hat sie auf diesen Macs nicht getestet.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Apple Support: Technische Daten Mac mini (2024)](https://support.apple.com/en-us/121555)',
          '[Apple Newsroom: Mac mini mit M6 und M5 Pro](https://www.apple.com/de/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/)',
          '[Ollama-Bibliothek: Modellgrößen qwen3 und qwen3.6](https://ollama.com/library/qwen3.6/tags)',
          '[Gorime: Test des Mac mini M5 Pro (Japanisch)](https://gori.me/?p=170492)',
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Bester Mini-PC für lokale LLMs](/de/prompt-bites/best-mini-pc-for-local-llm) — Mac Mini M4 im Vergleich zu AMD-Mini-PCs',
          '[Beste eGPU für Ollama auf einem MacBook](/de/prompt-bites/best-egpu-ollama-macbook) — warum eGPUs Apple Silicon nicht helfen',
          '[Apple Silicon vs. NVIDIA-GPU für lokale LLMs](/de/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm) — wann eine diskrete GPU den Mac Mini schlägt',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/mac-mini-m4-local-llm-overview-hero-fr.webp',
    title: 'Le Mac Mini M4 est-il bon pour les LLM locaux en 2026 ?',
    seoTitle: 'Mac Mini M4 pour LLM local 2026 | Prompt Bites',
    metaDescription: 'Mac Mini M4 pour LLM locaux : 16 Go pour les modèles 7-8B, 24 Go pour 14B, 48 Go (M4 Pro) pour 32B. Apple a annoncé une nouvelle génération M6/M5 Pro le 25 août 2026 — comparez les prix avant d\'acheter.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    current_models_mentioned: ['qwen3', 'qwen3.6', 'qwen2.5'],
    current_hardware_mentioned: ['Mac Mini M4', 'Mac Mini M4 Pro', 'Mac Mini M6', 'Mac Mini M5 Pro'],
    educationalLevel: 'Intermediate',
    audience: 'Acheteurs envisageant un Mac Mini M4 pour exécuter des LLM localement',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-mini-pcs-local-llm',
    siblingBites: ['best-mini-pc-for-local-llm', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5 min de lecture',
    leadAnswerBlock:
      'Oui, le Mac Mini M4 gère toujours bien les LLM locaux si vous le trouvez nettement remisé. La boutique Apple ne propose plus que des modèles M6 et M5 Pro : un M4 est donc un stock restant, reconditionné ou d\'occasion. Prenez 24 Go pour les modèles 14B, car la mémoire n\'est pas évolutive. Le M4 existe en 16, 24 ou 32 Go, le M4 Pro en 24, 48 ou 64 Go.',
    toc: [
      { label: 'Réponse rapide', anchor: '#quick-answer' },
      { label: 'Meilleure configuration', anchor: '#best-pick' },
      { label: '16 Go vs 24 Go vs 48 Go', anchor: '#memory-tiers' },
      { label: 'M4 vs M4 Pro', anchor: '#m4-vs-pro' },
      { label: 'Et le nouveau Mac Mini ?', anchor: '#newer-gen' },
      { label: 'Logiciels LLM local', anchor: '#software' },
      { label: 'Est-il fait pour vous ?', anchor: '#right-for-you' },
      { label: 'Conclusion', anchor: '#bottom-line' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'Lectures complémentaires', anchor: '#related' },
    ],
    intro:
      'Le Mac Mini M4 utilise la mémoire unifiée : un seul pool de RAM sert le CPU et le GPU, sans VRAM séparée comme sur un mini-PC à GPU dédié. Deux questions comptent : quelle quantité de mémoire acheter, et faut-il plutôt prendre le Mac mini M6 ou M5 Pro (en vente depuis le 22 septembre 2026).',
    quickAnswerTop: {
      fr: {
        question: 'Le Mac Mini M4 est-il bon pour les LLM locaux en 2026 ?',
        answer: 'Oui, pour un usage LLM local compact à bon prix. Apple a remplacé le M4 par les modèles M6 et M5 Pro : n\'achetez un M4 qu\'avec une remise nette. Bon rapport qualité-prix : 24 Go de mémoire unifiée. Au-delà de 14B, la mémoire passe avant la vitesse du CPU.',
        bullets: [
          'Le M4 de base (16 Go) exécute les modèles 7-8B (environ 8 Go restent après la réserve de 8 Go pour macOS) ; 24 Go (environ 16 Go libres) donnent une vraie marge pour 14B.',
          'Avantage principal : mémoire unifiée partagée entre CPU et GPU — pas de plafond VRAM séparé.',
          'Inconvénient principal : la mémoire est fixée à l\'achat et non évolutive ensuite.',
          'Fonctionne nativement avec Ollama, LM Studio et MLX via Apple Metal — aucun pilote à installer.',
          'Le Mac mini M6 et M5 Pro est en vente depuis le 22 septembre 2026 (M6 dès 1 049 €, M5 Pro dès 1 999 €). Comparez avant d\'acheter un M4.',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.fr/s?k=Mac+Mini+M4+16GB',
        productName: 'Apple Mac Mini M4 16GB',
        productCategory: 'mini-pc',
        priceRange: 'Vérifier le prix actuel',
        label: 'Vérifier le prix du Mac Mini M4 16 Go',
      },
      {
        url: 'https://www.amazon.fr/s?k=Mac+Mini+M4+24GB',
        productName: 'Apple Mac Mini M4 24GB',
        productCategory: 'mini-pc',
        priceRange: 'Vérifier le prix actuel',
        label: 'Vérifier le prix du Mac Mini M4 24 Go',
      },
      {
        url: 'https://www.amazon.fr/s?k=Mac+Mini+M4+Pro+24GB',
        productName: 'Apple Mac Mini M4 Pro 24GB',
        productCategory: 'mini-pc',
        priceRange: 'Vérifier le prix actuel',
        label: 'Vérifier le prix du Mac Mini M4 Pro',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Meilleur rapport : Mac Mini M4 avec 24 Go de mémoire unifiée — confortable pour les modèles 7-8B avec de la marge pour 14B en Q4.',
          'Option économique : M4 de base 16 Go si vous ne prévoyez que des modèles 7-8B et voulez le prix d\'entrée le plus bas.',
          'Modèles plus grands : le M4 Pro monte à 48 ou 64 Go et exécute des modèles 30B en Q4 ; un GPU NVIDIA dédié est souvent plus rapide si le modèle tient dans sa VRAM.',
          'Logiciels pris en charge : Ollama, LM Studio et MLX tournent nativement via Apple Metal — pas de configuration CUDA.',
          'La mémoire n\'est pas évolutive après achat — achetez pour le plus grand modèle que vous prévoyez d\'exécuter, pas seulement pour aujourd\'hui.',
          'Apple a remplacé la gamme M4 : le Mac mini M6 (dès 1 049 €) et le Mac mini M5 Pro (dès 1 999 €) sont en vente depuis le 22 septembre 2026.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Meilleure configuration pour les LLM locaux',
        content: [
          '<strong>Le Mac Mini M4 avec 24 Go de mémoire unifiée est la configuration cible pour les LLM locaux — si son prix est nettement inférieur à celui de la nouvelle génération M6.</strong> 24 Go exécute confortablement les modèles 7-8B et laisse de la marge pour la plupart des 14B en quantification Q4, plus la fenêtre de contexte et l\'OS.',
          'Achetez si : vous utilisez surtout des modèles 7B-14B, voulez Ollama ou LM Studio sans configurer de pilote, et le M4 24 Go proposé est nettement moins cher que le Mac mini M6 (dès 1 049 € avec 16 Go).',
          'Passez votre chemin si : vous comptez exécuter régulièrement des modèles 30B+ (prenez 48 ou 64 Go, ou un GPU NVIDIA dédié), ou si l\'offre M4 n\'est pas nettement moins chère que les nouveaux modèles.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=Mac+Mini+M4+24GB',
            productName: 'Apple Mac Mini M4 24GB',
            productCategory: 'mini-pc',
            priceRange: 'Vérifier le prix actuel',
            label: 'Vérifier le prix du Mac Mini M4 24 Go',
          },
        ],
      },
      memoryTiers: {
        id: 'memory-tiers',
        title: '16 Go vs 24 Go vs 48 Go : quel palier mémoire pour vos modèles',
        content: [
          '<strong>Achetez la mémoire dont vous aurez besoin — elle n\'est pas évolutive après achat sur Apple Silicon.</strong> Les chiffres ci-dessous sont des estimations en quantification Q4 ; la marge réellement utilisable dépend de la longueur de contexte, du niveau de quantification et de la surcharge du runtime — prévoyez donc une marge plutôt que d\'acheter au plus juste.',
          'Le M4 existe en 16, 24 ou 32 Go avec 120 Go/s de bande passante mémoire, le M4 Pro en 24, 48 ou 64 Go avec 273 Go/s. Les tailles de modèles du tableau sont les tailles de téléchargement [Ollama](https://ollama.com/library/qwen3/tags), pas des tests : PromptQuorum ne les a pas testés sur ces Mac.',
        ],
        columns: ['Mémoire', 'Confortable pour', 'Exemple (Ollama)', 'Idéal pour'],
        rows: [
          { 'Mémoire': '16 Go (M4)', 'Confortable pour': 'Modèles 7-8B (Q4)', 'Exemple (Ollama)': 'qwen3:8b (5,2 Go)', 'Idéal pour': 'Prix le plus bas, un petit modèle' },
          { 'Mémoire': '24 Go (M4, M4 Pro)', 'Confortable pour': '7-8B avec marge, la plupart des 14B', 'Exemple (Ollama)': 'qwen3:14b (9,3 Go)', 'Idéal pour': 'Palier recommandé' },
          { 'Mémoire': '32 Go (M4)', 'Confortable pour': '14B avec marge, environ 27B', 'Exemple (Ollama)': 'qwen3.6:27b (18 Go)', 'Idéal pour': 'Modèles plus grands, puce de base' },
          { 'Mémoire': '48 Go (M4 Pro)', 'Confortable pour': '30-35B (Q4)', 'Exemple (Ollama)': 'qwen3.6:35b (23 Go)', 'Idéal pour': 'Place pour un long contexte' },
          { 'Mémoire': '64 Go (M4 Pro)', 'Confortable pour': '30-35B avec long contexte', 'Exemple (Ollama)': 'qwen3.6:35b (23 Go)', 'Idéal pour': 'Palier maximal du Mac mini M4' },
        ],
      },
      m4VsPro: {
        id: 'm4-vs-pro',
        title: 'Mac Mini M4 vs M4 Pro',
        content: [
          '<strong>Le M4 de base est le choix économique ; le M4 Pro ajoute un GPU plus rapide, plus du double de bande passante mémoire et les paliers 48 et 64 Go.</strong> Le M4 existe en 16, 24 ou 32 Go (120 Go/s), le M4 Pro en 24, 48 ou 64 Go (273 Go/s). Les deux existent en 24 Go : vérifiez la puce dans l\'annonce.',
          'Choisissez le M4 de base si le budget est serré et que vous restez entre 7B et 14B. Choisissez le M4 Pro pour générer les tokens plus vite ou exécuter des modèles 30B.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=Mac+Mini+M4+16GB',
            productName: 'Apple Mac Mini M4 16GB',
            productCategory: 'mini-pc',
            priceRange: 'Vérifier le prix actuel',
            label: 'Vérifier le prix du M4 de base',
          },
          {
            url: 'https://www.amazon.fr/s?k=Mac+Mini+M4+Pro+24GB',
            productName: 'Apple Mac Mini M4 Pro 24GB',
            productCategory: 'mini-pc',
            priceRange: 'Vérifier le prix actuel',
            label: 'Vérifier le prix du M4 Pro',
          },
        ],
      },
      newerGen: {
        id: 'newer-gen',
        title: 'Et le nouveau Mac Mini ?',
        content: [
          '<strong>Le nouveau Mac mini M6 et M5 Pro est en vente depuis le 22 septembre 2026, en France dès 1 049 € et 1 999 €.</strong> Le M6 accepte 16, 24 ou 32 Go (153 Go/s en 16 Go, 170 Go/s au-delà), le M5 Pro 24, 48 ou 64 Go (307 Go/s). Selon Apple, le M6 traite les prompts LLM jusqu\'à 4,8 fois plus vite que le M4 dans LM Studio.',
          'Le site japonais [Gorime a testé un Mac mini M5 Pro de 24 Go](https://gori.me/?p=170492) sous Ollama : environ 56 tokens/s avec qwen2.5 7B, 30 avec 14B et moins de 2 avec 32B, qui débordait sur le disque. C\'est la mémoire, et pas seulement la puce, qui limite la taille du modèle. PromptQuorum ne l\'a pas testé.',
          'N\'achetez pas un M4 uniquement parce qu\'il est plus ancien. Comparez le prix proposé avec ceux des M6 et M5 Pro ; si l\'écart est faible, la puce récente est généralement le meilleur achat.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.apple.com/fr/shop/buy-mac/mac-mini',
            productName: 'Apple Mac Mini (gamme actuelle)',
            productCategory: 'mini-pc',
            priceRange: 'Dès 1 049 € (M6) / 1 999 € (M5 Pro)',
            label: 'Comparer les prix actuels du Mac mini sur Apple.com',
          },
        ],
      },
      software: {
        id: 'software',
        title: 'Logiciels LLM local : Ollama, LM Studio, MLX',
        content: [
          'Ollama, LM Studio et le framework MLX d\'Apple tournent tous nativement sur Apple Silicon via l\'accélération GPU Metal — pas de pool VRAM séparé à configurer, pas de pilote CUDA à installer.',
          'Flux typique : installez Ollama ou LM Studio, téléchargez un modèle et lancez-le ; l\'accélération Metal est automatique. MLX est le framework d\'Apple pour les utilisateurs à l\'aise avec Python, Ollama un point de départ simple.',
          'Pour essayer avec Ollama, lancez ollama run qwen3:8b puis ollama ps pour voir la mémoire utilisée. Comme serveur domestique : par défaut, Ollama n\'écoute que sur le Mac lui-même ; la [FAQ d\'Ollama](https://docs.ollama.com/faq) explique OLLAMA_HOST. Ne l\'ouvrez qu\'à un réseau de confiance.',
        ],
      },
      rightForYou: {
        id: 'right-for-you',
        title: 'Le Mac Mini M4 est-il fait pour vous ?',
        content: [
          '<strong>Achetez un Mac Mini M4 si</strong> vous voulez une machine silencieuse, compacte et sobre pour l\'IA locale, utilisez déjà des appareils Apple et vos modèles tiennent dans 16-64 Go.',
          '<strong>Choisissez plutôt un PC avec GPU dédié si</strong> vous voulez un maximum de tokens par seconde (beaucoup de moteurs d\'inférence prennent d\'abord en charge CUDA), de la RAM évolutive ou un second GPU plus tard, ou un montage multi-GPU pour des modèles 70B+.',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: 'Conclusion',
        content: [
          '<strong>Si un M4 24 Go est nettement moins cher que le Mac mini M6, il reste un bon achat pour les LLM locaux.</strong> Si les prix sont proches, prenez le nouveau modèle. Si la vitesse compte plus que la taille et la consommation, un système à GPU NVIDIA dédié est souvent plus rapide pour les modèles qui tiennent dans sa VRAM ; voir notre <a href="/fr/local-llms/apple-silicon-vs-nvidia-gpu-local-llm">comparatif Apple Silicon vs GPU NVIDIA</a>.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur le Mac Mini M4 pour LLM local',
        faqs: [
          {
            q: 'Le Mac Mini M4 peut-il exécuter des modèles 8B ?',
            a: 'Oui. Le Mac Mini M4 de base avec 16 Go de mémoire unifiée exécute les modèles 8B en Q4, mais il ne reste qu\'environ 8 Go pour le modèle une fois 8 Go réservés à macOS. 24 Go (environ 16 Go libres) donnent plus de marge et gèrent aussi la plupart des 14B.',
          },
          {
            q: 'Que signifie la mémoire unifiée pour les LLM locaux ?',
            a: 'La mémoire unifiée est de la RAM partagée entre CPU et GPU sur Apple Silicon. Il n\'y a pas de pool VRAM séparé, donc les modèles peuvent en utiliser la plus grande partie, mais pas la totalité : macOS partage la même mémoire et limite la part du GPU. Elle n\'est pas non plus évolutive après achat.',
          },
          {
            q: 'Combien de mémoire choisir sur un Mac Mini M4 pour les LLM ?',
            a: '24 Go est le palier recommandé : il convient aux modèles 7-8B avec marge et à la plupart des 14B en Q4. Pour des modèles 30B, prenez 48 ou 64 Go sur un M4 Pro. Dimensionnez pour le plus grand modèle prévu, la mémoire étant fixée à l\'achat.',
          },
          {
            q: 'Faut-il acheter un M4 maintenant ou attendre la nouvelle génération ?',
            a: 'La boutique Apple ne propose plus que les Mac mini M6 (dès 1 049 €) et M5 Pro (dès 1 999 €). Un M4 reste raisonnable s\'il est nettement moins cher ; si l\'écart est faible, la puce récente est généralement le meilleur choix à long terme.',
          },
          {
            q: 'Faut-il un logiciel particulier pour exécuter des LLM sur Mac Mini M4 ?',
            a: 'Aucun pilote spécifique. Ollama, LM Studio et MLX prennent en charge l\'accélération GPU Apple Metal sur le M4 d\'origine. Installez l\'application, téléchargez un modèle, lancez.',
          },
          {
            q: 'Quel modèle exécuter selon la mémoire du Mac mini ?',
            a: 'Pour commencer : qwen3:8b avec 16 Go, qwen3:14b avec 24 Go, qwen3.6:27b avec 32 Go et qwen3.6:35b avec 48 ou 64 Go. Ces choix reposent sur les tailles de téléchargement Ollama, plus la place pour macOS et le contexte ; PromptQuorum ne les a pas testés sur ces Mac.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Assistance Apple : caractéristiques du Mac mini (2024)](https://support.apple.com/en-us/121555)',
          '[Apple Newsroom : Mac mini avec M6 et M5 Pro](https://www.apple.com/fr/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/)',
          '[Bibliothèque Ollama : tailles des modèles qwen3 et qwen3.6](https://ollama.com/library/qwen3.6/tags)',
          '[Gorime : test du Mac mini M5 Pro (en japonais)](https://gori.me/?p=170492)',
        ],
      },
      related: {
        id: 'related',
        title: 'Lectures complémentaires',
        items: [
          '[Meilleur mini-PC pour LLM local](/fr/prompt-bites/best-mini-pc-for-local-llm) — Mac Mini M4 comparé aux mini-PC AMD',
          '[Meilleur eGPU pour Ollama sur MacBook](/fr/prompt-bites/best-egpu-ollama-macbook) — pourquoi les eGPU n\'aident pas Apple Silicon',
          '[Apple Silicon vs GPU NVIDIA pour LLM locaux](/fr/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm) — quand un GPU discret bat le Mac mini',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/mac-mini-m4-local-llm-overview-hero-ja.webp',
    title: '2026年、Mac Mini M4はローカルLLMに向いていますか？',
    seoTitle: 'ローカルLLM向けMac Mini M4 2026 | Prompt Bites',
    metaDescription: 'Mac Mini M4のローカルLLM適性：16GBは7-8Bモデル、24GBは14Bに最適、48GB（M4 Pro）は32B級まで。Appleは2026年8月25日に新型M6/M5 Pro世代を発表 — 購入前に価格比較を。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    current_models_mentioned: ['qwen3', 'qwen3.6', 'qwen2.5'],
    current_hardware_mentioned: ['Mac Mini M4', 'Mac Mini M4 Pro', 'Mac Mini M6', 'Mac Mini M5 Pro'],
    educationalLevel: 'Intermediate',
    audience: 'ローカルLLM用にMac Mini M4を検討する購入者',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-mini-pcs-local-llm',
    siblingBites: ['best-mini-pc-for-local-llm', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5分で読める',
    leadAnswerBlock:
      'はい、はっきり割引されたMac Mini M4なら、今もローカルLLMに十分使えます。Appleのストアに並ぶのはM6とM5 Proモデルのみで、M4は在庫品、整備済み品、中古になります。14B級を動かすなら24GBを選んでください。メモリは後から増設できません。M4は16/24/32GB、M4 Proは24/48/64GBです。',
    toc: [
      { label: 'クイック回答', anchor: '#quick-answer' },
      { label: '最良の構成', anchor: '#best-pick' },
      { label: '16GB vs 24GB vs 48GB', anchor: '#memory-tiers' },
      { label: 'M4 vs M4 Pro', anchor: '#m4-vs-pro' },
      { label: '新しいMac Miniについて', anchor: '#newer-gen' },
      { label: 'ローカルLLMソフトウェア', anchor: '#software' },
      { label: 'あなたに向いているか', anchor: '#right-for-you' },
      { label: '結論', anchor: '#bottom-line' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '出典', anchor: '#sources' },
      { label: '関連記事', anchor: '#related' },
    ],
    intro:
      'Mac Mini M4はユニファイドメモリを採用し、1つのRAMをCPUとGPUが共有します。ディスクリートGPU搭載ミニPCのような別建てのVRAMはありません。重要な問いは2つです。どのメモリ容量を買うか、そして2026年9月22日発売のM6またはM5 Pro搭載Mac miniを選ぶべきかです。',
    quickAnswerTop: {
      ja: {
        question: '2026年、Mac Mini M4はローカルLLM実行に適していますか？',
        answer: 'はい、良い価格で手に入るならコンパクトなローカルLLM用途に向いています。AppleはM4をM6とM5 Proのモデルに置き換えたため、M4ははっきり安い場合に限って選んでください。お得なのは24GBユニファイドメモリです。14B級を超えるならCPU速度よりメモリを優先します。',
        bullets: [
          'ベースM4（16GB）は7-8Bモデルを実行可能（macOS用の8GBを除き約8GB）、24GB（約16GB）は14Bに実用的な余裕を与える。',
          '主な利点：CPUとGPUで共有されるユニファイドメモリ — 別建てのVRAM上限なし。',
          '主な欠点：メモリは購入時に固定され、後から増設できない。',
          'Ollama、LM Studio、MLXがApple Metal経由ですぐ動作 — ドライバ設定不要。',
          'M6とM5 Pro搭載のMac miniは2026年9月22日に発売されました（M6は149,800円から、M5 Proは299,800円から）。M4を買う前に比較してください。',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.co.jp/s?k=Mac+Mini+M4+16GB',
        productName: 'Apple Mac Mini M4 16GB',
        productCategory: 'mini-pc',
        priceRange: '現在の価格を確認',
        label: 'Mac Mini M4 16GBの価格を確認',
      },
      {
        url: 'https://www.amazon.co.jp/s?k=Mac+Mini+M4+24GB',
        productName: 'Apple Mac Mini M4 24GB',
        productCategory: 'mini-pc',
        priceRange: '現在の価格を確認',
        label: 'Mac Mini M4 24GBの価格を確認',
      },
      {
        url: 'https://www.amazon.co.jp/s?k=Mac+Mini+M4+Pro+24GB',
        productName: 'Apple Mac Mini M4 Pro 24GB',
        productCategory: 'mini-pc',
        priceRange: '現在の価格を確認',
        label: 'Mac Mini M4 Proの価格を確認',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '最良コスパ：24GBユニファイドメモリのMac Mini M4 — 7-8Bモデルに快適で、Q4なら14Bにも実用的な余裕。',
          '予算重視：7-8Bモデルのみ想定し最安の入門価格を求めるならベースM4 16GB。',
          'より大きなモデル向け：M4 Proは48GBか64GBまで選べ、Q4なら30B級が動きます。モデルがVRAMに収まるならディスクリートNVIDIA GPUの方が速いことが多いです。',
          '対応ソフト：Ollama、LM Studio、MLXはすべてApple Metal経由でネイティブ動作 — CUDA設定不要。',
          'メモリは購入後に増設不可 — 今日必要な分ではなく、想定する最大モデルに合わせて購入。',
          'AppleはM4シリーズを置き換えました。M6搭載Mac mini（149,800円から）とM5 Pro搭載モデル（299,800円から）は2026年9月22日から販売中です。',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'ローカルLLM向け最良の構成',
        content: [
          '<strong>24GBユニファイドメモリのMac Mini M4は、新型M6世代より十分安ければローカルLLM向けの目標構成です。</strong>24GBは7-8Bモデルを快適に実行し、Q4量子化のほとんどの14Bモデルにコンテキストウィンドウとシステムオーバーヘッド分の余裕を残します。',
          '購入すべき場合：主に7B-14Bモデルを使い、ドライバ設定なしでOllamaやLM Studioを使いたく、見つけたM4 24GBがM6搭載Mac mini（16GBで149,800円から）より明らかに安い場合。',
          '見送るべき場合：30B以上のモデルを常用する予定（48GBか64GB、またはディスクリートNVIDIA GPUを）、またはM4が新型より明らかに安くない場合。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=Mac+Mini+M4+24GB',
            productName: 'Apple Mac Mini M4 24GB',
            productCategory: 'mini-pc',
            priceRange: '現在の価格を確認',
            label: 'Mac Mini M4 24GBの価格を確認',
          },
        ],
      },
      memoryTiers: {
        id: 'memory-tiers',
        title: '16GB vs 24GB vs 48GB：モデルに合うメモリ容量',
        content: [
          '<strong>必要になりそうな容量を買ってください — Apple Siliconは購入後にメモリを増設できません。</strong>以下の数値はQ4量子化のおおよその目安であり、実際に使える余裕はコンテキスト長・量子化レベル・ランタイムのオーバーヘッドに左右されます。ぎりぎりで買わず余裕を持たせてください。',
          'M4は16/24/32GBでメモリ帯域幅は120GB/s、M4 Proは24/48/64GBで273GB/sです。表のモデル容量は[Ollama](https://ollama.com/library/qwen3/tags)のダウンロードサイズであり、テスト結果ではありません。PromptQuorumはこれらのMacで検証していません。',
        ],
        columns: ['メモリ', '快適に動く範囲', 'モデル例（Ollama）', '最適な用途'],
        rows: [
          { 'メモリ': '16GB（M4）', '快適に動く範囲': '7-8Bモデル（Q4）', 'モデル例（Ollama）': 'qwen3:8b（5.2 GB）', '最適な用途': '最安、小型モデル1つ' },
          { 'メモリ': '24GB（M4、M4 Pro）', '快適に動く範囲': '余裕ある7-8B、多くの14B', 'モデル例（Ollama）': 'qwen3:14b（9.3 GB）', '最適な用途': '推奨容量' },
          { 'メモリ': '32GB（M4）', '快適に動く範囲': '余裕ある14B、27B級', 'モデル例（Ollama）': 'qwen3.6:27b（18 GB）', '最適な用途': 'ベースチップで大きめのモデル' },
          { 'メモリ': '48GB（M4 Pro）', '快適に動く範囲': '30-35B（Q4）', 'モデル例（Ollama）': 'qwen3.6:35b（23 GB）', '最適な用途': '長いコンテキストにも余裕' },
          { 'メモリ': '64GB（M4 Pro）', '快適に動く範囲': '長文コンテキストの30-35B', 'モデル例（Ollama）': 'qwen3.6:35b（23 GB）', '最適な用途': 'Mac mini M4の最大容量' },
        ],
      },
      m4VsPro: {
        id: 'm4-vs-pro',
        title: 'Mac Mini M4 vs M4 Pro',
        content: [
          '<strong>ベースM4はコスパ重視の選択です。M4 Proはより高速なGPU、2倍以上のメモリ帯域幅、48GBと64GBの容量を追加します。</strong>M4は16/24/32GB（120GB/s）、M4 Proは24/48/64GB（273GB/s）です。どちらにも24GBがあるため、商品ページでチップを確認してください。',
          '予算が限られ、7-14B帯にとどまるならベースM4を。トークン生成を速くしたい、または30B級を動かしたいならM4 Proを選んでください。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=Mac+Mini+M4+16GB',
            productName: 'Apple Mac Mini M4 16GB',
            productCategory: 'mini-pc',
            priceRange: '現在の価格を確認',
            label: 'ベースM4の価格を確認',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=Mac+Mini+M4+Pro+24GB',
            productName: 'Apple Mac Mini M4 Pro 24GB',
            productCategory: 'mini-pc',
            priceRange: '現在の価格を確認',
            label: 'M4 Proの価格を確認',
          },
        ],
      },
      newerGen: {
        id: 'newer-gen',
        title: '新しいMac Miniについて',
        content: [
          '<strong>M6とM5 Pro搭載の新型Mac miniは2026年9月22日から販売中で、価格は149,800円と299,800円からです。</strong>M6は16/24/32GB（16GBは153GB/s、それ以上は170GB/s）、M5 Proは24/48/64GB（307GB/s）です。Appleは、LM StudioでのLLMプロンプト処理がM6はM4の最大4.8倍速いとしています。',
          '[ゴリミーは24GBのM5 Pro Mac miniを検証](https://gori.me/?p=170492)しています。Ollamaでの速度は、qwen2.5 7Bが約56トークン/秒、14Bが約30、32Bはスワップが発生して2未満でした。モデルの上限を決めるのはチップだけでなくメモリ容量です。PromptQuorumは検証していません。',
          '古いという理由だけでM4を買わないでください。提示価格をM6とM5 Proの価格と比べ、差が小さければ新しいチップが通常はお得です。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.apple.com/jp/shop/buy-mac/mac-mini',
            productName: 'Apple Mac Mini（現行ラインナップ）',
            productCategory: 'mini-pc',
            priceRange: '149,800円〜（M6）/ 299,800円〜（M5 Pro）',
            label: 'Apple.comで現行Mac miniの価格を比較',
          },
        ],
      },
      software: {
        id: 'software',
        title: 'ローカルLLMソフトウェア：Ollama、LM Studio、MLX',
        content: [
          'Ollama、LM Studio、Apple自身のMLXフレームワークはいずれもApple SiliconでMetal GPUアクセラレーションを使いネイティブに動作します。別建てのVRAMプール設定もCUDAドライバのインストールも不要です。',
          '基本の流れは、OllamaかLM Studioをインストールし、モデルをダウンロードして実行するだけです。Metalアクセラレーションは自動です。MLXはPythonに慣れた人向けのApple純正フレームワークで、Ollamaは手軽な入り口です。',
          'Ollamaで試すには ollama run qwen3:8b を実行し、ollama ps でメモリ使用量を確認します。ホームサーバーにする場合、Ollamaは初期設定ではMac本体からしか接続できません。[OllamaのFAQ](https://docs.ollama.com/faq)にOLLAMA_HOSTの設定方法があります。信頼できるネットワークにのみ公開してください。',
        ],
      },
      rightForYou: {
        id: 'right-for-you',
        title: 'Mac Mini M4はあなたに向いていますか？',
        content: [
          '<strong>次の場合はM4 Mac Miniを購入：</strong>ローカルAI用に静かで小型、低消費電力のマシンが欲しく、Apple製品を使っていて、目的のモデルが16-64GBに収まる。',
          '<strong>次の場合はディスクリートGPU搭載PCを選ぶ：</strong>最大のトークン毎秒が必要（多くの推論エンジンはCUDAに先に対応します）、後でRAMや2枚目のGPUを追加したい、70B以上向けのマルチGPU構成を考えている。',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: '結論',
        content: [
          '<strong>M4 24GBがM6搭載Mac miniより明らかに安ければ、今もローカルLLM用の堅実な選択です。</strong>価格が近ければ新型を選んでください。サイズや消費電力より速度を重視し、モデルがVRAMに収まるなら、ディスクリートNVIDIA GPU搭載機の方が速いことが多いです。詳しくは<a href="/ja/local-llms/apple-silicon-vs-nvidia-gpu-local-llm">Apple Silicon対NVIDIA GPU比較</a>をご覧ください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Mac Mini M4のローカルLLMに関するFAQ',
        faqs: [
          {
            q: 'Mac Mini M4で8Bモデルは動きますか？',
            a: 'はい。ベースのMac Mini M4（16GBユニファイドメモリ）は8BモデルをQ4量子化で実行できますが、macOS用に8GBを確保するとモデルに使えるのは約8GBです。24GB（約16GB）はさらに余裕を持たせ、多くの14Bモデルも扱えます。',
          },
          {
            q: 'ローカルLLMにおいてユニファイドメモリとは何ですか？',
            a: 'ユニファイドメモリはApple SiliconでCPUとGPUが共有するRAMです。別建てのVRAMプールがないためメモリの大部分をモデルに使えます。ただし全部ではありません。macOSが同じメモリを共有し、GPUが使える量にも上限があります。購入後の増設もできません。',
          },
          {
            q: 'LLM用にMac Mini M4のメモリはどれくらい必要ですか？',
            a: '推奨は24GBです。7-8Bモデルに余裕があり、Q4なら多くの14Bモデルが動きます。30B級ならM4 Proの48GBか64GBを選んでください。メモリは購入時に固定されるため、使う予定の最大モデルに合わせます。',
          },
          {
            q: '今M4を買うべきか、新世代を待つべきか？',
            a: 'Appleのストアに並ぶのはM6（149,800円から）とM5 Pro（299,800円から）のMac miniだけです。M4がはっきり安ければ今も妥当で、差が小さければ新しいチップの方が長期的に有利なことが多いです。',
          },
          {
            q: 'Mac Mini M4でLLMを動かすために追加ソフトは必要ですか？',
            a: '専用ドライバは不要です。Ollama、LM Studio、MLXはいずれもM4のApple Metal GPU加速を標準対応しています。アプリをインストール、モデルをプル、実行のみです。',
          },
          {
            q: 'Mac miniのメモリ容量ごとに、どのモデルを動かせばよいですか？',
            a: '目安は、16GBならqwen3:8b、24GBならqwen3:14b、32GBならqwen3.6:27b、48GBと64GBならqwen3.6:35bです。OllamaのダウンロードサイズにmacOSとコンテキストの余裕を見込んだもので、PromptQuorumはこれらのMacで検証していません。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Appleサポート：Mac mini（2024）の技術仕様](https://support.apple.com/en-us/121555)',
          '[Apple Newsroom：M6・M5 Pro搭載Mac mini](https://www.apple.com/jp/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/)',
          '[Ollamaライブラリ：qwen3とqwen3.6のモデルサイズ](https://ollama.com/library/qwen3.6/tags)',
          '[ゴリミー：M5 Pro Mac miniレビュー](https://gori.me/?p=170492)',
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[ローカルLLM向けベストミニPC](/ja/prompt-bites/best-mini-pc-for-local-llm) — Mac Mini M4とAMDミニPCの比較',
          '[MacBook用Ollamaに最適なeGPU](/ja/prompt-bites/best-egpu-ollama-macbook) — eGPUがApple Siliconに効かない理由',
          '[Apple Silicon対NVIDIA GPU（ローカルLLM）](/ja/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm) — ディスクリートGPUがMac Miniに勝る場合',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/mac-mini-m4-local-llm-overview-hero-zh.webp',
    title: '2026年Mac Mini M4适合本地LLM吗？',
    seoTitle: '本地LLM用Mac Mini M4 2026 | Prompt Bites',
    metaDescription: 'Mac Mini M4本地LLM指南：16GB适合7-8B模型，24GB是14B的最佳选择，48GB（M4 Pro）可达32B级别。苹果已于2026年8月25日发布M6/M5 Pro新一代 — 购买前请比价。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    current_models_mentioned: ['qwen3', 'qwen3.6', 'qwen2.5'],
    current_hardware_mentioned: ['Mac Mini M4', 'Mac Mini M4 Pro', 'Mac Mini M6', 'Mac Mini M5 Pro'],
    educationalLevel: 'Intermediate',
    audience: '考虑使用Mac Mini M4运行本地LLM的购买者',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-mini-pcs-local-llm',
    siblingBites: ['best-mini-pc-for-local-llm', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '阅读约5分钟',
    leadAnswerBlock:
      '是的，只要价格明显优惠，Mac Mini M4运行本地LLM依然够用。苹果官方商店目前只列出M6和M5 Pro机型，因此M4只能买到库存、翻新或二手。想运行14B级模型请选24GB，内存无法后期升级。M4提供16、24或32GB，M4 Pro提供24、48或64GB。',
    toc: [
      { label: '快速回答', anchor: '#quick-answer' },
      { label: '最佳配置', anchor: '#best-pick' },
      { label: '16GB vs 24GB vs 48GB', anchor: '#memory-tiers' },
      { label: 'M4对比M4 Pro', anchor: '#m4-vs-pro' },
      { label: '新款Mac Mini如何？', anchor: '#newer-gen' },
      { label: '本地LLM软件', anchor: '#software' },
      { label: '适合你吗？', anchor: '#right-for-you' },
      { label: '结论', anchor: '#bottom-line' },
      { label: '常见问题', anchor: '#faq' },
      { label: '参考来源', anchor: '#sources' },
      { label: '延伸阅读', anchor: '#related' },
    ],
    intro:
      'Mac Mini M4采用统一内存，CPU与GPU共享同一内存池，没有独显迷你PC那样的独立VRAM。关键问题有两个：该买多大内存，以及是否应改买2026年9月22日起发售的M6或M5 Pro版Mac mini。',
    quickAnswerTop: {
      zh: {
        question: '2026年Mac Mini M4适合运行本地LLM吗？',
        answer: '适合，前提是价格划算，用于紧凑型本地LLM场景。苹果已用M6和M5 Pro机型取代M4，因此只有明显降价时才值得买M4。性价比之选是24GB统一内存。超过14B级别时，内存比CPU速度更重要。',
        bullets: [
          '基础M4（16GB）可运行7-8B模型（预留8GB给macOS后约剩8GB）；24GB（约剩16GB）为14B模型提供实际余量。',
          '主要优势：CPU与GPU共享统一内存——无独立VRAM上限。',
          '主要劣势：内存购买时固定，之后无法升级。',
          '开箱即用支持Ollama、LM Studio和MLX，通过Apple Metal运行——无需驱动配置。',
          'M6和M5 Pro版Mac mini已于2026年9月22日发售（M6起价899美元，M5 Pro起价1,699美元）。买M4前请先比较。',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://search.jd.com/Search?keyword=Mac+Mini+M4+16GB',
        productName: 'Apple Mac Mini M4 16GB',
        productCategory: 'mini-pc',
        priceRange: '查看当前价格',
        label: '京东查看Mac Mini M4 16GB价格',
      },
      {
        url: 'https://search.jd.com/Search?keyword=Mac+Mini+M4+24GB',
        productName: 'Apple Mac Mini M4 24GB',
        productCategory: 'mini-pc',
        priceRange: '查看当前价格',
        label: '京东查看Mac Mini M4 24GB价格',
      },
      {
        url: 'https://search.jd.com/Search?keyword=Mac+Mini+M4+Pro+24GB',
        productName: 'Apple Mac Mini M4 Pro 24GB',
        productCategory: 'mini-pc',
        priceRange: '查看当前价格',
        label: '京东查看Mac Mini M4 Pro价格',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '最佳性价比：24GB统一内存的Mac Mini M4——舒适运行7-8B模型，Q4下对14B也有实际余量。',
          '预算之选：若只打算运行7-8B模型且想要最低入门价，选基础M4 16GB。',
          '更大模型：M4 Pro可选48GB或64GB，Q4下可运行30B级模型；若模型能装入其VRAM，独立NVIDIA GPU通常更快。',
          '支持软件：Ollama、LM Studio与MLX均可通过Apple Metal原生运行——无需CUDA配置。',
          '内存购买后无法升级——请按你预期运行的最大模型购买，而非仅满足当前需求。',
          '苹果已替换M4产品线：M6版Mac mini（起价899美元）和M5 Pro版（起价1,699美元）自2026年9月22日起在售。',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '本地LLM的最佳配置',
        content: [
          '<strong>若价格明显低于新款M6一代，24GB统一内存的Mac Mini M4就是本地LLM的目标配置。</strong>24GB可舒适运行7-8B模型，并为Q4量化下的多数14B模型留出上下文窗口与系统开销的余量。',
          '适合购买：你主要运行7B-14B模型，希望Ollama或LM Studio免配置驱动即可使用，且你找到的24GB版M4明显便宜于M6版Mac mini（16GB起价899美元）。',
          '不建议购买：你打算经常运行30B以上模型（应选48GB或64GB，或独立NVIDIA GPU），或M4的报价并不明显低于新机型。',
        ],
        affiliateLinks: [
          {
            url: 'https://search.jd.com/Search?keyword=Mac+Mini+M4+24GB',
            productName: 'Apple Mac Mini M4 24GB',
            productCategory: 'mini-pc',
            priceRange: '查看当前价格',
            label: '京东查看Mac Mini M4 24GB价格',
          },
        ],
      },
      memoryTiers: {
        id: 'memory-tiers',
        title: '16GB vs 24GB vs 48GB：哪个内存档位适合你的模型',
        content: [
          '<strong>请购买你预期需要的内存——Apple Silicon购买后无法升级。</strong>下表数字为Q4量化下的大致占用，实际可用余量还取决于上下文长度、量化等级与运行时开销，因此请留有余地，不要买刚好够用的容量。',
          'M4提供16、24或32GB，内存带宽120GB/s；M4 Pro提供24、48或64GB，带宽273GB/s。表中模型大小是[Ollama](https://ollama.com/library/qwen3/tags)的下载大小，并非实测：PromptQuorum未在这些Mac上测试过。',
        ],
        columns: ['内存', '舒适运行', '示例模型（Ollama）', '最适合'],
        rows: [
          { '内存': '16GB（M4）', '舒适运行': '7-8B模型（Q4）', '示例模型（Ollama）': 'qwen3:8b（5.2 GB）', '最适合': '价格最低，运行一个小模型' },
          { '内存': '24GB（M4、M4 Pro）', '舒适运行': '7-8B有余量，多数14B', '示例模型（Ollama）': 'qwen3:14b（9.3 GB）', '最适合': '推荐档位' },
          { '内存': '32GB（M4）', '舒适运行': '14B有余量，约27B', '示例模型（Ollama）': 'qwen3.6:27b（18 GB）', '最适合': '基础芯片跑更大模型' },
          { '内存': '48GB（M4 Pro）', '舒适运行': '30-35B（Q4）', '示例模型（Ollama）': 'qwen3.6:35b（23 GB）', '最适合': '为长上下文留空间' },
          { '内存': '64GB（M4 Pro）', '舒适运行': '长上下文下的30-35B', '示例模型（Ollama）': 'qwen3.6:35b（23 GB）', '最适合': 'Mac mini M4最高档位' },
        ],
      },
      m4VsPro: {
        id: 'm4-vs-pro',
        title: 'Mac Mini M4对比M4 Pro',
        content: [
          '<strong>基础M4是性价比之选；M4 Pro提供更快的GPU、两倍以上的内存带宽以及48GB和64GB档位。</strong>M4提供16、24或32GB（120GB/s），M4 Pro提供24、48或64GB（273GB/s）。两者都有24GB版本，请查看商品使用的是哪款芯片。',
          '预算有限且停留在7-14B范围，选基础M4。想要更快的token生成或运行30B级模型，选M4 Pro。',
        ],
        affiliateLinks: [
          {
            url: 'https://search.jd.com/Search?keyword=Mac+Mini+M4+16GB',
            productName: 'Apple Mac Mini M4 16GB',
            productCategory: 'mini-pc',
            priceRange: '查看当前价格',
            label: '查看基础M4价格',
          },
          {
            url: 'https://search.jd.com/Search?keyword=Mac+Mini+M4+Pro+24GB',
            productName: 'Apple Mac Mini M4 Pro 24GB',
            productCategory: 'mini-pc',
            priceRange: '查看当前价格',
            label: '查看M4 Pro价格',
          },
        ],
      },
      newerGen: {
        id: 'newer-gen',
        title: '新款Mac Mini如何？',
        content: [
          '<strong>搭载M6和M5 Pro的新款Mac mini自2026年9月22日起在售，美国起价分别为899美元和1,699美元。</strong>M6可选16、24或32GB（16GB为153GB/s，更高容量为170GB/s），M5 Pro可选24、48或64GB（307GB/s）。苹果称在LM Studio中，M6处理LLM提示词的速度最高可达M4的4.8倍。',
          '日本网站[Gorime测试了24GB的M5 Pro Mac mini](https://gori.me/?p=170492)：在Ollama中qwen2.5 7B约56 token/秒，14B约30，32B因使用交换空间而低于2。限制模型大小的不只是芯片，还有内存容量。PromptQuorum未做过该测试。',
          '不要仅因M4较旧就购买。请将报价与M6和M5 Pro的价格比较；差距不大时，新芯片通常更划算。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.apple.com/cn/shop/buy-mac/mac-mini',
            productName: 'Apple Mac Mini（现售系列）',
            productCategory: 'mini-pc',
            priceRange: '899美元起（M6）/ 1,699美元起（M5 Pro）',
            label: '在Apple官网比较当前Mac mini价格',
          },
        ],
      },
      software: {
        id: 'software',
        title: '本地LLM软件：Ollama、LM Studio、MLX',
        content: [
          'Ollama、LM Studio以及苹果自家的MLX框架都能在Apple Silicon上通过Metal GPU加速原生运行——无需配置独立VRAM池，也无需安装CUDA驱动。',
          '典型流程：安装Ollama或LM Studio，下载模型后直接运行，Metal加速自动生效。MLX是苹果自家框架，适合熟悉Python的用户；Ollama是简单的入门方式。',
          '用Ollama试运行：ollama run qwen3:8b，再用 ollama ps 查看内存占用。若做家庭服务器，Ollama默认只接受本机连接；[Ollama FAQ](https://docs.ollama.com/faq)说明了如何设置OLLAMA_HOST。仅对可信网络开放。',
        ],
      },
      rightForYou: {
        id: 'right-for-you',
        title: 'Mac Mini M4适合你吗？',
        content: [
          '<strong>以下情况购买M4 Mac Mini：</strong>你想要安静、小巧、低功耗的本地AI设备，已在使用苹果产品，且目标模型能装入16-64GB。',
          '<strong>以下情况改选带独立GPU的PC：</strong>你需要最高的每秒token数（许多推理引擎优先支持CUDA）、日后想升级RAM或加装第二块GPU，或计划为70B以上模型搭建多GPU系统。',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: '结论',
        content: [
          '<strong>若24GB版M4明显便宜于M6版Mac mini，它仍是本地LLM的稳妥选择。</strong>若价格接近，请买新机型。若速度比体积和功耗更重要，且模型能装入VRAM，独立NVIDIA GPU系统通常更快；详见我们的<a href="/zh/local-llms/apple-silicon-vs-nvidia-gpu-local-llm">Apple Silicon对比NVIDIA GPU</a>。',
        ],
      },
      faq: {
        id: 'faq',
        title: '关于Mac Mini M4本地LLM的常见问答',
        faqs: [
          {
            q: 'Mac Mini M4能跑8B模型吗？',
            a: '可以。基础Mac Mini M4（16GB统一内存）可运行Q4量化的8B模型，但预留8GB给macOS后只剩约8GB供模型使用。24GB（约剩16GB）提供更多余量，还能处理多数14B模型。',
          },
          {
            q: '统一内存对本地LLM意味着什么？',
            a: '统一内存是Apple Silicon上CPU与GPU共享的RAM。无独立VRAM池，因此模型可以使用其中大部分内存，但不是全部：macOS共享同一内存，并限制GPU可占用的容量。购买后也无法升级。',
          },
          {
            q: 'Mac Mini M4用于LLM该选多大内存？',
            a: '推荐24GB：可为7-8B模型留出余量，并在Q4下运行多数14B模型。30B级模型请选M4 Pro的48GB或64GB。内存购买时即固定，请按预期最大模型选择。',
          },
          {
            q: '现在该买M4还是等新一代？',
            a: '苹果商店现在只列出M6（起价899美元）和M5 Pro（起价1,699美元）版Mac mini。若M4明显更便宜仍然合理；差距不大时，新芯片通常是更好的长期选择。',
          },
          {
            q: '在Mac Mini M4上跑LLM需要额外软件吗？',
            a: '无需专用驱动。Ollama、LM Studio与MLX在M4上均开箱支持Apple Metal GPU加速。安装应用、拉取模型、运行即可。',
          },
          {
            q: '不同内存的Mac mini应运行什么模型？',
            a: '可从以下组合开始：16GB用qwen3:8b，24GB用qwen3:14b，32GB用qwen3.6:27b，48GB或64GB用qwen3.6:35b。依据是Ollama下载大小加上macOS和上下文的余量；PromptQuorum未在这些Mac上测试过。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          '[Apple支持：Mac mini（2024）技术规格](https://support.apple.com/en-us/121555)',
          '[Apple Newsroom：M6与M5 Pro版Mac mini](https://www.apple.com/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/)',
          '[Ollama模型库：qwen3与qwen3.6模型大小](https://ollama.com/library/qwen3.6/tags)',
          '[Gorime：M5 Pro Mac mini评测（日语）](https://gori.me/?p=170492)',
        ],
      },
      related: {
        id: 'related',
        title: '延伸阅读',
        items: [
          '[本地LLM最佳迷你PC](/zh/prompt-bites/best-mini-pc-for-local-llm) — Mac Mini M4与AMD迷你PC对比',
          '[MacBook Ollama最佳eGPU](/zh/prompt-bites/best-egpu-ollama-macbook) — 为什么eGPU对Apple Silicon无效',
          '[Apple Silicon对比NVIDIA GPU（本地LLM）](/zh/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm) — 何时独立GPU胜过Mac Mini',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/mac-mini-m4-local-llm-overview-hero-pt.webp',
    title: 'O Mac Mini M4 é bom para LLMs locais em 2026?',
    seoTitle: 'Mac Mini M4 para LLMs locais 2026 | Prompt Bites',
    metaDescription: 'Mac Mini M4 para LLMs locais: 16GB para modelos 7-8B, 24GB é o ponto ideal para 14B, 48GB (M4 Pro) chega a 32B. A Apple anunciou a nova geração M6/M5 Pro em 25/8/2026 — compare preços antes de comprar.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    current_models_mentioned: ['qwen3', 'qwen3.6', 'qwen2.5'],
    current_hardware_mentioned: ['Mac Mini M4', 'Mac Mini M4 Pro', 'Mac Mini M6', 'Mac Mini M5 Pro'],
    educationalLevel: 'Intermediate',
    audience: 'Compradores avaliando um Mac Mini M4 para executar LLMs localmente',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-mini-pcs-local-llm',
    siblingBites: ['best-mini-pc-for-local-llm', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5 min de leitura',
    leadAnswerBlock:
      'Sim, o Mac Mini M4 ainda dá conta de LLMs locais se você o encontrar com um bom desconto. A loja da Apple agora lista só modelos M6 e M5 Pro, então um M4 é estoque remanescente, recondicionado ou usado. Compre 24GB para modelos 14B, pois a memória não pode ser ampliada. O M4 tem 16, 24 ou 32GB; o M4 Pro, 24, 48 ou 64GB.',
    toc: [
      { label: 'Resposta rápida', anchor: '#quick-answer' },
      { label: 'Melhor configuração', anchor: '#best-pick' },
      { label: '16GB vs 24GB vs 48GB', anchor: '#memory-tiers' },
      { label: 'M4 vs M4 Pro', anchor: '#m4-vs-pro' },
      { label: 'E o novo Mac Mini?', anchor: '#newer-gen' },
      { label: 'Software para LLM local', anchor: '#software' },
      { label: 'É certo para você?', anchor: '#right-for-you' },
      { label: 'Conclusão', anchor: '#bottom-line' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'Leituras relacionadas', anchor: '#related' },
    ],
    intro:
      'O Mac Mini M4 usa memória unificada: um único conjunto de RAM atende CPU e GPU, sem VRAM separada como em um mini PC com GPU discreta. Duas perguntas importam: quanta memória comprar e se vale mais levar o Mac mini M6 ou M5 Pro (à venda desde 22 de setembro de 2026).',
    quickAnswerTop: {
      pt: {
        question: 'O Mac Mini M4 é bom para rodar LLMs locais em 2026?',
        answer: 'Sim, para uso compacto de LLM local a um bom preço. A Apple substituiu o M4 pelos modelos M6 e M5 Pro, então só compre um M4 com desconto claro. Bom custo-benefício: 24GB de memória unificada. Acima de 14B, a memória pesa mais que a velocidade da CPU.',
        bullets: [
          'O M4 base (16GB) roda modelos 7-8B (sobram cerca de 8GB após os 8GB reservados ao macOS); 24GB (cerca de 16GB livres) dá espaço real para modelos 14B.',
          'Principal vantagem: memória unificada compartilhada entre CPU e GPU — sem teto de VRAM separado.',
          'Principal desvantagem: a memória é fixa na compra e não pode ser ampliada depois.',
          'Funciona de fábrica com Ollama, LM Studio e MLX via Apple Metal — sem configuração de drivers.',
          'O Mac mini M6 e M5 Pro está à venda desde 22 de setembro de 2026 (M6 a partir de R$ 10.799, M5 Pro a partir de R$ 18.999). Compare antes de comprar um M4.',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.com.br/s?k=Mac+Mini+M4+16GB',
        productName: 'Apple Mac Mini M4 16GB',
        productCategory: 'mini-pc',
        priceRange: 'Ver preço atual',
        label: 'Ver preço do Mac Mini M4 16GB',
      },
      {
        url: 'https://www.amazon.com.br/s?k=Mac+Mini+M4+24GB',
        productName: 'Apple Mac Mini M4 24GB',
        productCategory: 'mini-pc',
        priceRange: 'Ver preço atual',
        label: 'Ver preço do Mac Mini M4 24GB',
      },
      {
        url: 'https://www.amazon.com.br/s?k=Mac+Mini+M4+Pro+24GB',
        productName: 'Apple Mac Mini M4 Pro 24GB',
        productCategory: 'mini-pc',
        priceRange: 'Ver preço atual',
        label: 'Ver preço do Mac Mini M4 Pro',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Melhor custo-benefício: Mac Mini M4 com 24GB de memória unificada — confortável para modelos 7-8B com espaço real para 14B em Q4.',
          'Opção econômica: M4 base 16GB se você só planeja rodar modelos 7-8B e quer o preço de entrada mais baixo.',
          'Modelos maiores: o M4 Pro chega a 48 ou 64GB e roda modelos 30B em Q4; uma GPU NVIDIA discreta costuma ser mais rápida se o modelo couber na VRAM.',
          'Software suportado: Ollama, LM Studio e MLX rodam nativamente via Apple Metal — sem configuração CUDA.',
          'A memória não pode ser ampliada após a compra — compre pensando no maior modelo que pretende rodar, não apenas na necessidade de hoje.',
          'A Apple substituiu a linha M4: o Mac mini M6 (a partir de R$ 10.799) e o M5 Pro (a partir de R$ 18.999) estão à venda desde 22 de setembro de 2026.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Melhor configuração para LLMs locais',
        content: [
          '<strong>O Mac Mini M4 com 24GB de memória unificada é a configuração alvo para LLMs locais — se o preço estiver bem abaixo da nova geração M6.</strong> 24GB roda modelos 7-8B confortavelmente e deixa espaço para a maioria dos modelos 14B em quantização Q4, mais a janela de contexto e o sistema operacional.',
          'Compre se: você usa principalmente modelos 7B-14B, quer Ollama ou LM Studio sem configurar drivers e o M4 24GB encontrado é claramente mais barato que o Mac mini M6 (a partir de R$ 10.799 com 16GB).',
          'Evite se: você pretende rodar modelos 30B+ com frequência (prefira 48 ou 64GB, ou uma GPU NVIDIA discreta) ou se a oferta do M4 não for claramente mais barata que os modelos novos.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com.br/s?k=Mac+Mini+M4+24GB',
            productName: 'Apple Mac Mini M4 24GB',
            productCategory: 'mini-pc',
            priceRange: 'Ver preço atual',
            label: 'Ver preço do Mac Mini M4 24GB',
          },
        ],
      },
      memoryTiers: {
        id: 'memory-tiers',
        title: '16GB vs 24GB vs 48GB: qual nível de memória cabe nos seus modelos',
        content: [
          '<strong>Compre a memória que você provavelmente vai precisar — ela não é ampliável após a compra no Apple Silicon.</strong> Os números abaixo são estimativas aproximadas em quantização Q4; o espaço realmente utilizável depende do comprimento do contexto, do nível de quantização e da sobrecarga do runtime — deixe uma margem em vez de comprar no limite exato.',
          'O M4 tem 16, 24 ou 32GB com 120GB/s de largura de banda de memória; o M4 Pro, 24, 48 ou 64GB com 273GB/s. Os tamanhos na tabela são os de download no [Ollama](https://ollama.com/library/qwen3/tags), não testes: a PromptQuorum não os testou nesses Macs.',
        ],
        columns: ['Memória', 'Cabe confortavelmente', 'Exemplo (Ollama)', 'Melhor para'],
        rows: [
          { 'Memória': '16GB (M4)', 'Cabe confortavelmente': 'Modelos 7-8B (Q4)', 'Exemplo (Ollama)': 'qwen3:8b (5,2 GB)', 'Melhor para': 'Menor preço, um modelo pequeno' },
          { 'Memória': '24GB (M4, M4 Pro)', 'Cabe confortavelmente': '7-8B com folga, maioria dos 14B', 'Exemplo (Ollama)': 'qwen3:14b (9,3 GB)', 'Melhor para': 'Nível recomendado' },
          { 'Memória': '32GB (M4)', 'Cabe confortavelmente': '14B com folga, cerca de 27B', 'Exemplo (Ollama)': 'qwen3.6:27b (18 GB)', 'Melhor para': 'Modelos maiores no chip base' },
          { 'Memória': '48GB (M4 Pro)', 'Cabe confortavelmente': '30-35B (Q4)', 'Exemplo (Ollama)': 'qwen3.6:35b (23 GB)', 'Melhor para': 'Espaço para contexto longo' },
          { 'Memória': '64GB (M4 Pro)', 'Cabe confortavelmente': '30-35B com contexto longo', 'Exemplo (Ollama)': 'qwen3.6:35b (23 GB)', 'Melhor para': 'Nível máximo do Mac mini M4' },
        ],
      },
      m4VsPro: {
        id: 'm4-vs-pro',
        title: 'Mac Mini M4 vs. M4 Pro',
        content: [
          '<strong>O M4 base é a escolha de custo-benefício; o M4 Pro traz GPU mais rápida, mais que o dobro de largura de banda e os níveis de 48 e 64GB.</strong> O M4 tem 16, 24 ou 32GB (120GB/s); o M4 Pro, 24, 48 ou 64GB (273GB/s). Ambos existem com 24GB, então confira o chip no anúncio.',
          'Escolha o M4 base se o orçamento é apertado e você fica entre 7B e 14B. Escolha o M4 Pro se quiser gerar tokens mais rápido ou rodar modelos 30B.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com.br/s?k=Mac+Mini+M4+16GB',
            productName: 'Apple Mac Mini M4 16GB',
            productCategory: 'mini-pc',
            priceRange: 'Ver preço atual',
            label: 'Ver preço do M4 base',
          },
          {
            url: 'https://www.amazon.com.br/s?k=Mac+Mini+M4+Pro+24GB',
            productName: 'Apple Mac Mini M4 Pro 24GB',
            productCategory: 'mini-pc',
            priceRange: 'Ver preço atual',
            label: 'Ver preço do M4 Pro',
          },
        ],
      },
      newerGen: {
        id: 'newer-gen',
        title: 'E o novo Mac Mini?',
        content: [
          '<strong>O novo Mac mini M6 e M5 Pro está à venda desde 22 de setembro de 2026, no Brasil a partir de R$ 10.799 e R$ 18.999.</strong> O M6 aceita 16, 24 ou 32GB (153GB/s com 16GB, 170GB/s acima); o M5 Pro, 24, 48 ou 64GB (307GB/s). Segundo a Apple, o M6 processa prompts de LLM no LM Studio até 4,8 vezes mais rápido que o M4.',
          'O site japonês [Gorime testou um Mac mini M5 Pro de 24GB](https://gori.me/?p=170492) no Ollama: cerca de 56 tokens/s com qwen2.5 7B, 30 com 14B e menos de 2 com 32B, que usou swap. A memória, e não só o chip, limita o tamanho do modelo. A PromptQuorum não testou isso.',
          'Não compre um M4 só por ser mais antigo. Compare a oferta com os preços do M6 e do M5 Pro; se a diferença for pequena, o chip novo costuma ser a melhor compra.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.apple.com/br/shop/buy-mac/mac-mini',
            productName: 'Apple Mac Mini (linha atual)',
            productCategory: 'mini-pc',
            priceRange: 'A partir de R$ 10.799 (M6) / R$ 18.999 (M5 Pro)',
            label: 'Comparar preços atuais do Mac mini na Apple.com',
          },
        ],
      },
      software: {
        id: 'software',
        title: 'Software para LLM local: Ollama, LM Studio, MLX',
        content: [
          'Ollama, LM Studio e o próprio framework MLX da Apple rodam nativamente no Apple Silicon via aceleração de GPU Metal — sem pool de VRAM separado para configurar e sem drivers CUDA para instalar.',
          'Fluxo típico: instale o Ollama ou o LM Studio, baixe um modelo e execute; a aceleração Metal é automática. O MLX é o framework da Apple para quem se sente à vontade com Python; o Ollama é um começo simples.',
          'Para testar com o Ollama, rode ollama run qwen3:8b e depois ollama ps para ver o uso de memória. Como servidor doméstico: por padrão, o Ollama só atende o próprio Mac; a [FAQ do Ollama](https://docs.ollama.com/faq) explica o OLLAMA_HOST. Abra apenas para uma rede confiável.',
        ],
      },
      rightForYou: {
        id: 'right-for-you',
        title: 'O Mac Mini M4 é certo para você?',
        content: [
          '<strong>Compre um Mac Mini M4 se</strong> você quer uma máquina silenciosa, compacta e econômica para IA local, já usa aparelhos Apple e seus modelos cabem em 16-64GB.',
          '<strong>Escolha um PC com GPU discreta se</strong> você precisa do máximo de tokens por segundo (muitos motores de inferência dão suporte primeiro ao CUDA), quer ampliar a RAM ou adicionar outra GPU depois, ou planeja um sistema multi-GPU para modelos 70B+.',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: 'Conclusão',
        content: [
          '<strong>Se um M4 24GB for claramente mais barato que o Mac mini M6, ainda é uma boa compra para LLM local.</strong> Se o preço for próximo, leve o modelo novo. Se velocidade importa mais que tamanho e consumo, um sistema com GPU NVIDIA discreta costuma ser mais rápido para modelos que cabem na VRAM; veja nossa <a href="/pt/local-llms/apple-silicon-vs-nvidia-gpu-local-llm">comparação Apple Silicon vs. GPU NVIDIA</a>.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre o Mac Mini M4 para LLMs locais',
        faqs: [
          {
            q: 'O Mac Mini M4 consegue rodar modelos 8B?',
            a: 'Sim. O Mac Mini M4 base com 16GB de memória unificada roda modelos 8B em quantização Q4, mas sobram só cerca de 8GB para o modelo depois de reservar 8GB para o macOS. 24GB (cerca de 16GB livres) dá mais folga e também lida com a maioria dos modelos 14B.',
          },
          {
            q: 'O que significa memória unificada para LLMs locais?',
            a: 'Memória unificada é RAM compartilhada entre CPU e GPU no Apple Silicon. Não há pool de VRAM separado, então os modelos podem usar a maior parte dela, mas não toda: o macOS divide a mesma memória e limita quanto a GPU pode ocupar. Também não pode ser ampliada após a compra.',
          },
          {
            q: 'Quanta memória devo comprar em um Mac Mini M4 para LLMs?',
            a: '24GB é o nível recomendado: cabe modelos 7-8B com folga e a maioria dos 14B em Q4. Para modelos 30B, compre 48 ou 64GB em um M4 Pro. Dimensione pelo maior modelo que pretende usar, pois a memória é fixa.',
          },
          {
            q: 'Devo comprar um M4 agora ou esperar a nova geração?',
            a: 'A loja da Apple agora lista só o Mac mini M6 (a partir de R$ 10.799) e o M5 Pro (a partir de R$ 18.999). Um M4 ainda faz sentido se for claramente mais barato; se a diferença for pequena, o chip novo costuma ser melhor a longo prazo.',
          },
          {
            q: 'Preciso de software adicional para rodar LLMs em um Mac Mini M4?',
            a: 'Nenhum driver especial é necessário. Ollama, LM Studio e MLX suportam aceleração GPU Apple Metal no M4 de fábrica. Instale o app, baixe um modelo e execute.',
          },
          {
            q: 'Qual modelo rodar em cada quantidade de memória do Mac mini?',
            a: 'Para começar: qwen3:8b com 16GB, qwen3:14b com 24GB, qwen3.6:27b com 32GB e qwen3.6:35b com 48 ou 64GB. A base são os tamanhos de download no Ollama mais espaço para macOS e contexto; a PromptQuorum não os testou nesses Macs.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Suporte da Apple: especificações do Mac mini (2024)](https://support.apple.com/en-us/121555)',
          '[Apple Newsroom: Mac mini com M6 e M5 Pro](https://www.apple.com/br/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/)',
          '[Biblioteca do Ollama: tamanhos dos modelos qwen3 e qwen3.6](https://ollama.com/library/qwen3.6/tags)',
          '[Gorime: análise do Mac mini M5 Pro (em japonês)](https://gori.me/?p=170492)',
        ],
      },
      related: {
        id: 'related',
        title: 'Leituras relacionadas',
        items: [
          '[Melhor mini PC para LLM local](/pt/prompt-bites/best-mini-pc-for-local-llm) — Mac Mini M4 comparado com mini PCs AMD',
          '[Melhor eGPU para Ollama em um MacBook](/pt/prompt-bites/best-egpu-ollama-macbook) — por que as eGPUs não ajudam a inferência LLM no Apple Silicon',
          '[Apple Silicon vs. GPU NVIDIA para LLMs locais](/pt/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm) — quando uma GPU discreta supera o Mac mini',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/mac-mini-m4-local-llm-overview-hero-es.webp',
    title: '¿Es el Mac Mini M4 bueno para LLMs locales en 2026?',
    seoTitle: 'Mac Mini M4 para LLMs locales 2026 | Prompt Bites',
    metaDescription: 'Mac Mini M4 para LLMs locales: 16GB para modelos 7-8B, 24GB es el punto óptimo para 14B, 48GB (M4 Pro) llega a 32B. Apple anunció la nueva generación M6/M5 Pro el 25/8/2026 — compara precios antes de comprar.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    current_models_mentioned: ['qwen3', 'qwen3.6', 'qwen2.5'],
    current_hardware_mentioned: ['Mac Mini M4', 'Mac Mini M4 Pro', 'Mac Mini M6', 'Mac Mini M5 Pro'],
    educationalLevel: 'Intermediate',
    audience: 'Compradores que evalúan un Mac Mini M4 para ejecutar LLMs localmente',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-mini-pcs-local-llm',
    siblingBites: ['best-mini-pc-for-local-llm', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5 min de lectura',
    leadAnswerBlock:
      'Sí, el Mac Mini M4 sigue manejando bien los LLMs locales si lo encuentras con un descuento claro. La tienda de Apple ya solo ofrece modelos M6 y M5 Pro, así que un M4 es stock restante, reacondicionado o usado. Elige 24GB para modelos 14B, porque la memoria no se puede ampliar. El M4 tiene 16, 24 o 32GB; el M4 Pro, 24, 48 o 64GB.',
    toc: [
      { label: 'Respuesta rápida', anchor: '#quick-answer' },
      { label: 'Mejor configuración', anchor: '#best-pick' },
      { label: '16GB vs 24GB vs 48GB', anchor: '#memory-tiers' },
      { label: 'M4 vs M4 Pro', anchor: '#m4-vs-pro' },
      { label: '¿Y el nuevo Mac Mini?', anchor: '#newer-gen' },
      { label: 'Software para LLM local', anchor: '#software' },
      { label: '¿Es para ti?', anchor: '#right-for-you' },
      { label: 'Conclusión', anchor: '#bottom-line' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'Lecturas relacionadas', anchor: '#related' },
    ],
    intro:
      'El Mac Mini M4 usa memoria unificada: un único conjunto de RAM sirve a CPU y GPU, sin VRAM aparte como en un mini PC con GPU dedicada. Importan dos preguntas: cuánta memoria comprar y si conviene más el Mac mini M6 o M5 Pro (a la venta desde el 22 de septiembre de 2026).',
    quickAnswerTop: {
      es: {
        question: '¿Es el Mac Mini M4 bueno para ejecutar LLMs locales en 2026?',
        answer: 'Sí, para un uso compacto de LLM local a buen precio. Apple sustituyó el M4 por los modelos M6 y M5 Pro, así que compra un M4 solo con un descuento claro. Buena relación calidad-precio: 24GB de memoria unificada. Por encima de 14B, la memoria pesa más que la velocidad de la CPU.',
        bullets: [
          'El M4 base (16GB) ejecuta modelos 7-8B (quedan unos 8GB tras reservar 8GB para macOS); 24GB (unos 16GB libres) da margen real para 14B.',
          'Ventaja principal: memoria unificada compartida entre CPU y GPU — sin límite de VRAM separado.',
          'Desventaja principal: la memoria queda fija al comprar y no se puede ampliar después.',
          'Funciona de fábrica con Ollama, LM Studio y MLX vía Apple Metal — sin configurar drivers.',
          'El Mac mini M6 y M5 Pro está a la venta desde el 22 de septiembre de 2026 (M6 desde 1.069 €, M5 Pro desde 2.019 € en España). Compara antes de comprar un M4.',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.com/s?k=Mac+Mini+M4+16GB',
        productName: 'Apple Mac Mini M4 16GB',
        productCategory: 'mini-pc',
        priceRange: 'Ver precio actual',
        label: 'Ver precio del Mac Mini M4 16GB',
      },
      {
        url: 'https://www.amazon.com/s?k=Mac+Mini+M4+24GB',
        productName: 'Apple Mac Mini M4 24GB',
        productCategory: 'mini-pc',
        priceRange: 'Ver precio actual',
        label: 'Ver precio del Mac Mini M4 24GB',
      },
      {
        url: 'https://www.amazon.com/s?k=Mac+Mini+M4+Pro+24GB',
        productName: 'Apple Mac Mini M4 Pro 24GB',
        productCategory: 'mini-pc',
        priceRange: 'Ver precio actual',
        label: 'Ver precio del Mac Mini M4 Pro',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Mejor relación calidad-precio: Mac Mini M4 con 24GB de memoria unificada — cómodo para modelos 7-8B con margen real para 14B en Q4.',
          'Opción económica: M4 base 16GB si solo planeas ejecutar modelos 7-8B y quieres el precio de entrada más bajo.',
          'Modelos más grandes: el M4 Pro llega a 48 o 64GB y ejecuta modelos 30B en Q4; una GPU NVIDIA dedicada suele ser más rápida si el modelo cabe en su VRAM.',
          'Software compatible: Ollama, LM Studio y MLX funcionan de forma nativa vía Apple Metal — sin configuración CUDA.',
          'La memoria no se puede ampliar después de la compra — compra pensando en el modelo más grande que planeas ejecutar, no solo en tus necesidades de hoy.',
          'Apple sustituyó la línea M4: el Mac mini M6 (desde 1.069 €) y el M5 Pro (desde 2.019 €) se venden desde el 22 de septiembre de 2026.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Mejor configuración para LLMs locales',
        content: [
          '<strong>El Mac Mini M4 con 24GB de memoria unificada es la configuración objetivo para LLMs locales — si su precio está bien por debajo de la nueva generación M6.</strong> 24GB ejecuta cómodamente modelos 7-8B y deja margen para la mayoría de los 14B en cuantización Q4, más la ventana de contexto y el sistema operativo.',
          'Cómpralo si: usas sobre todo modelos 7B-14B, quieres Ollama o LM Studio sin configurar controladores y el M4 de 24GB que encuentres es claramente más barato que el Mac mini M6 (desde 1.069 € con 16GB).',
          'Descártalo si: piensas ejecutar a menudo modelos 30B+ (mejor 48 o 64GB, o una GPU NVIDIA dedicada) o si la oferta del M4 no es claramente más barata que los modelos nuevos.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M4+24GB',
            productName: 'Apple Mac Mini M4 24GB',
            productCategory: 'mini-pc',
            priceRange: 'Ver precio actual',
            label: 'Ver precio del Mac Mini M4 24GB',
          },
        ],
      },
      memoryTiers: {
        id: 'memory-tiers',
        title: '16GB vs 24GB vs 48GB: qué nivel de memoria le va a tus modelos',
        content: [
          '<strong>Compra la memoria que probablemente necesitarás — no se puede ampliar después de la compra en Apple Silicon.</strong> Las cifras siguientes son estimaciones aproximadas en cuantización Q4; el margen realmente disponible depende de la longitud del contexto, el nivel de cuantización y la sobrecarga del runtime, así que deja margen en vez de comprar justo al límite.',
          'El M4 tiene 16, 24 o 32GB con 120GB/s de ancho de banda de memoria; el M4 Pro, 24, 48 o 64GB con 273GB/s. Los tamaños de la tabla son los de descarga en [Ollama](https://ollama.com/library/qwen3/tags), no pruebas: PromptQuorum no los ha probado en estos Mac.',
        ],
        columns: ['Memoria', 'Cabe con holgura', 'Ejemplo (Ollama)', 'Ideal para'],
        rows: [
          { 'Memoria': '16GB (M4)', 'Cabe con holgura': 'Modelos 7-8B (Q4)', 'Ejemplo (Ollama)': 'qwen3:8b (5.2 GB)', 'Ideal para': 'Precio más bajo, un modelo pequeño' },
          { 'Memoria': '24GB (M4, M4 Pro)', 'Cabe con holgura': '7-8B con margen, casi todos los 14B', 'Ejemplo (Ollama)': 'qwen3:14b (9.3 GB)', 'Ideal para': 'Nivel recomendado' },
          { 'Memoria': '32GB (M4)', 'Cabe con holgura': '14B con margen, unos 27B', 'Ejemplo (Ollama)': 'qwen3.6:27b (18 GB)', 'Ideal para': 'Modelos mayores con el chip base' },
          { 'Memoria': '48GB (M4 Pro)', 'Cabe con holgura': '30-35B (Q4)', 'Ejemplo (Ollama)': 'qwen3.6:35b (23 GB)', 'Ideal para': 'Espacio para contexto largo' },
          { 'Memoria': '64GB (M4 Pro)', 'Cabe con holgura': '30-35B con contexto largo', 'Ejemplo (Ollama)': 'qwen3.6:35b (23 GB)', 'Ideal para': 'Nivel máximo del Mac mini M4' },
        ],
      },
      m4VsPro: {
        id: 'm4-vs-pro',
        title: 'Mac Mini M4 vs. M4 Pro',
        content: [
          '<strong>El M4 base es la opción por precio; el M4 Pro añade una GPU más rápida, más del doble de ancho de banda y los niveles de 48 y 64GB.</strong> El M4 tiene 16, 24 o 32GB (120GB/s); el M4 Pro, 24, 48 o 64GB (273GB/s). Ambos existen con 24GB, así que revisa el chip en el anuncio.',
          'Elige el M4 base si el presupuesto es ajustado y te quedas entre 7B y 14B. Elige el M4 Pro si quieres generar tokens más rápido o ejecutar modelos 30B.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M4+16GB',
            productName: 'Apple Mac Mini M4 16GB',
            productCategory: 'mini-pc',
            priceRange: 'Ver precio actual',
            label: 'Ver precio del M4 base',
          },
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M4+Pro+24GB',
            productName: 'Apple Mac Mini M4 Pro 24GB',
            productCategory: 'mini-pc',
            priceRange: 'Ver precio actual',
            label: 'Ver precio del M4 Pro',
          },
        ],
      },
      newerGen: {
        id: 'newer-gen',
        title: '¿Y el nuevo Mac Mini?',
        content: [
          '<strong>El nuevo Mac mini M6 y M5 Pro se vende desde el 22 de septiembre de 2026, en España desde 1.069 € y 2.019 €.</strong> El M6 admite 16, 24 o 32GB (153GB/s con 16GB, 170GB/s por encima); el M5 Pro, 24, 48 o 64GB (307GB/s). Según Apple, el M6 procesa prompts de LLM en LM Studio hasta 4,8 veces más rápido que el M4.',
          'El sitio japonés [Gorime probó un Mac mini M5 Pro de 24GB](https://gori.me/?p=170492) en Ollama: unos 56 tokens/s con qwen2.5 7B, 30 con 14B y menos de 2 con 32B, que usó intercambio en disco. La memoria, y no solo el chip, limita el tamaño del modelo. PromptQuorum no lo ha probado.',
          'No compres un M4 solo por ser más antiguo. Compara la oferta con los precios del M6 y del M5 Pro; si la diferencia es pequeña, el chip nuevo suele ser la mejor compra.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.apple.com/shop/buy-mac/mac-mini',
            productName: 'Apple Mac Mini (línea actual)',
            productCategory: 'mini-pc',
            priceRange: 'Desde 1.069 € (M6) / 2.019 € (M5 Pro)',
            label: 'Comparar precios actuales del Mac mini en Apple.com',
          },
        ],
      },
      software: {
        id: 'software',
        title: 'Software para LLM local: Ollama, LM Studio, MLX',
        content: [
          'Ollama, LM Studio y el propio framework MLX de Apple funcionan de forma nativa en Apple Silicon mediante aceleración de GPU Metal — sin un pool de VRAM separado que configurar ni drivers CUDA que instalar.',
          'El flujo habitual: instala Ollama o LM Studio, descarga un modelo y ejecútalo; la aceleración Metal es automática. MLX es el framework de Apple para quienes se manejan con Python; Ollama es un comienzo sencillo.',
          'Para probar con Ollama, ejecuta ollama run qwen3:8b y luego ollama ps para ver el uso de memoria. Como servidor doméstico: por defecto, Ollama solo atiende al propio Mac; las [preguntas frecuentes de Ollama](https://docs.ollama.com/faq) explican OLLAMA_HOST. Ábrelo solo a una red de confianza.',
        ],
      },
      rightForYou: {
        id: 'right-for-you',
        title: '¿Es el Mac Mini M4 adecuado para ti?',
        content: [
          '<strong>Compra un Mac Mini M4 si</strong> quieres un equipo silencioso, compacto y de bajo consumo para IA local, ya usas dispositivos Apple y tus modelos caben en 16-64GB.',
          '<strong>Elige un PC con GPU dedicada si</strong> necesitas el máximo de tokens por segundo (muchos motores de inferencia admiten primero CUDA), quieres ampliar la RAM o añadir otra GPU más adelante, o planeas un equipo multi-GPU para modelos 70B+.',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: 'Conclusión',
        content: [
          '<strong>Si un M4 de 24GB es claramente más barato que el Mac mini M6, sigue siendo una buena compra para LLM local.</strong> Si el precio se acerca, compra el modelo nuevo. Si la velocidad importa más que el tamaño y el consumo, un equipo con GPU NVIDIA dedicada suele ser más rápido en modelos que caben en su VRAM; consulta nuestra <a href="/es/local-llms/apple-silicon-vs-nvidia-gpu-local-llm">comparativa Apple Silicon vs. GPU NVIDIA</a>.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre el Mac Mini M4 para LLMs locales',
        faqs: [
          {
            q: '¿Puede el Mac Mini M4 ejecutar modelos 8B?',
            a: 'Sí. El Mac Mini M4 base con 16GB de memoria unificada ejecuta modelos 8B en cuantización Q4, pero solo quedan unos 8GB para el modelo tras reservar 8GB para macOS. 24GB (unos 16GB libres) da más margen y también gestiona la mayoría de modelos 14B.',
          },
          {
            q: '¿Qué significa la memoria unificada para los LLMs locales?',
            a: 'La memoria unificada es RAM compartida entre CPU y GPU en Apple Silicon. No hay un pool de VRAM separado, así que los modelos pueden usar la mayor parte, pero no toda: macOS comparte la misma memoria y limita cuánto puede ocupar la GPU. Tampoco se puede ampliar después de la compra.',
          },
          {
            q: '¿Cuánta memoria debo comprar en un Mac Mini M4 para LLMs?',
            a: '24GB es el nivel recomendado: admite modelos 7-8B con margen y la mayoría de 14B en Q4. Para modelos 30B, compra 48 o 64GB en un M4 Pro. Dimensiona según el modelo más grande que vayas a usar, porque la memoria es fija.',
          },
          {
            q: '¿Debo comprar un M4 ahora o esperar la nueva generación?',
            a: 'La tienda de Apple ya solo ofrece el Mac mini M6 (desde 1.069 €) y el M5 Pro (desde 2.019 €). Un M4 sigue siendo razonable si es claramente más barato; si la diferencia es pequeña, el chip nuevo suele ser mejor a largo plazo.',
          },
          {
            q: '¿Necesito software adicional para ejecutar LLMs en un Mac Mini M4?',
            a: 'No se necesitan drivers especiales. Ollama, LM Studio y MLX soportan la aceleración GPU Apple Metal en el M4 de serie. Instala la aplicación, descarga un modelo y ejecuta.',
          },
          {
            q: '¿Qué modelo ejecutar según la memoria del Mac mini?',
            a: 'Para empezar: qwen3:8b con 16GB, qwen3:14b con 24GB, qwen3.6:27b con 32GB y qwen3.6:35b con 48 o 64GB. Se basa en los tamaños de descarga de Ollama más espacio para macOS y el contexto; PromptQuorum no los ha probado en estos Mac.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Soporte de Apple: especificaciones del Mac mini (2024)](https://support.apple.com/en-us/121555)',
          '[Apple Newsroom: Mac mini con M6 y M5 Pro](https://www.apple.com/es/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/)',
          '[Biblioteca de Ollama: tamaños de qwen3 y qwen3.6](https://ollama.com/library/qwen3.6/tags)',
          '[Gorime: análisis del Mac mini M5 Pro (en japonés)](https://gori.me/?p=170492)',
        ],
      },
      related: {
        id: 'related',
        title: 'Lecturas relacionadas',
        items: [
          '[Mejor mini PC para LLM local](/es/prompt-bites/best-mini-pc-for-local-llm) — Mac Mini M4 comparado con mini PCs AMD',
          '[Mejor eGPU para Ollama en un MacBook](/es/prompt-bites/best-egpu-ollama-macbook) — por qué las eGPU no ayudan a la inferencia LLM en Apple Silicon',
          '[Apple Silicon vs. GPU NVIDIA para LLMs locales](/es/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm) — cuándo una GPU discreta supera al Mac mini',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/mac-mini-m4-local-llm-overview-hero-ar.webp',
    title: 'هل ⁨Mac Mini M4⁩ مناسب للنماذج اللغوية المحلية في ⁨2026⁩؟',
    seoTitle: '⁨Mac Mini M4⁩ لتشغيل النماذج ⁨LLM⁩ محلياً ⁨2026⁩',
    metaDescription: '⁨Mac Mini M4⁩ للنماذج المحلية: ⁨16GB⁩ لنماذج ⁨7-8B⁩، و⁨24GB⁩ الأفضل لـ⁨14B⁩، و⁨48GB⁩ (⁨M4 Pro⁩) يصل إلى ⁨32B⁩. أعلنت ⁨Apple⁩ عن جيل ⁨M6/M5 Pro⁩ الجديد في ⁨25⁩ أغسطس ⁨2026⁩ — قارن الأسعار قبل الشراء.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    current_models_mentioned: ['qwen3', 'qwen3.6', 'qwen2.5'],
    current_hardware_mentioned: ['Mac Mini M4', 'Mac Mini M4 Pro', 'Mac Mini M6', 'Mac Mini M5 Pro'],
    educationalLevel: 'Intermediate',
    audience: 'المشترون الذين يقيّمون Mac Mini M4 لتشغيل النماذج اللغوية الكبيرة محلياً',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-mini-pcs-local-llm',
    siblingBites: ['best-mini-pc-for-local-llm', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5 دقائق قراءة',
    leadAnswerBlock:
      'نعم، لا يزال ⁨Mac Mini M4⁩ مناسباً للنماذج اللغوية المحلية إذا وجدته بخصم واضح. متجر ⁨Apple⁩ يعرض الآن طرازي ⁨M6⁩ و⁨M5 Pro⁩ فقط، لذا فإن ⁨M4⁩ يكون من المخزون المتبقي أو مُجدَّداً أو مستعملاً. اختر ⁨24GB⁩ لنماذج ⁨14B⁩، فالذاكرة غير قابلة للترقية. يتوفر ⁨M4⁩ بسعة ⁨16⁩ أو ⁨24⁩ أو ⁨32GB⁩، و⁨M4 Pro⁩ بسعة ⁨24⁩ أو ⁨48⁩ أو ⁨64GB⁩.',
    toc: [
      { label: 'إجابة سريعة', anchor: '#quick-answer' },
      { label: 'أفضل إعداد', anchor: '#best-pick' },
      { label: '16GB مقابل 24GB مقابل 48GB', anchor: '#memory-tiers' },
      { label: 'M4 مقابل M4 Pro', anchor: '#m4-vs-pro' },
      { label: 'ماذا عن Mac Mini الجديد؟', anchor: '#newer-gen' },
      { label: 'برمجيات النماذج المحلية', anchor: '#software' },
      { label: 'هل هو مناسب لك؟', anchor: '#right-for-you' },
      { label: 'الخلاصة', anchor: '#bottom-line' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'قراءات ذات صلة', anchor: '#related' },
    ],
    intro:
      'يستخدم ⁨Mac Mini M4⁩ الذاكرة الموحدة: مجموعة ⁨RAM⁩ واحدة تخدم ⁨CPU⁩ و⁨GPU⁩، دون ⁨VRAM⁩ منفصلة كما في أجهزة ⁨mini PC⁩ ذات البطاقة المنفصلة. السؤالان المهمان: أي سعة ذاكرة تشتري، وهل الأفضل شراء ⁨Mac mini⁩ بشريحة ⁨M6⁩ أو ⁨M5 Pro⁩ (متاح منذ ⁨22⁩ سبتمبر ⁨2026⁩).',
    quickAnswerTop: {
      ar: {
        question: 'هل ⁨Mac Mini M4⁩ جيد لتشغيل النماذج اللغوية المحلية في ⁨2026⁩؟',
        answer: 'نعم، للاستخدام المدمج بسعر جيد. استبدلت ⁨Apple⁩ طراز ⁨M4⁩ بطرازي ⁨M6⁩ و⁨M5 Pro⁩، لذا لا تشترِ ⁨M4⁩ إلا بخصم واضح. قيمة جيدة: ذاكرة موحدة ⁨24GB⁩. لما يتجاوز فئة ⁨14B⁩، الذاكرة أهم من سرعة ⁨CPU⁩.',
        bullets: [
          'الأساسي ⁨M4⁩ (⁨16GB⁩) يشغّل نماذج ⁨7-8B⁩ (يتبقى نحو ⁨8GB⁩ بعد حجز ⁨8GB⁩ لنظام macOS)؛ ⁨24GB⁩ (يتبقى نحو ⁨16GB⁩) يمنح هامشاً حقيقياً لـ⁨14B⁩.',
          'الميزة الرئيسية: ذاكرة موحدة مشتركة بين ⁨CPU⁩ و⁨GPU⁩ — لا حد ⁨VRAM⁩ منفصل.',
          'العيب الرئيسي: الذاكرة ثابتة عند الشراء ولا يمكن ترقيتها لاحقاً.',
          'يعمل مباشرة مع ⁨Ollama⁩ و⁨LM Studio⁩ و⁨MLX⁩ عبر ⁨Apple Metal⁩ — دون إعداد drivers.',
          '⁨Mac mini⁩ بشريحتي ⁨M6⁩ و⁨M5 Pro⁩ متاح منذ ⁨22⁩ سبتمبر ⁨2026⁩ (⁨M6⁩ من ⁨899⁩ دولاراً و⁨M5 Pro⁩ من ⁨1,699⁩ دولاراً). قارن قبل شراء ⁨M4⁩.',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.com/s?k=Mac+Mini+M4+16GB',
        productName: 'Apple Mac Mini M4 16GB',
        productCategory: 'mini-pc',
        priceRange: 'عرض السعر الحالي',
        label: 'عرض سعر Mac Mini M4 16GB',
      },
      {
        url: 'https://www.amazon.com/s?k=Mac+Mini+M4+24GB',
        productName: 'Apple Mac Mini M4 24GB',
        productCategory: 'mini-pc',
        priceRange: 'عرض السعر الحالي',
        label: 'عرض سعر Mac Mini M4 24GB',
      },
      {
        url: 'https://www.amazon.com/s?k=Mac+Mini+M4+Pro+24GB',
        productName: 'Apple Mac Mini M4 Pro 24GB',
        productCategory: 'mini-pc',
        priceRange: 'عرض السعر الحالي',
        label: 'عرض سعر Mac Mini M4 Pro',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'أفضل قيمة: ⁨Mac Mini M4⁩ بذاكرة موحدة ⁨24GB⁩ — مناسب لنماذج ⁨7-8B⁩ مع هامش حقيقي لـ⁨14B⁩ بتكميم ⁨Q4⁩.',
          'خيار اقتصادي: الأساسي ⁨M4⁩ بـ⁨16GB⁩ إذا كنت تخطط فقط لنماذج ⁨7-8B⁩ وتريد أقل سعر دخول.',
          'للنماذج الأكبر: يصل ⁨M4 Pro⁩ إلى ⁨48⁩ أو ⁨64GB⁩ ويشغّل نماذج فئة ⁨30B⁩ بتكميم ⁨Q4⁩؛ بطاقة ⁨NVIDIA⁩ المنفصلة أسرع غالباً إذا اتسعت ذاكرتها للنموذج.',
          'البرامج المدعومة: ⁨Ollama⁩ و⁨LM Studio⁩ و⁨MLX⁩ تعمل جميعها محلياً عبر ⁨Apple Metal⁩ — دون إعداد ⁨CUDA⁩.',
          'الذاكرة غير قابلة للترقية بعد الشراء — اشترِ بناءً على أكبر نموذج تتوقع تشغيله، وليس فقط احتياجك الحالي.',
          'استبدلت ⁨Apple⁩ سلسلة ⁨M4: Mac mini⁩ بشريحة ⁨M6⁩ (من ⁨899⁩ دولاراً) وبشريحة ⁨M5 Pro⁩ (من ⁨1,699⁩ دولاراً) متاحان منذ ⁨22⁩ سبتمبر ⁨2026⁩.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'أفضل إعداد للنماذج اللغوية المحلية',
        content: [
          '<strong>⁨Mac Mini M4⁩ بذاكرة موحدة ⁨24GB⁩ هو الإعداد المستهدف للنماذج اللغوية المحلية — إذا كان سعره أقل بوضوح من جيل ⁨M6⁩ الجديد.</strong> يشغّل ⁨24GB⁩ نماذج ⁨7-8B⁩ بسلاسة، ويترك هامشاً لمعظم نماذج ⁨14B⁩ بتكميم ⁨Q4⁩، بالإضافة إلى نافذة السياق وعبء نظام التشغيل.',
          'اشترِه إذا: كنت تستخدم نماذج ⁨7B-14B⁩ غالباً، وتريد ⁨Ollama⁩ أو ⁨LM Studio⁩ دون إعداد ⁨drivers⁩، وكان سعر ⁨M4⁩ بسعة ⁨24GB⁩ الذي وجدته أقل بوضوح من ⁨Mac mini⁩ بشريحة ⁨M6⁩ (من ⁨899⁩ دولاراً بسعة ⁨16GB⁩).',
          'تجنّبه إذا: كنت تخطط لتشغيل نماذج ⁨30B+⁩ بانتظام (اختر ⁨48⁩ أو ⁨64GB⁩ أو بطاقة ⁨NVIDIA⁩ منفصلة)، أو لم يكن عرض ⁨M4⁩ أرخص بوضوح من الطرازات الجديدة.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M4+24GB',
            productName: 'Apple Mac Mini M4 24GB',
            productCategory: 'mini-pc',
            priceRange: 'عرض السعر الحالي',
            label: 'عرض سعر Mac Mini M4 24GB',
          },
        ],
      },
      memoryTiers: {
        id: 'memory-tiers',
        title: '16GB مقابل 24GB مقابل 48GB: أي مستوى ذاكرة يناسب نماذجك',
        content: [
          '<strong>اشترِ الذاكرة التي تتوقع احتياجها — فهي غير قابلة للترقية بعد الشراء على ⁨Apple Silicon⁩.</strong> الأرقام أدناه تقديرية لتكميم ⁨Q4⁩؛ الهامش المتاح فعلياً يعتمد على طول السياق ومستوى التكميم وعبء وقت التشغيل، لذا اترك هامشاً بدلاً من الشراء عند الحد الأقصى تماماً.',
          'يتوفر ⁨M4⁩ بسعة ⁨16⁩ أو ⁨24⁩ أو ⁨32GB⁩ بعرض نطاق ذاكرة ⁨120GB/s⁩، و⁨M4 Pro⁩ بسعة ⁨24⁩ أو ⁨48⁩ أو ⁨64GB⁩ بعرض ⁨273GB/s⁩. أحجام النماذج في الجدول هي أحجام التنزيل في [⁨Ollama⁩](https://ollama.com/library/qwen3/tags) وليست اختبارات: لم تختبرها ⁨PromptQuorum⁩ على هذه الأجهزة.',
        ],
        columns: ['الذاكرة', 'يناسب بسلاسة', 'مثال (Ollama)', 'الأفضل لـ'],
        rows: [
          { 'الذاكرة': '⁨16GB⁩ (⁨M4⁩)', 'يناسب بسلاسة': 'نماذج ⁨7-8B⁩ (⁨Q4⁩)', 'مثال (Ollama)': '⁨qwen3:8b⁩ (⁨5.2 GB⁩)', 'الأفضل لـ': 'أقل سعر، نموذج صغير واحد' },
          { 'الذاكرة': '⁨24GB⁩ (⁨M4, M4 Pro⁩)', 'يناسب بسلاسة': '⁨7-8B⁩ بهامش، معظم ⁨14B⁩', 'مثال (Ollama)': '⁨qwen3:14b⁩ (⁨9.3 GB⁩)', 'الأفضل لـ': 'المستوى الموصى به' },
          { 'الذاكرة': '⁨32GB⁩ (⁨M4⁩)', 'يناسب بسلاسة': '⁨14B⁩ بهامش، نحو ⁨27B⁩', 'مثال (Ollama)': '⁨qwen3.6:27b⁩ (⁨18 GB⁩)', 'الأفضل لـ': 'نماذج أكبر بالشريحة الأساسية' },
          { 'الذاكرة': '⁨48GB⁩ (⁨M4 Pro⁩)', 'يناسب بسلاسة': '⁨30-35B⁩ (⁨Q4⁩)', 'مثال (Ollama)': '⁨qwen3.6:35b⁩ (⁨23 GB⁩)', 'الأفضل لـ': 'مساحة لسياق طويل' },
          { 'الذاكرة': '⁨64GB⁩ (⁨M4 Pro⁩)', 'يناسب بسلاسة': '⁨30-35B⁩ بسياق طويل', 'مثال (Ollama)': '⁨qwen3.6:35b⁩ (⁨23 GB⁩)', 'الأفضل لـ': 'أعلى سعة في ⁨Mac mini M4⁩' },
        ],
      },
      m4VsPro: {
        id: 'm4-vs-pro',
        title: '⁨Mac Mini M4⁩ مقابل ⁨M4 Pro⁩',
        content: [
          '<strong>⁨M4⁩ الأساسي هو خيار القيمة؛ ويضيف ⁨M4 Pro⁩ معالج رسوميات أسرع وأكثر من ضعف عرض نطاق الذاكرة وسعتي ⁨48⁩ و⁨64GB⁩.</strong> يتوفر ⁨M4⁩ بسعة ⁨16⁩ أو ⁨24⁩ أو ⁨32GB⁩ (⁨120GB/s⁩)، و⁨M4 Pro⁩ بسعة ⁨24⁩ أو ⁨48⁩ أو ⁨64GB⁩ (⁨273GB/s⁩). كلاهما يأتي بسعة ⁨24GB⁩، فتحقق من الشريحة في الإعلان.',
          'اختر ⁨M4⁩ الأساسي إذا كانت الميزانية محدودة وتبقى بين ⁨7B⁩ و⁨14B⁩. اختر ⁨M4 Pro⁩ إذا أردت توليداً أسرع للتوكنات أو نماذج فئة ⁨30B⁩.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M4+16GB',
            productName: 'Apple Mac Mini M4 16GB',
            productCategory: 'mini-pc',
            priceRange: 'عرض السعر الحالي',
            label: 'عرض سعر الأساسي M4',
          },
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M4+Pro+24GB',
            productName: 'Apple Mac Mini M4 Pro 24GB',
            productCategory: 'mini-pc',
            priceRange: 'عرض السعر الحالي',
            label: 'عرض سعر M4 Pro',
          },
        ],
      },
      newerGen: {
        id: 'newer-gen',
        title: 'ماذا عن ⁨Mac Mini⁩ الجديد؟',
        content: [
          '<strong>يُباع ⁨Mac mini⁩ الجديد بشريحتي ⁨M6⁩ و⁨M5 Pro⁩ منذ ⁨22⁩ سبتمبر ⁨2026⁩، بدءاً من ⁨899⁩ و⁨1,699⁩ دولاراً في الولايات المتحدة.</strong> يقبل ⁨M6⁩ سعة ⁨16⁩ أو ⁨24⁩ أو ⁨32GB⁩ (⁨153GB/s⁩ مع ⁨16GB⁩ و⁨170GB/s⁩ فوقها)، و⁨M5 Pro⁩ سعة ⁨24⁩ أو ⁨48⁩ أو ⁨64GB⁩ (⁨307GB/s⁩). وتقول ⁨Apple⁩ إن ⁨M6⁩ يعالج أوامر ⁨LLM⁩ في ⁨LM Studio⁩ أسرع من ⁨M4⁩ بما يصل إلى ⁨4.8⁩ مرات.',
          'اختبر الموقع الياباني [⁨Gorime⁩ جهاز ⁨Mac mini M5 Pro⁩ بسعة ⁨24GB⁩](https://gori.me/?p=170492) عبر ⁨Ollama⁩: نحو ⁨56⁩ توكن/ثانية مع ⁨qwen2.5 7B⁩ و⁨30⁩ مع ⁨14B⁩ وأقل من ⁨2⁩ مع ⁨32B⁩ الذي لجأ إلى الذاكرة على القرص. حجم الذاكرة، لا الشريحة وحدها، يحد حجم النموذج. لم تختبر ⁨PromptQuorum⁩ ذلك.',
          'لا تشترِ ⁨M4⁩ لمجرد أنه أقدم. قارن العرض بأسعار ⁨M6⁩ و⁨M5 Pro⁩؛ إذا كان الفرق صغيراً فالشريحة الأحدث غالباً هي الشراء الأفضل.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.apple.com/shop/buy-mac/mac-mini',
            productName: 'Apple Mac Mini (السلسلة الحالية)',
            productCategory: 'mini-pc',
            priceRange: 'من 899 دولاراً (M6) / 1,699 دولاراً (M5 Pro)',
            label: 'مقارنة أسعار Mac mini الحالية على Apple.com',
          },
        ],
      },
      software: {
        id: 'software',
        title: 'برمجيات النماذج المحلية: ⁨Ollama⁩، ⁨LM Studio⁩، ⁨MLX⁩',
        content: [
          'تعمل ⁨Ollama⁩ و⁨LM Studio⁩ وإطار عمل ⁨MLX⁩ الخاص بـ⁨Apple⁩ جميعها محلياً على ⁨Apple Silicon⁩ عبر تسريع ⁨GPU⁩ من ⁨Metal⁩ — دون مجموعة ⁨VRAM⁩ منفصلة لإعدادها، ودون drivers ⁨CUDA⁩ لتثبيتها.',
          'التدفق المعتاد: ثبّت ⁨Ollama⁩ أو ⁨LM Studio⁩ ونزّل نموذجاً وشغّله؛ تسريع ⁨Metal⁩ تلقائي. إطار ⁨MLX⁩ من ⁨Apple⁩ للمستخدمين المرتاحين مع ⁨Python⁩، و⁨Ollama⁩ نقطة بداية بسيطة.',
          'للتجربة مع ⁨Ollama⁩ شغّل ollama run qwen3:8b ثم ollama ps لمعرفة استهلاك الذاكرة. كخادم منزلي: لا يستقبل ⁨Ollama⁩ افتراضياً إلا من جهاز ⁨Mac⁩ نفسه؛ توضح [أسئلة ⁨Ollama⁩ الشائعة](https://docs.ollama.com/faq) إعداد ⁨OLLAMA⁩_⁨HOST⁩. لا تفتحه إلا لشبكة موثوقة.',
        ],
      },
      rightForYou: {
        id: 'right-for-you',
        title: 'هل ⁨Mac Mini M4⁩ مناسب لك؟',
        content: [
          '<strong>اشترِ ⁨Mac Mini M4⁩ إذا</strong> أردت جهازاً هادئاً وصغيراً وقليل الاستهلاك للذكاء الاصطناعي المحلي، وتستخدم أجهزة ⁨Apple⁩، وتتسع ⁨16-64GB⁩ لنماذجك.',
          '<strong>اختر حاسوباً ببطاقة ⁨GPU⁩ منفصلة إذا</strong> احتجت أقصى عدد توكنات في الثانية (كثير من محركات الاستدلال تدعم ⁨CUDA⁩ أولاً)، أو أردت ترقية ⁨RAM⁩ أو إضافة بطاقة ثانية لاحقاً، أو خططت لإعداد متعدد البطاقات لنماذج ⁨70B+⁩.',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: 'الخلاصة',
        content: [
          '<strong>إذا كان ⁨M4⁩ بسعة ⁨24GB⁩ أرخص بوضوح من ⁨Mac mini⁩ بشريحة ⁨M6⁩، فهو لا يزال شراءً جيداً للنماذج المحلية.</strong> إذا تقارب السعر فاشترِ الطراز الجديد. وإذا كانت السرعة أهم من الحجم والاستهلاك، فإن نظاماً ببطاقة ⁨NVIDIA⁩ منفصلة أسرع غالباً للنماذج التي تتسع لها ذاكرتها؛ راجع <a href="/ar/local-llms/apple-silicon-vs-nvidia-gpu-local-llm">مقارنتنا بين ⁨Apple Silicon⁩ و⁨NVIDIA GPU⁩</a>.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة حول ⁨Mac Mini M4⁩ للنماذج اللغوية المحلية',
        faqs: [
          {
            q: 'هل يستطيع ⁨Mac Mini M4⁩ تشغيل نماذج ⁨8B⁩؟',
            a: 'نعم. ⁨Mac Mini M4⁩ الأساسي بذاكرة موحدة ⁨16GB⁩ يشغّل نماذج ⁨8B⁩ بتكميم ⁨Q4⁩، لكن لا يتبقى للنموذج سوى نحو ⁨8GB⁩ بعد حجز ⁨8GB⁩ لنظام macOS. ⁨24GB⁩ (يتبقى نحو ⁨16GB⁩) يمنح هامشاً أكبر ويتعامل أيضاً مع معظم نماذج ⁨14B⁩.',
          },
          {
            q: 'ما معنى الذاكرة الموحدة بالنسبة للنماذج اللغوية المحلية؟',
            a: 'الذاكرة الموحدة هي ⁨RAM⁩ مشتركة بين ⁨CPU⁩ و⁨GPU⁩ في ⁨Apple Silicon⁩. لا توجد مجموعة ⁨VRAM⁩ منفصلة، لذا يمكن للنماذج استخدام معظمها لا كلها: يتشارك ⁨macOS⁩ الذاكرة نفسها ويحدّ مما يمكن أن تشغله ⁨GPU⁩. كما لا يمكن ترقيتها بعد الشراء.',
          },
          {
            q: 'كم ذاكرة يجب أن أشتري في ⁨Mac Mini M4⁩ للنماذج اللغوية؟',
            a: 'السعة الموصى بها ⁨24GB⁩: تتسع لنماذج ⁨7-8B⁩ بهامش ولمعظم نماذج ⁨14B⁩ بتكميم ⁨Q4⁩. لنماذج فئة ⁨30B⁩ اشترِ ⁨48⁩ أو ⁨64GB⁩ مع ⁨M4 Pro⁩. اختر حسب أكبر نموذج تتوقعه لأن الذاكرة ثابتة.',
          },
          {
            q: 'هل أشتري ⁨M4⁩ الآن أم أنتظر الجيل الجديد؟',
            a: 'متجر ⁨Apple⁩ يعرض الآن ⁨Mac mini⁩ بشريحة ⁨M6⁩ (من ⁨899⁩ دولاراً) و⁨M5 Pro⁩ (من ⁨1,699⁩ دولاراً) فقط. يبقى ⁨M4⁩ معقولاً إذا كان أرخص بوضوح؛ وإذا كان الفرق صغيراً فالشريحة الأحدث غالباً أفضل على المدى الطويل.',
          },
          {
            q: 'هل أحتاج إلى برامج إضافية لتشغيل النماذج اللغوية على ⁨Mac Mini M4⁩؟',
            a: 'لا تحتاج إلى drivers خاصة. ⁨Ollama⁩ و⁨LM Studio⁩ و⁨MLX⁩ تدعم تسريع ⁨Apple Metal GPU⁩ على ⁨M4⁩ بشكل افتراضي. ثبّت التطبيق، نزّل نموذجاً، وشغّله.',
          },
          {
            q: 'أي نموذج أشغّل حسب سعة ذاكرة ⁨Mac mini⁩؟',
            a: 'كنقطة بداية: ⁨qwen3:8b⁩ على ⁨16GB⁩، و⁨qwen3:14b⁩ على ⁨24GB⁩، و⁨qwen3.6:27b⁩ على ⁨32GB⁩، و⁨qwen3.6:35b⁩ على ⁨48⁩ أو ⁨64GB⁩. يستند ذلك إلى أحجام التنزيل في ⁨Ollama⁩ مع مساحة لنظام ⁨macOS⁩ والسياق؛ لم تختبرها ⁨PromptQuorum⁩ على هذه الأجهزة.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[دعم ⁨Apple⁩: المواصفات التقنية لجهاز ⁨Mac mini⁩ (⁨2024⁩)](https://support.apple.com/en-us/121555)',
          '[⁨Apple Newsroom⁩: جهاز ⁨Mac mini⁩ بشريحتي ⁨M6⁩ و⁨M5 Pro⁩](https://www.apple.com/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/)',
          '[مكتبة ⁨Ollama⁩: أحجام نماذج ⁨qwen3⁩ و⁨qwen3.6⁩](https://ollama.com/library/qwen3.6/tags)',
          '[⁨Gorime⁩: مراجعة ⁨Mac mini M5 Pro⁩ (باليابانية)](https://gori.me/?p=170492)',
        ],
      },
      related: {
        id: 'related',
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل mini PC للنماذج اللغوية المحلية](/ar/prompt-bites/best-mini-pc-for-local-llm) — Mac Mini M4 مقارنة بـ mini PCs من AMD',
          '[أفضل eGPU لـ Ollama على MacBook](/ar/prompt-bites/best-egpu-ollama-macbook) — لماذا لا تساعد eGPU في استدلال النماذج اللغوية على Apple Silicon',
          '[⁨Apple Silicon⁩ مقابل ⁨NVIDIA GPU⁩ للنماذج المحلية](/ar/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm) — متى تتفوق بطاقة منفصلة على Mac mini',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/mac-mini-m4-local-llm-overview-hero-ko.webp',
    title: 'Mac Mini M4는 2026년에 로컬 LLM 실행에 적합한가?',
    seoTitle: 'Mac Mini M4 로컬 LLM 2026 | Prompt Bites',
    metaDescription: 'Mac Mini M4 로컬 LLM 가이드: 16GB는 7-8B 모델, 24GB는 14B에 최적, 48GB(M4 Pro)는 32B급까지. Apple은 2026년 8월 25일 M6/M5 Pro 신세대를 발표했습니다 — 구매 전 가격을 비교하세요.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    current_models_mentioned: ['qwen3', 'qwen3.6', 'qwen2.5'],
    current_hardware_mentioned: ['Mac Mini M4', 'Mac Mini M4 Pro', 'Mac Mini M6', 'Mac Mini M5 Pro'],
    educationalLevel: 'Intermediate',
    audience: '로컬 LLM 실행을 위해 Mac Mini M4 구매를 고려하는 사용자',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-mini-pcs-local-llm',
    siblingBites: ['best-mini-pc-for-local-llm', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5분 분량',
    targetKeywords: [
      'Mac Mini M4 로컬 LLM',
      'Mac Mini M4 Pro LLM 추론',
      '애플 실리콘 로컬 AI 모델',
      'Mac Mini M4 Ollama 설정',
      'Mac Mini 통합 메모리 LLM',
    ],
    leadAnswerBlock:
      '네, 확실히 할인된 Mac Mini M4라면 지금도 로컬 LLM을 실행하기에 충분합니다. Apple 스토어에는 이제 M6와 M5 Pro 모델만 있으므로 M4는 재고, 리퍼비시 또는 중고 제품입니다. 14B급 모델에는 24GB를 선택하십시오. 메모리는 업그레이드할 수 없습니다. M4는 16·24·32GB, M4 Pro는 24·48·64GB입니다.',
    toc: [
      { label: '빠른 답변', anchor: '#quick-answer' },
      { label: '최선의 구성', anchor: '#best-pick' },
      { label: '16GB vs 24GB vs 48GB', anchor: '#memory-tiers' },
      { label: 'M4 대 M4 Pro', anchor: '#m4-vs-pro' },
      { label: '새로운 Mac Mini는 어떨까?', anchor: '#newer-gen' },
      { label: '로컬 LLM 소프트웨어', anchor: '#software' },
      { label: '당신에게 맞을까?', anchor: '#right-for-you' },
      { label: '결론', anchor: '#bottom-line' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '출처', anchor: '#sources' },
      { label: '관련 읽기', anchor: '#related' },
    ],
    intro:
      'Mac Mini M4는 통합 메모리를 사용합니다. 하나의 RAM 풀을 CPU와 GPU가 공유하므로 별도 GPU가 있는 미니 PC처럼 따로 분리된 VRAM이 없습니다. 중요한 질문은 두 가지입니다. 어떤 메모리 용량을 살 것인지, 그리고 2026년 9월 22일부터 판매 중인 M6 또는 M5 Pro Mac mini를 선택할 것인지입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Mac Mini M4는 2026년 로컬 LLM 실행에 적합합니까?',
        answer: '네, 좋은 가격이라면 소형 로컬 LLM 용도에 적합합니다. Apple이 M4를 M6와 M5 Pro 모델로 교체했으므로 M4는 확실히 할인된 경우에만 구매하십시오. 가성비 구성은 24GB 통합 메모리입니다. 14B급을 넘으면 CPU 속도보다 메모리가 중요합니다.',
        bullets: [
          '기본 M4(16GB)는 7-8B 모델을 실행할 수 있으며(macOS용 8GB를 확보하면 약 8GB 남음), 24GB(약 16GB 남음)는 14B에 실질적인 여유를 줍니다.',
          '주요 장점: CPU와 GPU가 공유하는 통합 메모리 — 별도의 VRAM 한계 없음.',
          '주요 단점: 메모리는 구매 시 고정되며 이후 업그레이드할 수 없습니다.',
          'Ollama, LM Studio, MLX가 Apple Metal을 통해 즉시 동작 — 드라이버 설정 불필요.',
          'M6·M5 Pro Mac mini는 2026년 9월 22일부터 판매 중입니다(M6 1,499,000원부터, M5 Pro 2,990,000원부터). M4 구매 전에 비교하십시오.',
        ],
        updatedDate: '2026-12',
      },
    },
    schema: {
      inLanguage: 'ko',
      url: 'https://www.promptquorum.com/ko/prompt-bites/mac-mini-m4-local-llm',
      'proficiencyLevel': 'Intermediate',
    },
    breadcrumbSchema: {
      items: [
        { position: 1, name: '홈', url: 'https://www.promptquorum.com/ko' },
        { position: 2, name: 'Prompt Bites', url: 'https://www.promptquorum.com/ko/prompt-bites' },
        { position: 3, name: 'Mac Mini M4 로컬 LLM', url: 'https://www.promptquorum.com/ko/prompt-bites/mac-mini-m4-local-llm' },
      ],
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.com/s?k=Mac+Mini+M4+16GB',
        productName: 'Apple Mac Mini M4 16GB',
        productCategory: 'mini-pc',
        priceRange: '현재 가격 확인',
        label: 'Mac Mini M4 16GB 가격 확인',
      },
      {
        url: 'https://www.amazon.com/s?k=Mac+Mini+M4+24GB',
        productName: 'Apple Mac Mini M4 24GB',
        productCategory: 'mini-pc',
        priceRange: '현재 가격 확인',
        label: 'Mac Mini M4 24GB 가격 확인',
      },
      {
        url: 'https://www.amazon.com/s?k=Mac+Mini+M4+Pro+24GB',
        productName: 'Apple Mac Mini M4 Pro 24GB',
        productCategory: 'mini-pc',
        priceRange: '현재 가격 확인',
        label: 'Mac Mini M4 Pro 가격 확인',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '최고 가성비: 24GB 통합 메모리의 Mac Mini M4 — 7-8B 모델에 원활하고 Q4 기준 14B에도 실질적 여유.',
          '예산형: 7-8B 모델만 계획하고 가장 낮은 시작 가격을 원한다면 기본 M4 16GB.',
          '더 큰 모델: M4 Pro는 48GB 또는 64GB까지 지원하며 Q4 기준 30B급을 실행합니다. 모델이 VRAM에 들어간다면 외장 NVIDIA GPU가 더 빠른 경우가 많습니다.',
          '지원 소프트웨어: Ollama, LM Studio, MLX 모두 Apple Metal을 통해 네이티브로 동작 — CUDA 설정 불필요.',
          '메모리는 구매 후 업그레이드 불가 — 오늘 필요한 만큼이 아니라 실행할 최대 모델 기준으로 구매하세요.',
          'Apple이 M4 라인업을 교체했습니다. M6 Mac mini(1,499,000원부터)와 M5 Pro Mac mini(2,990,000원부터)가 2026년 9월 22일부터 판매 중입니다.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '24GB 통합 메모리의 Mac Mini M4는 별도 VRAM 한계 없이 7-8B 모델을 원활히 실행하는 로컬 LLM용 가성비 구성이지만, Apple의 신형 M6/M5 Pro 세대 가격과 반드시 비교해야 합니다.' },
          { type: 'plain-terms', text: '통합 메모리는 CPU와 GPU가 동일한 RAM 풀을 공유함을 의미합니다. Mac Mini M4의 24GB 전부가 모델 로드에 사용 가능하지만, 구매 후에는 늘릴 수 없습니다.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '로컬 LLM을 위한 최선의 구성',
        content: [
          '<strong>24GB 통합 메모리의 Mac Mini M4는 신형 M6 세대보다 가격이 충분히 낮을 경우 로컬 LLM의 목표 구성입니다.</strong> 24GB는 7-8B 모델을 원활히 실행하고, Q4 양자화 기준 대부분의 14B 모델에 컨텍스트 창과 OS 오버헤드를 위한 여유를 남깁니다.',
          '구매 조건: 주로 7B-14B 모델을 쓰고, 드라이버 설정 없이 Ollama나 LM Studio를 원하며, 찾은 M4 24GB가 M6 Mac mini(16GB 1,499,000원부터)보다 확실히 저렴한 경우.',
          '건너뛸 조건: 30B 이상 모델을 자주 실행할 계획이거나(48GB·64GB 또는 외장 NVIDIA GPU 선택), M4 가격이 신모델보다 확실히 저렴하지 않은 경우.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M4+24GB',
            productName: 'Apple Mac Mini M4 24GB',
            productCategory: 'mini-pc',
            priceRange: '현재 가격 확인',
            label: 'Mac Mini M4 24GB 가격 확인',
          },
        ],
      },
      memoryTiers: {
        id: 'memory-tiers',
        title: '16GB vs 24GB vs 48GB: 모델에 맞는 메모리 단계',
        content: [
          '<strong>필요할 것으로 예상되는 메모리를 구매하세요 — Apple Silicon은 구매 후 메모리를 업그레이드할 수 없습니다.</strong> 아래 수치는 Q4 양자화 기준 대략적인 값이며, 실제 사용 가능한 여유는 컨텍스트 길이, 양자화 수준, 런타임 오버헤드에 따라 달라지므로 딱 맞춰 사지 말고 여유를 두세요.',
          'M4는 16·24·32GB에 메모리 대역폭 120GB/s, M4 Pro는 24·48·64GB에 273GB/s입니다. 표의 모델 크기는 [Ollama](https://ollama.com/library/qwen3/tags) 다운로드 크기이며 테스트 결과가 아닙니다. PromptQuorum은 이 Mac들에서 테스트하지 않았습니다.',
        ],
        columns: ['메모리', '원활하게 실행', '예시 모델 (Ollama)', '적합한 용도'],
        rows: [
          { '메모리': '16GB (M4)', '원활하게 실행': '7-8B 모델 (Q4)', '예시 모델 (Ollama)': 'qwen3:8b (5.2 GB)', '적합한 용도': '최저 가격, 소형 모델 하나' },
          { '메모리': '24GB (M4, M4 Pro)', '원활하게 실행': '여유 있는 7-8B, 대부분의 14B', '예시 모델 (Ollama)': 'qwen3:14b (9.3 GB)', '적합한 용도': '권장 단계' },
          { '메모리': '32GB (M4)', '원활하게 실행': '여유 있는 14B, 27B급', '예시 모델 (Ollama)': 'qwen3.6:27b (18 GB)', '적합한 용도': '기본 칩에서 더 큰 모델' },
          { '메모리': '48GB (M4 Pro)', '원활하게 실행': '30-35B (Q4)', '예시 모델 (Ollama)': 'qwen3.6:35b (23 GB)', '적합한 용도': '긴 컨텍스트 여유' },
          { '메모리': '64GB (M4 Pro)', '원활하게 실행': '긴 컨텍스트의 30-35B', '예시 모델 (Ollama)': 'qwen3.6:35b (23 GB)', '적합한 용도': 'Mac mini M4 최대 용량' },
        ],
      },
      m4VsPro: {
        id: 'm4-vs-pro',
        title: 'Mac Mini M4 대 M4 Pro',
        content: [
          '<strong>기본 M4는 가성비 선택이며, M4 Pro는 더 빠른 GPU, 두 배 이상의 메모리 대역폭, 48GB·64GB 용량을 더합니다.</strong> M4는 16·24·32GB(120GB/s), M4 Pro는 24·48·64GB(273GB/s)입니다. 둘 다 24GB 구성이 있으므로 판매 정보에서 칩을 확인하십시오.',
          '예산이 빠듯하고 7-14B에 머문다면 기본 M4를 선택하십시오. 더 빠른 토큰 생성이나 30B급 모델이 필요하면 M4 Pro를 선택하십시오.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M4+16GB',
            productName: 'Apple Mac Mini M4 16GB',
            productCategory: 'mini-pc',
            priceRange: '현재 가격 확인',
            label: '기본 M4 가격 확인',
          },
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M4+Pro+24GB',
            productName: 'Apple Mac Mini M4 Pro 24GB',
            productCategory: 'mini-pc',
            priceRange: '현재 가격 확인',
            label: 'M4 Pro 가격 확인',
          },
        ],
      },
      newerGen: {
        id: 'newer-gen',
        title: '새로운 Mac Mini는 어떨까?',
        content: [
          '<strong>M6·M5 Pro를 탑재한 신형 Mac mini는 2026년 9월 22일부터 판매 중이며, 국내 가격은 1,499,000원과 2,990,000원부터입니다.</strong> M6는 16·24·32GB(16GB는 153GB/s, 그 이상은 170GB/s), M5 Pro는 24·48·64GB(307GB/s)입니다. Apple은 LM Studio에서 M6의 LLM 프롬프트 처리가 M4보다 최대 4.8배 빠르다고 밝혔습니다.',
          '일본 사이트 [Gorime은 24GB M5 Pro Mac mini를 테스트](https://gori.me/?p=170492)했습니다. Ollama에서 qwen2.5 7B는 약 56토큰/초, 14B는 약 30, 32B는 스왑이 발생해 2 미만이었습니다. 모델 크기의 한계는 칩뿐 아니라 메모리 용량이 정합니다. PromptQuorum은 이를 테스트하지 않았습니다.',
          '단지 구형이라는 이유로 M4를 사지 마십시오. 제시된 가격을 M6·M5 Pro 가격과 비교하고, 차이가 작다면 대체로 신형 칩이 더 나은 선택입니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.apple.com/shop/buy-mac/mac-mini',
            productName: 'Apple Mac Mini (현재 라인업)',
            productCategory: 'mini-pc',
            priceRange: '1,499,000원부터 (M6) / 2,990,000원부터 (M5 Pro)',
            label: 'Apple.com에서 현재 Mac mini 가격 비교',
          },
        ],
      },
      software: {
        id: 'software',
        title: '로컬 LLM 소프트웨어: Ollama, LM Studio, MLX',
        content: [
          'Ollama, LM Studio, 그리고 Apple 자체의 MLX 프레임워크는 모두 Apple Silicon에서 Metal GPU 가속을 통해 네이티브로 동작합니다 — 별도의 VRAM 풀을 설정하거나 CUDA 드라이버를 설치할 필요가 없습니다.',
          '일반적인 흐름은 Ollama나 LM Studio를 설치하고 모델을 내려받아 실행하는 것입니다. Metal 가속은 자동입니다. MLX는 Python에 익숙한 사용자를 위한 Apple의 프레임워크이며, Ollama는 간단한 시작점입니다.',
          'Ollama로 시험하려면 ollama run qwen3:8b을 실행한 뒤 ollama ps로 메모리 사용량을 확인하십시오. 홈 서버로 쓸 경우 Ollama는 기본적으로 해당 Mac에서만 접속할 수 있습니다. [Ollama FAQ](https://docs.ollama.com/faq)에서 OLLAMA_HOST 설정을 안내합니다. 신뢰할 수 있는 네트워크에만 여십시오.',
        ],
      },
      rightForYou: {
        id: 'right-for-you',
        title: 'Mac Mini M4는 당신에게 맞을까?',
        content: [
          '<strong>다음이라면 M4 Mac Mini를 구매하십시오:</strong> 조용하고 작은 저전력 로컬 AI 기기를 원하고, 이미 Apple 기기를 쓰며, 목표 모델이 16-64GB에 들어가는 경우.',
          '<strong>다음이라면 외장 GPU가 있는 PC를 선택하십시오:</strong> 초당 토큰 수를 최대로 원하거나(많은 추론 엔진이 CUDA를 먼저 지원), 나중에 RAM 증설이나 두 번째 GPU 추가를 원하거나, 70B 이상 모델용 다중 GPU 구성을 계획하는 경우.',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: '결론',
        content: [
          '<strong>M4 24GB가 M6 Mac mini보다 확실히 저렴하다면 로컬 LLM용으로 여전히 견고한 선택입니다.</strong> 가격이 비슷하면 신모델을 구매하십시오. 크기와 전력보다 속도가 중요하고 모델이 VRAM에 들어간다면 외장 NVIDIA GPU 시스템이 더 빠른 경우가 많습니다. <a href="/ko/local-llms/apple-silicon-vs-nvidia-gpu-local-llm">Apple Silicon 대 NVIDIA GPU 비교</a>를 참고하십시오.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Mac Mini M4 로컬 LLM에 대한 자주 묻는 질문',
        faqs: [
          {
            q: 'Mac Mini M4는 8B 모델을 실행할 수 있습니까?',
            a: '네. 16GB 통합 메모리를 탑재한 Mac Mini M4 기본형은 Q4 양자화 8B 모델을 실행하지만, macOS용 8GB를 확보하면 모델에 쓸 수 있는 용량은 약 8GB뿐입니다. 24GB(약 16GB 남음)는 더 많은 여유를 주며 대부분의 14B 모델도 처리합니다.',
          },
          {
            q: '통합 메모리는 로컬 LLM에 어떤 의미가 있습니까?',
            a: '통합 메모리는 Apple Silicon에서 CPU와 GPU 간에 공유되는 RAM입니다. 별도의 VRAM 풀이 없으므로 모델이 메모리의 대부분을 사용할 수 있지만 전부는 아닙니다. macOS가 같은 메모리를 공유하며 GPU가 쓸 수 있는 양도 제한합니다. 구매 후에는 업그레이드할 수도 없습니다.',
          },
          {
            q: 'LLM을 위해 Mac Mini M4를 구매할 때 메모리를 얼마나 선택해야 합니까?',
            a: '권장 용량은 24GB입니다. 7-8B 모델에 여유가 있고 Q4 기준 대부분의 14B 모델을 처리합니다. 30B급은 M4 Pro의 48GB 또는 64GB를 선택하십시오. 메모리는 구매 시 고정되므로 사용할 최대 모델에 맞추십시오.',
          },
          {
            q: '지금 M4를 사야 할까요, 신세대를 기다려야 할까요?',
            a: 'Apple 스토어에는 이제 M6(1,499,000원부터)와 M5 Pro(2,990,000원부터) Mac mini만 있습니다. M4가 확실히 저렴하면 여전히 합리적이며, 차이가 작다면 대체로 신형 칩이 장기적으로 낫습니다.',
          },
          {
            q: 'Mac Mini M4에서 LLM을 실행하려면 추가 소프트웨어가 필요합니까?',
            a: '특별한 드라이버가 필요하지 않습니다. Ollama, LM Studio, MLX는 M4에서 Apple Metal GPU 가속을 기본으로 지원합니다. 애플리케이션을 설치하고, 모델을 다운로드하고, 실행하면 됩니다.',
          },
          {
            q: 'Mac mini 메모리 용량별로 어떤 모델을 실행해야 합니까?',
            a: '시작점으로 16GB는 qwen3:8b, 24GB는 qwen3:14b, 32GB는 qwen3.6:27b, 48GB·64GB는 qwen3.6:35b입니다. Ollama 다운로드 크기에 macOS와 컨텍스트 여유를 더한 기준이며, PromptQuorum은 이 Mac들에서 테스트하지 않았습니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Apple 지원: Mac mini(2024) 기술 사양](https://support.apple.com/en-us/121555)',
          '[Apple Newsroom: M6·M5 Pro Mac mini](https://www.apple.com/kr/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/)',
          '[Ollama 라이브러리: qwen3·qwen3.6 모델 크기](https://ollama.com/library/qwen3.6/tags)',
          '[Gorime: M5 Pro Mac mini 리뷰(일본어)](https://gori.me/?p=170492)',
        ],
      },
      related: {
        id: 'related',
        title: '관련 읽기',
        items: [
          '[로컬 LLM을 위한 최고의 미니 PC](/ko/prompt-bites/best-mini-pc-for-local-llm) — Mac Mini M4와 AMD 미니 PC 비교',
          '[MacBook용 Ollama를 위한 최고의 eGPU](/ko/prompt-bites/best-egpu-ollama-macbook) — Apple Silicon에서 LLM 추론에 eGPU가 도움이 되지 않는 이유',
          '[로컬 LLM용 Apple Silicon 대 NVIDIA GPU](/ko/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm) — 독립 GPU가 Mac mini보다 나은 경우',
        ],
      },
    },
  },
}
