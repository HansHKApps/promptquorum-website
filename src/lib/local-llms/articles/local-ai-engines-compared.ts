import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-19",
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-en.webp",
    title: "Local AI Engines 2026: llama.cpp, MLX, vLLM and More",
    seoTitle: "Local AI Engines 2026: llama.cpp, MLX, vLLM and More",
    metaDescription: "Which local AI engine should you use? llama.cpp, Strata, Basalt, MLX, Splash, oMLX, vLLM and SGLang compared by hardware, model size and workload.",
    intro: "A local AI engine is the program that actually loads a model and computes the answer. This page explains eight of them, how they differ and when each one is worth switching to. It was prompted by a video from Bart Explains Local AI.",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "8 min read",
    leadAnswerBlock: "**Start with llama.cpp on almost any computer, or MLX on an Apple Silicon Mac. Switch only when you hit a specific limit: the model does not fit, answers are too slow, or several agents are waiting in a queue.**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "Key Takeaways",
        anchor: "#tldr"
      },
      {
        label: "Watch the Video",
        anchor: "#video"
      },
      {
        label: "Why There Is More Than One Engine",
        anchor: "#why"
      },
      {
        label: "The Eight Engines at a Glance",
        anchor: "#overview"
      },
      {
        label: "llama.cpp: The Safe Default",
        anchor: "#llamacpp"
      },
      {
        label: "Strata: When the Model Does Not Fit",
        anchor: "#strata"
      },
      {
        label: "Basalt: Built for Nvidia Blackwell",
        anchor: "#basalt"
      },
      {
        label: "MLX: The Native Base on a Mac",
        anchor: "#mlx"
      },
      {
        label: "Splash: Faster Writing by Guessing Ahead",
        anchor: "#splash"
      },
      {
        label: "oMLX: For Agents That Run All Day",
        anchor: "#omlx"
      },
      {
        label: "vLLM and SGLang: Serving Engines for Nvidia",
        anchor: "#servers"
      },
      {
        label: "Speed Numbers From the Video and the Projects",
        anchor: "#numbers"
      },
      {
        label: "Which Engine Should You Use?",
        anchor: "#which"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "#faq"
      },
      {
        label: "Sources",
        anchor: "#sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Key Takeaways",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Each local AI engine solves a different limit: hardware coverage, memory size, a particular chip, writing speed or many requests at once."
          },
          {
            type: "plain-terms",
            text: "The chat app is the dashboard. The engine under it does the work, and you can often swap it without buying new hardware."
          }
        ],
        items: [
          "**Default:** llama.cpp runs GGUF files on Windows, Linux and Mac, with or without a graphics card.",
          "**Model too big:** Strata streams parts of mixture-of-experts models from the SSD.",
          "**Nvidia Blackwell:** Basalt is built only for these chips.",
          "**Apple Silicon:** MLX is the native base; Splash targets writing speed; oMLX targets agents.",
          "**Many requests:** vLLM and SGLang serve several users or agents on Nvidia servers."
        ]
      },
      video: {
        id: "video",
        title: "Watch the Video",
        content: "[Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM) by Bart Explains Local AI (14 minutes, English) walks through six engines on real machines, plus vLLM and SGLang.",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "Why There Is More Than One Engine",
        content: "Computers move model data in different ways. Nvidia cards use CUDA, AMD cards use their own stack, Apple Silicon shares one pool of memory between CPU and GPU, and a laptop without a graphics card uses the CPU and RAM. An engine tuned for one of these gives something up on the others.\n\nApps such as LM Studio and Ollama are mostly the front end. Some engines plug into such apps; others ship as their own app or local server."
      },
      overview: {
        id: "overview",
        title: "The Eight Engines at a Glance",
        columns: [
          "Engine",
          "Runs on",
          "Solves"
        ],
        rows: [
          {
            Engine: "llama.cpp",
            "Runs on": "Windows, Linux, Mac",
            Solves: "Runs almost anywhere"
          },
          {
            Engine: "Strata",
            "Runs on": "Windows, Linux, Mac",
            Solves: "Model larger than memory"
          },
          {
            Engine: "Basalt",
            "Runs on": "Nvidia Blackwell only",
            Solves: "Speed on Blackwell"
          },
          {
            Engine: "MLX / MLX LM",
            "Runs on": "Apple Silicon",
            Solves: "Native Mac performance"
          },
          {
            Engine: "Splash",
            "Runs on": "Mac M3 or newer",
            Solves: "Faster writing"
          },
          {
            Engine: "oMLX",
            "Runs on": "Apple Silicon, macOS 15+",
            Solves: "Agents and repeated context"
          },
          {
            Engine: "vLLM",
            "Runs on": "Linux servers",
            Solves: "Many requests at once"
          },
          {
            Engine: "SGLang",
            "Runs on": "Linux servers",
            Solves: "Many requests at once"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp: The Safe Default",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp) is free, open source and runs GGUF model files. It uses CUDA on Nvidia, its AMD backends on AMD, Metal on a Mac and the CPU when there is no graphics card.\n\nIf a model does not fit into graphics memory, llama.cpp keeps part of it on the card and the rest in system RAM. Answers get slower, but the model still loads. More in [llama.cpp explained](/power-local-llm/llama-cpp-explained)."
      },
      strata: {
        id: "strata",
        title: "Strata: When the Model Does Not Fit",
        content: "A mixture-of-experts model is split into specialist blocks, and each word needs only a few of them. [Strata](https://github.com/Niko1221/Strata) uses this: it keeps the core in memory and reads the needed experts from the SSD. The SSD does not become RAM.\n\nThe video reports a 125-billion-parameter model answering on a 16 GB Mac mini this way, from an earlier test by the same channel. Strata also offers installers for Windows, Linux and Mac. See our [Strata review](/power-local-llm/strata-review).",
        note: "The video warns that some speed settings can skip experts and lower answer quality. Before trusting a speed screenshot, check that the setting is lossless."
      },
      basalt: {
        id: "basalt",
        title: "Basalt: Built for Nvidia Blackwell",
        content: "[Basalt](https://github.com/jesdga95/basalt) is an open-source engine for Nvidia Blackwell GPUs on Linux and Windows, including DGX Spark and RTX Spark machines. It needs CUDA 13. It runs its own model packs, for example in the NVFP4 format, and can park expert weights in system RAM, which is much faster to reach than an SSD.\n\nDo not use it for older RTX or AMD cards. A separate Mac project has the same name."
      },
      mlx: {
        id: "mlx",
        title: "MLX: The Native Base on a Mac",
        content: "On Apple Silicon, CPU and GPU share one memory pool, so nothing is copied between them. Apple built [MLX](https://github.com/ml-explore/mlx) for this design, and [MLX LM](https://github.com/ml-explore/mlx-lm) runs language models with it.\n\nAn MLX version of a model is a converted file, not a renamed GGUF. If your GGUF already runs well in llama.cpp, you do not need to download it again. See [MLX vs Ollama vs llama.cpp](/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)."
      },
      splash: {
        id: "splash",
        title: "Splash: Faster Writing by Guessing Ahead",
        content: "Normal engines produce one token at a time. With **speculative decoding**, a small draft model guesses the next several tokens and the large model checks them in one pass. Wrong guesses are thrown away, so the check protects quality.\n\n[Splash](https://github.com/incoai/splash) pairs a target model with a DFlash 2 drafter. It needs an Apple M3 or newer and macOS 26.4 or later. A related method, multi-token prediction (MTP), is trained into the model itself and is also available outside the Mac, for example in llama.cpp.",
        note: "Guessing does not help every prompt. In the video, drafting made a long-document answer faster but a creative short story slightly slower."
      },
      omlx: {
        id: "omlx",
        title: "oMLX: For Agents That Run All Day",
        content: "When three coding agents call one computer, a single-user engine makes them wait in line. **Continuous batching** lets a new request start as soon as there is room. It does not make a single chat faster.\n\n[oMLX](https://github.com/jundot/omlx) adds this to MLX models on the Mac and saves already processed prompt text in RAM and on the SSD, so agents do not reread the same project prompt. Strata streams model weights from the SSD; oMLX caches conversation history. More in our [oMLX review](/power-local-llm/omlx-review)."
      },
      servers: {
        id: "servers",
        title: "vLLM and SGLang: Serving Engines for Nvidia",
        content: "[vLLM](https://github.com/vllm-project/vllm) and [SGLang](https://github.com/sgl-project/sglang) are open-source serving engines that keep GPUs busy with many simultaneous requests. They make sense for a shared office machine or heavy agent use, less for one person chatting.\n\nBoth are mainly used on Linux. vLLM does not run natively on Windows; use WSL2 there. See [vLLM explained](/power-local-llm/vllm-explained) and [SGLang explained](/power-local-llm/sglang-explained)."
      },
      numbers: {
        id: "numbers",
        title: "Speed Numbers From the Video and the Projects",
        content: "We did not run these tests. Models, formats and hardware differ between rows, so compare only inside one row.",
        columns: [
          "Test and source",
          "Result"
        ],
        rows: [
          {
            "Test and source": "Video: Mac Studio, first word",
            Result: "llama.cpp 39 s / Strata 16 s"
          },
          {
            "Test and source": "Video: Mac Studio, story writing",
            Result: "26 / 47 tokens per s (llama.cpp / Strata)"
          },
          {
            "Test and source": "Video: RTX Spark, 6.5k-token prompt",
            Result: "3.5 s / 2.5 s / under 1 s (llama.cpp / Strata / Basalt)"
          },
          {
            "Test and source": "Splash maker, quoted in video",
            Result: "16 / 27 / 74 tokens per s (llama.cpp / MTP / Splash)"
          },
          {
            "Test and source": "oMLX release 0.8.2, 245K cached",
            Result: "First word 16.4 s to 2.9 s"
          }
        ],
        note: "The RTX Spark runs used different model formats. The oMLX figure comes from the [project release notes](https://github.com/jundot/omlx/releases/tag/v0.8.2)."
      },
      which: {
        id: "which",
        title: "Which Engine Should You Use?",
        columns: [
          "Your situation",
          "Start with"
        ],
        rows: [
          {
            "Your situation": "Any PC, first local model",
            "Start with": "llama.cpp"
          },
          {
            "Your situation": "Mac, model fits in memory",
            "Start with": "MLX, or llama.cpp with GGUF"
          },
          {
            "Your situation": "Model bigger than memory",
            "Start with": "Strata"
          },
          {
            "Your situation": "RTX 50 card or DGX Spark",
            "Start with": "Basalt"
          },
          {
            "Your situation": "Mac M3+, writing too slow",
            "Start with": "Splash"
          },
          {
            "Your situation": "Mac serving several agents",
            "Start with": "oMLX"
          },
          {
            "Your situation": "Nvidia server, many users",
            "Start with": "vLLM or SGLang"
          }
        ],
        note: "You can install more than one engine on the same computer. Keep the simple default until you hit a real limit."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Ollama or LM Studio an engine?",
            a: "They are mainly apps around engines. According to Ollama, it also uses [Apple MLX on Apple Silicon](https://ollama.com/blog/mlx) as well as llama.cpp."
          },
          {
            q: "Can a faster engine replace a hardware upgrade?",
            a: "Sometimes. It can cut waiting time with the same model, but it does not add memory."
          },
          {
            q: "Do I have to download my models again when I switch?",
            a: "It depends on the format. llama.cpp uses GGUF, while MLX and Basalt need their own converted versions."
          },
          {
            q: "Which engine is the fastest?",
            a: "There is no single winner. Test with your own model and your own typical prompts."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Video: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)"
        ]
      }
    }
  },
  de: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-de.webp",
    title: "Lokale KI-Engines 2026: llama.cpp, MLX, vLLM und mehr",
    seoTitle: "Lokale KI-Engines 2026: llama.cpp, MLX, vLLM und mehr",
    metaDescription: "Welche Engine für lokale KI passt? llama.cpp, Strata, Basalt, MLX, Splash, oMLX, vLLM und SGLang im Vergleich nach Hardware, Modellgröße und Einsatz.",
    intro: "Eine Engine für lokale KI ist das Programm, das das Modell lädt und die Antwort berechnet. Diese Seite erklärt acht davon, ihre Unterschiede und wann sich ein Wechsel lohnt. Anlass war ein Video von Bart Explains Local AI.",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "9 Min. Lesezeit",
    leadAnswerBlock: "**Beginnen Sie auf fast jedem Rechner mit llama.cpp oder auf einem Mac mit Apple Silicon mit MLX. Wechseln Sie erst, wenn Sie an eine konkrete Grenze stoßen: Das Modell passt nicht, die Antworten sind zu langsam oder mehrere Agenten warten in der Schlange.**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "Zusammenfassung",
        anchor: "#tldr"
      },
      {
        label: "Das Video ansehen",
        anchor: "#video"
      },
      {
        label: "Warum es mehr als eine Engine gibt",
        anchor: "#why"
      },
      {
        label: "Die acht Engines im Überblick",
        anchor: "#overview"
      },
      {
        label: "llama.cpp: der sichere Standard",
        anchor: "#llamacpp"
      },
      {
        label: "Strata: wenn das Modell nicht passt",
        anchor: "#strata"
      },
      {
        label: "Basalt: gebaut für Nvidia Blackwell",
        anchor: "#basalt"
      },
      {
        label: "MLX: die native Basis auf dem Mac",
        anchor: "#mlx"
      },
      {
        label: "Splash: schneller schreiben durch Vorausraten",
        anchor: "#splash"
      },
      {
        label: "oMLX: für Agenten im Dauerbetrieb",
        anchor: "#omlx"
      },
      {
        label: "vLLM und SGLang: Server-Engines für Nvidia",
        anchor: "#servers"
      },
      {
        label: "Messwerte aus dem Video und von den Projekten",
        anchor: "#numbers"
      },
      {
        label: "Welche Engine sollten Sie nutzen?",
        anchor: "#which"
      },
      {
        label: "Häufige Fragen",
        anchor: "#faq"
      },
      {
        label: "Quellen",
        anchor: "#sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Jede Engine für lokale KI löst eine andere Grenze: Hardware-Abdeckung, Speichergröße, ein bestimmter Chip, Schreibtempo oder viele Anfragen gleichzeitig."
          },
          {
            type: "plain-terms",
            text: "Die Chat-App ist das Armaturenbrett. Die Engine darunter erledigt die Arbeit und lässt sich oft ohne neue Hardware austauschen."
          }
        ],
        items: [
          "**Standard:** llama.cpp führt GGUF-Dateien unter Windows, Linux und macOS aus, mit oder ohne Grafikkarte.",
          "**Modell zu groß:** Strata lädt Teile von Mixture-of-Experts-Modellen laufend von der SSD.",
          "**Nvidia Blackwell:** Basalt ist nur für diese Chips gebaut.",
          "**Apple Silicon:** MLX ist die native Basis; Splash zielt auf Schreibtempo, oMLX auf Agenten.",
          "**Viele Anfragen:** vLLM und SGLang bedienen mehrere Nutzer oder Agenten auf Nvidia-Servern."
        ]
      },
      video: {
        id: "video",
        title: "Das Video ansehen",
        content: "[Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM) von Bart Explains Local AI (14 Minuten, Englisch) zeigt sechs Engines auf echten Geräten, dazu vLLM und SGLang.",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "Warum es mehr als eine Engine gibt",
        content: "Rechner bewegen Modelldaten auf unterschiedliche Weise. Nvidia-Karten nutzen CUDA, AMD-Karten einen eigenen Software-Stack, Apple Silicon teilt sich einen Speicher zwischen CPU und GPU, und ein Laptop ohne Grafikkarte rechnet mit CPU und RAM. Wer für eines davon optimiert, gibt bei den anderen etwas auf.\n\nApps wie LM Studio und Ollama sind vor allem die Oberfläche. Manche Engines lassen sich dort einbinden, andere kommen als eigene App oder lokaler Server."
      },
      overview: {
        id: "overview",
        title: "Die acht Engines im Überblick",
        columns: [
          "Engine",
          "Läuft auf",
          "Löst"
        ],
        rows: [
          {
            Engine: "llama.cpp",
            "Läuft auf": "Windows, Linux, macOS",
            "Löst": "Läuft fast überall"
          },
          {
            Engine: "Strata",
            "Läuft auf": "Windows, Linux, macOS",
            "Löst": "Modell größer als Speicher"
          },
          {
            Engine: "Basalt",
            "Läuft auf": "Nur Nvidia Blackwell",
            "Löst": "Tempo auf Blackwell"
          },
          {
            Engine: "MLX / MLX LM",
            "Läuft auf": "Apple Silicon",
            "Löst": "Native Mac-Leistung"
          },
          {
            Engine: "Splash",
            "Läuft auf": "Mac ab M3",
            "Löst": "Schnelleres Schreiben"
          },
          {
            Engine: "oMLX",
            "Läuft auf": "Apple Silicon, macOS 15+",
            "Löst": "Agenten und Wiederholungen"
          },
          {
            Engine: "vLLM",
            "Läuft auf": "Linux-Server",
            "Löst": "Viele Anfragen zugleich"
          },
          {
            Engine: "SGLang",
            "Läuft auf": "Linux-Server",
            "Löst": "Viele Anfragen zugleich"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp: der sichere Standard",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp) ist kostenlos, quelloffen und führt GGUF-Modelldateien aus. Auf Nvidia nutzt es CUDA, auf AMD die AMD-Backends, auf dem Mac Metal und ohne Grafikkarte die CPU.\n\nPasst ein Modell nicht in den Grafikspeicher, bleibt ein Teil auf der Karte und der Rest im Arbeitsspeicher. Die Antworten werden langsamer, aber das Modell lädt. Mehr unter [llama.cpp erklärt](/de/power-local-llm/llama-cpp-explained)."
      },
      strata: {
        id: "strata",
        title: "Strata: wenn das Modell nicht passt",
        content: "Ein Mixture-of-Experts-Modell ist in Spezialblöcke aufgeteilt, und jedes Wort braucht nur wenige davon. [Strata](https://github.com/Niko1221/Strata) nutzt das: Der Kern bleibt im Speicher, die benötigten Experten kommen von der SSD. Die SSD wird dabei nicht zu RAM.\n\nLaut Video antwortete so ein Modell mit 125 Milliarden Parametern auf einem Mac mini mit 16 GB, in einem früheren Test desselben Kanals. Strata bietet Installer für Windows, Linux und macOS. Siehe unseren [Strata-Test](/de/power-local-llm/strata-review).",
        note: "Das Video warnt: Manche Tempo-Einstellungen können Experten überspringen und die Antworten verschlechtern. Prüfen Sie vor einem Geschwindigkeits-Screenshot, ob die Einstellung verlustfrei ist."
      },
      basalt: {
        id: "basalt",
        title: "Basalt: gebaut für Nvidia Blackwell",
        content: "[Basalt](https://github.com/jesdga95/basalt) ist eine quelloffene Engine für Nvidia-Blackwell-GPUs unter Linux und Windows, auch für DGX Spark und RTX Spark. Sie benötigt CUDA 13. Sie führt eigene Modellpakete aus, etwa im Format NVFP4, und kann Experten-Gewichte im Arbeitsspeicher ablegen, der viel schneller erreichbar ist als eine SSD.\n\nFür ältere RTX- oder AMD-Karten ist sie nicht gedacht. Ein anderes Mac-Projekt trägt denselben Namen."
      },
      mlx: {
        id: "mlx",
        title: "MLX: die native Basis auf dem Mac",
        content: "Bei Apple Silicon teilen sich CPU und GPU einen Speicher, es wird also nichts hin- und herkopiert. Apple hat [MLX](https://github.com/ml-explore/mlx) für diese Bauweise entwickelt, [MLX LM](https://github.com/ml-explore/mlx-lm) führt damit Sprachmodelle aus.\n\nEine MLX-Version eines Modells ist eine konvertierte Datei, keine umbenannte GGUF. Läuft Ihre GGUF gut in llama.cpp, müssen Sie nichts neu laden. Siehe [MLX vs. Ollama vs. llama.cpp](/de/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)."
      },
      splash: {
        id: "splash",
        title: "Splash: schneller schreiben durch Vorausraten",
        content: "Normale Engines erzeugen ein Token nach dem anderen. Beim **Speculative Decoding** rät ein kleines Entwurfsmodell die nächsten Tokens, und das große Modell prüft sie in einem Durchgang. Falsche Vorschläge werden verworfen, die Prüfung schützt also die Qualität.\n\n[Splash](https://github.com/incoai/splash) kombiniert ein Zielmodell mit einem DFlash-2-Entwurfsmodell. Nötig sind ein Apple M3 oder neuer und macOS 26.4 oder neuer. Verwandt ist Multi-Token Prediction (MTP): Sie ist ins Modell selbst hineintrainiert und auch außerhalb des Macs verfügbar, etwa in llama.cpp.",
        note: "Raten hilft nicht bei jeder Eingabe. Im Video wurde die Antwort zu einem langen Dokument schneller, eine kreative Kurzgeschichte aber etwas langsamer."
      },
      omlx: {
        id: "omlx",
        title: "oMLX: für Agenten im Dauerbetrieb",
        content: "Rufen drei Coding-Agenten denselben Rechner auf, lässt eine Einzelnutzer-Engine sie warten. **Continuous Batching** startet eine neue Anfrage, sobald Platz ist. Ein einzelner Chat wird dadurch nicht schneller.\n\n[oMLX](https://github.com/jundot/omlx) bringt das für MLX-Modelle auf den Mac und speichert bereits verarbeiteten Prompt-Text im RAM und auf der SSD, damit Agenten denselben Projekt-Prompt nicht neu lesen. Strata streamt Modellgewichte von der SSD, oMLX speichert den Gesprächsverlauf zwischen. Mehr in unserem [oMLX-Test](/de/power-local-llm/omlx-review)."
      },
      servers: {
        id: "servers",
        title: "vLLM und SGLang: Server-Engines für Nvidia",
        content: "[vLLM](https://github.com/vllm-project/vllm) und [SGLang](https://github.com/sgl-project/sglang) sind quelloffene Serving-Engines, die GPUs mit vielen gleichzeitigen Anfragen auslasten. Sie lohnen sich für einen gemeinsam genutzten Bürorechner oder intensive Agentennutzung, weniger für eine einzelne Person.\n\nBeide werden vor allem unter Linux genutzt. vLLM läuft nicht nativ unter Windows; dort braucht es WSL2. Siehe [vLLM erklärt](/de/power-local-llm/vllm-explained) und [SGLang erklärt](/de/power-local-llm/sglang-explained)."
      },
      numbers: {
        id: "numbers",
        title: "Messwerte aus dem Video und von den Projekten",
        content: "Wir haben diese Tests nicht selbst durchgeführt. Modelle, Formate und Hardware unterscheiden sich je Zeile, vergleichen Sie also nur innerhalb einer Zeile.",
        columns: [
          "Test und Quelle",
          "Ergebnis"
        ],
        rows: [
          {
            "Test und Quelle": "Video: Mac Studio, erstes Wort",
            Ergebnis: "llama.cpp 39 s / Strata 16 s"
          },
          {
            "Test und Quelle": "Video: Mac Studio, Geschichte",
            Ergebnis: "26 / 47 Tokens pro s (llama.cpp / Strata)"
          },
          {
            "Test und Quelle": "Video: RTX Spark, 6,5k-Token-Prompt",
            Ergebnis: "3,5 s / 2,5 s / unter 1 s (llama.cpp / Strata / Basalt)"
          },
          {
            "Test und Quelle": "Splash-Anbieter, im Video zitiert",
            Ergebnis: "16 / 27 / 74 Tokens pro s (llama.cpp / MTP / Splash)"
          },
          {
            "Test und Quelle": "oMLX-Release 0.8.2, 245K im Cache",
            Ergebnis: "Erstes Wort: 16,4 s auf 2,9 s"
          }
        ],
        note: "Die RTX-Spark-Läufe nutzten unterschiedliche Modellformate. Der oMLX-Wert stammt aus den [Release-Notizen des Projekts](https://github.com/jundot/omlx/releases/tag/v0.8.2)."
      },
      which: {
        id: "which",
        title: "Welche Engine sollten Sie nutzen?",
        columns: [
          "Ihre Situation",
          "Beginnen Sie mit"
        ],
        rows: [
          {
            "Ihre Situation": "Beliebiger PC, erstes Modell",
            "Beginnen Sie mit": "llama.cpp"
          },
          {
            "Ihre Situation": "Mac, Modell passt in Speicher",
            "Beginnen Sie mit": "MLX oder llama.cpp mit GGUF"
          },
          {
            "Ihre Situation": "Modell größer als Speicher",
            "Beginnen Sie mit": "Strata"
          },
          {
            "Ihre Situation": "RTX-50-Karte oder DGX Spark",
            "Beginnen Sie mit": "Basalt"
          },
          {
            "Ihre Situation": "Mac ab M3, Schreiben zu langsam",
            "Beginnen Sie mit": "Splash"
          },
          {
            "Ihre Situation": "Mac für mehrere Agenten",
            "Beginnen Sie mit": "oMLX"
          },
          {
            "Ihre Situation": "Nvidia-Server, viele Nutzer",
            "Beginnen Sie mit": "vLLM oder SGLang"
          }
        ],
        note: "Sie können mehrere Engines auf demselben Rechner installieren. Bleiben Sie beim einfachen Standard, bis Sie an eine echte Grenze stoßen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Sind Ollama oder LM Studio Engines?",
            a: "Sie sind vor allem Apps rund um Engines. Laut Ollama nutzt es auf [Apple Silicon auch Apple MLX](https://ollama.com/blog/mlx) neben llama.cpp."
          },
          {
            q: "Ersetzt eine schnellere Engine ein Hardware-Upgrade?",
            a: "Manchmal. Sie kann die Wartezeit mit demselben Modell senken, schafft aber keinen zusätzlichen Speicher."
          },
          {
            q: "Muss ich Modelle beim Wechsel neu herunterladen?",
            a: "Das hängt vom Format ab. llama.cpp nutzt GGUF, MLX und Basalt brauchen eigene konvertierte Versionen."
          },
          {
            q: "Welche Engine ist die schnellste?",
            a: "Es gibt keinen Gesamtsieger. Testen Sie mit Ihrem Modell und Ihren typischen Eingaben."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Video: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)"
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-es.webp",
    title: "Motores de IA local 2026: llama.cpp, MLX, vLLM y más",
    seoTitle: "Motores de IA local 2026: llama.cpp, MLX, vLLM y más",
    metaDescription: "¿Qué motor de IA local usar? llama.cpp, Strata, Basalt, MLX, Splash, oMLX, vLLM y SGLang comparados por hardware, tamaño de modelo y tipo de uso.",
    intro: "Un motor de IA local es el programa que carga el modelo y calcula la respuesta. Esta página explica ocho, en qué se diferencian y cuándo conviene cambiar. Surgió a partir de un video de Bart Explains Local AI.",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "9 min de lectura",
    leadAnswerBlock: "**Empieza con llama.cpp en casi cualquier equipo, o con MLX en un Mac con Apple Silicon. Cambia solo cuando choques con un límite concreto: el modelo no cabe, las respuestas son lentas o varios agentes hacen cola.**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "Puntos clave",
        anchor: "#tldr"
      },
      {
        label: "Mira el video",
        anchor: "#video"
      },
      {
        label: "Por qué existe más de un motor",
        anchor: "#why"
      },
      {
        label: "Los ocho motores de un vistazo",
        anchor: "#overview"
      },
      {
        label: "llama.cpp: la opción segura",
        anchor: "#llamacpp"
      },
      {
        label: "Strata: cuando el modelo no cabe",
        anchor: "#strata"
      },
      {
        label: "Basalt: hecho para Nvidia Blackwell",
        anchor: "#basalt"
      },
      {
        label: "MLX: la base nativa en Mac",
        anchor: "#mlx"
      },
      {
        label: "Splash: escribir más rápido anticipando",
        anchor: "#splash"
      },
      {
        label: "oMLX: para agentes todo el día",
        anchor: "#omlx"
      },
      {
        label: "vLLM y SGLang: motores de servidor para Nvidia",
        anchor: "#servers"
      },
      {
        label: "Cifras de velocidad del video y de los proyectos",
        anchor: "#numbers"
      },
      {
        label: "¿Qué motor deberías usar?",
        anchor: "#which"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "#faq"
      },
      {
        label: "Fuentes",
        anchor: "#sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Cada motor de IA local resuelve un límite distinto: compatibilidad de hardware, tamaño de memoria, un chip concreto, velocidad de escritura o muchas peticiones a la vez."
          },
          {
            type: "plain-terms",
            text: "La app de chat es el panel de control. El motor que hay debajo hace el trabajo y a menudo puedes cambiarlo sin comprar hardware."
          }
        ],
        items: [
          "**Por defecto:** llama.cpp ejecuta archivos GGUF en Windows, Linux y Mac, con o sin tarjeta gráfica.",
          "**Modelo demasiado grande:** Strata transmite desde el SSD partes de modelos mixture-of-experts.",
          "**Nvidia Blackwell:** Basalt está creado solo para estos chips.",
          "**Apple Silicon:** MLX es la base nativa; Splash busca velocidad de escritura y oMLX agentes.",
          "**Muchas peticiones:** vLLM y SGLang atienden a varios usuarios o agentes en servidores Nvidia."
        ]
      },
      video: {
        id: "video",
        title: "Mira el video",
        content: "[Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM) de Bart Explains Local AI (14 minutos, en inglés) recorre seis motores en equipos reales, además de vLLM y SGLang.",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "Por qué existe más de un motor",
        content: "Los equipos mueven los datos del modelo de formas distintas. Las tarjetas Nvidia usan CUDA, las AMD su propia pila, Apple Silicon comparte una sola memoria entre CPU y GPU, y un portátil sin gráfica usa CPU y RAM. Optimizar para uno implica ceder en los demás.\n\nApps como LM Studio y Ollama son sobre todo la interfaz. Algunos motores se integran en ellas; otros vienen como app propia o servidor local."
      },
      overview: {
        id: "overview",
        title: "Los ocho motores de un vistazo",
        columns: [
          "Motor",
          "Funciona en",
          "Resuelve"
        ],
        rows: [
          {
            Motor: "llama.cpp",
            "Funciona en": "Windows, Linux, Mac",
            Resuelve: "Funciona casi en todas partes"
          },
          {
            Motor: "Strata",
            "Funciona en": "Windows, Linux, Mac",
            Resuelve: "Modelo mayor que la memoria"
          },
          {
            Motor: "Basalt",
            "Funciona en": "Solo Nvidia Blackwell",
            Resuelve: "Velocidad en Blackwell"
          },
          {
            Motor: "MLX / MLX LM",
            "Funciona en": "Apple Silicon",
            Resuelve: "Rendimiento nativo en Mac"
          },
          {
            Motor: "Splash",
            "Funciona en": "Mac M3 o posterior",
            Resuelve: "Escritura más rápida"
          },
          {
            Motor: "oMLX",
            "Funciona en": "Apple Silicon, macOS 15+",
            Resuelve: "Agentes y contexto repetido"
          },
          {
            Motor: "vLLM",
            "Funciona en": "Servidores Linux",
            Resuelve: "Muchas peticiones a la vez"
          },
          {
            Motor: "SGLang",
            "Funciona en": "Servidores Linux",
            Resuelve: "Muchas peticiones a la vez"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp: la opción segura",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp) es gratis, de código abierto y ejecuta modelos GGUF. Usa CUDA en Nvidia, sus backends de AMD en AMD, Metal en Mac y la CPU si no hay tarjeta gráfica.\n\nSi un modelo no cabe en la memoria gráfica, deja una parte en la tarjeta y el resto en la RAM. Las respuestas son más lentas, pero el modelo carga. Más en [llama.cpp explicado](/es/power-local-llm/llama-cpp-explained)."
      },
      strata: {
        id: "strata",
        title: "Strata: cuando el modelo no cabe",
        content: "Un modelo mixture-of-experts está dividido en bloques especializados y cada palabra necesita solo unos pocos. [Strata](https://github.com/Niko1221/Strata) lo aprovecha: mantiene el núcleo en memoria y lee del SSD los expertos necesarios. El SSD no se convierte en RAM.\n\nEl video cuenta que un modelo de 125.000 millones de parámetros respondió así en un Mac mini de 16 GB, en una prueba anterior del mismo canal. Strata ofrece instaladores para Windows, Linux y Mac. Consulta nuestro [análisis de Strata](/es/power-local-llm/strata-review).",
        note: "El video advierte que algunos ajustes de velocidad pueden omitir expertos y empeorar las respuestas. Antes de fiarte de una captura de velocidad, comprueba que el ajuste no tenga pérdidas."
      },
      basalt: {
        id: "basalt",
        title: "Basalt: hecho para Nvidia Blackwell",
        content: "[Basalt](https://github.com/jesdga95/basalt) es un motor de código abierto para GPU Nvidia Blackwell en Linux y Windows, incluidos DGX Spark y RTX Spark. Requiere CUDA 13. Ejecuta sus propios paquetes de modelos, por ejemplo en formato NVFP4, y puede guardar pesos de expertos en la RAM, mucho más rápida de alcanzar que un SSD.\n\nNo sirve para tarjetas RTX antiguas ni AMD. Hay otro proyecto para Mac con el mismo nombre."
      },
      mlx: {
        id: "mlx",
        title: "MLX: la base nativa en Mac",
        content: "En Apple Silicon, CPU y GPU comparten una misma memoria, así que no se copia nada entre ellas. Apple creó [MLX](https://github.com/ml-explore/mlx) para este diseño y [MLX LM](https://github.com/ml-explore/mlx-lm) ejecuta modelos de lenguaje con él.\n\nLa versión MLX de un modelo es un archivo convertido, no un GGUF renombrado. Si tu GGUF ya va bien en llama.cpp, no necesitas descargarlo otra vez. Ver [MLX frente a Ollama y llama.cpp](/es/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)."
      },
      splash: {
        id: "splash",
        title: "Splash: escribir más rápido anticipando",
        content: "Los motores normales generan un token cada vez. Con la **decodificación especulativa**, un modelo borrador pequeño adivina los siguientes tokens y el grande los comprueba en una sola pasada. Los errores se descartan, así que la comprobación protege la calidad.\n\n[Splash](https://github.com/incoai/splash) combina un modelo principal con un borrador DFlash 2. Necesita un Apple M3 o posterior y macOS 26.4 o posterior. Un método afín, la predicción multitoken (MTP), viene entrenado en el propio modelo y también existe fuera del Mac, por ejemplo en llama.cpp.",
        note: "Adivinar no ayuda con todos los prompts. En el video, el borrador aceleró una respuesta sobre un documento largo, pero ralentizó un poco un relato creativo."
      },
      omlx: {
        id: "omlx",
        title: "oMLX: para agentes todo el día",
        content: "Cuando tres agentes de programación llaman al mismo equipo, un motor para un solo usuario los pone en fila. El **procesamiento por lotes continuo** inicia cada petición en cuanto hay hueco. No acelera un chat individual.\n\n[oMLX](https://github.com/jundot/omlx) lo aporta a modelos MLX en Mac y guarda en RAM y SSD el texto ya procesado, para que los agentes no relean el mismo prompt del proyecto. Strata transmite pesos desde el SSD; oMLX guarda en caché el historial. Más en nuestro [análisis de oMLX](/es/power-local-llm/omlx-review)."
      },
      servers: {
        id: "servers",
        title: "vLLM y SGLang: motores de servidor para Nvidia",
        content: "[vLLM](https://github.com/vllm-project/vllm) y [SGLang](https://github.com/sgl-project/sglang) son motores de servicio de código abierto que mantienen ocupadas las GPU con muchas peticiones simultáneas. Tienen sentido en un equipo compartido de oficina o con muchos agentes, menos para una sola persona.\n\nAmbos se usan sobre todo en Linux. vLLM no funciona de forma nativa en Windows; allí se usa WSL2. Ver [vLLM explicado](/es/power-local-llm/vllm-explained) y [SGLang explicado](/es/power-local-llm/sglang-explained)."
      },
      numbers: {
        id: "numbers",
        title: "Cifras de velocidad del video y de los proyectos",
        content: "No hemos realizado estas pruebas. Modelos, formatos y hardware cambian entre filas, así que compara solo dentro de cada fila.",
        columns: [
          "Prueba y fuente",
          "Resultado"
        ],
        rows: [
          {
            "Prueba y fuente": "Video: Mac Studio, primera palabra",
            Resultado: "llama.cpp 39 s / Strata 16 s"
          },
          {
            "Prueba y fuente": "Video: Mac Studio, relato",
            Resultado: "26 / 47 tokens por s (llama.cpp / Strata)"
          },
          {
            "Prueba y fuente": "Video: RTX Spark, prompt de 6,5k tokens",
            Resultado: "3.5 s / 2.5 s / menos de 1 s (llama.cpp / Strata / Basalt)"
          },
          {
            "Prueba y fuente": "Creador de Splash, citado en el video",
            Resultado: "16 / 27 / 74 tokens por s (llama.cpp / MTP / Splash)"
          },
          {
            "Prueba y fuente": "Versión oMLX 0.8.2, 245K en caché",
            Resultado: "Primera palabra: de 16.4 s a 2.9 s"
          }
        ],
        note: "Las pruebas en RTX Spark usaron formatos de modelo distintos. El dato de oMLX viene de las [notas de la versión](https://github.com/jundot/omlx/releases/tag/v0.8.2)."
      },
      which: {
        id: "which",
        title: "¿Qué motor deberías usar?",
        columns: [
          "Tu situación",
          "Empieza con"
        ],
        rows: [
          {
            "Tu situación": "Cualquier PC, primer modelo",
            "Empieza con": "llama.cpp"
          },
          {
            "Tu situación": "Mac, el modelo cabe en memoria",
            "Empieza con": "MLX, o llama.cpp con GGUF"
          },
          {
            "Tu situación": "Modelo mayor que la memoria",
            "Empieza con": "Strata"
          },
          {
            "Tu situación": "Tarjeta RTX 50 o DGX Spark",
            "Empieza con": "Basalt"
          },
          {
            "Tu situación": "Mac M3+, escritura lenta",
            "Empieza con": "Splash"
          },
          {
            "Tu situación": "Mac con varios agentes",
            "Empieza con": "oMLX"
          },
          {
            "Tu situación": "Servidor Nvidia, muchos usuarios",
            "Empieza con": "vLLM o SGLang"
          }
        ],
        note: "Puedes instalar más de un motor en el mismo equipo. Mantén la opción sencilla hasta chocar con un límite real."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Ollama o LM Studio son motores?",
            a: "Son sobre todo apps alrededor de motores. Según Ollama, en Apple Silicon también usa [Apple MLX](https://ollama.com/blog/mlx) además de llama.cpp."
          },
          {
            q: "¿Un motor más rápido sustituye una mejora de hardware?",
            a: "A veces. Puede reducir la espera con el mismo modelo, pero no añade memoria."
          },
          {
            q: "¿Tengo que descargar mis modelos otra vez al cambiar?",
            a: "Depende del formato. llama.cpp usa GGUF, mientras que MLX y Basalt necesitan sus propias versiones convertidas."
          },
          {
            q: "¿Cuál es el motor más rápido?",
            a: "No hay un ganador único. Prueba con tu modelo y tus prompts habituales."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Video: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)"
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-fr.webp",
    title: "Moteurs d’IA locale 2026 : llama.cpp, MLX, vLLM et plus",
    seoTitle: "Moteurs d’IA locale 2026 : llama.cpp, MLX, vLLM et plus",
    metaDescription: "Quel moteur d’IA locale choisir ? llama.cpp, Strata, Basalt, MLX, Splash, oMLX, vLLM et SGLang comparés selon le matériel, le modèle et l’usage.",
    intro: "Un moteur d’IA locale est le programme qui charge le modèle et calcule la réponse. Cette page en présente huit, leurs différences et les cas où il vaut la peine de changer. Elle part d’une vidéo de Bart Explains Local AI.",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "8 min de lecture",
    leadAnswerBlock: "**Commencez par llama.cpp sur presque tout ordinateur, ou par MLX sur un Mac Apple Silicon. Ne changez qu’en butant sur une limite précise : le modèle ne tient pas, les réponses sont lentes ou plusieurs agents font la queue.**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "Points clés",
        anchor: "#tldr"
      },
      {
        label: "Regarder la vidéo",
        anchor: "#video"
      },
      {
        label: "Pourquoi il existe plusieurs moteurs",
        anchor: "#why"
      },
      {
        label: "Les huit moteurs en un coup d’œil",
        anchor: "#overview"
      },
      {
        label: "llama.cpp : le choix sûr",
        anchor: "#llamacpp"
      },
      {
        label: "Strata : quand le modèle ne tient pas",
        anchor: "#strata"
      },
      {
        label: "Basalt : conçu pour Nvidia Blackwell",
        anchor: "#basalt"
      },
      {
        label: "MLX : la base native sur Mac",
        anchor: "#mlx"
      },
      {
        label: "Splash : écrire plus vite en devinant",
        anchor: "#splash"
      },
      {
        label: "oMLX : pour les agents en continu",
        anchor: "#omlx"
      },
      {
        label: "vLLM et SGLang : moteurs serveur pour Nvidia",
        anchor: "#servers"
      },
      {
        label: "Chiffres de vitesse de la vidéo et des projets",
        anchor: "#numbers"
      },
      {
        label: "Quel moteur choisir ?",
        anchor: "#which"
      },
      {
        label: "Questions fréquentes",
        anchor: "#faq"
      },
      {
        label: "Sources",
        anchor: "#sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Chaque moteur d’IA locale lève une limite différente : matériel pris en charge, taille mémoire, puce précise, vitesse d’écriture ou nombreuses requêtes."
          },
          {
            type: "plain-terms",
            text: "L’application de chat est le tableau de bord. Le moteur en dessous fait le travail, et vous pouvez souvent en changer sans acheter de matériel."
          }
        ],
        items: [
          "**Par défaut :** llama.cpp lance des fichiers GGUF sous Windows, Linux et Mac, avec ou sans carte graphique.",
          "**Modèle trop gros :** Strata lit depuis le SSD des parties de modèles mixture-of-experts.",
          "**Nvidia Blackwell :** Basalt est conçu uniquement pour ces puces.",
          "**Apple Silicon :** MLX est la base native ; Splash vise la vitesse d’écriture, oMLX les agents.",
          "**Nombreuses requêtes :** vLLM et SGLang servent plusieurs utilisateurs ou agents sur serveurs Nvidia."
        ]
      },
      video: {
        id: "video",
        title: "Regarder la vidéo",
        content: "[Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM), par Bart Explains Local AI (14 minutes, en anglais), passe en revue six moteurs sur de vraies machines, plus vLLM et SGLang.",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "Pourquoi il existe plusieurs moteurs",
        content: "Les ordinateurs déplacent les données d’un modèle différemment. Les cartes Nvidia utilisent CUDA, les cartes AMD leur propre pile, Apple Silicon partage une mémoire entre CPU et GPU, et un portable sans carte graphique utilise CPU et RAM. Optimiser pour l’un coûte sur les autres.\n\nLM Studio et Ollama sont surtout l’interface. Certains moteurs s’y intègrent ; d’autres existent en application ou serveur local."
      },
      overview: {
        id: "overview",
        title: "Les huit moteurs en un coup d’œil",
        columns: [
          "Moteur",
          "Fonctionne sur",
          "Résout"
        ],
        rows: [
          {
            Moteur: "llama.cpp",
            "Fonctionne sur": "Windows, Linux, Mac",
            "Résout": "Fonctionne presque partout"
          },
          {
            Moteur: "Strata",
            "Fonctionne sur": "Windows, Linux, Mac",
            "Résout": "Modèle plus gros que la mémoire"
          },
          {
            Moteur: "Basalt",
            "Fonctionne sur": "Nvidia Blackwell seulement",
            "Résout": "Vitesse sur Blackwell"
          },
          {
            Moteur: "MLX / MLX LM",
            "Fonctionne sur": "Apple Silicon",
            "Résout": "Performance native sur Mac"
          },
          {
            Moteur: "Splash",
            "Fonctionne sur": "Mac M3 ou plus récent",
            "Résout": "Écriture plus rapide"
          },
          {
            Moteur: "oMLX",
            "Fonctionne sur": "Apple Silicon, macOS 15+",
            "Résout": "Agents et contexte répété"
          },
          {
            Moteur: "vLLM",
            "Fonctionne sur": "Serveurs Linux",
            "Résout": "Nombreuses requêtes"
          },
          {
            Moteur: "SGLang",
            "Fonctionne sur": "Serveurs Linux",
            "Résout": "Nombreuses requêtes"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp : le choix sûr",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp) est gratuit, open source et exécute des modèles GGUF. Il utilise CUDA sur Nvidia, ses backends AMD sur AMD, Metal sur Mac et le CPU sans carte graphique.\n\nSi un modèle ne tient pas dans la mémoire graphique, une partie reste sur la carte et le reste en RAM. Les réponses ralentissent, mais le modèle se charge. Voir [llama.cpp expliqué](/fr/power-local-llm/llama-cpp-explained)."
      },
      strata: {
        id: "strata",
        title: "Strata : quand le modèle ne tient pas",
        content: "Un modèle mixture-of-experts est découpé en blocs spécialisés, et chaque mot n’en sollicite que quelques-uns. [Strata](https://github.com/Niko1221/Strata) en profite : le cœur reste en mémoire et les experts utiles sont lus sur le SSD. Le SSD ne devient pas de la RAM.\n\nSelon la vidéo, un modèle de 125 milliards de paramètres a ainsi répondu sur un Mac mini de 16 Go, lors d’un test antérieur de la même chaîne. Strata propose des installateurs Windows, Linux et Mac. Voir notre [test de Strata](/fr/power-local-llm/strata-review).",
        note: "La vidéo avertit que certains réglages de vitesse peuvent sauter des experts et dégrader les réponses. Avant de croire une capture de vitesse, vérifiez que le réglage est sans perte."
      },
      basalt: {
        id: "basalt",
        title: "Basalt : conçu pour Nvidia Blackwell",
        content: "[Basalt](https://github.com/jesdga95/basalt) est un moteur open source pour les GPU Nvidia Blackwell sous Linux et Windows, y compris DGX Spark et RTX Spark. Il exige CUDA 13. Il exécute ses propres paquets de modèles, par exemple au format NVFP4, et peut placer des poids d’experts en RAM, bien plus rapide à atteindre qu’un SSD.\n\nIl ne convient pas aux anciennes cartes RTX ni aux cartes AMD. Un projet Mac distinct porte le même nom."
      },
      mlx: {
        id: "mlx",
        title: "MLX : la base native sur Mac",
        content: "Sur Apple Silicon, CPU et GPU partagent la même mémoire : rien n’est recopié entre eux. Apple a créé [MLX](https://github.com/ml-explore/mlx) pour cette architecture, et [MLX LM](https://github.com/ml-explore/mlx-lm) exécute des modèles de langage avec.\n\nLa version MLX d’un modèle est un fichier converti, pas un GGUF renommé. Si votre GGUF fonctionne bien dans llama.cpp, inutile de le retélécharger. Voir [MLX, Ollama et llama.cpp comparés](/fr/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)."
      },
      splash: {
        id: "splash",
        title: "Splash : écrire plus vite en devinant",
        content: "Un moteur classique produit un token à la fois. Avec le **décodage spéculatif**, un petit modèle brouillon devine les tokens suivants et le grand modèle les vérifie en une passe. Les erreurs sont rejetées : la vérification protège la qualité.\n\n[Splash](https://github.com/incoai/splash) associe un modèle cible à un brouillon DFlash 2. Il faut un Apple M3 ou plus récent et macOS 26.4 ou plus récent. Une méthode voisine, la prédiction multi-token (MTP), est intégrée au modèle lui-même et existe aussi hors Mac, par exemple dans llama.cpp.",
        note: "Deviner n’aide pas tous les prompts. Dans la vidéo, le brouillon a accéléré une réponse sur un long document, mais légèrement ralenti une nouvelle créative."
      },
      omlx: {
        id: "omlx",
        title: "oMLX : pour les agents en continu",
        content: "Quand trois agents de code appellent la même machine, un moteur mono-utilisateur les met en file. Le **batching continu** démarre une requête dès qu’il y a de la place. Il n’accélère pas un chat isolé.\n\n[oMLX](https://github.com/jundot/omlx) l’apporte aux modèles MLX sur Mac et conserve en RAM et sur SSD le texte déjà traité, pour que les agents ne relisent pas le même prompt de projet. Strata lit les poids depuis le SSD ; oMLX met en cache l’historique. Voir notre [test d’oMLX](/fr/power-local-llm/omlx-review)."
      },
      servers: {
        id: "servers",
        title: "vLLM et SGLang : moteurs serveur pour Nvidia",
        content: "[vLLM](https://github.com/vllm-project/vllm) et [SGLang](https://github.com/sgl-project/sglang) sont des moteurs de service open source qui occupent les GPU avec de nombreuses requêtes simultanées. Ils ont du sens pour une machine de bureau partagée ou beaucoup d’agents, moins pour une seule personne.\n\nLes deux s’utilisent surtout sous Linux. vLLM ne tourne pas nativement sous Windows ; il faut WSL2. Voir [vLLM expliqué](/fr/power-local-llm/vllm-explained) et [SGLang expliqué](/fr/power-local-llm/sglang-explained)."
      },
      numbers: {
        id: "numbers",
        title: "Chiffres de vitesse de la vidéo et des projets",
        content: "Nous n’avons pas réalisé ces tests. Modèles, formats et matériel diffèrent d’une ligne à l’autre : comparez seulement à l’intérieur d’une ligne.",
        columns: [
          "Test et source",
          "Résultat"
        ],
        rows: [
          {
            "Test et source": "Vidéo : Mac Studio, premier mot",
            "Résultat": "llama.cpp 39 s / Strata 16 s"
          },
          {
            "Test et source": "Vidéo : Mac Studio, nouvelle",
            "Résultat": "26 / 47 tokens par s (llama.cpp / Strata)"
          },
          {
            "Test et source": "Vidéo : RTX Spark, prompt de 6,5k tokens",
            "Résultat": "3.5 s / 2.5 s / moins de 1 s (llama.cpp / Strata / Basalt)"
          },
          {
            "Test et source": "Éditeur de Splash, cité dans la vidéo",
            "Résultat": "16 / 27 / 74 tokens par s (llama.cpp / MTP / Splash)"
          },
          {
            "Test et source": "oMLX 0.8.2, 245K en cache",
            "Résultat": "Premier mot : de 16.4 s à 2.9 s"
          }
        ],
        note: "Les essais sur RTX Spark utilisaient des formats de modèle différents. Le chiffre oMLX vient des [notes de version](https://github.com/jundot/omlx/releases/tag/v0.8.2)."
      },
      which: {
        id: "which",
        title: "Quel moteur choisir ?",
        columns: [
          "Votre situation",
          "Commencez par"
        ],
        rows: [
          {
            "Votre situation": "Tout PC, premier modèle",
            "Commencez par": "llama.cpp"
          },
          {
            "Votre situation": "Mac, le modèle tient en mémoire",
            "Commencez par": "MLX, ou llama.cpp avec GGUF"
          },
          {
            "Votre situation": "Modèle plus gros que la mémoire",
            "Commencez par": "Strata"
          },
          {
            "Votre situation": "Carte RTX 50 ou DGX Spark",
            "Commencez par": "Basalt"
          },
          {
            "Votre situation": "Mac M3+, écriture trop lente",
            "Commencez par": "Splash"
          },
          {
            "Votre situation": "Mac avec plusieurs agents",
            "Commencez par": "oMLX"
          },
          {
            "Votre situation": "Serveur Nvidia, beaucoup d’usagers",
            "Commencez par": "vLLM ou SGLang"
          }
        ],
        note: "Vous pouvez installer plusieurs moteurs sur la même machine. Gardez le choix simple jusqu’à buter sur une vraie limite."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Ollama ou LM Studio sont-ils des moteurs ?",
            a: "Ce sont surtout des applications autour de moteurs. Selon Ollama, il utilise aussi [Apple MLX sur Apple Silicon](https://ollama.com/blog/mlx) en plus de llama.cpp."
          },
          {
            q: "Un moteur plus rapide remplace-t-il un nouveau matériel ?",
            a: "Parfois. Il peut réduire l’attente avec le même modèle, mais n’ajoute pas de mémoire."
          },
          {
            q: "Faut-il retélécharger les modèles en changeant ?",
            a: "Cela dépend du format. llama.cpp utilise GGUF ; MLX et Basalt exigent leurs propres versions converties."
          },
          {
            q: "Quel moteur est le plus rapide ?",
            a: "Aucun ne gagne partout. Testez avec votre modèle et vos prompts habituels."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Vidéo: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)"
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-ja.webp",
    title: "ローカルAIエンジン2026：llama.cpp・MLXほか",
    seoTitle: "ローカルAIエンジン2026：llama.cpp・MLXほか",
    metaDescription: "ローカルAIはどのエンジンを使うべきか。llama.cpp、Strata、Basalt、MLX、Splash、oMLX、vLLM、SGLangを、ハードウェア、モデルの大きさ、用途で比較します。",
    intro: "ローカルAIエンジンは、モデルを読み込んで回答を計算するプログラムです。このページでは8つのエンジンの違いと、切り替えるべき場面を説明します。Bart Explains Local AIの動画をきっかけにまとめました。",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "8分で読める",
    leadAnswerBlock: "**ほとんどのPCではllama.cpp、Apple Silicon MacではMLXから始めます。モデルが入らない、回答が遅い、複数のエージェントが順番待ちになる、といった具体的な壁に当たったら切り替えます。**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "重要ポイント",
        anchor: "#tldr"
      },
      {
        label: "動画を見る",
        anchor: "#video"
      },
      {
        label: "エンジンが複数ある理由",
        anchor: "#why"
      },
      {
        label: "8つのエンジン一覧",
        anchor: "#overview"
      },
      {
        label: "llama.cpp：安全な標準",
        anchor: "#llamacpp"
      },
      {
        label: "Strata：モデルが入らないとき",
        anchor: "#strata"
      },
      {
        label: "Basalt：Nvidia Blackwell専用",
        anchor: "#basalt"
      },
      {
        label: "MLX：Macの標準的な土台",
        anchor: "#mlx"
      },
      {
        label: "Splash：先読みで生成を高速化",
        anchor: "#splash"
      },
      {
        label: "oMLX：常時動くエージェント向け",
        anchor: "#omlx"
      },
      {
        label: "vLLMとSGLang：Nvidia向けサーバーエンジン",
        anchor: "#servers"
      },
      {
        label: "動画と各プロジェクトの速度データ",
        anchor: "#numbers"
      },
      {
        label: "どのエンジンを使うべきか",
        anchor: "#which"
      },
      {
        label: "よくある質問",
        anchor: "#faq"
      },
      {
        label: "参考資料",
        anchor: "#sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ローカルAIエンジンは、対応ハードウェア、メモリ容量、特定のチップ、生成速度、同時リクエストという別々の壁を解決します。"
          },
          {
            type: "plain-terms",
            text: "チャットアプリは操作画面です。実際に働くのは下のエンジンで、多くの場合、ハードウェアを買い足さずに交換できます。"
          }
        ],
        items: [
          "**標準：** llama.cppはWindows、Linux、MacでGGUFを実行し、GPUがなくても動きます。",
          "**モデルが大きすぎる：** StrataはMoEモデルの一部をSSDから読み出します。",
          "**Nvidia Blackwell：** Basaltはこの世代専用です。",
          "**Apple Silicon：** MLXが土台、Splashは生成速度、oMLXはエージェント向けです。",
          "**多数のリクエスト：** vLLMとSGLangはNvidiaサーバーで複数の利用者やエージェントを処理します。"
        ]
      },
      video: {
        id: "video",
        title: "動画を見る",
        content: "Bart Explains Local AIの[Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)（14分、英語）は、6つのエンジンを実機で紹介し、vLLMとSGLangにも触れています。",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "エンジンが複数ある理由",
        content: "コンピューターによってモデルのデータの動かし方が違います。NvidiaはCUDA、AMDは独自のスタック、Apple SiliconはCPUとGPUでメモリを共有し、GPUのないノートPCはCPUとRAMを使います。一つに最適化すると、他では不利になります。\n\nLM StudioやOllamaは主に操作画面です。そこに組み込めるエンジンもあれば、独自アプリやローカルサーバーとして提供されるものもあります。"
      },
      overview: {
        id: "overview",
        title: "8つのエンジン一覧",
        columns: [
          "エンジン",
          "動作環境",
          "解決すること"
        ],
        rows: [
          {
            "エンジン": "llama.cpp",
            "動作環境": "Windows・Linux・Mac",
            "解決すること": "ほぼどこでも動く"
          },
          {
            "エンジン": "Strata",
            "動作環境": "Windows・Linux・Mac",
            "解決すること": "メモリより大きいモデル"
          },
          {
            "エンジン": "Basalt",
            "動作環境": "Nvidia Blackwellのみ",
            "解決すること": "Blackwellでの速度"
          },
          {
            "エンジン": "MLX / MLX LM",
            "動作環境": "Apple Silicon",
            "解決すること": "Macのネイティブ性能"
          },
          {
            "エンジン": "Splash",
            "動作環境": "M3以降のMac",
            "解決すること": "生成の高速化"
          },
          {
            "エンジン": "oMLX",
            "動作環境": "Apple Silicon、macOS 15以降",
            "解決すること": "エージェントと繰り返し文脈"
          },
          {
            "エンジン": "vLLM",
            "動作環境": "Linuxサーバー",
            "解決すること": "多数の同時リクエスト"
          },
          {
            "エンジン": "SGLang",
            "動作環境": "Linuxサーバー",
            "解決すること": "多数の同時リクエスト"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp：安全な標準",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp)は無料のオープンソースで、GGUFモデルを実行します。NvidiaではCUDA、AMDではAMD向けバックエンド、MacではMetal、GPUがなければCPUを使います。\n\nモデルがVRAMに入らない場合は、一部をGPUに、残りをRAMに置きます。遅くはなりますが読み込めます。詳しくは[llama.cppの解説](/ja/power-local-llm/llama-cpp-explained)をご覧ください。"
      },
      strata: {
        id: "strata",
        title: "Strata：モデルが入らないとき",
        content: "MoE（mixture-of-experts）モデルは専門ブロックに分かれていて、1語の生成に使うのは一部だけです。[Strata](https://github.com/Niko1221/Strata)はこれを利用し、中核部分をメモリに置き、必要なエキスパートをSSDから読みます。SSDがRAMになるわけではありません。\n\n動画によると、同じチャンネルの以前のテストで、1250億パラメータのモデルが16 GBのMac miniで応答しました。StrataはWindows、Linux、Mac向けのインストーラーを提供しています。[Strataのレビュー](/ja/power-local-llm/strata-review)もご覧ください。",
        note: "動画は、一部の高速化設定がエキスパートを省略して回答の質を下げることがあると注意しています。速度の画像を信じる前に、ロスのない設定か確認してください。"
      },
      basalt: {
        id: "basalt",
        title: "Basalt：Nvidia Blackwell専用",
        content: "[Basalt](https://github.com/jesdga95/basalt)は、LinuxとWindowsのNvidia Blackwell GPU向けオープンソースエンジンで、DGX SparkとRTX Sparkにも対応します。CUDA 13が必要です。NVFP4などの専用モデルパックを実行し、エキスパートの重みをSSDよりずっと速いRAMに置けます。\n\n古いRTXやAMDのカードは対象外です。Mac向けの同名の別プロジェクトがあります。"
      },
      mlx: {
        id: "mlx",
        title: "MLX：Macの標準的な土台",
        content: "Apple SiliconではCPUとGPUがメモリを共有するため、データをコピーする必要がありません。Appleはこの設計向けに[MLX](https://github.com/ml-explore/mlx)を作り、[MLX LM](https://github.com/ml-explore/mlx-lm)で言語モデルを実行できます。\n\nMLX版のモデルは変換されたファイルで、GGUFの名前を変えたものではありません。GGUFがllama.cppで問題なく動いていれば、ダウンロードし直す必要はありません。[MLX・Ollama・llama.cppの比較](/ja/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)もご覧ください。"
      },
      splash: {
        id: "splash",
        title: "Splash：先読みで生成を高速化",
        content: "通常のエンジンは1トークンずつ生成します。**speculative decoding**では、小さなドラフトモデルが先の数トークンを予測し、大きなモデルが一度にまとめて検証します。外れた予測は捨てるため、品質は検証で守られます。\n\n[Splash](https://github.com/incoai/splash)は本体モデルとDFlash 2ドラフターを組み合わせます。Apple M3以降とmacOS 26.4以降が必要です。近い手法のmulti-token prediction（MTP）はモデル自体に学習させるもので、llama.cppなどMac以外でも使えます。",
        note: "予測がどのプロンプトでも効くわけではありません。動画では、長い文書への回答は速くなりましたが、創作の短編は少し遅くなりました。"
      },
      omlx: {
        id: "omlx",
        title: "oMLX：常時動くエージェント向け",
        content: "3つのコーディングエージェントが同じマシンを呼ぶと、単一利用者向けのエンジンでは順番待ちになります。**continuous batching**は空きができ次第、次のリクエストを始めます。1人のチャットが速くなるわけではありません。\n\n[oMLX](https://github.com/jundot/omlx)はこれをMac上のMLXモデルに提供し、処理済みのプロンプトをRAMとSSDに保存するので、エージェントは同じプロジェクトの説明を読み直さずに済みます。StrataはモデルをSSDから読み、oMLXは会話履歴をキャッシュします。[oMLXのレビュー](/ja/power-local-llm/omlx-review)もご覧ください。"
      },
      servers: {
        id: "servers",
        title: "vLLMとSGLang：Nvidia向けサーバーエンジン",
        content: "[vLLM](https://github.com/vllm-project/vllm)と[SGLang](https://github.com/sgl-project/sglang)は、多数の同時リクエストでGPUを使い切るオープンソースのサービングエンジンです。オフィスの共有マシンや大量のエージェントには向きますが、1人のチャットには必要性が低めです。\n\nどちらも主にLinuxで使われます。vLLMはWindowsにネイティブ対応していないため、WSL2を使います。[vLLMの解説](/ja/power-local-llm/vllm-explained)と[SGLangの解説](/ja/power-local-llm/sglang-explained)もご覧ください。"
      },
      numbers: {
        id: "numbers",
        title: "動画と各プロジェクトの速度データ",
        content: "これらのテストは当サイトが実施したものではありません。行ごとにモデル、形式、ハードウェアが違うため、比較は同じ行の中だけにしてください。",
        columns: [
          "テストと出典",
          "結果"
        ],
        rows: [
          {
            "テストと出典": "動画：Mac Studio、最初の1語",
            "結果": "llama.cpp 39秒 / Strata 16秒"
          },
          {
            "テストと出典": "動画：Mac Studio、短編の生成",
            "結果": "26 / 47トークン毎秒（llama.cpp / Strata）"
          },
          {
            "テストと出典": "動画：RTX Spark、6.5kトークン入力",
            "結果": "3.5秒 / 2.5秒 / 1秒未満（llama.cpp / Strata / Basalt）"
          },
          {
            "テストと出典": "Splash開発元（動画内で引用）",
            "結果": "16 / 27 / 74トークン毎秒（llama.cpp / MTP / Splash）"
          },
          {
            "テストと出典": "oMLX 0.8.2、245Kをキャッシュ",
            "結果": "最初の1語：16.4秒から2.9秒"
          }
        ],
        note: "RTX Sparkのテストはモデル形式が異なります。oMLXの数値は[リリースノート](https://github.com/jundot/omlx/releases/tag/v0.8.2)によるもので。"
      },
      which: {
        id: "which",
        title: "どのエンジンを使うべきか",
        columns: [
          "状況",
          "まず使うもの"
        ],
        rows: [
          {
            "状況": "どのPCでも、最初のモデル",
            "まず使うもの": "llama.cpp"
          },
          {
            "状況": "Macでモデルがメモリに入る",
            "まず使うもの": "MLX、またはllama.cppとGGUF"
          },
          {
            "状況": "モデルがメモリより大きい",
            "まず使うもの": "Strata"
          },
          {
            "状況": "RTX 50系やDGX Spark",
            "まず使うもの": "Basalt"
          },
          {
            "状況": "M3以降で生成が遅い",
            "まず使うもの": "Splash"
          },
          {
            "状況": "複数エージェントを動かすMac",
            "まず使うもの": "oMLX"
          },
          {
            "状況": "利用者の多いNvidiaサーバー",
            "まず使うもの": "vLLMまたはSGLang"
          }
        ],
        note: "同じマシンに複数のエンジンを入れられます。実際の限界に当たるまでは、簡単な標準のままで十分です。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "OllamaやLM Studioはエンジンですか？",
            a: "主にエンジンを使うアプリです。Ollamaによると、llama.cppに加えて[Apple SiliconではApple MLX](https://ollama.com/blog/mlx)も使います。"
          },
          {
            q: "速いエンジンはハードウェアの買い替えの代わりになりますか？",
            a: "場合によります。同じモデルで待ち時間を減らせますが、メモリは増えません。"
          },
          {
            q: "切り替えるとモデルを再ダウンロードする必要がありますか？",
            a: "形式によります。llama.cppはGGUFを使い、MLXとBasaltには専用の変換版が必要です。"
          },
          {
            q: "一番速いエンジンはどれですか？",
            a: "万能の勝者はありません。自分のモデルと普段のプロンプトで試してください。"
          }
        ]
      },
      sources: {
        id: "sources",
        title: "参考資料",
        items: [
          "[動画: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-zh.webp",
    title: "本地AI引擎2026：llama.cpp、MLX、vLLM怎么选",
    seoTitle: "本地AI引擎2026：llama.cpp、MLX、vLLM怎么选",
    metaDescription: "本地AI该用哪个引擎？按硬件、模型大小和使用场景对比llama.cpp、Strata、Basalt、MLX、Splash、oMLX、vLLM和SGLang，说明各自解决什么问题、何时切换。",
    intro: "本地AI引擎是真正加载模型并计算回答的程序。本页介绍八种引擎的区别，以及什么时候值得切换。内容起因是 Bart Explains Local AI 的一段视频。",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "阅读约8分钟",
    leadAnswerBlock: "**几乎任何电脑都可以从 llama.cpp 开始，Apple Silicon Mac 则从 MLX 开始。只有遇到具体瓶颈时才切换：模型装不下、回答太慢，或多个代理在排队。**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "核心要点",
        anchor: "#tldr"
      },
      {
        label: "观看视频",
        anchor: "#video"
      },
      {
        label: "为什么不止一种引擎",
        anchor: "#why"
      },
      {
        label: "八种引擎一览",
        anchor: "#overview"
      },
      {
        label: "llama.cpp：稳妥的默认选择",
        anchor: "#llamacpp"
      },
      {
        label: "Strata：模型装不下时",
        anchor: "#strata"
      },
      {
        label: "Basalt：专为 Nvidia Blackwell 打造",
        anchor: "#basalt"
      },
      {
        label: "MLX：Mac 上的原生基础",
        anchor: "#mlx"
      },
      {
        label: "Splash：提前猜测让生成更快",
        anchor: "#splash"
      },
      {
        label: "oMLX：适合全天运行的代理",
        anchor: "#omlx"
      },
      {
        label: "vLLM 与 SGLang：Nvidia 服务端引擎",
        anchor: "#servers"
      },
      {
        label: "视频和各项目给出的速度数据",
        anchor: "#numbers"
      },
      {
        label: "应该用哪个引擎？",
        anchor: "#which"
      },
      {
        label: "常见问题",
        anchor: "#faq"
      },
      {
        label: "参考资料",
        anchor: "#sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "每种本地AI引擎解决不同的瓶颈：硬件兼容、内存容量、特定芯片、生成速度或大量并发请求。"
          },
          {
            type: "plain-terms",
            text: "聊天应用只是仪表盘，下面的引擎才是干活的部分，而且往往不用买新硬件就能更换。"
          }
        ],
        items: [
          "**默认选择：** llama.cpp 在 Windows、Linux 和 Mac 上运行 GGUF 文件，有没有显卡都行。",
          "**模型太大：** Strata 从 SSD 读取 MoE 模型的部分权重。",
          "**Nvidia Blackwell：** Basalt 只为这类芯片打造。",
          "**Apple Silicon：** MLX 是原生基础，Splash 追求生成速度，oMLX 面向代理。",
          "**大量请求：** vLLM 和 SGLang 在 Nvidia 服务器上服务多个用户或代理。"
        ]
      },
      video: {
        id: "video",
        title: "观看视频",
        content: "Bart Explains Local AI 的[Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)（14分钟，英语）在真实设备上演示六种引擎，并介绍 vLLM 和 SGLang。",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "为什么不止一种引擎",
        content: "不同电脑搬运模型数据的方式不同。Nvidia 显卡用 CUDA，AMD 显卡用自己的软件栈，Apple Silicon 让 CPU 和 GPU 共享内存，没有独显的笔记本只能用 CPU 和内存。为其中一种优化，就会在别处让步。\n\nLM Studio 和 Ollama 主要是前端界面。有些引擎可以接入它们，另一些以独立应用或本地服务器形式提供。"
      },
      overview: {
        id: "overview",
        title: "八种引擎一览",
        columns: [
          "引擎",
          "运行环境",
          "解决的问题"
        ],
        rows: [
          {
            "引擎": "llama.cpp",
            "运行环境": "Windows、Linux、Mac",
            "解决的问题": "几乎哪里都能跑"
          },
          {
            "引擎": "Strata",
            "运行环境": "Windows、Linux、Mac",
            "解决的问题": "模型比内存大"
          },
          {
            "引擎": "Basalt",
            "运行环境": "仅 Nvidia Blackwell",
            "解决的问题": "Blackwell 上的速度"
          },
          {
            "引擎": "MLX / MLX LM",
            "运行环境": "Apple Silicon",
            "解决的问题": "Mac 原生性能"
          },
          {
            "引擎": "Splash",
            "运行环境": "M3 及以上 Mac",
            "解决的问题": "生成更快"
          },
          {
            "引擎": "oMLX",
            "运行环境": "Apple Silicon，macOS 15+",
            "解决的问题": "代理与重复上下文"
          },
          {
            "引擎": "vLLM",
            "运行环境": "Linux 服务器",
            "解决的问题": "大量并发请求"
          },
          {
            "引擎": "SGLang",
            "运行环境": "Linux 服务器",
            "解决的问题": "大量并发请求"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp：稳妥的默认选择",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp) 免费开源，运行 GGUF 模型文件。在 Nvidia 上用 CUDA，在 AMD 上用 AMD 后端，在 Mac 上用 Metal，没有显卡时用 CPU。\n\n如果模型装不进显存，它会把一部分放在显卡上，其余放在内存中。回答会变慢，但模型能加载。详见 [llama.cpp 详解](/zh/power-local-llm/llama-cpp-explained)。"
      },
      strata: {
        id: "strata",
        title: "Strata：模型装不下时",
        content: "MoE（专家混合）模型分成多个专门模块，生成每个词只用到其中少数几个。[Strata](https://github.com/Niko1221/Strata) 利用这一点：核心部分留在内存，需要的专家权重从 SSD 读取。SSD 并没有变成内存。\n\n视频称，在该频道此前的一次测试中，一个1250亿参数的模型以这种方式在16 GB的 Mac mini 上给出了回答。Strata 提供 Windows、Linux 和 Mac 安装包。参见我们的 [Strata 评测](/zh/power-local-llm/strata-review)。",
        note: "视频提醒，有些提速设置会跳过专家模块，使回答质量下降。相信速度截图之前，先确认该设置是否无损。"
      },
      basalt: {
        id: "basalt",
        title: "Basalt：专为 Nvidia Blackwell 打造",
        content: "[Basalt](https://github.com/jesdga95/basalt) 是面向 Linux 和 Windows 上 Nvidia Blackwell GPU 的开源引擎，也支持 DGX Spark 和 RTX Spark。需要 CUDA 13。它运行自己的模型包（例如 NVFP4 格式），并可把专家权重放在内存里，访问速度远快于 SSD。\n\n它不适用于旧款 RTX 或 AMD 显卡。另有一个同名的 Mac 项目，请注意区分。"
      },
      mlx: {
        id: "mlx",
        title: "MLX：Mac 上的原生基础",
        content: "在 Apple Silicon 上，CPU 和 GPU 共享同一块内存，无需在两者之间复制数据。苹果为这种架构开发了 [MLX](https://github.com/ml-explore/mlx)，[MLX LM](https://github.com/ml-explore/mlx-lm) 用它运行语言模型。\n\nMLX 版模型是经过转换的文件，不是改了名的 GGUF。如果你的 GGUF 在 llama.cpp 上运行良好，就不必重新下载。参见 [MLX、Ollama 与 llama.cpp 对比](/zh/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)。"
      },
      splash: {
        id: "splash",
        title: "Splash：提前猜测让生成更快",
        content: "普通引擎一次生成一个 token。**推测解码**让一个小的草稿模型先猜后面几个 token，再由大模型一次性核对。猜错的部分丢弃，所以核对步骤保证了质量。\n\n[Splash](https://github.com/incoai/splash) 把目标模型与 DFlash 2 草稿模型配对，需要 Apple M3 或更新芯片以及 macOS 26.4 或更高版本。相近的方法 MTP（多 token 预测）是直接训练进模型里的，在 Mac 之外也能用，例如 llama.cpp。",
        note: "猜测并非对所有提示都有帮助。视频中，长文档问答因此变快，创意短篇反而略慢。"
      },
      omlx: {
        id: "omlx",
        title: "oMLX：适合全天运行的代理",
        content: "当三个编程代理同时调用一台机器时，单用户引擎会让它们排队。**连续批处理**一有空位就启动新请求，但不会让单人聊天变快。\n\n[oMLX](https://github.com/jundot/omlx) 为 Mac 上的 MLX 模型提供这一能力，并把处理过的提示文本保存在内存和 SSD 中，代理无需反复读取同一段项目说明。Strata 从 SSD 流式读取模型权重，oMLX 缓存的是对话历史。参见我们的 [oMLX 评测](/zh/power-local-llm/omlx-review)。"
      },
      servers: {
        id: "servers",
        title: "vLLM 与 SGLang：Nvidia 服务端引擎",
        content: "[vLLM](https://github.com/vllm-project/vllm) 和 [SGLang](https://github.com/sgl-project/sglang) 是开源服务引擎，用大量并发请求让 GPU 保持忙碌。适合办公室共享主机或大量代理，单人聊天意义较小。\n\n两者主要在 Linux 上使用。vLLM 不原生支持 Windows，需要通过 WSL2。参见 [vLLM 详解](/zh/power-local-llm/vllm-explained)和 [SGLang 详解](/zh/power-local-llm/sglang-explained)。"
      },
      numbers: {
        id: "numbers",
        title: "视频和各项目给出的速度数据",
        content: "这些测试并非我们所做。各行的模型、格式和硬件不同，请只在同一行内比较。",
        columns: [
          "测试与来源",
          "结果"
        ],
        rows: [
          {
            "测试与来源": "视频：Mac Studio，首个词",
            "结果": "llama.cpp 39秒 / Strata 16秒"
          },
          {
            "测试与来源": "视频：Mac Studio，写短篇",
            "结果": "每秒26 / 47个 token（llama.cpp / Strata）"
          },
          {
            "测试与来源": "视频：RTX Spark，6.5k token 提示",
            "结果": "3.5秒 / 2.5秒 / 不到1秒（llama.cpp / Strata / Basalt）"
          },
          {
            "测试与来源": "Splash 开发方数据（视频引用）",
            "结果": "每秒16 / 27 / 74个 token（llama.cpp / MTP / Splash）"
          },
          {
            "测试与来源": "oMLX 0.8.2，245K 缓存",
            "结果": "首个词：16.4秒降至2.9秒"
          }
        ],
        note: "RTX Spark 的几次测试使用了不同的模型格式。oMLX 数据来自[项目发布说明](https://github.com/jundot/omlx/releases/tag/v0.8.2)。"
      },
      which: {
        id: "which",
        title: "应该用哪个引擎？",
        columns: [
          "你的情况",
          "建议从这里开始"
        ],
        rows: [
          {
            "你的情况": "任意电脑，第一个模型",
            "建议从这里开始": "llama.cpp"
          },
          {
            "你的情况": "Mac，模型装得进内存",
            "建议从这里开始": "MLX，或 llama.cpp 加 GGUF"
          },
          {
            "你的情况": "模型比内存大",
            "建议从这里开始": "Strata"
          },
          {
            "你的情况": "RTX 50 系显卡或 DGX Spark",
            "建议从这里开始": "Basalt"
          },
          {
            "你的情况": "M3 以上 Mac，生成太慢",
            "建议从这里开始": "Splash"
          },
          {
            "你的情况": "运行多个代理的 Mac",
            "建议从这里开始": "oMLX"
          },
          {
            "你的情况": "多用户 Nvidia 服务器",
            "建议从这里开始": "vLLM 或 SGLang"
          }
        ],
        note: "同一台电脑可以装多个引擎。遇到真正的瓶颈之前，保持简单的默认选择即可。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Ollama 或 LM Studio 是引擎吗？",
            a: "它们主要是围绕引擎的应用。Ollama 表示，除 llama.cpp 外，它在 [Apple Silicon 上也使用 Apple MLX](https://ollama.com/blog/mlx)。"
          },
          {
            q: "更快的引擎能代替升级硬件吗？",
            a: "有时可以。它能缩短同一模型的等待时间，但不会增加内存。"
          },
          {
            q: "换引擎需要重新下载模型吗？",
            a: "取决于格式。llama.cpp 用 GGUF，MLX 和 Basalt 需要各自的转换版本。"
          },
          {
            q: "哪个引擎最快？",
            a: "没有绝对赢家。请用你自己的模型和常用提示测试。"
          }
        ]
      },
      sources: {
        id: "sources",
        title: "参考资料",
        items: [
          "[视频: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-pt.webp",
    title: "Motores de IA local 2026: llama.cpp, MLX, vLLM e mais",
    seoTitle: "Motores de IA local 2026: llama.cpp, MLX, vLLM e mais",
    metaDescription: "Qual motor de IA local usar? llama.cpp, Strata, Basalt, MLX, Splash, oMLX, vLLM e SGLang comparados por hardware, tamanho do modelo e tipo de uso.",
    intro: "Um motor de IA local é o programa que carrega o modelo e calcula a resposta. Esta página explica oito deles, as diferenças e quando vale a pena trocar. Ela surgiu de um vídeo do canal Bart Explains Local AI.",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "8 min de leitura",
    leadAnswerBlock: "**Comece com llama.cpp em quase qualquer computador, ou com MLX em um Mac com Apple Silicon. Só troque quando bater em um limite específico: o modelo não cabe, as respostas demoram ou vários agentes ficam na fila.**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "Pontos principais",
        anchor: "#tldr"
      },
      {
        label: "Assista ao vídeo",
        anchor: "#video"
      },
      {
        label: "Por que existe mais de um motor",
        anchor: "#why"
      },
      {
        label: "Os oito motores em resumo",
        anchor: "#overview"
      },
      {
        label: "llama.cpp: a escolha segura",
        anchor: "#llamacpp"
      },
      {
        label: "Strata: quando o modelo não cabe",
        anchor: "#strata"
      },
      {
        label: "Basalt: feito para Nvidia Blackwell",
        anchor: "#basalt"
      },
      {
        label: "MLX: a base nativa no Mac",
        anchor: "#mlx"
      },
      {
        label: "Splash: escrever mais rápido antecipando",
        anchor: "#splash"
      },
      {
        label: "oMLX: para agentes o dia todo",
        anchor: "#omlx"
      },
      {
        label: "vLLM e SGLang: motores de servidor para Nvidia",
        anchor: "#servers"
      },
      {
        label: "Números de velocidade do vídeo e dos projetos",
        anchor: "#numbers"
      },
      {
        label: "Qual motor você deve usar?",
        anchor: "#which"
      },
      {
        label: "Perguntas frequentes",
        anchor: "#faq"
      },
      {
        label: "Fontes",
        anchor: "#sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Cada motor de IA local resolve um limite diferente: compatibilidade de hardware, tamanho de memória, um chip específico, velocidade de escrita ou muitas requisições ao mesmo tempo."
          },
          {
            type: "plain-terms",
            text: "O app de chat é o painel. O motor por baixo faz o trabalho e muitas vezes pode ser trocado sem comprar hardware."
          }
        ],
        items: [
          "**Padrão:** llama.cpp roda arquivos GGUF em Windows, Linux e Mac, com ou sem placa de vídeo.",
          "**Modelo grande demais:** Strata lê do SSD partes de modelos mixture-of-experts.",
          "**Nvidia Blackwell:** Basalt é feito apenas para esses chips.",
          "**Apple Silicon:** MLX é a base nativa; Splash mira velocidade de escrita e oMLX, agentes.",
          "**Muitas requisições:** vLLM e SGLang atendem vários usuários ou agentes em servidores Nvidia."
        ]
      },
      video: {
        id: "video",
        title: "Assista ao vídeo",
        content: "[Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM), do canal Bart Explains Local AI (14 minutos, em inglês), mostra seis motores em máquinas reais, além de vLLM e SGLang.",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "Por que existe mais de um motor",
        content: "Os computadores movem os dados do modelo de formas diferentes. Placas Nvidia usam CUDA, placas AMD têm a própria pilha, o Apple Silicon divide uma memória entre CPU e GPU, e um notebook sem placa de vídeo usa CPU e RAM. Otimizar para um custa nos outros.\n\nApps como LM Studio e Ollama são principalmente a interface. Alguns motores se conectam a eles; outros vêm como app próprio ou servidor local."
      },
      overview: {
        id: "overview",
        title: "Os oito motores em resumo",
        columns: [
          "Motor",
          "Roda em",
          "Resolve"
        ],
        rows: [
          {
            Motor: "llama.cpp",
            "Roda em": "Windows, Linux, Mac",
            Resolve: "Roda quase em qualquer lugar"
          },
          {
            Motor: "Strata",
            "Roda em": "Windows, Linux, Mac",
            Resolve: "Modelo maior que a memória"
          },
          {
            Motor: "Basalt",
            "Roda em": "Só Nvidia Blackwell",
            Resolve: "Velocidade em Blackwell"
          },
          {
            Motor: "MLX / MLX LM",
            "Roda em": "Apple Silicon",
            Resolve: "Desempenho nativo no Mac"
          },
          {
            Motor: "Splash",
            "Roda em": "Mac M3 ou mais novo",
            Resolve: "Escrita mais rápida"
          },
          {
            Motor: "oMLX",
            "Roda em": "Apple Silicon, macOS 15+",
            Resolve: "Agentes e contexto repetido"
          },
          {
            Motor: "vLLM",
            "Roda em": "Servidores Linux",
            Resolve: "Muitas requisições"
          },
          {
            Motor: "SGLang",
            "Roda em": "Servidores Linux",
            Resolve: "Muitas requisições"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp: a escolha segura",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp) é gratuito, de código aberto e roda modelos GGUF. Usa CUDA na Nvidia, os backends AMD na AMD, Metal no Mac e a CPU quando não há placa de vídeo.\n\nSe o modelo não cabe na memória de vídeo, parte fica na placa e o resto na RAM. As respostas ficam mais lentas, mas o modelo carrega. Veja [llama.cpp explicado](/pt/power-local-llm/llama-cpp-explained)."
      },
      strata: {
        id: "strata",
        title: "Strata: quando o modelo não cabe",
        content: "Um modelo mixture-of-experts é dividido em blocos especializados, e cada palavra usa poucos deles. O [Strata](https://github.com/Niko1221/Strata) aproveita isso: mantém o núcleo na memória e lê do SSD os especialistas necessários. O SSD não vira RAM.\n\nSegundo o vídeo, um modelo de 125 bilhões de parâmetros respondeu assim em um Mac mini de 16 GB, em um teste anterior do mesmo canal. O Strata tem instaladores para Windows, Linux e Mac. Veja nossa [análise do Strata](/pt/power-local-llm/strata-review).",
        note: "O vídeo alerta que alguns ajustes de velocidade podem pular especialistas e piorar as respostas. Antes de confiar em um print de velocidade, confira se o ajuste é sem perdas."
      },
      basalt: {
        id: "basalt",
        title: "Basalt: feito para Nvidia Blackwell",
        content: "O [Basalt](https://github.com/jesdga95/basalt) é um motor de código aberto para GPUs Nvidia Blackwell em Linux e Windows, incluindo DGX Spark e RTX Spark. Exige CUDA 13. Roda pacotes próprios de modelos, por exemplo no formato NVFP4, e pode guardar pesos de especialistas na RAM, muito mais rápida de acessar que um SSD.\n\nNão serve para placas RTX antigas nem AMD. Existe outro projeto para Mac com o mesmo nome."
      },
      mlx: {
        id: "mlx",
        title: "MLX: a base nativa no Mac",
        content: "No Apple Silicon, CPU e GPU compartilham a mesma memória, então nada é copiado entre elas. A Apple criou o [MLX](https://github.com/ml-explore/mlx) para esse desenho, e o [MLX LM](https://github.com/ml-explore/mlx-lm) roda modelos de linguagem com ele.\n\nA versão MLX de um modelo é um arquivo convertido, não um GGUF renomeado. Se o seu GGUF já roda bem no llama.cpp, não precisa baixar de novo. Veja [MLX vs Ollama vs llama.cpp](/pt/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)."
      },
      splash: {
        id: "splash",
        title: "Splash: escrever mais rápido antecipando",
        content: "Motores comuns geram um token por vez. Na **decodificação especulativa**, um pequeno modelo rascunho adivinha os próximos tokens e o modelo grande confere tudo em uma passada. Os erros são descartados, então a conferência protege a qualidade.\n\nO [Splash](https://github.com/incoai/splash) combina um modelo principal com um rascunho DFlash 2. Exige Apple M3 ou mais novo e macOS 26.4 ou mais novo. Um método parecido, a predição multitoken (MTP), é treinado no próprio modelo e também existe fora do Mac, por exemplo no llama.cpp.",
        note: "Adivinhar não ajuda em todo prompt. No vídeo, o rascunho acelerou uma resposta sobre um documento longo, mas deixou um conto criativo um pouco mais lento."
      },
      omlx: {
        id: "omlx",
        title: "oMLX: para agentes o dia todo",
        content: "Quando três agentes de código chamam a mesma máquina, um motor de usuário único os coloca na fila. O **batching contínuo** inicia uma requisição assim que há espaço. Ele não acelera um chat sozinho.\n\nO [oMLX](https://github.com/jundot/omlx) traz isso a modelos MLX no Mac e guarda na RAM e no SSD o texto já processado, para os agentes não relerem o mesmo prompt do projeto. O Strata lê pesos do SSD; o oMLX guarda o histórico em cache. Veja nossa [análise do oMLX](/pt/power-local-llm/omlx-review)."
      },
      servers: {
        id: "servers",
        title: "vLLM e SGLang: motores de servidor para Nvidia",
        content: "[vLLM](https://github.com/vllm-project/vllm) e [SGLang](https://github.com/sgl-project/sglang) são motores de servir modelos, de código aberto, que mantêm as GPUs ocupadas com muitas requisições simultâneas. Fazem sentido em uma máquina compartilhada de escritório ou com muitos agentes, menos para uma pessoa só.\n\nOs dois são usados principalmente no Linux. O vLLM não roda nativamente no Windows; lá se usa WSL2. Veja [vLLM explicado](/pt/power-local-llm/vllm-explained) e [SGLang explicado](/pt/power-local-llm/sglang-explained)."
      },
      numbers: {
        id: "numbers",
        title: "Números de velocidade do vídeo e dos projetos",
        content: "Não fizemos esses testes. Modelos, formatos e hardware mudam entre as linhas, então compare apenas dentro de cada linha.",
        columns: [
          "Teste e fonte",
          "Resultado"
        ],
        rows: [
          {
            "Teste e fonte": "Vídeo: Mac Studio, primeira palavra",
            Resultado: "llama.cpp 39 s / Strata 16 s"
          },
          {
            "Teste e fonte": "Vídeo: Mac Studio, conto",
            Resultado: "26 / 47 tokens por s (llama.cpp / Strata)"
          },
          {
            "Teste e fonte": "Vídeo: RTX Spark, prompt de 6,5k tokens",
            Resultado: "3.5 s / 2.5 s / menos de 1 s (llama.cpp / Strata / Basalt)"
          },
          {
            "Teste e fonte": "Criador do Splash, citado no vídeo",
            Resultado: "16 / 27 / 74 tokens por s (llama.cpp / MTP / Splash)"
          },
          {
            "Teste e fonte": "oMLX 0.8.2, 245K em cache",
            Resultado: "Primeira palavra: de 16.4 s para 2.9 s"
          }
        ],
        note: "Os testes no RTX Spark usaram formatos de modelo diferentes. O número do oMLX vem das [notas da versão](https://github.com/jundot/omlx/releases/tag/v0.8.2)."
      },
      which: {
        id: "which",
        title: "Qual motor você deve usar?",
        columns: [
          "Sua situação",
          "Comece com"
        ],
        rows: [
          {
            "Sua situação": "Qualquer PC, primeiro modelo",
            "Comece com": "llama.cpp"
          },
          {
            "Sua situação": "Mac, o modelo cabe na memória",
            "Comece com": "MLX, ou llama.cpp com GGUF"
          },
          {
            "Sua situação": "Modelo maior que a memória",
            "Comece com": "Strata"
          },
          {
            "Sua situação": "Placa RTX 50 ou DGX Spark",
            "Comece com": "Basalt"
          },
          {
            "Sua situação": "Mac M3+, escrita lenta",
            "Comece com": "Splash"
          },
          {
            "Sua situação": "Mac com vários agentes",
            "Comece com": "oMLX"
          },
          {
            "Sua situação": "Servidor Nvidia, muitos usuários",
            "Comece com": "vLLM ou SGLang"
          }
        ],
        note: "Você pode instalar mais de um motor na mesma máquina. Fique com o padrão simples até bater em um limite real."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Ollama ou LM Studio são motores?",
            a: "São principalmente apps em volta de motores. Segundo o Ollama, ele também usa [Apple MLX no Apple Silicon](https://ollama.com/blog/mlx), além do llama.cpp."
          },
          {
            q: "Um motor mais rápido substitui um upgrade de hardware?",
            a: "Às vezes. Pode reduzir a espera com o mesmo modelo, mas não adiciona memória."
          },
          {
            q: "Preciso baixar os modelos de novo ao trocar?",
            a: "Depende do formato. llama.cpp usa GGUF; MLX e Basalt precisam de versões convertidas próprias."
          },
          {
            q: "Qual motor é o mais rápido?",
            a: "Não há um vencedor único. Teste com seu modelo e seus prompts do dia a dia."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Vídeo: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-ar.webp",
    title: "محركات الذكاء الاصطناعي المحلي 2026: llama.cpp وMLX",
    seoTitle: "محركات الذكاء الاصطناعي المحلي 2026: llama.cpp وMLX",
    metaDescription: "أي محرك للذكاء الاصطناعي المحلي تختار؟ مقارنة llama.cpp وStrata وBasalt وMLX وSplash وoMLX وvLLM وSGLang حسب العتاد وحجم النموذج وطريقة الاستخدام.",
    intro: "محرك الذكاء الاصطناعي المحلي هو البرنامج الذي يحمّل النموذج ويحسب الإجابة. تشرح هذه الصفحة ثمانية محركات والفروق بينها ومتى يستحق الأمر التبديل. انطلقت الفكرة من فيديو لقناة Bart Explains Local AI.",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "8 دقائق للقراءة",
    leadAnswerBlock: "**ابدأ بـ llama.cpp على أي حاسوب تقريباً، أو بـ MLX على أجهزة Mac بمعالج Apple Silicon. لا تبدّل إلا عند بلوغ حد محدد: النموذج لا يتسع، أو الإجابات بطيئة، أو عدة وكلاء ينتظرون دورهم.**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "النقاط الرئيسية",
        anchor: "#tldr"
      },
      {
        label: "شاهد الفيديو",
        anchor: "#video"
      },
      {
        label: "لماذا يوجد أكثر من محرك",
        anchor: "#why"
      },
      {
        label: "المحركات الثمانية في لمحة",
        anchor: "#overview"
      },
      {
        label: "llama.cpp: الخيار الآمن",
        anchor: "#llamacpp"
      },
      {
        label: "Strata: عندما لا يتسع النموذج",
        anchor: "#strata"
      },
      {
        label: "Basalt: مصمم لشرائح Nvidia Blackwell",
        anchor: "#basalt"
      },
      {
        label: "MLX: الأساس الأصلي على Mac",
        anchor: "#mlx"
      },
      {
        label: "Splash: كتابة أسرع بالتخمين المسبق",
        anchor: "#splash"
      },
      {
        label: "oMLX: للوكلاء العاملين طوال اليوم",
        anchor: "#omlx"
      },
      {
        label: "vLLM وSGLang: محركات خوادم لبطاقات Nvidia",
        anchor: "#servers"
      },
      {
        label: "أرقام السرعة من الفيديو ومن المشاريع",
        anchor: "#numbers"
      },
      {
        label: "أي محرك تستخدم؟",
        anchor: "#which"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "#faq"
      },
      {
        label: "المصادر",
        anchor: "#sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "يحل كل محرك للذكاء الاصطناعي المحلي حداً مختلفاً: توافق العتاد أو سعة الذاكرة أو شريحة معينة أو سرعة الكتابة أو كثرة الطلبات المتزامنة."
          },
          {
            type: "plain-terms",
            text: "تطبيق المحادثة هو لوحة القيادة، أما المحرك تحته فيقوم بالعمل، ويمكنك غالباً استبداله دون شراء عتاد جديد."
          }
        ],
        items: [
          "**الافتراضي:** يشغّل llama.cpp ملفات GGUF على Windows وLinux وMac، مع بطاقة رسوميات أو دونها.",
          "**النموذج أكبر من اللازم:** يقرأ Strata أجزاء من نماذج MoE من قرص SSD.",
          "**Nvidia Blackwell:** صُمم Basalt لهذه الشرائح فقط.",
          "**Apple Silicon:** MLX هو الأساس، وSplash يستهدف سرعة الكتابة، وoMLX يستهدف الوكلاء.",
          "**طلبات كثيرة:** يخدم vLLM وSGLang عدة مستخدمين أو وكلاء على خوادم Nvidia."
        ]
      },
      video: {
        id: "video",
        title: "شاهد الفيديو",
        content: "يستعرض فيديو [Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM) من قناة Bart Explains Local AI (14 دقيقة، بالإنجليزية) ستة محركات على أجهزة حقيقية، إضافة إلى vLLM وSGLang.",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "لماذا يوجد أكثر من محرك",
        content: "تنقل الحواسيب بيانات النموذج بطرق مختلفة. تستخدم بطاقات Nvidia تقنية CUDA، ولبطاقات AMD حزمتها الخاصة، ويتشارك المعالج والرسوميات ذاكرة واحدة في Apple Silicon، أما الحاسوب المحمول دون بطاقة رسوميات فيعتمد على CPU وRAM. والتحسين لأحدها يعني التنازل في غيره.\n\nتطبيقات مثل LM Studio وOllama هي غالباً الواجهة. بعض المحركات تتصل بها، وبعضها يأتي تطبيقاً مستقلاً أو خادماً محلياً."
      },
      overview: {
        id: "overview",
        title: "المحركات الثمانية في لمحة",
        columns: [
          "المحرك",
          "يعمل على",
          "ما يحله"
        ],
        rows: [
          {
            "المحرك": "llama.cpp",
            "يعمل على": "Windows وLinux وMac",
            "ما يحله": "يعمل في كل مكان تقريباً"
          },
          {
            "المحرك": "Strata",
            "يعمل على": "Windows وLinux وMac",
            "ما يحله": "نموذج أكبر من الذاكرة"
          },
          {
            "المحرك": "Basalt",
            "يعمل على": "Nvidia Blackwell فقط",
            "ما يحله": "السرعة على Blackwell"
          },
          {
            "المحرك": "MLX / MLX LM",
            "يعمل على": "Apple Silicon",
            "ما يحله": "أداء أصلي على Mac"
          },
          {
            "المحرك": "Splash",
            "يعمل على": "Mac بشريحة M3 أو أحدث",
            "ما يحله": "كتابة أسرع"
          },
          {
            "المحرك": "oMLX",
            "يعمل على": "Apple Silicon مع macOS 15+",
            "ما يحله": "الوكلاء والسياق المكرر"
          },
          {
            "المحرك": "vLLM",
            "يعمل على": "خوادم Linux",
            "ما يحله": "طلبات كثيرة معاً"
          },
          {
            "المحرك": "SGLang",
            "يعمل على": "خوادم Linux",
            "ما يحله": "طلبات كثيرة معاً"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp: الخيار الآمن",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp) مجاني ومفتوح المصدر ويشغّل نماذج GGUF. يستخدم CUDA على Nvidia، وواجهاته الخاصة على AMD، وMetal على Mac، والمعالج عند غياب بطاقة الرسوميات.\n\nإذا لم يتسع النموذج في ذاكرة الرسوميات يبقى جزء منه على البطاقة والباقي في RAM. تصبح الإجابات أبطأ لكن النموذج يعمل. انظر [شرح llama.cpp](/ar/power-local-llm/llama-cpp-explained)."
      },
      strata: {
        id: "strata",
        title: "Strata: عندما لا يتسع النموذج",
        content: "ينقسم نموذج MoE إلى كتل متخصصة، ولا تحتاج كل كلمة إلا إلى قليل منها. يستغل [Strata](https://github.com/Niko1221/Strata) ذلك: يبقي النواة في الذاكرة ويقرأ الخبراء المطلوبين من SSD. ولا يتحول القرص إلى RAM.\n\nيذكر الفيديو أن نموذجاً بحجم 125 مليار معامل أجاب بهذه الطريقة على Mac mini بذاكرة 16 GB في اختبار سابق للقناة نفسها. يوفر Strata برامج تثبيت لأنظمة Windows وLinux وMac. انظر [مراجعتنا لـ Strata](/ar/power-local-llm/strata-review).",
        note: "يحذّر الفيديو من أن بعض إعدادات السرعة قد تتخطى خبراء فتضعف جودة الإجابة. تأكد من أن الإعداد بلا فقدان قبل الوثوق بلقطة شاشة للسرعة."
      },
      basalt: {
        id: "basalt",
        title: "Basalt: مصمم لشرائح Nvidia Blackwell",
        content: "[Basalt](https://github.com/jesdga95/basalt) محرك مفتوح المصدر لمعالجات Nvidia Blackwell على Linux وWindows، ويشمل DGX Spark وRTX Spark. يتطلب CUDA 13. يشغّل حزم نماذج خاصة به، بصيغة NVFP4 مثلاً، ويمكنه وضع أوزان الخبراء في RAM الأسرع وصولاً بكثير من SSD.\n\nلا يناسب بطاقات RTX الأقدم ولا بطاقات AMD. وهناك مشروع آخر لنظام Mac يحمل الاسم نفسه."
      },
      mlx: {
        id: "mlx",
        title: "MLX: الأساس الأصلي على Mac",
        content: "في Apple Silicon يتشارك CPU وGPU ذاكرة واحدة، فلا حاجة لنسخ البيانات بينهما. طورت Apple إطار [MLX](https://github.com/ml-explore/mlx) لهذا التصميم، ويشغّل [MLX LM](https://github.com/ml-explore/mlx-lm) النماذج اللغوية عليه.\n\nنسخة MLX من النموذج ملف محوَّل وليست ملف GGUF باسم آخر. إذا كان ملف GGUF يعمل جيداً في llama.cpp فلا داعي لتنزيله من جديد. انظر [مقارنة MLX وOllama وllama.cpp](/ar/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)."
      },
      splash: {
        id: "splash",
        title: "Splash: كتابة أسرع بالتخمين المسبق",
        content: "تنتج المحركات العادية رمزاً (token) واحداً في كل مرة. في **فك الترميز التخميني** يخمّن نموذج مسودة صغير الرموز التالية ويتحقق منها النموذج الكبير دفعة واحدة. تُستبعد التخمينات الخاطئة، فيحمي التحقق الجودة.\n\nيقرن [Splash](https://github.com/incoai/splash) النموذج المستهدف بمسودة DFlash 2. يتطلب Apple M3 أو أحدث وmacOS 26.4 أو أحدث. وهناك أسلوب قريب هو التنبؤ متعدد الرموز (MTP)، يُدرَّب داخل النموذج نفسه ويتوفر خارج Mac أيضاً، مثلاً في llama.cpp.",
        note: "لا يفيد التخمين كل الطلبات. في الفيديو تسارعت الإجابة عن مستند طويل، بينما تباطأت قصة قصيرة إبداعية قليلاً."
      },
      omlx: {
        id: "omlx",
        title: "oMLX: للوكلاء العاملين طوال اليوم",
        content: "عندما تستدعي ثلاثة وكلاء برمجة الحاسوب نفسه، يجعلهم محرك المستخدم الواحد ينتظرون في طابور. **الدفعات المستمرة** تبدأ طلباً جديداً حالما يتوفر مكان، لكنها لا تسرّع محادثة فردية.\n\nيوفر [oMLX](https://github.com/jundot/omlx) ذلك لنماذج MLX على Mac، ويحفظ النص المعالج في RAM وعلى SSD حتى لا يعيد الوكلاء قراءة تعليمات المشروع نفسها. يبث Strata أوزان النموذج من SSD، أما oMLX فيخزن سجل المحادثة. انظر [مراجعتنا لـ oMLX](/ar/power-local-llm/omlx-review)."
      },
      servers: {
        id: "servers",
        title: "vLLM وSGLang: محركات خوادم لبطاقات Nvidia",
        content: "[vLLM](https://github.com/vllm-project/vllm) و[SGLang](https://github.com/sgl-project/sglang) محركا خدمة مفتوحا المصدر يبقيان بطاقات GPU مشغولة بطلبات متزامنة كثيرة. يناسبان جهازاً مشتركاً في مكتب أو استخداماً كثيفاً للوكلاء، وأقل أهمية لشخص واحد.\n\nيُستخدمان غالباً على Linux. لا يعمل vLLM مباشرة على Windows، ويُستخدم هناك WSL2. انظر [شرح vLLM](/ar/power-local-llm/vllm-explained) و[شرح SGLang](/ar/power-local-llm/sglang-explained)."
      },
      numbers: {
        id: "numbers",
        title: "أرقام السرعة من الفيديو ومن المشاريع",
        content: "لم نجرِ هذه الاختبارات بأنفسنا. تختلف النماذج والصيغ والعتاد بين الصفوف، فقارن داخل الصف الواحد فقط.",
        columns: [
          "الاختبار ومصدره",
          "النتيجة"
        ],
        rows: [
          {
            "الاختبار ومصدره": "الفيديو: Mac Studio، أول كلمة",
            "النتيجة": "llama.cpp 39 ثانية / Strata 16 ثانية"
          },
          {
            "الاختبار ومصدره": "الفيديو: Mac Studio، كتابة قصة",
            "النتيجة": "26 / 47 رمزاً في الثانية (llama.cpp / Strata)"
          },
          {
            "الاختبار ومصدره": "الفيديو: RTX Spark، طلب 6.5k رمز",
            "النتيجة": "3.5 / 2.5 / أقل من 1 ثانية (llama.cpp / Strata / Basalt)"
          },
          {
            "الاختبار ومصدره": "مطوّر Splash كما ورد في الفيديو",
            "النتيجة": "16 / 27 / 74 رمزاً في الثانية (llama.cpp / MTP / Splash)"
          },
          {
            "الاختبار ومصدره": "oMLX 0.8.2 مع 245K مخزنة",
            "النتيجة": "أول كلمة: من 16.4 إلى 2.9 ثانية"
          }
        ],
        note: "استخدمت اختبارات RTX Spark صيغ نماذج مختلفة. رقم oMLX مأخوذ من [ملاحظات الإصدار](https://github.com/jundot/omlx/releases/tag/v0.8.2)."
      },
      which: {
        id: "which",
        title: "أي محرك تستخدم؟",
        columns: [
          "وضعك",
          "ابدأ بـ"
        ],
        rows: [
          {
            "وضعك": "أي حاسوب، أول نموذج",
            "ابدأ بـ": "llama.cpp"
          },
          {
            "وضعك": "Mac والنموذج يتسع في الذاكرة",
            "ابدأ بـ": "MLX أو llama.cpp مع GGUF"
          },
          {
            "وضعك": "نموذج أكبر من الذاكرة",
            "ابدأ بـ": "Strata"
          },
          {
            "وضعك": "بطاقة RTX 50 أو DGX Spark",
            "ابدأ بـ": "Basalt"
          },
          {
            "وضعك": "Mac بشريحة M3+ وكتابة بطيئة",
            "ابدأ بـ": "Splash"
          },
          {
            "وضعك": "Mac يخدم عدة وكلاء",
            "ابدأ بـ": "oMLX"
          },
          {
            "وضعك": "خادم Nvidia بمستخدمين كثر",
            "ابدأ بـ": "vLLM أو SGLang"
          }
        ],
        note: "يمكنك تثبيت أكثر من محرك على الحاسوب نفسه. ابقَ على الخيار البسيط حتى تصطدم بحد حقيقي."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Ollama وLM Studio محركات؟",
            a: "هما في الأساس تطبيقات مبنية حول محركات. ووفقاً لـ Ollama فهو يستخدم أيضاً [Apple MLX على Apple Silicon](https://ollama.com/blog/mlx) إضافة إلى llama.cpp."
          },
          {
            q: "هل يغني المحرك الأسرع عن ترقية العتاد؟",
            a: "أحياناً. قد يقلل الانتظار مع النموذج نفسه، لكنه لا يضيف ذاكرة."
          },
          {
            q: "هل أحتاج إلى تنزيل النماذج مجدداً عند التبديل؟",
            a: "يعتمد على الصيغة. يستخدم llama.cpp صيغة GGUF، بينما يحتاج MLX وBasalt إلى نسخ محوَّلة خاصة."
          },
          {
            q: "ما أسرع محرك؟",
            a: "لا يوجد فائز واحد. اختبر بنموذجك وطلباتك المعتادة."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الفيديو: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-ko.webp",
    title: "로컬 AI 엔진 2026: llama.cpp, MLX, vLLM",
    seoTitle: "로컬 AI 엔진 2026: llama.cpp, MLX, vLLM",
    metaDescription: "로컬 AI에는 어떤 엔진이 맞을까요? llama.cpp, Strata, Basalt, MLX, Splash, oMLX, vLLM, SGLang을 하드웨어, 모델 크기, 용도별로 비교합니다.",
    intro: "로컬 AI 엔진은 실제로 모델을 불러와 답변을 계산하는 프로그램입니다. 이 페이지는 여덟 가지 엔진의 차이와 바꿔야 할 시점을 설명합니다. Bart Explains Local AI의 영상에서 출발했습니다.",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "8분 읽기",
    leadAnswerBlock: "**거의 모든 컴퓨터에서는 llama.cpp로, Apple Silicon Mac에서는 MLX로 시작하십시오. 모델이 들어가지 않거나, 답변이 느리거나, 여러 에이전트가 대기하는 구체적인 한계에 부딪힐 때만 바꾸면 됩니다.**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "핵심 내용",
        anchor: "#tldr"
      },
      {
        label: "영상 보기",
        anchor: "#video"
      },
      {
        label: "엔진이 여러 개인 이유",
        anchor: "#why"
      },
      {
        label: "여덟 가지 엔진 한눈에 보기",
        anchor: "#overview"
      },
      {
        label: "llama.cpp: 안전한 기본값",
        anchor: "#llamacpp"
      },
      {
        label: "Strata: 모델이 들어가지 않을 때",
        anchor: "#strata"
      },
      {
        label: "Basalt: Nvidia Blackwell 전용",
        anchor: "#basalt"
      },
      {
        label: "MLX: Mac의 기본 토대",
        anchor: "#mlx"
      },
      {
        label: "Splash: 미리 추측해 더 빠르게 쓰기",
        anchor: "#splash"
      },
      {
        label: "oMLX: 상시 실행 에이전트용",
        anchor: "#omlx"
      },
      {
        label: "vLLM과 SGLang: Nvidia 서버 엔진",
        anchor: "#servers"
      },
      {
        label: "영상과 프로젝트의 속도 수치",
        anchor: "#numbers"
      },
      {
        label: "어떤 엔진을 써야 합니까?",
        anchor: "#which"
      },
      {
        label: "자주 묻는 질문",
        anchor: "#faq"
      },
      {
        label: "출처",
        anchor: "#sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "로컬 AI 엔진은 하드웨어 지원, 메모리 크기, 특정 칩, 생성 속도, 동시 요청이라는 서로 다른 한계를 해결합니다."
          },
          {
            type: "plain-terms",
            text: "채팅 앱은 계기판입니다. 실제 일은 그 아래의 엔진이 하며, 대개 새 하드웨어 없이 교체할 수 있습니다."
          }
        ],
        items: [
          "**기본값:** llama.cpp는 Windows, Linux, Mac에서 GGUF 파일을 실행하며 그래픽 카드가 없어도 됩니다.",
          "**모델이 너무 클 때:** Strata는 MoE 모델의 일부를 SSD에서 읽습니다.",
          "**Nvidia Blackwell:** Basalt는 이 칩 전용입니다.",
          "**Apple Silicon:** MLX가 기본 토대이고, Splash는 생성 속도, oMLX는 에이전트를 겨냥합니다.",
          "**많은 요청:** vLLM과 SGLang은 Nvidia 서버에서 여러 사용자나 에이전트를 처리합니다."
        ]
      },
      video: {
        id: "video",
        title: "영상 보기",
        content: "Bart Explains Local AI의 [Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)(14분, 영어)는 실제 기기에서 여섯 가지 엔진을 보여 주고 vLLM과 SGLang도 다룹니다.",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "엔진이 여러 개인 이유",
        content: "컴퓨터마다 모델 데이터를 옮기는 방식이 다릅니다. Nvidia 카드는 CUDA, AMD 카드는 자체 스택을 쓰고, Apple Silicon은 CPU와 GPU가 메모리를 공유하며, 그래픽 카드가 없는 노트북은 CPU와 RAM을 사용합니다. 한쪽에 최적화하면 다른 쪽에서 손해를 봅니다.\n\nLM Studio와 Ollama는 주로 화면 역할을 합니다. 일부 엔진은 여기에 연결되고, 다른 엔진은 자체 앱이나 로컬 서버로 제공됩니다."
      },
      overview: {
        id: "overview",
        title: "여덟 가지 엔진 한눈에 보기",
        columns: [
          "엔진",
          "실행 환경",
          "해결하는 문제"
        ],
        rows: [
          {
            "엔진": "llama.cpp",
            "실행 환경": "Windows, Linux, Mac",
            "해결하는 문제": "거의 어디서나 실행"
          },
          {
            "엔진": "Strata",
            "실행 환경": "Windows, Linux, Mac",
            "해결하는 문제": "메모리보다 큰 모델"
          },
          {
            "엔진": "Basalt",
            "실행 환경": "Nvidia Blackwell 전용",
            "해결하는 문제": "Blackwell에서의 속도"
          },
          {
            "엔진": "MLX / MLX LM",
            "실행 환경": "Apple Silicon",
            "해결하는 문제": "Mac 네이티브 성능"
          },
          {
            "엔진": "Splash",
            "실행 환경": "M3 이상 Mac",
            "해결하는 문제": "더 빠른 생성"
          },
          {
            "엔진": "oMLX",
            "실행 환경": "Apple Silicon, macOS 15+",
            "해결하는 문제": "에이전트와 반복 문맥"
          },
          {
            "엔진": "vLLM",
            "실행 환경": "Linux 서버",
            "해결하는 문제": "많은 동시 요청"
          },
          {
            "엔진": "SGLang",
            "실행 환경": "Linux 서버",
            "해결하는 문제": "많은 동시 요청"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp: 안전한 기본값",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp)는 무료 오픈 소스이며 GGUF 모델 파일을 실행합니다. Nvidia에서는 CUDA, AMD에서는 AMD 백엔드, Mac에서는 Metal, 그래픽 카드가 없으면 CPU를 씁니다.\n\n모델이 VRAM에 다 들어가지 않으면 일부는 카드에, 나머지는 RAM에 둡니다. 느려지지만 모델은 실행됩니다. [llama.cpp 설명](/ko/power-local-llm/llama-cpp-explained)을 참고하십시오."
      },
      strata: {
        id: "strata",
        title: "Strata: 모델이 들어가지 않을 때",
        content: "MoE(mixture-of-experts) 모델은 전문 블록으로 나뉘어 있고, 단어 하나에는 그중 일부만 필요합니다. [Strata](https://github.com/Niko1221/Strata)는 이를 이용해 핵심은 메모리에 두고 필요한 전문가 블록을 SSD에서 읽습니다. SSD가 RAM이 되는 것은 아닙니다.\n\n영상에 따르면 같은 채널의 이전 테스트에서 1,250억 파라미터 모델이 16 GB Mac mini에서 이 방식으로 답했습니다. Strata는 Windows, Linux, Mac 설치 파일을 제공합니다. [Strata 리뷰](/ko/power-local-llm/strata-review)도 참고하십시오.",
        note: "영상은 일부 속도 설정이 전문가 블록을 건너뛰어 답변 품질을 낮출 수 있다고 경고합니다. 속도 스크린샷을 믿기 전에 무손실 설정인지 확인하십시오."
      },
      basalt: {
        id: "basalt",
        title: "Basalt: Nvidia Blackwell 전용",
        content: "[Basalt](https://github.com/jesdga95/basalt)는 Linux와 Windows의 Nvidia Blackwell GPU용 오픈 소스 엔진으로 DGX Spark와 RTX Spark도 지원합니다. CUDA 13이 필요합니다. NVFP4 형식 같은 전용 모델 팩을 실행하며, 전문가 가중치를 SSD보다 훨씬 빠르게 접근할 수 있는 RAM에 둘 수 있습니다.\n\n구형 RTX나 AMD 카드용이 아닙니다. 같은 이름의 별도 Mac 프로젝트가 있습니다."
      },
      mlx: {
        id: "mlx",
        title: "MLX: Mac의 기본 토대",
        content: "Apple Silicon에서는 CPU와 GPU가 메모리를 공유하므로 둘 사이에 복사할 것이 없습니다. Apple은 이 구조를 위해 [MLX](https://github.com/ml-explore/mlx)를 만들었고, [MLX LM](https://github.com/ml-explore/mlx-lm)으로 언어 모델을 실행합니다.\n\nMLX 버전 모델은 변환된 파일이며 이름만 바꾼 GGUF가 아닙니다. GGUF가 llama.cpp에서 잘 동작한다면 다시 내려받을 필요가 없습니다. [MLX, Ollama, llama.cpp 비교](/ko/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)를 참고하십시오."
      },
      splash: {
        id: "splash",
        title: "Splash: 미리 추측해 더 빠르게 쓰기",
        content: "일반 엔진은 토큰을 하나씩 생성합니다. **speculative decoding**에서는 작은 초안 모델이 다음 토큰 몇 개를 추측하고 큰 모델이 한 번에 검증합니다. 틀린 추측은 버리므로 검증이 품질을 지켜 줍니다.\n\n[Splash](https://github.com/incoai/splash)는 대상 모델과 DFlash 2 초안 모델을 짝짓습니다. Apple M3 이상과 macOS 26.4 이상이 필요합니다. 비슷한 방식인 multi-token prediction(MTP)은 모델 자체에 학습된 기능이며 llama.cpp처럼 Mac 밖에서도 쓸 수 있습니다.",
        note: "추측이 모든 프롬프트에 도움이 되지는 않습니다. 영상에서는 긴 문서에 대한 답변은 빨라졌지만 창작 단편은 약간 느려졌습니다."
      },
      omlx: {
        id: "omlx",
        title: "oMLX: 상시 실행 에이전트용",
        content: "코딩 에이전트 세 개가 한 컴퓨터를 호출하면 단일 사용자 엔진에서는 줄을 섭니다. **continuous batching**은 자리가 나는 즉시 새 요청을 시작합니다. 혼자 하는 채팅이 빨라지지는 않습니다.\n\n[oMLX](https://github.com/jundot/omlx)는 Mac의 MLX 모델에 이 기능을 제공하고, 처리한 프롬프트를 RAM과 SSD에 저장해 에이전트가 같은 프로젝트 설명을 다시 읽지 않게 합니다. Strata는 SSD에서 가중치를 읽고, oMLX는 대화 기록을 캐시합니다. [oMLX 리뷰](/ko/power-local-llm/omlx-review)를 참고하십시오."
      },
      servers: {
        id: "servers",
        title: "vLLM과 SGLang: Nvidia 서버 엔진",
        content: "[vLLM](https://github.com/vllm-project/vllm)과 [SGLang](https://github.com/sgl-project/sglang)은 많은 동시 요청으로 GPU를 계속 활용하는 오픈 소스 서빙 엔진입니다. 사무실 공용 컴퓨터나 에이전트를 많이 쓸 때 의미가 있고, 한 사람의 채팅에는 덜 필요합니다.\n\n둘 다 주로 Linux에서 사용합니다. vLLM은 Windows를 기본 지원하지 않으므로 WSL2를 사용합니다. [vLLM 설명](/ko/power-local-llm/vllm-explained)과 [SGLang 설명](/ko/power-local-llm/sglang-explained)을 참고하십시오."
      },
      numbers: {
        id: "numbers",
        title: "영상과 프로젝트의 속도 수치",
        content: "이 테스트는 저희가 수행하지 않았습니다. 행마다 모델, 형식, 하드웨어가 다르므로 같은 행 안에서만 비교하십시오.",
        columns: [
          "테스트와 출처",
          "결과"
        ],
        rows: [
          {
            "테스트와 출처": "영상: Mac Studio, 첫 단어",
            "결과": "llama.cpp 39초 / Strata 16초"
          },
          {
            "테스트와 출처": "영상: Mac Studio, 단편 작성",
            "결과": "초당 26 / 47 토큰(llama.cpp / Strata)"
          },
          {
            "테스트와 출처": "영상: RTX Spark, 6.5k 토큰 입력",
            "결과": "3.5초 / 2.5초 / 1초 미만(llama.cpp / Strata / Basalt)"
          },
          {
            "테스트와 출처": "Splash 개발사 수치(영상 인용)",
            "결과": "초당 16 / 27 / 74 토큰(llama.cpp / MTP / Splash)"
          },
          {
            "테스트와 출처": "oMLX 0.8.2, 245K 캐시",
            "결과": "첫 단어: 16.4초에서 2.9초"
          }
        ],
        note: "RTX Spark 테스트는 서로 다른 모델 형식을 사용했습니다. oMLX 수치는 [릴리스 노트](https://github.com/jundot/omlx/releases/tag/v0.8.2)에서 가져왔으며."
      },
      which: {
        id: "which",
        title: "어떤 엔진을 써야 합니까?",
        columns: [
          "상황",
          "먼저 쓸 것"
        ],
        rows: [
          {
            "상황": "아무 PC, 첫 모델",
            "먼저 쓸 것": "llama.cpp"
          },
          {
            "상황": "Mac, 모델이 메모리에 들어감",
            "먼저 쓸 것": "MLX 또는 GGUF와 llama.cpp"
          },
          {
            "상황": "모델이 메모리보다 큼",
            "먼저 쓸 것": "Strata"
          },
          {
            "상황": "RTX 50 카드 또는 DGX Spark",
            "먼저 쓸 것": "Basalt"
          },
          {
            "상황": "M3 이상 Mac, 생성이 느림",
            "먼저 쓸 것": "Splash"
          },
          {
            "상황": "여러 에이전트를 쓰는 Mac",
            "먼저 쓸 것": "oMLX"
          },
          {
            "상황": "사용자가 많은 Nvidia 서버",
            "먼저 쓸 것": "vLLM 또는 SGLang"
          }
        ],
        note: "한 컴퓨터에 여러 엔진을 설치할 수 있습니다. 실제 한계에 부딪히기 전까지는 간단한 기본값을 유지하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Ollama나 LM Studio도 엔진입니까?",
            a: "주로 엔진을 감싼 앱입니다. Ollama에 따르면 llama.cpp 외에 [Apple Silicon에서는 Apple MLX](https://ollama.com/blog/mlx)도 사용합니다."
          },
          {
            q: "빠른 엔진이 하드웨어 업그레이드를 대신합니까?",
            a: "경우에 따라 그렇습니다. 같은 모델의 대기 시간은 줄일 수 있지만 메모리가 늘지는 않습니다."
          },
          {
            q: "엔진을 바꾸면 모델을 다시 받아야 합니까?",
            a: "형식에 따라 다릅니다. llama.cpp는 GGUF를 쓰고 MLX와 Basalt는 각자의 변환 버전이 필요합니다."
          },
          {
            q: "가장 빠른 엔진은 무엇입니까?",
            a: "절대적인 승자는 없습니다. 자신의 모델과 평소 프롬프트로 시험하십시오."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[영상: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)"
        ]
      }
    }
  }
};
