import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-en.webp',
    title: 'Strix Halo (Ryzen AI Max) + Ollama Vulkan: Setup and Performance',
    dateModified: '2026-12-13',
    seoTitle: 'Strix Halo Ollama Vulkan: Context Limit & Setup 2026',
    metaDescription: 'Strix Halo (Ryzen AI Max+ 395) with Ollama: ROCm or Vulkan on Linux, Vulkan on Windows, context length settings, 128 GB memory limits and tok/s.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    current_models_mentioned: ['Llama 3.1 8B', 'Qwen3 14B', 'Qwen3 32B', 'Llama 3.3 70B', 'Qwen3-30B-A3B', 'gpt-oss-120b'],
    current_hardware_mentioned: ['Ryzen AI Max 395', 'Ryzen AI Max 385', 'RTX 4090'],
    educationalLevel: 'Intermediate',
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['radeon-6800m-local-llm', 'mac-mini-m4-local-llm'],
    is_living_page: false,
    affiliateDisclosure: true,
    affiliatePage: true,
    audience: 'Linux and Windows users with a Ryzen AI Max (Strix Halo) device who want GPU-accelerated local LLM inference with Ollama',
    readTime: '4 min read',
    leadAnswerBlock: 'Yes — Ollama can use the GPU of a Ryzen AI Max+ 395 (Strix Halo) on both Linux and Windows. On Linux, Ollama\'s GPU documentation lists this chip under ROCm and also offers Vulkan; on Windows, the chip is not on the ROCm list, so Vulkan is the GPU path. Check with `ollama ps` that the model shows 100% GPU, and set the context length yourself: with 48 GB or more of GPU memory, Ollama defaults to 256K tokens, which costs a lot of memory.',
    intro: 'Strix Halo (Ryzen AI Max) is an AMD APU for mini PCs and laptops with up to 128 GB of shared memory. Ollama runs on its RDNA 3.5 graphics through ROCm or Vulkan. This page covers setup, memory limits, context length and published speed figures. PromptQuorum has not tested Ollama on Strix Halo hardware.',
    toc: [
      { label: 'How to Run Ollama with Vulkan', anchor: '#setup' },
      { label: 'How Much of the 128 GB Can the GPU Use?', anchor: '#memory' },
      { label: 'Strix Halo vs RTX 4090', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related' },
    ],
    quickAnswerTop: {
      en: {
        question: 'Does Strix Halo (Ryzen AI Max) work with Ollama via Vulkan?',
        answer: 'Yes. Vulkan is enabled by default in Ollama when the Vulkan backend and driver are present. On Windows it is the GPU path for Strix Halo; on Linux, ROCm is a second option.',
        bullets: [
          'Linux: the Ryzen AI Max+ 395 is on Ollama\'s ROCm support list; Vulkan is available too',
          'Windows: GPU acceleration runs through Vulkan with a current AMD Radeon driver',
          'Up to 128 GB of shared memory; AMD allows up to 96 GB as dedicated graphics memory in Windows',
          'Set OLLAMA_CONTEXT_LENGTH yourself instead of relying on the 256K default',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ryzen AI Max+ 395 (40 RDNA 3.5 compute units, up to 128 GB LPDDR5X) runs Ollama on the GPU through ROCm or Vulkan',
          'Ollama\'s documentation lists the chip for ROCm on Linux only; on Windows use Vulkan, which is on by default',
          'Published llama.cpp Vulkan runs: Qwen3 30B-A3B about 78–85 tok/s, gpt-oss 120B about 34 tok/s, a 70B model about 5 tok/s',
          'Ollama defaults to 256K context at 48 GB or more of GPU memory, so set the value you need',
        ],
      },
      body1: {
        id: 'setup',
        title: 'How to Run Ollama with Vulkan on Strix Halo',
        content: [
          'On Linux, install Ollama with `curl -fsSL https://ollama.com/install.sh | sh`. The script adds the ROCm package when it finds an AMD GPU; ROCm also needs the AMD ROCm v7 driver. Vulkan may need the Mesa or AMD Vulkan driver packages, and on some distributions the `ollama` user must be in the `render` group.',
          'On Windows, install the normal Ollama app and keep the AMD Radeon driver current. No manual llama.cpp build is needed: Vulkan is enabled by default. To switch Vulkan off for a comparison, set `OLLAMA_VULKAN=0` on the server.',
          'Set server options where the server starts, for example `OLLAMA_CONTEXT_LENGTH=65536 ollama serve`, or as environment variables of the systemd service. Ollama enables Flash Attention automatically where the backend supports it; `OLLAMA_FLASH_ATTENTION=1` forces it on.',
          'To check the GPU, run `ollama ps` while a model is loaded. The PROCESSOR column should show 100% GPU. A CPU share means the model did not fit or no GPU backend started; the server log names the backend Ollama picked.',
        ],
        columns: ['Model', 'Ollama tag', 'Download size'],
        rows: [
          { 'Model': 'Llama 3.1 8B', 'Ollama tag': 'llama3.1:8b', 'Download size': '4.9 GB' },
          { 'Model': 'Qwen3 14B', 'Ollama tag': 'qwen3:14b', 'Download size': '9.3 GB' },
          { 'Model': 'Qwen3 32B', 'Ollama tag': 'qwen3:32b', 'Download size': '20 GB' },
          { 'Model': 'Llama 3.3 70B', 'Ollama tag': 'llama3.3:70b', 'Download size': '43 GB' },
          { 'Model': 'gpt-oss 120B', 'Ollama tag': 'gpt-oss:120b', 'Download size': '65 GB' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Minisforum+MS-S1+MAX',
            productName: 'Minisforum MS-S1 MAX (Ryzen AI Max 395, 128 GB)',
            productCategory: 'mini-pc',
            label: 'Check Minisforum MS-S1 MAX price on Amazon',
          },
          {
            url: 'https://www.amazon.com/s?k=GMKtec+EVO-X2',
            productName: 'GMKtec EVO-X2 (Ryzen AI Max+ 395)',
            productCategory: 'mini-pc',
            label: 'Check GMKtec EVO-X2 price on Amazon',
          },
        ],
      },
      memory: {
        id: 'memory',
        title: 'How Much of the 128 GB Can the GPU Use?',
        content: [
          '<strong>The GPU shares system memory, so the limit is a setting, not a fixed card size.</strong> On Windows, AMD Variable Graphics Memory can assign up to 96 GB of a 128 GB system to the GPU ([AMD FAQ](https://www.amd.com/en/blogs/2025/faqs-amd-variable-graphics-memory-vram-ai-model-sizes-quantization-mcp-more.html)).',
          'On Linux, the GTT shared-memory limit can be raised with kernel parameters; a public test setup allocated 120 GB this way ([lhl benchmarks](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench)). Leave memory free for the operating system.',
          'Keep the kernel and firmware current. A community [knowledge base](https://whylucian.github.io/softab/KNOWLEDGE_BASE.html) recommends kernel 6.16.9 or newer because of a video-memory reporting bug in older kernels.',
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo vs RTX 4090: Memory Wins, Speed Loses',
        content: [
          '<strong>Strix Halo trades speed for memory capacity.</strong> An RTX 4090 has 24 GB of VRAM with several times the memory bandwidth of Strix Halo (256 GB/s theoretical), so models that fit in 24 GB run faster on the 4090. Larger models that spill out of 24 GB can still sit fully in GPU memory on a 128 GB Strix Halo system.',
          'Mixture-of-experts (MoE) models suit this hardware: only part of the weights is active per token. The figures below come from public llama.cpp Vulkan tests on 128 GB machines, not from Ollama and not from PromptQuorum. Builds, drivers and quantization change the results.',
          'For the unified-memory alternative on macOS, see the <a href="/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">Mac Mini M4 for local LLMs</a> bite.',
        ],
        columns: ['Model tested', 'Quantization', 'Generation speed'],
        rows: [
          { 'Model tested': 'Llama 2 7B', 'Quantization': 'Q4_0', 'Generation speed': '~48–51 tok/s' },
          { 'Model tested': 'Qwen3 30B-A3B (MoE)', 'Quantization': 'Q4_K_XL', 'Generation speed': '~78–85 tok/s' },
          { 'Model tested': 'gpt-oss 120B (MoE)', 'Quantization': 'MXFP4', 'Generation speed': '~34 tok/s' },
          { 'Model tested': 'Gemma 3 27B', 'Quantization': 'Q4_K_XL', 'Generation speed': '~12 tok/s' },
          { 'Model tested': 'Qwen3 32B', 'Quantization': 'Q8_0', 'Generation speed': '~6 tok/s' },
          { 'Model tested': 'Shisa V2 70B (Llama 3)', 'Quantization': 'Q4_K_M', 'Generation speed': '~5 tok/s' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Strix Halo and Ollama Vulkan',
        faqs: [
          {
            q: 'Does AMD Strix Halo support ROCm in Ollama?',
            a: 'On Linux, yes: Ollama\'s GPU documentation lists the Ryzen AI Max+ 395, Max 390 and Max 385 (gfx1151) under ROCm, which requires the AMD ROCm v7 driver. The Windows ROCm list contains Radeon RX and PRO cards but no Ryzen AI Max, so Windows uses Vulkan.',
          },
          {
            q: 'How does Ryzen AI Max 395 handle a 64K context window on Windows with Ollama?',
            a: 'It runs on the GPU through Vulkan. Set `OLLAMA_CONTEXT_LENGTH` to 65536 (or move the context slider in the Ollama app), load the model and confirm 100% GPU with `ollama ps`. Long prompts take noticeably longer to process than short ones. PromptQuorum has not tested this setup.',
          },
          {
            q: 'Can I use Ollama with Strix Halo Vulkan on Windows?',
            a: 'Yes. Vulkan is enabled by default and most Windows graphics drivers include it, so the standard Ollama installer is enough. You do not have to build llama.cpp yourself.',
          },
          {
            q: 'How do I turn on Ollama Vulkan and check that it is used?',
            a: 'There is nothing to switch on: Vulkan is active when the backend and driver are installed. Disable it with `OLLAMA_VULKAN=0`, pick a device with `GGML_VK_VISIBLE_DEVICES`, and check `ollama ps` plus the server log.',
          },
          {
            q: 'Vulkan or ROCm: which is better on Strix Halo?',
            a: 'It depends on model and build. In a community long-context test with Qwen3 30B-A3B at about 130K tokens, a tuned llama.cpp ROCm branch processed the prompt about three times faster than Vulkan, while generation speed was similar. Standard ROCm builds in the same test were slower at generation than Vulkan. Try both on your model.',
          },
          {
            q: 'What is the largest model that fits on Ryzen AI Max 395?',
            a: 'On a 128 GB system, gpt-oss 120B (65 GB download) and Llama 3.3 70B (43 GB) fit in GPU memory with the limit set high enough. A published test also ran Qwen3 235B-A22B at Q3 quantization at about 15 tok/s. Leave room for the context cache and the operating system.',
          },
          {
            q: 'What context window can Strix Halo handle in Ollama — is there a 64K limit?',
            a: 'There is no 64K limit. Ollama defaults to 4K under 24 GB of GPU memory, 32K at 24–48 GB and 256K from 48 GB. The real ceiling is memory, and `OLLAMA_KV_CACHE_TYPE=q8_0` with Flash Attention roughly halves the context cache compared with f16.',
          },
          {
            q: 'How does Strix Halo compare to Mac Studio for Ollama?',
            a: 'Apple\'s current [Mac Studio](https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra/) offers up to 128 GB at up to 614 GB/s with M5 Max and up to 512 GB at 1.2 TB/s with M5 Ultra, well above Strix Halo\'s 256 GB/s. More bandwidth generally means faster generation. Strix Halo runs Linux or Windows. PromptQuorum has not tested either machine.',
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
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ollama GPU documentation](https://docs.ollama.com/gpu) — ROCm and Vulkan support',
          '[Ollama context length](https://docs.ollama.com/context-length) and [Ollama FAQ](https://docs.ollama.com/faq) — defaults and server settings',
          '[lhl Strix Halo benchmarks](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench) and [llama.cpp performance notes](https://github.com/kyuz0/strixhalo-homelab/blob/main/AI/llamacpp-performance.md) — speed figures',
          '[AMD Ryzen AI Max+ 395 specifications](https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-max-plus-395.html)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-de.webp',
    title: 'Strix Halo (Ryzen AI Max) + Ollama Vulkan: Einrichtung und Performance',
    dateModified: '2026-12-13',
    seoTitle: 'Strix Halo Ollama Vulkan: Kontextlimit & Setup 2026',
    metaDescription: 'Strix Halo (Ryzen AI Max+ 395) mit Ollama: ROCm oder Vulkan unter Linux, Vulkan unter Windows, Kontextlänge, Speichergrenzen bei 128 GB und tok/s.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    affiliateDisclosure: true,
    audience: 'Linux-Nutzer mit einem Ryzen AI Max 395 (Strix Halo) Gerät, die GPU-beschleunigte lokale LLM-Inferenz über Ollama Vulkan einrichten wollen',
    readTime: '4 Min. Lesezeit',
    leadAnswerBlock: 'Ja — Ollama kann die GPU eines Ryzen AI Max+ 395 (Strix Halo) unter Linux und Windows nutzen. Unter Linux führt die GPU-Dokumentation von Ollama den Chip unter ROCm und bietet zusätzlich Vulkan; unter Windows steht er nicht auf der ROCm-Liste, dort ist Vulkan der GPU-Weg. Prüfen Sie mit `ollama ps`, ob das Modell 100% GPU anzeigt, und legen Sie die Kontextlänge selbst fest: Ab 48 GB GPU-Speicher setzt Ollama standardmäßig 256K Token, was viel Speicher kostet.',
    intro: 'Strix Halo (Ryzen AI Max) ist eine AMD-APU für Mini-PCs und Laptops mit bis zu 128 GB gemeinsamem Speicher. Ollama läuft auf der RDNA-3.5-Grafik über ROCm oder Vulkan. Diese Seite behandelt Einrichtung, Speichergrenzen, Kontextlänge und veröffentlichte Geschwindigkeitswerte. PromptQuorum hat Ollama nicht auf Strix-Halo-Hardware getestet.',
    toc: [
      { label: 'Ollama mit Vulkan einrichten', anchor: '#setup' },
      { label: 'Wie viel der 128 GB kann die GPU nutzen?', anchor: '#memory' },
      { label: 'Strix Halo vs. RTX 4090', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related' },
    ],
    quickAnswerTop: {
      de: {
        question: 'Funktioniert Strix Halo (Ryzen AI Max) mit Ollama über Vulkan?',
        answer: 'Ja. Vulkan ist in Ollama standardmäßig aktiv, wenn Vulkan-Backend und Treiber vorhanden sind. Unter Windows ist es der GPU-Weg für Strix Halo; unter Linux ist ROCm eine zweite Möglichkeit.',
        bullets: [
          'Linux: Der Ryzen AI Max+ 395 steht auf Ollamas ROCm-Liste; Vulkan ist ebenfalls verfügbar',
          'Windows: GPU-Beschleunigung läuft über Vulkan mit aktuellem AMD-Radeon-Treiber',
          'Bis zu 128 GB gemeinsamer Speicher; unter Windows erlaubt AMD bis zu 96 GB als Grafikspeicher',
          'Setzen Sie OLLAMA_CONTEXT_LENGTH selbst, statt sich auf den 256K-Standard zu verlassen',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ryzen AI Max+ 395 (40 RDNA-3.5-Recheneinheiten, bis 128 GB LPDDR5X) führt Ollama per ROCm oder Vulkan auf der GPU aus',
          'Ollamas Dokumentation führt den Chip für ROCm nur unter Linux; unter Windows nutzen Sie das standardmäßig aktive Vulkan',
          'Veröffentlichte llama.cpp-Vulkan-Läufe: Qwen3 30B-A3B etwa 78–85 tok/s, gpt-oss 120B etwa 34 tok/s, ein 70B-Modell etwa 5 tok/s',
          'Ab 48 GB GPU-Speicher setzt Ollama 256K Kontext als Standard; stellen Sie den benötigten Wert ein',
        ],
      },
      body1: {
        id: 'setup',
        title: 'Ollama mit Vulkan auf Strix Halo einrichten',
        content: [
          'Unter Linux installieren Sie Ollama mit `curl -fsSL https://ollama.com/install.sh | sh`. Das Skript ergänzt das ROCm-Paket, wenn es eine AMD-GPU findet; ROCm braucht außerdem den AMD-ROCm-v7-Treiber. Für Vulkan sind eventuell die Vulkan-Treiberpakete von Mesa oder AMD nötig, und auf manchen Distributionen muss der Benutzer `ollama` in der Gruppe `render` sein.',
          'Unter Windows installieren Sie die normale Ollama-App und halten den AMD-Radeon-Treiber aktuell. Ein eigener llama.cpp-Build ist nicht nötig: Vulkan ist standardmäßig aktiv. Zum Vergleich ohne Vulkan setzen Sie `OLLAMA_VULKAN=0` am Server.',
          'Servereinstellungen gehören dorthin, wo der Server startet, zum Beispiel `OLLAMA_CONTEXT_LENGTH=65536 ollama serve`, oder als Umgebungsvariablen des systemd-Dienstes. Ollama aktiviert Flash Attention automatisch, wenn das Backend es unterstützt; `OLLAMA_FLASH_ATTENTION=1` erzwingt es.',
          'Zur GPU-Prüfung führen Sie `ollama ps` aus, während ein Modell geladen ist. Die Spalte PROCESSOR sollte 100% GPU zeigen. Ein CPU-Anteil bedeutet, dass das Modell nicht passte oder kein GPU-Backend startete; das Serverprotokoll nennt das gewählte Backend.',
        ],
        columns: ['Modell', 'Ollama-Tag', 'Download-Größe'],
        rows: [
          { 'Modell': 'Llama 3.1 8B', 'Ollama-Tag': 'llama3.1:8b', 'Download-Größe': '4,9 GB' },
          { 'Modell': 'Qwen3 14B', 'Ollama-Tag': 'qwen3:14b', 'Download-Größe': '9,3 GB' },
          { 'Modell': 'Qwen3 32B', 'Ollama-Tag': 'qwen3:32b', 'Download-Größe': '20 GB' },
          { 'Modell': 'Llama 3.3 70B', 'Ollama-Tag': 'llama3.3:70b', 'Download-Größe': '43 GB' },
          { 'Modell': 'gpt-oss 120B', 'Ollama-Tag': 'gpt-oss:120b', 'Download-Größe': '65 GB' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=Minisforum+MS-S1+MAX',
            productName: 'Minisforum MS-S1 MAX (Ryzen AI Max 395, 128 GB)',
            productCategory: 'mini-pc',
            label: 'Minisforum MS-S1 MAX Preis bei Amazon.de prüfen',
          },
          {
            url: 'https://www.mindfactory.de/search_result.php?string=Ryzen+AI+Max+395+Mini+PC',
            productName: 'Mini-PC mit Ryzen AI Max 395',
            productCategory: 'mini-pc',
            label: 'Ryzen AI Max 395 Mini-PC bei Mindfactory.de',
          },
        ],
      },
      memory: {
        id: 'memory',
        title: 'Wie viel der 128 GB kann die GPU nutzen?',
        content: [
          '<strong>Die GPU teilt sich den Arbeitsspeicher, die Grenze ist also eine Einstellung und keine feste Kartengröße.</strong> Unter Windows kann AMD Variable Graphics Memory bis zu 96 GB eines 128-GB-Systems der GPU zuweisen ([AMD-FAQ](https://www.amd.com/en/blogs/2025/faqs-amd-variable-graphics-memory-vram-ai-model-sizes-quantization-mcp-more.html)).',
          'Unter Linux lässt sich die GTT-Grenze für gemeinsamen Speicher per Kernel-Parameter anheben; ein öffentlicher Testaufbau teilte so 120 GB zu ([lhl-Benchmarks](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench)). Lassen Sie Speicher für das Betriebssystem frei.',
          'Halten Sie Kernel und Firmware aktuell. Eine Community-[Wissensdatenbank](https://whylucian.github.io/softab/KNOWLEDGE_BASE.html) empfiehlt Kernel 6.16.9 oder neuer wegen eines Fehlers bei der Anzeige des Grafikspeichers in älteren Kerneln.',
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo vs. RTX 4090: Speicher gewinnt, Geschwindigkeit verliert',
        content: [
          '<strong>Strix Halo tauscht Geschwindigkeit gegen Speicherkapazität.</strong> Eine RTX 4090 hat 24 GB VRAM mit einem Vielfachen der Speicherbandbreite von Strix Halo (theoretisch 256 GB/s), daher laufen Modelle, die in 24 GB passen, auf der 4090 schneller. Größere Modelle können auf einem 128-GB-Strix-Halo-System dennoch vollständig im GPU-Speicher liegen.',
          'Mixture-of-Experts-Modelle (MoE) passen gut zu dieser Hardware: Pro Token ist nur ein Teil der Gewichte aktiv. Die folgenden Werte stammen aus öffentlichen llama.cpp-Vulkan-Tests auf 128-GB-Rechnern, nicht aus Ollama und nicht von PromptQuorum. Builds, Treiber und Quantisierung verändern die Ergebnisse.',
          'Die Unified-Memory-Alternative unter macOS behandelt das Bite <a href="/de/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">Mac Mini M4 für lokale LLMs</a>.',
        ],
        columns: ['Getestetes Modell', 'Quantisierung', 'Generierungstempo'],
        rows: [
          { 'Getestetes Modell': 'Llama 2 7B', 'Quantisierung': 'Q4_0', 'Generierungstempo': '~48–51 tok/s' },
          { 'Getestetes Modell': 'Qwen3 30B-A3B (MoE)', 'Quantisierung': 'Q4_K_XL', 'Generierungstempo': '~78–85 tok/s' },
          { 'Getestetes Modell': 'gpt-oss 120B (MoE)', 'Quantisierung': 'MXFP4', 'Generierungstempo': '~34 tok/s' },
          { 'Getestetes Modell': 'Gemma 3 27B', 'Quantisierung': 'Q4_K_XL', 'Generierungstempo': '~12 tok/s' },
          { 'Getestetes Modell': 'Qwen3 32B', 'Quantisierung': 'Q8_0', 'Generierungstempo': '~6 tok/s' },
          { 'Getestetes Modell': 'Shisa V2 70B (Llama 3)', 'Quantisierung': 'Q4_K_M', 'Generierungstempo': '~5 tok/s' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zu Strix Halo und Ollama Vulkan',
        faqs: [
          {
            q: 'Unterstützt AMD Strix Halo ROCm in Ollama?',
            a: 'Unter Linux ja: Ollamas GPU-Dokumentation führt Ryzen AI Max+ 395, Max 390 und Max 385 (gfx1151) unter ROCm; dafür ist der AMD-ROCm-v7-Treiber nötig. Die ROCm-Liste für Windows enthält Radeon-RX- und PRO-Karten, aber keinen Ryzen AI Max, dort läuft es über Vulkan.',
          },
          {
            q: 'Wie verhält sich der Ryzen AI Max 395 mit einem 64K-Kontextfenster unter Windows mit Ollama?',
            a: 'Er rechnet über Vulkan auf der GPU. Setzen Sie `OLLAMA_CONTEXT_LENGTH` auf 65536 (oder den Kontextregler in der Ollama-App), laden Sie das Modell und prüfen Sie mit `ollama ps` auf 100% GPU. Lange Prompts brauchen spürbar länger als kurze. PromptQuorum hat diese Konfiguration nicht getestet.',
          },
          {
            q: 'Kann ich Ollama mit Strix Halo Vulkan unter Windows verwenden?',
            a: 'Ja. Vulkan ist standardmäßig aktiv und in den meisten Windows-Grafiktreibern enthalten, der normale Ollama-Installer genügt. Sie müssen llama.cpp nicht selbst kompilieren.',
          },
          {
            q: 'Wie aktiviere ich Ollama Vulkan und prüfe, ob es genutzt wird?',
            a: 'Es muss nichts eingeschaltet werden: Vulkan ist aktiv, wenn Backend und Treiber installiert sind. Deaktivieren Sie es mit `OLLAMA_VULKAN=0`, wählen Sie ein Gerät mit `GGML_VK_VISIBLE_DEVICES` und prüfen Sie `ollama ps` sowie das Serverprotokoll.',
          },
          {
            q: 'Vulkan oder ROCm: Was ist besser auf Strix Halo?',
            a: 'Das hängt von Modell und Build ab. In einem Community-Test mit langem Kontext (Qwen3 30B-A3B, rund 130K Token) verarbeitete ein optimierter llama.cpp-ROCm-Zweig den Prompt etwa dreimal schneller als Vulkan, bei ähnlichem Generierungstempo. Standard-ROCm-Builds generierten im selben Test langsamer als Vulkan. Testen Sie beides mit Ihrem Modell.',
          },
          {
            q: 'Was ist das größte Modell, das auf Ryzen AI Max 395 passt?',
            a: 'Auf einem 128-GB-System passen gpt-oss 120B (65 GB Download) und Llama 3.3 70B (43 GB) in den GPU-Speicher, wenn die Grenze hoch genug gesetzt ist. Ein veröffentlichter Test führte auch Qwen3 235B-A22B in Q3-Quantisierung mit etwa 15 tok/s aus. Lassen Sie Platz für den Kontext-Cache und das Betriebssystem.',
          },
          {
            q: 'Welches Kontextfenster schafft Strix Halo in Ollama — gibt es ein 64K-Limit?',
            a: 'Ein 64K-Limit gibt es nicht. Ollama setzt standardmäßig 4K unter 24 GB GPU-Speicher, 32K bei 24–48 GB und 256K ab 48 GB. Die echte Obergrenze ist der Speicher; `OLLAMA_KV_CACHE_TYPE=q8_0` mit Flash Attention halbiert den Kontext-Cache gegenüber f16 ungefähr.',
          },
          {
            q: 'Wie schneidet Strix Halo im Vergleich zum Mac Studio für Ollama ab?',
            a: 'Apples aktueller [Mac Studio](https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra/) bietet mit M5 Max bis zu 128 GB bei bis zu 614 GB/s und mit M5 Ultra bis zu 512 GB bei 1,2 TB/s, deutlich über den 256 GB/s von Strix Halo. Mehr Bandbreite bedeutet in der Regel schnellere Generierung. Strix Halo läuft mit Linux oder Windows. PromptQuorum hat keines der beiden Geräte getestet.',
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
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Ollama GPU-Dokumentation](https://docs.ollama.com/gpu) — ROCm- und Vulkan-Unterstützung',
          '[Ollama Kontextlänge](https://docs.ollama.com/context-length) und [Ollama FAQ](https://docs.ollama.com/faq) — Standardwerte und Servereinstellungen',
          '[lhl Strix-Halo-Benchmarks](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench) und [llama.cpp-Leistungsnotizen](https://github.com/kyuz0/strixhalo-homelab/blob/main/AI/llamacpp-performance.md) — Geschwindigkeitswerte',
          '[Technische Daten AMD Ryzen AI Max+ 395](https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-max-plus-395.html)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-fr.webp',
    title: 'Strix Halo (Ryzen AI Max) + Ollama Vulkan : configuration et performances',
    dateModified: '2026-12-13',
    seoTitle: 'Strix Halo Ollama Vulkan : limite de contexte 2026',
    metaDescription: 'Strix Halo (Ryzen AI Max+ 395) avec Ollama : ROCm ou Vulkan sous Linux, Vulkan sous Windows, longueur de contexte, limites mémoire à 128 Go et tok/s.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    affiliateDisclosure: true,
    audience: 'Utilisateurs Linux disposant d\'un Ryzen AI Max 395 (Strix Halo) souhaitant configurer l\'inférence LLM locale accélérée GPU via Ollama Vulkan',
    readTime: '4 min de lecture',
    leadAnswerBlock: 'Oui — Ollama peut utiliser le GPU d\'un Ryzen AI Max+ 395 (Strix Halo) sous Linux comme sous Windows. Sous Linux, la documentation GPU d\'Ollama classe cette puce sous ROCm et propose aussi Vulkan ; sous Windows, elle ne figure pas dans la liste ROCm, Vulkan est donc la voie GPU. Vérifiez avec `ollama ps` que le modèle affiche 100% GPU, et fixez vous-même la longueur de contexte : à partir de 48 Go de mémoire GPU, Ollama prend par défaut 256K tokens, ce qui coûte beaucoup de mémoire.',
    intro: 'Strix Halo (Ryzen AI Max) est un APU AMD pour mini PC et portables, avec jusqu\'à 128 Go de mémoire partagée. Ollama fonctionne sur sa partie graphique RDNA 3.5 via ROCm ou Vulkan. Cette page traite de la configuration, des limites mémoire, du contexte et des vitesses publiées. PromptQuorum n\'a pas testé Ollama sur du matériel Strix Halo.',
    toc: [
      { label: 'Comment configurer Ollama avec Vulkan', anchor: '#setup' },
      { label: 'Quelle part des 128 Go le GPU peut-il utiliser ?', anchor: '#memory' },
      { label: 'Strix Halo vs RTX 4090', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related' },
    ],
    quickAnswerTop: {
      fr: {
        question: 'Strix Halo (Ryzen AI Max) fonctionne-t-il avec Ollama via Vulkan ?',
        answer: 'Oui. Vulkan est activé par défaut dans Ollama quand le backend et le pilote Vulkan sont présents. Sous Windows, c\'est la voie GPU pour Strix Halo ; sous Linux, ROCm est une seconde option.',
        bullets: [
          'Linux : le Ryzen AI Max+ 395 figure dans la liste ROCm d\'Ollama ; Vulkan est aussi disponible',
          'Windows : l\'accélération GPU passe par Vulkan avec un pilote AMD Radeon à jour',
          'Jusqu\'à 128 Go de mémoire partagée ; sous Windows, AMD permet jusqu\'à 96 Go de mémoire graphique',
          'Définissez OLLAMA_CONTEXT_LENGTH vous-même au lieu de garder le défaut de 256K',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Le Ryzen AI Max+ 395 (40 unités de calcul RDNA 3.5, jusqu\'à 128 Go LPDDR5X) exécute Ollama sur GPU via ROCm ou Vulkan',
          'La documentation d\'Ollama ne liste la puce pour ROCm que sous Linux ; sous Windows, utilisez Vulkan, actif par défaut',
          'Mesures llama.cpp Vulkan publiées : Qwen3 30B-A3B environ 78–85 tok/s, gpt-oss 120B environ 34 tok/s, un modèle 70B environ 5 tok/s',
          'À partir de 48 Go de mémoire GPU, Ollama prend 256K de contexte par défaut : réglez la valeur utile',
        ],
      },
      body1: {
        id: 'setup',
        title: 'Comment faire tourner Ollama avec Vulkan sur Strix Halo',
        content: [
          'Sous Linux, installez Ollama avec `curl -fsSL https://ollama.com/install.sh | sh`. Le script ajoute le paquet ROCm s\'il détecte un GPU AMD ; ROCm exige aussi le pilote AMD ROCm v7. Vulkan peut demander les paquets de pilotes Vulkan de Mesa ou d\'AMD, et sur certaines distributions l\'utilisateur `ollama` doit appartenir au groupe `render`.',
          'Sous Windows, installez l\'application Ollama habituelle et gardez le pilote AMD Radeon à jour. Aucune compilation de llama.cpp n\'est nécessaire : Vulkan est activé par défaut. Pour comparer sans Vulkan, définissez `OLLAMA_VULKAN=0` côté serveur.',
          'Les options se règlent là où le serveur démarre, par exemple `OLLAMA_CONTEXT_LENGTH=65536 ollama serve`, ou comme variables d\'environnement du service systemd. Ollama active Flash Attention automatiquement quand le backend le permet ; `OLLAMA_FLASH_ATTENTION=1` la force.',
          'Pour vérifier le GPU, lancez `ollama ps` pendant qu\'un modèle est chargé. La colonne PROCESSOR doit indiquer 100% GPU. Une part CPU signifie que le modèle ne tenait pas ou qu\'aucun backend GPU n\'a démarré ; le journal du serveur nomme le backend choisi.',
        ],
        columns: ['Modèle', 'Tag Ollama', 'Taille à télécharger'],
        rows: [
          { 'Modèle': 'Llama 3.1 8B', 'Tag Ollama': 'llama3.1:8b', 'Taille à télécharger': '4,9 Go' },
          { 'Modèle': 'Qwen3 14B', 'Tag Ollama': 'qwen3:14b', 'Taille à télécharger': '9,3 Go' },
          { 'Modèle': 'Qwen3 32B', 'Tag Ollama': 'qwen3:32b', 'Taille à télécharger': '20 Go' },
          { 'Modèle': 'Llama 3.3 70B', 'Tag Ollama': 'llama3.3:70b', 'Taille à télécharger': '43 Go' },
          { 'Modèle': 'gpt-oss 120B', 'Tag Ollama': 'gpt-oss:120b', 'Taille à télécharger': '65 Go' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=Minisforum+MS-S1+MAX',
            productName: 'Minisforum MS-S1 MAX (Ryzen AI Max 395, 128 Go)',
            productCategory: 'mini-pc',
            label: 'Vérifier le prix du Minisforum MS-S1 MAX sur Amazon.fr',
          },
          {
            url: 'https://www.ldlc.com/recherche/Ryzen+AI+Max+395/',
            productName: 'Mini PC Ryzen AI Max 395',
            productCategory: 'mini-pc',
            label: 'Ryzen AI Max 395 mini PC sur LDLC',
          },
        ],
      },
      memory: {
        id: 'memory',
        title: 'Quelle part des 128 Go le GPU peut-il utiliser ?',
        content: [
          '<strong>Le GPU partage la mémoire système : la limite est un réglage, pas une taille de carte fixe.</strong> Sous Windows, AMD Variable Graphics Memory peut attribuer au GPU jusqu\'à 96 Go d\'un système de 128 Go ([FAQ AMD](https://www.amd.com/en/blogs/2025/faqs-amd-variable-graphics-memory-vram-ai-model-sizes-quantization-mcp-more.html)).',
          'Sous Linux, la limite de mémoire partagée GTT se relève avec des paramètres du noyau ; une configuration de test publique a ainsi alloué 120 Go ([benchmarks lhl](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench)). Laissez de la mémoire au système.',
          'Gardez noyau et firmware à jour. Une [base de connaissances](https://whylucian.github.io/softab/KNOWLEDGE_BASE.html) communautaire recommande le noyau 6.16.9 ou plus récent à cause d\'un bogue d\'affichage de la mémoire vidéo dans les anciens noyaux.',
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo vs RTX 4090 : la mémoire gagne, la vitesse perd',
        content: [
          '<strong>Strix Halo échange de la vitesse contre de la capacité mémoire.</strong> Une RTX 4090 a 24 Go de VRAM avec une bande passante plusieurs fois supérieure à celle de Strix Halo (256 Go/s théoriques) : les modèles qui tiennent dans 24 Go y vont plus vite. Les modèles plus gros peuvent tout de même tenir entièrement en mémoire GPU sur un Strix Halo de 128 Go.',
          'Les modèles à mélange d\'experts (MoE) conviennent à ce matériel : seule une partie des poids est active à chaque token. Les chiffres ci-dessous viennent de tests publics llama.cpp Vulkan sur des machines de 128 Go, ni d\'Ollama ni de PromptQuorum. Versions, pilotes et quantification changent les résultats.',
          'Pour l\'alternative à mémoire unifiée sous macOS, voir <a href="/fr/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">Mac Mini M4 pour les LLM locaux</a>.',
        ],
        columns: ['Modèle testé', 'Quantification', 'Vitesse de génération'],
        rows: [
          { 'Modèle testé': 'Llama 2 7B', 'Quantification': 'Q4_0', 'Vitesse de génération': '~48–51 tok/s' },
          { 'Modèle testé': 'Qwen3 30B-A3B (MoE)', 'Quantification': 'Q4_K_XL', 'Vitesse de génération': '~78–85 tok/s' },
          { 'Modèle testé': 'gpt-oss 120B (MoE)', 'Quantification': 'MXFP4', 'Vitesse de génération': '~34 tok/s' },
          { 'Modèle testé': 'Gemma 3 27B', 'Quantification': 'Q4_K_XL', 'Vitesse de génération': '~12 tok/s' },
          { 'Modèle testé': 'Qwen3 32B', 'Quantification': 'Q8_0', 'Vitesse de génération': '~6 tok/s' },
          { 'Modèle testé': 'Shisa V2 70B (Llama 3)', 'Quantification': 'Q4_K_M', 'Vitesse de génération': '~5 tok/s' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur Strix Halo et Ollama Vulkan',
        faqs: [
          {
            q: 'AMD Strix Halo prend-il en charge ROCm dans Ollama ?',
            a: 'Sous Linux, oui : la documentation GPU d\'Ollama liste les Ryzen AI Max+ 395, Max 390 et Max 385 (gfx1151) sous ROCm, avec le pilote AMD ROCm v7. La liste ROCm pour Windows contient des cartes Radeon RX et PRO mais aucun Ryzen AI Max : Windows passe par Vulkan.',
          },
          {
            q: 'Comment le Ryzen AI Max 395 gère-t-il une fenêtre de contexte de 64K sous Windows avec Ollama ?',
            a: 'Il calcule sur le GPU via Vulkan. Réglez `OLLAMA_CONTEXT_LENGTH` sur 65536 (ou le curseur de contexte de l\'application), chargez le modèle et vérifiez 100% GPU avec `ollama ps`. Les longs prompts demandent nettement plus de temps. PromptQuorum n\'a pas testé cette configuration.',
          },
          {
            q: 'Puis-je utiliser Ollama avec Strix Halo Vulkan sous Windows ?',
            a: 'Oui. Vulkan est activé par défaut et inclus dans la plupart des pilotes graphiques Windows : l\'installateur Ollama standard suffit, sans compiler llama.cpp.',
          },
          {
            q: 'Comment activer Ollama Vulkan et vérifier qu\'il est utilisé ?',
            a: 'Il n\'y a rien à activer : Vulkan fonctionne dès que le backend et le pilote sont installés. Désactivez-le avec `OLLAMA_VULKAN=0`, choisissez un périphérique avec `GGML_VK_VISIBLE_DEVICES` et contrôlez `ollama ps` ainsi que le journal du serveur.',
          },
          {
            q: 'Vulkan ou ROCm : lequel est le meilleur sur Strix Halo ?',
            a: 'Cela dépend du modèle et de la version. Dans un test communautaire en long contexte (Qwen3 30B-A3B, environ 130K tokens), une branche ROCm optimisée de llama.cpp a traité le prompt environ trois fois plus vite que Vulkan, pour une vitesse de génération proche. Les versions ROCm standard généraient moins vite que Vulkan dans ce test. Essayez les deux.',
          },
          {
            q: 'Quel est le plus grand modèle qui tient sur Ryzen AI Max 395 ?',
            a: 'Sur un système de 128 Go, gpt-oss 120B (65 Go à télécharger) et Llama 3.3 70B (43 Go) tiennent en mémoire GPU si la limite est assez haute. Un test publié a aussi exécuté Qwen3 235B-A22B en quantification Q3 à environ 15 tok/s. Gardez de la place pour le cache de contexte et le système.',
          },
          {
            q: 'Quelle fenêtre de contexte Strix Halo gère-t-il dans Ollama — y a-t-il une limite de 64K ?',
            a: 'Il n\'y a pas de limite à 64K. Ollama prend par défaut 4K sous 24 Go de mémoire GPU, 32K entre 24 et 48 Go et 256K à partir de 48 Go. Le vrai plafond est la mémoire ; `OLLAMA_KV_CACHE_TYPE=q8_0` avec Flash Attention divise environ par deux le cache de contexte par rapport à f16.',
          },
          {
            q: 'Comment Strix Halo se compare-t-il au Mac Studio pour Ollama ?',
            a: 'Le [Mac Studio](https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra/) actuel offre jusqu\'à 128 Go à 614 Go/s avec M5 Max et jusqu\'à 512 Go à 1,2 To/s avec M5 Ultra, bien au-dessus des 256 Go/s de Strix Halo. Plus de bande passante signifie en général une génération plus rapide. Strix Halo tourne sous Linux ou Windows. PromptQuorum n\'a testé aucune des deux machines.',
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
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Documentation GPU d\'Ollama](https://docs.ollama.com/gpu) — prise en charge ROCm et Vulkan',
          '[Longueur de contexte Ollama](https://docs.ollama.com/context-length) et [FAQ Ollama](https://docs.ollama.com/faq) — valeurs par défaut et réglages serveur',
          '[Benchmarks Strix Halo de lhl](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench) et [notes de performance llama.cpp](https://github.com/kyuz0/strixhalo-homelab/blob/main/AI/llamacpp-performance.md) — vitesses',
          '[Fiche technique AMD Ryzen AI Max+ 395](https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-max-plus-395.html)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-ja.webp',
    title: 'Strix Halo（Ryzen AI Max）+ Ollama Vulkan：セットアップとパフォーマンス',
    dateModified: '2026-12-13',
    seoTitle: 'Strix Halo Ollama Vulkan：コンテキスト上限と設定 2026',
    metaDescription: 'Strix Halo（Ryzen AI Max+ 395）でOllama：LinuxはROCmかVulkan、WindowsはVulkan。コンテキスト長、128 GBのメモリ上限、tok/sを解説。',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    affiliateDisclosure: true,
    audience: 'Ryzen AI Max 395（Strix Halo）搭載デバイスでOllama VulkanによるGPU加速LLM推論を設定したいLinuxユーザー',
    readTime: '4分で読める',
    leadAnswerBlock: 'はい — OllamaはLinuxでもWindowsでもRyzen AI Max+ 395（Strix Halo）のGPUを利用できます。LinuxではOllamaのGPUドキュメントがこのチップをROCm対応として掲載しており、Vulkanも使えます。WindowsではROCm対応リストにないため、GPU利用はVulkan経由です。`ollama ps`でモデルが100% GPUと表示されることを確認し、コンテキスト長は自分で設定してください。GPUメモリが48 GB以上の場合、Ollamaの既定値は256Kトークンで、多くのメモリを消費します。',
    intro: 'Strix Halo（Ryzen AI Max）は、最大128 GBの共有メモリを持つミニPC・ノートPC向けのAMD APUです。OllamaはRDNA 3.5グラフィックス上でROCmまたはVulkanを使って動作します。このページではセットアップ、メモリ上限、コンテキスト長、公開されている速度を扱います。PromptQuorumはStrix Halo実機でOllamaをテストしていません。',
    toc: [
      { label: 'Ollama with Vulkanの設定方法', anchor: '#setup' },
      { label: '128 GBのうちGPUはどれだけ使えるか', anchor: '#memory' },
      { label: 'Strix Halo対RTX 4090', anchor: '#comparison' },
      { label: 'よくある質問', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
    ],
    quickAnswerTop: {
      ja: {
        question: 'Strix Halo（Ryzen AI Max）はVulkan経由でOllamaと動作しますか？',
        answer: 'はい。VulkanバックエンドとドライバーがあればOllamaではVulkanが既定で有効です。WindowsではStrix HaloのGPU利用手段となり、LinuxではROCmも選べます。',
        bullets: [
          'Linux：Ryzen AI Max+ 395はOllamaのROCm対応リストに掲載されており、Vulkanも利用できます',
          'Windows：最新のAMD RadeonドライバーでVulkanによるGPU高速化が動きます',
          '共有メモリは最大128 GB。WindowsではAMDがグラフィックスメモリを最大96 GBまで割り当て可能',
          '256Kの既定値に頼らず、OLLAMA_CONTEXT_LENGTHを自分で設定してください',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ryzen AI Max+ 395（RDNA 3.5 40 CU、最大128 GB LPDDR5X）はROCmまたはVulkanでOllamaをGPU実行します',
          'OllamaのドキュメントでROCm対応なのはLinuxのみ。Windowsでは既定で有効なVulkanを使います',
          '公開されたllama.cpp Vulkan測定：Qwen3 30B-A3Bは約78～85 tok/s、gpt-oss 120Bは約34 tok/s、70Bモデルは約5 tok/s',
          'GPUメモリ48 GB以上ではコンテキスト既定値が256Kになるため、必要な値を設定してください',
        ],
      },
      body1: {
        id: 'setup',
        title: 'Strix HaloでOllama with Vulkanを実行する方法',
        content: [
          'Linuxでは`curl -fsSL https://ollama.com/install.sh | sh`でOllamaをインストールします。AMD GPUを検出するとスクリプトがROCmパッケージを追加します。ROCmにはAMD ROCm v7ドライバーも必要です。VulkanにはMesaまたはAMDのVulkanドライバーが必要な場合があり、一部のディストリビューションでは`ollama`ユーザーを`render`グループに追加します。',
          'Windowsでは通常のOllamaアプリをインストールし、AMD Radeonドライバーを最新に保ちます。llama.cppを手動でビルドする必要はありません。Vulkanは既定で有効です。Vulkanなしと比較する場合はサーバーで`OLLAMA_VULKAN=0`を設定します。',
          '設定はサーバー起動側で行います。例：`OLLAMA_CONTEXT_LENGTH=65536 ollama serve`、またはsystemdサービスの環境変数。Flash Attentionは対応バックエンドで自動的に有効になり、`OLLAMA_FLASH_ATTENTION=1`で強制できます。',
          'GPUの確認には、モデル読み込み中に`ollama ps`を実行します。PROCESSOR列が100% GPUならGPU実行です。CPUの割合が出る場合は、モデルが収まらないかGPUバックエンドが起動していません。使用されたバックエンドはサーバーログで確認できます。',
        ],
        columns: ['モデル', 'Ollamaタグ', 'ダウンロードサイズ'],
        rows: [
          { 'モデル': 'Llama 3.1 8B', 'Ollamaタグ': 'llama3.1:8b', 'ダウンロードサイズ': '4.9 GB' },
          { 'モデル': 'Qwen3 14B', 'Ollamaタグ': 'qwen3:14b', 'ダウンロードサイズ': '9.3 GB' },
          { 'モデル': 'Qwen3 32B', 'Ollamaタグ': 'qwen3:32b', 'ダウンロードサイズ': '20 GB' },
          { 'モデル': 'Llama 3.3 70B', 'Ollamaタグ': 'llama3.3:70b', 'ダウンロードサイズ': '43 GB' },
          { 'モデル': 'gpt-oss 120B', 'Ollamaタグ': 'gpt-oss:120b', 'ダウンロードサイズ': '65 GB' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=Minisforum+MS-S1+MAX',
            productName: 'Minisforum MS-S1 MAX（Ryzen AI Max 395、128 GB）',
            productCategory: 'mini-pc',
            label: 'Amazon.co.jpでMinisforum MS-S1 MAXの価格を確認',
          },
          {
            url: 'https://www.dospara.co.jp/search/?category=mini-pc&keyword=Ryzen+AI+Max',
            productName: 'Ryzen AI Max 395搭載ミニPC',
            productCategory: 'mini-pc',
            label: 'ドスパラでRyzen AI Max 395ミニPCを確認',
          },
        ],
      },
      memory: {
        id: 'memory',
        title: '128 GBのうちGPUはどれだけ使えるか',
        content: [
          '<strong>GPUはシステムメモリを共有するため、上限はカードの固定容量ではなく設定で決まります。</strong>WindowsではAMD Variable Graphics Memoryにより、128 GB搭載機の最大96 GBをGPUに割り当てられます（[AMD FAQ](https://www.amd.com/en/blogs/2025/faqs-amd-variable-graphics-memory-vram-ai-model-sizes-quantization-mcp-more.html)）。',
          'LinuxではカーネルパラメータでGTT共有メモリの上限を引き上げられます。公開されたテスト環境では120 GBを割り当てています（[lhlベンチマーク](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench)）。OS用のメモリは残してください。',
          'カーネルとファームウェアは最新に保ちます。コミュニティの[ナレッジベース](https://whylucian.github.io/softab/KNOWLEDGE_BASE.html)は、古いカーネルのビデオメモリ表示の不具合を理由にカーネル6.16.9以降を推奨しています。',
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo対RTX 4090：メモリで勝り、速度で劣る',
        content: [
          '<strong>Strix Haloは速度の代わりにメモリ容量を得ます。</strong>RTX 4090のVRAMは24 GBですが、帯域はStrix Halo（理論値256 GB/s）の数倍あるため、24 GBに収まるモデルは4090のほうが高速です。より大きいモデルでも、128 GBのStrix HaloならGPUメモリに全体を載せられます。',
          'MoE（Mixture-of-Experts）モデルはトークンごとに重みの一部だけが動くため、このハードウェアに向いています。以下の数値は128 GB機で公開されたllama.cpp Vulkanの測定で、OllamaやPromptQuorumの測定ではありません。ビルド、ドライバー、量子化で結果は変わります。',
          'macOSのユニファイドメモリという選択肢は<a href="/ja/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">ローカルLLM向けMac Mini M4</a>をご覧ください。',
        ],
        columns: ['テストしたモデル', '量子化', '生成速度'],
        rows: [
          { 'テストしたモデル': 'Llama 2 7B', '量子化': 'Q4_0', '生成速度': '~48–51 tok/s' },
          { 'テストしたモデル': 'Qwen3 30B-A3B (MoE)', '量子化': 'Q4_K_XL', '生成速度': '~78–85 tok/s' },
          { 'テストしたモデル': 'gpt-oss 120B (MoE)', '量子化': 'MXFP4', '生成速度': '~34 tok/s' },
          { 'テストしたモデル': 'Gemma 3 27B', '量子化': 'Q4_K_XL', '生成速度': '~12 tok/s' },
          { 'テストしたモデル': 'Qwen3 32B', '量子化': 'Q8_0', '生成速度': '~6 tok/s' },
          { 'テストしたモデル': 'Shisa V2 70B (Llama 3)', '量子化': 'Q4_K_M', '生成速度': '~5 tok/s' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Strix HaloとOllama Vulkanに関するよくある質問',
        faqs: [
          {
            q: 'AMD Strix HaloはOllamaでROCmをサポートしていますか？',
            a: 'Linuxではサポートしています。OllamaのGPUドキュメントはRyzen AI Max+ 395、Max 390、Max 385（gfx1151）をROCm対応に挙げており、AMD ROCm v7ドライバーが必要です。WindowsのROCm対応リストはRadeon RXとPROカードのみでRyzen AI Maxはなく、WindowsではVulkanを使います。',
          },
          {
            q: 'Ryzen AI Max 395はWindows上のOllamaで64Kコンテキストウィンドウをどう扱いますか？',
            a: 'Vulkan経由でGPU処理します。`OLLAMA_CONTEXT_LENGTH`を65536にするか、アプリのコンテキストスライダーで設定し、モデルを読み込んで`ollama ps`で100% GPUを確認します。長いプロンプトは短いものよりかなり時間がかかります。PromptQuorumはこの構成をテストしていません。',
          },
          {
            q: 'WindowsでStrix Halo VulkanとOllamaを使用できますか？',
            a: 'はい。Vulkanは既定で有効で、ほとんどのWindowsグラフィックスドライバーに含まれるため、通常のOllamaインストーラーで十分です。llama.cppを自分でビルドする必要はありません。',
          },
          {
            q: 'Ollama Vulkanを有効にして使われているか確認するには？',
            a: '有効化の操作は不要で、バックエンドとドライバーがあればVulkanは動作します。無効化は`OLLAMA_VULKAN=0`、デバイス選択は`GGML_VK_VISIBLE_DEVICES`で行い、`ollama ps`とサーバーログを確認してください。',
          },
          {
            q: 'Strix HaloではVulkanとROCmのどちらがよいですか？',
            a: 'モデルとビルドによります。コミュニティの長文コンテキスト測定（Qwen3 30B-A3B、約130Kトークン）では、調整版のllama.cpp ROCmブランチがVulkanより約3倍速くプロンプトを処理し、生成速度はほぼ同等でした。同じ測定の標準ROCmビルドは生成がVulkanより遅い結果でした。両方を試してください。',
          },
          {
            q: 'Ryzen AI Max 395に収まる最大のモデルは何ですか？',
            a: '128 GB機では、上限を十分に上げればgpt-oss 120B（ダウンロード65 GB）やLlama 3.3 70B（43 GB）がGPUメモリに収まります。公開された測定ではQwen3 235B-A22B（Q3量子化）も約15 tok/sで動作しました。コンテキストキャッシュとOSの余裕を残してください。',
          },
          {
            q: 'Strix HaloはOllamaでどのくらいのコンテキストウィンドウを扱えますか — 64Kの制限はありますか？',
            a: '64Kの制限はありません。Ollamaの既定値はGPUメモリ24 GB未満で4K、24～48 GBで32K、48 GB以上で256Kです。実際の上限はメモリで、`OLLAMA_KV_CACHE_TYPE=q8_0`とFlash Attentionを併用するとコンテキストキャッシュはf16の約半分になります。',
          },
          {
            q: 'OllamaにおいてStrix HaloとMac Studioはどう比較されますか？',
            a: '現行の[Mac Studio](https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra/)は、M5 Maxで最大128 GB・最大614 GB/s、M5 Ultraで最大512 GB・1.2 TB/sで、Strix Haloの256 GB/sを大きく上回ります。帯域が広いほど生成は速くなるのが一般的です。Strix HaloはLinuxかWindowsで動きます。PromptQuorumはどちらもテストしていません。',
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
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Ollama GPUドキュメント](https://docs.ollama.com/gpu) — ROCmとVulkanの対応状況',
          '[Ollamaのコンテキスト長](https://docs.ollama.com/context-length)と[Ollama FAQ](https://docs.ollama.com/faq) — 既定値とサーバー設定',
          '[lhlのStrix Haloベンチマーク](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench)と[llama.cpp性能メモ](https://github.com/kyuz0/strixhalo-homelab/blob/main/AI/llamacpp-performance.md) — 速度の数値',
          '[AMD Ryzen AI Max+ 395の仕様](https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-max-plus-395.html)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-zh.webp',
    title: 'Strix Halo（Ryzen AI Max）+ Ollama Vulkan：配置与性能',
    dateModified: '2026-12-13',
    seoTitle: 'Strix Halo Ollama Vulkan：上下文上限与配置 2026',
    metaDescription: 'Strix Halo（Ryzen AI Max+ 395）运行 Ollama：Linux 用 ROCm 或 Vulkan，Windows 用 Vulkan，含上下文长度、128 GB 内存上限与 tok/s。',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    affiliateDisclosure: true,
    audience: '希望通过 Ollama Vulkan 在 Linux 上配置 GPU 加速本地 LLM 推理的 Ryzen AI Max 395（Strix Halo）设备用户',
    readTime: '4 分钟阅读',
    leadAnswerBlock: '可以——Ollama 在 Linux 和 Windows 上都能使用 Ryzen AI Max+ 395（Strix Halo）的 GPU。在 Linux 上，Ollama 的 GPU 文档将该芯片列入 ROCm 支持，同时也可用 Vulkan；在 Windows 上它不在 ROCm 列表中，因此 GPU 加速走 Vulkan。请用 `ollama ps` 确认模型显示 100% GPU，并自行设置上下文长度：GPU 内存达到 48 GB 及以上时，Ollama 默认使用 256K token，会占用大量内存。',
    intro: 'Strix Halo（Ryzen AI Max）是面向迷你电脑和笔记本的 AMD APU，最多配备 128 GB 共享内存。Ollama 通过 ROCm 或 Vulkan 在其 RDNA 3.5 核显上运行。本页介绍配置、内存上限、上下文长度和公开的速度数据。PromptQuorum 未在 Strix Halo 硬件上测试 Ollama。',
    toc: [
      { label: '如何使用 Vulkan 运行 Ollama', anchor: '#setup' },
      { label: '128 GB 中 GPU 能使用多少？', anchor: '#memory' },
      { label: 'Strix Halo 对比 RTX 4090', anchor: '#comparison' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related' },
    ],
    quickAnswerTop: {
      zh: {
        question: 'Strix Halo（Ryzen AI Max）能通过 Vulkan 使用 Ollama 吗？',
        answer: '可以。只要有 Vulkan 后端和驱动，Ollama 默认启用 Vulkan。在 Windows 上它是 Strix Halo 的 GPU 途径；在 Linux 上还可选用 ROCm。',
        bullets: [
          'Linux：Ryzen AI Max+ 395 在 Ollama 的 ROCm 支持列表中，也可使用 Vulkan',
          'Windows：安装最新 AMD Radeon 驱动后通过 Vulkan 进行 GPU 加速',
          '共享内存最高 128 GB；Windows 下 AMD 允许最多 96 GB 作为显存',
          '请自行设置 OLLAMA_CONTEXT_LENGTH，不要依赖 256K 默认值',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ryzen AI Max+ 395（40 个 RDNA 3.5 计算单元，最高 128 GB LPDDR5X）通过 ROCm 或 Vulkan 在 GPU 上运行 Ollama',
          'Ollama 文档仅在 Linux 上将该芯片列入 ROCm；Windows 请使用默认启用的 Vulkan',
          '公开的 llama.cpp Vulkan 实测：Qwen3 30B-A3B 约 78–85 tok/s，gpt-oss 120B 约 34 tok/s，70B 模型约 5 tok/s',
          'GPU 内存达 48 GB 及以上时默认上下文为 256K，请按需设置',
        ],
      },
      body1: {
        id: 'setup',
        title: '如何在 Strix Halo 上使用 Vulkan 运行 Ollama',
        content: [
          '在 Linux 上，用 `curl -fsSL https://ollama.com/install.sh | sh` 安装 Ollama。脚本检测到 AMD GPU 时会添加 ROCm 包；ROCm 还需要 AMD ROCm v7 驱动。Vulkan 可能需要安装 Mesa 或 AMD 的 Vulkan 驱动包，部分发行版还需将 `ollama` 用户加入 `render` 组。',
          '在 Windows 上，安装常规的 Ollama 应用并保持 AMD Radeon 驱动为最新。无需手动编译 llama.cpp：Vulkan 默认启用。如需对比关闭 Vulkan 的效果，可在服务端设置 `OLLAMA_VULKAN=0`。',
          '参数应设置在服务端启动处，例如 `OLLAMA_CONTEXT_LENGTH=65536 ollama serve`，或作为 systemd 服务的环境变量。后端支持时 Ollama 会自动启用 Flash Attention；`OLLAMA_FLASH_ATTENTION=1` 可强制开启。',
          '检查 GPU：在模型加载状态下运行 `ollama ps`，PROCESSOR 列应显示 100% GPU。若出现 CPU 占比，说明模型放不下或 GPU 后端未启动；服务日志会写明所选后端。',
        ],
        columns: ['模型', 'Ollama 标签', '下载大小'],
        rows: [
          { '模型': 'Llama 3.1 8B', 'Ollama 标签': 'llama3.1:8b', '下载大小': '4.9 GB' },
          { '模型': 'Qwen3 14B', 'Ollama 标签': 'qwen3:14b', '下载大小': '9.3 GB' },
          { '模型': 'Qwen3 32B', 'Ollama 标签': 'qwen3:32b', '下载大小': '20 GB' },
          { '模型': 'Llama 3.3 70B', 'Ollama 标签': 'llama3.3:70b', '下载大小': '43 GB' },
          { '模型': 'gpt-oss 120B', 'Ollama 标签': 'gpt-oss:120b', '下载大小': '65 GB' },
        ],
        affiliateLinks: [
          {
            url: 'https://search.jd.com/Search?keyword=Minisforum+MS-S1+MAX',
            productName: 'Minisforum MS-S1 MAX（Ryzen AI Max 395，128 GB）',
            productCategory: 'mini-pc',
            label: '在京东查看 Minisforum MS-S1 MAX 价格',
          },
          {
            url: 'https://search.jd.com/Search?keyword=Ryzen+AI+Max+395+迷你电脑',
            productName: 'Ryzen AI Max 395 迷你电脑',
            productCategory: 'mini-pc',
            label: '在京东搜索 Ryzen AI Max 395 迷你电脑',
          },
        ],
      },
      memory: {
        id: 'memory',
        title: '128 GB 中 GPU 能使用多少？',
        content: [
          '<strong>GPU 与系统共享内存，上限取决于设置，而不是固定的显卡容量。</strong>Windows 下，AMD Variable Graphics Memory 可将 128 GB 系统中的最多 96 GB 分配给 GPU（[AMD 常见问题](https://www.amd.com/en/blogs/2025/faqs-amd-variable-graphics-memory-vram-ai-model-sizes-quantization-mcp-more.html)）。',
          'Linux 下可通过内核参数提高 GTT 共享内存上限；一套公开的测试环境以此分配了 120 GB（[lhl 基准测试](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench)）。请为操作系统预留内存。',
          '保持内核和固件更新。一份社区[知识库](https://whylucian.github.io/softab/KNOWLEDGE_BASE.html)因旧内核存在显存识别问题，建议使用 6.16.9 或更新的内核。',
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo 对比 RTX 4090：内存胜，速度败',
        content: [
          '<strong>Strix Halo 以速度换内存容量。</strong>RTX 4090 只有 24 GB 显存，但内存带宽是 Strix Halo（理论 256 GB/s）的数倍，因此能装进 24 GB 的模型在 4090 上更快。更大的模型在 128 GB 的 Strix Halo 上仍可完整放入 GPU 内存。',
          '混合专家（MoE）模型很适合这类硬件：每个 token 只激活部分权重。下列数据来自 128 GB 机器上公开的 llama.cpp Vulkan 测试，并非 Ollama 或 PromptQuorum 的测试。版本、驱动和量化方式都会影响结果。',
          'macOS 上的统一内存方案请参阅<a href="/zh/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">用于本地 LLM 的 Mac Mini M4</a>。',
        ],
        columns: ['测试模型', '量化', '生成速度'],
        rows: [
          { '测试模型': 'Llama 2 7B', '量化': 'Q4_0', '生成速度': '~48–51 tok/s' },
          { '测试模型': 'Qwen3 30B-A3B (MoE)', '量化': 'Q4_K_XL', '生成速度': '~78–85 tok/s' },
          { '测试模型': 'gpt-oss 120B (MoE)', '量化': 'MXFP4', '生成速度': '~34 tok/s' },
          { '测试模型': 'Gemma 3 27B', '量化': 'Q4_K_XL', '生成速度': '~12 tok/s' },
          { '测试模型': 'Qwen3 32B', '量化': 'Q8_0', '生成速度': '~6 tok/s' },
          { '测试模型': 'Shisa V2 70B (Llama 3)', '量化': 'Q4_K_M', '生成速度': '~5 tok/s' },
        ],
      },
      faq: {
        id: 'faq',
        title: '关于 Strix Halo 和 Ollama Vulkan 的快速解答',
        faqs: [
          {
            q: 'AMD Strix Halo 在 Ollama 中支持 ROCm 吗？',
            a: '在 Linux 上支持：Ollama 的 GPU 文档将 Ryzen AI Max+ 395、Max 390 和 Max 385（gfx1151）列入 ROCm，需要 AMD ROCm v7 驱动。Windows 的 ROCm 列表只有 Radeon RX 和 PRO 显卡，没有 Ryzen AI Max，因此 Windows 使用 Vulkan。',
          },
          {
            q: 'Ryzen AI Max 395 在 Windows 上通过 Ollama 处理 64K 上下文窗口的表现如何？',
            a: '通过 Vulkan 在 GPU 上运行。将 `OLLAMA_CONTEXT_LENGTH` 设为 65536（或在应用中拖动上下文滑块），加载模型后用 `ollama ps` 确认 100% GPU。长提示的处理时间明显长于短提示。PromptQuorum 未测试此配置。',
          },
          {
            q: '我能在 Windows 上使用 Strix Halo Vulkan 运行 Ollama 吗？',
            a: '可以。Vulkan 默认启用，且多数 Windows 显卡驱动已包含它，用标准 Ollama 安装程序即可，无需自行编译 llama.cpp。',
          },
          {
            q: '如何启用 Ollama Vulkan 并确认它在工作？',
            a: '无需手动开启：后端和驱动安装后 Vulkan 即生效。用 `OLLAMA_VULKAN=0` 关闭，用 `GGML_VK_VISIBLE_DEVICES` 选择设备，并查看 `ollama ps` 和服务日志。',
          },
          {
            q: 'Strix Halo 上 Vulkan 和 ROCm 哪个更好？',
            a: '取决于模型和版本。在一项社区长上下文测试（Qwen3 30B-A3B，约 130K token）中，经调优的 llama.cpp ROCm 分支处理提示比 Vulkan 快约 3 倍，生成速度相近；同一测试中标准 ROCm 版本的生成速度慢于 Vulkan。建议两者都试。',
          },
          {
            q: 'Ryzen AI Max 395 能容纳的最大模型是什么？',
            a: '在 128 GB 系统上，只要上限设得够高，gpt-oss 120B（下载 65 GB）和 Llama 3.3 70B（43 GB）都能放入 GPU 内存。一项公开测试还以 Q3 量化运行了 Qwen3 235B-A22B，约 15 tok/s。请为上下文缓存和操作系统留出空间。',
          },
          {
            q: 'Strix Halo 在 Ollama 中能处理多大的上下文窗口——有 64K 限制吗？',
            a: '没有 64K 限制。Ollama 的默认值为：GPU 内存低于 24 GB 时 4K，24–48 GB 时 32K，48 GB 起 256K。实际上限由内存决定；配合 Flash Attention 设置 `OLLAMA_KV_CACHE_TYPE=q8_0`，上下文缓存约为 f16 的一半。',
          },
          {
            q: 'Strix Halo 与 Mac Studio 在 Ollama 上如何比较？',
            a: '当前的 [Mac Studio](https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra/) 搭载 M5 Max 时最高 128 GB、最高 614 GB/s，搭载 M5 Ultra 时最高 512 GB、1.2 TB/s，远高于 Strix Halo 的 256 GB/s。带宽越高通常生成越快。Strix Halo 运行 Linux 或 Windows。PromptQuorum 未测试这两类机器。',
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
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Ollama GPU 文档](https://docs.ollama.com/gpu) — ROCm 与 Vulkan 支持',
          '[Ollama 上下文长度](https://docs.ollama.com/context-length)与 [Ollama 常见问题](https://docs.ollama.com/faq) — 默认值与服务端设置',
          '[lhl 的 Strix Halo 基准测试](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench)与 [llama.cpp 性能笔记](https://github.com/kyuz0/strixhalo-homelab/blob/main/AI/llamacpp-performance.md) — 速度数据',
          '[AMD Ryzen AI Max+ 395 规格](https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-max-plus-395.html)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-pt.webp',
    title: 'Strix Halo (Ryzen AI Max) + Ollama Vulkan: configuração e desempenho',
    dateModified: '2026-12-13',
    seoTitle: 'Strix Halo Ollama Vulkan: limite de contexto e config 2026',
    metaDescription: 'Strix Halo (Ryzen AI Max+ 395) com Ollama: ROCm ou Vulkan no Linux, Vulkan no Windows, tamanho de contexto, limites de memória com 128 GB e tok/s.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    affiliateDisclosure: true,
    audience: 'Usuários Linux com um dispositivo Ryzen AI Max 395 (Strix Halo) querendo configurar inferência LLM local com aceleração GPU via Ollama Vulkan',
    readTime: '4 min de leitura',
    leadAnswerBlock: 'Sim — o Ollama pode usar a GPU de um Ryzen AI Max+ 395 (Strix Halo) no Linux e no Windows. No Linux, a documentação de GPU do Ollama inclui o chip em ROCm e também oferece Vulkan; no Windows ele não está na lista ROCm, então o caminho de GPU é o Vulkan. Confira com `ollama ps` se o modelo mostra 100% GPU e defina você mesmo o tamanho do contexto: com 48 GB ou mais de memória de GPU, o Ollama usa 256K tokens por padrão, o que gasta muita memória.',
    intro: 'Strix Halo (Ryzen AI Max) é uma APU da AMD para mini PCs e notebooks com até 128 GB de memória compartilhada. O Ollama roda nos gráficos RDNA 3.5 via ROCm ou Vulkan. Esta página trata da configuração, dos limites de memória, do contexto e das velocidades publicadas. O PromptQuorum não testou o Ollama em hardware Strix Halo.',
    toc: [
      { label: 'Como executar Ollama com Vulkan', anchor: '#setup' },
      { label: 'Quanto dos 128 GB a GPU pode usar?', anchor: '#memory' },
      { label: 'Strix Halo vs RTX 4090', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related' },
    ],
    quickAnswerTop: {
      pt: {
        question: 'Strix Halo (Ryzen AI Max) funciona com Ollama via Vulkan?',
        answer: 'Sim. O Vulkan vem ativado por padrão no Ollama quando o backend e o driver Vulkan estão presentes. No Windows é o caminho de GPU para o Strix Halo; no Linux, o ROCm é uma segunda opção.',
        bullets: [
          'Linux: o Ryzen AI Max+ 395 está na lista ROCm do Ollama; o Vulkan também está disponível',
          'Windows: a aceleração por GPU usa Vulkan com um driver AMD Radeon atualizado',
          'Até 128 GB de memória compartilhada; no Windows, a AMD permite até 96 GB como memória gráfica',
          'Defina OLLAMA_CONTEXT_LENGTH você mesmo em vez de confiar no padrão de 256K',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'O Ryzen AI Max+ 395 (40 unidades RDNA 3.5, até 128 GB LPDDR5X) roda o Ollama na GPU via ROCm ou Vulkan',
          'A documentação do Ollama só lista o chip para ROCm no Linux; no Windows use o Vulkan, ativo por padrão',
          'Testes publicados de llama.cpp com Vulkan: Qwen3 30B-A3B cerca de 78–85 tok/s, gpt-oss 120B cerca de 34 tok/s, um modelo 70B cerca de 5 tok/s',
          'Com 48 GB ou mais de memória de GPU, o Ollama usa 256K de contexto por padrão: ajuste o valor necessário',
        ],
      },
      body1: {
        id: 'setup',
        title: 'Como executar Ollama com Vulkan no Strix Halo',
        content: [
          'No Linux, instale o Ollama com `curl -fsSL https://ollama.com/install.sh | sh`. O script adiciona o pacote ROCm quando encontra uma GPU AMD; o ROCm também exige o driver AMD ROCm v7. O Vulkan pode precisar dos pacotes de driver Vulkan do Mesa ou da AMD, e em algumas distribuições o usuário `ollama` precisa estar no grupo `render`.',
          'No Windows, instale o aplicativo normal do Ollama e mantenha o driver AMD Radeon atualizado. Não é preciso compilar o llama.cpp: o Vulkan vem ativado. Para comparar sem Vulkan, defina `OLLAMA_VULKAN=0` no servidor.',
          'As opções são definidas onde o servidor inicia, por exemplo `OLLAMA_CONTEXT_LENGTH=65536 ollama serve`, ou como variáveis de ambiente do serviço systemd. O Ollama ativa o Flash Attention automaticamente quando o backend permite; `OLLAMA_FLASH_ATTENTION=1` força o recurso.',
          'Para verificar a GPU, execute `ollama ps` com um modelo carregado. A coluna PROCESSOR deve mostrar 100% GPU. Uma parte em CPU indica que o modelo não coube ou que nenhum backend de GPU iniciou; o log do servidor informa o backend escolhido.',
        ],
        columns: ['Modelo', 'Tag no Ollama', 'Tamanho do download'],
        rows: [
          { 'Modelo': 'Llama 3.1 8B', 'Tag no Ollama': 'llama3.1:8b', 'Tamanho do download': '4,9 GB' },
          { 'Modelo': 'Qwen3 14B', 'Tag no Ollama': 'qwen3:14b', 'Tamanho do download': '9,3 GB' },
          { 'Modelo': 'Qwen3 32B', 'Tag no Ollama': 'qwen3:32b', 'Tamanho do download': '20 GB' },
          { 'Modelo': 'Llama 3.3 70B', 'Tag no Ollama': 'llama3.3:70b', 'Tamanho do download': '43 GB' },
          { 'Modelo': 'gpt-oss 120B', 'Tag no Ollama': 'gpt-oss:120b', 'Tamanho do download': '65 GB' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Minisforum+MS-S1+MAX',
            productName: 'Minisforum MS-S1 MAX (Ryzen AI Max 395, 128 GB)',
            productCategory: 'mini-pc',
            label: 'Ver preço do Minisforum MS-S1 MAX na Amazon',
          },
          {
            url: 'https://www.amazon.com/s?k=GMKtec+EVO-X2',
            productName: 'GMKtec EVO-X2 (Ryzen AI Max+ 395)',
            productCategory: 'mini-pc',
            label: 'Ver preço do GMKtec EVO-X2 na Amazon',
          },
        ],
      },
      memory: {
        id: 'memory',
        title: 'Quanto dos 128 GB a GPU pode usar?',
        content: [
          '<strong>A GPU compartilha a memória do sistema, então o limite é um ajuste, não o tamanho fixo de uma placa.</strong> No Windows, o AMD Variable Graphics Memory pode atribuir à GPU até 96 GB de um sistema de 128 GB ([FAQ da AMD](https://www.amd.com/en/blogs/2025/faqs-amd-variable-graphics-memory-vram-ai-model-sizes-quantization-mcp-more.html)).',
          'No Linux, o limite de memória compartilhada GTT pode ser ampliado com parâmetros do kernel; uma configuração de teste pública alocou assim 120 GB ([benchmarks de lhl](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench)). Deixe memória para o sistema operacional.',
          'Mantenha o kernel e o firmware atualizados. Uma [base de conhecimento](https://whylucian.github.io/softab/KNOWLEDGE_BASE.html) da comunidade recomenda o kernel 6.16.9 ou mais novo por causa de um bug na leitura da memória de vídeo em kernels antigos.',
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo vs RTX 4090: vence em memória, perde em velocidade',
        content: [
          '<strong>O Strix Halo troca velocidade por capacidade de memória.</strong> Uma RTX 4090 tem 24 GB de VRAM com largura de banda várias vezes maior que a do Strix Halo (256 GB/s teóricos), então modelos que cabem em 24 GB rodam mais rápido nela. Modelos maiores ainda podem caber inteiros na memória de GPU de um Strix Halo de 128 GB.',
          'Modelos de mistura de especialistas (MoE) combinam com esse hardware: só parte dos pesos fica ativa a cada token. Os números abaixo vêm de testes públicos de llama.cpp com Vulkan em máquinas de 128 GB, não do Ollama nem do PromptQuorum. Versões, drivers e quantização mudam os resultados.',
          'Para a alternativa de memória unificada no macOS, veja <a href="/pt/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">Mac Mini M4 para LLMs locais</a>.',
        ],
        columns: ['Modelo testado', 'Quantização', 'Velocidade de geração'],
        rows: [
          { 'Modelo testado': 'Llama 2 7B', 'Quantização': 'Q4_0', 'Velocidade de geração': '~48–51 tok/s' },
          { 'Modelo testado': 'Qwen3 30B-A3B (MoE)', 'Quantização': 'Q4_K_XL', 'Velocidade de geração': '~78–85 tok/s' },
          { 'Modelo testado': 'gpt-oss 120B (MoE)', 'Quantização': 'MXFP4', 'Velocidade de geração': '~34 tok/s' },
          { 'Modelo testado': 'Gemma 3 27B', 'Quantização': 'Q4_K_XL', 'Velocidade de geração': '~12 tok/s' },
          { 'Modelo testado': 'Qwen3 32B', 'Quantização': 'Q8_0', 'Velocidade de geração': '~6 tok/s' },
          { 'Modelo testado': 'Shisa V2 70B (Llama 3)', 'Quantização': 'Q4_K_M', 'Velocidade de geração': '~5 tok/s' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre Strix Halo e Ollama Vulkan',
        faqs: [
          {
            q: 'O AMD Strix Halo tem suporte a ROCm no Ollama?',
            a: 'No Linux, sim: a documentação de GPU do Ollama lista os Ryzen AI Max+ 395, Max 390 e Max 385 (gfx1151) em ROCm, com o driver AMD ROCm v7. A lista ROCm do Windows tem placas Radeon RX e PRO, mas nenhum Ryzen AI Max, então no Windows usa-se o Vulkan.',
          },
          {
            q: 'Como o Ryzen AI Max 395 lida com uma janela de contexto de 64K no Windows com Ollama?',
            a: 'Ele processa na GPU via Vulkan. Defina `OLLAMA_CONTEXT_LENGTH` como 65536 (ou use o controle de contexto no aplicativo), carregue o modelo e confirme 100% GPU com `ollama ps`. Prompts longos demoram bem mais que os curtos. O PromptQuorum não testou essa configuração.',
          },
          {
            q: 'Posso usar Ollama com Strix Halo e Vulkan no Windows?',
            a: 'Sim. O Vulkan vem ativado e está incluído na maioria dos drivers gráficos do Windows, então o instalador normal do Ollama basta. Não é preciso compilar o llama.cpp.',
          },
          {
            q: 'Como ativo o Ollama Vulkan e verifico se está em uso?',
            a: 'Não há nada para ativar: o Vulkan funciona quando o backend e o driver estão instalados. Desative com `OLLAMA_VULKAN=0`, escolha o dispositivo com `GGML_VK_VISIBLE_DEVICES` e confira `ollama ps` e o log do servidor.',
          },
          {
            q: 'Vulkan ou ROCm: qual é melhor no Strix Halo?',
            a: 'Depende do modelo e da versão. Em um teste comunitário de contexto longo (Qwen3 30B-A3B, cerca de 130K tokens), um ramo ROCm otimizado do llama.cpp processou o prompt cerca de três vezes mais rápido que o Vulkan, com geração parecida. As versões ROCm padrão geraram mais devagar que o Vulkan nesse teste. Teste os dois.',
          },
          {
            q: 'Qual é o maior modelo que cabe no Ryzen AI Max 395?',
            a: 'Em um sistema de 128 GB, gpt-oss 120B (65 GB de download) e Llama 3.3 70B (43 GB) cabem na memória de GPU com o limite alto o bastante. Um teste publicado também rodou o Qwen3 235B-A22B em quantização Q3 a cerca de 15 tok/s. Reserve espaço para o cache de contexto e o sistema.',
          },
          {
            q: 'Que janela de contexto o Strix Halo aguenta no Ollama? Há limite de 64K?',
            a: 'Não há limite de 64K. O Ollama usa por padrão 4K abaixo de 24 GB de memória de GPU, 32K entre 24 e 48 GB e 256K a partir de 48 GB. O teto real é a memória; `OLLAMA_KV_CACHE_TYPE=q8_0` com Flash Attention reduz o cache de contexto a cerca de metade em relação a f16.',
          },
          {
            q: 'Como o Strix Halo se compara ao Mac Studio para Ollama?',
            a: 'O [Mac Studio](https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra/) atual oferece até 128 GB a 614 GB/s com M5 Max e até 512 GB a 1,2 TB/s com M5 Ultra, bem acima dos 256 GB/s do Strix Halo. Mais largura de banda costuma significar geração mais rápida. O Strix Halo roda Linux ou Windows. O PromptQuorum não testou nenhuma das duas máquinas.',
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
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Documentação de GPU do Ollama](https://docs.ollama.com/gpu) — suporte a ROCm e Vulkan',
          '[Tamanho de contexto do Ollama](https://docs.ollama.com/context-length) e [FAQ do Ollama](https://docs.ollama.com/faq) — padrões e ajustes do servidor',
          '[Benchmarks Strix Halo de lhl](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench) e [notas de desempenho do llama.cpp](https://github.com/kyuz0/strixhalo-homelab/blob/main/AI/llamacpp-performance.md) — velocidades',
          '[Especificações do AMD Ryzen AI Max+ 395](https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-max-plus-395.html)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-es.webp',
    title: 'Strix Halo (Ryzen AI Max) + Ollama Vulkan: configuración y rendimiento',
    dateModified: '2026-12-13',
    seoTitle: 'Strix Halo Ollama Vulkan: límite de contexto y config 2026',
    metaDescription: 'Strix Halo (Ryzen AI Max+ 395) con Ollama: ROCm o Vulkan en Linux, Vulkan en Windows, longitud de contexto, límites de memoria con 128 GB y tok/s.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    affiliateDisclosure: true,
    audience: 'Usuarios de Linux con un dispositivo Ryzen AI Max 395 (Strix Halo) que quieren configurar inferencia LLM local con aceleración GPU vía Ollama Vulkan',
    readTime: '4 min de lectura',
    leadAnswerBlock: 'Sí — Ollama puede usar la GPU de un Ryzen AI Max+ 395 (Strix Halo) en Linux y en Windows. En Linux, la documentación de GPU de Ollama incluye este chip en ROCm y también ofrece Vulkan; en Windows no está en la lista de ROCm, así que la vía GPU es Vulkan. Comprueba con `ollama ps` que el modelo muestre 100% GPU y fija tú la longitud de contexto: con 48 GB o más de memoria de GPU, Ollama usa 256K tokens por defecto, lo que consume mucha memoria.',
    intro: 'Strix Halo (Ryzen AI Max) es una APU de AMD para mini PCs y portátiles con hasta 128 GB de memoria compartida. Ollama funciona en sus gráficos RDNA 3.5 con ROCm o Vulkan. Esta página cubre la configuración, los límites de memoria, el contexto y las velocidades publicadas. PromptQuorum no ha probado Ollama en hardware Strix Halo.',
    toc: [
      { label: 'Cómo ejecutar Ollama con Vulkan', anchor: '#setup' },
      { label: '¿Cuánta memoria de los 128 GB puede usar la GPU?', anchor: '#memory' },
      { label: 'Strix Halo vs RTX 4090', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related' },
    ],
    quickAnswerTop: {
      es: {
        question: '¿Funciona Strix Halo (Ryzen AI Max) con Ollama mediante Vulkan?',
        answer: 'Sí. Vulkan está activado por defecto en Ollama cuando están presentes el backend y el controlador de Vulkan. En Windows es la vía GPU para Strix Halo; en Linux, ROCm es una segunda opción.',
        bullets: [
          'Linux: el Ryzen AI Max+ 395 está en la lista ROCm de Ollama; Vulkan también está disponible',
          'Windows: la aceleración por GPU usa Vulkan con un controlador AMD Radeon actualizado',
          'Hasta 128 GB de memoria compartida; en Windows, AMD permite hasta 96 GB como memoria gráfica',
          'Define OLLAMA_CONTEXT_LENGTH tú mismo en lugar de confiar en el valor de 256K',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'El Ryzen AI Max+ 395 (40 unidades RDNA 3.5, hasta 128 GB LPDDR5X) ejecuta Ollama en la GPU con ROCm o Vulkan',
          'La documentación de Ollama solo lista el chip para ROCm en Linux; en Windows usa Vulkan, activo por defecto',
          'Pruebas publicadas de llama.cpp con Vulkan: Qwen3 30B-A3B unos 78–85 tok/s, gpt-oss 120B unos 34 tok/s, un modelo 70B unos 5 tok/s',
          'Con 48 GB o más de memoria de GPU, Ollama usa 256K de contexto por defecto: ajusta el valor que necesites',
        ],
      },
      body1: {
        id: 'setup',
        title: 'Cómo ejecutar Ollama con Vulkan en Strix Halo',
        content: [
          'En Linux, instala Ollama con `curl -fsSL https://ollama.com/install.sh | sh`. El script añade el paquete ROCm si detecta una GPU AMD; ROCm necesita además el controlador AMD ROCm v7. Vulkan puede requerir los paquetes de controladores Vulkan de Mesa o de AMD, y en algunas distribuciones el usuario `ollama` debe pertenecer al grupo `render`.',
          'En Windows, instala la aplicación normal de Ollama y mantén actualizado el controlador AMD Radeon. No hace falta compilar llama.cpp: Vulkan está activado por defecto. Para comparar sin Vulkan, define `OLLAMA_VULKAN=0` en el servidor.',
          'Las opciones se fijan donde arranca el servidor, por ejemplo `OLLAMA_CONTEXT_LENGTH=65536 ollama serve`, o como variables de entorno del servicio systemd. Ollama activa Flash Attention automáticamente cuando el backend lo permite; `OLLAMA_FLASH_ATTENTION=1` la fuerza.',
          'Para comprobar la GPU, ejecuta `ollama ps` con un modelo cargado. La columna PROCESSOR debe mostrar 100% GPU. Una parte en CPU indica que el modelo no cabía o que no arrancó ningún backend de GPU; el registro del servidor indica el backend elegido.',
        ],
        columns: ['Modelo', 'Etiqueta Ollama', 'Tamaño de descarga'],
        rows: [
          { 'Modelo': 'Llama 3.1 8B', 'Etiqueta Ollama': 'llama3.1:8b', 'Tamaño de descarga': '4.9 GB' },
          { 'Modelo': 'Qwen3 14B', 'Etiqueta Ollama': 'qwen3:14b', 'Tamaño de descarga': '9.3 GB' },
          { 'Modelo': 'Qwen3 32B', 'Etiqueta Ollama': 'qwen3:32b', 'Tamaño de descarga': '20 GB' },
          { 'Modelo': 'Llama 3.3 70B', 'Etiqueta Ollama': 'llama3.3:70b', 'Tamaño de descarga': '43 GB' },
          { 'Modelo': 'gpt-oss 120B', 'Etiqueta Ollama': 'gpt-oss:120b', 'Tamaño de descarga': '65 GB' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Minisforum+MS-S1+MAX',
            productName: 'Minisforum MS-S1 MAX (Ryzen AI Max 395, 128 GB)',
            productCategory: 'mini-pc',
            label: 'Ver precio del Minisforum MS-S1 MAX en Amazon',
          },
          {
            url: 'https://www.amazon.com/s?k=GMKtec+EVO-X2',
            productName: 'GMKtec EVO-X2 (Ryzen AI Max+ 395)',
            productCategory: 'mini-pc',
            label: 'Ver precio del GMKtec EVO-X2 en Amazon',
          },
        ],
      },
      memory: {
        id: 'memory',
        title: '¿Cuánta memoria de los 128 GB puede usar la GPU?',
        content: [
          '<strong>La GPU comparte la memoria del sistema, así que el límite es un ajuste y no el tamaño fijo de una tarjeta.</strong> En Windows, AMD Variable Graphics Memory puede asignar a la GPU hasta 96 GB de un equipo de 128 GB ([FAQ de AMD](https://www.amd.com/en/blogs/2025/faqs-amd-variable-graphics-memory-vram-ai-model-sizes-quantization-mcp-more.html)).',
          'En Linux, el límite de memoria compartida GTT se amplía con parámetros del kernel; una configuración de pruebas pública asignó así 120 GB ([benchmarks de lhl](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench)). Deja memoria para el sistema operativo.',
          'Mantén actualizados el kernel y el firmware. Una [base de conocimiento](https://whylucian.github.io/softab/KNOWLEDGE_BASE.html) de la comunidad recomienda el kernel 6.16.9 o posterior por un fallo al informar la memoria de vídeo en kernels antiguos.',
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo vs RTX 4090: gana en memoria, pierde en velocidad',
        content: [
          '<strong>Strix Halo cambia velocidad por capacidad de memoria.</strong> Una RTX 4090 tiene 24 GB de VRAM con un ancho de banda varias veces superior al de Strix Halo (256 GB/s teóricos), así que los modelos que caben en 24 GB van más rápido en ella. Los modelos mayores pueden caber enteros en la memoria de GPU de un Strix Halo de 128 GB.',
          'Los modelos de mezcla de expertos (MoE) encajan bien con este hardware: en cada token solo se activa parte de los pesos. Las cifras siguientes proceden de pruebas públicas de llama.cpp con Vulkan en equipos de 128 GB, no de Ollama ni de PromptQuorum. Versiones, controladores y cuantización cambian los resultados.',
          'Para la alternativa de memoria unificada en macOS, consulta <a href="/es/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">Mac Mini M4 para LLM locales</a>.',
        ],
        columns: ['Modelo probado', 'Cuantización', 'Velocidad de generación'],
        rows: [
          { 'Modelo probado': 'Llama 2 7B', 'Cuantización': 'Q4_0', 'Velocidad de generación': '~48–51 tok/s' },
          { 'Modelo probado': 'Qwen3 30B-A3B (MoE)', 'Cuantización': 'Q4_K_XL', 'Velocidad de generación': '~78–85 tok/s' },
          { 'Modelo probado': 'gpt-oss 120B (MoE)', 'Cuantización': 'MXFP4', 'Velocidad de generación': '~34 tok/s' },
          { 'Modelo probado': 'Gemma 3 27B', 'Cuantización': 'Q4_K_XL', 'Velocidad de generación': '~12 tok/s' },
          { 'Modelo probado': 'Qwen3 32B', 'Cuantización': 'Q8_0', 'Velocidad de generación': '~6 tok/s' },
          { 'Modelo probado': 'Shisa V2 70B (Llama 3)', 'Cuantización': 'Q4_K_M', 'Velocidad de generación': '~5 tok/s' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre Strix Halo y Ollama Vulkan',
        faqs: [
          {
            q: '¿Strix Halo de AMD admite ROCm en Ollama?',
            a: 'En Linux, sí: la documentación de GPU de Ollama incluye los Ryzen AI Max+ 395, Max 390 y Max 385 (gfx1151) en ROCm, con el controlador AMD ROCm v7. La lista ROCm de Windows tiene tarjetas Radeon RX y PRO, pero ningún Ryzen AI Max, así que en Windows se usa Vulkan.',
          },
          {
            q: '¿Cómo gestiona el Ryzen AI Max 395 un contexto de 64K en Windows con Ollama?',
            a: 'Calcula en la GPU mediante Vulkan. Define `OLLAMA_CONTEXT_LENGTH` en 65536 (o usa el control de contexto de la aplicación), carga el modelo y confirma 100% GPU con `ollama ps`. Los prompts largos tardan bastante más que los cortos. PromptQuorum no ha probado esta configuración.',
          },
          {
            q: '¿Puedo usar Ollama con Strix Halo y Vulkan en Windows?',
            a: 'Sí. Vulkan está activado por defecto y viene en la mayoría de controladores gráficos de Windows, así que basta el instalador normal de Ollama. No necesitas compilar llama.cpp.',
          },
          {
            q: '¿Cómo activo Ollama Vulkan y compruebo que se usa?',
            a: 'No hay que activar nada: Vulkan funciona si el backend y el controlador están instalados. Desactívalo con `OLLAMA_VULKAN=0`, elige dispositivo con `GGML_VK_VISIBLE_DEVICES` y revisa `ollama ps` y el registro del servidor.',
          },
          {
            q: 'Vulkan o ROCm: ¿cuál es mejor en Strix Halo?',
            a: 'Depende del modelo y de la versión. En una prueba comunitaria de contexto largo (Qwen3 30B-A3B, unos 130K tokens), una rama ROCm optimizada de llama.cpp procesó el prompt unas tres veces más rápido que Vulkan, con una generación similar. Las versiones ROCm estándar generaron más despacio que Vulkan en esa prueba. Prueba ambos.',
          },
          {
            q: '¿Cuál es el modelo más grande que cabe en el Ryzen AI Max 395?',
            a: 'En un equipo de 128 GB, gpt-oss 120B (65 GB de descarga) y Llama 3.3 70B (43 GB) caben en memoria de GPU si el límite es suficiente. Una prueba publicada también ejecutó Qwen3 235B-A22B en cuantización Q3 a unos 15 tok/s. Reserva espacio para la caché de contexto y el sistema.',
          },
          {
            q: '¿Qué contexto admite Strix Halo en Ollama? ¿Hay un límite de 64K?',
            a: 'No hay límite de 64K. Ollama usa por defecto 4K con menos de 24 GB de memoria de GPU, 32K entre 24 y 48 GB y 256K desde 48 GB. El techo real es la memoria; `OLLAMA_KV_CACHE_TYPE=q8_0` con Flash Attention reduce aproximadamente a la mitad la caché de contexto frente a f16.',
          },
          {
            q: '¿Cómo se compara Strix Halo con Mac Studio para Ollama?',
            a: 'El [Mac Studio](https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra/) actual ofrece hasta 128 GB a 614 GB/s con M5 Max y hasta 512 GB a 1,2 TB/s con M5 Ultra, muy por encima de los 256 GB/s de Strix Halo. Más ancho de banda suele significar una generación más rápida. Strix Halo usa Linux o Windows. PromptQuorum no ha probado ninguno de los dos equipos.',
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
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Documentación de GPU de Ollama](https://docs.ollama.com/gpu) — compatibilidad con ROCm y Vulkan',
          '[Longitud de contexto de Ollama](https://docs.ollama.com/context-length) y [FAQ de Ollama](https://docs.ollama.com/faq) — valores por defecto y ajustes del servidor',
          '[Benchmarks Strix Halo de lhl](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench) y [notas de rendimiento de llama.cpp](https://github.com/kyuz0/strixhalo-homelab/blob/main/AI/llamacpp-performance.md) — velocidades',
          '[Especificaciones del AMD Ryzen AI Max+ 395](https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-max-plus-395.html)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-ar.webp',
    title: '⁨Strix Halo⁩ (⁨Ryzen AI Max⁩) + ⁨Ollama Vulkan⁩: الإعداد والأداء',
    dateModified: '2026-12-13',
    seoTitle: '⁨Strix Halo Ollama Vulkan⁩: حد السياق والإعداد ⁨2026⁩',
    metaDescription: 'Strix Halo (Ryzen AI Max+ 395) مع Ollama: ‏ROCm أو Vulkan على Linux، وVulkan على Windows، وطول السياق، وحدود الذاكرة مع 128 GB، وسرعات tok/s.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    affiliateDisclosure: true,
    audience: 'مستخدمو Linux مع جهاز Ryzen AI Max 395 (Strix Halo) الراغبون في إعداد استنتاج نماذج اللغة المحلية بتسريع GPU عبر Ollama Vulkan',
    readTime: 'قراءة 4 دقائق',
    leadAnswerBlock: 'نعم — يستطيع Ollama استخدام معالج الرسوميات في Ryzen AI Max+ 395 (Strix Halo) على Linux وWindows. على Linux تدرج وثائق GPU الخاصة بـ Ollama هذه الشريحة ضمن ROCm ويتوفر أيضًا Vulkan؛ أما على Windows فهي غير مدرجة في قائمة ROCm، لذا يكون مسار GPU هو Vulkan. تحقق عبر `ollama ps` من أن النموذج يظهر 100% GPU، واضبط طول السياق بنفسك: عند توفر 48 GB أو أكثر من ذاكرة GPU يعتمد Ollama افتراضيًا 256K رمزًا، وهذا يستهلك ذاكرة كبيرة.',
    intro: 'Strix Halo (Ryzen AI Max) هو معالج APU من AMD للحواسيب المصغرة والمحمولة بذاكرة مشتركة تصل إلى 128 GB. يعمل Ollama على رسومياته RDNA 3.5 عبر ROCm أو Vulkan. تغطي هذه الصفحة الإعداد وحدود الذاكرة وطول السياق والسرعات المنشورة. لم يختبر PromptQuorum ‏Ollama على عتاد Strix Halo.',
    toc: [
      { label: 'كيفية تشغيل Ollama مع Vulkan', anchor: '#setup' },
      { label: 'كم من 128 GB يستطيع GPU استخدامها؟', anchor: '#memory' },
      { label: 'Strix Halo مقابل RTX 4090', anchor: '#comparison' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related' },
    ],
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Strix Halo (Ryzen AI Max) مع Ollama عبر Vulkan؟',
        answer: 'نعم. يكون Vulkan مفعلًا افتراضيًا في Ollama عند توفر الواجهة الخلفية والتعريف. على Windows هو مسار GPU لشريحة Strix Halo، وعلى Linux يتوفر ROCm خيارًا ثانيًا.',
        bullets: [
          'Linux: ‏Ryzen AI Max+ 395 مدرج في قائمة ROCm لدى Ollama، وVulkan متاح أيضًا',
          'Windows: تعمل تسريعات GPU عبر Vulkan مع تعريف AMD Radeon محدّث',
          'ذاكرة مشتركة تصل إلى 128 GB، وتتيح AMD على Windows حتى 96 GB ذاكرة رسومية',
          'اضبط OLLAMA_CONTEXT_LENGTH بنفسك بدل الاعتماد على القيمة الافتراضية 256K',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'يشغّل Ryzen AI Max+ 395 (‏40 وحدة RDNA 3.5، حتى 128 GB LPDDR5X) برنامج Ollama على GPU عبر ROCm أو Vulkan',
          'تدرج وثائق Ollama الشريحة ضمن ROCm على Linux فقط؛ على Windows استخدم Vulkan المفعّل افتراضيًا',
          'اختبارات llama.cpp Vulkan المنشورة: ‏Qwen3 30B-A3B نحو 78–85 tok/s، و‏gpt-oss 120B نحو 34 tok/s، ونموذج 70B نحو 5 tok/s',
          'عند 48 GB أو أكثر من ذاكرة GPU يكون السياق الافتراضي 256K، فاضبط القيمة التي تحتاجها',
        ],
      },
      body1: {
        id: 'setup',
        title: 'كيفية تشغيل Ollama مع Vulkan على Strix Halo',
        content: [
          'على Linux ثبّت Ollama بالأمر `curl -fsSL https://ollama.com/install.sh | sh`. يضيف السكربت حزمة ROCm عند اكتشاف GPU من AMD، ويحتاج ROCm أيضًا إلى تعريف AMD ROCm v7. قد يتطلب Vulkan حزم تعريفات Mesa أو AMD، وفي بعض التوزيعات يجب إضافة المستخدم `ollama` إلى مجموعة `render`.',
          'على Windows ثبّت تطبيق Ollama المعتاد وأبقِ تعريف AMD Radeon محدّثًا. لا حاجة إلى بناء llama.cpp يدويًا: فـ Vulkan مفعّل افتراضيًا. للمقارنة بدونه اضبط `OLLAMA_VULKAN=0` على الخادم.',
          'تُضبط الخيارات حيث يبدأ الخادم، مثل `OLLAMA_CONTEXT_LENGTH=65536 ollama serve`، أو كمتغيرات بيئة لخدمة systemd. يفعّل Ollama ميزة Flash Attention تلقائيًا عندما تدعمها الواجهة الخلفية، ويفرضها `OLLAMA_FLASH_ATTENTION=1`.',
          'للتحقق من GPU شغّل `ollama ps` أثناء تحميل نموذج. يجب أن يُظهر عمود PROCESSOR القيمة 100% GPU. ظهور نسبة للمعالج يعني أن النموذج لم يتسع أو أن أي واجهة GPU لم تبدأ؛ ويذكر سجل الخادم الواجهة المختارة.',
        ],
        columns: ['النموذج', 'وسم Ollama', 'حجم التنزيل'],
        rows: [
          { 'النموذج': 'Llama 3.1 8B', 'وسم Ollama': 'llama3.1:8b', 'حجم التنزيل': '4.9 GB' },
          { 'النموذج': 'Qwen3 14B', 'وسم Ollama': 'qwen3:14b', 'حجم التنزيل': '9.3 GB' },
          { 'النموذج': 'Qwen3 32B', 'وسم Ollama': 'qwen3:32b', 'حجم التنزيل': '20 GB' },
          { 'النموذج': 'Llama 3.3 70B', 'وسم Ollama': 'llama3.3:70b', 'حجم التنزيل': '43 GB' },
          { 'النموذج': 'gpt-oss 120B', 'وسم Ollama': 'gpt-oss:120b', 'حجم التنزيل': '65 GB' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Minisforum+MS-S1+MAX',
            productName: 'جهاز Minisforum MS-S1 MAX (Ryzen AI Max 395, 128 GB)',
            productCategory: 'mini-pc',
            label: 'تحقق من سعر Minisforum MS-S1 MAX على Amazon',
          },
          {
            url: 'https://www.amazon.com/s?k=GMKtec+EVO-X2',
            productName: 'جهاز GMKtec EVO-X2 (Ryzen AI Max+ 395)',
            productCategory: 'mini-pc',
            label: 'تحقق من سعر GMKtec EVO-X2 على Amazon',
          },
        ],
      },
      memory: {
        id: 'memory',
        title: 'كم من 128 GB يستطيع GPU استخدامها؟',
        content: [
          '<strong>يتشارك GPU ذاكرة النظام، لذا فالحد إعداد وليس سعة بطاقة ثابتة.</strong> على Windows تستطيع ميزة AMD Variable Graphics Memory تخصيص حتى 96 GB من نظام بسعة 128 GB لمعالج الرسوميات ([الأسئلة الشائعة من AMD](https://www.amd.com/en/blogs/2025/faqs-amd-variable-graphics-memory-vram-ai-model-sizes-quantization-mcp-more.html)).',
          'على Linux يمكن رفع حد الذاكرة المشتركة GTT بمعاملات النواة؛ وقد خصص إعداد اختبار منشور 120 GB بهذه الطريقة ([اختبارات lhl](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench)). اترك ذاكرة لنظام التشغيل.',
          'أبقِ النواة والبرنامج الثابت محدّثين. توصي [قاعدة معرفة](https://whylucian.github.io/softab/KNOWLEDGE_BASE.html) مجتمعية بالنواة 6.16.9 أو أحدث بسبب خلل في الإبلاغ عن ذاكرة الفيديو في الأنوية القديمة.',
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo مقابل RTX 4090: الذاكرة تفوز والسرعة تخسر',
        content: [
          '<strong>يقايض Strix Halo السرعة بسعة الذاكرة.</strong> تملك RTX 4090 ذاكرة 24 GB بعرض نطاق يفوق عدة أضعاف عرض نطاق Strix Halo (‏256 GB/s نظريًا)، لذا تعمل النماذج التي تتسع في 24 GB أسرع عليها. أما النماذج الأكبر فيمكن أن تتسع كاملة في ذاكرة GPU على نظام Strix Halo بسعة 128 GB.',
          'تناسب نماذج خليط الخبراء (MoE) هذا العتاد، إذ لا يعمل إلا جزء من الأوزان مع كل رمز. الأرقام أدناه من اختبارات llama.cpp Vulkan منشورة على أجهزة بسعة 128 GB، وليست من Ollama ولا من PromptQuorum. تتغير النتائج باختلاف الإصدارات والتعريفات والتكميم.',
          'لبديل الذاكرة الموحدة على macOS راجع <a href="/ar/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">Mac Mini M4 لنماذج LLM المحلية</a>.',
        ],
        columns: ['النموذج المختبر', 'التكميم', 'سرعة التوليد'],
        rows: [
          { 'النموذج المختبر': 'Llama 2 7B', 'التكميم': 'Q4_0', 'سرعة التوليد': '~48–51 tok/s' },
          { 'النموذج المختبر': 'Qwen3 30B-A3B (MoE)', 'التكميم': 'Q4_K_XL', 'سرعة التوليد': '~78–85 tok/s' },
          { 'النموذج المختبر': 'gpt-oss 120B (MoE)', 'التكميم': 'MXFP4', 'سرعة التوليد': '~34 tok/s' },
          { 'النموذج المختبر': 'Gemma 3 27B', 'التكميم': 'Q4_K_XL', 'سرعة التوليد': '~12 tok/s' },
          { 'النموذج المختبر': 'Qwen3 32B', 'التكميم': 'Q8_0', 'سرعة التوليد': '~6 tok/s' },
          { 'النموذج المختبر': 'Shisa V2 70B (Llama 3)', 'التكميم': 'Q4_K_M', 'سرعة التوليد': '~5 tok/s' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول Strix Halo وOllama Vulkan',
        faqs: [
          {
            q: 'هل يدعم AMD Strix Halo ‏ROCm في Ollama؟',
            a: 'على Linux نعم: تدرج وثائق GPU لدى Ollama معالجات Ryzen AI Max+ 395 وMax 390 وMax 385 (gfx1151) ضمن ROCm، ويلزم تعريف AMD ROCm v7. قائمة ROCm على Windows تضم بطاقات Radeon RX وPRO دون أي Ryzen AI Max، لذا يُستخدم Vulkan هناك.',
          },
          {
            q: 'كيف يتعامل Ryzen AI Max 395 مع نافذة سياق 64K على Windows مع Ollama؟',
            a: 'يعمل على GPU عبر Vulkan. اضبط `OLLAMA_CONTEXT_LENGTH` على 65536 (أو استخدم شريط السياق في التطبيق)، وحمّل النموذج وتأكد من 100% GPU عبر `ollama ps`. تستغرق المطالبات الطويلة وقتًا أطول بوضوح. لم يختبر PromptQuorum هذا الإعداد.',
          },
          {
            q: 'هل يمكنني استخدام Ollama مع Strix Halo وVulkan على Windows؟',
            a: 'نعم. Vulkan مفعّل افتراضيًا ومضمّن في معظم تعريفات الرسوميات على Windows، فيكفي مثبّت Ollama القياسي دون بناء llama.cpp بنفسك.',
          },
          {
            q: 'كيف أفعّل Ollama Vulkan وأتأكد من استخدامه؟',
            a: 'لا حاجة إلى تفعيل شيء: يعمل Vulkan عند تثبيت الواجهة الخلفية والتعريف. أوقفه بـ `OLLAMA_VULKAN=0`، واختر الجهاز بـ `GGML_VK_VISIBLE_DEVICES`، وراجع `ollama ps` وسجل الخادم.',
          },
          {
            q: 'Vulkan أم ROCm: أيهما أفضل على Strix Halo؟',
            a: 'يعتمد ذلك على النموذج والإصدار. في اختبار مجتمعي بسياق طويل (Qwen3 30B-A3B، نحو 130K رمز) عالج فرع ROCm محسّن من llama.cpp المطالبة أسرع من Vulkan بنحو ثلاث مرات مع سرعة توليد متقاربة. وكانت إصدارات ROCm القياسية أبطأ في التوليد من Vulkan في الاختبار نفسه. جرّب الاثنين.',
          },
          {
            q: 'ما أكبر نموذج يتسع على Ryzen AI Max 395؟',
            a: 'على نظام بسعة 128 GB يتسع gpt-oss 120B (‏65 GB تنزيلًا) وLlama 3.3 70B (‏43 GB) في ذاكرة GPU عند رفع الحد بما يكفي. كما شغّل اختبار منشور نموذج Qwen3 235B-A22B بتكميم Q3 بنحو 15 tok/s. اترك مساحة لذاكرة السياق ولنظام التشغيل.',
          },
          {
            q: 'ما نافذة السياق التي يتحملها Strix Halo في Ollama — هل يوجد حد 64K؟',
            a: 'لا يوجد حد 64K. يعتمد Ollama افتراضيًا 4K تحت 24 GB من ذاكرة GPU، و32K بين 24 و48 GB، و256K من 48 GB. السقف الفعلي هو الذاكرة، ومع Flash Attention يقلّص `OLLAMA_KV_CACHE_TYPE=q8_0` ذاكرة السياق إلى نحو نصف f16.',
          },
          {
            q: 'كيف يقارن Strix Halo بجهاز Mac Studio مع Ollama؟',
            a: 'يوفر [Mac Studio](https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra/) الحالي حتى 128 GB بسرعة 614 GB/s مع M5 Max، وحتى 512 GB بسرعة 1.2 TB/s مع M5 Ultra، وهذا أعلى بكثير من 256 GB/s في Strix Halo. عرض النطاق الأكبر يعني عادة توليدًا أسرع. يعمل Strix Halo بنظام Linux أو Windows. لم يختبر PromptQuorum أيًا من الجهازين.',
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
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[وثائق GPU في Ollama](https://docs.ollama.com/gpu) — دعم ROCm وVulkan',
          '[طول السياق في Ollama](https://docs.ollama.com/context-length) و[الأسئلة الشائعة في Ollama](https://docs.ollama.com/faq) — القيم الافتراضية وإعدادات الخادم',
          '[اختبارات lhl على Strix Halo](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench) و[ملاحظات أداء llama.cpp](https://github.com/kyuz0/strixhalo-homelab/blob/main/AI/llamacpp-performance.md) — أرقام السرعة',
          '[مواصفات AMD Ryzen AI Max+ 395](https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-max-plus-395.html)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-ko.webp',
    title: 'Strix Halo (Ryzen AI Max) + Ollama Vulkan: 설정 및 성능',
    dateModified: '2026-12-13',
    seoTitle: 'Strix Halo Ollama Vulkan: 컨텍스트 한도 및 설정 2026',
    metaDescription: 'Strix Halo(Ryzen AI Max+ 395)와 Ollama: Linux는 ROCm·Vulkan, Windows는 Vulkan. 컨텍스트 길이, 128 GB 메모리 한계, tok/s 정리.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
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
    leadAnswerBlock: '예 — Ollama는 Linux와 Windows 모두에서 Ryzen AI Max+ 395(Strix Halo)의 GPU를 사용할 수 있습니다. Linux에서는 Ollama GPU 문서가 이 칩을 ROCm 지원 목록에 올려 두었고 Vulkan도 쓸 수 있습니다. Windows에서는 ROCm 목록에 없으므로 Vulkan이 GPU 경로입니다. `ollama ps`에서 모델이 100% GPU로 표시되는지 확인하고 컨텍스트 길이는 직접 설정하십시오. GPU 메모리가 48 GB 이상이면 Ollama 기본값이 256K 토큰이라 메모리를 많이 사용합니다.',
    intro: 'Strix Halo(Ryzen AI Max)는 최대 128 GB 공유 메모리를 갖춘 미니 PC·노트북용 AMD APU입니다. Ollama는 RDNA 3.5 그래픽에서 ROCm 또는 Vulkan으로 실행됩니다. 이 페이지는 설정, 메모리 한계, 컨텍스트 길이, 공개된 속도 수치를 다룹니다. PromptQuorum은 Strix Halo 하드웨어에서 Ollama를 테스트하지 않았습니다.',
    toc: [
      { label: 'Vulkan으로 Ollama 실행하는 방법', anchor: '#setup' },
      { label: '128 GB 중 GPU가 얼마나 쓸 수 있습니까?', anchor: '#memory' },
      { label: 'Strix Halo vs RTX 4090', anchor: '#comparison' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '관련 읽기', anchor: '#related' },
    ],
    quickAnswerTop: {
      ko: {
        question: 'Strix Halo(Ryzen AI Max)는 Vulkan을 통해 Ollama와 작동합니까?',
        answer: '예. Vulkan 백엔드와 드라이버가 있으면 Ollama에서 Vulkan은 기본으로 활성화됩니다. Windows에서는 Strix Halo의 GPU 경로이며, Linux에서는 ROCm도 선택할 수 있습니다.',
        bullets: [
          'Linux: Ryzen AI Max+ 395는 Ollama의 ROCm 지원 목록에 있으며 Vulkan도 사용할 수 있습니다',
          'Windows: 최신 AMD Radeon 드라이버에서 Vulkan으로 GPU 가속이 동작합니다',
          '공유 메모리는 최대 128 GB이며, Windows에서는 AMD가 최대 96 GB를 그래픽 메모리로 할당할 수 있게 합니다',
          '256K 기본값에 의존하지 말고 OLLAMA_CONTEXT_LENGTH를 직접 설정하십시오',
        ],
        updatedDate: '2026-12',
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
          'Ryzen AI Max+ 395(RDNA 3.5 연산 유닛 40개, 최대 128 GB LPDDR5X)는 ROCm 또는 Vulkan으로 Ollama를 GPU에서 실행합니다',
          'Ollama 문서는 이 칩의 ROCm 지원을 Linux에만 명시합니다. Windows에서는 기본 활성화된 Vulkan을 사용합니다',
          '공개된 llama.cpp Vulkan 측정: Qwen3 30B-A3B 약 78–85 tok/s, gpt-oss 120B 약 34 tok/s, 70B 모델 약 5 tok/s',
          'GPU 메모리 48 GB 이상에서는 컨텍스트 기본값이 256K이므로 필요한 값을 설정하십시오',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ryzen AI Max+ 395(Strix Halo)는 Ollama를 Linux에서는 ROCm 또는 Vulkan으로, Windows에서는 Vulkan으로 GPU에서 실행합니다.' },
          { type: 'plain-terms', text: 'Strix Halo는 CPU와 GPU가 최대 128 GB의 같은 RAM을 공유합니다. 그래서 24 GB VRAM 데스크톱 GPU에 들어가지 않는 큰 모델도 한 대에서 올릴 수 있습니다.' },
        ],
      },
      body1: {
        id: 'setup',
        title: 'Strix Halo에서 Vulkan으로 Ollama 실행하는 방법',
        content: [
          'Linux에서는 `curl -fsSL https://ollama.com/install.sh | sh`로 Ollama를 설치합니다. 스크립트는 AMD GPU를 감지하면 ROCm 패키지를 추가하며, ROCm에는 AMD ROCm v7 드라이버도 필요합니다. Vulkan은 Mesa 또는 AMD의 Vulkan 드라이버 패키지가 필요할 수 있고, 일부 배포판에서는 `ollama` 사용자를 `render` 그룹에 추가해야 합니다.',
          'Windows에서는 일반 Ollama 앱을 설치하고 AMD Radeon 드라이버를 최신으로 유지합니다. llama.cpp를 직접 빌드할 필요가 없습니다. Vulkan은 기본으로 활성화됩니다. Vulkan 없이 비교하려면 서버에 `OLLAMA_VULKAN=0`을 설정합니다.',
          '옵션은 서버가 시작되는 곳에서 설정합니다. 예: `OLLAMA_CONTEXT_LENGTH=65536 ollama serve` 또는 systemd 서비스의 환경 변수. 백엔드가 지원하면 Ollama가 Flash Attention을 자동으로 켜며, `OLLAMA_FLASH_ATTENTION=1`로 강제할 수 있습니다.',
          'GPU 확인은 모델이 로드된 상태에서 `ollama ps`를 실행합니다. PROCESSOR 열에 100% GPU가 표시되어야 합니다. CPU 비율이 보이면 모델이 다 들어가지 않았거나 GPU 백엔드가 시작되지 않은 것입니다. 선택된 백엔드는 서버 로그에 나옵니다.',
        ],
        columns: ['모델', 'Ollama 태그', '다운로드 크기'],
        rows: [
          { '모델': 'Llama 3.1 8B', 'Ollama 태그': 'llama3.1:8b', '다운로드 크기': '4.9 GB' },
          { '모델': 'Qwen3 14B', 'Ollama 태그': 'qwen3:14b', '다운로드 크기': '9.3 GB' },
          { '모델': 'Qwen3 32B', 'Ollama 태그': 'qwen3:32b', '다운로드 크기': '20 GB' },
          { '모델': 'Llama 3.3 70B', 'Ollama 태그': 'llama3.3:70b', '다운로드 크기': '43 GB' },
          { '모델': 'gpt-oss 120B', 'Ollama 태그': 'gpt-oss:120b', '다운로드 크기': '65 GB' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Minisforum+MS-S1+MAX',
            productName: 'Minisforum MS-S1 MAX (Ryzen AI Max 395, 128 GB)',
            productCategory: 'mini-pc',
            label: 'Amazon에서 Minisforum MS-S1 MAX 가격 확인',
          },
          {
            url: 'https://www.amazon.com/s?k=GMKtec+EVO-X2',
            productName: 'GMKtec EVO-X2 (Ryzen AI Max+ 395)',
            productCategory: 'mini-pc',
            label: 'Amazon에서 GMKtec EVO-X2 가격 확인',
          },
        ],
      },
      memory: {
        id: 'memory',
        title: '128 GB 중 GPU가 얼마나 쓸 수 있습니까?',
        content: [
          '<strong>GPU는 시스템 메모리를 공유하므로 한계는 고정된 카드 용량이 아니라 설정입니다.</strong> Windows에서는 AMD Variable Graphics Memory로 128 GB 시스템 중 최대 96 GB를 GPU에 할당할 수 있습니다([AMD FAQ](https://www.amd.com/en/blogs/2025/faqs-amd-variable-graphics-memory-vram-ai-model-sizes-quantization-mcp-more.html)).',
          'Linux에서는 커널 매개변수로 GTT 공유 메모리 한도를 높일 수 있으며, 공개된 테스트 환경은 이 방식으로 120 GB를 할당했습니다([lhl 벤치마크](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench)). 운영체제용 메모리는 남겨 두십시오.',
          '커널과 펌웨어를 최신으로 유지하십시오. 커뮤니티 [지식 베이스](https://whylucian.github.io/softab/KNOWLEDGE_BASE.html)는 이전 커널의 비디오 메모리 인식 버그 때문에 6.16.9 이상을 권장합니다.',
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo vs RTX 4090: 메모리가 이기고 속도는 진다',
        content: [
          '<strong>Strix Halo는 속도 대신 메모리 용량을 얻습니다.</strong> RTX 4090은 VRAM이 24 GB이지만 대역폭이 Strix Halo(이론치 256 GB/s)의 몇 배이므로 24 GB에 들어가는 모델은 4090이 더 빠릅니다. 더 큰 모델도 128 GB Strix Halo에서는 GPU 메모리에 전부 올릴 수 있습니다.',
          '전문가 혼합(MoE) 모델은 토큰마다 가중치 일부만 동작해 이 하드웨어에 잘 맞습니다. 아래 수치는 128 GB 장비의 공개 llama.cpp Vulkan 테스트이며 Ollama나 PromptQuorum의 측정이 아닙니다. 빌드, 드라이버, 양자화에 따라 결과가 달라집니다.',
          'macOS의 통합 메모리 대안은 <a href="/ko/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">Mac Mini M4 로컬 LLM</a>을 참조하십시오.',
        ],
        columns: ['테스트 모델', '양자화', '생성 속도'],
        rows: [
          { '테스트 모델': 'Llama 2 7B', '양자화': 'Q4_0', '생성 속도': '~48–51 tok/s' },
          { '테스트 모델': 'Qwen3 30B-A3B (MoE)', '양자화': 'Q4_K_XL', '생성 속도': '~78–85 tok/s' },
          { '테스트 모델': 'gpt-oss 120B (MoE)', '양자화': 'MXFP4', '생성 속도': '~34 tok/s' },
          { '테스트 모델': 'Gemma 3 27B', '양자화': 'Q4_K_XL', '생성 속도': '~12 tok/s' },
          { '테스트 모델': 'Qwen3 32B', '양자화': 'Q8_0', '생성 속도': '~6 tok/s' },
          { '테스트 모델': 'Shisa V2 70B (Llama 3)', '양자화': 'Q4_K_M', '생성 속도': '~5 tok/s' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Strix Halo와 Ollama Vulkan에 대한 빠른 답변',
        faqs: [
          {
            q: 'AMD Strix Halo는 Ollama에서 ROCm을 지원합니까?',
            a: 'Linux에서는 지원합니다. Ollama GPU 문서는 Ryzen AI Max+ 395, Max 390, Max 385(gfx1151)를 ROCm에 올려 두었으며 AMD ROCm v7 드라이버가 필요합니다. Windows ROCm 목록에는 Radeon RX와 PRO 카드만 있고 Ryzen AI Max가 없어 Windows에서는 Vulkan을 사용합니다.',
          },
          {
            q: 'Ryzen AI Max 395은 Windows의 Ollama에서 64K 컨텍스트 윈도우를 어떻게 처리합니까?',
            a: 'Vulkan을 통해 GPU에서 처리합니다. `OLLAMA_CONTEXT_LENGTH`를 65536으로 설정하거나 앱의 컨텍스트 슬라이더를 사용하고, 모델을 로드한 뒤 `ollama ps`에서 100% GPU를 확인하십시오. 긴 프롬프트는 짧은 것보다 훨씬 오래 걸립니다. PromptQuorum은 이 구성을 테스트하지 않았습니다.',
          },
          {
            q: 'Windows에서 Strix Halo Vulkan으로 Ollama를 사용할 수 있습니까?',
            a: '예. Vulkan은 기본 활성화되어 있고 대부분의 Windows 그래픽 드라이버에 포함되므로 표준 Ollama 설치 프로그램이면 충분합니다. llama.cpp를 직접 컴파일할 필요가 없습니다.',
          },
          {
            q: 'Ollama Vulkan을 켜고 사용 중인지 확인하려면 어떻게 합니까?',
            a: '따로 켤 필요가 없습니다. 백엔드와 드라이버가 설치되어 있으면 Vulkan이 동작합니다. `OLLAMA_VULKAN=0`으로 끄고 `GGML_VK_VISIBLE_DEVICES`로 장치를 고르며, `ollama ps`와 서버 로그를 확인하십시오.',
          },
          {
            q: 'Strix Halo에서는 Vulkan과 ROCm 중 어느 것이 낫습니까?',
            a: '모델과 빌드에 따라 다릅니다. 커뮤니티 긴 컨텍스트 테스트(Qwen3 30B-A3B, 약 130K 토큰)에서 튜닝된 llama.cpp ROCm 브랜치는 Vulkan보다 프롬프트를 약 3배 빠르게 처리했고 생성 속도는 비슷했습니다. 같은 테스트에서 표준 ROCm 빌드는 생성이 Vulkan보다 느렸습니다. 둘 다 시험해 보십시오.',
          },
          {
            q: 'Ryzen AI Max 395에 맞는 가장 큰 모델은 무엇입니까?',
            a: '128 GB 시스템에서는 한도를 충분히 높이면 gpt-oss 120B(다운로드 65 GB)와 Llama 3.3 70B(43 GB)가 GPU 메모리에 들어갑니다. 공개된 테스트는 Qwen3 235B-A22B를 Q3 양자화로 약 15 tok/s에 실행하기도 했습니다. 컨텍스트 캐시와 운영체제 공간을 남겨 두십시오.',
          },
          {
            q: 'Strix Halo는 Ollama에서 어느 정도의 컨텍스트 윈도우를 처리합니까 — 64K 한도가 있습니까?',
            a: '64K 한도는 없습니다. Ollama 기본값은 GPU 메모리 24 GB 미만에서 4K, 24–48 GB에서 32K, 48 GB부터 256K입니다. 실제 상한은 메모리이며, Flash Attention과 함께 `OLLAMA_KV_CACHE_TYPE=q8_0`을 쓰면 컨텍스트 캐시가 f16의 약 절반이 됩니다.',
          },
          {
            q: 'Ollama를 위한 Strix Halo와 Mac Studio 비교는 어떻습니까?',
            a: '현행 [Mac Studio](https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra/)는 M5 Max에서 최대 128 GB·614 GB/s, M5 Ultra에서 최대 512 GB·1.2 TB/s를 제공해 Strix Halo의 256 GB/s를 크게 웃돕니다. 대역폭이 넓을수록 생성이 대체로 빠릅니다. Strix Halo는 Linux 또는 Windows를 사용합니다. PromptQuorum은 두 기기 모두 테스트하지 않았습니다.',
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
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Ollama GPU 문서](https://docs.ollama.com/gpu) — ROCm 및 Vulkan 지원',
          '[Ollama 컨텍스트 길이](https://docs.ollama.com/context-length)와 [Ollama FAQ](https://docs.ollama.com/faq) — 기본값과 서버 설정',
          '[lhl Strix Halo 벤치마크](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench)와 [llama.cpp 성능 노트](https://github.com/kyuz0/strixhalo-homelab/blob/main/AI/llamacpp-performance.md) — 속도 수치',
          '[AMD Ryzen AI Max+ 395 사양](https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-max-plus-395.html)',
        ],
      },
    },
  },
}
