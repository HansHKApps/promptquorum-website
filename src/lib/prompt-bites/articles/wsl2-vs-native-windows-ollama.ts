import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Hardware Extension',
    heroImage: '/images/wsl2-vs-native-windows-ollama-overview-hero-en.webp',
    title: 'Ollama on Windows vs WSL2 vs Linux: Which Should You Pick?',
    seoTitle: 'Ollama on Windows vs WSL2 vs Linux | Prompt Bites',
    metaDescription:
      'Native Windows is the simplest Ollama setup; WSL2 usually matches its GPU speed closely, and native Linux fits servers and Linux-only tools.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Windows users deciding whether to run Ollama natively or inside WSL2',
    siblingBites: ['ollama-vs-lm-studio', 'best-frontend-for-ollama', 'best-windows-laptop-local-llm-under-1500'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Native Windows Ollama is simpler to set up and has direct GPU access with no passthrough layer, so it is the right default for most users.</strong> WSL2 is worth the extra setup mainly when you need a Linux-only tool alongside Ollama in the same environment. Native Linux is the better fit for dedicated, always-on servers.',
    toc: [
      { label: 'Best Pick: Native Windows for Most Users', anchor: '#best-pick' },
      { label: 'What Each Setup Requires', anchor: '#requirements' },
      { label: 'How to Set Up Each Option', anchor: '#setup-steps' },
      { label: 'When to Use Each', anchor: '#when-to-use-each' },
      { label: 'Windows vs WSL2 vs Linux Performance', anchor: '#performance' },
      { label: 'Common Problems With WSL2 and Native Windows Side by Side', anchor: '#side-by-side' },
      { label: 'What WSL2 Means', anchor: '#what-is-wsl2' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      en: {
        question: 'Should I run Ollama natively on Windows or inside WSL2?',
        answer:
          'Run Ollama natively on Windows unless you specifically need a Linux-only tool alongside it. Native Windows Ollama has direct GPU access with no passthrough layer, while WSL2 adds a GPU passthrough layer and generally is not necessary for Ollama alone.',
        bullets: [
          'Native Windows Ollama has direct GPU access — no passthrough configuration needed.',
          'WSL2 adds a GPU passthrough layer, useful mainly for Linux-only tooling alongside Ollama.',
          'Most users get a simpler setup and similar speed from the native Windows build.',
          'On the same NVIDIA GPU, community reports put native Windows, WSL2, and native Linux close together on speed; the real differences are setup and file handling.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Native Windows Ollama has direct GPU access with no passthrough layer and is simpler to set up',
          'WSL2 is worth it mainly if you need a Linux-only tool alongside Ollama',
          'GPU passthrough in WSL2 introduces some overhead versus native Windows, though it is small for most GPU-bound workloads',
          'Model files are stored separately in each environment by default, so switching between native Windows and WSL2 means pulling models again on the other side',
          'Community reports for the same NVIDIA GPU put native Windows, WSL2, and native Linux close together on generation speed; these are not PromptQuorum measurements',
          'Native Linux is the natural choice for a dedicated or always-on server, while native Windows suits a desktop that also runs other applications',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Native Windows Ollama is simpler to set up and has direct GPU access; WSL2 mainly helps when a Linux-only tool needs to run alongside it.' },
          { type: 'plain-terms', text: 'In plain terms: most Windows users should just run the native Ollama installer — WSL2 adds a layer of complexity that only pays off for specific Linux-tool needs.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Best Pick: Native Windows for Most Users',
        content: [
          '<strong>Native Windows Ollama is the right default because it installs directly, accesses the GPU without any passthrough configuration, and requires no separate Linux environment to maintain.</strong> Use native Windows if: you only need Ollama itself, you want the simplest possible setup, or you are not already comfortable managing a WSL2 environment.',
          'Use WSL2 if: your workflow already depends on a Linux-only tool or driver stack that needs to run alongside Ollama in the same environment, or you are building a pipeline that assumes a Linux shell. If unsure, start with native Windows — it is faster to set up, and you can add WSL2 later if a specific need arises.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'What Each Setup Requires',
        items: [
          'Native Windows: Windows 10 22H2 or newer, an up-to-date NVIDIA driver (minimum version in the Ollama Windows docs), no administrator rights, and at least 4 GB of disk space for the install before any models.',
          'AMD Radeon on Windows: a ROCm v7 capable driver stack, or a Vulkan capable Radeon driver as the fallback.',
          'WSL2 with NVIDIA: Windows 11, or Windows 10 21H2 or newer, with an up-to-date Windows NVIDIA driver and no Linux display driver inside WSL2.',
          'Native Linux: NVIDIA driver 550 or newer for supported cards, or the AMD ROCm v7 driver.',
        ],
        content: [
          'Sources: [Ollama Windows](https://docs.ollama.com/windows), [Ollama GPU](https://docs.ollama.com/gpu), [NVIDIA CUDA on WSL](https://docs.nvidia.com/cuda/wsl-user-guide/index.html), [Microsoft WSL](https://learn.microsoft.com/en-us/windows/wsl/install)',
        ],
      },
      setupSteps: {
        id: 'setup-steps',
        title: 'How to Set Up Each Option',
        items: [
          'Native Windows: download the Windows installer from the Ollama project site and run it — GPU acceleration is detected automatically with no additional driver passthrough configuration needed beyond a normal graphics driver install.',
          'Native Windows: pull a model from the command line and start chatting — no virtual machine or container layer sits between Ollama and the GPU.',
          'WSL2: open PowerShell as administrator, run wsl --install and restart, which installs Ubuntu by default. There is no separate GPU passthrough switch: WSL2 uses the Windows GPU driver.',
          'WSL2: inside Ubuntu, run curl -fsSL https://ollama.com/install.sh | sh, then load a model and check ollama ps. If PROCESSOR shows CPU, GPU access is not working.',
          'Native Linux: run the official install script from the Ollama documentation after installing your GPU driver stack (CUDA drivers for NVIDIA, ROCm for AMD), and run Ollama as a systemd service if the machine should serve models continuously.',
          'WSL2 with an NVIDIA GPU: install only the regular NVIDIA driver on the Windows side — NVIDIA\'s WSL guide says not to install a Linux display driver inside the distribution.',
        ],
        content: [
          'Both paths end with the same Ollama command-line interface and the same model library — the difference is entirely in the setup and the GPU access path, not in daily usage once installed.',
        ],
      },
      whenToUseEach: {
        id: 'when-to-use-each',
        title: 'When to Use Each',
        content: [
          'Native Windows Ollama installs directly and accesses the GPU without any passthrough configuration, which makes it the simpler and generally recommended path. WSL2 introduces a GPU passthrough layer between the Linux environment and the Windows host, and becomes worthwhile mainly when a specific Linux-only tool or driver stack needs to run in the same environment as Ollama.',
          'Avoid WSL2 purely for the sake of using a Linux shell if you have no other Linux-only dependency — the added passthrough layer and separate environment maintenance is not worth it for Ollama alone. Switch from WSL2 to native Windows if you find you no longer need the Linux-only tool that originally justified the setup.',
        ],
      },
      performance: {
        id: 'performance',
        title: 'Performance Is Close; Setup and File Handling Differ',
        content: [
          '<strong>On the same NVIDIA GPU, native Windows, WSL2, and native Linux generate tokens at similar speeds, because all three run the same Ollama engine on the same GPU hardware.</strong> Community comparisons mostly report differences of a few percent, with isolated reports of larger gaps in favor of native Linux. PromptQuorum has not benchmarked these setups, so treat all figures as indicative and measure your own machine.',
          'To compare on your hardware, run the same model with ollama run MODEL --verbose in each environment and compare the reported eval rate. Confirm the model is fully loaded on the GPU in both runs, since a silent CPU fallback is a far bigger slowdown than any difference between the three environments.',
          'The practical differences are elsewhere. On Windows, Ollama needs an up-to-date NVIDIA driver (or, for AMD, a ROCm-capable driver or Radeon Vulkan support) and installs without administrator rights. On Linux you install the CUDA drivers or ROCm yourself, and Ollama can run as a systemd service. In WSL2, model files stored on the Windows drive load noticeably slower than files on the Linux filesystem, and WSL2 limits its memory use by default, which you can change in the .wslconfig file.',
          'Published comparisons: [Windows Central](https://www.windowscentral.com/artificial-intelligence/ollama-on-wsl-works-just-as-well-as-natively-on-windows-11) tested four models from 14B to 27B on one high-end NVIDIA GPU and found almost identical speed in WSL and native Windows. [NVIDIA\'s earlier CUDA on WSL2 tests](https://developer.nvidia.com/blog/leveling-up-cuda-performance-on-wsl2-with-new-enhancements), run against native Linux and not with Ollama, ranged from within 1% on long GPU kernels to at least 90% of native speed in a worst case with short ones.',
        ],
      },
      sideBySide: {
        id: 'side-by-side',
        title: 'Common Problems With WSL2 and Native Windows Side by Side',
        items: [
          'Port clash: Ollama listens on local port 11434 by default, so run one install at a time, or move one with the OLLAMA_HOST variable. The command wsl --shutdown stops WSL2.',
          'Model folders: native Windows uses %USERPROFILE%\\.ollama\\models; the Linux install script service uses /usr/share/ollama/.ollama/models. The OLLAMA_MODELS variable changes the location.',
          'Slow model loading: keep models inside the Linux filesystem of WSL2, not under /mnt/c.',
          'Memory: the WSL2 virtual machine gets 50% of Windows RAM by default. Set memory= under [wsl2] in the .wslconfig file, then run wsl --shutdown.',
          'GPU check: load a model and run ollama ps. The PROCESSOR column should read 100% GPU when the model fits in VRAM.',
        ],
        content: [
          'Sources: [Ollama FAQ](https://docs.ollama.com/faq), [Microsoft .wslconfig](https://learn.microsoft.com/en-us/windows/wsl/wsl-config), [Microsoft WSL filesystems](https://learn.microsoft.com/en-us/windows/wsl/filesystems), [Ollama vs LM Studio](/prompt-bites/ollama-vs-lm-studio)',
        ],
      },
      whatIsWsl2: {
        id: 'what-is-wsl2',
        title: 'WSL2 Is a Real Linux Environment Inside Windows',
        content: [
          '<strong>WSL2 stands for Windows Subsystem for Linux, version 2: a lightweight virtual machine that runs a real Linux kernel and distribution inside Windows.</strong> You use it through a Linux terminal such as Ubuntu while Windows keeps running normally, and a supported GPU is shared with the Linux side through the Windows driver.',
          'It is not the same as a dual-boot Linux install: WSL2 shares the machine with Windows, so memory and disk are shared too. For Ollama alone that sharing is the main cost, which is why native Windows is the default recommendation here.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'How much overhead does running Ollama under WSL2 add?',
            a: 'Usually little on an NVIDIA GPU when the model fits in VRAM: Windows Central measured almost identical speed in WSL and native Windows on a high-end NVIDIA GPU. The extra costs are the memory the WSL2 virtual machine uses and slower loading of files stored under /mnt/c. PromptQuorum has not benchmarked this, so compare the eval rate on your own machine.',
          },
          {
            q: 'Can I access the same model files from both native Windows and WSL2 installations?',
            a: 'Model files are stored separately by default in each environment\'s own filesystem, so pulling a model in native Windows does not automatically make it available inside WSL2 — you would need to pull it separately in each, or configure a shared storage path manually.',
          },
          {
            q: 'Do I need to reconfigure GPU passthrough every time I restart WSL2?',
            a: 'No. There is no separate GPU passthrough setting to switch on. With an up-to-date Windows GPU driver, WSL2 makes the GPU available to Linux by default, and that stays after a restart. Check with nvidia-smi on NVIDIA cards.',
          },
          {
            q: 'Is WSL2 required for AMD GPUs on Windows?',
            a: 'No — native Windows Ollama supports AMD GPU acceleration directly through its own driver integration, without requiring WSL2. WSL2 becomes relevant for AMD GPUs mainly if you need a specific Linux-only driver stack (such as a particular ROCm build) that isn\'t available on native Windows.',
          },
          {
            q: 'Is Ollama faster on Linux than on Windows?',
            a: 'On the same NVIDIA GPU, community reports show the two close together, usually within a few percent for GPU-bound generation, with isolated reports of larger gaps. Native Linux is preferable mainly for servers, systemd service management, and Linux-only tooling rather than for raw speed. PromptQuorum has not run its own benchmark, so test your own machine.',
          },
          {
            q: 'What does WSL2 mean?',
            a: 'WSL2 stands for Windows Subsystem for Linux, version 2. It runs a real Linux kernel and distribution in a lightweight virtual machine inside Windows, so you can use Linux tools without dual-booting.',
          },
          {
            q: 'Does Ollama use my GPU inside WSL2?',
            a: 'Yes, on supported NVIDIA GPUs with an up-to-date Windows NVIDIA driver. Install only the Windows driver and do not install a Linux display driver inside WSL2. Run nvidia-smi before pulling large models, because a failed setup silently falls back to CPU.',
          },
          {
            q: 'What is Ollama?',
            a: 'Ollama is an open-source (MIT) tool that downloads and runs open-weight language models on your own computer, with a command line and a local API on port 11434. It is available for Windows, macOS and Linux.',
          },
          {
            q: 'How do I install Ollama on WSL2?',
            a: 'Run wsl --install in an administrator PowerShell and restart. Open Ubuntu and run curl -fsSL https://ollama.com/install.sh | sh. Then start a model with ollama run and check with ollama ps that it runs on the GPU.',
          },
          {
            q: 'Do I need WSL2 to run Ollama on Windows?',
            a: 'No. Ollama has a native Windows app with NVIDIA and AMD Radeon GPU support that installs without administrator rights. Add WSL2 only if another tool needs a Linux environment.',
          },
        ],
      },
    },
  },

  de: {
    designSkin: 'hub',
    theme: 'Hardware Extension',
    heroImage: '/images/wsl2-vs-native-windows-ollama-overview-hero-de.webp',
    title: 'Ollama: Windows, WSL2 oder Linux – was passt am besten?',
    seoTitle: 'Ollama: Windows vs. WSL2 vs. Linux | Prompt Bites',
    metaDescription:
      'Natives Windows ist die einfachste Ollama-Einrichtung; WSL2 liegt bei der GPU-Geschwindigkeit meist nah daran, natives Linux passt zu Servern und Linux-Tools.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Windows-Nutzer, die entscheiden müssen, ob sie Ollama nativ oder innerhalb von WSL2 ausführen sollen',
    siblingBites: ['ollama-vs-lm-studio', 'best-frontend-for-ollama', 'best-windows-laptop-local-llm-under-1500'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Natives Windows-Ollama ist einfacher einzurichten und hat direkten GPU-Zugriff ohne Passthrough-Schicht, weshalb es für die meisten Nutzer die richtige Standardwahl ist.</strong> WSL2 lohnt den zusätzlichen Einrichtungsaufwand vor allem dann, wenn Sie in derselben Umgebung ein reines Linux-Tool neben Ollama benötigen. Natives Linux eignet sich besser für dedizierte, dauerhaft laufende Server.',
    toc: [
      { label: 'Beste Wahl: Natives Windows für die meisten Nutzer', anchor: '#best-pick' },
      { label: 'Was jede Variante voraussetzt', anchor: '#requirements' },
      { label: 'So richten Sie jede Option ein', anchor: '#setup-steps' },
      { label: 'Wann Sie welche Option nutzen sollten', anchor: '#when-to-use-each' },
      { label: 'Leistung: Windows vs. WSL2 vs. Linux', anchor: '#performance' },
      { label: 'Typische Probleme, wenn WSL2 und natives Windows parallel laufen', anchor: '#side-by-side' },
      { label: 'Was WSL2 bedeutet', anchor: '#what-is-wsl2' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      de: {
        question: 'Sollte ich Ollama nativ unter Windows oder innerhalb von WSL2 ausführen?',
        answer:
          'Führen Sie Ollama nativ unter Windows aus, es sei denn, Sie benötigen ausdrücklich ein reines Linux-Tool daneben. Natives Windows-Ollama hat direkten GPU-Zugriff ohne Passthrough-Schicht, während WSL2 eine GPU-Passthrough-Schicht hinzufügt und für Ollama allein meist nicht nötig ist.',
        bullets: [
          'Natives Windows-Ollama hat direkten GPU-Zugriff — keine Passthrough-Konfiguration erforderlich.',
          'WSL2 fügt eine GPU-Passthrough-Schicht hinzu, die vor allem für reine Linux-Tools neben Ollama nützlich ist.',
          'Die meisten Nutzer erhalten mit der nativen Windows-Version eine einfachere Einrichtung bei ähnlicher Geschwindigkeit.',
          'Auf derselben NVIDIA-GPU liegen natives Windows, WSL2 und natives Linux laut Community-Berichten bei der Geschwindigkeit dicht beieinander; die echten Unterschiede liegen in Einrichtung und Dateizugriff.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Natives Windows-Ollama hat direkten GPU-Zugriff ohne Passthrough-Schicht und ist einfacher einzurichten',
          'WSL2 lohnt sich vor allem, wenn Sie ein reines Linux-Tool neben Ollama benötigen',
          'GPU-Passthrough in WSL2 verursacht einen gewissen Overhead gegenüber nativem Windows, der bei den meisten GPU-lastigen Workloads jedoch gering ausfällt',
          'Modelldateien werden standardmäßig in jeder Umgebung getrennt gespeichert, sodass beim Wechsel zwischen nativem Windows und WSL2 die Modelle auf der anderen Seite erneut heruntergeladen werden müssen',
          'Community-Berichte zur selben NVIDIA-GPU sehen natives Windows, WSL2 und natives Linux bei der Generierungsgeschwindigkeit dicht beieinander; das sind keine Messungen von PromptQuorum',
          'Natives Linux ist die natürliche Wahl für einen dedizierten oder dauerhaft laufenden Server, natives Windows passt zu einem Desktop-Rechner, auf dem auch andere Anwendungen laufen',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Natives Windows-Ollama ist einfacher einzurichten und hat direkten GPU-Zugriff; WSL2 hilft vor allem, wenn ein reines Linux-Tool daneben laufen muss.' },
          { type: 'plain-terms', text: 'Einfach gesagt: Die meisten Windows-Nutzer sollten einfach den nativen Ollama-Installer verwenden — WSL2 fügt eine zusätzliche Komplexitätsebene hinzu, die sich nur bei speziellem Linux-Tool-Bedarf lohnt.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Beste Wahl: Natives Windows für die meisten Nutzer',
        content: [
          '<strong>Natives Windows-Ollama ist die richtige Standardwahl, da es sich direkt installieren lässt, ohne jegliche Passthrough-Konfiguration auf die GPU zugreift und keine separate Linux-Umgebung zur Pflege erfordert.</strong> Nutzen Sie natives Windows, wenn: Sie nur Ollama selbst benötigen, Sie die einfachstmögliche Einrichtung wünschen, oder Sie sich mit der Verwaltung einer WSL2-Umgebung noch nicht wohlfühlen.',
          'Nutzen Sie WSL2, wenn: Ihr Workflow bereits von einem reinen Linux-Tool oder Treiber-Stack abhängt, der in derselben Umgebung neben Ollama laufen muss, oder Sie eine Pipeline aufbauen, die eine Linux-Shell voraussetzt. Im Zweifel starten Sie mit nativem Windows — es ist schneller eingerichtet, und Sie können WSL2 später ergänzen, falls ein konkreter Bedarf entsteht.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Was jede Variante voraussetzt',
        items: [
          'Natives Windows: Windows 10 22H2 oder neuer, ein aktueller NVIDIA-Treiber (Mindestversion in der Ollama-Windows-Doku), keine Administratorrechte und mindestens 4 GB Speicherplatz für die Installation, Modelle nicht eingerechnet.',
          'AMD Radeon unter Windows: ein ROCm-v7-fähiger Treiber oder als Ausweichlösung ein Radeon-Treiber mit Vulkan.',
          'WSL2 mit NVIDIA: Windows 11 oder Windows 10 21H2 oder neuer, ein aktueller Windows-NVIDIA-Treiber und kein Linux-Grafiktreiber in WSL2.',
          'Natives Linux: NVIDIA-Treiber 550 oder neuer für unterstützte Karten oder der AMD-ROCm-v7-Treiber.',
        ],
        content: [
          'Quellen: [Ollama Windows](https://docs.ollama.com/windows), [Ollama GPU](https://docs.ollama.com/gpu), [NVIDIA CUDA on WSL](https://docs.nvidia.com/cuda/wsl-user-guide/index.html), [Microsoft WSL](https://learn.microsoft.com/de-de/windows/wsl/install)',
        ],
      },
      setupSteps: {
        id: 'setup-steps',
        title: 'So richten Sie jede Option ein',
        items: [
          'Natives Windows: Laden Sie den Windows-Installer von der Ollama-Projektseite herunter und führen Sie ihn aus — die GPU-Beschleunigung wird automatisch erkannt, es ist keine zusätzliche Treiber-Passthrough-Konfiguration nötig, abgesehen von einer normalen Grafiktreiber-Installation.',
          'Natives Windows: Laden Sie ein Modell über die Kommandozeile herunter und beginnen Sie zu chatten — es liegt keine virtuelle Maschine oder Container-Schicht zwischen Ollama und der GPU.',
          'WSL2: Öffnen Sie PowerShell als Administrator, führen Sie wsl --install aus und starten Sie neu; standardmäßig wird Ubuntu installiert. Einen eigenen Schalter für GPU-Passthrough gibt es nicht: WSL2 nutzt den Windows-GPU-Treiber.',
          'WSL2: Führen Sie in Ubuntu curl -fsSL https://ollama.com/install.sh | sh aus, laden Sie dann ein Modell und prüfen Sie ollama ps. Steht unter PROCESSOR CPU, funktioniert der GPU-Zugriff nicht.',
          'Natives Linux: Führen Sie das offizielle Installationsskript aus der Ollama-Dokumentation aus, nachdem Sie Ihren GPU-Treiber-Stack installiert haben (CUDA-Treiber für NVIDIA, ROCm für AMD), und betreiben Sie Ollama als systemd-Dienst, wenn der Rechner dauerhaft Modelle bereitstellen soll.',
          'WSL2 mit NVIDIA-GPU: Installieren Sie nur den normalen NVIDIA-Treiber unter Windows — laut NVIDIAs WSL-Leitfaden darf in der Distribution kein Linux-Grafiktreiber installiert werden.',
        ],
        content: [
          'Beide Wege enden mit derselben Ollama-Kommandozeilenoberfläche und derselben Modellbibliothek — der Unterschied liegt vollständig in der Einrichtung und dem GPU-Zugriffspfad, nicht in der täglichen Nutzung nach der Installation.',
        ],
      },
      whenToUseEach: {
        id: 'when-to-use-each',
        title: 'Wann Sie welche Option nutzen sollten',
        content: [
          'Natives Windows-Ollama installiert sich direkt und greift ohne jegliche Passthrough-Konfiguration auf die GPU zu, was es zum einfacheren und generell empfohlenen Weg macht. WSL2 führt eine GPU-Passthrough-Schicht zwischen der Linux-Umgebung und dem Windows-Host ein und lohnt sich vor allem dann, wenn ein bestimmtes reines Linux-Tool oder ein Treiber-Stack in derselben Umgebung wie Ollama laufen muss.',
          'Vermeiden Sie WSL2 rein zum Zweck der Nutzung einer Linux-Shell, wenn Sie keine andere reine Linux-Abhängigkeit haben — die zusätzliche Passthrough-Schicht und die separate Umgebungspflege lohnen sich für Ollama allein nicht. Wechseln Sie von WSL2 zu nativem Windows, sobald Sie feststellen, dass Sie das reine Linux-Tool, das die Einrichtung ursprünglich rechtfertigte, nicht mehr benötigen.',
        ],
      },
      performance: {
        id: 'performance',
        title: 'Die Leistung liegt nah beieinander; Einrichtung und Dateizugriff unterscheiden sich',
        content: [
          '<strong>Auf derselben NVIDIA-GPU erzeugen natives Windows, WSL2 und natives Linux Tokens mit ähnlicher Geschwindigkeit, weil alle drei dieselbe Ollama-Engine auf derselben GPU-Hardware nutzen.</strong> Community-Vergleiche berichten meist Unterschiede von wenigen Prozent; vereinzelt werden größere Lücken zugunsten von nativem Linux gemeldet. PromptQuorum hat diese Setups nicht selbst gemessen — verstehen Sie alle Zahlen als Richtwerte und messen Sie Ihren eigenen Rechner.',
          'Für einen Vergleich auf Ihrer Hardware führen Sie dasselbe Modell mit ollama run MODEL --verbose in jeder Umgebung aus und vergleichen die gemeldete Eval-Rate. Prüfen Sie, dass das Modell in beiden Läufen vollständig auf der GPU geladen ist, denn ein unbemerkter CPU-Fallback bremst weit stärker als jeder Unterschied zwischen den drei Umgebungen.',
          'Die praktischen Unterschiede liegen woanders. Unter Windows braucht Ollama einen aktuellen NVIDIA-Treiber (bei AMD einen ROCm-fähigen Treiber oder Radeon-Vulkan-Unterstützung) und lässt sich ohne Administratorrechte installieren. Unter Linux installieren Sie CUDA-Treiber oder ROCm selbst, und Ollama kann als systemd-Dienst laufen. In WSL2 laden Modelldateien auf dem Windows-Laufwerk spürbar langsamer als Dateien im Linux-Dateisystem, und WSL2 begrenzt seinen Speicherverbrauch standardmäßig, was sich in der Datei .wslconfig ändern lässt.',
          'Veröffentlichte Vergleiche: [Windows Central](https://www.windowscentral.com/artificial-intelligence/ollama-on-wsl-works-just-as-well-as-natively-on-windows-11) testete vier Modelle von 14B bis 27B auf einer High-End-GPU von NVIDIA und fand nahezu identische Geschwindigkeit in WSL und nativem Windows. [NVIDIAs frühere CUDA-Tests für WSL2](https://developer.nvidia.com/blog/leveling-up-cuda-performance-on-wsl2-with-new-enhancements), gegen natives Linux und ohne Ollama, reichten von höchstens 1% Abstand bei langen GPU-Kernels bis zu mindestens 90% der nativen Geschwindigkeit im ungünstigsten Fall mit kurzen Kernels.',
        ],
      },
      sideBySide: {
        id: 'side-by-side',
        title: 'Typische Probleme, wenn WSL2 und natives Windows parallel laufen',
        items: [
          'Port-Konflikt: Ollama lauscht standardmäßig auf dem lokalen Port 11434. Betreiben Sie nur eine Installation gleichzeitig oder verlegen Sie eine über die Variable OLLAMA_HOST. Der Befehl wsl --shutdown beendet WSL2.',
          'Modellordner: Natives Windows nutzt %USERPROFILE%\\.ollama\\models, der Dienst aus dem Linux-Installationsskript /usr/share/ollama/.ollama/models. Die Variable OLLAMA_MODELS ändert den Ort.',
          'Langsames Laden: Speichern Sie Modelle im Linux-Dateisystem von WSL2, nicht unter /mnt/c.',
          'Arbeitsspeicher: Die WSL2-VM erhält standardmäßig 50% des Windows-RAM. Setzen Sie memory= unter [wsl2] in der Datei .wslconfig und führen Sie dann wsl --shutdown aus.',
          'GPU-Prüfung: Laden Sie ein Modell und führen Sie ollama ps aus. Passt das Modell in den VRAM, sollte die Spalte PROCESSOR 100% GPU zeigen.',
        ],
        content: [
          'Quellen: [Ollama FAQ](https://docs.ollama.com/faq), [Microsoft .wslconfig](https://learn.microsoft.com/de-de/windows/wsl/wsl-config), [Microsoft WSL filesystems](https://learn.microsoft.com/de-de/windows/wsl/filesystems), [Ollama vs LM Studio](/prompt-bites/ollama-vs-lm-studio)',
        ],
      },
      whatIsWsl2: {
        id: 'what-is-wsl2',
        title: 'WSL2 ist eine echte Linux-Umgebung innerhalb von Windows',
        content: [
          '<strong>WSL2 steht für Windows Subsystem for Linux, Version 2: eine schlanke virtuelle Maschine, die einen echten Linux-Kernel samt Distribution innerhalb von Windows ausführt.</strong> Sie nutzen es über ein Linux-Terminal wie Ubuntu, während Windows normal weiterläuft, und eine unterstützte GPU wird über den Windows-Treiber an die Linux-Seite weitergegeben.',
          'Es ist nicht dasselbe wie eine Dual-Boot-Linux-Installation: WSL2 teilt sich den Rechner mit Windows, also auch Arbeitsspeicher und Datenträger. Für Ollama allein ist dieses Teilen der Hauptnachteil — deshalb ist natives Windows hier die Standardempfehlung.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wie viel Overhead verursacht Ollama unter WSL2?',
            a: 'Auf einer NVIDIA-GPU meist wenig, wenn das Modell in den VRAM passt: Windows Central maß auf einer High-End-GPU von NVIDIA nahezu identische Geschwindigkeit in WSL und nativem Windows. Zusätzliche Kosten sind der Arbeitsspeicher der WSL2-VM und langsameres Laden von Dateien unter /mnt/c. PromptQuorum hat das nicht selbst gemessen, vergleichen Sie also die Eval-Rate auf Ihrem Rechner.',
          },
          {
            q: 'Kann ich von nativem Windows und WSL2 aus auf dieselben Modelldateien zugreifen?',
            a: 'Modelldateien werden standardmäßig getrennt im jeweiligen Dateisystem jeder Umgebung gespeichert. Das Herunterladen eines Modells unter nativem Windows macht es also nicht automatisch in WSL2 verfügbar — Sie müssten es in jeder Umgebung separat herunterladen oder manuell einen gemeinsamen Speicherpfad konfigurieren.',
          },
          {
            q: 'Muss ich den GPU-Passthrough bei jedem Neustart von WSL2 erneut konfigurieren?',
            a: 'Nein. Es gibt keine eigene Einstellung für GPU-Passthrough, die Sie einschalten müssten. Mit einem aktuellen Windows-GPU-Treiber stellt WSL2 die GPU standardmäßig unter Linux bereit, auch nach einem Neustart. Prüfen Sie das bei NVIDIA-Karten mit nvidia-smi.',
          },
          {
            q: 'Ist WSL2 für AMD-GPUs unter Windows erforderlich?',
            a: 'Nein — natives Windows-Ollama unterstützt die AMD-GPU-Beschleunigung direkt über seine eigene Treiberintegration, ohne WSL2 zu benötigen. WSL2 wird für AMD-GPUs vor allem dann relevant, wenn Sie einen bestimmten reinen Linux-Treiber-Stack (etwa einen speziellen ROCm-Build) benötigen, der unter nativem Windows nicht verfügbar ist.',
          },
          {
            q: 'Ist Ollama unter Linux schneller als unter Windows?',
            a: 'Auf derselben NVIDIA-GPU liegen beide laut Community-Berichten nah beieinander, bei GPU-gebundener Generierung meist innerhalb weniger Prozent; vereinzelt gibt es größere Lücken. Natives Linux ist vor allem für Server, systemd-Dienstverwaltung und reine Linux-Tools vorzuziehen, nicht wegen der reinen Geschwindigkeit. PromptQuorum hat keinen eigenen Benchmark durchgeführt — testen Sie Ihren eigenen Rechner.',
          },
          {
            q: 'Was bedeutet WSL2?',
            a: 'WSL2 steht für Windows Subsystem for Linux, Version 2. Es führt einen echten Linux-Kernel samt Distribution in einer schlanken virtuellen Maschine innerhalb von Windows aus, sodass Sie Linux-Tools ohne Dual-Boot nutzen können.',
          },
          {
            q: 'Nutzt Ollama in WSL2 meine GPU?',
            a: 'Ja, bei unterstützten NVIDIA-GPUs mit einem aktuellen NVIDIA-Treiber unter Windows. Installieren Sie nur den Windows-Treiber und keinen Linux-Grafiktreiber in WSL2. Führen Sie nvidia-smi aus, bevor Sie große Modelle laden, denn eine fehlgeschlagene Einrichtung fällt unbemerkt auf die CPU zurück.',
          },
          {
            q: 'Was ist Ollama?',
            a: 'Ollama ist ein Open-Source-Werkzeug (MIT), das Open-Weight-Sprachmodelle auf Ihren Rechner lädt und dort ausführt, mit Kommandozeile und lokaler API auf Port 11434. Es ist für Windows, macOS und Linux verfügbar.',
          },
          {
            q: 'Wie installiere ich Ollama unter WSL2?',
            a: 'Führen Sie wsl --install in einer Administrator-PowerShell aus und starten Sie neu. Öffnen Sie Ubuntu und führen Sie curl -fsSL https://ollama.com/install.sh | sh aus. Starten Sie dann ein Modell mit ollama run und prüfen Sie mit ollama ps, ob es auf der GPU läuft.',
          },
          {
            q: 'Brauche ich WSL2, um Ollama unter Windows zu nutzen?',
            a: 'Nein. Ollama hat eine native Windows-App mit Unterstützung für NVIDIA- und AMD-Radeon-GPUs, die sich ohne Administratorrechte installieren lässt. WSL2 lohnt nur, wenn ein anderes Werkzeug eine Linux-Umgebung braucht.',
          },
        ],
      },
    },
  },

  fr: {
    designSkin: 'hub',
    theme: 'Hardware Extension',
    heroImage: '/images/wsl2-vs-native-windows-ollama-overview-hero-fr.webp',
    title: 'Ollama sous Windows, WSL2 ou Linux : que choisir ?',
    seoTitle: 'Ollama : Windows vs WSL2 vs Linux | Prompt Bites',
    metaDescription:
      'Windows natif est la configuration Ollama la plus simple ; WSL2 reste proche en vitesse GPU, et Linux natif convient aux serveurs et aux outils Linux.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Utilisateurs Windows qui hésitent entre exécuter Ollama nativement ou dans WSL2',
    siblingBites: ['ollama-vs-lm-studio', 'best-frontend-for-ollama', 'best-windows-laptop-local-llm-under-1500'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Ollama natif sous Windows est plus simple à installer et accède directement au GPU sans couche de passthrough, ce qui en fait le choix par défaut pour la plupart des utilisateurs.</strong> WSL2 vaut l\'effort d\'installation supplémentaire surtout lorsque vous avez besoin d\'un outil exclusivement Linux aux côtés d\'Ollama dans le même environnement. Linux natif convient mieux aux serveurs dédiés qui tournent en continu.',
    toc: [
      { label: 'Meilleur choix : Windows natif pour la plupart des utilisateurs', anchor: '#best-pick' },
      { label: 'Les prérequis de chaque configuration', anchor: '#requirements' },
      { label: 'Comment configurer chaque option', anchor: '#setup-steps' },
      { label: 'Quand utiliser chaque option', anchor: '#when-to-use-each' },
      { label: 'Performances : Windows vs WSL2 vs Linux', anchor: '#performance' },
      { label: 'Problèmes fréquents quand WSL2 et Windows natif cohabitent', anchor: '#side-by-side' },
      { label: 'Ce que signifie WSL2', anchor: '#what-is-wsl2' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      fr: {
        question: 'Dois-je exécuter Ollama nativement sous Windows ou dans WSL2 ?',
        answer:
          'Exécutez Ollama nativement sous Windows, sauf si vous avez spécifiquement besoin d\'un outil exclusivement Linux à ses côtés. Ollama natif sous Windows accède directement au GPU sans couche de passthrough, tandis que WSL2 ajoute une couche de passthrough GPU généralement inutile pour Ollama seul.',
        bullets: [
          'Ollama natif sous Windows accède directement au GPU — aucune configuration de passthrough nécessaire.',
          'WSL2 ajoute une couche de passthrough GPU, utile surtout pour des outils exclusivement Linux aux côtés d\'Ollama.',
          'La plupart des utilisateurs obtiennent avec la version Windows native une installation plus simple et une vitesse comparable.',
          'Sur le même GPU NVIDIA, les retours de la communauté placent Windows natif, WSL2 et Linux natif très proches en vitesse ; les vraies différences portent sur la configuration et la gestion des fichiers.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama natif sous Windows accède directement au GPU sans couche de passthrough et est plus simple à installer',
          'WSL2 vaut la peine surtout si vous avez besoin d\'un outil exclusivement Linux aux côtés d\'Ollama',
          'Le passthrough GPU dans WSL2 introduit un certain surcoût par rapport à Windows natif, bien qu\'il reste faible pour la plupart des charges de travail limitées par le GPU',
          'Les fichiers de modèles sont stockés séparément dans chaque environnement par défaut, donc passer de Windows natif à WSL2 (ou inversement) implique de retélécharger les modèles de l\'autre côté',
          'Les retours de la communauté sur un même GPU NVIDIA placent Windows natif, WSL2 et Linux natif très proches en vitesse de génération ; ce ne sont pas des mesures de PromptQuorum',
          'Linux natif est le choix naturel pour un serveur dédié ou allumé en permanence, tandis que Windows natif convient à un poste de bureau qui exécute aussi d\'autres applications',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama natif sous Windows est plus simple à installer et accède directement au GPU ; WSL2 aide surtout lorsqu\'un outil exclusivement Linux doit fonctionner à ses côtés.' },
          { type: 'plain-terms', text: 'En termes simples : la plupart des utilisateurs Windows devraient simplement utiliser l\'installeur Ollama natif — WSL2 ajoute une couche de complexité qui ne se justifie que pour des besoins spécifiques en outils Linux.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Meilleur choix : Windows natif pour la plupart des utilisateurs',
        content: [
          '<strong>Ollama natif sous Windows est le choix par défaut approprié car il s\'installe directement, accède au GPU sans aucune configuration de passthrough et ne nécessite aucun environnement Linux séparé à maintenir.</strong> Utilisez Windows natif si : vous n\'avez besoin que d\'Ollama lui-même, vous souhaitez l\'installation la plus simple possible, ou vous n\'êtes pas encore à l\'aise avec la gestion d\'un environnement WSL2.',
          'Utilisez WSL2 si : votre flux de travail dépend déjà d\'un outil ou d\'une pile de pilotes exclusivement Linux devant fonctionner aux côtés d\'Ollama dans le même environnement, ou vous construisez un pipeline qui suppose un shell Linux. En cas de doute, commencez par Windows natif — il est plus rapide à installer, et vous pourrez ajouter WSL2 plus tard si un besoin spécifique se présente.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Les prérequis de chaque configuration',
        items: [
          'Windows natif : Windows 10 22H2 ou plus récent, un pilote NVIDIA récent (version minimale dans la doc Windows d\'Ollama), aucun droit administrateur et au moins 4 GB d\'espace disque pour l\'installation, hors modèles.',
          'AMD Radeon sous Windows : un pilote compatible ROCm v7 ou, à défaut, un pilote Radeon compatible Vulkan.',
          'WSL2 avec NVIDIA : Windows 11, ou Windows 10 21H2 ou plus récent, avec un pilote NVIDIA Windows récent et aucun pilote graphique Linux dans WSL2.',
          'Linux natif : pilote NVIDIA 550 ou plus récent pour les cartes prises en charge, ou le pilote AMD ROCm v7.',
        ],
        content: [
          'Sources: [Ollama Windows](https://docs.ollama.com/windows), [Ollama GPU](https://docs.ollama.com/gpu), [NVIDIA CUDA on WSL](https://docs.nvidia.com/cuda/wsl-user-guide/index.html), [Microsoft WSL](https://learn.microsoft.com/fr-fr/windows/wsl/install)',
        ],
      },
      setupSteps: {
        id: 'setup-steps',
        title: 'Comment configurer chaque option',
        items: [
          'Windows natif : téléchargez l\'installeur Windows depuis le site du projet Ollama et exécutez-le — l\'accélération GPU est détectée automatiquement, sans configuration de passthrough de pilote supplémentaire au-delà d\'une installation normale du pilote graphique.',
          'Windows natif : téléchargez un modèle en ligne de commande et commencez à discuter — aucune machine virtuelle ni couche de conteneur ne se trouve entre Ollama et le GPU.',
          'WSL2 : ouvrez PowerShell en administrateur, exécutez wsl --install puis redémarrez ; Ubuntu est installé par défaut. Il n\'existe pas d\'interrupteur séparé pour le passthrough GPU : WSL2 utilise le pilote GPU de Windows.',
          'WSL2 : dans Ubuntu, exécutez curl -fsSL https://ollama.com/install.sh | sh, chargez un modèle puis vérifiez avec ollama ps. Si PROCESSOR indique CPU, l\'accès au GPU ne fonctionne pas.',
          'Linux natif : exécutez le script d\'installation officiel de la documentation Ollama après avoir installé votre pile de pilotes GPU (pilotes CUDA pour NVIDIA, ROCm pour AMD), et lancez Ollama comme service systemd si la machine doit servir des modèles en continu.',
          'WSL2 avec un GPU NVIDIA : installez uniquement le pilote NVIDIA classique côté Windows — le guide WSL de NVIDIA indique de ne pas installer de pilote graphique Linux dans la distribution.',
        ],
        content: [
          'Les deux chemins aboutissent à la même interface en ligne de commande Ollama et à la même bibliothèque de modèles — la différence réside entièrement dans l\'installation et le chemin d\'accès au GPU, pas dans l\'usage quotidien une fois installé.',
        ],
      },
      whenToUseEach: {
        id: 'when-to-use-each',
        title: 'Quand utiliser chaque option',
        content: [
          'Ollama natif sous Windows s\'installe directement et accède au GPU sans aucune configuration de passthrough, ce qui en fait la voie la plus simple et généralement recommandée. WSL2 introduit une couche de passthrough GPU entre l\'environnement Linux et l\'hôte Windows, et devient utile principalement lorsqu\'un outil ou une pile de pilotes exclusivement Linux doit fonctionner dans le même environnement qu\'Ollama.',
          'Évitez WSL2 uniquement pour utiliser un shell Linux si vous n\'avez aucune autre dépendance exclusivement Linux — la couche de passthrough supplémentaire et la maintenance d\'un environnement séparé n\'en valent pas la peine pour Ollama seul. Repassez de WSL2 à Windows natif si vous constatez que vous n\'avez plus besoin de l\'outil exclusivement Linux qui justifiait initialement cette configuration.',
        ],
      },
      performance: {
        id: 'performance',
        title: 'Les performances sont proches ; la configuration et les fichiers diffèrent',
        content: [
          '<strong>Sur le même GPU NVIDIA, Windows natif, WSL2 et Linux natif génèrent des tokens à des vitesses similaires, car les trois exécutent le même moteur Ollama sur le même matériel GPU.</strong> Les comparaisons de la communauté font surtout état d\'écarts de quelques pour cent, avec des écarts plus importants signalés ponctuellement en faveur de Linux natif. PromptQuorum n\'a pas mesuré ces configurations : considérez tous les chiffres comme indicatifs et mesurez votre propre machine.',
          'Pour comparer sur votre matériel, exécutez le même modèle avec ollama run MODEL --verbose dans chaque environnement et comparez le débit d\'évaluation affiché. Vérifiez que le modèle est entièrement chargé sur le GPU dans les deux cas, car un repli silencieux sur le CPU ralentit bien plus que n\'importe quelle différence entre ces trois environnements.',
          'Les différences pratiques sont ailleurs. Sous Windows, Ollama exige un pilote NVIDIA récent (ou, pour AMD, un pilote compatible ROCm ou la prise en charge Vulkan de Radeon) et s\'installe sans droits d\'administrateur. Sous Linux, vous installez vous-même les pilotes CUDA ou ROCm, et Ollama peut tourner comme service systemd. Dans WSL2, les fichiers de modèles stockés sur le disque Windows se chargent nettement plus lentement que ceux du système de fichiers Linux, et WSL2 limite par défaut sa consommation de mémoire, modifiable dans le fichier .wslconfig.',
          'Comparaisons publiées : [Windows Central](https://www.windowscentral.com/artificial-intelligence/ollama-on-wsl-works-just-as-well-as-natively-on-windows-11) a testé quatre modèles de 14B à 27B sur un GPU NVIDIA haut de gamme et relevé des vitesses presque identiques sous WSL et Windows natif. [Les tests CUDA sur WSL2 publiés antérieurement par NVIDIA](https://developer.nvidia.com/blog/leveling-up-cuda-performance-on-wsl2-with-new-enhancements), face à Linux natif et sans Ollama, vont de moins de 1% d\'écart sur de longs noyaux GPU à au moins 90% de la vitesse native dans un cas défavorable avec des noyaux courts.',
        ],
      },
      sideBySide: {
        id: 'side-by-side',
        title: 'Problèmes fréquents quand WSL2 et Windows natif cohabitent',
        items: [
          'Conflit de port : Ollama écoute par défaut sur le port local 11434. Lancez une seule installation à la fois ou déplacez-en une avec la variable OLLAMA_HOST. La commande wsl --shutdown arrête WSL2.',
          'Dossiers des modèles : Windows natif utilise %USERPROFILE%\\.ollama\\models, le service créé par le script Linux utilise /usr/share/ollama/.ollama/models. La variable OLLAMA_MODELS change l\'emplacement.',
          'Chargement lent : conservez les modèles dans le système de fichiers Linux de WSL2, pas sous /mnt/c.',
          'Mémoire : la machine virtuelle WSL2 reçoit par défaut 50% de la RAM de Windows. Définissez memory= sous [wsl2] dans le fichier .wslconfig, puis exécutez wsl --shutdown.',
          'Vérification du GPU : chargez un modèle et exécutez ollama ps. La colonne PROCESSOR doit indiquer 100% GPU si le modèle tient dans la VRAM.',
        ],
        content: [
          'Sources: [Ollama FAQ](https://docs.ollama.com/faq), [Microsoft .wslconfig](https://learn.microsoft.com/fr-fr/windows/wsl/wsl-config), [Microsoft WSL filesystems](https://learn.microsoft.com/fr-fr/windows/wsl/filesystems), [Ollama vs LM Studio](/prompt-bites/ollama-vs-lm-studio)',
        ],
      },
      whatIsWsl2: {
        id: 'what-is-wsl2',
        title: 'WSL2 est un véritable environnement Linux au sein de Windows',
        content: [
          '<strong>WSL2 signifie Windows Subsystem for Linux, version 2 : une machine virtuelle légère qui exécute un vrai noyau Linux et une distribution au sein de Windows.</strong> Vous l\'utilisez via un terminal Linux comme Ubuntu pendant que Windows continue de fonctionner normalement, et un GPU pris en charge est partagé avec le côté Linux via le pilote Windows.',
          'Ce n\'est pas équivalent à une installation Linux en double démarrage : WSL2 partage la machine avec Windows, donc aussi la mémoire et le disque. Pour Ollama seul, ce partage est le principal coût, d\'où la recommandation par défaut de Windows natif.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Foire aux questions',
        faqs: [
          {
            q: 'Quel surcoût Ollama subit-il sous WSL2 ?',
            a: 'Généralement faible sur un GPU NVIDIA quand le modèle tient dans la VRAM : Windows Central a mesuré des vitesses presque identiques sous WSL et Windows natif sur un GPU NVIDIA haut de gamme. Les coûts supplémentaires sont la mémoire utilisée par la machine virtuelle WSL2 et le chargement plus lent des fichiers placés sous /mnt/c. PromptQuorum ne l\'a pas mesuré : comparez l\'eval rate sur votre machine.',
          },
          {
            q: 'Puis-je accéder aux mêmes fichiers de modèle depuis les installations Windows natif et WSL2 ?',
            a: 'Les fichiers de modèle sont stockés séparément par défaut dans le système de fichiers propre à chaque environnement. Télécharger un modèle sous Windows natif ne le rend donc pas automatiquement disponible dans WSL2 — vous devrez le télécharger séparément dans chacun, ou configurer manuellement un chemin de stockage partagé.',
          },
          {
            q: 'Dois-je reconfigurer le passthrough GPU à chaque redémarrage de WSL2 ?',
            a: 'Non. Il n\'y a pas de réglage de passthrough GPU à activer. Avec un pilote GPU Windows récent, WSL2 met par défaut le GPU à disposition de Linux, y compris après un redémarrage. Vérifiez avec nvidia-smi sur les cartes NVIDIA.',
          },
          {
            q: 'WSL2 est-il requis pour les GPU AMD sous Windows ?',
            a: 'Non — Ollama natif sous Windows prend en charge l\'accélération GPU AMD directement via sa propre intégration de pilote, sans nécessiter WSL2. WSL2 devient pertinent pour les GPU AMD principalement si vous avez besoin d\'une pile de pilotes exclusivement Linux spécifique (comme une version particulière de ROCm) indisponible sous Windows natif.',
          },
          {
            q: 'Ollama est-il plus rapide sous Linux que sous Windows ?',
            a: 'Sur le même GPU NVIDIA, les retours de la communauté placent les deux très proches, généralement à quelques pour cent près pour la génération limitée par le GPU, avec des écarts plus importants signalés ponctuellement. Linux natif est surtout préférable pour les serveurs, la gestion de services systemd et les outils réservés à Linux, plutôt que pour la vitesse brute. PromptQuorum n\'a pas réalisé son propre benchmark : testez votre propre machine.',
          },
          {
            q: 'Que signifie WSL2 ?',
            a: 'WSL2 signifie Windows Subsystem for Linux, version 2. Il exécute un vrai noyau Linux et une distribution dans une machine virtuelle légère au sein de Windows, ce qui permet d\'utiliser des outils Linux sans double démarrage.',
          },
          {
            q: 'Ollama utilise-t-il mon GPU dans WSL2 ?',
            a: 'Oui, sur les GPU NVIDIA pris en charge avec un pilote NVIDIA Windows récent. Installez uniquement le pilote Windows et aucun pilote graphique Linux dans WSL2. Exécutez nvidia-smi avant de télécharger de gros modèles, car une configuration défaillante bascule silencieusement sur le CPU.',
          },
          {
            q: 'Qu\'est-ce qu\'Ollama ?',
            a: 'Ollama est un outil open source (MIT) qui télécharge et exécute des modèles de langage à poids ouverts sur votre ordinateur, avec une ligne de commande et une API locale sur le port 11434. Il existe pour Windows, macOS et Linux.',
          },
          {
            q: 'Comment installer Ollama sous WSL2 ?',
            a: 'Exécutez wsl --install dans un PowerShell administrateur puis redémarrez. Ouvrez Ubuntu et exécutez curl -fsSL https://ollama.com/install.sh | sh. Lancez ensuite un modèle avec ollama run et vérifiez avec ollama ps qu\'il tourne sur le GPU.',
          },
          {
            q: 'Ai-je besoin de WSL2 pour utiliser Ollama sous Windows ?',
            a: 'Non. Ollama propose une application Windows native, compatible avec les GPU NVIDIA et AMD Radeon, qui s\'installe sans droits d\'administrateur. N\'ajoutez WSL2 que si un autre outil exige un environnement Linux.',
          },
        ],
      },
    },
  },

  ja: {
    designSkin: 'hub',
    theme: 'Hardware Extension',
    heroImage: '/images/wsl2-vs-native-windows-ollama-overview-hero-ja.webp',
    title: 'OllamaはWindows・WSL2・Linuxのどれで動かすべきか',
    seoTitle: 'Ollama：Windows vs WSL2 vs Linux | Prompt Bites',
    metaDescription:
      'ネイティブWindowsが最も簡単なOllama環境で、WSL2のGPU速度もほぼ同等です。ネイティブLinuxはサーバーやLinux専用ツール向きです。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'OllamaをネイティブWindowsで実行するかWSL2内で実行するか迷っているWindowsユーザー',
    siblingBites: ['ollama-vs-lm-studio', 'best-frontend-for-ollama', 'best-windows-laptop-local-llm-under-1500'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>ネイティブWindows版Ollamaはセットアップが簡単で、パススルー層を介さずにGPUへ直接アクセスできるため、ほとんどのユーザーにとって適切な既定の選択肢です。</strong> WSL2は、同じ環境でOllamaと並行してLinux専用ツールが必要な場合に、追加の設定コストを払う価値があります。常時稼働の専用サーバーにはネイティブLinuxのほうが向いています。',
    toc: [
      { label: 'おすすめ：ほとんどのユーザーにはネイティブWindows', anchor: '#best-pick' },
      { label: '各構成の動作要件', anchor: '#requirements' },
      { label: '各オプションのセットアップ方法', anchor: '#setup-steps' },
      { label: 'それぞれの使い分け', anchor: '#when-to-use-each' },
      { label: '性能比較：Windows・WSL2・Linux', anchor: '#performance' },
      { label: 'WSL2とネイティブWindowsを併用するときのよくある問題', anchor: '#side-by-side' },
      { label: 'WSL2とは何か', anchor: '#what-is-wsl2' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      ja: {
        question: 'OllamaはネイティブWindowsとWSL2のどちらで実行すべきですか？',
        answer:
          'Linux専用ツールを併用する明確な必要がない限り、OllamaはネイティブWindowsで実行してください。ネイティブWindows版Ollamaはパススルー層を介さずGPUに直接アクセスできますが、WSL2はGPUパススルー層が追加され、Ollama単体では通常不要です。',
        bullets: [
          'ネイティブWindows版Ollamaは直接GPUにアクセス — パススルー設定は不要。',
          'WSL2はGPUパススルー層を追加するもので、Ollamaと並行するLinux専用ツールに主に有用。',
          'ほとんどのユーザーは、ネイティブWindows版のほうがセットアップが簡単で、速度も同程度です。',
          '同じNVIDIA GPUなら、ネイティブWindows・WSL2・ネイティブLinuxの速度は近いという報告が多く、実際の違いはセットアップとファイルの扱いにあります。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'ネイティブWindows版Ollamaはパススルー層なしでGPUに直接アクセスでき、セットアップも簡単',
          'WSL2はOllamaと並行してLinux専用ツールが必要な場合に主に価値がある',
          'WSL2のGPUパススルーはネイティブWindowsと比べて多少のオーバーヘッドが生じるが、GPU負荷が中心のワークロードでは通常わずかである',
          'モデルファイルは既定では各環境ごとに個別に保存されるため、ネイティブWindowsとWSL2を切り替えると、もう一方の環境でモデルを再度取得する必要がある',
          '同じNVIDIA GPUでは、ネイティブWindows・WSL2・ネイティブLinuxの生成速度は近いというコミュニティの報告が多い（PromptQuorumの測定値ではありません）',
          '常時稼働の専用サーバーにはネイティブLinuxが自然な選択で、他のアプリも動かすデスクトップにはネイティブWindowsが向いています',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'ネイティブWindows版Ollamaはセットアップが簡単でGPUに直接アクセスできます。WSL2は主にLinux専用ツールを並行して実行する必要がある場合に役立ちます。' },
          { type: 'plain-terms', text: '平たく言えば、ほとんどのWindowsユーザーはネイティブ版Ollamaインストーラーを使うだけで十分です — WSL2は特定のLinuxツールが必要な場合にのみ見合う複雑さを追加します。' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'おすすめ：ほとんどのユーザーにはネイティブWindows',
        content: [
          '<strong>ネイティブWindows版Ollamaは直接インストールでき、パススルー設定なしにGPUへアクセスでき、別途Linux環境を維持する必要もないため、適切な既定の選択肢です。</strong> 次のような場合はネイティブWindowsを使用してください：Ollama単体だけが必要な場合、できるだけシンプルなセットアップを求める場合、あるいはWSL2環境の管理にまだ慣れていない場合。',
          '次のような場合はWSL2を使用してください：ワークフローが既に、同じ環境でOllamaと並行して動かす必要のあるLinux専用ツールやドライバースタックに依存している場合、あるいはLinuxシェルを前提としたパイプラインを構築している場合。迷った場合はまずネイティブWindowsから始めてください — セットアップが速く、後で具体的な必要性が生じた際にWSL2を追加できます。',
        ],
      },
      requirements: {
        id: 'requirements',
        title: '各構成の動作要件',
        items: [
          'ネイティブWindows：Windows 10 22H2以降、最新のNVIDIAドライバー（最低バージョンはOllamaのWindowsドキュメントに記載）。管理者権限は不要で、インストールにはモデルを除き4 GB以上の空き容量が必要です。',
          'WindowsのAMD Radeon：ROCm v7対応のドライバー、または代替としてVulkan対応のRadeonドライバー。',
          'NVIDIAのWSL2：Windows 11、またはWindows 10 21H2以降と最新のWindows用NVIDIAドライバー。WSL2内にLinux用ディスプレイドライバーは入れません。',
          'ネイティブLinux：対応カードではNVIDIAドライバー550以降、AMDはROCm v7ドライバー。',
        ],
        content: [
          '出典: [Ollama Windows](https://docs.ollama.com/windows), [Ollama GPU](https://docs.ollama.com/gpu), [NVIDIA CUDA on WSL](https://docs.nvidia.com/cuda/wsl-user-guide/index.html), [Microsoft WSL](https://learn.microsoft.com/ja-jp/windows/wsl/install)',
        ],
      },
      setupSteps: {
        id: 'setup-steps',
        title: '各オプションのセットアップ方法',
        items: [
          'ネイティブWindows：Ollamaプロジェクトサイトから Windows インストーラーをダウンロードして実行します — 通常のグラフィックドライバーのインストール以外に追加のドライバーパススルー設定は不要で、GPUアクセラレーションは自動的に検出されます。',
          'ネイティブWindows：コマンドラインからモデルを取得してチャットを開始します — Ollama とGPUの間には仮想マシンやコンテナ層が存在しません。',
          'WSL2：管理者としてPowerShellを開き、wsl --installを実行して再起動します。既定ではUbuntuがインストールされます。GPUパススルー専用のスイッチはなく、WSL2はWindowsのGPUドライバーを使います。',
          'WSL2：Ubuntu内でcurl -fsSL https://ollama.com/install.sh | shを実行し、モデルを読み込んでollama psで確認します。PROCESSOR欄がCPUなら、GPUが使えていません。',
          'ネイティブLinux：GPUドライバー一式（NVIDIAはCUDAドライバー、AMDはROCm）を先にインストールし、Ollamaドキュメントの公式インストールスクリプトを実行します。モデルを常時提供するマシンならsystemdサービスとして動かします。',
          'NVIDIA GPUでのWSL2：Windows側には通常のNVIDIAドライバーだけをインストールします。NVIDIAのWSLガイドは、ディストリビューション内にLinux用ディスプレイドライバーを入れないよう案内しています。',
        ],
        content: [
          'どちらの方法でも、最終的には同じOllamaコマンドラインインターフェースと同じモデルライブラリに行き着きます — 違いはセットアップとGPUアクセス経路にのみあり、インストール後の日常的な使い方には違いはありません。',
        ],
      },
      whenToUseEach: {
        id: 'when-to-use-each',
        title: 'それぞれの使い分け',
        content: [
          'ネイティブWindows版Ollamaは直接インストールされ、パススルー設定なしにGPUへアクセスするため、よりシンプルで一般的に推奨される方法です。WSL2はLinux環境とWindowsホストの間にGPUパススルー層を導入するもので、特定のLinux専用ツールやドライバースタックをOllamaと同じ環境で動かす必要がある場合に主に価値があります。',
          'Linux専用の依存関係が他になければ、単にLinuxシェルを使いたいというだけの理由でWSL2を選ぶのは避けてください — 追加のパススルー層と別環境の維持コストは、Ollama単体のためには見合いません。当初のセットアップの根拠となっていたLinux専用ツールが不要になった場合は、WSL2からネイティブWindowsへ切り替えてください。',
        ],
      },
      performance: {
        id: 'performance',
        title: '性能は近く、違いはセットアップとファイルの扱いにある',
        content: [
          '<strong>同じNVIDIA GPUでは、ネイティブWindows・WSL2・ネイティブLinuxのトークン生成速度は似ています。3つとも同じOllamaエンジンを同じGPUハードウェア上で動かすためです。</strong>コミュニティの比較では差は数％程度とする報告が中心で、ネイティブLinuxのほうが大きく速いという個別の報告もあります。PromptQuorumはこれらの環境を実測していないため、数値はあくまで目安とし、ご自身のマシンで測定してください。',
          '手元のハードウェアで比べるには、各環境で同じモデルをollama run MODEL --verboseで実行し、表示される評価レートを比較します。どちらの実行でもモデルがGPUに完全に載っていることを確認してください。気付かないうちにCPUへフォールバックすると、3環境の差よりはるかに大きく遅くなります。',
          '実際の違いは別のところにあります。Windowsでは、Ollamaに最新のNVIDIAドライバー（AMDの場合はROCm対応ドライバーまたはRadeonのVulkan対応）が必要で、管理者権限なしでインストールできます。LinuxではCUDAドライバーやROCmを自分で導入し、Ollamaをsystemdサービスとして動かせます。WSL2では、Windows側のドライブに置いたモデルファイルはLinuxファイルシステム上のものより読み込みがかなり遅く、WSL2は既定でメモリ使用量に上限があり、.wslconfigファイルで変更できます。',
          '公開されている比較：[Windows Central](https://www.windowscentral.com/artificial-intelligence/ollama-on-wsl-works-just-as-well-as-natively-on-windows-11)は14B〜27Bの4モデルをハイエンドのNVIDIA GPU 1枚で試し、WSLとネイティブWindowsの速度はほぼ同じと報告しています。[NVIDIAが以前公開したWSL2のCUDAテスト](https://developer.nvidia.com/blog/leveling-up-cuda-performance-on-wsl2-with-new-enhancements)はOllamaではなくネイティブLinuxとの比較で、長いGPUカーネルでは差が1%以内、短いカーネルの不利なケースでもネイティブの90%以上でした。',
        ],
      },
      sideBySide: {
        id: 'side-by-side',
        title: 'WSL2とネイティブWindowsを併用するときのよくある問題',
        items: [
          'ポートの競合：Ollamaは既定でローカルのポート11434で待ち受けます。一度に動かすのは片方にするか、OLLAMA_HOST変数でポートを変えてください。wsl --shutdownでWSL2を停止できます。',
          'モデルの保存先：ネイティブWindowsは%USERPROFILE%\\.ollama\\models、Linuxのインストールスクリプトで作られるサービスは/usr/share/ollama/.ollama/modelsです。OLLAMA_MODELS変数で変更できます。',
          '読み込みが遅い場合：モデルは/mnt/c配下ではなく、WSL2のLinuxファイルシステムに置いてください。',
          'メモリ：WSL2の仮想マシンには、既定でWindowsのRAMの50%が割り当てられます。.wslconfigファイルの[wsl2]にmemory=を指定し、wsl --shutdownを実行します。',
          'GPUの確認：モデルを読み込んでollama psを実行します。モデルがVRAMに収まれば、PROCESSOR欄は100% GPUになります。',
        ],
        content: [
          '出典: [Ollama FAQ](https://docs.ollama.com/faq), [Microsoft .wslconfig](https://learn.microsoft.com/ja-jp/windows/wsl/wsl-config), [Microsoft WSL filesystems](https://learn.microsoft.com/ja-jp/windows/wsl/filesystems), [Ollama vs LM Studio](/prompt-bites/ollama-vs-lm-studio)',
        ],
      },
      whatIsWsl2: {
        id: 'what-is-wsl2',
        title: 'WSL2はWindowsの中で動く本物のLinux環境',
        content: [
          '<strong>WSL2はWindows Subsystem for Linux バージョン2の略で、Windows内で本物のLinuxカーネルとディストリビューションを動かす軽量な仮想マシンです。</strong>UbuntuなどのLinuxターミナルから使い、Windowsは通常どおり動き続けます。対応GPUはWindowsのドライバー経由でLinux側と共有されます。',
          'デュアルブートのLinux環境とは異なり、WSL2はWindowsとマシンを共有するため、メモリとディスクも共有されます。Ollamaだけを使うなら、この共有が主なコストであり、ここでネイティブWindowsを既定の推奨にしている理由です。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'WSL2でOllamaを動かすとオーバーヘッドはどのくらいですか？',
            a: 'NVIDIA GPUでモデルがVRAMに収まる場合、通常はわずかです。Windows CentralはハイエンドのNVIDIA GPUで、WSLとネイティブWindowsの速度がほぼ同じと計測しています。追加のコストは、WSL2の仮想マシンが使うメモリと、/mnt/c配下のファイルの読み込みの遅さです。PromptQuorumは未計測のため、ご自身のマシンでeval rateを比較してください。',
          },
          {
            q: 'ネイティブWindowsとWSL2の両方のインストールから同じモデルファイルにアクセスできますか？',
            a: 'モデルファイルは既定では各環境固有のファイルシステムに個別に保存されるため、ネイティブWindowsでモデルを取得しても自動的にWSL2内で利用できるわけではありません。それぞれで個別に取得するか、共有ストレージパスを手動で設定する必要があります。',
          },
          {
            q: 'WSL2を再起動するたびにGPUパススルーを再設定する必要がありますか？',
            a: 'いいえ。有効にすべきGPUパススルー専用の設定はありません。最新のWindows用GPUドライバーがあれば、WSL2は既定でGPUをLinuxから使えるようにし、再起動後もそのままです。NVIDIAカードはnvidia-smiで確認できます。',
          },
          {
            q: 'Windows上のAMD GPUにはWSL2が必要ですか？',
            a: 'いいえ — ネイティブWindows版Ollamaは、WSL2を必要とせず、独自のドライバー統合を通じて直接AMD GPUアクセラレーションをサポートします。WSL2がAMD GPUで重要になるのは主に、ネイティブWindowsでは利用できない特定のLinux専用ドライバースタック（特定のROCmビルドなど）が必要な場合です。',
          },
          {
            q: 'OllamaはWindowsよりLinuxのほうが速いですか？',
            a: '同じNVIDIA GPUでは、コミュニティの報告でも両者は近く、GPU依存の生成では数％以内に収まることが多いです。より大きな差が出たという個別の報告もあります。ネイティブLinuxが向いているのは、生の速度よりもサーバー用途、systemdでのサービス管理、Linux専用ツールのためです。PromptQuorumは独自のベンチマークを実施していないため、ご自身のマシンで確認してください。',
          },
          {
            q: 'WSL2とは何の略ですか？',
            a: 'WSL2はWindows Subsystem for Linux バージョン2の略です。Windows内の軽量な仮想マシンで本物のLinuxカーネルとディストリビューションを動かすため、デュアルブートなしでLinuxツールを使えます。',
          },
          {
            q: 'WSL2内のOllamaはGPUを使いますか？',
            a: 'はい。対応するNVIDIA GPUと最新のWindows用NVIDIAドライバーがあれば使えます。Windows側のドライバーだけをインストールし、WSL2内にLinux用ディスプレイドライバーは入れないでください。大きなモデルを取得する前にnvidia-smiを実行して確認しましょう。設定に失敗していると、気付かないうちにCPUへフォールバックします。',
          },
          {
            q: 'Ollamaとは何ですか？',
            a: 'Ollamaは、オープンウェイトの言語モデルを自分のPCにダウンロードして実行するオープンソース（MIT）のツールです。コマンドラインと、ポート11434のローカルAPIを備え、Windows・macOS・Linuxで使えます。',
          },
          {
            q: 'WSLにOllamaをインストールするには？',
            a: '管理者のPowerShellでwsl --installを実行して再起動します。Ubuntuを開き、curl -fsSL https://ollama.com/install.sh | shを実行します。その後ollama runでモデルを起動し、ollama psでGPUで動いていることを確認します。',
          },
          {
            q: 'WindowsでOllamaを使うのにWSL2は必要ですか？',
            a: 'いいえ。OllamaにはNVIDIAとAMD RadeonのGPUに対応したネイティブWindowsアプリがあり、管理者権限なしでインストールできます。WSL2は、ほかのツールがLinux環境を必要とする場合にだけ追加してください。',
          },
        ],
      },
    },
  },

  zh: {
    designSkin: 'hub',
    theme: 'Hardware Extension',
    heroImage: '/images/wsl2-vs-native-windows-ollama-overview-hero-zh.webp',
    title: 'Ollama 该用 Windows、WSL2 还是 Linux？',
    seoTitle: 'Ollama：Windows 与 WSL2 与 Linux | Prompt Bites',
    metaDescription:
      '原生 Windows 是最简单的 Ollama 部署方式；WSL2 的 GPU 速度通常与之接近，原生 Linux 则适合服务器和 Linux 专用工具。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '正在纠结是在原生 Windows 还是在 WSL2 中运行 Ollama 的 Windows 用户',
    siblingBites: ['ollama-vs-lm-studio', 'best-frontend-for-ollama', 'best-windows-laptop-local-llm-under-1500'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>原生 Windows 版 Ollama 安装更简单,无需直通层即可直接访问 GPU,因此对大多数用户来说是合适的默认选择。</strong> 当你需要在同一环境中搭配 Ollama 使用仅支持 Linux 的工具时,WSL2 额外的配置成本才值得投入。原生 Linux 更适合需要长期运行的专用服务器。',
    toc: [
      { label: '最佳选择:大多数用户适合原生 Windows', anchor: '#best-pick' },
      { label: '每种方案的系统要求', anchor: '#requirements' },
      { label: '如何设置每种方案', anchor: '#setup-steps' },
      { label: '各方案的适用场景', anchor: '#when-to-use-each' },
      { label: '性能对比：Windows、WSL2 与 Linux', anchor: '#performance' },
      { label: 'WSL2 与原生 Windows 并存时的常见问题', anchor: '#side-by-side' },
      { label: 'WSL2 是什么意思', anchor: '#what-is-wsl2' },
      { label: '常见问题', anchor: '#faq' },
    ],
    quickAnswerTop: {
      zh: {
        question: '我应该在原生 Windows 上运行 Ollama,还是在 WSL2 中运行?',
        answer:
          '除非你确实需要在 Ollama 旁运行仅支持 Linux 的工具,否则应在原生 Windows 上运行 Ollama。原生 Windows 版 Ollama 无需直通层即可直接访问 GPU,而 WSL2 多了一层 GPU 直通,单独运行 Ollama 通常并不需要。',
        bullets: [
          '原生 Windows 版 Ollama 可直接访问 GPU — 无需任何直通配置。',
          'WSL2 增加了一层 GPU 直通,主要在需要搭配仅支持 Linux 的工具时才有用。',
          '大多数用户使用原生 Windows 版，设置更简单，速度也相近。',
          '在同一块 NVIDIA GPU 上，社区报告显示原生 Windows、WSL2 和原生 Linux 的速度很接近；真正的差别在于安装配置和文件处理。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '原生 Windows 版 Ollama 无需直通层即可直接访问 GPU,设置也更简单',
          '只有在需要搭配仅支持 Linux 的工具使用 Ollama 时,WSL2 才真正值得投入',
          'WSL2 中的 GPU 直通相比原生 Windows 会带来一定开销,但对大多数受 GPU 限制的负载来说影响很小',
          '默认情况下,模型文件在每个环境中分别存储,因此在原生 Windows 与 WSL2 之间切换意味着需要在另一侧重新拉取模型',
          '在同一块 NVIDIA GPU 上，社区报告显示原生 Windows、WSL2 和原生 Linux 的生成速度很接近（并非 PromptQuorum 的实测数据）',
          '原生 Linux 是专用或长期运行服务器的自然选择，原生 Windows 则适合还要运行其他应用的桌面电脑',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '原生 Windows 版 Ollama 设置更简单,可直接访问 GPU;WSL2 主要在需要搭配仅支持 Linux 的工具运行时才有帮助。' },
          { type: 'plain-terms', text: '简单来说:大多数 Windows 用户只需运行原生 Ollama 安装程序即可 — WSL2 增加了一层复杂性,只有在有特定 Linux 工具需求时才值得。' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '最佳选择:大多数用户适合原生 Windows',
        content: [
          '<strong>原生 Windows 版 Ollama 是恰当的默认选择,因为它可以直接安装,无需任何直通配置即可访问 GPU,也不需要维护单独的 Linux 环境。</strong> 在以下情况下使用原生 Windows:你只需要 Ollama 本身、你想要尽可能简单的设置,或者你还不熟悉 WSL2 环境的管理。',
          '在以下情况下使用 WSL2:你的工作流程已经依赖某个仅支持 Linux 的工具或驱动栈,需要与 Ollama 在同一环境中运行;或者你正在搭建一个假定使用 Linux shell 的流水线。如果不确定,先从原生 Windows 开始 — 它设置起来更快,之后如果出现具体需求,你可以再添加 WSL2。',
        ],
      },
      requirements: {
        id: 'requirements',
        title: '每种方案的系统要求',
        items: [
          '原生 Windows：Windows 10 22H2 或更新版本，较新的 NVIDIA 驱动（最低版本见 Ollama 的 Windows 文档），无需管理员权限，安装至少需要 4 GB 磁盘空间（不含模型）。',
          'Windows 上的 AMD Radeon：支持 ROCm v7 的驱动，或作为备选的支持 Vulkan 的 Radeon 驱动。',
          'NVIDIA 的 WSL2：Windows 11，或 Windows 10 21H2 及更新版本，安装较新的 Windows 版 NVIDIA 驱动，WSL2 内不安装 Linux 显示驱动。',
          '原生 Linux：受支持的显卡需要 NVIDIA 驱动 550 或更新版本，AMD 需要 ROCm v7 驱动。',
        ],
        content: [
          '来源: [Ollama Windows](https://docs.ollama.com/windows), [Ollama GPU](https://docs.ollama.com/gpu), [NVIDIA CUDA on WSL](https://docs.nvidia.com/cuda/wsl-user-guide/index.html), [Microsoft WSL](https://learn.microsoft.com/zh-cn/windows/wsl/install)',
        ],
      },
      setupSteps: {
        id: 'setup-steps',
        title: '如何设置每种方案',
        items: [
          '原生 Windows:从 Ollama 项目网站下载 Windows 安装程序并运行 — 除了正常的显卡驱动安装外,无需额外的驱动直通配置,GPU 加速会自动被检测到。',
          '原生 Windows:在命令行中拉取模型并开始对话 — Ollama 与 GPU 之间没有虚拟机或容器层。',
          'WSL2：以管理员身份打开 PowerShell，运行 wsl --install 后重启，默认安装 Ubuntu。没有单独的 GPU 直通开关：WSL2 使用 Windows 的 GPU 驱动。',
          'WSL2：在 Ubuntu 中运行 curl -fsSL https://ollama.com/install.sh | sh，然后加载模型并用 ollama ps 检查。如果 PROCESSOR 显示 CPU，说明 GPU 访问没有生效。',
          '原生 Linux：先安装 GPU 驱动栈（NVIDIA 用 CUDA 驱动，AMD 用 ROCm），再运行 Ollama 文档中的官方安装脚本；如果这台机器需要持续提供模型服务，可将 Ollama 作为 systemd 服务运行。',
          '使用 NVIDIA GPU 的 WSL2：只需在 Windows 端安装常规的 NVIDIA 驱动——NVIDIA 的 WSL 指南明确说明不要在发行版内安装 Linux 显示驱动。',
        ],
        content: [
          '两种方式最终都会得到相同的 Ollama 命令行界面和相同的模型库 — 区别完全在于设置过程和 GPU 访问路径,而不是安装完成后的日常使用方式。',
        ],
      },
      whenToUseEach: {
        id: 'when-to-use-each',
        title: '各方案的适用场景',
        content: [
          '原生 Windows 版 Ollama 可直接安装,无需任何直通配置即可访问 GPU,因此是更简单、通常也更值得推荐的方式。WSL2 在 Linux 环境与 Windows 主机之间引入了一层 GPU 直通,主要在需要与 Ollama 在同一环境中运行特定的仅支持 Linux 的工具或驱动栈时才值得使用。',
          '如果你没有其他仅限 Linux 的依赖,请避免仅仅为了使用 Linux shell 而选择 WSL2 — 额外的直通层和独立环境的维护成本,对单独运行 Ollama 来说并不划算。如果你发现最初促使你搭建 WSL2 的那个仅支持 Linux 的工具已不再需要,就切换回原生 Windows。',
        ],
      },
      performance: {
        id: 'performance',
        title: '性能很接近，差别在安装配置和文件处理',
        content: [
          '<strong>在同一块 NVIDIA GPU 上，原生 Windows、WSL2 和原生 Linux 的 token 生成速度相近，因为三者都在同样的 GPU 硬件上运行同一个 Ollama 引擎。</strong>社区对比多数报告差距在几个百分点以内，也有个别报告称原生 Linux 明显更快。PromptQuorum 没有对这些配置做过基准测试，请将所有数字仅作参考，并在自己的机器上实测。',
          '要在自己的硬件上对比，请在每个环境中用 ollama run MODEL --verbose 运行同一个模型，并比较输出的 eval rate。务必确认两次运行中模型都完整加载到了 GPU 上，因为悄悄回退到 CPU 造成的速度下降，远大于这三种环境之间的任何差异。',
          '实际差别在别处。在 Windows 上，Ollama 需要较新的 NVIDIA 驱动（AMD 则需要支持 ROCm 的驱动或 Radeon 的 Vulkan 支持），并且无需管理员权限即可安装。在 Linux 上需要自行安装 CUDA 驱动或 ROCm，Ollama 可作为 systemd 服务运行。在 WSL2 中，存放在 Windows 磁盘上的模型文件加载速度明显慢于 Linux 文件系统中的文件，并且 WSL2 默认会限制内存占用，可在 .wslconfig 文件中修改。',
          '已公开的对比：[Windows Central](https://www.windowscentral.com/artificial-intelligence/ollama-on-wsl-works-just-as-well-as-natively-on-windows-11) 在一块高端 NVIDIA GPU 上测试了 14B 到 27B 的四个模型，发现 WSL 与原生 Windows 速度几乎相同。[NVIDIA 早先的 WSL2 CUDA 测试](https://developer.nvidia.com/blog/leveling-up-cuda-performance-on-wsl2-with-new-enhancements) 对比对象是原生 Linux 且未使用 Ollama：长 GPU 内核相差不到 1%，短内核的最差情况也达到原生速度的 90% 以上。',
        ],
      },
      sideBySide: {
        id: 'side-by-side',
        title: 'WSL2 与原生 Windows 并存时的常见问题',
        items: [
          '端口冲突：Ollama 默认监听本地端口 11434。请同一时间只运行一个安装，或用 OLLAMA_HOST 变量改掉其中一个。命令 wsl --shutdown 可停止 WSL2。',
          '模型目录：原生 Windows 使用 %USERPROFILE%\\.ollama\\models，Linux 安装脚本创建的服务使用 /usr/share/ollama/.ollama/models。可用 OLLAMA_MODELS 变量更改位置。',
          '加载慢：把模型放在 WSL2 的 Linux 文件系统中，不要放在 /mnt/c 下。',
          '内存：WSL2 虚拟机默认分得 Windows 内存的 50%。在 .wslconfig 文件的 [wsl2] 下设置 memory=，然后运行 wsl --shutdown。',
          'GPU 检查：加载模型后运行 ollama ps。模型能装进显存时，PROCESSOR 列应显示 100% GPU。',
        ],
        content: [
          '来源: [Ollama FAQ](https://docs.ollama.com/faq), [Microsoft .wslconfig](https://learn.microsoft.com/zh-cn/windows/wsl/wsl-config), [Microsoft WSL filesystems](https://learn.microsoft.com/zh-cn/windows/wsl/filesystems), [Ollama vs LM Studio](/prompt-bites/ollama-vs-lm-studio)',
        ],
      },
      whatIsWsl2: {
        id: 'what-is-wsl2',
        title: 'WSL2 是 Windows 内部的真实 Linux 环境',
        content: [
          '<strong>WSL2 是 Windows Subsystem for Linux 第 2 版的缩写：一种轻量级虚拟机，在 Windows 内运行真实的 Linux 内核和发行版。</strong>你通过 Ubuntu 等 Linux 终端使用它，Windows 照常运行，受支持的 GPU 则通过 Windows 驱动与 Linux 端共享。',
          '它不同于双系统 Linux 安装：WSL2 与 Windows 共用同一台机器，内存和磁盘也是共享的。仅为运行 Ollama 而言，这种共享是主要代价，因此本文默认推荐原生 Windows。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '在 WSL2 中运行 Ollama 会增加多少开销？',
            a: '在 NVIDIA GPU 上且模型能装进显存时通常很小：Windows Central 在高端 NVIDIA GPU 上测得 WSL 与原生 Windows 速度几乎相同。额外代价是 WSL2 虚拟机占用的内存，以及 /mnt/c 下文件加载较慢。PromptQuorum 没有实测过，请在自己的机器上比较 eval rate。',
          },
          {
            q: '我能否从原生 Windows 和 WSL2 两种安装中访问相同的模型文件?',
            a: '默认情况下,模型文件分别存储在各自环境自己的文件系统中,因此在原生 Windows 中拉取的模型不会自动在 WSL2 中可用 — 你需要在每个环境中分别拉取,或手动配置共享存储路径。',
          },
          {
            q: '每次重启 WSL2 都需要重新配置 GPU 直通吗?',
            a: '不需要。没有需要单独开启的 GPU 直通设置。只要 Windows 端的 GPU 驱动较新，WSL2 默认就让 Linux 可以使用 GPU，重启后依然如此。NVIDIA 显卡可用 nvidia-smi 检查。',
          },
          {
            q: '在 Windows 上使用 AMD 显卡是否需要 WSL2?',
            a: '不需要 — 原生 Windows 版 Ollama 通过自身的驱动集成直接支持 AMD GPU 加速,无需 WSL2。只有当你需要某个原生 Windows 上没有的特定仅支持 Linux 的驱动栈(例如特定的 ROCm 版本)时,WSL2 对 AMD 显卡才会变得相关。',
          },
          {
            q: 'Ollama 在 Linux 上比在 Windows 上更快吗？',
            a: '在同一块 NVIDIA GPU 上，社区报告显示两者很接近，GPU 受限的生成通常相差几个百分点以内，也有个别报告称差距更大。选择原生 Linux 主要是为了服务器、systemd 服务管理和 Linux 专用工具，而不是为了原始速度。PromptQuorum 没有做过自己的基准测试，请在自己的机器上测试。',
          },
          {
            q: 'WSL2 是什么意思？',
            a: 'WSL2 是 Windows Subsystem for Linux 第 2 版的缩写。它在 Windows 内的轻量级虚拟机中运行真实的 Linux 内核和发行版，让你无需双系统即可使用 Linux 工具。',
          },
          {
            q: '在 WSL2 中 Ollama 会使用我的 GPU 吗？',
            a: '会，前提是受支持的 NVIDIA GPU 并安装了较新的 Windows 版 NVIDIA 驱动。只需安装 Windows 驱动，不要在 WSL2 内安装 Linux 显示驱动。下载大模型前先运行 nvidia-smi 检查，因为配置失败时会悄悄回退到 CPU。',
          },
          {
            q: 'Ollama 是什么？',
            a: 'Ollama 是一款开源（MIT）工具，可把开放权重的语言模型下载到你自己的电脑上运行，提供命令行和端口 11434 上的本地 API，支持 Windows、macOS 和 Linux。',
          },
          {
            q: '如何在 WSL2 中安装 Ollama？',
            a: '在管理员 PowerShell 中运行 wsl --install 并重启。打开 Ubuntu，运行 curl -fsSL https://ollama.com/install.sh | sh。然后用 ollama run 启动模型，并用 ollama ps 确认它在 GPU 上运行。',
          },
          {
            q: '在 Windows 上使用 Ollama 需要 WSL2 吗？',
            a: '不需要。Ollama 提供支持 NVIDIA 和 AMD Radeon 显卡的原生 Windows 应用，无需管理员权限即可安装。只有当其他工具需要 Linux 环境时才添加 WSL2。',
          },
        ],
      },
    },
  },

  es: {
    designSkin: 'hub',
    theme: 'Hardware Extension',
    heroImage: '/images/wsl2-vs-native-windows-ollama-overview-hero-es.webp',
    title: 'Ollama en Windows, WSL2 o Linux: ¿cuál elegir?',
    seoTitle: 'Ollama: Windows vs WSL2 vs Linux | Prompt Bites',
    metaDescription:
      'Windows nativo es la configuración más sencilla de Ollama; WSL2 suele igualar su velocidad en GPU y Linux nativo encaja en servidores y herramientas Linux.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Usuarios de Windows que deciden si ejecutar Ollama de forma nativa o dentro de WSL2',
    siblingBites: ['ollama-vs-lm-studio', 'best-frontend-for-ollama', 'best-windows-laptop-local-llm-under-1500'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Ollama nativo en Windows es más sencillo de configurar y accede directamente a la GPU sin ninguna capa de passthrough, por lo que es la opción predeterminada adecuada para la mayoría de los usuarios.</strong> WSL2 vale la configuración adicional principalmente cuando necesitas una herramienta exclusiva de Linux junto a Ollama en el mismo entorno. Linux nativo encaja mejor en servidores dedicados que funcionan de forma continua.',
    toc: [
      { label: 'Mejor opción: Windows nativo para la mayoría', anchor: '#best-pick' },
      { label: 'Requisitos de cada configuración', anchor: '#requirements' },
      { label: 'Cómo configurar cada opción', anchor: '#setup-steps' },
      { label: 'Cuándo usar cada una', anchor: '#when-to-use-each' },
      { label: 'Rendimiento: Windows vs WSL2 vs Linux', anchor: '#performance' },
      { label: 'Problemas frecuentes al tener WSL2 y Windows nativo a la vez', anchor: '#side-by-side' },
      { label: 'Qué significa WSL2', anchor: '#what-is-wsl2' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      es: {
        question: '¿Debería ejecutar Ollama de forma nativa en Windows o dentro de WSL2?',
        answer:
          'Ejecuta Ollama de forma nativa en Windows a menos que necesites específicamente una herramienta exclusiva de Linux junto a él. Ollama nativo en Windows tiene acceso directo a la GPU sin capa de passthrough, mientras que WSL2 añade una capa de passthrough de GPU que generalmente no es necesario solo para Ollama.',
        bullets: [
          'Ollama nativo en Windows tiene acceso directo a la GPU — no necesita configuración de passthrough.',
          'WSL2 añade una capa de passthrough de GPU, útil principalmente para herramientas exclusivas de Linux junto a Ollama.',
          'La mayoría de los usuarios obtiene con la versión nativa de Windows una configuración más sencilla y una velocidad similar.',
          'Con la misma GPU NVIDIA, los informes de la comunidad sitúan a Windows nativo, WSL2 y Linux nativo muy cerca en velocidad; las diferencias reales están en la configuración y el manejo de archivos.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama nativo en Windows tiene acceso directo a la GPU sin capa de passthrough y es más fácil de configurar',
          'WSL2 vale la pena principalmente si necesitas una herramienta exclusiva de Linux junto a Ollama',
          'El passthrough de GPU en WSL2 introduce cierta sobrecarga frente a Windows nativo, aunque es pequeña para la mayoría de las cargas de trabajo limitadas por GPU',
          'Los archivos de modelo se almacenan por separado en cada entorno de forma predeterminada, por lo que cambiar entre Windows nativo y WSL2 implica volver a descargar los modelos en el otro lado',
          'Los informes de la comunidad con la misma GPU NVIDIA sitúan a Windows nativo, WSL2 y Linux nativo muy cerca en velocidad de generación; no son mediciones de PromptQuorum',
          'Linux nativo es la opción natural para un servidor dedicado o siempre encendido, mientras que Windows nativo encaja en un equipo de escritorio que también ejecuta otras aplicaciones',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama nativo en Windows es más sencillo de configurar y tiene acceso directo a la GPU; WSL2 ayuda sobre todo cuando necesitas ejecutar una herramienta exclusiva de Linux junto a él.' },
          { type: 'plain-terms', text: 'En términos sencillos: la mayoría de los usuarios de Windows deberían simplemente usar el instalador nativo de Ollama — WSL2 añade una capa de complejidad que solo compensa si tienes una necesidad específica de herramientas Linux.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Mejor opción: Windows nativo para la mayoría',
        content: [
          '<strong>Ollama nativo en Windows es la opción predeterminada adecuada porque se instala directamente, accede a la GPU sin ninguna configuración de passthrough y no requiere mantener un entorno Linux independiente.</strong> Usa Windows nativo si: solo necesitas Ollama en sí, quieres la configuración más simple posible, o todavía no te sientes cómodo administrando un entorno WSL2.',
          'Usa WSL2 si: tu flujo de trabajo ya depende de una herramienta o pila de controladores exclusiva de Linux que necesita ejecutarse junto a Ollama en el mismo entorno, o estás construyendo un pipeline que asume una shell de Linux. Si tienes dudas, empieza con Windows nativo — es más rápido de configurar, y puedes añadir WSL2 más adelante si surge una necesidad específica.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos de cada configuración',
        items: [
          'Windows nativo: Windows 10 22H2 o posterior, un controlador NVIDIA actualizado (versión mínima en la documentación de Ollama para Windows), sin permisos de administrador y al menos 4 GB de disco para la instalación, sin contar modelos.',
          'AMD Radeon en Windows: un controlador compatible con ROCm v7 o, como alternativa, un controlador Radeon con Vulkan.',
          'WSL2 con NVIDIA: Windows 11, o Windows 10 21H2 o posterior, con un controlador NVIDIA de Windows actual y sin controlador gráfico de Linux dentro de WSL2.',
          'Linux nativo: controlador NVIDIA 550 o posterior para las tarjetas compatibles, o el controlador AMD ROCm v7.',
        ],
        content: [
          'Fuentes: [Ollama Windows](https://docs.ollama.com/windows), [Ollama GPU](https://docs.ollama.com/gpu), [NVIDIA CUDA on WSL](https://docs.nvidia.com/cuda/wsl-user-guide/index.html), [Microsoft WSL](https://learn.microsoft.com/es-es/windows/wsl/install)',
        ],
      },
      setupSteps: {
        id: 'setup-steps',
        title: 'Cómo configurar cada opción',
        items: [
          'Windows nativo: descarga el instalador de Windows desde el sitio del proyecto Ollama y ejecútalo — la aceleración de GPU se detecta automáticamente sin necesidad de configuración adicional de passthrough de controladores, más allá de una instalación normal del controlador gráfico.',
          'Windows nativo: descarga un modelo desde la línea de comandos y empieza a chatear — no hay ninguna máquina virtual ni capa de contenedor entre Ollama y la GPU.',
          'WSL2: abre PowerShell como administrador, ejecuta wsl --install y reinicia; por defecto se instala Ubuntu. No hay un interruptor aparte para el passthrough de GPU: WSL2 usa el controlador de GPU de Windows.',
          'WSL2: dentro de Ubuntu ejecuta curl -fsSL https://ollama.com/install.sh | sh, carga un modelo y compruébalo con ollama ps. Si PROCESSOR muestra CPU, el acceso a la GPU no funciona.',
          'Linux nativo: ejecute el script de instalación oficial de la documentación de Ollama tras instalar su pila de controladores de GPU (controladores CUDA para NVIDIA, ROCm para AMD) y ejecute Ollama como servicio systemd si la máquina debe servir modelos de forma continua.',
          'WSL2 con GPU NVIDIA: instale solo el controlador NVIDIA normal en el lado de Windows; la guía de WSL de NVIDIA indica no instalar un controlador gráfico de Linux dentro de la distribución.',
        ],
        content: [
          'Ambos caminos terminan con la misma interfaz de línea de comandos de Ollama y la misma biblioteca de modelos — la diferencia está completamente en la configuración y en la ruta de acceso a la GPU, no en el uso diario una vez instalado.',
        ],
      },
      whenToUseEach: {
        id: 'when-to-use-each',
        title: 'Cuándo usar cada una',
        content: [
          'Ollama nativo en Windows se instala directamente y accede a la GPU sin ninguna configuración de passthrough, lo que lo convierte en la vía más simple y generalmente recomendada. WSL2 introduce una capa de passthrough de GPU entre el entorno Linux y el host Windows, y resulta útil principalmente cuando una herramienta o pila de controladores exclusiva de Linux necesita ejecutarse en el mismo entorno que Ollama.',
          'Evita WSL2 solo por el hecho de usar una shell de Linux si no tienes ninguna otra dependencia exclusiva de Linux — la capa de passthrough adicional y el mantenimiento de un entorno separado no compensan solo por Ollama. Cambia de WSL2 a Windows nativo si descubres que ya no necesitas la herramienta exclusiva de Linux que justificó originalmente la configuración.',
        ],
      },
      performance: {
        id: 'performance',
        title: 'El rendimiento es similar; cambian la configuración y el manejo de archivos',
        content: [
          '<strong>Con la misma GPU NVIDIA, Windows nativo, WSL2 y Linux nativo generan tokens a velocidades similares, porque los tres ejecutan el mismo motor de Ollama sobre el mismo hardware de GPU.</strong> Las comparaciones de la comunidad señalan sobre todo diferencias de unos pocos puntos porcentuales, con informes aislados de brechas mayores a favor de Linux nativo. PromptQuorum no ha medido estas configuraciones, así que tome todas las cifras como orientativas y mida su propio equipo.',
          'Para comparar en su hardware, ejecute el mismo modelo con ollama run MODEL --verbose en cada entorno y compare la tasa de evaluación indicada. Confirme que el modelo se carga por completo en la GPU en ambas pruebas, ya que un retroceso silencioso a la CPU ralentiza mucho más que cualquier diferencia entre los tres entornos.',
          'Las diferencias prácticas están en otro lado. En Windows, Ollama necesita un controlador NVIDIA actual (o, en AMD, un controlador compatible con ROCm o compatibilidad Vulkan de Radeon) y se instala sin permisos de administrador. En Linux instala usted mismo los controladores CUDA o ROCm, y Ollama puede ejecutarse como servicio systemd. En WSL2, los archivos de modelos guardados en la unidad de Windows cargan notablemente más despacio que los del sistema de archivos de Linux, y WSL2 limita por defecto su uso de memoria, algo que puede cambiarse en el archivo .wslconfig.',
          'Comparaciones publicadas: [Windows Central](https://www.windowscentral.com/artificial-intelligence/ollama-on-wsl-works-just-as-well-as-natively-on-windows-11) probó cuatro modelos de 14B a 27B en una GPU NVIDIA de gama alta y halló una velocidad casi idéntica en WSL y en Windows nativo. [Las pruebas anteriores de CUDA en WSL2 de NVIDIA](https://developer.nvidia.com/blog/leveling-up-cuda-performance-on-wsl2-with-new-enhancements), frente a Linux nativo y sin Ollama, van desde menos del 1% de diferencia en kernels de GPU largos hasta al menos el 90% de la velocidad nativa en un caso desfavorable con kernels cortos.',
        ],
      },
      sideBySide: {
        id: 'side-by-side',
        title: 'Problemas frecuentes al tener WSL2 y Windows nativo a la vez',
        items: [
          'Conflicto de puerto: Ollama escucha en el puerto local 11434 de forma predeterminada. Ejecuta una sola instalación a la vez o cambia una con la variable OLLAMA_HOST. El comando wsl --shutdown detiene WSL2.',
          'Carpetas de modelos: Windows nativo usa %USERPROFILE%\\.ollama\\models; el servicio del script de instalación de Linux usa /usr/share/ollama/.ollama/models. La variable OLLAMA_MODELS cambia la ubicación.',
          'Carga lenta: guarda los modelos en el sistema de archivos Linux de WSL2, no en /mnt/c.',
          'Memoria: la máquina virtual de WSL2 recibe por defecto el 50% de la RAM de Windows. Define memory= bajo [wsl2] en el archivo .wslconfig y ejecuta wsl --shutdown.',
          'Comprobación de GPU: carga un modelo y ejecuta ollama ps. La columna PROCESSOR debe mostrar 100% GPU si el modelo cabe en la VRAM.',
        ],
        content: [
          'Fuentes: [Ollama FAQ](https://docs.ollama.com/faq), [Microsoft .wslconfig](https://learn.microsoft.com/es-es/windows/wsl/wsl-config), [Microsoft WSL filesystems](https://learn.microsoft.com/es-es/windows/wsl/filesystems), [Ollama vs LM Studio](/prompt-bites/ollama-vs-lm-studio)',
        ],
      },
      whatIsWsl2: {
        id: 'what-is-wsl2',
        title: 'WSL2 es un entorno Linux real dentro de Windows',
        content: [
          '<strong>WSL2 significa Windows Subsystem for Linux, versión 2: una máquina virtual ligera que ejecuta un kernel de Linux real y una distribución dentro de Windows.</strong> Se usa mediante un terminal de Linux como Ubuntu mientras Windows sigue funcionando con normalidad, y una GPU compatible se comparte con el lado Linux a través del controlador de Windows.',
          'No equivale a una instalación de Linux en arranque dual: WSL2 comparte el equipo con Windows, y con ello la memoria y el disco. Solo para Ollama, ese reparto es el principal coste, por eso aquí la recomendación por defecto es Windows nativo.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuánta sobrecarga añade ejecutar Ollama en WSL2?',
            a: 'Normalmente poca en una GPU NVIDIA cuando el modelo cabe en la VRAM: Windows Central midió una velocidad casi idéntica en WSL y en Windows nativo con una GPU NVIDIA de gama alta. Los costes extra son la memoria que usa la máquina virtual de WSL2 y la carga más lenta de archivos guardados en /mnt/c. PromptQuorum no lo ha medido, así que compara la eval rate en tu equipo.',
          },
          {
            q: '¿Puedo acceder a los mismos archivos de modelo desde las instalaciones de Windows nativo y WSL2?',
            a: 'Los archivos de modelo se almacenan por separado de forma predeterminada en el sistema de archivos propio de cada entorno, por lo que descargar un modelo en Windows nativo no lo hace disponible automáticamente dentro de WSL2 — tendrías que descargarlo por separado en cada uno, o configurar manualmente una ruta de almacenamiento compartida.',
          },
          {
            q: '¿Necesito reconfigurar el passthrough de GPU cada vez que reinicio WSL2?',
            a: 'No. No hay un ajuste aparte de passthrough de GPU que activar. Con un controlador de GPU de Windows actual, WSL2 pone la GPU a disposición de Linux por defecto, también tras reiniciar. En tarjetas NVIDIA, compruébalo con nvidia-smi.',
          },
          {
            q: '¿Se requiere WSL2 para las GPU AMD en Windows?',
            a: 'No — Ollama nativo en Windows admite la aceleración de GPU AMD directamente a través de su propia integración de controladores, sin necesitar WSL2. WSL2 se vuelve relevante para las GPU AMD principalmente si necesitas una pila de controladores exclusiva de Linux específica (como una compilación particular de ROCm) que no está disponible en Windows nativo.',
          },
          {
            q: '¿Es Ollama más rápido en Linux que en Windows?',
            a: 'Con la misma GPU NVIDIA, los informes de la comunidad muestran ambos muy cerca, normalmente a pocos puntos porcentuales en generación limitada por la GPU, con informes aislados de brechas mayores. Linux nativo es preferible sobre todo para servidores, gestión de servicios systemd y herramientas exclusivas de Linux, más que por velocidad bruta. PromptQuorum no ha realizado su propio benchmark: pruebe su propio equipo.',
          },
          {
            q: '¿Qué significa WSL2?',
            a: 'WSL2 significa Windows Subsystem for Linux, versión 2. Ejecuta un kernel de Linux real y una distribución en una máquina virtual ligera dentro de Windows, de modo que puede usar herramientas de Linux sin arranque dual.',
          },
          {
            q: '¿Usa Ollama mi GPU dentro de WSL2?',
            a: 'Sí, en GPU NVIDIA compatibles con un controlador NVIDIA de Windows actual. Instale solo el controlador de Windows y no instale un controlador gráfico de Linux dentro de WSL2. Ejecute nvidia-smi antes de descargar modelos grandes, porque una configuración fallida recurre en silencio a la CPU.',
          },
          {
            q: '¿Qué es Ollama?',
            a: 'Ollama es una herramienta de código abierto (MIT) que descarga y ejecuta modelos de lenguaje de pesos abiertos en tu propio equipo, con línea de comandos y una API local en el puerto 11434. Está disponible para Windows, macOS y Linux.',
          },
          {
            q: '¿Cómo instalo Ollama en WSL2?',
            a: 'Ejecuta wsl --install en un PowerShell de administrador y reinicia. Abre Ubuntu y ejecuta curl -fsSL https://ollama.com/install.sh | sh. Después inicia un modelo con ollama run y comprueba con ollama ps que usa la GPU.',
          },
          {
            q: '¿Necesito WSL2 para usar Ollama en Windows?',
            a: 'No. Ollama tiene una aplicación nativa para Windows, compatible con GPU NVIDIA y AMD Radeon, que se instala sin permisos de administrador. Añade WSL2 solo si otra herramienta necesita un entorno Linux.',
          },
        ],
      },
    },
  },

  pt: {
    designSkin: 'hub',
    theme: 'Hardware Extension',
    heroImage: '/images/wsl2-vs-native-windows-ollama-overview-hero-pt.webp',
    title: 'Ollama no Windows, WSL2 ou Linux: qual escolher?',
    seoTitle: 'Ollama: Windows vs WSL2 vs Linux | Prompt Bites',
    metaDescription:
      'O Windows nativo é a configuração mais simples do Ollama; o WSL2 costuma igualar a velocidade na GPU e o Linux nativo serve a servidores e ferramentas Linux.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Usuários do Windows que estão decidindo se executam o Ollama nativamente ou dentro do WSL2',
    siblingBites: ['ollama-vs-lm-studio', 'best-frontend-for-ollama', 'best-windows-laptop-local-llm-under-1500'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>O Ollama nativo no Windows é mais simples de configurar e acessa a GPU diretamente, sem nenhuma camada de passthrough, o que o torna a opção padrão certa para a maioria dos usuários.</strong> O WSL2 vale a configuração extra principalmente quando você precisa de uma ferramenta exclusiva do Linux junto com o Ollama no mesmo ambiente. O Linux nativo é mais indicado para servidores dedicados que ficam ligados o tempo todo.',
    toc: [
      { label: 'Melhor escolha: Windows nativo para a maioria dos usuários', anchor: '#best-pick' },
      { label: 'O que cada configuração exige', anchor: '#requirements' },
      { label: 'Como configurar cada opção', anchor: '#setup-steps' },
      { label: 'Quando usar cada uma', anchor: '#when-to-use-each' },
      { label: 'Desempenho: Windows vs WSL2 vs Linux', anchor: '#performance' },
      { label: 'Problemas comuns com WSL2 e Windows nativo lado a lado', anchor: '#side-by-side' },
      { label: 'O que significa WSL2', anchor: '#what-is-wsl2' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      pt: {
        question: 'Devo executar o Ollama nativamente no Windows ou dentro do WSL2?',
        answer:
          'Execute o Ollama nativamente no Windows, a menos que você precise especificamente de uma ferramenta exclusiva do Linux junto com ele. O Ollama nativo no Windows tem acesso direto à GPU sem camada de passthrough, enquanto o WSL2 adiciona uma camada de passthrough de GPU que geralmente não é necessária apenas para o Ollama.',
        bullets: [
          'O Ollama nativo no Windows tem acesso direto à GPU — nenhuma configuração de passthrough é necessária.',
          'O WSL2 adiciona uma camada de passthrough de GPU, útil principalmente para ferramentas exclusivas do Linux junto com o Ollama.',
          'A maioria dos usuários tem com a versão nativa do Windows uma configuração mais simples e velocidade parecida.',
          'Na mesma GPU NVIDIA, relatos da comunidade colocam Windows nativo, WSL2 e Linux nativo muito próximos em velocidade; as diferenças reais estão na configuração e no manuseio de arquivos.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'O Ollama nativo no Windows tem acesso direto à GPU sem camada de passthrough e é mais simples de configurar',
          'O WSL2 vale a pena principalmente se você precisar de uma ferramenta exclusiva do Linux junto com o Ollama',
          'O passthrough de GPU no WSL2 introduz alguma sobrecarga em relação ao Windows nativo, embora seja pequena para a maioria das cargas de trabalho limitadas por GPU',
          'Os arquivos de modelo são armazenados separadamente em cada ambiente por padrão, então alternar entre Windows nativo e WSL2 significa baixar os modelos novamente do outro lado',
          'Relatos da comunidade com a mesma GPU NVIDIA colocam Windows nativo, WSL2 e Linux nativo muito próximos em velocidade de geração; não são medições da PromptQuorum',
          'O Linux nativo é a escolha natural para um servidor dedicado ou sempre ligado, enquanto o Windows nativo serve a um desktop que também executa outros aplicativos',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'O Ollama nativo no Windows é mais simples de configurar e tem acesso direto à GPU; o WSL2 ajuda principalmente quando uma ferramenta exclusiva do Linux precisa rodar junto com ele.' },
          { type: 'plain-terms', text: 'Em termos simples: a maioria dos usuários do Windows deve simplesmente usar o instalador nativo do Ollama — o WSL2 adiciona uma camada de complexidade que só compensa em necessidades específicas de ferramentas Linux.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Melhor escolha: Windows nativo para a maioria dos usuários',
        content: [
          '<strong>O Ollama nativo no Windows é a opção padrão certa porque se instala diretamente, acessa a GPU sem nenhuma configuração de passthrough e não exige a manutenção de um ambiente Linux separado.</strong> Use o Windows nativo se: você só precisa do Ollama em si, quer a configuração mais simples possível, ou ainda não se sente confortável gerenciando um ambiente WSL2.',
          'Use o WSL2 se: seu fluxo de trabalho já depende de uma ferramenta ou pilha de drivers exclusiva do Linux que precisa rodar junto com o Ollama no mesmo ambiente, ou você está construindo um pipeline que pressupõe um shell Linux. Na dúvida, comece com o Windows nativo — é mais rápido de configurar, e você pode adicionar o WSL2 depois, se surgir uma necessidade específica.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'O que cada configuração exige',
        items: [
          'Windows nativo: Windows 10 22H2 ou mais recente, um driver NVIDIA atualizado (versão mínima na documentação do Ollama para Windows), sem direitos de administrador e pelo menos 4 GB de disco para a instalação, sem contar os modelos.',
          'AMD Radeon no Windows: um driver compatível com ROCm v7 ou, como alternativa, um driver Radeon com Vulkan.',
          'WSL2 com NVIDIA: Windows 11, ou Windows 10 21H2 ou mais recente, com driver NVIDIA do Windows atual e sem driver gráfico Linux dentro do WSL2.',
          'Linux nativo: driver NVIDIA 550 ou mais recente nas placas compatíveis, ou o driver AMD ROCm v7.',
        ],
        content: [
          'Fontes: [Ollama Windows](https://docs.ollama.com/windows), [Ollama GPU](https://docs.ollama.com/gpu), [NVIDIA CUDA on WSL](https://docs.nvidia.com/cuda/wsl-user-guide/index.html), [Microsoft WSL](https://learn.microsoft.com/pt-br/windows/wsl/install)',
        ],
      },
      setupSteps: {
        id: 'setup-steps',
        title: 'Como configurar cada opção',
        items: [
          'Windows nativo: baixe o instalador do Windows no site do projeto Ollama e execute-o — a aceleração de GPU é detectada automaticamente, sem necessidade de configuração adicional de passthrough de driver além de uma instalação normal do driver gráfico.',
          'Windows nativo: baixe um modelo pela linha de comando e comece a conversar — não há máquina virtual ou camada de contêiner entre o Ollama e a GPU.',
          'WSL2: abra o PowerShell como administrador, execute wsl --install e reinicie; por padrão é instalado o Ubuntu. Não existe uma chave separada para o passthrough de GPU: o WSL2 usa o driver de GPU do Windows.',
          'WSL2: dentro do Ubuntu, execute curl -fsSL https://ollama.com/install.sh | sh, carregue um modelo e confira com ollama ps. Se PROCESSOR mostrar CPU, o acesso à GPU não está funcionando.',
          'Linux nativo: execute o script de instalação oficial da documentação do Ollama depois de instalar a pilha de drivers da GPU (drivers CUDA para NVIDIA, ROCm para AMD) e rode o Ollama como serviço systemd se a máquina precisar servir modelos continuamente.',
          'WSL2 com GPU NVIDIA: instale apenas o driver NVIDIA comum no lado do Windows — o guia de WSL da NVIDIA diz para não instalar um driver gráfico Linux dentro da distribuição.',
        ],
        content: [
          'Ambos os caminhos terminam com a mesma interface de linha de comando do Ollama e a mesma biblioteca de modelos — a diferença está inteiramente na configuração e no caminho de acesso à GPU, não no uso diário depois de instalado.',
        ],
      },
      whenToUseEach: {
        id: 'when-to-use-each',
        title: 'Quando usar cada uma',
        content: [
          'O Ollama nativo no Windows se instala diretamente e acessa a GPU sem nenhuma configuração de passthrough, o que o torna o caminho mais simples e geralmente recomendado. O WSL2 introduz uma camada de passthrough de GPU entre o ambiente Linux e o host Windows, e vale a pena principalmente quando uma ferramenta ou pilha de drivers exclusiva do Linux precisa rodar no mesmo ambiente que o Ollama.',
          'Evite o WSL2 apenas para usar um shell Linux se você não tiver nenhuma outra dependência exclusiva do Linux — a camada extra de passthrough e a manutenção de um ambiente separado não compensam só para o Ollama. Volte do WSL2 para o Windows nativo se perceber que não precisa mais da ferramenta exclusiva do Linux que originalmente justificou essa configuração.',
        ],
      },
      performance: {
        id: 'performance',
        title: 'O desempenho é próximo; configuração e arquivos é que diferem',
        content: [
          '<strong>Na mesma GPU NVIDIA, Windows nativo, WSL2 e Linux nativo geram tokens em velocidades semelhantes, porque os três executam o mesmo mecanismo do Ollama no mesmo hardware de GPU.</strong> Comparações da comunidade relatam, em geral, diferenças de poucos pontos percentuais, com relatos isolados de diferenças maiores a favor do Linux nativo. A PromptQuorum não mediu essas configurações, então trate todos os números como indicativos e meça a sua própria máquina.',
          'Para comparar no seu hardware, execute o mesmo modelo com ollama run MODEL --verbose em cada ambiente e compare a taxa de avaliação informada. Confirme que o modelo foi totalmente carregado na GPU nas duas execuções, pois um recuo silencioso para a CPU deixa tudo muito mais lento do que qualquer diferença entre os três ambientes.',
          'As diferenças práticas estão em outro lugar. No Windows, o Ollama precisa de um driver NVIDIA atual (ou, no caso da AMD, um driver compatível com ROCm ou suporte a Vulkan da Radeon) e é instalado sem direitos de administrador. No Linux, você mesmo instala os drivers CUDA ou o ROCm, e o Ollama pode rodar como serviço systemd. No WSL2, arquivos de modelo guardados na unidade do Windows carregam bem mais devagar do que os do sistema de arquivos Linux, e o WSL2 limita por padrão o uso de memória, o que pode ser alterado no arquivo .wslconfig.',
          'Comparações publicadas: o [Windows Central](https://www.windowscentral.com/artificial-intelligence/ollama-on-wsl-works-just-as-well-as-natively-on-windows-11) testou quatro modelos de 14B a 27B em uma GPU NVIDIA topo de linha e viu velocidade quase idêntica no WSL e no Windows nativo. [Testes anteriores da NVIDIA com CUDA no WSL2](https://developer.nvidia.com/blog/leveling-up-cuda-performance-on-wsl2-with-new-enhancements), contra Linux nativo e sem Ollama, foram de menos de 1% de diferença em kernels longos de GPU a pelo menos 90% da velocidade nativa em um caso desfavorável com kernels curtos.',
        ],
      },
      sideBySide: {
        id: 'side-by-side',
        title: 'Problemas comuns com WSL2 e Windows nativo lado a lado',
        items: [
          'Conflito de porta: o Ollama escuta na porta local 11434 por padrão. Rode uma instalação por vez ou mude uma delas com a variável OLLAMA_HOST. O comando wsl --shutdown encerra o WSL2.',
          'Pastas de modelos: o Windows nativo usa %USERPROFILE%\\.ollama\\models; o serviço criado pelo script de instalação do Linux usa /usr/share/ollama/.ollama/models. A variável OLLAMA_MODELS muda o local.',
          'Carregamento lento: mantenha os modelos no sistema de arquivos Linux do WSL2, não em /mnt/c.',
          'Memória: a máquina virtual do WSL2 recebe por padrão 50% da RAM do Windows. Defina memory= em [wsl2] no arquivo .wslconfig e execute wsl --shutdown.',
          'Verificação da GPU: carregue um modelo e execute ollama ps. A coluna PROCESSOR deve mostrar 100% GPU quando o modelo cabe na VRAM.',
        ],
        content: [
          'Fontes: [Ollama FAQ](https://docs.ollama.com/faq), [Microsoft .wslconfig](https://learn.microsoft.com/pt-br/windows/wsl/wsl-config), [Microsoft WSL filesystems](https://learn.microsoft.com/pt-br/windows/wsl/filesystems), [Ollama vs LM Studio](/prompt-bites/ollama-vs-lm-studio)',
        ],
      },
      whatIsWsl2: {
        id: 'what-is-wsl2',
        title: 'O WSL2 é um ambiente Linux de verdade dentro do Windows',
        content: [
          '<strong>WSL2 significa Windows Subsystem for Linux, versão 2: uma máquina virtual leve que executa um kernel Linux real e uma distribuição dentro do Windows.</strong> Você o usa por um terminal Linux como o Ubuntu enquanto o Windows continua funcionando normalmente, e uma GPU compatível é compartilhada com o lado Linux pelo driver do Windows.',
          'Não é o mesmo que uma instalação Linux em dual boot: o WSL2 divide a máquina com o Windows, inclusive memória e disco. Só para o Ollama, essa divisão é o principal custo, e por isso o Windows nativo é a recomendação padrão aqui.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quanta sobrecarga o WSL2 adiciona ao rodar o Ollama?',
            a: 'Em geral pouca em uma GPU NVIDIA quando o modelo cabe na VRAM: o Windows Central mediu velocidade quase idêntica no WSL e no Windows nativo com uma GPU NVIDIA topo de linha. Os custos extras são a memória usada pela máquina virtual do WSL2 e o carregamento mais lento de arquivos em /mnt/c. A PromptQuorum não mediu isso, então compare a eval rate na sua máquina.',
          },
          {
            q: 'Posso acessar os mesmos arquivos de modelo tanto na instalação nativa do Windows quanto na do WSL2?',
            a: 'Por padrão, os arquivos de modelo são armazenados separadamente no sistema de arquivos próprio de cada ambiente, então baixar um modelo no Windows nativo não o torna automaticamente disponível dentro do WSL2 — você precisaria baixá-lo separadamente em cada um, ou configurar manualmente um caminho de armazenamento compartilhado.',
          },
          {
            q: 'Preciso reconfigurar o passthrough de GPU toda vez que reinicio o WSL2?',
            a: 'Não. Não há um ajuste separado de passthrough de GPU para ativar. Com um driver de GPU do Windows atual, o WSL2 disponibiliza a GPU para o Linux por padrão, inclusive após reiniciar. Em placas NVIDIA, confira com nvidia-smi.',
          },
          {
            q: 'O WSL2 é necessário para GPUs AMD no Windows?',
            a: 'Não — o Ollama nativo no Windows suporta a aceleração de GPU AMD diretamente por meio de sua própria integração de driver, sem exigir o WSL2. O WSL2 se torna relevante para GPUs AMD principalmente se você precisar de uma pilha de driver exclusiva do Linux específica (como uma versão específica do ROCm) que não esteja disponível no Windows nativo.',
          },
          {
            q: 'O Ollama é mais rápido no Linux do que no Windows?',
            a: 'Na mesma GPU NVIDIA, relatos da comunidade mostram os dois muito próximos, geralmente a poucos pontos percentuais na geração limitada pela GPU, com relatos isolados de diferenças maiores. O Linux nativo é preferível principalmente para servidores, gerenciamento de serviços systemd e ferramentas exclusivas de Linux, não pela velocidade bruta. A PromptQuorum não fez um benchmark próprio: teste a sua própria máquina.',
          },
          {
            q: 'O que significa WSL2?',
            a: 'WSL2 significa Windows Subsystem for Linux, versão 2. Ele executa um kernel Linux real e uma distribuição em uma máquina virtual leve dentro do Windows, permitindo usar ferramentas Linux sem dual boot.',
          },
          {
            q: 'O Ollama usa minha GPU dentro do WSL2?',
            a: 'Sim, em GPUs NVIDIA compatíveis com um driver NVIDIA do Windows atual. Instale apenas o driver do Windows e nenhum driver gráfico Linux dentro do WSL2. Execute nvidia-smi antes de baixar modelos grandes, porque uma configuração com falha recua silenciosamente para a CPU.',
          },
          {
            q: 'O que é o Ollama?',
            a: 'O Ollama é uma ferramenta de código aberto (MIT) que baixa e executa modelos de linguagem de pesos abertos no seu próprio computador, com linha de comando e uma API local na porta 11434. Está disponível para Windows, macOS e Linux.',
          },
          {
            q: 'Como instalar o Ollama no WSL2?',
            a: 'Execute wsl --install em um PowerShell de administrador e reinicie. Abra o Ubuntu e execute curl -fsSL https://ollama.com/install.sh | sh. Depois inicie um modelo com ollama run e confirme com ollama ps que ele usa a GPU.',
          },
          {
            q: 'Preciso do WSL2 para usar o Ollama no Windows?',
            a: 'Não. O Ollama tem um aplicativo nativo para Windows, com suporte a GPUs NVIDIA e AMD Radeon, que se instala sem direitos de administrador. Adicione o WSL2 só se outra ferramenta precisar de um ambiente Linux.',
          },
        ],
      },
    },
  },

  ar: {
    designSkin: 'hub',
    theme: 'Hardware Extension',
    heroImage: '/images/wsl2-vs-native-windows-ollama-overview-hero-ar.webp',
    title: 'Ollama على Windows أم WSL2 أم Linux: أيّها تختار؟',
    seoTitle: 'Ollama: ‏Windows مقابل WSL2 مقابل Linux | Prompt Bites',
    metaDescription:
      'Windows الأصلي هو أبسط إعداد لـ Ollama، وأداء GPU في WSL2 قريب منه عادةً، أما Linux الأصلي فيناسب الخوادم وأدوات Linux فقط.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'مستخدمو Windows الذين يقررون ما إذا كانوا سيشغّلون Ollama بشكل أصلي أم داخل WSL2',
    siblingBites: ['ollama-vs-lm-studio', 'best-frontend-for-ollama', 'best-windows-laptop-local-llm-under-1500'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>يُعد Ollama الأصلي على Windows أسهل في الإعداد ويصل مباشرةً إلى معالج الرسومات بدون أي طبقة تمرير (passthrough)، ما يجعله الخيار الافتراضي المناسب لمعظم المستخدمين.</strong> يستحق WSL2 عناء الإعداد الإضافي بشكل أساسي عندما تحتاج إلى أداة تعمل فقط على Linux إلى جانب Ollama في البيئة نفسها. أما Linux الأصلي فهو الأنسب للخوادم المخصصة التي تعمل باستمرار.',
    toc: [
      { label: 'الخيار الأفضل: Windows الأصلي لمعظم المستخدمين', anchor: '#best-pick' },
      { label: 'متطلبات كل إعداد', anchor: '#requirements' },
      { label: 'كيفية إعداد كل خيار', anchor: '#setup-steps' },
      { label: 'متى تستخدم كل خيار', anchor: '#when-to-use-each' },
      { label: 'الأداء: Windows مقابل WSL2 مقابل Linux', anchor: '#performance' },
      { label: 'مشكلات شائعة عند وجود WSL2 وWindows الأصلي معًا', anchor: '#side-by-side' },
      { label: 'معنى WSL2', anchor: '#what-is-wsl2' },
      { label: 'أسئلة شائعة', anchor: '#faq' },
    ],
    quickAnswerTop: {
      ar: {
        question: 'هل يجب أن أشغّل Ollama بشكل أصلي على Windows أم داخل WSL2؟',
        answer:
          'شغّل Ollama بشكل أصلي على Windows ما لم تكن بحاجة تحديداً إلى أداة تعمل فقط على Linux إلى جانبه. يتمتع Ollama الأصلي على Windows بوصول مباشر إلى معالج الرسومات بدون طبقة تمرير، بينما يضيف WSL2 طبقة تمرير لمعالج الرسومات وهي غير ضرورية عموماً لتشغيل Ollama وحده.',
        bullets: [
          'يتمتع Ollama الأصلي على Windows بوصول مباشر إلى معالج الرسومات — لا حاجة لأي إعداد تمرير.',
          'يضيف WSL2 طبقة تمرير لمعالج الرسومات، وهي مفيدة بشكل أساسي لأدوات تعمل فقط على Linux إلى جانب Ollama.',
          'يحصل معظم المستخدمين من نسخة Windows الأصلية على إعداد أبسط وسرعة متقاربة.',
          'على بطاقة NVIDIA نفسها، تضع تقارير المجتمع Windows الأصلي وWSL2 وLinux الأصلي متقاربة في السرعة؛ والفروق الحقيقية في الإعداد والتعامل مع الملفات.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'يتمتع Ollama الأصلي على Windows بوصول مباشر إلى معالج الرسومات بدون طبقة تمرير، وهو أبسط في الإعداد',
          'يستحق WSL2 العناء بشكل أساسي إذا احتجت إلى أداة تعمل فقط على Linux إلى جانب Ollama',
          'يُدخل تمرير معالج الرسومات في WSL2 بعض العبء الإضافي مقارنةً بـ Windows الأصلي، رغم أنه صغير لمعظم أحمال العمل المعتمدة على معالج الرسومات',
          'تُخزَّن ملفات النماذج بشكل منفصل في كل بيئة افتراضياً، لذا فإن التبديل بين Windows الأصلي وWSL2 يعني سحب النماذج مجدداً في الجانب الآخر',
          'تضع تقارير المجتمع على بطاقة NVIDIA نفسها Windows الأصلي وWSL2 وLinux الأصلي متقاربة في سرعة التوليد؛ وهذه ليست قياسات من PromptQuorum',
          'Linux الأصلي هو الخيار الطبيعي لخادم مخصص أو يعمل باستمرار، بينما يناسب Windows الأصلي حاسوب مكتبي يشغّل تطبيقات أخرى أيضًا',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama الأصلي على Windows أسهل في الإعداد ويصل مباشرةً إلى معالج الرسومات؛ ويفيد WSL2 بشكل أساسي عندما تحتاج إلى تشغيل أداة تعمل فقط على Linux إلى جانبه.' },
          { type: 'plain-terms', text: 'ببساطة: يجب على معظم مستخدمي Windows الاكتفاء بتشغيل برنامج تثبيت Ollama الأصلي — يضيف WSL2 طبقة إضافية من التعقيد لا تستحق العناء إلا عند وجود حاجة محددة لأداة Linux.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'الخيار الأفضل: Windows الأصلي لمعظم المستخدمين',
        content: [
          '<strong>يُعد Ollama الأصلي على Windows الخيار الافتراضي المناسب لأنه يُثبَّت مباشرةً، ويصل إلى معالج الرسومات بدون أي إعداد تمرير، ولا يتطلب صيانة بيئة Linux منفصلة.</strong> استخدم Windows الأصلي إذا: كنت بحاجة إلى Ollama فقط، أو ترغب في أبسط إعداد ممكن، أو لم تعتد بعد على إدارة بيئة WSL2.',
          'استخدم WSL2 إذا: كان سير عملك يعتمد بالفعل على أداة أو حزمة برامج تشغيل تعمل فقط على Linux ويجب أن تعمل إلى جانب Ollama في البيئة نفسها، أو كنت تبني خط معالجة يفترض وجود واجهة أوامر Linux. إذا لم تكن متأكداً، ابدأ بـ Windows الأصلي — فهو أسرع في الإعداد، ويمكنك إضافة WSL2 لاحقاً إذا ظهرت حاجة محددة.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'متطلبات كل إعداد',
        items: [
          'Windows الأصلي: ‏Windows 10 22H2 أو أحدث، وتعريف NVIDIA حديث (أدنى إصدار مذكور في وثائق Ollama لنظام Windows)، دون صلاحيات المسؤول، ومساحة لا تقل عن 4 GB للتثبيت دون احتساب النماذج.',
          'بطاقات AMD Radeon على Windows: تعريف يدعم ROCm v7، أو تعريف Radeon يدعم Vulkan كبديل.',
          'WSL2 مع NVIDIA: ‏Windows 11 أو Windows 10 21H2 فما أحدث، مع تعريف NVIDIA حديث على Windows ودون تعريف عرض Linux داخل WSL2.',
          'Linux الأصلي: تعريف NVIDIA بالإصدار 550 أو أحدث للبطاقات المدعومة، أو تعريف AMD ROCm v7.',
        ],
        content: [
          'المصادر: [Ollama Windows](https://docs.ollama.com/windows), [Ollama GPU](https://docs.ollama.com/gpu), [NVIDIA CUDA on WSL](https://docs.nvidia.com/cuda/wsl-user-guide/index.html), [Microsoft WSL](https://learn.microsoft.com/ar-sa/windows/wsl/install)',
        ],
      },
      setupSteps: {
        id: 'setup-steps',
        title: 'كيفية إعداد كل خيار',
        items: [
          'Windows الأصلي: نزّل مثبّت Windows من موقع مشروع Ollama وشغّله — يُكتشف تسريع معالج الرسومات تلقائياً دون الحاجة إلى أي إعداد تمرير إضافي لبرنامج التشغيل بخلاف تثبيت برنامج تشغيل الرسومات العادي.',
          'Windows الأصلي: اسحب نموذجاً من سطر الأوامر وابدأ المحادثة — لا توجد آلة افتراضية أو طبقة حاوية بين Ollama ومعالج الرسومات.',
          'WSL2: افتح PowerShell بصلاحيات المسؤول وشغّل wsl --install ثم أعد التشغيل، ويُثبَّت Ubuntu افتراضيًا. لا يوجد مفتاح منفصل لتمرير GPU: يستخدم WSL2 تعريف GPU الخاص بـ Windows.',
          'WSL2: داخل Ubuntu شغّل curl -fsSL https://ollama.com/install.sh | sh، ثم حمّل نموذجًا وتحقق بالأمر ollama ps. إذا أظهر PROCESSOR القيمة CPU فالوصول إلى GPU لا يعمل.',
          'Linux الأصلي: شغّل سكربت التثبيت الرسمي من وثائق Ollama بعد تثبيت حزمة تعريفات GPU (تعريفات CUDA لبطاقات NVIDIA وROCm لبطاقات AMD)، وشغّل Ollama كخدمة systemd إذا كان الجهاز سيقدّم النماذج باستمرار.',
          'WSL2 مع بطاقة NVIDIA: ثبّت تعريف NVIDIA العادي على جانب Windows فقط — يوضح دليل NVIDIA الخاص بـ WSL ألا تثبّت تعريف عرض Linux داخل التوزيعة.',
        ],
        content: [
          'ينتهي كلا المسارين بنفس واجهة سطر أوامر Ollama ونفس مكتبة النماذج — يكمن الفرق بالكامل في الإعداد ومسار الوصول إلى معالج الرسومات، وليس في الاستخدام اليومي بعد التثبيت.',
        ],
      },
      whenToUseEach: {
        id: 'when-to-use-each',
        title: 'متى تستخدم كل خيار',
        content: [
          'يُثبَّت Ollama الأصلي على Windows مباشرةً ويصل إلى معالج الرسومات بدون أي إعداد تمرير، ما يجعله المسار الأبسط والموصى به عموماً. يُدخل WSL2 طبقة تمرير لمعالج الرسومات بين بيئة Linux ومضيف Windows، ويصبح مفيداً بشكل أساسي عندما تحتاج أداة أو حزمة برامج تشغيل تعمل فقط على Linux إلى العمل في البيئة نفسها مع Ollama.',
          'تجنّب استخدام WSL2 لمجرد استخدام واجهة أوامر Linux إذا لم يكن لديك أي اعتمادية أخرى على Linux فقط — فطبقة التمرير الإضافية وصيانة بيئة منفصلة لا تستحق العناء لتشغيل Ollama وحده. انتقل من WSL2 إلى Windows الأصلي إذا وجدت أنك لم تعد بحاجة إلى أداة Linux الحصرية التي بررت الإعداد في الأصل.',
        ],
      },
      performance: {
        id: 'performance',
        title: 'الأداء متقارب، والفرق في الإعداد والتعامل مع الملفات',
        content: [
          '<strong>على بطاقة NVIDIA نفسها، يولّد Windows الأصلي وWSL2 وLinux الأصلي الرموز بسرعات متشابهة، لأن الثلاثة يشغّلون محرك Ollama نفسه على عتاد GPU نفسه.</strong> تشير مقارنات المجتمع في معظمها إلى فروق بضع نقاط مئوية، مع تقارير فردية عن فروق أكبر لصالح Linux الأصلي. لم تُجرِ PromptQuorum قياسات لهذه الإعدادات، فاعتبر كل الأرقام إرشادية وقِس جهازك بنفسك.',
          'للمقارنة على عتادك، شغّل النموذج نفسه بالأمر ollama run MODEL --verbose في كل بيئة وقارن معدل التقييم المعروض. تأكد من أن النموذج محمّل بالكامل على GPU في التشغيلين، لأن التراجع الصامت إلى CPU يبطئ الأداء أكثر بكثير من أي فرق بين البيئات الثلاث.',
          'الفروق العملية في مكان آخر. على Windows يحتاج Ollama إلى تعريف NVIDIA حديث (أو تعريف يدعم ROCm أو دعم Vulkan من Radeon لبطاقات AMD) ويُثبَّت دون صلاحيات المسؤول. على Linux تثبّت تعريفات CUDA أو ROCm بنفسك، ويمكن تشغيل Ollama كخدمة systemd. وفي WSL2 تُحمَّل ملفات النماذج المخزنة على قرص Windows أبطأ بوضوح من الملفات في نظام ملفات Linux، ويحدّ WSL2 من استهلاك الذاكرة افتراضيًا، ويمكن تغيير ذلك في ملف .wslconfig.',
          'مقارنات منشورة: اختبر [Windows Central](https://www.windowscentral.com/artificial-intelligence/ollama-on-wsl-works-just-as-well-as-natively-on-windows-11) أربعة نماذج من 14B إلى 27B على بطاقة NVIDIA من الفئة العليا ووجد سرعة شبه متطابقة بين WSL وWindows الأصلي. أما [اختبارات NVIDIA السابقة لـ CUDA على WSL2](https://developer.nvidia.com/blog/leveling-up-cuda-performance-on-wsl2-with-new-enhancements)، وهي مقارنة بـ Linux الأصلي وليست باستخدام Ollama، فتراوحت بين فرق ضمن 1% في أنوية GPU الطويلة وما لا يقل عن 90% من السرعة الأصلية في أسوأ حالة مع الأنوية القصيرة.',
        ],
      },
      sideBySide: {
        id: 'side-by-side',
        title: 'مشكلات شائعة عند وجود WSL2 وWindows الأصلي معًا',
        items: [
          'تعارض المنفذ: يستمع Ollama افتراضيًا على المنفذ المحلي 11434، فشغّل تثبيتًا واحدًا في كل مرة أو انقل أحدهما بالمتغير OLLAMA_HOST. يوقف الأمر wsl --shutdown تشغيل WSL2.',
          'مجلدات النماذج: يستخدم Windows الأصلي المسار %USERPROFILE%\\.ollama\\models، وتستخدم خدمة سكربت التثبيت على Linux المسار /usr/share/ollama/.ollama/models. ويغيّر المتغير OLLAMA_MODELS الموقع.',
          'بطء التحميل: احفظ النماذج داخل نظام ملفات Linux في WSL2 لا تحت /mnt/c.',
          'الذاكرة: تحصل آلة WSL2 الافتراضية على 50% من ذاكرة Windows افتراضيًا. اضبط memory= تحت [wsl2] في ملف .wslconfig ثم شغّل wsl --shutdown.',
          'فحص GPU: حمّل نموذجًا وشغّل ollama ps. يجب أن يُظهر العمود PROCESSOR القيمة 100% GPU عندما يتسع النموذج في VRAM.',
        ],
        content: [
          'المصادر: [Ollama FAQ](https://docs.ollama.com/faq), [Microsoft .wslconfig](https://learn.microsoft.com/ar-sa/windows/wsl/wsl-config), [Microsoft WSL filesystems](https://learn.microsoft.com/ar-sa/windows/wsl/filesystems), [Ollama vs LM Studio](/prompt-bites/ollama-vs-lm-studio)',
        ],
      },
      whatIsWsl2: {
        id: 'what-is-wsl2',
        title: 'WSL2 بيئة Linux حقيقية داخل Windows',
        content: [
          '<strong>WSL2 اختصار Windows Subsystem for Linux الإصدار 2: آلة افتراضية خفيفة تشغّل نواة Linux حقيقية وتوزيعة داخل Windows.</strong> تستخدمه عبر طرفية Linux مثل Ubuntu بينما يستمر Windows بالعمل بشكل طبيعي، وتُشارَك بطاقة GPU المدعومة مع جانب Linux عبر تعريف Windows.',
          'وهو ليس مثل تثبيت Linux بنظام الإقلاع المزدوج: يتشارك WSL2 الجهاز مع Windows، ومن ذلك الذاكرة والقرص. وبالنسبة إلى Ollama وحده، هذه المشاركة هي التكلفة الرئيسية، ولذلك يبقى Windows الأصلي التوصية الافتراضية هنا.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          {
            q: 'ما مقدار العبء الإضافي لتشغيل Ollama داخل WSL2؟',
            a: 'عادةً قليل على بطاقة NVIDIA عندما يتسع النموذج في VRAM: فقد قاس Windows Central سرعة شبه متطابقة بين WSL وWindows الأصلي على بطاقة NVIDIA من الفئة العليا. التكلفة الإضافية هي الذاكرة التي تستهلكها آلة WSL2 الافتراضية وبطء تحميل الملفات الموجودة تحت /mnt/c. لم تقِس PromptQuorum ذلك، فقارن eval rate على جهازك.',
          },
          {
            q: 'هل يمكنني الوصول إلى نفس ملفات النماذج من كل من تثبيتات Windows الأصلي وWSL2؟',
            a: 'تُخزَّن ملفات النماذج بشكل منفصل افتراضياً في نظام الملفات الخاص بكل بيئة، لذا فإن سحب نموذج في Windows الأصلي لا يجعله متاحاً تلقائياً داخل WSL2 — ستحتاج إلى سحبه بشكل منفصل في كل بيئة، أو إعداد مسار تخزين مشترك يدوياً.',
          },
          {
            q: 'هل أحتاج إلى إعادة تهيئة تمرير معالج الرسومات في كل مرة أعيد فيها تشغيل WSL2؟',
            a: 'لا. لا يوجد إعداد منفصل لتمرير GPU عليك تفعيله. مع تعريف GPU حديث على Windows يتيح WSL2 البطاقة لـ Linux افتراضيًا، ويبقى ذلك بعد إعادة التشغيل. تحقق على بطاقات NVIDIA بالأمر nvidia-smi.',
          },
          {
            q: 'هل يُعد WSL2 ضرورياً لمعالجات رسومات AMD على Windows؟',
            a: 'لا — يدعم Ollama الأصلي على Windows تسريع معالج رسومات AMD مباشرةً من خلال تكامله الخاص مع برنامج التشغيل، دون الحاجة إلى WSL2. يصبح WSL2 ذا صلة بمعالجات رسومات AMD بشكل أساسي إذا احتجت إلى حزمة برامج تشغيل محددة تعمل فقط على Linux (مثل إصدار معين من ROCm) غير متوفرة على Windows الأصلي.',
          },
          {
            q: 'هل Ollama أسرع على Linux منه على Windows؟',
            a: 'على بطاقة NVIDIA نفسها، تُظهر تقارير المجتمع أن الاثنين متقاربان، وعادةً ضمن بضع نقاط مئوية في التوليد المعتمد على GPU، مع تقارير فردية عن فروق أكبر. يُفضَّل Linux الأصلي أساسًا للخوادم وإدارة خدمات systemd وأدوات Linux فقط، لا من أجل السرعة الخام. لم تُجرِ PromptQuorum اختبارًا مرجعيًا خاصًا بها، فاختبر جهازك بنفسك.',
          },
          {
            q: 'ما معنى WSL2؟',
            a: 'WSL2 اختصار Windows Subsystem for Linux الإصدار 2. يشغّل نواة Linux حقيقية وتوزيعة داخل آلة افتراضية خفيفة في Windows، فيمكنك استخدام أدوات Linux دون إقلاع مزدوج.',
          },
          {
            q: 'هل يستخدم Ollama بطاقة GPU الخاصة بي داخل WSL2؟',
            a: 'نعم، على بطاقات NVIDIA المدعومة مع تعريف NVIDIA حديث على Windows. ثبّت تعريف Windows فقط ولا تثبّت تعريف عرض Linux داخل WSL2. شغّل nvidia-smi قبل تنزيل النماذج الكبيرة، لأن الإعداد الفاشل يتراجع بصمت إلى CPU.',
          },
          {
            q: 'ما هو Ollama؟',
            a: 'Ollama أداة مفتوحة المصدر (MIT) تنزّل نماذج لغوية مفتوحة الأوزان وتشغّلها على حاسوبك، مع سطر أوامر وواجهة برمجية محلية على المنفذ 11434. وهي متاحة لأنظمة Windows وmacOS وLinux.',
          },
          {
            q: 'كيف أثبّت Ollama على WSL2؟',
            a: 'شغّل wsl --install في PowerShell بصلاحيات المسؤول ثم أعد التشغيل. افتح Ubuntu وشغّل curl -fsSL https://ollama.com/install.sh | sh. بعد ذلك ابدأ نموذجًا بالأمر ollama run وتأكد بالأمر ollama ps من أنه يعمل على GPU.',
          },
          {
            q: 'هل أحتاج إلى WSL2 لاستخدام Ollama على Windows؟',
            a: 'لا. يوفّر Ollama تطبيقًا أصليًا لـ Windows يدعم بطاقات NVIDIA وAMD Radeon ويُثبَّت دون صلاحيات المسؤول. أضف WSL2 فقط إذا احتاجت أداة أخرى إلى بيئة Linux.',
          },
        ],
      },
    },
  },

  ko: {
    designSkin: 'hub',
    theme: 'Hardware Extension',
    heroImage: '/images/wsl2-vs-native-windows-ollama-overview-hero-ko.webp',
    title: 'Ollama는 Windows, WSL2, Linux 중 무엇으로 실행할까요?',
    seoTitle: 'Ollama: Windows vs WSL2 vs Linux | Prompt Bites',
    metaDescription:
      '네이티브 Windows가 가장 간단한 Ollama 설정이며 WSL2의 GPU 속도도 대체로 비슷합니다. 네이티브 Linux는 서버와 Linux 전용 도구에 적합합니다.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Ollama를 네이티브로 실행할지 WSL2 안에서 실행할지 고민하는 Windows 사용자',
    siblingBites: ['ollama-vs-lm-studio', 'best-frontend-for-ollama', 'best-windows-laptop-local-llm-under-1500'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>네이티브 Windows용 Ollama는 설정이 더 간단하고 패스스루 계층 없이 GPU에 직접 접근하므로 대부분의 사용자에게 적합한 기본 선택입니다.</strong> WSL2는 동일한 환경에서 Ollama와 함께 Linux 전용 도구가 필요한 경우에 추가 설정 비용을 들일 가치가 있습니다. 상시 가동하는 전용 서버에는 네이티브 Linux가 더 적합합니다.',
    toc: [
      { label: '추천: 대부분의 사용자에게는 네이티브 Windows', anchor: '#best-pick' },
      { label: '설정별 요구 사항', anchor: '#requirements' },
      { label: '각 옵션 설정 방법', anchor: '#setup-steps' },
      { label: '각 옵션을 사용해야 할 때', anchor: '#when-to-use-each' },
      { label: '성능 비교: Windows·WSL2·Linux', anchor: '#performance' },
      { label: 'WSL2와 네이티브 Windows를 함께 쓸 때 흔한 문제', anchor: '#side-by-side' },
      { label: 'WSL2의 의미', anchor: '#what-is-wsl2' },
      { label: '자주 묻는 질문', anchor: '#faq' },
    ],
    quickAnswerTop: {
      ko: {
        question: 'Ollama를 네이티브 Windows에서 실행해야 할까요, 아니면 WSL2 안에서 실행해야 할까요?',
        answer:
          '특별히 Ollama와 함께 Linux 전용 도구가 필요한 경우가 아니라면 Ollama를 네이티브 Windows에서 실행하십시오. 네이티브 Windows용 Ollama는 패스스루 계층 없이 GPU에 직접 접근하는 반면, WSL2는 GPU 패스스루 계층을 추가하며 Ollama만 사용할 경우 일반적으로 필요하지 않습니다.',
        bullets: [
          '네이티브 Windows용 Ollama는 GPU에 직접 접근합니다 — 패스스루 설정이 필요 없습니다.',
          'WSL2는 GPU 패스스루 계층을 추가하며, 주로 Ollama와 함께 Linux 전용 도구를 사용할 때 유용합니다.',
          '대부분의 사용자는 네이티브 Windows 빌드에서 더 간단한 설정과 비슷한 속도를 얻습니다.',
          '같은 NVIDIA GPU에서는 네이티브 Windows, WSL2, 네이티브 Linux의 속도가 비슷하다는 커뮤니티 보고가 많으며, 실제 차이는 설정과 파일 처리에 있습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '네이티브 Windows용 Ollama는 패스스루 계층 없이 GPU에 직접 접근하며 설정도 더 간단합니다',
          'WSL2는 주로 Ollama와 함께 Linux 전용 도구가 필요한 경우에 가치가 있습니다',
          'WSL2의 GPU 패스스루는 네이티브 Windows에 비해 약간의 오버헤드를 유발하지만, 대부분의 GPU 중심 워크로드에서는 그 차이가 작습니다',
          '모델 파일은 기본적으로 각 환경에서 별도로 저장되므로, 네이티브 Windows와 WSL2 사이를 전환하면 다른 쪽에서 모델을 다시 받아야 합니다',
          '같은 NVIDIA GPU에서는 네이티브 Windows, WSL2, 네이티브 Linux의 생성 속도가 비슷하다는 커뮤니티 보고가 많습니다(PromptQuorum의 측정값이 아닙니다)',
          '상시 가동하는 전용 서버에는 네이티브 Linux가 자연스러운 선택이고, 다른 애플리케이션도 함께 쓰는 데스크톱에는 네이티브 Windows가 적합합니다',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '네이티브 Windows용 Ollama는 설정이 더 간단하고 GPU에 직접 접근합니다. WSL2는 주로 Linux 전용 도구를 함께 실행해야 할 때 도움이 됩니다.' },
          { type: 'plain-terms', text: '간단히 말해, 대부분의 Windows 사용자는 네이티브 Ollama 설치 프로그램만 실행하면 됩니다 — WSL2는 특정 Linux 도구가 필요한 경우에만 그 복잡성이 정당화됩니다.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '추천: 대부분의 사용자에게는 네이티브 Windows',
        content: [
          '<strong>네이티브 Windows용 Ollama는 직접 설치되고 패스스루 설정 없이 GPU에 접근하며 별도의 Linux 환경을 유지할 필요가 없으므로 적절한 기본 선택입니다.</strong> 다음의 경우 네이티브 Windows를 사용하십시오: Ollama 자체만 필요한 경우, 가능한 한 간단한 설정을 원하는 경우, 또는 아직 WSL2 환경 관리에 익숙하지 않은 경우.',
          '다음의 경우 WSL2를 사용하십시오: 워크플로가 이미 동일한 환경에서 Ollama와 함께 실행해야 하는 Linux 전용 도구나 드라이버 스택에 의존하는 경우, 또는 Linux 셸을 전제로 하는 파이프라인을 구축하는 경우. 확신이 없다면 네이티브 Windows부터 시작하십시오 — 설정이 더 빠르며, 나중에 구체적인 필요가 생기면 WSL2를 추가할 수 있습니다.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: '설정별 요구 사항',
        items: [
          '네이티브 Windows: Windows 10 22H2 이상, 최신 NVIDIA 드라이버가 필요합니다(최소 버전은 Ollama Windows 문서 참조). 관리자 권한은 필요 없으며 설치에는 모델을 제외하고 4 GB 이상의 디스크 공간이 필요합니다.',
          'Windows의 AMD Radeon: ROCm v7 지원 드라이버가 필요하며, 대안으로 Vulkan을 지원하는 Radeon 드라이버를 쓸 수 있습니다.',
          'NVIDIA를 쓰는 WSL2: Windows 11 또는 Windows 10 21H2 이상과 최신 Windows용 NVIDIA 드라이버가 필요합니다. WSL2 안에는 Linux 디스플레이 드라이버를 설치하지 않습니다.',
          '네이티브 Linux: 지원되는 카드에는 NVIDIA 드라이버 550 이상, AMD에는 ROCm v7 드라이버가 필요합니다.',
        ],
        content: [
          '출처: [Ollama Windows](https://docs.ollama.com/windows), [Ollama GPU](https://docs.ollama.com/gpu), [NVIDIA CUDA on WSL](https://docs.nvidia.com/cuda/wsl-user-guide/index.html), [Microsoft WSL](https://learn.microsoft.com/ko-kr/windows/wsl/install)',
        ],
      },
      setupSteps: {
        id: 'setup-steps',
        title: '각 옵션 설정 방법',
        items: [
          '네이티브 Windows: Ollama 프로젝트 사이트에서 Windows 설치 프로그램을 다운로드하여 실행하십시오 — 일반적인 그래픽 드라이버 설치 외에 추가적인 드라이버 패스스루 설정 없이 GPU 가속이 자동으로 감지됩니다.',
          '네이티브 Windows: 명령줄에서 모델을 받아 바로 채팅을 시작하십시오 — Ollama와 GPU 사이에 가상 머신이나 컨테이너 계층이 존재하지 않습니다.',
          'WSL2: 관리자 권한으로 PowerShell을 열고 wsl --install을 실행한 뒤 재시작하면 기본적으로 Ubuntu가 설치됩니다. 별도의 GPU 패스스루 스위치는 없으며 WSL2는 Windows GPU 드라이버를 사용합니다.',
          'WSL2: Ubuntu 안에서 curl -fsSL https://ollama.com/install.sh | sh를 실행한 다음 모델을 로드하고 ollama ps로 확인하십시오. PROCESSOR에 CPU가 표시되면 GPU를 사용하지 못하는 상태입니다.',
          '네이티브 Linux: GPU 드라이버 스택(NVIDIA는 CUDA 드라이버, AMD는 ROCm)을 먼저 설치한 뒤 Ollama 문서의 공식 설치 스크립트를 실행하고, 모델을 계속 제공해야 하는 머신이라면 Ollama를 systemd 서비스로 실행합니다.',
          'NVIDIA GPU를 쓰는 WSL2: Windows 쪽에는 일반 NVIDIA 드라이버만 설치합니다. NVIDIA의 WSL 가이드는 배포판 안에 Linux 디스플레이 드라이버를 설치하지 말라고 안내합니다.',
        ],
        content: [
          '두 경로 모두 결국 동일한 Ollama 명령줄 인터페이스와 동일한 모델 라이브러리로 귀결됩니다 — 차이는 오로지 설정 과정과 GPU 접근 경로에만 있으며, 설치 후 일상적인 사용에는 차이가 없습니다.',
        ],
      },
      whenToUseEach: {
        id: 'when-to-use-each',
        title: '각 옵션을 사용해야 할 때',
        content: [
          '네이티브 Windows용 Ollama는 직접 설치되고 패스스루 설정 없이 GPU에 접근하므로 더 간단하고 일반적으로 권장되는 방식입니다. WSL2는 Linux 환경과 Windows 호스트 사이에 GPU 패스스루 계층을 도입하며, 특정 Linux 전용 도구나 드라이버 스택이 Ollama와 동일한 환경에서 실행되어야 할 때 주로 가치가 있습니다.',
          '다른 Linux 전용 의존성이 없는데 단순히 Linux 셸을 사용하고 싶다는 이유만으로 WSL2를 선택하는 것은 피하십시오 — 추가된 패스스루 계층과 별도 환경 유지 비용은 Ollama만을 위해서는 그만한 가치가 없습니다. 처음 설정을 정당화했던 Linux 전용 도구가 더 이상 필요하지 않다면 WSL2에서 네이티브 Windows로 전환하십시오.',
        ],
      },
      performance: {
        id: 'performance',
        title: '성능은 비슷하고, 설정과 파일 처리가 다릅니다',
        content: [
          '<strong>같은 NVIDIA GPU에서는 네이티브 Windows, WSL2, 네이티브 Linux의 토큰 생성 속도가 비슷합니다. 세 환경 모두 같은 GPU 하드웨어에서 같은 Ollama 엔진을 실행하기 때문입니다.</strong> 커뮤니티 비교는 대부분 몇 퍼센트 수준의 차이를 보고하며, 네이티브 Linux가 더 크게 앞선다는 개별 보고도 있습니다. PromptQuorum은 이 구성들을 직접 벤치마크하지 않았으므로 모든 수치는 참고용으로만 보고 직접 측정해 보세요.',
          '자신의 하드웨어에서 비교하려면 각 환경에서 같은 모델을 ollama run MODEL --verbose로 실행하고 표시되는 eval rate를 비교하세요. 두 실행 모두 모델이 GPU에 완전히 로드되었는지 확인해야 합니다. 눈에 띄지 않게 CPU로 전환되면 세 환경 간의 어떤 차이보다 훨씬 크게 느려집니다.',
          '실제 차이는 다른 곳에 있습니다. Windows에서는 Ollama에 최신 NVIDIA 드라이버(AMD는 ROCm 지원 드라이버 또는 Radeon Vulkan 지원)가 필요하고 관리자 권한 없이 설치됩니다. Linux에서는 CUDA 드라이버나 ROCm을 직접 설치하며 Ollama를 systemd 서비스로 실행할 수 있습니다. WSL2에서는 Windows 드라이브에 저장한 모델 파일이 Linux 파일 시스템의 파일보다 눈에 띄게 느리게 로드되고, WSL2는 기본적으로 메모리 사용량을 제한하며 .wslconfig 파일에서 바꿀 수 있습니다.',
          '공개된 비교: [Windows Central](https://www.windowscentral.com/artificial-intelligence/ollama-on-wsl-works-just-as-well-as-natively-on-windows-11)은 고급 NVIDIA GPU 한 대에서 14B~27B 모델 네 개를 시험해 WSL과 네이티브 Windows의 속도가 거의 같다고 보고했습니다. [NVIDIA의 이전 WSL2 CUDA 테스트](https://developer.nvidia.com/blog/leveling-up-cuda-performance-on-wsl2-with-new-enhancements)는 Ollama가 아닌 네이티브 Linux와의 비교로, 긴 GPU 커널에서는 차이가 1% 이내였고 짧은 커널의 불리한 경우에도 네이티브 속도의 90% 이상이었습니다.',
        ],
      },
      sideBySide: {
        id: 'side-by-side',
        title: 'WSL2와 네이티브 Windows를 함께 쓸 때 흔한 문제',
        items: [
          '포트 충돌: Ollama는 기본적으로 로컬 11434 포트에서 대기합니다. 한 번에 하나의 설치만 실행하거나 OLLAMA_HOST 변수로 한쪽을 바꾸십시오. wsl --shutdown 명령은 WSL2를 종료합니다.',
          '모델 폴더: 네이티브 Windows는 %USERPROFILE%\\.ollama\\models, Linux 설치 스크립트로 만든 서비스는 /usr/share/ollama/.ollama/models를 사용합니다. OLLAMA_MODELS 변수로 위치를 바꿀 수 있습니다.',
          '로딩이 느릴 때: 모델은 /mnt/c가 아니라 WSL2의 Linux 파일 시스템에 두십시오.',
          '메모리: WSL2 가상 머신은 기본적으로 Windows RAM의 50%를 받습니다. .wslconfig 파일의 [wsl2] 아래에 memory=를 설정한 뒤 wsl --shutdown을 실행하십시오.',
          'GPU 확인: 모델을 로드하고 ollama ps를 실행하십시오. 모델이 VRAM에 들어가면 PROCESSOR 열에 100% GPU가 표시되어야 합니다.',
        ],
        content: [
          '출처: [Ollama FAQ](https://docs.ollama.com/faq), [Microsoft .wslconfig](https://learn.microsoft.com/ko-kr/windows/wsl/wsl-config), [Microsoft WSL filesystems](https://learn.microsoft.com/ko-kr/windows/wsl/filesystems), [Ollama vs LM Studio](/prompt-bites/ollama-vs-lm-studio)',
        ],
      },
      whatIsWsl2: {
        id: 'what-is-wsl2',
        title: 'WSL2는 Windows 안에서 동작하는 진짜 Linux 환경입니다',
        content: [
          '<strong>WSL2는 Windows Subsystem for Linux 버전 2의 약자로, Windows 안에서 진짜 Linux 커널과 배포판을 실행하는 경량 가상 머신입니다.</strong> Ubuntu 같은 Linux 터미널로 사용하며 Windows는 평소처럼 계속 동작하고, 지원되는 GPU는 Windows 드라이버를 통해 Linux 쪽과 공유됩니다.',
          '듀얼 부팅 Linux 설치와는 다릅니다. WSL2는 Windows와 머신을 함께 쓰므로 메모리와 디스크도 공유합니다. Ollama만 쓴다면 이 공유가 가장 큰 비용이며, 그래서 여기서는 네이티브 Windows를 기본으로 권장합니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'WSL2에서 Ollama를 실행하면 오버헤드가 얼마나 됩니까?',
            a: 'NVIDIA GPU에서 모델이 VRAM에 들어가면 대개 작습니다. Windows Central은 고급 NVIDIA GPU에서 WSL과 네이티브 Windows의 속도가 거의 같다고 측정했습니다. 추가 비용은 WSL2 가상 머신이 쓰는 메모리와 /mnt/c 아래 파일의 느린 로딩입니다. PromptQuorum은 직접 측정하지 않았으므로 사용 중인 PC에서 eval rate를 비교해 보십시오.',
          },
          {
            q: '네이티브 Windows와 WSL2 설치 모두에서 동일한 모델 파일에 접근할 수 있습니까?',
            a: '기본적으로 모델 파일은 각 환경 고유의 파일 시스템에 별도로 저장되므로, 네이티브 Windows에서 모델을 받아도 WSL2 내에서 자동으로 사용할 수 있는 것은 아닙니다 — 각 환경에서 별도로 받거나, 공유 저장 경로를 수동으로 설정해야 합니다.',
          },
          {
            q: 'WSL2를 재시작할 때마다 GPU 패스스루를 다시 설정해야 합니까?',
            a: '아닙니다. 따로 켜야 하는 GPU 패스스루 설정은 없습니다. 최신 Windows GPU 드라이버가 있으면 WSL2는 기본적으로 Linux에서 GPU를 쓸 수 있게 하며 재시작 후에도 유지됩니다. NVIDIA 카드는 nvidia-smi로 확인하십시오.',
          },
          {
            q: 'Windows에서 AMD GPU를 사용하려면 WSL2가 필요합니까?',
            a: '아닙니다 — 네이티브 Windows용 Ollama는 자체 드라이버 통합을 통해 WSL2 없이도 AMD GPU 가속을 직접 지원합니다. WSL2는 네이티브 Windows에서 사용할 수 없는 특정 Linux 전용 드라이버 스택(예: 특정 ROCm 빌드)이 필요한 경우에 주로 AMD GPU와 관련해 의미가 있습니다.',
          },
          {
            q: 'Ollama는 Windows보다 Linux에서 더 빠른가요?',
            a: '같은 NVIDIA GPU에서는 커뮤니티 보고상 두 환경이 비슷하며, GPU 중심 생성에서는 보통 몇 퍼센트 이내입니다. 더 큰 차이가 있었다는 개별 보고도 있습니다. 네이티브 Linux는 순수 속도보다 서버, systemd 서비스 관리, Linux 전용 도구 때문에 선택하는 편이 좋습니다. PromptQuorum은 자체 벤치마크를 실행하지 않았으니 직접 테스트해 보세요.',
          },
          {
            q: 'WSL2는 무슨 뜻인가요?',
            a: 'WSL2는 Windows Subsystem for Linux 버전 2의 약자입니다. Windows 안의 경량 가상 머신에서 진짜 Linux 커널과 배포판을 실행하므로 듀얼 부팅 없이 Linux 도구를 쓸 수 있습니다.',
          },
          {
            q: 'WSL2 안의 Ollama가 GPU를 사용하나요?',
            a: '네, 지원되는 NVIDIA GPU와 최신 Windows용 NVIDIA 드라이버가 있으면 사용합니다. Windows 드라이버만 설치하고 WSL2 안에는 Linux 디스플레이 드라이버를 설치하지 마세요. 큰 모델을 받기 전에 nvidia-smi를 실행해 확인하세요. 설정이 실패하면 눈에 띄지 않게 CPU로 전환됩니다.',
          },
          {
            q: 'Ollama란 무엇입니까?',
            a: 'Ollama는 오픈 웨이트 언어 모델을 내 컴퓨터에 내려받아 실행하는 오픈 소스(MIT) 도구입니다. 명령줄과 11434 포트의 로컬 API를 제공하며 Windows, macOS, Linux에서 사용할 수 있습니다.',
          },
          {
            q: 'WSL2에 Ollama를 어떻게 설치합니까?',
            a: '관리자 PowerShell에서 wsl --install을 실행하고 재시작합니다. Ubuntu를 열고 curl -fsSL https://ollama.com/install.sh | sh를 실행합니다. 그다음 ollama run으로 모델을 시작하고 ollama ps로 GPU에서 실행되는지 확인합니다.',
          },
          {
            q: 'Windows에서 Ollama를 쓰려면 WSL2가 필요합니까?',
            a: '아닙니다. Ollama에는 NVIDIA와 AMD Radeon GPU를 지원하는 네이티브 Windows 앱이 있으며 관리자 권한 없이 설치됩니다. 다른 도구에 Linux 환경이 필요할 때만 WSL2를 추가하십시오.',
          },
        ],
      },
    },
  },
}
