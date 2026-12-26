// Slug: troubleshooting-local-llm-setup
// Refreshed 2026-12-11 (full-depth refresh; JSON-LD is generated from the visible sections)

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Getting Started",
    "title": "Fix Local LLM Errors in 2026: 12 Common Problems in Ollama and LM Studio",
    "heroImage": "/images/troubleshooting-local-llm-setup-overview-hero-en.webp",
    "seoTitle": "Fix Local LLM Errors: OOM, GPU Not Detected, Port 11434",
    "twitterDescription": "Fix local LLM errors: out of memory, GPU not detected, port 11434, LM Studio survey and load failures. Commands from Ollama docs.",
    "intro": "The most common local LLM errors are out-of-memory crashes, a GPU that is not used, slow output, connection refused on the API port, models that stop mid-answer, and LM Studio load or hardware-survey failures. This guide gives the checks and commands for 12 of them, based on the Ollama and LM Studio documentation. Ollama listens on port 11434 and LM Studio on port 1234 by default.",
    "metaDescription": "Fix 12 local LLM errors: out of memory, GPU not detected, port 11434 refused, stops mid-answer, LM Studio load failures. Commands from official docs.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Most local LLM errors come down to memory, drivers, or a service that is not running. Check where the model runs (`ollama ps`), read the server log, and change one thing at a time.**",
    "audience": "Beginners running their first local LLM on consumer hardware",
    "readTime": "9 min read",
    "educationalLevel": "Beginner",
    "primaryTerm": "local LLM troubleshooting",
    "toc": [
      {
        "label": "Summary",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Error 1: Out of Memory",
        "anchor": "#error-1-out-of-memory"
      },
      {
        "label": "Error 2: GPU Not Detected",
        "anchor": "#error-2-gpu-not-detected"
      },
      {
        "label": "Error 3: Very Slow Inference",
        "anchor": "#error-3-very-slow-inference"
      },
      {
        "label": "Error 4: Connection Refused",
        "anchor": "#error-4-connection-refused"
      },
      {
        "label": "Error 5: Model Not Found",
        "anchor": "#error-5-model-not-found"
      },
      {
        "label": "Error 6: Corrupted Model File",
        "anchor": "#error-6-corrupted-model-file"
      },
      {
        "label": "Error 7: CUDA / ROCm Errors",
        "anchor": "#error-7-cuda-errors"
      },
      {
        "label": "Error 8: Garbled or Repetitive Output",
        "anchor": "#error-8-garbled-output"
      },
      {
        "label": "Error 9: Port Already in Use",
        "anchor": "#error-9-port-already-in-use"
      },
      {
        "label": "Error 10: Model Stops Mid-Response",
        "anchor": "#error-10-model-stops-mid-response"
      },
      {
        "label": "Error 11: Unexpected Remote Host",
        "anchor": "#error-11-unexpected-remote-host"
      },
      {
        "label": "Error 12: LM Studio Survey and Load Failures",
        "anchor": "#error-12-lm-studio-survey-and-load-failures"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "faq"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Most local LLM errors -- out of memory, GPU not detected, slow output, connection refused, a model that stops mid-answer -- come from memory limits, drivers or a stopped service, and each has a check you can run in a terminal."
          },
          {
            "type": "plain-terms",
            "text": "If a local AI setup breaks, it is usually one of a few known problems: the model does not fit in memory, the graphics card is not being used, the server is not running, or the app and runtime do not match. Look at where the model runs, read the log, and change one thing at a time."
          }
        ],
        "items": [
          "Out of memory: choose a smaller model or a lower quantization, close other apps, or reduce the context length.",
          "GPU not detected on NVIDIA: Ollama lists compute capability 5.0+ and driver 550+ (570+ for compute capability 5.0 to 6.2). Run `nvidia-smi` to see your driver.",
          "Slow output: run `ollama ps`. A `100% CPU` or CPU/GPU split in the Processor column means the model is not fully on the GPU.",
          "Connection refused: the server is not running. Start it with `ollama serve` or restart the service.",
          "Model stops mid-answer: check the context length first, then `num_predict` and stop sequences.",
          "LM Studio \"Error surveying hardware\" or load failures: update LM Studio and its runtimes, then reduce context length or model size."
        ]
      },
      "error1": {
        "id": "error-1-out-of-memory",
        "title": "Error 1: \"Out of Memory\" / Out-of-Memory Crash",
        "content": "**An out-of-memory error means the model, its context and the runtime need more memory than is free -- not that the hardware is broken.** See [LLM Quantization Explained](/local-llms/llm-quantization-explained) for how quantization reduces memory use.",
        "items": [
          "**Check available memory** with the commands below.",
          "**Choose a smaller quantization.** On the model page (for Ollama, ollama.com/library/<model>/tags) pick a tag with a lower-bit quantization, such as a `q4_K_M` tag instead of `q8_0`.",
          "**Close other applications** before loading the model; browsers and other apps use memory the model could use.",
          "**Choose a smaller model,** for example `llama3.2:3b` instead of an 8B model.",
          "**Reduce the context length.** The KV cache grows with context, so a smaller context lowers memory use (see Error 10 for the setting)."
        ],
        "codeBlock": "# Linux\nfree -h\n\n# macOS: Activity Monitor > Memory tab, or in a terminal\nmemory_pressure\n\n# Windows (PowerShell): free physical memory in KB\nGet-CimInstance Win32_OperatingSystem | Select-Object FreePhysicalMemory",
        "codeLanguage": "bash"
      },
      "error2": {
        "id": "error-2-gpu-not-detected",
        "title": "Error 2: GPU Not Being Used (Running on CPU Only)",
        "content": [
          "**If the GPU is not used, the model runs on the CPU and is much slower -- check driver installation before anything else.** Verify that your GPU is visible to the system and to Ollama:"
        ],
        "codeBlock": "# NVIDIA: GPU name and driver version\nnvidia-smi\n\n# AMD on Linux: list the GPUs ROCm can see\nrocminfo\n\n# macOS: GPU model and Metal support\nsystem_profiler SPDisplaysDataType\n\n# Ollama: PROCESSOR column shows 100% GPU, 100% CPU or a split\nollama ps",
        "codeLanguage": "bash"
      },
      "error2Fixes": {
        "title": "How Do You Enable GPU in Ollama?",
        "items": [
          "**NVIDIA:** Ollama's GPU documentation lists compute capability 5.0 or higher and driver 550 or newer, and driver 570 or newer for cards with compute capability 5.0 through 6.2. Update the driver and restart Ollama so it detects the GPU again.",
          "**AMD on Linux:** Ollama needs the ROCm v7 driver. For a card that is not supported, you can try the nearest supported target with `HSA_OVERRIDE_GFX_VERSION` (the documentation example is `10.3.0` for a gfx1034 card); do not copy a value without checking your card.",
          "**Vulkan (Windows and Linux):** Ollama uses Vulkan by default when the backend is installed. `OLLAMA_VULKAN=0` turns it off.",
          "**Apple Silicon:** Ollama uses the Metal API. Confirm with `ollama ps` after loading a model.",
          "**Several GPUs:** `CUDA_VISIBLE_DEVICES` (NVIDIA) or `ROCR_VISIBLE_DEVICES` (AMD) selects which GPUs Ollama may use."
        ]
      },
      "error3": {
        "id": "error-3-very-slow-inference",
        "title": "Error 3: Inference Is Very Slow",
        "content": "**Very slow output usually means the model is running on the CPU, or only partly on the GPU because it does not fit in VRAM.** Speed depends on hardware, model and context, so compare against your own earlier runs rather than numbers from other machines.",
        "items": [
          "**Confirm where the model runs:** `ollama ps` shows `100% GPU`, `100% CPU` or a split such as `48%/52% CPU/GPU`.",
          "**If it is split, the model does not fit:** use a smaller model, a lower quantization or a shorter context so it stays on the GPU.",
          "**Close other programs that use the GPU,** then run again.",
          "**LM Studio:** check the GPU offload setting in the model load dialog and the context length.",
          "More settings that change speed are in [How to Speed Up a Local LLM](/local-llms/double-local-llm-speed)."
        ]
      },
      "error4": {
        "id": "error-4-connection-refused",
        "title": "Error 4: \"Connection Refused\" When Calling the API",
        "content": "**\"Connection refused\" means nothing is listening on the port -- the Ollama API at `localhost:11434` only answers while the server is running.** Start it before making API calls. In LM Studio, start the local server (default port 1234) from the app.",
        "codeBlock": "# Start Ollama manually\nollama serve\n\n# On Linux with systemd: restart the service\nsudo systemctl restart ollama\n\n# Verify it is running\ncurl http://localhost:11434\n# Expected: \"Ollama is running\"",
        "codeLanguage": "bash"
      },
      "error5": {
        "id": "error-5-model-not-found",
        "title": "Error 5: \"Model Not Found\" Error",
        "content": [
          "**\"Model not found\" means the name in your command does not match a downloaded model.** Ollama model names include tags, and the name must match what `ollama list` shows."
        ],
        "codeBlock": "# List all downloaded models\nollama list\n\n# Pull a model if it is missing\nollama pull llama3.2\n\n# Tags matter: \"llama3.2\" means llama3.2:latest (currently the 3B model); other sizes need their own tag, e.g. llama3.2:1b",
        "codeLanguage": "bash"
      },
      "error6": {
        "id": "error-6-corrupted-model-file",
        "title": "Error 6: Corrupted Model File",
        "content": "**A model file that fails to load after an interrupted download can be removed and downloaded again.** In LM Studio, delete the model in the My Models tab and download it again.",
        "codeBlock": "# Remove the model\nollama rm llama3.2\n\n# Download it again\nollama pull llama3.2",
        "codeLanguage": "bash"
      },
      "error6lmstudio": {
        "id": "error-6b-lm-studio-model-resolution",
        "title": "Error 6b: \"Failed to Resolve Model\" in LM Studio",
        "content": "**\"Failed to resolve model ...\" means LM Studio cannot match the model reference to files it can use.** Try these steps; menu names can differ between versions.",
        "items": [
          "**Open My Models and remove the failed entry,** then search for the same model in the model browser and download it again.",
          "**Update LM Studio** and its runtimes, then retry.",
          "**Check that the model files are complete** in the models directory shown under My Models."
        ]
      },
      "error6format": {
        "id": "error-6c-incompatible-format",
        "title": "Error 6c: \"No Compatible Options\" or \"No LM Runtime Found for Model Format\"",
        "content": "**These errors mean the installed runtimes cannot run this model format -- not that the download is corrupted.** It happens when a `.safetensors` or MLX-only file is loaded with a llama.cpp-based runtime, or when a GGUF file needs a newer runtime than the one installed.",
        "items": [
          "**Check the file format:** Ollama and the llama.cpp-based runtimes in LM Studio run GGUF files. MLX builds run on Apple Silicon with the MLX runtime.",
          "**Open the runtime manager** (Ctrl+Shift+R on Windows and Linux, Cmd+Shift+R on Mac) to update or select a runtime, or use the command line below.",
          "**Download a GGUF build of the model** if it was a `.safetensors` repository."
        ],
        "codeBlock": "# LM Studio command line: list, update and select runtimes\nlms runtime ls\nlms runtime update\nlms runtime select",
        "codeLanguage": "bash"
      },
      "error7": {
        "id": "error-7-cuda-errors",
        "title": "Error 7: CUDA / ROCm Initialization Errors",
        "content": "**CUDA and ROCm errors usually mean a driver problem, an unsupported card, or a runtime that cannot reach the GPU -- update the driver and read the server log.**",
        "items": [
          "**NVIDIA error codes in the Ollama log** (3 not initialized, 46 device unavailable, 100 no device, 999 unknown): Ollama's troubleshooting page suggests reloading `nvidia_uvm`, updating the driver and rebooting (commands below).",
          "**\"No kernel image available\" or a card that is never listed:** the GPU may be below Ollama's documented minimum of compute capability 5.0.",
          "**AMD: \"failed to finish discovery before timeout\":** Ollama's documentation says the driver is likely ROCm 6.x or older; upgrade to ROCm v7 and reboot. Also check that your user is in the `video` or `render` group.",
          "**Containers:** test with `docker run --gpus all ubuntu nvidia-smi` before blaming Ollama.",
          "**A second GPU crashes the runtime:** start Ollama with `CUDA_VISIBLE_DEVICES=0` to use only the first GPU."
        ],
        "codeBlock": "# Stop Ollama and any CUDA programs first (sudo systemctl stop ollama); rmmod fails while the module is in use. Linux only; reboot if it still fails.\n# NVIDIA on Linux: reload the unified-memory driver, then retry\nsudo nvidia-modprobe -u\nsudo rmmod nvidia_uvm\nsudo modprobe nvidia_uvm\n\n# More detail on CUDA errors, then read the kernel log\nCUDA_ERROR_LEVEL=50 ollama serve\nsudo dmesg | grep -i nvrm\nsudo dmesg | grep -i nvidia\n\n# Use only the first GPU (helps when a second GPU crashes the runtime)\nCUDA_VISIBLE_DEVICES=0 ollama serve\n\n# AMD on Linux: more detail\nAMD_LOG_LEVEL=3 OLLAMA_DEBUG=1 ollama serve\nsudo dmesg | grep -i amdgpu\nsudo dmesg | grep -i kfd\n\n# Logs: macOS\ncat ~/.ollama/logs/server.log\n# Logs: Linux with systemd\njournalctl -u ollama --no-pager --follow --pager-end",
        "codeLanguage": "bash"
      },
      "error8": {
        "id": "error-8-garbled-output",
        "title": "Error 8: Garbled, Repetitive, or Nonsensical Output",
        "content": [
          "**Garbled output often comes from a wrong prompt template, a base model used as a chat model, a damaged download, or a context that is too small or too aggressively quantized.** Work through the causes in this order.",
          "Base (text-completion) variants continue text instead of answering. In the Ollama library, check the model page for a tag such as `-text`; most default tags are chat-tuned. If you downloaded from Hugging Face, check that the name includes `Instruct` or `chat`.",
          "If the template is right, re-download the model (Error 6), try a higher-bit quantization, and test without a quantized KV cache. With several AMD GPUs, Ollama's troubleshooting page links a separate guide for gibberish output. See [How to Install LM Studio](/local-llms/how-to-install-lm-studio) for switching model variants in the GUI."
        ]
      },
      "error9": {
        "id": "error-9-port-already-in-use",
        "title": "Error 9: \"Address Already in Use\" -- Port Conflict",
        "content": "**\"Address already in use\" means another process holds port 11434 (Ollama) or 1234 (LM Studio).** Find the process, stop it, or run on another port. Bind to `127.0.0.1` rather than `0.0.0.0` unless you want other devices on the network to reach the API.",
        "codeBlock": "# macOS/Linux: find what is using port 11434\nlsof -i :11434\n\n# Windows (cmd): find the process ID\nnetstat -ano | findstr :11434\n\n# macOS/Linux: stop it by process ID (use kill -9 only as a last resort)\nkill <PID>\n\n# Windows (cmd): stop it by process ID\ntaskkill /PID <PID> /F\n\n# Or run Ollama on another local port\nOLLAMA_HOST=127.0.0.1:11435 ollama serve",
        "codeLanguage": "bash"
      },
      "error10": {
        "id": "error-10-model-stops-mid-response",
        "title": "Error 10: Model Stops Generating Mid-Response",
        "content": "**A model that stops mid-answer has usually hit the context limit, a low `num_predict`, a stop sequence, or a client timeout.** Ollama's default context depends on VRAM: 4k below 24 GiB, 32k from 24 GiB and 256k from 48 GiB ([Ollama docs](https://docs.ollama.com/context-length), read 2026-12-11). `OLLAMA_CONTEXT_LENGTH` or `num_ctx` overrides it; set one explicitly if it matters.",
        "items": [
          "**Raise the context length** with `OLLAMA_CONTEXT_LENGTH`, `/set parameter num_ctx` or `PARAMETER num_ctx` in a Modelfile. A larger context uses more memory.",
          "**Check `num_predict`:** its documented default is -1 (unlimited); a low value cuts output.",
          "**Check stop sequences** in the Modelfile and template for patterns that end generation early.",
          "**Check the client:** some tools close the stream after a timeout. Read the server log (Error 7) to see whether the server or the client stopped."
        ],
        "codeBlock": "# Raise the context window for the Ollama server (uses more memory)\nOLLAMA_CONTEXT_LENGTH=8192 ollama serve\n\n# Or for one interactive session\nollama run llama3.2\n>>> /set parameter num_ctx 8192",
        "codeLanguage": "bash"
      },
      "error11": {
        "id": "error-11-unexpected-remote-host",
        "title": "Error 11: \"Failed to Load LLM Client\" -- Unexpected Remote Host",
        "content": "**A \"failed to load LLM client: [hostname]:443\" error means the application is trying to reach an external server over HTTPS, not your local Ollama or LM Studio.** Ollama and LM Studio run models on your machine, and they contact their vendors' servers for downloads and optional online features. An unfamiliar domain in this error points to a third-party app or fork with a built-in remote endpoint that is currently unreachable.",
        "items": [
          "**Identify which app throws the error;** this message does not come from Ollama or LM Studio directly. Check the app's settings and documentation for the endpoint it calls.",
          "**Check your network:** if the app is meant to call a cloud service, make sure a firewall, VPN or antivirus is not blocking outbound HTTPS on port 443 to that host.",
          "**For local inference, point the client at the local server:** Ollama at `localhost:11434` or LM Studio at `localhost:1234`.",
          "**Do not enter API keys or credentials into an unfamiliar client** until you know what the remote endpoint is and why the app needs it."
        ]
      },
      "error12": {
        "id": "error-12-lm-studio-survey-and-load-failures",
        "title": "Error 12: LM Studio \"Error Surveying Hardware\", \"0 GPUs Detected\" and Load Failures",
        "content": "**These LM Studio messages mean the app could not read your GPU, or the model plus context does not fit in memory.** The steps below are general troubleshooting; LM Studio's own documentation lists the runtime commands, and message wording can change between versions.",
        "items": [
          "**\"Error surveying hardware\" or \"0 GPUs detected\":** update LM Studio, then open the runtime manager (Ctrl+Shift+R, or Cmd+Shift+R on Mac) and update or select a different runtime to isolate the problem. Check the driver with `nvidia-smi` or `rocminfo` (Error 2).",
          "**\"The selected model could not be loaded because your machine does not have enough available memory\":** close other apps, choose a smaller model or quantization, or reduce the context length in the load dialog. The message also points to model loading guardrails in the app settings; relaxing them does not create memory, so a model that truly does not fit may still fail or slow the system.",
          "**\"Failed to initialize the context\" with \"failed to allocate\" buffer messages (KV cache or compute buffers):** the context is too large for free memory. Lower the context length or GPU offload in the load dialog; LM Studio documents per-model GPU offload, context size and Flash Attention settings.",
          "**A crash at startup on a machine with two GPUs:** hide the extra GPU with `CUDA_VISIBLE_DEVICES=0` before launching, or update the driver."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "What causes OOM errors in local LLMs?",
            "a": "OOM (out of memory) errors occur when the model, its context and the runtime need more memory than is free. Choose a smaller model or lower quantization, close other apps and reduce the context length. Check free memory first with `free -h` on Linux or Activity Monitor on macOS."
          },
          {
            "q": "Why is my GPU not detected by Ollama?",
            "a": "Ollama's GPU documentation lists NVIDIA compute capability 5.0 or higher with driver 550 or newer (570 or newer for compute capability 5.0 to 6.2), and the ROCm v7 driver for AMD on Linux. Verify with `nvidia-smi` or `rocminfo`, update the driver, restart Ollama and read the log. Apple Silicon uses Metal."
          },
          {
            "q": "Why is port 11434 refused when I run Ollama?",
            "a": "Port 11434 is refused when the Ollama server is not running. Start it with `ollama serve`, then check `curl http://localhost:11434`; the expected reply is \"Ollama is running\". On Linux with systemd, restart the service with `sudo systemctl restart ollama`."
          },
          {
            "q": "Why is my local LLM running on the CPU instead of the GPU?",
            "a": "The GPU may not be detected, or the model may not fit in VRAM so it is split between GPU and CPU. Run `ollama ps` and read the Processor column. Update the driver, use a smaller model, quantization or context, and restart Ollama after a driver update."
          },
          {
            "q": "Where are the Ollama logs?",
            "a": "On macOS: `~/.ollama/logs/server.log`. On Linux with systemd: `journalctl -u ollama --no-pager --follow --pager-end`. In a container: `docker logs <container-name>`. On Windows: open `%LOCALAPPDATA%\\Ollama` in Explorer. Set `OLLAMA_DEBUG=1` for more detail during GPU discovery."
          },
          {
            "q": "How do I fix a corrupt Ollama model download?",
            "a": "Delete the model and download it again: `ollama rm <model-name>` then `ollama pull <model-name>`. This helps when a pull was interrupted and the model does not load."
          },
          {
            "q": "How do I check if Ollama is using my GPU?",
            "a": "Run `ollama ps` while a model is loaded. The Processor column shows `100% GPU`, `100% CPU` or a split. On NVIDIA you can also watch `nvidia-smi -l 1`; if GPU utilization stays at 0% during generation, the model is not running on the GPU."
          },
          {
            "q": "Why does my LLM generation stop early?",
            "a": "Common causes are the context limit, a low `num_predict` (default -1, unlimited), stop sequences in the Modelfile or template, and client timeouts. Raise the context with `OLLAMA_CONTEXT_LENGTH` or `num_ctx`, and read the server log to see which side stopped."
          },
          {
            "q": "LM Studio shows \"0 GPUs detected\" or \"Error surveying hardware\". What should I do?",
            "a": "Update LM Studio, open the runtime manager (Ctrl+Shift+R, or Cmd+Shift+R on Mac) and update or switch the runtime, and check that the GPU driver works with `nvidia-smi` or `rocminfo`. With two GPUs, try `CUDA_VISIBLE_DEVICES=0` before launching."
          },
          {
            "q": "LM Studio says the model could not be loaded because of memory. What should I do?",
            "a": "Close other apps, choose a smaller model or quantization, and reduce the context length or GPU offload in the load dialog. A \"failed to allocate\" message for the KV cache or compute buffers points to a context that is too large for free memory."
          }
        ]
      },
      "relatedReading": {
        "title": "Related Reading",
        "items": [
          "[LLM Quantization Explained](/local-llms/llm-quantization-explained) -- Why Q4_K_M is a common default and how quantization affects memory",
          "[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) -- Hardware requirements to run 7B–70B models",
          "[How to Install Ollama](/local-llms/how-to-install-ollama) -- Installation and setup guide",
          "[Ollama vs LM Studio](/local-llms/ollama-vs-lm-studio) -- Comparison of two popular local LLM tools",
          "[How to Speed Up a Local LLM](/local-llms/double-local-llm-speed) -- Settings that change tokens per second",
          "[How to Run Local LLMs on a Laptop](/local-llms/local-llm-on-laptop) -- Laptop-specific thermal and battery optimization",
          "[Best Beginner Local LLM Models](/local-llms/best-beginner-local-llm-models) -- Model recommendations for 8 GB RAM"
        ]
      },
      "moreTroubleshooting": {
        "title": "Where to Find More Help",
        "content": "For laptop issues such as thermal throttling and battery drain, see [How to Run Local LLMs on a Laptop](/local-llms/local-llm-on-laptop). For security and privacy settings, see [Local LLM Security & Privacy Checklist](/local-llms/local-llm-security-privacy-checklist). The [Ollama issue tracker](https://github.com/ollama/ollama/issues) and the [LM Studio bug tracker](https://github.com/lmstudio-ai/lmstudio-bug-tracker/issues) are the places to check for known, model-specific bugs."
      },
      "commonMistakes": {
        "title": "Common Mistakes in Local LLM Troubleshooting",
        "items": [
          "**Confusing out-of-memory errors with hardware failure.** The error means the model does not fit; use a smaller model, a lower quantization or a shorter context.",
          "**Not checking where the model runs.** `ollama ps` shows whether a model is on the GPU, the CPU or split, before you change anything else.",
          "**Copying driver numbers from old guides.** Check the current Ollama or LM Studio documentation for your GPU, and `nvidia-smi` for your own driver.",
          "**Using a wrong tag in Ollama.** `llama3.2` means `llama3.2:latest`, currently the same model as `llama3.2:3b`; other sizes such as `llama3.2:1b` need their own tag. Run `ollama list` to see the exact names.",
          "**Not restarting Ollama after a driver update.** Ollama detects the GPU at startup, so restart it after updating the driver.",
          "**Exposing the API by accident.** Binding to `0.0.0.0` makes the API reachable from the network; use `127.0.0.1` for local use."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "Ollama. Troubleshooting (logs, NVIDIA and AMD discovery, containers). [github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx) -- read 2026-12-11.",
          "Ollama. GPU support (compute capability, drivers, ROCm, Vulkan, device selection). [github.com/ollama/ollama/blob/main/docs/gpu.mdx](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) -- read 2026-12-11.",
          "Ollama. FAQ (context length, ps, keep-alive). [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- read 2026-12-11.",
          "Ollama. Modelfile reference (num_ctx, num_predict, stop). [github.com/ollama/ollama/blob/main/docs/modelfile.mdx](https://github.com/ollama/ollama/blob/main/docs/modelfile.mdx) -- read 2026-12-11.",
          "LM Studio. lms runtime command. [lmstudio.ai/docs/cli/runtime/runtime](https://lmstudio.ai/docs/cli/runtime/runtime) -- read 2026-12-11.",
          "LM Studio. Per-model settings (GPU offload, context size, Flash Attention). [lmstudio.ai/docs/app/advanced/per-model](https://lmstudio.ai/docs/app/advanced/per-model) -- read 2026-12-11."
        ]
      }
    }
  },
  "de": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Getting Started",
    "title": "Lokale LLM-Fehler beheben 2026: 12 häufige Probleme in Ollama und LM Studio",
    "heroImage": "/images/troubleshooting-local-llm-setup-overview-hero-de.webp",
    "seoTitle": "Lokale LLM-Fehler beheben: OOM, GPU und Port 11434",
    "twitterDescription": "Lokale LLM-Fehler beheben: zu wenig Speicher, GPU nicht erkannt, Port 11434, LM-Studio-Fehler. Befehle aus der Ollama-Doku.",
    "intro": "Die häufigsten Fehler bei lokalen LLMs sind Out-of-Memory-Abstürze, eine nicht genutzte GPU, langsame Ausgabe, verweigerte Verbindungen am API-Port, Modelle, die mitten in der Antwort stoppen, sowie Lade- und Hardware-Erkennungsfehler in LM Studio. Dieser Leitfaden nennt Prüfungen und Befehle für 12 davon, gestützt auf die Dokumentation von Ollama und LM Studio. Ollama lauscht standardmäßig auf Port 11434, LM Studio auf Port 1234.",
    "metaDescription": "12 lokale LLM-Fehler beheben: zu wenig Speicher, GPU nicht erkannt, Port 11434 verweigert, Abbruch mitten in der Antwort, LM-Studio-Fehler. Mit Befehlen.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Die meisten lokalen LLM-Fehler gehen auf Speicher, Treiber oder einen nicht laufenden Dienst zurück. Prüfen Sie, wo das Modell läuft (`ollama ps`), lesen Sie das Server-Log und ändern Sie jeweils nur eine Sache.**",
    "audience": "Anfänger, die ihr erstes lokales LLM auf Consumer-Hardware ausführen",
    "readTime": "9 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "primaryTerm": "Fehlersuche bei lokalem LLM",
    "toc": [
      {
        "label": "Zusammenfassung",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Fehler 1: Zu wenig Speicher",
        "anchor": "#error-1-out-of-memory"
      },
      {
        "label": "Fehler 2: GPU nicht erkannt",
        "anchor": "#error-2-gpu-not-detected"
      },
      {
        "label": "Fehler 3: Sehr langsame Inferenz",
        "anchor": "#error-3-very-slow-inference"
      },
      {
        "label": "Fehler 4: Verbindung verweigert",
        "anchor": "#error-4-connection-refused"
      },
      {
        "label": "Fehler 5: Modell nicht gefunden",
        "anchor": "#error-5-model-not-found"
      },
      {
        "label": "Fehler 6: Beschädigte Modelldatei",
        "anchor": "#error-6-corrupted-model-file"
      },
      {
        "label": "Fehler 7: CUDA-/ROCm-Fehler",
        "anchor": "#error-7-cuda-errors"
      },
      {
        "label": "Fehler 8: Unsinnige oder sich wiederholende Ausgabe",
        "anchor": "#error-8-garbled-output"
      },
      {
        "label": "Fehler 9: Port bereits belegt",
        "anchor": "#error-9-port-already-in-use"
      },
      {
        "label": "Fehler 10: Modell stoppt mitten in der Antwort",
        "anchor": "#error-10-model-stops-mid-response"
      },
      {
        "label": "Fehler 11: Unerwarteter Remote-Host",
        "anchor": "#error-11-unexpected-remote-host"
      },
      {
        "label": "Fehler 12: LM-Studio-Hardwareerkennung und Ladefehler",
        "anchor": "#error-12-lm-studio-survey-and-load-failures"
      },
      {
        "label": "Häufig gestellte Fragen",
        "anchor": "faq"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Die meisten lokalen LLM-Fehler -- zu wenig Speicher, GPU nicht erkannt, langsame Ausgabe, verweigerte Verbindung, ein Modell, das mitten in der Antwort stoppt -- gehen auf Speichergrenzen, Treiber oder einen gestoppten Dienst zurück, und für jeden gibt es eine Prüfung im Terminal."
          },
          {
            "type": "plain-terms",
            "text": "Wenn ein lokales KI-Setup nicht funktioniert, liegt es meist an einem von wenigen bekannten Problemen: Das Modell passt nicht in den Speicher, die Grafikkarte wird nicht genutzt, der Server läuft nicht, oder App und Runtime passen nicht zusammen. Schauen Sie, wo das Modell läuft, lesen Sie das Log und ändern Sie nur eine Sache auf einmal."
          }
        ],
        "items": [
          "Zu wenig Speicher: kleineres Modell oder niedrigere Quantisierung wählen, andere Apps schließen oder die Kontextlänge verringern.",
          "GPU unter NVIDIA nicht erkannt: Ollama nennt Compute Capability 5.0+ und Treiber 550+ (570+ für Compute Capability 5.0 bis 6.2). `nvidia-smi` zeigt Ihren Treiber.",
          "Langsame Ausgabe: `ollama ps` ausführen. `100% CPU` oder eine CPU/GPU-Aufteilung in der Spalte Processor bedeutet, dass das Modell nicht vollständig auf der GPU liegt.",
          "Verbindung verweigert: Der Server läuft nicht. Starten Sie ihn mit `ollama serve` oder starten Sie den Dienst neu.",
          "Modell stoppt mitten in der Antwort: zuerst die Kontextlänge prüfen, dann `num_predict` und Stoppsequenzen.",
          "LM Studio \"Error surveying hardware\" oder Ladefehler: LM Studio und Runtimes aktualisieren, dann Kontextlänge oder Modellgröße verringern."
        ]
      },
      "error1": {
        "id": "error-1-out-of-memory",
        "title": "Fehler 1: \"Out of Memory\" / Absturz wegen zu wenig Speicher",
        "content": "**Ein Out-of-Memory-Fehler bedeutet, dass Modell, Kontext und Runtime mehr Speicher brauchen, als frei ist -- nicht, dass die Hardware defekt ist.** Wie Quantisierung den Speicherbedarf senkt, erklärt [LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained).",
        "items": [
          "**Prüfen Sie den freien Speicher** mit den Befehlen unten.",
          "**Wählen Sie eine kleinere Quantisierung.** Auf der Modellseite (bei Ollama ollama.com/library/<Modell>/tags) wählen Sie einen Tag mit weniger Bit, etwa `q4_K_M` statt `q8_0`.",
          "**Schließen Sie andere Anwendungen** vor dem Laden des Modells; Browser und andere Apps belegen Speicher, den das Modell nutzen könnte.",
          "**Wählen Sie ein kleineres Modell,** zum Beispiel `llama3.2:3b` statt eines 8B-Modells.",
          "**Verringern Sie die Kontextlänge.** Der KV-Cache wächst mit dem Kontext; ein kleinerer Kontext senkt den Speicherbedarf (Einstellung siehe Fehler 10)."
        ],
        "codeBlock": "# Linux\nfree -h\n\n# macOS: Activity Monitor > Memory tab, or in a terminal\nmemory_pressure\n\n# Windows (PowerShell): free physical memory in KB\nGet-CimInstance Win32_OperatingSystem | Select-Object FreePhysicalMemory",
        "codeLanguage": "bash"
      },
      "error2": {
        "id": "error-2-gpu-not-detected",
        "title": "Fehler 2: GPU wird nicht genutzt (nur CPU)",
        "content": [
          "**Wird die GPU nicht genutzt, läuft das Modell auf der CPU und ist deutlich langsamer -- prüfen Sie zuerst die Treiberinstallation.** Kontrollieren Sie, ob Ihre GPU für das System und für Ollama sichtbar ist:"
        ],
        "codeBlock": "# NVIDIA: GPU name and driver version\nnvidia-smi\n\n# AMD on Linux: list the GPUs ROCm can see\nrocminfo\n\n# macOS: GPU model and Metal support\nsystem_profiler SPDisplaysDataType\n\n# Ollama: PROCESSOR column shows 100% GPU, 100% CPU or a split\nollama ps",
        "codeLanguage": "bash"
      },
      "error2Fixes": {
        "title": "Wie aktivieren Sie die GPU in Ollama?",
        "items": [
          "**NVIDIA:** Die GPU-Dokumentation von Ollama nennt Compute Capability 5.0 oder höher und Treiber 550 oder neuer, für Karten mit Compute Capability 5.0 bis 6.2 Treiber 570 oder neuer. Aktualisieren Sie den Treiber und starten Sie Ollama neu, damit die GPU erneut erkannt wird.",
          "**AMD unter Linux:** Ollama benötigt den ROCm-v7-Treiber. Für eine nicht unterstützte Karte können Sie mit `HSA_OVERRIDE_GFX_VERSION` das nächstliegende unterstützte Ziel versuchen (Beispiel der Dokumentation: `10.3.0` für eine gfx1034-Karte); übernehmen Sie keinen Wert, ohne Ihre Karte zu prüfen.",
          "**Vulkan (Windows und Linux):** Ollama nutzt Vulkan standardmäßig, wenn das Backend installiert ist. `OLLAMA_VULKAN=0` schaltet es ab.",
          "**Apple Silicon:** Ollama verwendet die Metal-API. Bestätigen Sie mit `ollama ps`, nachdem ein Modell geladen ist.",
          "**Mehrere GPUs:** `CUDA_VISIBLE_DEVICES` (NVIDIA) oder `ROCR_VISIBLE_DEVICES` (AMD) wählt, welche GPUs Ollama nutzen darf."
        ]
      },
      "error3": {
        "id": "error-3-very-slow-inference",
        "title": "Fehler 3: Sehr langsame Inferenz",
        "content": "**Sehr langsame Ausgabe bedeutet meist, dass das Modell auf der CPU läuft oder nur teilweise auf der GPU, weil es nicht in den VRAM passt.** Die Geschwindigkeit hängt von Hardware, Modell und Kontext ab; vergleichen Sie daher mit Ihren eigenen früheren Läufen statt mit Zahlen von anderen Rechnern.",
        "items": [
          "**Prüfen Sie, wo das Modell läuft:** `ollama ps` zeigt `100% GPU`, `100% CPU` oder eine Aufteilung wie `48%/52% CPU/GPU`.",
          "**Bei einer Aufteilung passt das Modell nicht:** nehmen Sie ein kleineres Modell, eine niedrigere Quantisierung oder einen kürzeren Kontext, damit es auf der GPU bleibt.",
          "**Schließen Sie andere Programme, die die GPU nutzen,** und führen Sie es erneut aus.",
          "**LM Studio:** prüfen Sie im Ladedialog die Einstellung für GPU-Offload und die Kontextlänge.",
          "Weitere Einstellungen, die die Geschwindigkeit verändern, stehen in [Lokales LLM beschleunigen](/de/local-llms/double-local-llm-speed)."
        ]
      },
      "error4": {
        "id": "error-4-connection-refused",
        "title": "Fehler 4: \"Connection refused\" beim API-Aufruf",
        "content": "**\"Connection refused\" bedeutet, dass nichts auf dem Port lauscht -- die Ollama-API unter `localhost:11434` antwortet nur, solange der Server läuft.** Starten Sie ihn vor API-Aufrufen. In LM Studio starten Sie den lokalen Server (Standardport 1234) in der App.",
        "codeBlock": "# Start Ollama manually\nollama serve\n\n# On Linux with systemd: restart the service\nsudo systemctl restart ollama\n\n# Verify it is running\ncurl http://localhost:11434\n# Expected: \"Ollama is running\"",
        "codeLanguage": "bash"
      },
      "error5": {
        "id": "error-5-model-not-found",
        "title": "Fehler 5: \"Model not found\"",
        "content": [
          "**\"Model not found\" bedeutet, dass der Name in Ihrem Befehl keinem heruntergeladenen Modell entspricht.** Ollama-Modellnamen enthalten Tags, und der Name muss zu dem passen, was `ollama list` anzeigt."
        ],
        "codeBlock": "# List all downloaded models\nollama list\n\n# Pull a model if it is missing\nollama pull llama3.2\n\n# Tags matter: \"llama3.2\" means llama3.2:latest (currently the 3B model); other sizes need their own tag, e.g. llama3.2:1b",
        "codeLanguage": "bash"
      },
      "error6": {
        "id": "error-6-corrupted-model-file",
        "title": "Fehler 6: Beschädigte Modelldatei",
        "content": "**Eine Modelldatei, die nach einem unterbrochenen Download nicht lädt, können Sie entfernen und neu herunterladen.** In LM Studio löschen Sie das Modell im Tab My Models und laden es erneut herunter.",
        "codeBlock": "# Remove the model\nollama rm llama3.2\n\n# Download it again\nollama pull llama3.2",
        "codeLanguage": "bash"
      },
      "error6lmstudio": {
        "id": "error-6b-lm-studio-model-resolution",
        "title": "Fehler 6b: \"Failed to resolve model\" in LM Studio",
        "content": "**\"Failed to resolve model ...\" bedeutet, dass LM Studio die Modellreferenz keinen nutzbaren Dateien zuordnen kann.** Probieren Sie diese Schritte; Menünamen können sich zwischen Versionen unterscheiden.",
        "items": [
          "**Öffnen Sie My Models und entfernen Sie den fehlgeschlagenen Eintrag,** suchen Sie das Modell dann im Modellbrowser und laden Sie es erneut herunter.",
          "**Aktualisieren Sie LM Studio** und seine Runtimes und versuchen Sie es erneut.",
          "**Prüfen Sie, ob die Modelldateien vollständig sind,** im Modellverzeichnis, das unter My Models angezeigt wird."
        ]
      },
      "error6format": {
        "id": "error-6c-incompatible-format",
        "title": "Fehler 6c: \"No compatible options\" oder \"No LM Runtime found for model format\"",
        "content": "**Diese Fehler bedeuten, dass die installierten Runtimes dieses Modellformat nicht ausführen können -- nicht, dass der Download beschädigt ist.** Das passiert, wenn eine `.safetensors`- oder reine MLX-Datei mit einer llama.cpp-basierten Runtime geladen wird oder wenn eine GGUF-Datei eine neuere Runtime braucht als die installierte.",
        "items": [
          "**Prüfen Sie das Dateiformat:** Ollama und die llama.cpp-basierten Runtimes in LM Studio führen GGUF-Dateien aus. MLX-Builds laufen auf Apple Silicon mit der MLX-Runtime.",
          "**Öffnen Sie den Runtime-Manager** (Strg+Umschalt+R unter Windows und Linux, Cmd+Umschalt+R auf dem Mac), um eine Runtime zu aktualisieren oder auszuwählen, oder nutzen Sie die Kommandozeile unten.",
          "**Laden Sie eine GGUF-Version des Modells,** falls es ein `.safetensors`-Repository war."
        ],
        "codeBlock": "# LM Studio command line: list, update and select runtimes\nlms runtime ls\nlms runtime update\nlms runtime select",
        "codeLanguage": "bash"
      },
      "error7": {
        "id": "error-7-cuda-errors",
        "title": "Fehler 7: CUDA-/ROCm-Initialisierungsfehler",
        "content": "**CUDA- und ROCm-Fehler weisen meist auf ein Treiberproblem, eine nicht unterstützte Karte oder eine Runtime hin, die die GPU nicht erreicht -- aktualisieren Sie den Treiber und lesen Sie das Server-Log.**",
        "items": [
          "**NVIDIA-Fehlercodes im Ollama-Log** (3 nicht initialisiert, 46 Gerät nicht verfügbar, 100 kein Gerät, 999 unbekannt): Die Troubleshooting-Seite von Ollama empfiehlt, `nvidia_uvm` neu zu laden, den Treiber zu aktualisieren und neu zu starten (Befehle unten).",
          "**\"No kernel image available\" oder eine Karte, die nie aufgeführt wird:** Die GPU liegt möglicherweise unter dem dokumentierten Minimum von Compute Capability 5.0.",
          "**AMD: \"failed to finish discovery before timeout\":** Laut Ollama-Dokumentation ist der Treiber wahrscheinlich ROCm 6.x oder älter; aktualisieren Sie auf ROCm v7 und starten Sie neu. Prüfen Sie außerdem, ob Ihr Benutzer in der Gruppe `video` oder `render` ist.",
          "**Container:** testen Sie mit `docker run --gpus all ubuntu nvidia-smi`, bevor Sie Ollama verdächtigen.",
          "**Eine zweite GPU lässt die Runtime abstürzen:** starten Sie Ollama mit `CUDA_VISIBLE_DEVICES=0`, um nur die erste GPU zu nutzen."
        ],
        "codeBlock": "# Zuerst Ollama und alle CUDA-Programme beenden (sudo systemctl stop ollama); rmmod schlägt fehl, solange das Modul benutzt wird. Nur Linux; bei weiterem Fehler neu starten.\n# NVIDIA on Linux: reload the unified-memory driver, then retry\nsudo nvidia-modprobe -u\nsudo rmmod nvidia_uvm\nsudo modprobe nvidia_uvm\n\n# More detail on CUDA errors, then read the kernel log\nCUDA_ERROR_LEVEL=50 ollama serve\nsudo dmesg | grep -i nvrm\nsudo dmesg | grep -i nvidia\n\n# Use only the first GPU (helps when a second GPU crashes the runtime)\nCUDA_VISIBLE_DEVICES=0 ollama serve\n\n# AMD on Linux: more detail\nAMD_LOG_LEVEL=3 OLLAMA_DEBUG=1 ollama serve\nsudo dmesg | grep -i amdgpu\nsudo dmesg | grep -i kfd\n\n# Logs: macOS\ncat ~/.ollama/logs/server.log\n# Logs: Linux with systemd\njournalctl -u ollama --no-pager --follow --pager-end",
        "codeLanguage": "bash"
      },
      "error8": {
        "id": "error-8-garbled-output",
        "title": "Fehler 8: Unsinnige, sich wiederholende oder verstümmelte Ausgabe",
        "content": [
          "**Verstümmelte Ausgabe entsteht oft durch ein falsches Prompt-Template, ein Basismodell, das als Chatmodell genutzt wird, einen beschädigten Download oder einen zu kleinen oder zu stark quantisierten Kontext.** Gehen Sie die Ursachen in dieser Reihenfolge durch.",
          "Basisvarianten (Textvervollständigung) setzen Text fort, statt zu antworten. Prüfen Sie in der Ollama-Bibliothek auf der Modellseite, ob es einen Tag wie `-text` gibt; die meisten Standard-Tags sind für Chat abgestimmt. Bei Downloads von Hugging Face prüfen Sie, ob der Name `Instruct` oder `chat` enthält.",
          "Ist das Template korrekt, laden Sie das Modell neu herunter (Fehler 6), probieren eine Quantisierung mit mehr Bit und testen ohne quantisierten KV-Cache. Bei mehreren AMD-GPUs verlinkt die Troubleshooting-Seite von Ollama eine eigene Anleitung für unsinnige Ausgabe. Das Wechseln von Modellvarianten in der Oberfläche beschreibt [LM Studio installieren](/de/local-llms/how-to-install-lm-studio)."
        ]
      },
      "error9": {
        "id": "error-9-port-already-in-use",
        "title": "Fehler 9: \"Address already in use\" -- Portkonflikt",
        "content": "**\"Address already in use\" bedeutet, dass ein anderer Prozess Port 11434 (Ollama) oder 1234 (LM Studio) belegt.** Suchen Sie den Prozess, beenden Sie ihn oder starten Sie auf einem anderen Port. Binden Sie an `127.0.0.1` statt an `0.0.0.0`, außer andere Geräte im Netzwerk sollen die API erreichen.",
        "codeBlock": "# macOS/Linux: find what is using port 11434\nlsof -i :11434\n\n# Windows (cmd): find the process ID\nnetstat -ano | findstr :11434\n\n# macOS/Linux: stop it by process ID (use kill -9 only as a last resort)\nkill <PID>\n\n# Windows (cmd): stop it by process ID\ntaskkill /PID <PID> /F\n\n# Or run Ollama on another local port\nOLLAMA_HOST=127.0.0.1:11435 ollama serve",
        "codeLanguage": "bash"
      },
      "error10": {
        "id": "error-10-model-stops-mid-response",
        "title": "Fehler 10: Modell stoppt mitten in der Antwort",
        "content": "**Ein Modell, das mitten in der Antwort stoppt, hat meist das Kontextlimit, ein niedriges `num_predict`, eine Stoppsequenz oder ein Client-Timeout erreicht.** Der Standardkontext von Ollama hängt vom VRAM ab: 4k unter 24 GiB, 32k ab 24 GiB und 256k ab 48 GiB ([Ollama-Dokumentation](https://docs.ollama.com/context-length), gelesen am 2026-12-11). `OLLAMA_CONTEXT_LENGTH` oder `num_ctx` überschreibt ihn; setzen Sie einen der beiden ausdrücklich, wenn es darauf ankommt.",
        "items": [
          "**Erhöhen Sie die Kontextlänge** mit `OLLAMA_CONTEXT_LENGTH`, `/set parameter num_ctx` oder `PARAMETER num_ctx` in einem Modelfile. Ein größerer Kontext braucht mehr Speicher.",
          "**Prüfen Sie `num_predict`:** Der dokumentierte Standard ist -1 (unbegrenzt); ein niedriger Wert schneidet die Ausgabe ab.",
          "**Prüfen Sie Stoppsequenzen** im Modelfile und im Template auf Muster, die die Erzeugung früh beenden.",
          "**Prüfen Sie den Client:** Manche Tools schließen den Stream nach einem Timeout. Lesen Sie das Server-Log (Fehler 7), um zu sehen, ob Server oder Client gestoppt hat."
        ],
        "codeBlock": "# Raise the context window for the Ollama server (uses more memory)\nOLLAMA_CONTEXT_LENGTH=8192 ollama serve\n\n# Or for one interactive session\nollama run llama3.2\n>>> /set parameter num_ctx 8192",
        "codeLanguage": "bash"
      },
      "error11": {
        "id": "error-11-unexpected-remote-host",
        "title": "Fehler 11: \"Failed to load LLM client\" -- unerwarteter Remote-Host",
        "content": "**Ein Fehler \"failed to load LLM client: [Hostname]:443\" bedeutet, dass die Anwendung einen externen Server per HTTPS erreichen will, nicht Ihr lokales Ollama oder LM Studio.** Ollama und LM Studio führen Modelle auf Ihrem Rechner aus und kontaktieren die Server ihrer Anbieter für Downloads und optionale Online-Funktionen. Eine unbekannte Domain in dieser Meldung deutet auf eine Drittanbieter-App oder einen Fork mit eingebautem Remote-Endpunkt hin, der gerade nicht erreichbar ist.",
        "items": [
          "**Finden Sie heraus, welche App den Fehler auslöst;** die Meldung stammt nicht direkt von Ollama oder LM Studio. Prüfen Sie Einstellungen und Dokumentation der App auf den aufgerufenen Endpunkt.",
          "**Prüfen Sie Ihr Netzwerk:** Soll die App einen Cloud-Dienst nutzen, stellen Sie sicher, dass Firewall, VPN oder Virenschutz ausgehendes HTTPS auf Port 443 zu diesem Host nicht blockieren.",
          "**Für lokale Inferenz richten Sie den Client auf den lokalen Server:** Ollama unter `localhost:11434` oder LM Studio unter `localhost:1234`.",
          "**Geben Sie keine API-Schlüssel oder Zugangsdaten in einen unbekannten Client ein,** bis Sie wissen, was der Remote-Endpunkt ist und warum die App ihn braucht."
        ]
      },
      "error12": {
        "id": "error-12-lm-studio-survey-and-load-failures",
        "title": "Fehler 12: LM Studio \"Error surveying hardware\", \"0 GPUs detected\" und Ladefehler",
        "content": "**Diese LM-Studio-Meldungen bedeuten, dass die App Ihre GPU nicht lesen konnte oder dass Modell plus Kontext nicht in den Speicher passen.** Die Schritte unten sind allgemeine Fehlersuche; die Runtime-Befehle stehen in der Dokumentation von LM Studio, und der Wortlaut der Meldungen kann sich zwischen Versionen ändern.",
        "items": [
          "**\"Error surveying hardware\" oder \"0 GPUs detected\":** LM Studio aktualisieren, dann den Runtime-Manager öffnen (Strg+Umschalt+R, auf dem Mac Cmd+Umschalt+R) und eine andere Runtime aktualisieren oder auswählen, um das Problem einzugrenzen. Treiber mit `nvidia-smi` oder `rocminfo` prüfen (Fehler 2).",
          "**\"The selected model could not be loaded because your machine does not have enough available memory\":** andere Apps schließen, ein kleineres Modell oder eine niedrigere Quantisierung wählen oder die Kontextlänge im Ladedialog verringern. Die Meldung verweist auch auf Model-Loading-Guardrails in den App-Einstellungen; sie zu lockern schafft keinen Speicher, ein Modell, das wirklich nicht passt, kann also weiterhin scheitern oder das System bremsen.",
          "**\"Failed to initialize the context\" mit \"failed to allocate\"-Meldungen (KV-Cache oder Compute-Puffer):** Der Kontext ist zu groß für den freien Speicher. Verringern Sie Kontextlänge oder GPU-Offload im Ladedialog; LM Studio dokumentiert modellbezogene Einstellungen für GPU-Offload, Kontextgröße und Flash Attention.",
          "**Absturz beim Start auf einem Rechner mit zwei GPUs:** Blenden Sie die zusätzliche GPU vor dem Start mit `CUDA_VISIBLE_DEVICES=0` aus oder aktualisieren Sie den Treiber."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Was verursacht OOM-Fehler bei lokalen LLMs?",
            "a": "OOM-Fehler (Out of Memory) entstehen, wenn Modell, Kontext und Runtime mehr Speicher brauchen, als frei ist. Wählen Sie ein kleineres Modell oder eine niedrigere Quantisierung, schließen Sie andere Apps und verringern Sie die Kontextlänge. Prüfen Sie zuerst den freien Speicher mit `free -h` unter Linux oder der Aktivitätsanzeige auf macOS."
          },
          {
            "q": "Warum erkennt Ollama meine GPU nicht?",
            "a": "Die GPU-Dokumentation von Ollama nennt für NVIDIA Compute Capability 5.0 oder höher mit Treiber 550 oder neuer (570 oder neuer bei Compute Capability 5.0 bis 6.2) und den ROCm-v7-Treiber für AMD unter Linux. Prüfen Sie mit `nvidia-smi` oder `rocminfo`, aktualisieren Sie den Treiber, starten Sie Ollama neu und lesen Sie das Log. Apple Silicon nutzt Metal."
          },
          {
            "q": "Warum wird Port 11434 verweigert, wenn ich Ollama starte?",
            "a": "Port 11434 wird verweigert, wenn der Ollama-Server nicht läuft. Starten Sie ihn mit `ollama serve` und prüfen Sie `curl http://localhost:11434`; die erwartete Antwort ist \"Ollama is running\". Unter Linux mit systemd starten Sie den Dienst mit `sudo systemctl restart ollama` neu."
          },
          {
            "q": "Warum läuft mein lokales LLM auf der CPU statt auf der GPU?",
            "a": "Möglicherweise wird die GPU nicht erkannt, oder das Modell passt nicht in den VRAM und wird zwischen GPU und CPU aufgeteilt. Führen Sie `ollama ps` aus und lesen Sie die Spalte Processor. Aktualisieren Sie den Treiber, nehmen Sie ein kleineres Modell, eine niedrigere Quantisierung oder einen kürzeren Kontext und starten Sie Ollama nach einem Treiber-Update neu."
          },
          {
            "q": "Wo finde ich die Ollama-Logs?",
            "a": "Auf macOS: `~/.ollama/logs/server.log`. Unter Linux mit systemd: `journalctl -u ollama --no-pager --follow --pager-end`. In einem Container: `docker logs <Containername>`. Unter Windows öffnen Sie `%LOCALAPPDATA%\\Ollama` im Explorer. Mit `OLLAMA_DEBUG=1` erhalten Sie mehr Details bei der GPU-Erkennung."
          },
          {
            "q": "Wie behebe ich einen beschädigten Ollama-Modelldownload?",
            "a": "Löschen Sie das Modell und laden Sie es neu herunter: `ollama rm <Modellname>`, dann `ollama pull <Modellname>`. Das hilft, wenn ein Pull unterbrochen wurde und das Modell nicht lädt."
          },
          {
            "q": "Wie prüfe ich, ob Ollama meine GPU nutzt?",
            "a": "Führen Sie `ollama ps` aus, während ein Modell geladen ist. Die Spalte Processor zeigt `100% GPU`, `100% CPU` oder eine Aufteilung. Unter NVIDIA können Sie zusätzlich `nvidia-smi -l 1` beobachten; bleibt die GPU-Auslastung während der Erzeugung bei 0 %, läuft das Modell nicht auf der GPU."
          },
          {
            "q": "Warum bricht die Erzeugung meines LLM vorzeitig ab?",
            "a": "Häufige Ursachen sind das Kontextlimit, ein niedriges `num_predict` (Standard -1, unbegrenzt), Stoppsequenzen im Modelfile oder Template und Client-Timeouts. Erhöhen Sie den Kontext mit `OLLAMA_CONTEXT_LENGTH` oder `num_ctx` und lesen Sie das Server-Log, um zu sehen, welche Seite gestoppt hat."
          },
          {
            "q": "LM Studio zeigt \"0 GPUs detected\" oder \"Error surveying hardware\". Was tun?",
            "a": "Aktualisieren Sie LM Studio, öffnen Sie den Runtime-Manager (Strg+Umschalt+R, auf dem Mac Cmd+Umschalt+R), aktualisieren oder wechseln Sie die Runtime und prüfen Sie mit `nvidia-smi` oder `rocminfo`, ob der GPU-Treiber funktioniert. Bei zwei GPUs probieren Sie vor dem Start `CUDA_VISIBLE_DEVICES=0`."
          },
          {
            "q": "LM Studio meldet, das Modell konnte wegen Speicher nicht geladen werden. Was tun?",
            "a": "Schließen Sie andere Apps, wählen Sie ein kleineres Modell oder eine niedrigere Quantisierung und verringern Sie Kontextlänge oder GPU-Offload im Ladedialog. Eine \"failed to allocate\"-Meldung für KV-Cache oder Compute-Puffer deutet auf einen Kontext hin, der für den freien Speicher zu groß ist."
          }
        ]
      },
      "relatedReading": {
        "title": "Weiterführende Artikel",
        "items": [
          "[LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained) -- Warum Q4_K_M ein verbreiteter Standard ist und wie Quantisierung den Speicher beeinflusst",
          "[Hardware-Leitfaden für lokale LLMs](/de/local-llms/local-llm-hardware-guide) -- Hardwareanforderungen für 7B–70B-Modelle",
          "[Ollama installieren](/de/local-llms/how-to-install-ollama) -- Installations- und Einrichtungsanleitung",
          "[Ollama vs LM Studio](/de/local-llms/ollama-vs-lm-studio) -- Vergleich zweier verbreiteter Tools für lokale LLMs",
          "[Lokales LLM beschleunigen](/de/local-llms/double-local-llm-speed) -- Einstellungen, die Tokens pro Sekunde verändern",
          "[Lokale LLMs auf dem Laptop](/de/local-llms/local-llm-on-laptop) -- Thermik und Akku auf Laptops",
          "[Beste lokale LLM-Modelle für Einsteiger](/de/local-llms/best-beginner-local-llm-models) -- Modellempfehlungen für 8 GB RAM"
        ]
      },
      "moreTroubleshooting": {
        "title": "Wo Sie weitere Hilfe finden",
        "content": "Für Laptop-Probleme wie thermische Drosselung und Akkuverbrauch siehe [Lokale LLMs auf dem Laptop](/de/local-llms/local-llm-on-laptop). Zu Sicherheits- und Datenschutzeinstellungen siehe [Sicherheits- und Datenschutz-Checkliste für lokale LLMs](/de/local-llms/local-llm-security-privacy-checklist). Den [Ollama-Issue-Tracker](https://github.com/ollama/ollama/issues) und den [LM-Studio-Bug-Tracker](https://github.com/lmstudio-ai/lmstudio-bug-tracker/issues) prüfen Sie auf bekannte, modellspezifische Fehler."
      },
      "commonMistakes": {
        "title": "Häufige Fehler bei der Fehlersuche",
        "items": [
          "**OOM-Fehler mit Hardwaredefekt verwechseln.** Der Fehler bedeutet, dass das Modell nicht passt; nehmen Sie ein kleineres Modell, eine niedrigere Quantisierung oder einen kürzeren Kontext.",
          "**Nicht prüfen, wo das Modell läuft.** `ollama ps` zeigt, ob ein Modell auf GPU, CPU oder geteilt läuft, bevor Sie etwas anderes ändern.",
          "**Treibernummern aus alten Anleitungen übernehmen.** Prüfen Sie die aktuelle Dokumentation von Ollama oder LM Studio für Ihre GPU und `nvidia-smi` für Ihren eigenen Treiber.",
          "**Falschen Tag in Ollama verwenden.** `llama3.2` steht für `llama3.2:latest`, derzeit dasselbe Modell wie `llama3.2:3b`; andere Größen wie `llama3.2:1b` brauchen ihren eigenen Tag. `ollama list` zeigt die genauen Namen.",
          "**Ollama nach einem Treiber-Update nicht neu starten.** Ollama erkennt die GPU beim Start; starten Sie es nach dem Treiber-Update neu.",
          "**Die API versehentlich freigeben.** Das Binden an `0.0.0.0` macht die API im Netzwerk erreichbar; nutzen Sie `127.0.0.1` für den lokalen Einsatz."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "Ollama. Troubleshooting (Logs, NVIDIA- und AMD-Erkennung, Container). [github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx) -- gelesen am 2026-12-11.",
          "Ollama. GPU-Unterstützung (Compute Capability, Treiber, ROCm, Vulkan, Geräteauswahl). [github.com/ollama/ollama/blob/main/docs/gpu.mdx](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) -- gelesen am 2026-12-11.",
          "Ollama. FAQ (Kontextlänge, ps, Keep-Alive). [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- gelesen am 2026-12-11.",
          "Ollama. Modelfile-Referenz (num_ctx, num_predict, stop). [github.com/ollama/ollama/blob/main/docs/modelfile.mdx](https://github.com/ollama/ollama/blob/main/docs/modelfile.mdx) -- gelesen am 2026-12-11.",
          "LM Studio. Befehl lms runtime. [lmstudio.ai/docs/cli/runtime/runtime](https://lmstudio.ai/docs/cli/runtime/runtime) -- gelesen am 2026-12-11.",
          "LM Studio. Modellbezogene Einstellungen (GPU-Offload, Kontextgröße, Flash Attention). [lmstudio.ai/docs/app/advanced/per-model](https://lmstudio.ai/docs/app/advanced/per-model) -- gelesen am 2026-12-11."
        ]
      }
    }
  },
  "fr": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Getting Started",
    "title": "Corriger les erreurs de LLM local en 2026 : 12 problèmes courants dans Ollama et LM Studio",
    "heroImage": "/images/troubleshooting-local-llm-setup-overview-hero-fr.webp",
    "seoTitle": "Corriger les erreurs de LLM local : OOM, GPU, port 11434",
    "twitterDescription": "Erreurs de LLM local : mémoire insuffisante, GPU non détecté, port 11434, échecs LM Studio. Commandes de la doc Ollama.",
    "intro": "Les erreurs les plus courantes avec un LLM local sont les plantages par manque de mémoire, un GPU non utilisé, une sortie lente, une connexion refusée sur le port de l'API, des modèles qui s'arrêtent en pleine réponse et des échecs de chargement ou de détection matérielle dans LM Studio. Ce guide donne les vérifications et les commandes pour 12 d'entre elles, d'après la documentation d'Ollama et de LM Studio. Ollama écoute par défaut sur le port 11434 et LM Studio sur le port 1234.",
    "metaDescription": "12 erreurs de LLM local : mémoire insuffisante, GPU non détecté, port 11434 refusé, arrêt en pleine réponse, échecs LM Studio. Commandes incluses.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**La plupart des erreurs de LLM local viennent de la mémoire, des pilotes ou d'un service arrêté. Vérifiez où le modèle s'exécute (`ollama ps`), lisez le journal du serveur et ne changez qu'une chose à la fois.**",
    "audience": "Les débutants exécutent leur premier LLM local sur du matériel grand public",
    "readTime": "Lire 9 min",
    "educationalLevel": "Beginner",
    "primaryTerm": "dépannage local LLM",
    "toc": [
      {
        "label": "Résumé",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Erreur 1 : mémoire insuffisante",
        "anchor": "#error-1-out-of-memory"
      },
      {
        "label": "Erreur 2 : GPU non détecté",
        "anchor": "#error-2-gpu-not-detected"
      },
      {
        "label": "Erreur 3 : inférence très lente",
        "anchor": "#error-3-very-slow-inference"
      },
      {
        "label": "Erreur 4 : connexion refusée",
        "anchor": "#error-4-connection-refused"
      },
      {
        "label": "Erreur 5 : modèle introuvable",
        "anchor": "#error-5-model-not-found"
      },
      {
        "label": "Erreur 6 : fichier de modèle corrompu",
        "anchor": "#error-6-corrupted-model-file"
      },
      {
        "label": "Erreur 7 : erreurs CUDA / ROCm",
        "anchor": "#error-7-cuda-errors"
      },
      {
        "label": "Erreur 8 : sortie incohérente ou répétitive",
        "anchor": "#error-8-garbled-output"
      },
      {
        "label": "Erreur 9 : port déjà utilisé",
        "anchor": "#error-9-port-already-in-use"
      },
      {
        "label": "Erreur 10 : le modèle s'arrête en pleine réponse",
        "anchor": "#error-10-model-stops-mid-response"
      },
      {
        "label": "Erreur 11 : hôte distant inattendu",
        "anchor": "#error-11-unexpected-remote-host"
      },
      {
        "label": "Erreur 12 : détection matérielle et chargement dans LM Studio",
        "anchor": "#error-12-lm-studio-survey-and-load-failures"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "faq"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "La plupart des erreurs de LLM local -- mémoire insuffisante, GPU non détecté, sortie lente, connexion refusée, modèle qui s'arrête en pleine réponse -- viennent des limites de mémoire, des pilotes ou d'un service arrêté, et chacune a une vérification faisable dans un terminal."
          },
          {
            "type": "plain-terms",
            "text": "Quand une installation d'IA locale tombe en panne, c'est généralement l'un de quelques problèmes connus : le modèle ne tient pas en mémoire, la carte graphique n'est pas utilisée, le serveur ne tourne pas, ou l'application et le runtime ne correspondent pas. Regardez où le modèle s'exécute, lisez le journal et ne changez qu'une chose à la fois."
          }
        ],
        "items": [
          "Mémoire insuffisante : choisissez un modèle plus petit ou une quantification plus basse, fermez les autres applications ou réduisez la longueur de contexte.",
          "GPU NVIDIA non détecté : Ollama indique une compute capability 5.0+ et un pilote 550+ (570+ pour la compute capability 5.0 à 6.2). `nvidia-smi` affiche votre pilote.",
          "Sortie lente : exécutez `ollama ps`. `100% CPU` ou une répartition CPU/GPU dans la colonne Processor signifie que le modèle n'est pas entièrement sur le GPU.",
          "Connexion refusée : le serveur ne tourne pas. Démarrez-le avec `ollama serve` ou redémarrez le service.",
          "Modèle qui s'arrête en pleine réponse : vérifiez d'abord la longueur de contexte, puis `num_predict` et les séquences d'arrêt.",
          "LM Studio « Error surveying hardware » ou échecs de chargement : mettez à jour LM Studio et ses runtimes, puis réduisez la longueur de contexte ou la taille du modèle."
        ]
      },
      "error1": {
        "id": "error-1-out-of-memory",
        "title": "Erreur 1 : « Out of Memory » / plantage par manque de mémoire",
        "content": "**Une erreur de mémoire insuffisante signifie que le modèle, son contexte et le runtime ont besoin de plus de mémoire que celle disponible -- pas que le matériel est défaillant.** Voir [La quantification des LLM expliquée](/fr/local-llms/llm-quantization-explained) pour comprendre comment elle réduit l'usage mémoire.",
        "items": [
          "**Vérifiez la mémoire disponible** avec les commandes ci-dessous.",
          "**Choisissez une quantification plus petite.** Sur la page du modèle (pour Ollama, ollama.com/library/<modèle>/tags), prenez un tag à moins de bits, par exemple `q4_K_M` plutôt que `q8_0`.",
          "**Fermez les autres applications** avant de charger le modèle ; les navigateurs et autres applications occupent de la mémoire que le modèle pourrait utiliser.",
          "**Choisissez un modèle plus petit,** par exemple `llama3.2:3b` au lieu d'un modèle 8B.",
          "**Réduisez la longueur de contexte.** Le cache KV grandit avec le contexte ; un contexte plus petit réduit la mémoire (réglage à l'erreur 10)."
        ],
        "codeBlock": "# Linux\nfree -h\n\n# macOS: Activity Monitor > Memory tab, or in a terminal\nmemory_pressure\n\n# Windows (PowerShell): free physical memory in KB\nGet-CimInstance Win32_OperatingSystem | Select-Object FreePhysicalMemory",
        "codeLanguage": "bash"
      },
      "error2": {
        "id": "error-2-gpu-not-detected",
        "title": "Erreur 2 : le GPU n'est pas utilisé (CPU seul)",
        "content": [
          "**Si le GPU n'est pas utilisé, le modèle tourne sur le CPU et bien plus lentement -- vérifiez d'abord l'installation du pilote.** Vérifiez que votre GPU est visible du système et d'Ollama :"
        ],
        "codeBlock": "# NVIDIA: GPU name and driver version\nnvidia-smi\n\n# AMD on Linux: list the GPUs ROCm can see\nrocminfo\n\n# macOS: GPU model and Metal support\nsystem_profiler SPDisplaysDataType\n\n# Ollama: PROCESSOR column shows 100% GPU, 100% CPU or a split\nollama ps",
        "codeLanguage": "bash"
      },
      "error2Fixes": {
        "title": "Comment activer le GPU dans Ollama ?",
        "items": [
          "**NVIDIA :** la documentation GPU d'Ollama indique une compute capability 5.0 ou supérieure et un pilote 550 ou plus récent, et un pilote 570 ou plus récent pour les cartes de compute capability 5.0 à 6.2. Mettez à jour le pilote et redémarrez Ollama pour qu'il redétecte le GPU.",
          "**AMD sous Linux :** Ollama nécessite le pilote ROCm v7. Pour une carte non prise en charge, vous pouvez essayer la cible prise en charge la plus proche avec `HSA_OVERRIDE_GFX_VERSION` (l'exemple de la documentation est `10.3.0` pour une carte gfx1034) ; ne copiez pas une valeur sans vérifier votre carte.",
          "**Vulkan (Windows et Linux) :** Ollama utilise Vulkan par défaut lorsque le backend est installé. `OLLAMA_VULKAN=0` le désactive.",
          "**Apple Silicon :** Ollama utilise l'API Metal. Confirmez avec `ollama ps` après le chargement d'un modèle.",
          "**Plusieurs GPU :** `CUDA_VISIBLE_DEVICES` (NVIDIA) ou `ROCR_VISIBLE_DEVICES` (AMD) choisit les GPU qu'Ollama peut utiliser."
        ]
      },
      "error3": {
        "id": "error-3-very-slow-inference",
        "title": "Erreur 3 : inférence très lente",
        "content": "**Une sortie très lente signifie généralement que le modèle tourne sur le CPU, ou seulement en partie sur le GPU parce qu'il ne tient pas en VRAM.** La vitesse dépend du matériel, du modèle et du contexte ; comparez avec vos propres essais précédents plutôt qu'avec des chiffres d'autres machines.",
        "items": [
          "**Vérifiez où le modèle s'exécute :** `ollama ps` affiche `100% GPU`, `100% CPU` ou une répartition comme `48%/52% CPU/GPU`.",
          "**S'il est réparti, le modèle ne tient pas :** utilisez un modèle plus petit, une quantification plus basse ou un contexte plus court pour qu'il reste sur le GPU.",
          "**Fermez les autres programmes qui utilisent le GPU,** puis relancez.",
          "**LM Studio :** vérifiez le réglage de déchargement GPU dans la boîte de chargement du modèle, ainsi que la longueur de contexte.",
          "D'autres réglages qui changent la vitesse figurent dans [Accélérer un LLM local](/fr/local-llms/double-local-llm-speed)."
        ]
      },
      "error4": {
        "id": "error-4-connection-refused",
        "title": "Erreur 4 : « Connection refused » lors d'un appel API",
        "content": "**« Connection refused » signifie que rien n'écoute sur le port -- l'API d'Ollama sur `localhost:11434` ne répond que lorsque le serveur tourne.** Démarrez-le avant les appels API. Dans LM Studio, démarrez le serveur local (port 1234 par défaut) depuis l'application.",
        "codeBlock": "# Start Ollama manually\nollama serve\n\n# On Linux with systemd: restart the service\nsudo systemctl restart ollama\n\n# Verify it is running\ncurl http://localhost:11434\n# Expected: \"Ollama is running\"",
        "codeLanguage": "bash"
      },
      "error5": {
        "id": "error-5-model-not-found",
        "title": "Erreur 5 : « Model not found »",
        "content": [
          "**« Model not found » signifie que le nom dans votre commande ne correspond à aucun modèle téléchargé.** Les noms de modèles Ollama incluent des tags, et le nom doit correspondre à ce qu'affiche `ollama list`."
        ],
        "codeBlock": "# List all downloaded models\nollama list\n\n# Pull a model if it is missing\nollama pull llama3.2\n\n# Tags matter: \"llama3.2\" means llama3.2:latest (currently the 3B model); other sizes need their own tag, e.g. llama3.2:1b",
        "codeLanguage": "bash"
      },
      "error6": {
        "id": "error-6-corrupted-model-file",
        "title": "Erreur 6 : fichier de modèle corrompu",
        "content": "**Un fichier de modèle qui ne se charge pas après un téléchargement interrompu peut être supprimé puis retéléchargé.** Dans LM Studio, supprimez le modèle dans l'onglet My Models et téléchargez-le à nouveau.",
        "codeBlock": "# Remove the model\nollama rm llama3.2\n\n# Download it again\nollama pull llama3.2",
        "codeLanguage": "bash"
      },
      "error6lmstudio": {
        "id": "error-6b-lm-studio-model-resolution",
        "title": "Erreur 6b : « Failed to resolve model » dans LM Studio",
        "content": "**« Failed to resolve model ... » signifie que LM Studio ne peut pas associer la référence du modèle à des fichiers utilisables.** Essayez ces étapes ; les noms de menus peuvent varier selon les versions.",
        "items": [
          "**Ouvrez My Models et supprimez l'entrée en échec,** puis recherchez le même modèle dans le navigateur de modèles et téléchargez-le à nouveau.",
          "**Mettez à jour LM Studio** et ses runtimes, puis réessayez.",
          "**Vérifiez que les fichiers du modèle sont complets** dans le dossier des modèles indiqué sous My Models."
        ]
      },
      "error6format": {
        "id": "error-6c-incompatible-format",
        "title": "Erreur 6c : « No compatible options » ou « No LM Runtime found for model format »",
        "content": "**Ces erreurs signifient que les runtimes installés ne peuvent pas exécuter ce format de modèle -- pas que le téléchargement est corrompu.** Cela arrive quand un fichier `.safetensors` ou MLX seul est chargé avec un runtime basé sur llama.cpp, ou quand un fichier GGUF exige un runtime plus récent que celui installé.",
        "items": [
          "**Vérifiez le format du fichier :** Ollama et les runtimes de LM Studio basés sur llama.cpp exécutent des fichiers GGUF. Les builds MLX tournent sur Apple Silicon avec le runtime MLX.",
          "**Ouvrez le gestionnaire de runtimes** (Ctrl+Maj+R sous Windows et Linux, Cmd+Maj+R sur Mac) pour mettre à jour ou choisir un runtime, ou utilisez la ligne de commande ci-dessous.",
          "**Téléchargez une version GGUF du modèle** s'il s'agissait d'un dépôt `.safetensors`."
        ],
        "codeBlock": "# LM Studio command line: list, update and select runtimes\nlms runtime ls\nlms runtime update\nlms runtime select",
        "codeLanguage": "bash"
      },
      "error7": {
        "id": "error-7-cuda-errors",
        "title": "Erreur 7 : erreurs d'initialisation CUDA / ROCm",
        "content": "**Les erreurs CUDA et ROCm indiquent généralement un problème de pilote, une carte non prise en charge ou un runtime qui n'atteint pas le GPU -- mettez à jour le pilote et lisez le journal du serveur.**",
        "items": [
          "**Codes d'erreur NVIDIA dans le journal d'Ollama** (3 non initialisé, 46 périphérique indisponible, 100 aucun périphérique, 999 inconnu) : la page de dépannage d'Ollama suggère de recharger `nvidia_uvm`, de mettre à jour le pilote et de redémarrer (commandes ci-dessous).",
          "**« No kernel image available » ou une carte jamais listée :** le GPU est peut-être en dessous du minimum documenté par Ollama, la compute capability 5.0.",
          "**AMD : « failed to finish discovery before timeout » :** selon la documentation d'Ollama, le pilote est probablement ROCm 6.x ou plus ancien ; passez à ROCm v7 et redémarrez. Vérifiez aussi que votre utilisateur appartient au groupe `video` ou `render`.",
          "**Conteneurs :** testez avec `docker run --gpus all ubuntu nvidia-smi` avant d'incriminer Ollama.",
          "**Un second GPU fait planter le runtime :** démarrez Ollama avec `CUDA_VISIBLE_DEVICES=0` pour n'utiliser que le premier GPU."
        ],
        "codeBlock": "# Stop Ollama and any CUDA programs first (sudo systemctl stop ollama); rmmod fails while the module is in use. Linux only; reboot if it still fails.\n# NVIDIA on Linux: reload the unified-memory driver, then retry\nsudo nvidia-modprobe -u\nsudo rmmod nvidia_uvm\nsudo modprobe nvidia_uvm\n\n# More detail on CUDA errors, then read the kernel log\nCUDA_ERROR_LEVEL=50 ollama serve\nsudo dmesg | grep -i nvrm\nsudo dmesg | grep -i nvidia\n\n# Use only the first GPU (helps when a second GPU crashes the runtime)\nCUDA_VISIBLE_DEVICES=0 ollama serve\n\n# AMD on Linux: more detail\nAMD_LOG_LEVEL=3 OLLAMA_DEBUG=1 ollama serve\nsudo dmesg | grep -i amdgpu\nsudo dmesg | grep -i kfd\n\n# Logs: macOS\ncat ~/.ollama/logs/server.log\n# Logs: Linux with systemd\njournalctl -u ollama --no-pager --follow --pager-end",
        "codeLanguage": "bash"
      },
      "error8": {
        "id": "error-8-garbled-output",
        "title": "Erreur 8 : sortie incohérente, répétitive ou absurde",
        "content": [
          "**Une sortie incohérente vient souvent d'un mauvais modèle de prompt, d'un modèle de base utilisé comme modèle de chat, d'un téléchargement endommagé ou d'un contexte trop petit ou trop fortement quantifié.** Passez en revue les causes dans cet ordre.",
          "Les variantes de base (complétion de texte) prolongent le texte au lieu de répondre. Dans la bibliothèque Ollama, cherchez sur la page du modèle un tag comme `-text` ; la plupart des tags par défaut sont réglés pour le chat. Pour un téléchargement depuis Hugging Face, vérifiez que le nom contient `Instruct` ou `chat`.",
          "Si le modèle de prompt est correct, retéléchargez le modèle (erreur 6), essayez une quantification à plus de bits et testez sans cache KV quantifié. Avec plusieurs GPU AMD, la page de dépannage d'Ollama renvoie vers un guide dédié aux sorties incohérentes. Pour changer de variante dans l'interface, voir [Installer LM Studio](/fr/local-llms/how-to-install-lm-studio)."
        ]
      },
      "error9": {
        "id": "error-9-port-already-in-use",
        "title": "Erreur 9 : « Address already in use » -- conflit de port",
        "content": "**« Address already in use » signifie qu'un autre processus occupe le port 11434 (Ollama) ou 1234 (LM Studio).** Trouvez le processus, arrêtez-le ou lancez sur un autre port. Liez-vous à `127.0.0.1` plutôt qu'à `0.0.0.0`, sauf si d'autres appareils du réseau doivent accéder à l'API.",
        "codeBlock": "# macOS/Linux: find what is using port 11434\nlsof -i :11434\n\n# Windows (cmd): find the process ID\nnetstat -ano | findstr :11434\n\n# macOS/Linux: stop it by process ID (use kill -9 only as a last resort)\nkill <PID>\n\n# Windows (cmd): stop it by process ID\ntaskkill /PID <PID> /F\n\n# Or run Ollama on another local port\nOLLAMA_HOST=127.0.0.1:11435 ollama serve",
        "codeLanguage": "bash"
      },
      "error10": {
        "id": "error-10-model-stops-mid-response",
        "title": "Erreur 10 : le modèle s'arrête en pleine réponse",
        "content": "**Un modèle qui s'arrête en pleine réponse a généralement atteint la limite de contexte, un `num_predict` bas, une séquence d'arrêt ou un délai d'expiration du client.** Le contexte par défaut d'Ollama dépend de la VRAM : 4k sous 24 GiB, 32k à partir de 24 GiB et 256k à partir de 48 GiB ([documentation Ollama](https://docs.ollama.com/context-length), lue le 2026-12-11). `OLLAMA_CONTEXT_LENGTH` ou `num_ctx` le remplace ; fixez l'un des deux explicitement si cela compte.",
        "items": [
          "**Augmentez la longueur de contexte** avec `OLLAMA_CONTEXT_LENGTH`, `/set parameter num_ctx` ou `PARAMETER num_ctx` dans un Modelfile. Un contexte plus grand utilise plus de mémoire.",
          "**Vérifiez `num_predict` :** sa valeur par défaut documentée est -1 (illimité) ; une valeur basse coupe la sortie.",
          "**Vérifiez les séquences d'arrêt** dans le Modelfile et le modèle de prompt : certains motifs terminent la génération trop tôt.",
          "**Vérifiez le client :** certains outils ferment le flux après un délai. Lisez le journal du serveur (erreur 7) pour voir si c'est le serveur ou le client qui s'est arrêté."
        ],
        "codeBlock": "# Raise the context window for the Ollama server (uses more memory)\nOLLAMA_CONTEXT_LENGTH=8192 ollama serve\n\n# Or for one interactive session\nollama run llama3.2\n>>> /set parameter num_ctx 8192",
        "codeLanguage": "bash"
      },
      "error11": {
        "id": "error-11-unexpected-remote-host",
        "title": "Erreur 11 : « Failed to load LLM client » -- hôte distant inattendu",
        "content": "**Une erreur « failed to load LLM client: [hôte]:443 » signifie que l'application tente de joindre un serveur externe en HTTPS, et non votre Ollama ou LM Studio local.** Ollama et LM Studio exécutent les modèles sur votre machine et contactent les serveurs de leurs éditeurs pour les téléchargements et des fonctions en ligne facultatives. Un domaine inconnu dans ce message indique une application tierce ou un fork avec un point de terminaison distant intégré, actuellement injoignable.",
        "items": [
          "**Identifiez l'application qui lève l'erreur ;** ce message ne vient pas directement d'Ollama ni de LM Studio. Consultez les réglages et la documentation de l'application pour connaître le point de terminaison appelé.",
          "**Vérifiez votre réseau :** si l'application doit appeler un service cloud, assurez-vous qu'un pare-feu, un VPN ou un antivirus ne bloque pas le HTTPS sortant sur le port 443 vers cet hôte.",
          "**Pour l'inférence locale, pointez le client vers le serveur local :** Ollama sur `localhost:11434` ou LM Studio sur `localhost:1234`.",
          "**Ne saisissez pas de clés API ni d'identifiants dans un client inconnu** tant que vous ne savez pas ce qu'est le point de terminaison distant et pourquoi l'application en a besoin."
        ]
      },
      "error12": {
        "id": "error-12-lm-studio-survey-and-load-failures",
        "title": "Erreur 12 : LM Studio « Error surveying hardware », « 0 GPUs detected » et échecs de chargement",
        "content": "**Ces messages de LM Studio signifient que l'application n'a pas pu lire votre GPU, ou que le modèle plus le contexte ne tiennent pas en mémoire.** Les étapes ci-dessous sont du dépannage général ; la documentation de LM Studio décrit les commandes de runtime, et le libellé des messages peut changer selon les versions.",
        "items": [
          "**« Error surveying hardware » ou « 0 GPUs detected » :** mettez à jour LM Studio, ouvrez le gestionnaire de runtimes (Ctrl+Maj+R, ou Cmd+Maj+R sur Mac) et mettez à jour ou choisissez un autre runtime pour isoler le problème. Vérifiez le pilote avec `nvidia-smi` ou `rocminfo` (erreur 2).",
          "**« The selected model could not be loaded because your machine does not have enough available memory » :** fermez les autres applications, choisissez un modèle ou une quantification plus petits, ou réduisez la longueur de contexte dans la boîte de chargement. Le message renvoie aussi aux garde-fous de chargement des modèles dans les réglages ; les assouplir ne crée pas de mémoire, un modèle qui ne tient vraiment pas peut donc encore échouer ou ralentir le système.",
          "**« Failed to initialize the context » avec des messages « failed to allocate » (cache KV ou tampons de calcul) :** le contexte est trop grand pour la mémoire libre. Réduisez la longueur de contexte ou le déchargement GPU dans la boîte de chargement ; LM Studio documente des réglages par modèle pour le déchargement GPU, la taille de contexte et Flash Attention.",
          "**Plantage au démarrage avec deux GPU :** masquez le GPU supplémentaire avec `CUDA_VISIBLE_DEVICES=0` avant le lancement, ou mettez à jour le pilote."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Qu'est-ce qui cause les erreurs OOM avec les LLM locaux ?",
            "a": "Les erreurs OOM (mémoire insuffisante) surviennent quand le modèle, son contexte et le runtime ont besoin de plus de mémoire que celle disponible. Choisissez un modèle plus petit ou une quantification plus basse, fermez les autres applications et réduisez la longueur de contexte. Vérifiez d'abord la mémoire libre avec `free -h` sous Linux ou le Moniteur d'activité sous macOS."
          },
          {
            "q": "Pourquoi Ollama ne détecte-t-il pas mon GPU ?",
            "a": "La documentation GPU d'Ollama indique, pour NVIDIA, une compute capability 5.0 ou supérieure avec un pilote 550 ou plus récent (570 ou plus récent pour la compute capability 5.0 à 6.2), et le pilote ROCm v7 pour AMD sous Linux. Vérifiez avec `nvidia-smi` ou `rocminfo`, mettez à jour le pilote, redémarrez Ollama et lisez le journal. Apple Silicon utilise Metal."
          },
          {
            "q": "Pourquoi le port 11434 est-il refusé quand je lance Ollama ?",
            "a": "Le port 11434 est refusé quand le serveur Ollama ne tourne pas. Démarrez-le avec `ollama serve`, puis testez `curl http://localhost:11434` ; la réponse attendue est « Ollama is running ». Sous Linux avec systemd, redémarrez le service avec `sudo systemctl restart ollama`."
          },
          {
            "q": "Pourquoi mon LLM local tourne-t-il sur le CPU au lieu du GPU ?",
            "a": "Le GPU n'est peut-être pas détecté, ou le modèle ne tient pas en VRAM et se répartit entre GPU et CPU. Exécutez `ollama ps` et lisez la colonne Processor. Mettez à jour le pilote, utilisez un modèle, une quantification ou un contexte plus petits, et redémarrez Ollama après une mise à jour du pilote."
          },
          {
            "q": "Où trouver les journaux d'Ollama ?",
            "a": "Sous macOS : `~/.ollama/logs/server.log`. Sous Linux avec systemd : `journalctl -u ollama --no-pager --follow --pager-end`. Dans un conteneur : `docker logs <nom-du-conteneur>`. Sous Windows, ouvrez `%LOCALAPPDATA%\\Ollama` dans l'Explorateur. `OLLAMA_DEBUG=1` donne plus de détails lors de la détection du GPU."
          },
          {
            "q": "Comment corriger un téléchargement de modèle Ollama corrompu ?",
            "a": "Supprimez le modèle et téléchargez-le à nouveau : `ollama rm <nom-du-modèle>` puis `ollama pull <nom-du-modèle>`. Cela aide quand un pull a été interrompu et que le modèle ne se charge pas."
          },
          {
            "q": "Comment vérifier qu'Ollama utilise mon GPU ?",
            "a": "Exécutez `ollama ps` pendant qu'un modèle est chargé. La colonne Processor affiche `100% GPU`, `100% CPU` ou une répartition. Sous NVIDIA, vous pouvez aussi suivre `nvidia-smi -l 1` ; si l'utilisation du GPU reste à 0 % pendant la génération, le modèle ne tourne pas sur le GPU."
          },
          {
            "q": "Pourquoi la génération de mon LLM s'arrête-t-elle tôt ?",
            "a": "Les causes courantes sont la limite de contexte, un `num_predict` bas (par défaut -1, illimité), des séquences d'arrêt dans le Modelfile ou le modèle de prompt, et les délais d'expiration du client. Augmentez le contexte avec `OLLAMA_CONTEXT_LENGTH` ou `num_ctx`, et lisez le journal du serveur pour voir quel côté s'est arrêté."
          },
          {
            "q": "LM Studio affiche « 0 GPUs detected » ou « Error surveying hardware ». Que faire ?",
            "a": "Mettez à jour LM Studio, ouvrez le gestionnaire de runtimes (Ctrl+Maj+R, ou Cmd+Maj+R sur Mac), mettez à jour ou changez de runtime, et vérifiez avec `nvidia-smi` ou `rocminfo` que le pilote GPU fonctionne. Avec deux GPU, essayez `CUDA_VISIBLE_DEVICES=0` avant le lancement."
          },
          {
            "q": "LM Studio indique que le modèle n'a pas pu être chargé faute de mémoire. Que faire ?",
            "a": "Fermez les autres applications, choisissez un modèle ou une quantification plus petits, et réduisez la longueur de contexte ou le déchargement GPU dans la boîte de chargement. Un message « failed to allocate » pour le cache KV ou les tampons de calcul indique un contexte trop grand pour la mémoire libre."
          }
        ]
      },
      "relatedReading": {
        "title": "Lectures associées",
        "items": [
          "[La quantification des LLM expliquée](/fr/local-llms/llm-quantization-explained) -- Pourquoi Q4_K_M est un choix courant et comment la quantification affecte la mémoire",
          "[Guide matériel des LLM locaux](/fr/local-llms/local-llm-hardware-guide) -- Matériel requis pour des modèles 7B–70B",
          "[Installer Ollama](/fr/local-llms/how-to-install-ollama) -- Guide d'installation et de configuration",
          "[Ollama vs LM Studio](/fr/local-llms/ollama-vs-lm-studio) -- Comparatif de deux outils courants pour LLM locaux",
          "[Accélérer un LLM local](/fr/local-llms/double-local-llm-speed) -- Réglages qui changent les tokens par seconde",
          "[LLM locaux sur un portable](/fr/local-llms/local-llm-on-laptop) -- Thermique et batterie sur portable",
          "[Meilleurs modèles de LLM local pour débutants](/fr/local-llms/best-beginner-local-llm-models) -- Modèles conseillés pour 8 Go de RAM"
        ]
      },
      "moreTroubleshooting": {
        "title": "Où trouver de l'aide supplémentaire",
        "content": "Pour les problèmes de portable comme la limitation thermique et la décharge de batterie, voir [LLM locaux sur un portable](/fr/local-llms/local-llm-on-laptop). Pour les réglages de sécurité et de confidentialité, voir [Checklist sécurité et confidentialité des LLM locaux](/fr/local-llms/local-llm-security-privacy-checklist). Consultez le [suivi des tickets d'Ollama](https://github.com/ollama/ollama/issues) et le [suivi des bugs de LM Studio](https://github.com/lmstudio-ai/lmstudio-bug-tracker/issues) pour les bugs connus propres à un modèle."
      },
      "commonMistakes": {
        "title": "Erreurs courantes de dépannage",
        "items": [
          "**Confondre une erreur de mémoire avec une panne matérielle.** L'erreur signifie que le modèle ne tient pas ; utilisez un modèle plus petit, une quantification plus basse ou un contexte plus court.",
          "**Ne pas vérifier où le modèle s'exécute.** `ollama ps` indique si un modèle est sur le GPU, le CPU ou réparti, avant de changer autre chose.",
          "**Copier des numéros de pilote de vieux guides.** Consultez la documentation actuelle d'Ollama ou de LM Studio pour votre GPU, et `nvidia-smi` pour votre propre pilote.",
          "**Utiliser un mauvais tag dans Ollama.** `llama3.2` désigne `llama3.2:latest`, actuellement le même modèle que `llama3.2:3b` ; les autres tailles, comme `llama3.2:1b`, exigent leur propre tag. `ollama list` affiche les noms exacts.",
          "**Ne pas redémarrer Ollama après une mise à jour du pilote.** Ollama détecte le GPU au démarrage ; redémarrez-le après la mise à jour.",
          "**Exposer l'API par accident.** Lier à `0.0.0.0` rend l'API accessible depuis le réseau ; utilisez `127.0.0.1` en usage local."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "Ollama. Dépannage (journaux, détection NVIDIA et AMD, conteneurs). [github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx) -- lu le 2026-12-11.",
          "Ollama. Prise en charge GPU (compute capability, pilotes, ROCm, Vulkan, choix des périphériques). [github.com/ollama/ollama/blob/main/docs/gpu.mdx](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) -- lu le 2026-12-11.",
          "Ollama. FAQ (longueur de contexte, ps, keep-alive). [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- lu le 2026-12-11.",
          "Ollama. Référence du Modelfile (num_ctx, num_predict, stop). [github.com/ollama/ollama/blob/main/docs/modelfile.mdx](https://github.com/ollama/ollama/blob/main/docs/modelfile.mdx) -- lu le 2026-12-11.",
          "LM Studio. Commande lms runtime. [lmstudio.ai/docs/cli/runtime/runtime](https://lmstudio.ai/docs/cli/runtime/runtime) -- lu le 2026-12-11.",
          "LM Studio. Réglages par modèle (déchargement GPU, taille de contexte, Flash Attention). [lmstudio.ai/docs/app/advanced/per-model](https://lmstudio.ai/docs/app/advanced/per-model) -- lu le 2026-12-11."
        ]
      }
    }
  },
  "es": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Getting Started",
    "title": "Soluciona errores de LLM local en 2026: 12 problemas comunes en Ollama y LM Studio",
    "heroImage": "/images/troubleshooting-local-llm-setup-overview-hero-es.webp",
    "seoTitle": "Errores de LLM local: OOM, GPU no detectada, puerto 11434",
    "twitterDescription": "Errores de LLM local: falta de memoria, GPU no detectada, puerto 11434, fallos de LM Studio. Comandos de la documentación de Ollama.",
    "intro": "Los errores más comunes con un LLM local son los cierres por falta de memoria, una GPU que no se usa, salida lenta, conexión rechazada en el puerto de la API, modelos que se detienen a mitad de respuesta y fallos de carga o de detección de hardware en LM Studio. Esta guía da las comprobaciones y los comandos para 12 de ellos, según la documentación de Ollama y LM Studio. Ollama escucha por defecto en el puerto 11434 y LM Studio en el 1234.",
    "metaDescription": "12 errores de LLM local: falta de memoria, GPU no detectada, puerto 11434 rechazado, parada a mitad de respuesta, fallos de LM Studio. Con comandos.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**La mayoría de los errores de LLM local se deben a la memoria, los controladores o un servicio detenido. Comprueba dónde se ejecuta el modelo (`ollama ps`), lee el registro del servidor y cambia una sola cosa cada vez.**",
    "audience": "Principiantes que ejecutan su primer LLM local en hardware de consumo",
    "readTime": "9 min de lectura",
    "educationalLevel": "Beginner",
    "primaryTerm": "solución de problemas de LLM local",
    "toc": [
      {
        "label": "Resumen",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Error 1: falta de memoria",
        "anchor": "#error-1-out-of-memory"
      },
      {
        "label": "Error 2: GPU no detectada",
        "anchor": "#error-2-gpu-not-detected"
      },
      {
        "label": "Error 3: inferencia muy lenta",
        "anchor": "#error-3-very-slow-inference"
      },
      {
        "label": "Error 4: conexión rechazada",
        "anchor": "#error-4-connection-refused"
      },
      {
        "label": "Error 5: modelo no encontrado",
        "anchor": "#error-5-model-not-found"
      },
      {
        "label": "Error 6: archivo de modelo dañado",
        "anchor": "#error-6-corrupted-model-file"
      },
      {
        "label": "Error 7: errores de CUDA / ROCm",
        "anchor": "#error-7-cuda-errors"
      },
      {
        "label": "Error 8: salida confusa o repetitiva",
        "anchor": "#error-8-garbled-output"
      },
      {
        "label": "Error 9: puerto en uso",
        "anchor": "#error-9-port-already-in-use"
      },
      {
        "label": "Error 10: el modelo se detiene a mitad de respuesta",
        "anchor": "#error-10-model-stops-mid-response"
      },
      {
        "label": "Error 11: host remoto inesperado",
        "anchor": "#error-11-unexpected-remote-host"
      },
      {
        "label": "Error 12: detección de hardware y carga en LM Studio",
        "anchor": "#error-12-lm-studio-survey-and-load-failures"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "La mayoría de los errores de LLM local -- falta de memoria, GPU no detectada, salida lenta, conexión rechazada, un modelo que se detiene a mitad de respuesta -- vienen de límites de memoria, controladores o un servicio detenido, y cada uno tiene una comprobación que puedes hacer en una terminal."
          },
          {
            "type": "plain-terms",
            "text": "Cuando falla una instalación de IA local, casi siempre es uno de pocos problemas conocidos: el modelo no cabe en memoria, la tarjeta gráfica no se usa, el servidor no está en marcha, o la app y el runtime no coinciden. Mira dónde se ejecuta el modelo, lee el registro y cambia una sola cosa cada vez."
          }
        ],
        "items": [
          "Falta de memoria: elige un modelo más pequeño o una cuantización menor, cierra otras apps o reduce la longitud de contexto.",
          "GPU NVIDIA no detectada: Ollama indica compute capability 5.0+ y controlador 550+ (570+ para compute capability 5.0 a 6.2). `nvidia-smi` muestra tu controlador.",
          "Salida lenta: ejecuta `ollama ps`. `100% CPU` o un reparto CPU/GPU en la columna Processor significa que el modelo no está entero en la GPU.",
          "Conexión rechazada: el servidor no está en marcha. Inícialo con `ollama serve` o reinicia el servicio.",
          "El modelo se detiene a mitad de respuesta: revisa primero la longitud de contexto, después `num_predict` y las secuencias de parada.",
          "LM Studio \"Error surveying hardware\" o fallos de carga: actualiza LM Studio y sus runtimes y luego reduce la longitud de contexto o el tamaño del modelo."
        ]
      },
      "error1": {
        "id": "error-1-out-of-memory",
        "title": "Error 1: \"Out of Memory\" / cierre por falta de memoria",
        "content": "**Un error de falta de memoria significa que el modelo, su contexto y el runtime necesitan más memoria de la libre -- no que el hardware esté dañado.** Consulta [Cuantización de LLM explicada](/es/local-llms/llm-quantization-explained) para ver cómo reduce el uso de memoria.",
        "items": [
          "**Comprueba la memoria disponible** con los comandos de abajo.",
          "**Elige una cuantización menor.** En la página del modelo (en Ollama, ollama.com/library/<modelo>/tags) elige una etiqueta con menos bits, como `q4_K_M` en lugar de `q8_0`.",
          "**Cierra otras aplicaciones** antes de cargar el modelo; los navegadores y otras apps usan memoria que el modelo podría usar.",
          "**Elige un modelo más pequeño,** por ejemplo `llama3.2:3b` en lugar de uno de 8B.",
          "**Reduce la longitud de contexto.** La caché KV crece con el contexto, así que un contexto menor reduce la memoria (ajuste en el error 10)."
        ],
        "codeBlock": "# Linux\nfree -h\n\n# macOS: Activity Monitor > Memory tab, or in a terminal\nmemory_pressure\n\n# Windows (PowerShell): free physical memory in KB\nGet-CimInstance Win32_OperatingSystem | Select-Object FreePhysicalMemory",
        "codeLanguage": "bash"
      },
      "error2": {
        "id": "error-2-gpu-not-detected",
        "title": "Error 2: no se usa la GPU (solo CPU)",
        "content": [
          "**Si no se usa la GPU, el modelo corre en la CPU y mucho más lento -- revisa primero la instalación del controlador.** Comprueba que tu GPU es visible para el sistema y para Ollama:"
        ],
        "codeBlock": "# NVIDIA: GPU name and driver version\nnvidia-smi\n\n# AMD on Linux: list the GPUs ROCm can see\nrocminfo\n\n# macOS: GPU model and Metal support\nsystem_profiler SPDisplaysDataType\n\n# Ollama: PROCESSOR column shows 100% GPU, 100% CPU or a split\nollama ps",
        "codeLanguage": "bash"
      },
      "error2Fixes": {
        "title": "¿Cómo activar la GPU en Ollama?",
        "items": [
          "**NVIDIA:** la documentación de GPU de Ollama indica compute capability 5.0 o superior y controlador 550 o más reciente, y controlador 570 o más reciente para tarjetas con compute capability 5.0 a 6.2. Actualiza el controlador y reinicia Ollama para que detecte la GPU de nuevo.",
          "**AMD en Linux:** Ollama necesita el controlador ROCm v7. Para una tarjeta no compatible puedes probar el objetivo compatible más cercano con `HSA_OVERRIDE_GFX_VERSION` (el ejemplo de la documentación es `10.3.0` para una tarjeta gfx1034); no copies un valor sin comprobar tu tarjeta.",
          "**Vulkan (Windows y Linux):** Ollama usa Vulkan por defecto cuando el backend está instalado. `OLLAMA_VULKAN=0` lo desactiva.",
          "**Apple Silicon:** Ollama usa la API Metal. Confírmalo con `ollama ps` tras cargar un modelo.",
          "**Varias GPU:** `CUDA_VISIBLE_DEVICES` (NVIDIA) o `ROCR_VISIBLE_DEVICES` (AMD) elige qué GPU puede usar Ollama."
        ]
      },
      "error3": {
        "id": "error-3-very-slow-inference",
        "title": "Error 3: inferencia muy lenta",
        "content": "**Una salida muy lenta suele significar que el modelo corre en la CPU, o solo en parte en la GPU porque no cabe en la VRAM.** La velocidad depende del hardware, el modelo y el contexto; compara con tus propias pruebas anteriores y no con cifras de otras máquinas.",
        "items": [
          "**Confirma dónde se ejecuta el modelo:** `ollama ps` muestra `100% GPU`, `100% CPU` o un reparto como `48%/52% CPU/GPU`.",
          "**Si está repartido, el modelo no cabe:** usa un modelo más pequeño, una cuantización menor o un contexto más corto para que quede en la GPU.",
          "**Cierra otros programas que usen la GPU** y vuelve a ejecutar.",
          "**LM Studio:** revisa el ajuste de descarga a GPU en el diálogo de carga del modelo y la longitud de contexto.",
          "Más ajustes que cambian la velocidad están en [Cómo acelerar un LLM local](/es/local-llms/double-local-llm-speed)."
        ]
      },
      "error4": {
        "id": "error-4-connection-refused",
        "title": "Error 4: \"Connection refused\" al llamar a la API",
        "content": "**\"Connection refused\" significa que nada escucha en el puerto -- la API de Ollama en `localhost:11434` solo responde mientras el servidor está en marcha.** Inícialo antes de llamar a la API. En LM Studio, inicia el servidor local (puerto 1234 por defecto) desde la app.",
        "codeBlock": "# Start Ollama manually\nollama serve\n\n# On Linux with systemd: restart the service\nsudo systemctl restart ollama\n\n# Verify it is running\ncurl http://localhost:11434\n# Expected: \"Ollama is running\"",
        "codeLanguage": "bash"
      },
      "error5": {
        "id": "error-5-model-not-found",
        "title": "Error 5: \"Model not found\"",
        "content": [
          "**\"Model not found\" significa que el nombre de tu comando no coincide con un modelo descargado.** Los nombres de modelos de Ollama incluyen etiquetas, y el nombre debe coincidir con lo que muestra `ollama list`."
        ],
        "codeBlock": "# List all downloaded models\nollama list\n\n# Pull a model if it is missing\nollama pull llama3.2\n\n# Tags matter: \"llama3.2\" means llama3.2:latest (currently the 3B model); other sizes need their own tag, e.g. llama3.2:1b",
        "codeLanguage": "bash"
      },
      "error6": {
        "id": "error-6-corrupted-model-file",
        "title": "Error 6: archivo de modelo dañado",
        "content": "**Un archivo de modelo que no carga tras una descarga interrumpida se puede eliminar y descargar de nuevo.** En LM Studio, elimina el modelo en la pestaña My Models y descárgalo otra vez.",
        "codeBlock": "# Remove the model\nollama rm llama3.2\n\n# Download it again\nollama pull llama3.2",
        "codeLanguage": "bash"
      },
      "error6lmstudio": {
        "id": "error-6b-lm-studio-model-resolution",
        "title": "Error 6b: \"Failed to resolve model\" en LM Studio",
        "content": "**\"Failed to resolve model ...\" significa que LM Studio no puede asociar la referencia del modelo con archivos que pueda usar.** Prueba estos pasos; los nombres de menús pueden variar entre versiones.",
        "items": [
          "**Abre My Models y elimina la entrada que falla,** luego busca el mismo modelo en el explorador de modelos y descárgalo de nuevo.",
          "**Actualiza LM Studio** y sus runtimes y vuelve a intentarlo.",
          "**Comprueba que los archivos del modelo están completos** en el directorio de modelos que se muestra en My Models."
        ]
      },
      "error6format": {
        "id": "error-6c-incompatible-format",
        "title": "Error 6c: \"No compatible options\" o \"No LM Runtime found for model format\"",
        "content": "**Estos errores significan que los runtimes instalados no pueden ejecutar este formato de modelo -- no que la descarga esté dañada.** Ocurre cuando un archivo `.safetensors` o solo MLX se carga con un runtime basado en llama.cpp, o cuando un archivo GGUF necesita un runtime más nuevo que el instalado.",
        "items": [
          "**Comprueba el formato del archivo:** Ollama y los runtimes de LM Studio basados en llama.cpp ejecutan archivos GGUF. Las compilaciones MLX funcionan en Apple Silicon con el runtime MLX.",
          "**Abre el gestor de runtimes** (Ctrl+Mayús+R en Windows y Linux, Cmd+Mayús+R en Mac) para actualizar o elegir un runtime, o usa la línea de comandos de abajo.",
          "**Descarga una versión GGUF del modelo** si era un repositorio `.safetensors`."
        ],
        "codeBlock": "# LM Studio command line: list, update and select runtimes\nlms runtime ls\nlms runtime update\nlms runtime select",
        "codeLanguage": "bash"
      },
      "error7": {
        "id": "error-7-cuda-errors",
        "title": "Error 7: errores de inicialización de CUDA / ROCm",
        "content": "**Los errores de CUDA y ROCm suelen indicar un problema de controlador, una tarjeta no compatible o un runtime que no alcanza la GPU -- actualiza el controlador y lee el registro del servidor.**",
        "items": [
          "**Códigos de error de NVIDIA en el registro de Ollama** (3 no inicializado, 46 dispositivo no disponible, 100 sin dispositivo, 999 desconocido): la página de solución de problemas de Ollama sugiere recargar `nvidia_uvm`, actualizar el controlador y reiniciar (comandos abajo).",
          "**\"No kernel image available\" o una tarjeta que nunca aparece:** la GPU puede estar por debajo del mínimo documentado por Ollama, compute capability 5.0.",
          "**AMD: \"failed to finish discovery before timeout\":** según la documentación de Ollama, el controlador probablemente es ROCm 6.x o anterior; actualiza a ROCm v7 y reinicia. Comprueba también que tu usuario pertenece al grupo `video` o `render`.",
          "**Contenedores:** prueba con `docker run --gpus all ubuntu nvidia-smi` antes de culpar a Ollama.",
          "**Una segunda GPU hace fallar el runtime:** inicia Ollama con `CUDA_VISIBLE_DEVICES=0` para usar solo la primera GPU."
        ],
        "codeBlock": "# Stop Ollama and any CUDA programs first (sudo systemctl stop ollama); rmmod fails while the module is in use. Linux only; reboot if it still fails.\n# NVIDIA on Linux: reload the unified-memory driver, then retry\nsudo nvidia-modprobe -u\nsudo rmmod nvidia_uvm\nsudo modprobe nvidia_uvm\n\n# More detail on CUDA errors, then read the kernel log\nCUDA_ERROR_LEVEL=50 ollama serve\nsudo dmesg | grep -i nvrm\nsudo dmesg | grep -i nvidia\n\n# Use only the first GPU (helps when a second GPU crashes the runtime)\nCUDA_VISIBLE_DEVICES=0 ollama serve\n\n# AMD on Linux: more detail\nAMD_LOG_LEVEL=3 OLLAMA_DEBUG=1 ollama serve\nsudo dmesg | grep -i amdgpu\nsudo dmesg | grep -i kfd\n\n# Logs: macOS\ncat ~/.ollama/logs/server.log\n# Logs: Linux with systemd\njournalctl -u ollama --no-pager --follow --pager-end",
        "codeLanguage": "bash"
      },
      "error8": {
        "id": "error-8-garbled-output",
        "title": "Error 8: salida confusa, repetitiva o sin sentido",
        "content": [
          "**La salida confusa suele deberse a una plantilla de prompt incorrecta, a un modelo base usado como modelo de chat, a una descarga dañada o a un contexto demasiado pequeño o demasiado cuantizado.** Revisa las causas en este orden.",
          "Las variantes base (completado de texto) continúan el texto en lugar de responder. En la biblioteca de Ollama, busca en la página del modelo una etiqueta como `-text`; la mayoría de las etiquetas por defecto están ajustadas para chat. Si descargaste de Hugging Face, comprueba que el nombre incluya `Instruct` o `chat`.",
          "Si la plantilla es correcta, vuelve a descargar el modelo (error 6), prueba una cuantización con más bits y prueba sin caché KV cuantizada. Con varias GPU AMD, la página de solución de problemas de Ollama enlaza una guía aparte para salidas sin sentido. Para cambiar de variante en la interfaz, consulta [Cómo instalar LM Studio](/es/local-llms/how-to-install-lm-studio)."
        ]
      },
      "error9": {
        "id": "error-9-port-already-in-use",
        "title": "Error 9: \"Address already in use\" -- conflicto de puerto",
        "content": "**\"Address already in use\" significa que otro proceso ocupa el puerto 11434 (Ollama) o 1234 (LM Studio).** Encuentra el proceso, deténlo o ejecuta en otro puerto. Enlaza a `127.0.0.1` y no a `0.0.0.0`, salvo que otros dispositivos de la red deban acceder a la API.",
        "codeBlock": "# macOS/Linux: find what is using port 11434\nlsof -i :11434\n\n# Windows (cmd): find the process ID\nnetstat -ano | findstr :11434\n\n# macOS/Linux: stop it by process ID (use kill -9 only as a last resort)\nkill <PID>\n\n# Windows (cmd): stop it by process ID\ntaskkill /PID <PID> /F\n\n# Or run Ollama on another local port\nOLLAMA_HOST=127.0.0.1:11435 ollama serve",
        "codeLanguage": "bash"
      },
      "error10": {
        "id": "error-10-model-stops-mid-response",
        "title": "Error 10: el modelo se detiene a mitad de respuesta",
        "content": "**Un modelo que se detiene a mitad de respuesta suele haber alcanzado el límite de contexto, un `num_predict` bajo, una secuencia de parada o un tiempo de espera del cliente.** El contexto por defecto de Ollama depende de la VRAM: 4k por debajo de 24 GiB, 32k desde 24 GiB y 256k desde 48 GiB ([documentación de Ollama](https://docs.ollama.com/context-length), leída el 2026-12-11). `OLLAMA_CONTEXT_LENGTH` o `num_ctx` lo sustituye; fija uno de los dos explícitamente si importa.",
        "items": [
          "**Aumenta la longitud de contexto** con `OLLAMA_CONTEXT_LENGTH`, `/set parameter num_ctx` o `PARAMETER num_ctx` en un Modelfile. Un contexto mayor usa más memoria.",
          "**Revisa `num_predict`:** su valor por defecto documentado es -1 (ilimitado); un valor bajo corta la salida.",
          "**Revisa las secuencias de parada** en el Modelfile y la plantilla: algunos patrones terminan la generación antes de tiempo.",
          "**Revisa el cliente:** algunas herramientas cierran el flujo tras un tiempo de espera. Lee el registro del servidor (error 7) para ver si paró el servidor o el cliente."
        ],
        "codeBlock": "# Raise the context window for the Ollama server (uses more memory)\nOLLAMA_CONTEXT_LENGTH=8192 ollama serve\n\n# Or for one interactive session\nollama run llama3.2\n>>> /set parameter num_ctx 8192",
        "codeLanguage": "bash"
      },
      "error11": {
        "id": "error-11-unexpected-remote-host",
        "title": "Error 11: \"Failed to load LLM client\" -- host remoto inesperado",
        "content": "**Un error \"failed to load LLM client: [host]:443\" significa que la aplicación intenta contactar un servidor externo por HTTPS, no tu Ollama o LM Studio local.** Ollama y LM Studio ejecutan los modelos en tu equipo y contactan los servidores de sus proveedores para descargas y funciones en línea opcionales. Un dominio desconocido en este mensaje apunta a una app de terceros o un fork con un endpoint remoto integrado que ahora no responde.",
        "items": [
          "**Identifica qué app lanza el error;** este mensaje no viene directamente de Ollama ni de LM Studio. Revisa los ajustes y la documentación de la app para ver qué endpoint llama.",
          "**Revisa tu red:** si la app debe llamar a un servicio en la nube, asegúrate de que un cortafuegos, VPN o antivirus no bloquee el HTTPS saliente por el puerto 443 hacia ese host.",
          "**Para inferencia local, apunta el cliente al servidor local:** Ollama en `localhost:11434` o LM Studio en `localhost:1234`.",
          "**No introduzcas claves de API ni credenciales en un cliente desconocido** hasta saber qué es el endpoint remoto y por qué la app lo necesita."
        ]
      },
      "error12": {
        "id": "error-12-lm-studio-survey-and-load-failures",
        "title": "Error 12: LM Studio \"Error surveying hardware\", \"0 GPUs detected\" y fallos de carga",
        "content": "**Estos mensajes de LM Studio significan que la app no pudo leer tu GPU, o que el modelo más el contexto no caben en memoria.** Los pasos de abajo son solución de problemas general; la documentación de LM Studio recoge los comandos de runtime, y el texto de los mensajes puede cambiar entre versiones.",
        "items": [
          "**\"Error surveying hardware\" o \"0 GPUs detected\":** actualiza LM Studio, abre el gestor de runtimes (Ctrl+Mayús+R, o Cmd+Mayús+R en Mac) y actualiza o elige otro runtime para aislar el problema. Comprueba el controlador con `nvidia-smi` o `rocminfo` (error 2).",
          "**\"The selected model could not be loaded because your machine does not have enough available memory\":** cierra otras apps, elige un modelo o una cuantización más pequeños, o reduce la longitud de contexto en el diálogo de carga. El mensaje también menciona las salvaguardas de carga de modelos en los ajustes; relajarlas no crea memoria, así que un modelo que de verdad no cabe puede seguir fallando o ralentizar el sistema.",
          "**\"Failed to initialize the context\" con mensajes \"failed to allocate\" (caché KV o búferes de cómputo):** el contexto es demasiado grande para la memoria libre. Reduce la longitud de contexto o la descarga a GPU en el diálogo de carga; LM Studio documenta ajustes por modelo para descarga a GPU, tamaño de contexto y Flash Attention.",
          "**Cierre al iniciar con dos GPU:** oculta la GPU adicional con `CUDA_VISIBLE_DEVICES=0` antes de iniciar, o actualiza el controlador."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué causa los errores OOM en los LLM locales?",
            "a": "Los errores OOM (falta de memoria) ocurren cuando el modelo, su contexto y el runtime necesitan más memoria de la libre. Elige un modelo más pequeño o una cuantización menor, cierra otras apps y reduce la longitud de contexto. Comprueba primero la memoria libre con `free -h` en Linux o el Monitor de actividad en macOS."
          },
          {
            "q": "¿Por qué Ollama no detecta mi GPU?",
            "a": "La documentación de GPU de Ollama indica, para NVIDIA, compute capability 5.0 o superior con controlador 550 o más reciente (570 o más reciente para compute capability 5.0 a 6.2), y el controlador ROCm v7 para AMD en Linux. Verifica con `nvidia-smi` o `rocminfo`, actualiza el controlador, reinicia Ollama y lee el registro. Apple Silicon usa Metal."
          },
          {
            "q": "¿Por qué se rechaza el puerto 11434 al ejecutar Ollama?",
            "a": "El puerto 11434 se rechaza cuando el servidor de Ollama no está en marcha. Inícialo con `ollama serve` y comprueba `curl http://localhost:11434`; la respuesta esperada es \"Ollama is running\". En Linux con systemd, reinicia el servicio con `sudo systemctl restart ollama`."
          },
          {
            "q": "¿Por qué mi LLM local corre en la CPU en lugar de la GPU?",
            "a": "Puede que la GPU no se detecte, o que el modelo no quepa en la VRAM y se reparta entre GPU y CPU. Ejecuta `ollama ps` y lee la columna Processor. Actualiza el controlador, usa un modelo, una cuantización o un contexto más pequeños y reinicia Ollama tras actualizar el controlador."
          },
          {
            "q": "¿Dónde están los registros de Ollama?",
            "a": "En macOS: `~/.ollama/logs/server.log`. En Linux con systemd: `journalctl -u ollama --no-pager --follow --pager-end`. En un contenedor: `docker logs <nombre-del-contenedor>`. En Windows, abre `%LOCALAPPDATA%\\Ollama` en el Explorador. Con `OLLAMA_DEBUG=1` obtienes más detalle durante la detección de la GPU."
          },
          {
            "q": "¿Cómo arreglo una descarga de modelo de Ollama dañada?",
            "a": "Elimina el modelo y descárgalo de nuevo: `ollama rm <nombre-del-modelo>` y luego `ollama pull <nombre-del-modelo>`. Ayuda cuando una descarga se interrumpió y el modelo no carga."
          },
          {
            "q": "¿Cómo compruebo si Ollama usa mi GPU?",
            "a": "Ejecuta `ollama ps` mientras hay un modelo cargado. La columna Processor muestra `100% GPU`, `100% CPU` o un reparto. En NVIDIA también puedes vigilar `nvidia-smi -l 1`; si la utilización de la GPU se mantiene en 0 % durante la generación, el modelo no corre en la GPU."
          },
          {
            "q": "¿Por qué mi LLM deja de generar antes de tiempo?",
            "a": "Las causas comunes son el límite de contexto, un `num_predict` bajo (por defecto -1, ilimitado), secuencias de parada en el Modelfile o la plantilla y tiempos de espera del cliente. Aumenta el contexto con `OLLAMA_CONTEXT_LENGTH` o `num_ctx` y lee el registro del servidor para ver qué lado paró."
          },
          {
            "q": "LM Studio muestra \"0 GPUs detected\" o \"Error surveying hardware\". ¿Qué hago?",
            "a": "Actualiza LM Studio, abre el gestor de runtimes (Ctrl+Mayús+R, o Cmd+Mayús+R en Mac), actualiza o cambia el runtime y comprueba con `nvidia-smi` o `rocminfo` que el controlador de la GPU funciona. Con dos GPU, prueba `CUDA_VISIBLE_DEVICES=0` antes de iniciar."
          },
          {
            "q": "LM Studio dice que el modelo no se pudo cargar por falta de memoria. ¿Qué hago?",
            "a": "Cierra otras apps, elige un modelo o una cuantización más pequeños y reduce la longitud de contexto o la descarga a GPU en el diálogo de carga. Un mensaje \"failed to allocate\" para la caché KV o los búferes de cómputo indica un contexto demasiado grande para la memoria libre."
          }
        ]
      },
      "relatedReading": {
        "title": "Lecturas relacionadas",
        "items": [
          "[Cuantización de LLM explicada](/es/local-llms/llm-quantization-explained) -- Por qué Q4_K_M es una opción habitual y cómo la cuantización afecta a la memoria",
          "[Guía de hardware para LLM locales](/es/local-llms/local-llm-hardware-guide) -- Requisitos para modelos de 7B–70B",
          "[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama) -- Guía de instalación y configuración",
          "[Ollama vs LM Studio](/es/local-llms/ollama-vs-lm-studio) -- Comparación de dos herramientas habituales de LLM local",
          "[Cómo acelerar un LLM local](/es/local-llms/double-local-llm-speed) -- Ajustes que cambian los tokens por segundo",
          "[LLM locales en un portátil](/es/local-llms/local-llm-on-laptop) -- Temperatura y batería en portátiles",
          "[Mejores modelos de LLM local para principiantes](/es/local-llms/best-beginner-local-llm-models) -- Modelos recomendados para 8 GB de RAM"
        ]
      },
      "moreTroubleshooting": {
        "title": "Dónde encontrar más ayuda",
        "content": "Para problemas de portátil como la limitación térmica y el consumo de batería, consulta [LLM locales en un portátil](/es/local-llms/local-llm-on-laptop). Para ajustes de seguridad y privacidad, consulta [Lista de seguridad y privacidad de LLM locales](/es/local-llms/local-llm-security-privacy-checklist). El [registro de incidencias de Ollama](https://github.com/ollama/ollama/issues) y el [registro de errores de LM Studio](https://github.com/lmstudio-ai/lmstudio-bug-tracker/issues) sirven para consultar errores conocidos de modelos concretos."
      },
      "commonMistakes": {
        "title": "Errores comunes al solucionar problemas",
        "items": [
          "**Confundir un error de memoria con un fallo de hardware.** El error significa que el modelo no cabe; usa un modelo más pequeño, una cuantización menor o un contexto más corto.",
          "**No comprobar dónde se ejecuta el modelo.** `ollama ps` muestra si un modelo está en la GPU, la CPU o repartido, antes de cambiar nada más.",
          "**Copiar números de controlador de guías antiguas.** Consulta la documentación actual de Ollama o LM Studio para tu GPU y `nvidia-smi` para tu propio controlador.",
          "**Usar una etiqueta equivocada en Ollama.** `llama3.2` equivale a `llama3.2:latest`, actualmente el mismo modelo que `llama3.2:3b`; otros tamaños, como `llama3.2:1b`, necesitan su propia etiqueta. `ollama list` muestra los nombres exactos.",
          "**No reiniciar Ollama tras actualizar el controlador.** Ollama detecta la GPU al iniciar; reinícialo después de actualizar.",
          "**Exponer la API por accidente.** Enlazar a `0.0.0.0` hace la API accesible desde la red; usa `127.0.0.1` para uso local."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "Ollama. Solución de problemas (registros, detección NVIDIA y AMD, contenedores). [github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx) -- leído el 2026-12-11.",
          "Ollama. Compatibilidad con GPU (compute capability, controladores, ROCm, Vulkan, selección de dispositivos). [github.com/ollama/ollama/blob/main/docs/gpu.mdx](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) -- leído el 2026-12-11.",
          "Ollama. FAQ (longitud de contexto, ps, keep-alive). [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- leído el 2026-12-11.",
          "Ollama. Referencia del Modelfile (num_ctx, num_predict, stop). [github.com/ollama/ollama/blob/main/docs/modelfile.mdx](https://github.com/ollama/ollama/blob/main/docs/modelfile.mdx) -- leído el 2026-12-11.",
          "LM Studio. Comando lms runtime. [lmstudio.ai/docs/cli/runtime/runtime](https://lmstudio.ai/docs/cli/runtime/runtime) -- leído el 2026-12-11.",
          "LM Studio. Ajustes por modelo (descarga a GPU, tamaño de contexto, Flash Attention). [lmstudio.ai/docs/app/advanced/per-model](https://lmstudio.ai/docs/app/advanced/per-model) -- leído el 2026-12-11."
        ]
      }
    }
  },
  "pt": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Getting Started",
    "title": "Corrija erros de LLM local em 2026: 12 problemas comuns no Ollama e no LM Studio",
    "heroImage": "/images/troubleshooting-local-llm-setup-overview-hero-pt.webp",
    "seoTitle": "Erros de LLM local: OOM, GPU não detectada, porta 11434",
    "twitterDescription": "Erros de LLM local: falta de memória, GPU não detectada, porta 11434, falhas do LM Studio. Comandos da documentação do Ollama.",
    "intro": "Os erros mais comuns com um LLM local são travamentos por falta de memória, uma GPU que não é usada, saída lenta, conexão recusada na porta da API, modelos que param no meio da resposta e falhas de carregamento ou de detecção de hardware no LM Studio. Este guia traz as verificações e os comandos para 12 deles, com base na documentação do Ollama e do LM Studio. O Ollama escuta por padrão na porta 11434 e o LM Studio na porta 1234.",
    "metaDescription": "12 erros de LLM local: falta de memória, GPU não detectada, porta 11434 recusada, parada no meio da resposta, falhas do LM Studio. Com comandos.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**A maioria dos erros de LLM local vem de memória, drivers ou um serviço parado. Verifique onde o modelo roda (`ollama ps`), leia o log do servidor e mude uma coisa de cada vez.**",
    "audience": "Iniciantes executando seu primeiro LLM local em hardware de consumo",
    "readTime": "9 min de leitura",
    "educationalLevel": "Beginner",
    "primaryTerm": "solução de problemas de LLM local",
    "toc": [
      {
        "label": "Resumo",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Erro 1: falta de memória",
        "anchor": "#error-1-out-of-memory"
      },
      {
        "label": "Erro 2: GPU não detectada",
        "anchor": "#error-2-gpu-not-detected"
      },
      {
        "label": "Erro 3: inferência muito lenta",
        "anchor": "#error-3-very-slow-inference"
      },
      {
        "label": "Erro 4: conexão recusada",
        "anchor": "#error-4-connection-refused"
      },
      {
        "label": "Erro 5: modelo não encontrado",
        "anchor": "#error-5-model-not-found"
      },
      {
        "label": "Erro 6: arquivo de modelo corrompido",
        "anchor": "#error-6-corrupted-model-file"
      },
      {
        "label": "Erro 7: erros de CUDA / ROCm",
        "anchor": "#error-7-cuda-errors"
      },
      {
        "label": "Erro 8: saída confusa ou repetitiva",
        "anchor": "#error-8-garbled-output"
      },
      {
        "label": "Erro 9: porta já em uso",
        "anchor": "#error-9-port-already-in-use"
      },
      {
        "label": "Erro 10: o modelo para no meio da resposta",
        "anchor": "#error-10-model-stops-mid-response"
      },
      {
        "label": "Erro 11: host remoto inesperado",
        "anchor": "#error-11-unexpected-remote-host"
      },
      {
        "label": "Erro 12: detecção de hardware e carregamento no LM Studio",
        "anchor": "#error-12-lm-studio-survey-and-load-failures"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "A maioria dos erros de LLM local -- falta de memória, GPU não detectada, saída lenta, conexão recusada, um modelo que para no meio da resposta -- vem de limites de memória, drivers ou um serviço parado, e cada um tem uma verificação que você pode fazer no terminal."
          },
          {
            "type": "plain-terms",
            "text": "Quando uma instalação de IA local quebra, quase sempre é um de poucos problemas conhecidos: o modelo não cabe na memória, a placa de vídeo não está sendo usada, o servidor não está rodando, ou o app e o runtime não combinam. Veja onde o modelo roda, leia o log e mude uma coisa de cada vez."
          }
        ],
        "items": [
          "Falta de memória: escolha um modelo menor ou uma quantização mais baixa, feche outros apps ou reduza o tamanho do contexto.",
          "GPU NVIDIA não detectada: o Ollama indica compute capability 5.0+ e driver 550+ (570+ para compute capability 5.0 a 6.2). `nvidia-smi` mostra o seu driver.",
          "Saída lenta: execute `ollama ps`. `100% CPU` ou uma divisão CPU/GPU na coluna Processor significa que o modelo não está inteiro na GPU.",
          "Conexão recusada: o servidor não está rodando. Inicie-o com `ollama serve` ou reinicie o serviço.",
          "O modelo para no meio da resposta: verifique primeiro o tamanho do contexto, depois `num_predict` e as sequências de parada.",
          "LM Studio \"Error surveying hardware\" ou falhas de carregamento: atualize o LM Studio e seus runtimes, depois reduza o contexto ou o tamanho do modelo."
        ]
      },
      "error1": {
        "id": "error-1-out-of-memory",
        "title": "Erro 1: \"Out of Memory\" / travamento por falta de memória",
        "content": "**Um erro de falta de memória significa que o modelo, seu contexto e o runtime precisam de mais memória do que há livre -- não que o hardware esteja com defeito.** Veja [Quantização de LLM explicada](/pt/local-llms/llm-quantization-explained) para entender como ela reduz o uso de memória.",
        "items": [
          "**Verifique a memória disponível** com os comandos abaixo.",
          "**Escolha uma quantização menor.** Na página do modelo (no Ollama, ollama.com/library/<modelo>/tags) escolha uma tag com menos bits, como `q4_K_M` em vez de `q8_0`.",
          "**Feche outros aplicativos** antes de carregar o modelo; navegadores e outros apps usam memória que o modelo poderia usar.",
          "**Escolha um modelo menor,** por exemplo `llama3.2:3b` em vez de um de 8B.",
          "**Reduza o tamanho do contexto.** O cache KV cresce com o contexto, então um contexto menor reduz o uso de memória (ajuste no erro 10)."
        ],
        "codeBlock": "# Linux\nfree -h\n\n# macOS: Activity Monitor > Memory tab, or in a terminal\nmemory_pressure\n\n# Windows (PowerShell): free physical memory in KB\nGet-CimInstance Win32_OperatingSystem | Select-Object FreePhysicalMemory",
        "codeLanguage": "bash"
      },
      "error2": {
        "id": "error-2-gpu-not-detected",
        "title": "Erro 2: a GPU não está sendo usada (só CPU)",
        "content": [
          "**Se a GPU não é usada, o modelo roda na CPU e bem mais devagar -- verifique primeiro a instalação do driver.** Confirme que a GPU é visível para o sistema e para o Ollama:"
        ],
        "codeBlock": "# NVIDIA: GPU name and driver version\nnvidia-smi\n\n# AMD on Linux: list the GPUs ROCm can see\nrocminfo\n\n# macOS: GPU model and Metal support\nsystem_profiler SPDisplaysDataType\n\n# Ollama: PROCESSOR column shows 100% GPU, 100% CPU or a split\nollama ps",
        "codeLanguage": "bash"
      },
      "error2Fixes": {
        "title": "Como ativar a GPU no Ollama?",
        "items": [
          "**NVIDIA:** a documentação de GPU do Ollama indica compute capability 5.0 ou superior e driver 550 ou mais recente, e driver 570 ou mais recente para placas com compute capability 5.0 a 6.2. Atualize o driver e reinicie o Ollama para que ele detecte a GPU novamente.",
          "**AMD no Linux:** o Ollama precisa do driver ROCm v7. Para uma placa sem suporte, você pode tentar o alvo suportado mais próximo com `HSA_OVERRIDE_GFX_VERSION` (o exemplo da documentação é `10.3.0` para uma placa gfx1034); não copie um valor sem verificar a sua placa.",
          "**Vulkan (Windows e Linux):** o Ollama usa Vulkan por padrão quando o backend está instalado. `OLLAMA_VULKAN=0` o desativa.",
          "**Apple Silicon:** o Ollama usa a API Metal. Confirme com `ollama ps` depois de carregar um modelo.",
          "**Várias GPUs:** `CUDA_VISIBLE_DEVICES` (NVIDIA) ou `ROCR_VISIBLE_DEVICES` (AMD) escolhe quais GPUs o Ollama pode usar."
        ]
      },
      "error3": {
        "id": "error-3-very-slow-inference",
        "title": "Erro 3: inferência muito lenta",
        "content": "**Saída muito lenta geralmente significa que o modelo roda na CPU, ou só em parte na GPU porque não cabe na VRAM.** A velocidade depende do hardware, do modelo e do contexto; compare com suas próprias execuções anteriores, não com números de outras máquinas.",
        "items": [
          "**Confirme onde o modelo roda:** `ollama ps` mostra `100% GPU`, `100% CPU` ou uma divisão como `48%/52% CPU/GPU`.",
          "**Se estiver dividido, o modelo não cabe:** use um modelo menor, uma quantização mais baixa ou um contexto mais curto para que ele fique na GPU.",
          "**Feche outros programas que usam a GPU** e execute de novo.",
          "**LM Studio:** verifique o ajuste de offload para a GPU na janela de carregamento do modelo e o tamanho do contexto.",
          "Mais ajustes que mudam a velocidade estão em [Como acelerar um LLM local](/pt/local-llms/double-local-llm-speed)."
        ]
      },
      "error4": {
        "id": "error-4-connection-refused",
        "title": "Erro 4: \"Connection refused\" ao chamar a API",
        "content": "**\"Connection refused\" significa que nada está escutando na porta -- a API do Ollama em `localhost:11434` só responde enquanto o servidor está rodando.** Inicie-o antes de chamar a API. No LM Studio, inicie o servidor local (porta 1234 por padrão) pelo app.",
        "codeBlock": "# Start Ollama manually\nollama serve\n\n# On Linux with systemd: restart the service\nsudo systemctl restart ollama\n\n# Verify it is running\ncurl http://localhost:11434\n# Expected: \"Ollama is running\"",
        "codeLanguage": "bash"
      },
      "error5": {
        "id": "error-5-model-not-found",
        "title": "Erro 5: \"Model not found\"",
        "content": [
          "**\"Model not found\" significa que o nome no seu comando não corresponde a um modelo baixado.** Os nomes de modelos do Ollama incluem tags, e o nome deve coincidir com o que `ollama list` mostra."
        ],
        "codeBlock": "# List all downloaded models\nollama list\n\n# Pull a model if it is missing\nollama pull llama3.2\n\n# Tags matter: \"llama3.2\" means llama3.2:latest (currently the 3B model); other sizes need their own tag, e.g. llama3.2:1b",
        "codeLanguage": "bash"
      },
      "error6": {
        "id": "error-6-corrupted-model-file",
        "title": "Erro 6: arquivo de modelo corrompido",
        "content": "**Um arquivo de modelo que não carrega após um download interrompido pode ser removido e baixado de novo.** No LM Studio, exclua o modelo na aba My Models e baixe-o novamente.",
        "codeBlock": "# Remove the model\nollama rm llama3.2\n\n# Download it again\nollama pull llama3.2",
        "codeLanguage": "bash"
      },
      "error6lmstudio": {
        "id": "error-6b-lm-studio-model-resolution",
        "title": "Erro 6b: \"Failed to resolve model\" no LM Studio",
        "content": "**\"Failed to resolve model ...\" significa que o LM Studio não consegue associar a referência do modelo a arquivos utilizáveis.** Tente estas etapas; os nomes dos menus podem variar entre versões.",
        "items": [
          "**Abra My Models e remova a entrada com falha,** depois procure o mesmo modelo no navegador de modelos e baixe-o novamente.",
          "**Atualize o LM Studio** e seus runtimes e tente de novo.",
          "**Verifique se os arquivos do modelo estão completos** na pasta de modelos mostrada em My Models."
        ]
      },
      "error6format": {
        "id": "error-6c-incompatible-format",
        "title": "Erro 6c: \"No compatible options\" ou \"No LM Runtime found for model format\"",
        "content": "**Esses erros significam que os runtimes instalados não conseguem executar esse formato de modelo -- não que o download esteja corrompido.** Acontece quando um arquivo `.safetensors` ou só MLX é carregado com um runtime baseado em llama.cpp, ou quando um arquivo GGUF exige um runtime mais novo que o instalado.",
        "items": [
          "**Verifique o formato do arquivo:** o Ollama e os runtimes do LM Studio baseados em llama.cpp executam arquivos GGUF. Builds MLX rodam no Apple Silicon com o runtime MLX.",
          "**Abra o gerenciador de runtimes** (Ctrl+Shift+R no Windows e Linux, Cmd+Shift+R no Mac) para atualizar ou escolher um runtime, ou use a linha de comando abaixo.",
          "**Baixe uma versão GGUF do modelo** se era um repositório `.safetensors`."
        ],
        "codeBlock": "# LM Studio command line: list, update and select runtimes\nlms runtime ls\nlms runtime update\nlms runtime select",
        "codeLanguage": "bash"
      },
      "error7": {
        "id": "error-7-cuda-errors",
        "title": "Erro 7: erros de inicialização do CUDA / ROCm",
        "content": "**Erros de CUDA e ROCm geralmente indicam um problema de driver, uma placa sem suporte ou um runtime que não alcança a GPU -- atualize o driver e leia o log do servidor.**",
        "items": [
          "**Códigos de erro NVIDIA no log do Ollama** (3 não inicializado, 46 dispositivo indisponível, 100 sem dispositivo, 999 desconhecido): a página de solução de problemas do Ollama sugere recarregar `nvidia_uvm`, atualizar o driver e reiniciar (comandos abaixo).",
          "**\"No kernel image available\" ou uma placa que nunca aparece:** a GPU pode estar abaixo do mínimo documentado pelo Ollama, compute capability 5.0.",
          "**AMD: \"failed to finish discovery before timeout\":** segundo a documentação do Ollama, o driver provavelmente é ROCm 6.x ou anterior; atualize para o ROCm v7 e reinicie. Verifique também se o seu usuário está no grupo `video` ou `render`.",
          "**Contêineres:** teste com `docker run --gpus all ubuntu nvidia-smi` antes de culpar o Ollama.",
          "**Uma segunda GPU derruba o runtime:** inicie o Ollama com `CUDA_VISIBLE_DEVICES=0` para usar só a primeira GPU."
        ],
        "codeBlock": "# Stop Ollama and any CUDA programs first (sudo systemctl stop ollama); rmmod fails while the module is in use. Linux only; reboot if it still fails.\n# NVIDIA on Linux: reload the unified-memory driver, then retry\nsudo nvidia-modprobe -u\nsudo rmmod nvidia_uvm\nsudo modprobe nvidia_uvm\n\n# More detail on CUDA errors, then read the kernel log\nCUDA_ERROR_LEVEL=50 ollama serve\nsudo dmesg | grep -i nvrm\nsudo dmesg | grep -i nvidia\n\n# Use only the first GPU (helps when a second GPU crashes the runtime)\nCUDA_VISIBLE_DEVICES=0 ollama serve\n\n# AMD on Linux: more detail\nAMD_LOG_LEVEL=3 OLLAMA_DEBUG=1 ollama serve\nsudo dmesg | grep -i amdgpu\nsudo dmesg | grep -i kfd\n\n# Logs: macOS\ncat ~/.ollama/logs/server.log\n# Logs: Linux with systemd\njournalctl -u ollama --no-pager --follow --pager-end",
        "codeLanguage": "bash"
      },
      "error8": {
        "id": "error-8-garbled-output",
        "title": "Erro 8: saída confusa, repetitiva ou sem sentido",
        "content": [
          "**Saída confusa costuma vir de um template de prompt errado, de um modelo base usado como modelo de chat, de um download danificado ou de um contexto pequeno demais ou quantizado demais.** Percorra as causas nesta ordem.",
          "Variantes base (completar texto) continuam o texto em vez de responder. Na biblioteca do Ollama, procure na página do modelo uma tag como `-text`; a maioria das tags padrão é ajustada para chat. Se você baixou do Hugging Face, confira se o nome inclui `Instruct` ou `chat`.",
          "Se o template estiver certo, baixe o modelo novamente (erro 6), tente uma quantização com mais bits e teste sem cache KV quantizado. Com várias GPUs AMD, a página de solução de problemas do Ollama aponta um guia separado para saídas sem sentido. Para trocar de variante na interface, veja [Como instalar o LM Studio](/pt/local-llms/how-to-install-lm-studio)."
        ]
      },
      "error9": {
        "id": "error-9-port-already-in-use",
        "title": "Erro 9: \"Address already in use\" -- conflito de porta",
        "content": "**\"Address already in use\" significa que outro processo ocupa a porta 11434 (Ollama) ou 1234 (LM Studio).** Encontre o processo, encerre-o ou rode em outra porta. Associe a `127.0.0.1` em vez de `0.0.0.0`, a menos que outros dispositivos da rede precisem acessar a API.",
        "codeBlock": "# macOS/Linux: find what is using port 11434\nlsof -i :11434\n\n# Windows (cmd): find the process ID\nnetstat -ano | findstr :11434\n\n# macOS/Linux: stop it by process ID (use kill -9 only as a last resort)\nkill <PID>\n\n# Windows (cmd): stop it by process ID\ntaskkill /PID <PID> /F\n\n# Or run Ollama on another local port\nOLLAMA_HOST=127.0.0.1:11435 ollama serve",
        "codeLanguage": "bash"
      },
      "error10": {
        "id": "error-10-model-stops-mid-response",
        "title": "Erro 10: o modelo para no meio da resposta",
        "content": "**Um modelo que para no meio da resposta geralmente atingiu o limite de contexto, um `num_predict` baixo, uma sequência de parada ou um timeout do cliente.** O contexto padrão do Ollama depende da VRAM: 4k abaixo de 24 GiB, 32k a partir de 24 GiB e 256k a partir de 48 GiB ([documentação do Ollama](https://docs.ollama.com/context-length), lida em 2026-12-11). `OLLAMA_CONTEXT_LENGTH` ou `num_ctx` o substitui; defina um dos dois explicitamente se isso importar.",
        "items": [
          "**Aumente o tamanho do contexto** com `OLLAMA_CONTEXT_LENGTH`, `/set parameter num_ctx` ou `PARAMETER num_ctx` em um Modelfile. Um contexto maior usa mais memória.",
          "**Verifique `num_predict`:** o padrão documentado é -1 (ilimitado); um valor baixo corta a saída.",
          "**Verifique as sequências de parada** no Modelfile e no template: alguns padrões encerram a geração cedo demais.",
          "**Verifique o cliente:** algumas ferramentas fecham o fluxo após um timeout. Leia o log do servidor (erro 7) para ver se parou o servidor ou o cliente."
        ],
        "codeBlock": "# Raise the context window for the Ollama server (uses more memory)\nOLLAMA_CONTEXT_LENGTH=8192 ollama serve\n\n# Or for one interactive session\nollama run llama3.2\n>>> /set parameter num_ctx 8192",
        "codeLanguage": "bash"
      },
      "error11": {
        "id": "error-11-unexpected-remote-host",
        "title": "Erro 11: \"Failed to load LLM client\" -- host remoto inesperado",
        "content": "**Um erro \"failed to load LLM client: [host]:443\" significa que o aplicativo tenta acessar um servidor externo por HTTPS, e não o seu Ollama ou LM Studio local.** O Ollama e o LM Studio executam os modelos na sua máquina e contatam os servidores de seus fornecedores para downloads e recursos online opcionais. Um domínio desconhecido nessa mensagem indica um app de terceiros ou um fork com um endpoint remoto embutido que está inacessível no momento.",
        "items": [
          "**Identifique qual app gera o erro;** essa mensagem não vem diretamente do Ollama nem do LM Studio. Consulte as configurações e a documentação do app para ver qual endpoint ele chama.",
          "**Verifique sua rede:** se o app deve chamar um serviço em nuvem, confirme que firewall, VPN ou antivírus não bloqueiam o HTTPS de saída na porta 443 para esse host.",
          "**Para inferência local, aponte o cliente para o servidor local:** Ollama em `localhost:11434` ou LM Studio em `localhost:1234`.",
          "**Não insira chaves de API nem credenciais em um cliente desconhecido** até saber o que é o endpoint remoto e por que o app precisa dele."
        ]
      },
      "error12": {
        "id": "error-12-lm-studio-survey-and-load-failures",
        "title": "Erro 12: LM Studio \"Error surveying hardware\", \"0 GPUs detected\" e falhas de carregamento",
        "content": "**Essas mensagens do LM Studio significam que o app não conseguiu ler a sua GPU, ou que o modelo mais o contexto não cabem na memória.** As etapas abaixo são solução de problemas geral; a documentação do LM Studio lista os comandos de runtime, e o texto das mensagens pode mudar entre versões.",
        "items": [
          "**\"Error surveying hardware\" ou \"0 GPUs detected\":** atualize o LM Studio, abra o gerenciador de runtimes (Ctrl+Shift+R, ou Cmd+Shift+R no Mac) e atualize ou escolha outro runtime para isolar o problema. Verifique o driver com `nvidia-smi` ou `rocminfo` (erro 2).",
          "**\"The selected model could not be loaded because your machine does not have enough available memory\":** feche outros apps, escolha um modelo ou uma quantização menores, ou reduza o tamanho do contexto na janela de carregamento. A mensagem também aponta as proteções de carregamento de modelos nas configurações do app; afrouxá-las não cria memória, então um modelo que realmente não cabe ainda pode falhar ou deixar o sistema lento.",
          "**\"Failed to initialize the context\" com mensagens \"failed to allocate\" (cache KV ou buffers de computação):** o contexto é grande demais para a memória livre. Reduza o tamanho do contexto ou o offload para a GPU na janela de carregamento; o LM Studio documenta ajustes por modelo para offload para a GPU, tamanho de contexto e Flash Attention.",
          "**Travamento na inicialização com duas GPUs:** oculte a GPU extra com `CUDA_VISIBLE_DEVICES=0` antes de iniciar, ou atualize o driver."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O que causa erros OOM em LLMs locais?",
            "a": "Erros OOM (falta de memória) ocorrem quando o modelo, seu contexto e o runtime precisam de mais memória do que há livre. Escolha um modelo menor ou uma quantização mais baixa, feche outros apps e reduza o tamanho do contexto. Verifique primeiro a memória livre com `free -h` no Linux ou o Monitor de Atividade no macOS."
          },
          {
            "q": "Por que o Ollama não detecta minha GPU?",
            "a": "A documentação de GPU do Ollama indica, para NVIDIA, compute capability 5.0 ou superior com driver 550 ou mais recente (570 ou mais recente para compute capability 5.0 a 6.2), e o driver ROCm v7 para AMD no Linux. Verifique com `nvidia-smi` ou `rocminfo`, atualize o driver, reinicie o Ollama e leia o log. O Apple Silicon usa Metal."
          },
          {
            "q": "Por que a porta 11434 é recusada quando executo o Ollama?",
            "a": "A porta 11434 é recusada quando o servidor do Ollama não está rodando. Inicie-o com `ollama serve` e teste `curl http://localhost:11434`; a resposta esperada é \"Ollama is running\". No Linux com systemd, reinicie o serviço com `sudo systemctl restart ollama`."
          },
          {
            "q": "Por que meu LLM local roda na CPU em vez da GPU?",
            "a": "A GPU pode não ter sido detectada, ou o modelo não cabe na VRAM e é dividido entre GPU e CPU. Execute `ollama ps` e leia a coluna Processor. Atualize o driver, use um modelo, uma quantização ou um contexto menores e reinicie o Ollama após atualizar o driver."
          },
          {
            "q": "Onde ficam os logs do Ollama?",
            "a": "No macOS: `~/.ollama/logs/server.log`. No Linux com systemd: `journalctl -u ollama --no-pager --follow --pager-end`. Em um contêiner: `docker logs <nome-do-contêiner>`. No Windows, abra `%LOCALAPPDATA%\\Ollama` no Explorador. Com `OLLAMA_DEBUG=1` você obtém mais detalhes durante a detecção da GPU."
          },
          {
            "q": "Como corrijo um download de modelo do Ollama corrompido?",
            "a": "Exclua o modelo e baixe-o de novo: `ollama rm <nome-do-modelo>` e depois `ollama pull <nome-do-modelo>`. Isso ajuda quando um download foi interrompido e o modelo não carrega."
          },
          {
            "q": "Como verifico se o Ollama está usando minha GPU?",
            "a": "Execute `ollama ps` enquanto um modelo está carregado. A coluna Processor mostra `100% GPU`, `100% CPU` ou uma divisão. Na NVIDIA você também pode acompanhar `nvidia-smi -l 1`; se a utilização da GPU ficar em 0 % durante a geração, o modelo não está rodando na GPU."
          },
          {
            "q": "Por que a geração do meu LLM para cedo?",
            "a": "As causas comuns são o limite de contexto, um `num_predict` baixo (padrão -1, ilimitado), sequências de parada no Modelfile ou no template e timeouts do cliente. Aumente o contexto com `OLLAMA_CONTEXT_LENGTH` ou `num_ctx` e leia o log do servidor para ver qual lado parou."
          },
          {
            "q": "O LM Studio mostra \"0 GPUs detected\" ou \"Error surveying hardware\". O que fazer?",
            "a": "Atualize o LM Studio, abra o gerenciador de runtimes (Ctrl+Shift+R, ou Cmd+Shift+R no Mac), atualize ou troque o runtime e verifique com `nvidia-smi` ou `rocminfo` se o driver da GPU funciona. Com duas GPUs, tente `CUDA_VISIBLE_DEVICES=0` antes de iniciar."
          },
          {
            "q": "O LM Studio diz que o modelo não pôde ser carregado por falta de memória. O que fazer?",
            "a": "Feche outros apps, escolha um modelo ou uma quantização menores e reduza o tamanho do contexto ou o offload para a GPU na janela de carregamento. Uma mensagem \"failed to allocate\" para o cache KV ou os buffers de computação indica um contexto grande demais para a memória livre."
          }
        ]
      },
      "relatedReading": {
        "title": "Leitura relacionada",
        "items": [
          "[Quantização de LLM explicada](/pt/local-llms/llm-quantization-explained) -- Por que Q4_K_M é uma escolha comum e como a quantização afeta a memória",
          "[Guia de hardware para LLMs locais](/pt/local-llms/local-llm-hardware-guide) -- Requisitos para modelos de 7B–70B",
          "[Como instalar o Ollama](/pt/local-llms/how-to-install-ollama) -- Guia de instalação e configuração",
          "[Ollama vs LM Studio](/pt/local-llms/ollama-vs-lm-studio) -- Comparação de duas ferramentas comuns de LLM local",
          "[Como acelerar um LLM local](/pt/local-llms/double-local-llm-speed) -- Ajustes que mudam os tokens por segundo",
          "[LLMs locais em um notebook](/pt/local-llms/local-llm-on-laptop) -- Temperatura e bateria em notebooks",
          "[Melhores modelos de LLM local para iniciantes](/pt/local-llms/best-beginner-local-llm-models) -- Modelos recomendados para 8 GB de RAM"
        ]
      },
      "moreTroubleshooting": {
        "title": "Onde encontrar mais ajuda",
        "content": "Para problemas em notebooks, como limitação térmica e consumo de bateria, veja [LLMs locais em um notebook](/pt/local-llms/local-llm-on-laptop). Para configurações de segurança e privacidade, veja [Checklist de segurança e privacidade de LLMs locais](/pt/local-llms/local-llm-security-privacy-checklist). O [rastreador de issues do Ollama](https://github.com/ollama/ollama/issues) e o [rastreador de bugs do LM Studio](https://github.com/lmstudio-ai/lmstudio-bug-tracker/issues) servem para consultar bugs conhecidos de modelos específicos."
      },
      "commonMistakes": {
        "title": "Erros comuns na solução de problemas",
        "items": [
          "**Confundir erro de memória com defeito de hardware.** O erro significa que o modelo não cabe; use um modelo menor, uma quantização mais baixa ou um contexto mais curto.",
          "**Não verificar onde o modelo roda.** `ollama ps` mostra se um modelo está na GPU, na CPU ou dividido, antes de você mudar qualquer outra coisa.",
          "**Copiar números de driver de guias antigos.** Consulte a documentação atual do Ollama ou do LM Studio para a sua GPU e `nvidia-smi` para o seu próprio driver.",
          "**Usar a tag errada no Ollama.** `llama3.2` equivale a `llama3.2:latest`, atualmente o mesmo modelo que `llama3.2:3b`; outros tamanhos, como `llama3.2:1b`, precisam da própria tag. `ollama list` mostra os nomes exatos.",
          "**Não reiniciar o Ollama após atualizar o driver.** O Ollama detecta a GPU na inicialização; reinicie-o depois da atualização.",
          "**Expor a API sem querer.** Associar a `0.0.0.0` torna a API acessível pela rede; use `127.0.0.1` para uso local."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "Ollama. Solução de problemas (logs, detecção NVIDIA e AMD, contêineres). [github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx) -- lido em 2026-12-11.",
          "Ollama. Suporte a GPU (compute capability, drivers, ROCm, Vulkan, seleção de dispositivos). [github.com/ollama/ollama/blob/main/docs/gpu.mdx](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) -- lido em 2026-12-11.",
          "Ollama. FAQ (tamanho de contexto, ps, keep-alive). [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- lido em 2026-12-11.",
          "Ollama. Referência do Modelfile (num_ctx, num_predict, stop). [github.com/ollama/ollama/blob/main/docs/modelfile.mdx](https://github.com/ollama/ollama/blob/main/docs/modelfile.mdx) -- lido em 2026-12-11.",
          "LM Studio. Comando lms runtime. [lmstudio.ai/docs/cli/runtime/runtime](https://lmstudio.ai/docs/cli/runtime/runtime) -- lido em 2026-12-11.",
          "LM Studio. Ajustes por modelo (offload para GPU, tamanho de contexto, Flash Attention). [lmstudio.ai/docs/app/advanced/per-model](https://lmstudio.ai/docs/app/advanced/per-model) -- lido em 2026-12-11."
        ]
      }
    }
  },
  "ja": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Getting Started",
    "title": "ローカルLLMのエラー対処 2026：OllamaとLM Studioの12の問題",
    "heroImage": "/images/troubleshooting-local-llm-setup-overview-hero-ja.webp",
    "seoTitle": "ローカルLLMのエラー対処：OOM・GPU・途中で止まる",
    "twitterDescription": "ローカルLLMのエラー対処：メモリ不足、GPU未検出、11434ポート、途中で止まる問題、LM Studioの失敗。",
    "intro": "ローカルLLMでよくあるエラーは、メモリ不足でのクラッシュ、GPUが使われない、出力が遅い、APIポートへの接続拒否、回答の途中でモデルが止まる、LM Studioの読み込み・ハードウェア検出の失敗です。このガイドでは、OllamaとLM Studioのドキュメントに基づき、12件の確認手順とコマンドを紹介します。Ollamaの既定ポートは11434、LM Studioは1234です。",
    "metaDescription": "ローカルLLMの12のエラー対処：メモリ不足、GPU未検出、11434ポート拒否、途中で止まる問題、LM Studioの検出・読み込み失敗。コマンド付き。",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**ローカルLLMのエラーの多くは、メモリ・ドライバー・停止中のサービスが原因です。モデルがどこで動いているか（`ollama ps`）を確認し、サーバーログを読み、一度に1つだけ変更してください。**",
    "audience": "コンシューマーハードウェアで初めてローカルLLMを実行する初心者",
    "readTime": "9分で読める",
    "educationalLevel": "Beginner",
    "primaryTerm": "ローカルLLMトラブルシューティング",
    "toc": [
      {
        "label": "重要ポイント",
        "anchor": "#key-takeaways"
      },
      {
        "label": "エラー1：メモリ不足",
        "anchor": "#error-1-out-of-memory"
      },
      {
        "label": "エラー2：GPUが検出されない",
        "anchor": "#error-2-gpu-not-detected"
      },
      {
        "label": "エラー3：推論が非常に遅い",
        "anchor": "#error-3-very-slow-inference"
      },
      {
        "label": "エラー4：接続拒否",
        "anchor": "#error-4-connection-refused"
      },
      {
        "label": "エラー5：モデルが見つからない",
        "anchor": "#error-5-model-not-found"
      },
      {
        "label": "エラー6：モデルファイルの破損",
        "anchor": "#error-6-corrupted-model-file"
      },
      {
        "label": "エラー7：CUDA / ROCmエラー",
        "anchor": "#error-7-cuda-errors"
      },
      {
        "label": "エラー8：出力が崩れる・繰り返す",
        "anchor": "#error-8-garbled-output"
      },
      {
        "label": "エラー9：ポートが使用中",
        "anchor": "#error-9-port-already-in-use"
      },
      {
        "label": "エラー10：回答の途中で止まる",
        "anchor": "#error-10-model-stops-mid-response"
      },
      {
        "label": "エラー11：想定外のリモートホスト",
        "anchor": "#error-11-unexpected-remote-host"
      },
      {
        "label": "エラー12：LM Studioのハードウェア検出・読み込み失敗",
        "anchor": "#error-12-lm-studio-survey-and-load-failures"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ローカルLLMのエラーの多く（メモリ不足、GPU未検出、出力が遅い、接続拒否、回答の途中で止まる）は、メモリの制限、ドライバー、停止中のサービスが原因で、どれもターミナルで確認できます。"
          },
          {
            "type": "plain-terms",
            "text": "ローカルAIの環境が動かないときは、たいてい既知の問題のどれかです。モデルがメモリに収まらない、GPUが使われていない、サーバーが動いていない、アプリとランタイムが合っていない、のいずれかです。モデルがどこで動いているかを見て、ログを読み、一度に1つだけ変更してください。"
          }
        ],
        "items": [
          "メモリ不足：小さいモデルか低い量子化を選ぶ、他のアプリを閉じる、またはコンテキスト長を減らします。",
          "NVIDIAでGPUが検出されない：Ollamaはcompute capability 5.0以上とドライバー550以上（compute capability 5.0〜6.2は570以上）を挙げています。`nvidia-smi` でドライバーを確認します。",
          "出力が遅い：`ollama ps` を実行します。Processor列が `100% CPU` またはCPU/GPUの分割なら、モデルは完全にはGPUにありません。",
          "接続拒否：サーバーが動いていません。`ollama serve` で起動するか、サービスを再起動します。",
          "回答の途中で止まる：まずコンテキスト長、次に `num_predict` と停止シーケンスを確認します。",
          "LM Studioの「Error surveying hardware」や読み込み失敗：LM Studioとランタイムを更新し、コンテキスト長かモデルサイズを減らします。"
        ]
      },
      "error1": {
        "id": "error-1-out-of-memory",
        "title": "エラー1：「Out of Memory」／メモリ不足によるクラッシュ",
        "content": "**メモリ不足エラーは、モデル・コンテキスト・ランタイムが空きメモリ以上を必要としているという意味で、ハードウェアの故障ではありません。** 量子化でメモリ使用量が減る仕組みは[LLM量子化の解説](/ja/local-llms/llm-quantization-explained)を参照してください。",
        "items": [
          "**空きメモリを確認します。** 下のコマンドを使います。",
          "**小さい量子化を選びます。** モデルのページ（Ollamaではollama.com/library/<モデル>/tags）で、`q8_0` ではなく `q4_K_M` のようなビット数の少ないタグを選びます。",
          "**モデルを読み込む前に他のアプリを閉じます。** ブラウザなどがモデルの使えるメモリを占有します。",
          "**小さいモデルを選びます。** たとえば8Bモデルの代わりに `llama3.2:3b` を使います。",
          "**コンテキスト長を減らします。** KVキャッシュはコンテキストとともに増えるため、短くするとメモリ使用量が下がります（設定はエラー10）。"
        ],
        "codeBlock": "# Linux\nfree -h\n\n# macOS: Activity Monitor > Memory tab, or in a terminal\nmemory_pressure\n\n# Windows (PowerShell): free physical memory in KB\nGet-CimInstance Win32_OperatingSystem | Select-Object FreePhysicalMemory",
        "codeLanguage": "bash"
      },
      "error2": {
        "id": "error-2-gpu-not-detected",
        "title": "エラー2：GPUが使われていない（CPUのみで動作）",
        "content": [
          "**GPUが使われないとモデルはCPUで動き、大幅に遅くなります。まずドライバーのインストールを確認してください。** GPUがシステムとOllamaから見えているかを確認します。"
        ],
        "codeBlock": "# NVIDIA: GPU name and driver version\nnvidia-smi\n\n# AMD on Linux: list the GPUs ROCm can see\nrocminfo\n\n# macOS: GPU model and Metal support\nsystem_profiler SPDisplaysDataType\n\n# Ollama: PROCESSOR column shows 100% GPU, 100% CPU or a split\nollama ps",
        "codeLanguage": "bash"
      },
      "error2Fixes": {
        "title": "OllamaでGPUを有効にするには",
        "items": [
          "**NVIDIA：** OllamaのGPUドキュメントは、compute capability 5.0以上とドライバー550以上、compute capability 5.0〜6.2のカードにはドライバー570以上を挙げています。ドライバーを更新し、Ollamaを再起動してGPUを再検出させます。",
          "**LinuxのAMD：** OllamaにはROCm v7ドライバーが必要です。非対応のカードでは、`HSA_OVERRIDE_GFX_VERSION` で最も近い対応ターゲットを試せます（ドキュメントの例はgfx1034カード向けの `10.3.0`）。自分のカードを確認せずに値をコピーしないでください。",
          "**Vulkan（WindowsとLinux）：** バックエンドがインストールされていれば、OllamaはVulkanを既定で使います。`OLLAMA_VULKAN=0` で無効にできます。",
          "**Apple Silicon：** OllamaはMetal APIを使います。モデルを読み込んだ後に `ollama ps` で確認します。",
          "**複数のGPU：** `CUDA_VISIBLE_DEVICES`（NVIDIA）または `ROCR_VISIBLE_DEVICES`（AMD）で、Ollamaが使うGPUを選べます。"
        ]
      },
      "error3": {
        "id": "error-3-very-slow-inference",
        "title": "エラー3：推論が非常に遅い",
        "content": "**出力が非常に遅いときは、モデルがCPUで動いているか、VRAMに収まらず一部だけGPUで動いていることがほとんどです。** 速度はハードウェア・モデル・コンテキストで変わるため、他のマシンの数値ではなく、自分の以前の実行と比べてください。",
        "items": [
          "**モデルの動作場所を確認します。** `ollama ps` は `100% GPU`、`100% CPU`、または `48%/52% CPU/GPU` のような分割を表示します。",
          "**分割されていれば、モデルが収まっていません。** 小さいモデル、低い量子化、短いコンテキストでGPUに載せます。",
          "**GPUを使う他のプログラムを閉じて**、もう一度実行します。",
          "**LM Studio：** モデル読み込みダイアログのGPUオフロード設定とコンテキスト長を確認します。",
          "速度を変える他の設定は[ローカルLLMを高速化する方法](/ja/local-llms/double-local-llm-speed)にあります。"
        ]
      },
      "error4": {
        "id": "error-4-connection-refused",
        "title": "エラー4：API呼び出しで「Connection refused」",
        "content": "**「Connection refused」は、そのポートで待ち受けているものがないという意味です。`localhost:11434` のOllama APIはサーバーが動いている間だけ応答します。** API呼び出しの前に起動してください。LM Studioでは、アプリからローカルサーバー（既定ポート1234）を起動します。",
        "codeBlock": "# Start Ollama manually\nollama serve\n\n# On Linux with systemd: restart the service\nsudo systemctl restart ollama\n\n# Verify it is running\ncurl http://localhost:11434\n# Expected: \"Ollama is running\"",
        "codeLanguage": "bash"
      },
      "error5": {
        "id": "error-5-model-not-found",
        "title": "エラー5：「Model not found」",
        "content": [
          "**「Model not found」は、コマンドのモデル名がダウンロード済みのモデルと一致しないという意味です。** Ollamaのモデル名にはタグが含まれ、`ollama list` の表示と一致する必要があります。"
        ],
        "codeBlock": "# List all downloaded models\nollama list\n\n# Pull a model if it is missing\nollama pull llama3.2\n\n# Tags matter: \"llama3.2\" means llama3.2:latest (currently the 3B model); other sizes need their own tag, e.g. llama3.2:1b",
        "codeLanguage": "bash"
      },
      "error6": {
        "id": "error-6-corrupted-model-file",
        "title": "エラー6：モデルファイルの破損",
        "content": "**ダウンロードが中断されて読み込めないモデルファイルは、削除して再ダウンロードできます。** LM StudioではMy Modelsタブでモデルを削除し、再度ダウンロードします。",
        "codeBlock": "# Remove the model\nollama rm llama3.2\n\n# Download it again\nollama pull llama3.2",
        "codeLanguage": "bash"
      },
      "error6lmstudio": {
        "id": "error-6b-lm-studio-model-resolution",
        "title": "エラー6b：LM Studioの「Failed to resolve model」",
        "content": "**「Failed to resolve model ...」は、LM Studioがモデル参照を使えるファイルに対応付けられないという意味です。** 次の手順を試してください。メニュー名はバージョンによって異なる場合があります。",
        "items": [
          "**My Modelsを開いて失敗したエントリを削除し、** モデルブラウザで同じモデルを検索して再ダウンロードします。",
          "**LM Studioとランタイムを更新して**、再試行します。",
          "**My Modelsに表示されるモデルディレクトリで、モデルファイルが揃っているか確認します。**"
        ]
      },
      "error6format": {
        "id": "error-6c-incompatible-format",
        "title": "エラー6c：「No compatible options」「No LM Runtime found for model format」",
        "content": "**これらのエラーは、インストール済みのランタイムがこのモデル形式を実行できないという意味で、ダウンロードの破損ではありません。** `.safetensors` やMLX専用ファイルをllama.cppベースのランタイムで読み込んだ場合や、GGUFファイルが新しいランタイムを必要とする場合に起こります。",
        "items": [
          "**ファイル形式を確認します。** Ollamaと、LM Studioのllama.cppベースのランタイムは、GGUFファイルを実行します。MLXビルドはApple SiliconでMLXランタイムを使って動きます。",
          "**ランタイムマネージャーを開き**（WindowsとLinuxはCtrl+Shift+R、MacはCmd+Shift+R）、ランタイムを更新または選択します。下のコマンドラインでも可能です。",
          "**`.safetensors` のリポジトリだった場合は、GGUF版のモデルをダウンロードします。**"
        ],
        "codeBlock": "# LM Studio command line: list, update and select runtimes\nlms runtime ls\nlms runtime update\nlms runtime select",
        "codeLanguage": "bash"
      },
      "error7": {
        "id": "error-7-cuda-errors",
        "title": "エラー7：CUDA / ROCmの初期化エラー",
        "content": "**CUDAやROCmのエラーは、通常ドライバーの問題、非対応のカード、GPUに届かないランタイムを示します。ドライバーを更新し、サーバーログを読んでください。**",
        "items": [
          "**Ollamaログ内のNVIDIAエラーコード**（3 未初期化、46 デバイス利用不可、100 デバイスなし、999 不明）：Ollamaのトラブルシューティングページは、`nvidia_uvm` の再読み込み、ドライバーの更新、再起動を提案しています（コマンドは下記）。",
          "**「No kernel image available」や、まったく表示されないカード：** GPUがOllamaの文書化された最小値（compute capability 5.0）を下回っている可能性があります。",
          "**AMD：「failed to finish discovery before timeout」：** Ollamaのドキュメントによると、ドライバーはROCm 6.x以前の可能性が高く、ROCm v7へ更新して再起動します。ユーザーが `video` または `render` グループに属しているかも確認します。",
          "**コンテナ：** Ollamaを疑う前に、`docker run --gpus all ubuntu nvidia-smi` でテストします。",
          "**2枚目のGPUでランタイムがクラッシュする：** `CUDA_VISIBLE_DEVICES=0` を付けてOllamaを起動し、最初のGPUだけを使います。"
        ],
        "codeBlock": "# Stop Ollama and any CUDA programs first (sudo systemctl stop ollama); rmmod fails while the module is in use. Linux only; reboot if it still fails.\n# NVIDIA on Linux: reload the unified-memory driver, then retry\nsudo nvidia-modprobe -u\nsudo rmmod nvidia_uvm\nsudo modprobe nvidia_uvm\n\n# More detail on CUDA errors, then read the kernel log\nCUDA_ERROR_LEVEL=50 ollama serve\nsudo dmesg | grep -i nvrm\nsudo dmesg | grep -i nvidia\n\n# Use only the first GPU (helps when a second GPU crashes the runtime)\nCUDA_VISIBLE_DEVICES=0 ollama serve\n\n# AMD on Linux: more detail\nAMD_LOG_LEVEL=3 OLLAMA_DEBUG=1 ollama serve\nsudo dmesg | grep -i amdgpu\nsudo dmesg | grep -i kfd\n\n# Logs: macOS\ncat ~/.ollama/logs/server.log\n# Logs: Linux with systemd\njournalctl -u ollama --no-pager --follow --pager-end",
        "codeLanguage": "bash"
      },
      "error8": {
        "id": "error-8-garbled-output",
        "title": "エラー8：出力が崩れる・繰り返す・意味不明になる",
        "content": [
          "**出力が崩れる原因は、プロンプトテンプレートの誤り、ベースモデルをチャットモデルとして使っていること、ダウンロードの破損、コンテキストが小さすぎる、または量子化が強すぎることが多いです。** この順に確認してください。",
          "ベース（テキスト補完）版は、質問に答えずに文章を続けます。Ollamaライブラリでは、モデルのページに `-text` のようなタグがないか確認します。既定のタグの多くはチャット向けに調整されています。Hugging Faceから入手した場合は、名前に `Instruct` や `chat` が含まれているか確認します。",
          "テンプレートが正しければ、モデルを再ダウンロードし（エラー6）、ビット数の多い量子化を試し、量子化KVキャッシュなしで試します。複数のAMD GPUでは、Ollamaのトラブルシューティングページが意味不明な出力向けの別ガイドを案内しています。GUIでモデルのバリアントを切り替える方法は[LM Studioのインストール](/ja/local-llms/how-to-install-lm-studio)を参照してください。"
        ]
      },
      "error9": {
        "id": "error-9-port-already-in-use",
        "title": "エラー9：「Address already in use」（ポート競合）",
        "content": "**「Address already in use」は、別のプロセスがポート11434（Ollama）または1234（LM Studio）を使っているという意味です。** プロセスを見つけて停止するか、別のポートで起動します。ネットワーク上の他の機器にAPIを公開したい場合を除き、`0.0.0.0` ではなく `127.0.0.1` にバインドしてください。",
        "codeBlock": "# macOS/Linux: find what is using port 11434\nlsof -i :11434\n\n# Windows (cmd): find the process ID\nnetstat -ano | findstr :11434\n\n# macOS/Linux: stop it by process ID (use kill -9 only as a last resort)\nkill <PID>\n\n# Windows (cmd): stop it by process ID\ntaskkill /PID <PID> /F\n\n# Or run Ollama on another local port\nOLLAMA_HOST=127.0.0.1:11435 ollama serve",
        "codeLanguage": "bash"
      },
      "error10": {
        "id": "error-10-model-stops-mid-response",
        "title": "エラー10：回答の途中でモデルが止まる（Ollamaが途中で止まる）",
        "content": "**回答の途中で止まるモデルは、コンテキストの上限、低い `num_predict`、停止シーケンス、またはクライアントのタイムアウトに達していることが多いです。** Ollamaの既定のコンテキストはVRAMで決まります。24 GiB未満は4k、24 GiB以上は32k、48 GiB以上は256kです（[Ollamaドキュメント](https://docs.ollama.com/context-length)、2026-12-11確認）。`OLLAMA_CONTEXT_LENGTH` または `num_ctx` で上書きでき、重要な場合はどちらかを明示的に設定してください。",
        "items": [
          "**コンテキスト長を増やします。** `OLLAMA_CONTEXT_LENGTH`、`/set parameter num_ctx`、またはModelfileの `PARAMETER num_ctx` を使います。コンテキストを大きくするとメモリが増えます。",
          "**`num_predict` を確認します。** 文書化された既定値は-1（無制限）で、小さい値だと出力が途中で切れます。",
          "**停止シーケンスを確認します。** Modelfileとテンプレートに、生成を早く終わらせるパターンがないか見ます。",
          "**クライアントを確認します。** タイムアウトでストリームを閉じるツールがあります。サーバーログ（エラー7）で、サーバーとクライアントのどちらが止めたかを確認します。"
        ],
        "codeBlock": "# Raise the context window for the Ollama server (uses more memory)\nOLLAMA_CONTEXT_LENGTH=8192 ollama serve\n\n# Or for one interactive session\nollama run llama3.2\n>>> /set parameter num_ctx 8192",
        "codeLanguage": "bash"
      },
      "error11": {
        "id": "error-11-unexpected-remote-host",
        "title": "エラー11：「Failed to load LLM client」（想定外のリモートホスト）",
        "content": "**「failed to load LLM client: [ホスト名]:443」は、アプリがローカルのOllamaやLM Studioではなく、外部サーバーにHTTPSで接続しようとしているという意味です。** OllamaとLM Studioはモデルを自分のマシンで実行し、ダウンロードや任意のオンライン機能のためにそれぞれの提供元サーバーと通信します。このメッセージに見慣れないドメインがある場合は、リモートのエンドポイントを内蔵したサードパーティ製アプリやフォークが、現在つながらない状態だと考えられます。",
        "items": [
          "**どのアプリがエラーを出しているか特定します。** このメッセージはOllamaやLM Studio自体のものではありません。アプリの設定とドキュメントで、呼び出し先のエンドポイントを確認します。",
          "**ネットワークを確認します。** アプリがクラウドサービスを呼ぶ想定なら、ファイアウォール・VPN・ウイルス対策ソフトがそのホストへのポート443のHTTPS送信を止めていないか確認します。",
          "**ローカル推論では、クライアントをローカルサーバーに向けます。** Ollamaは `localhost:11434`、LM Studioは `localhost:1234` です。",
          "**リモートのエンドポイントが何で、なぜ必要かが分かるまで、見慣れないクライアントにAPIキーや認証情報を入力しないでください。**"
        ]
      },
      "error12": {
        "id": "error-12-lm-studio-survey-and-load-failures",
        "title": "エラー12：LM Studioの「Error surveying hardware」「0 GPUs detected」と読み込み失敗",
        "content": "**これらのLM Studioのメッセージは、アプリがGPUを読み取れなかったか、モデルとコンテキストがメモリに収まらないという意味です。** 以下は一般的なトラブルシューティングです。ランタイムのコマンドはLM Studioのドキュメントにあり、メッセージの文言はバージョンによって変わることがあります。",
        "items": [
          "**「Error surveying hardware」「0 GPUs detected」：** LM Studioを更新し、ランタイムマネージャー（Ctrl+Shift+R、MacはCmd+Shift+R）を開いて、別のランタイムに更新・切り替えして原因を切り分けます。`nvidia-smi` か `rocminfo` でドライバーを確認します（エラー2）。",
          "**「The selected model could not be loaded because your machine does not have enough available memory」：** 他のアプリを閉じ、小さいモデルか量子化を選ぶか、読み込みダイアログでコンテキスト長を減らします。このメッセージはアプリ設定のモデル読み込みガードレールにも触れていますが、緩めてもメモリは増えないため、実際に収まらないモデルは失敗したりシステムを遅くしたりする可能性があります。",
          "**「Failed to initialize the context」と「failed to allocate」（KVキャッシュや計算バッファ）：** コンテキストが空きメモリに対して大きすぎます。読み込みダイアログでコンテキスト長かGPUオフロードを減らします。LM Studioにはモデルごとの設定（GPUオフロード、コンテキストサイズ、Flash Attention）があります。",
          "**GPU2枚の環境で起動時にクラッシュする：** 起動前に `CUDA_VISIBLE_DEVICES=0` で追加のGPUを隠すか、ドライバーを更新します。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ローカルLLMでOOMエラーが起きる原因は何ですか。",
            "a": "OOM（メモリ不足）は、モデル・コンテキスト・ランタイムが空きメモリ以上を必要とするときに起きます。小さいモデルか低い量子化を選び、他のアプリを閉じ、コンテキスト長を減らします。まずLinuxでは `free -h`、macOSではアクティビティモニタで空きメモリを確認します。"
          },
          {
            "q": "OllamaがGPUを検出しないのはなぜですか。",
            "a": "OllamaのGPUドキュメントは、NVIDIAではcompute capability 5.0以上とドライバー550以上（compute capability 5.0〜6.2は570以上）、LinuxのAMDではROCm v7ドライバーを挙げています。`nvidia-smi` か `rocminfo` で確認し、ドライバーを更新し、Ollamaを再起動してログを読みます。Apple SiliconはMetalを使います。"
          },
          {
            "q": "Ollamaを実行するとポート11434が拒否されるのはなぜですか。",
            "a": "Ollamaサーバーが動いていないと、ポート11434は拒否されます。`ollama serve` で起動し、`curl http://localhost:11434` で確認します。正常なら「Ollama is running」と返ります。systemdのLinuxでは `sudo systemctl restart ollama` でサービスを再起動します。"
          },
          {
            "q": "ローカルLLMがGPUではなくCPUで動くのはなぜですか。",
            "a": "GPUが検出されていないか、モデルがVRAMに収まらずGPUとCPUに分割されている可能性があります。`ollama ps` を実行してProcessor列を見ます。ドライバーを更新し、小さいモデル・低い量子化・短いコンテキストを使い、ドライバー更新後はOllamaを再起動します。"
          },
          {
            "q": "Ollamaのログはどこにありますか。",
            "a": "macOS：`~/.ollama/logs/server.log`。systemdのLinux：`journalctl -u ollama --no-pager --follow --pager-end`。コンテナ：`docker logs <コンテナ名>`。Windows：エクスプローラーで `%LOCALAPPDATA%\\Ollama` を開きます。`OLLAMA_DEBUG=1` を設定すると、GPU検出時の詳細が出ます。"
          },
          {
            "q": "Ollamaのモデルのダウンロード破損を直すには。",
            "a": "モデルを削除して再ダウンロードします。`ollama rm <モデル名>` のあと `ollama pull <モデル名>` を実行します。pullが中断されてモデルが読み込めないときに有効です。"
          },
          {
            "q": "OllamaがGPUを使っているか確認するには。",
            "a": "モデルを読み込んだ状態で `ollama ps` を実行します。Processor列に `100% GPU`、`100% CPU`、または分割が表示されます。NVIDIAでは `nvidia-smi -l 1` も見られます。生成中にGPU使用率が0%のままなら、モデルはGPUで動いていません。"
          },
          {
            "q": "LLMの生成が途中で止まるのはなぜですか。",
            "a": "よくある原因は、コンテキストの上限、低い `num_predict`（既定は-1で無制限）、ModelfileやテンプレートのStop sequence、クライアントのタイムアウトです。`OLLAMA_CONTEXT_LENGTH` か `num_ctx` でコンテキストを増やし、サーバーログでどちらが止めたかを確認します。"
          },
          {
            "q": "LM Studioで「0 GPUs detected」や「Error surveying hardware」が出ます。どうすればよいですか。",
            "a": "LM Studioを更新し、ランタイムマネージャー（Ctrl+Shift+R、MacはCmd+Shift+R）でランタイムを更新または切り替え、`nvidia-smi` か `rocminfo` でGPUドライバーが動くか確認します。GPUが2枚なら、起動前に `CUDA_VISIBLE_DEVICES=0` を試します。"
          },
          {
            "q": "LM Studioが「メモリ不足でモデルを読み込めない」と表示します。どうすればよいですか。",
            "a": "他のアプリを閉じ、小さいモデルか量子化を選び、読み込みダイアログでコンテキスト長かGPUオフロードを減らします。KVキャッシュや計算バッファの「failed to allocate」は、コンテキストが空きメモリに対して大きすぎることを示します。"
          }
        ]
      },
      "relatedReading": {
        "title": "関連記事",
        "items": [
          "[LLM量子化の解説](/ja/local-llms/llm-quantization-explained) -- Q4_K_Mが一般的な理由と、量子化がメモリに与える影響",
          "[ローカルLLMハードウェアガイド](/ja/local-llms/local-llm-hardware-guide) -- 7B〜70Bモデルに必要なハードウェア",
          "[Ollamaのインストール方法](/ja/local-llms/how-to-install-ollama) -- インストールとセットアップ",
          "[Ollama vs LM Studio](/ja/local-llms/ollama-vs-lm-studio) -- 代表的な2つのローカルLLMツールの比較",
          "[ローカルLLMを高速化する方法](/ja/local-llms/double-local-llm-speed) -- トークン/秒を変える設定",
          "[ノートPCでローカルLLMを動かす](/ja/local-llms/local-llm-on-laptop) -- ノートPCの発熱とバッテリー",
          "[初心者向けローカルLLMモデル](/ja/local-llms/best-beginner-local-llm-models) -- 8 GB RAM向けのモデル"
        ]
      },
      "moreTroubleshooting": {
        "title": "さらに助けが必要な場合",
        "content": "熱による性能低下やバッテリー消費などノートPCの問題は[ノートPCでローカルLLMを動かす](/ja/local-llms/local-llm-on-laptop)を参照してください。セキュリティとプライバシーの設定は[ローカルLLMのセキュリティとプライバシーのチェックリスト](/ja/local-llms/local-llm-security-privacy-checklist)を参照してください。モデル固有の既知の不具合は、[Ollamaのissueトラッカー](https://github.com/ollama/ollama/issues)と[LM Studioのバグトラッカー](https://github.com/lmstudio-ai/lmstudio-bug-tracker/issues)で確認できます。"
      },
      "commonMistakes": {
        "title": "トラブルシューティングでよくある間違い",
        "items": [
          "**メモリ不足エラーをハードウェア故障と取り違える。** モデルが収まらないという意味です。小さいモデル、低い量子化、短いコンテキストを使います。",
          "**モデルの動作場所を確認しない。** 他を変更する前に、`ollama ps` でGPU・CPU・分割のどれかを確認します。",
          "**古いガイドのドライバー番号をそのまま使う。** 自分のGPUについて現在のOllamaやLM Studioのドキュメントを確認し、自分のドライバーは `nvidia-smi` で確認します。",
          "**Ollamaで誤ったタグを使う。** `llama3.2` は `llama3.2:latest` を指し、現在は `llama3.2:3b` と同じモデルです。`llama3.2:1b` などほかのサイズには専用のタグが必要です。`ollama list` で正確な名前を確認します。",
          "**ドライバー更新後にOllamaを再起動しない。** OllamaはGPUを起動時に検出するため、更新後は再起動します。",
          "**APIを意図せず公開する。** `0.0.0.0` にバインドするとネットワークからAPIに届きます。ローカル利用では `127.0.0.1` を使います。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "Ollama. トラブルシューティング（ログ、NVIDIAとAMDの検出、コンテナ）。[github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx) -- 2026-12-11 確認。",
          "Ollama. GPUサポート（compute capability、ドライバー、ROCm、Vulkan、デバイス選択）。[github.com/ollama/ollama/blob/main/docs/gpu.mdx](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) -- 2026-12-11 確認。",
          "Ollama. FAQ（コンテキスト長、ps、keep-alive）。[github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- 2026-12-11 確認。",
          "Ollama. Modelfileリファレンス（num_ctx、num_predict、stop）。[github.com/ollama/ollama/blob/main/docs/modelfile.mdx](https://github.com/ollama/ollama/blob/main/docs/modelfile.mdx) -- 2026-12-11 確認。",
          "LM Studio. lms runtimeコマンド。[lmstudio.ai/docs/cli/runtime/runtime](https://lmstudio.ai/docs/cli/runtime/runtime) -- 2026-12-11 確認。",
          "LM Studio. モデルごとの設定（GPUオフロード、コンテキストサイズ、Flash Attention）。[lmstudio.ai/docs/app/advanced/per-model](https://lmstudio.ai/docs/app/advanced/per-model) -- 2026-12-11 確認。"
        ]
      }
    }
  },
  "zh": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "入门指南",
    "title": "2026年本地LLM错误排查：Ollama和LM Studio的12个常见问题",
    "heroImage": "/images/troubleshooting-local-llm-setup-overview-hero-zh.webp",
    "seoTitle": "本地LLM错误排查：内存不足、GPU、11434端口",
    "twitterDescription": "本地LLM错误排查：内存不足、未检测到GPU、11434端口、LM Studio失败。",
    "intro": "本地LLM最常见的错误包括：内存不足导致崩溃、GPU未被使用、输出很慢、API端口连接被拒绝、模型回答到一半停止，以及LM Studio的加载和硬件检测失败。本指南依据Ollama和LM Studio的文档，给出其中12个问题的检查步骤和命令。Ollama默认端口为11434，LM Studio默认端口为1234。",
    "metaDescription": "12个本地LLM错误排查：内存不足、未检测到GPU、11434端口被拒、回答中途停止、LM Studio硬件检测与模型加载失败，附排查命令和Ollama文档依据。",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**大多数本地LLM错误源于内存、驱动或未运行的服务。先确认模型在哪里运行（`ollama ps`），查看服务器日志，并且每次只改一处。**",
    "audience": "首次在消费级硬件上运行本地 LLM 的初学者",
    "readTime": "阅读约9分钟",
    "educationalLevel": "Beginner",
    "primaryTerm": "本地 LLM 故障排除",
    "toc": [
      {
        "label": "核心要点",
        "anchor": "#key-takeaways"
      },
      {
        "label": "错误1：内存不足",
        "anchor": "#error-1-out-of-memory"
      },
      {
        "label": "错误2：未检测到GPU",
        "anchor": "#error-2-gpu-not-detected"
      },
      {
        "label": "错误3：推理非常慢",
        "anchor": "#error-3-very-slow-inference"
      },
      {
        "label": "错误4：连接被拒绝",
        "anchor": "#error-4-connection-refused"
      },
      {
        "label": "错误5：找不到模型",
        "anchor": "#error-5-model-not-found"
      },
      {
        "label": "错误6：模型文件损坏",
        "anchor": "#error-6-corrupted-model-file"
      },
      {
        "label": "错误7：CUDA / ROCm错误",
        "anchor": "#error-7-cuda-errors"
      },
      {
        "label": "错误8：输出乱码或重复",
        "anchor": "#error-8-garbled-output"
      },
      {
        "label": "错误9：端口已被占用",
        "anchor": "#error-9-port-already-in-use"
      },
      {
        "label": "错误10：模型回答中途停止",
        "anchor": "#error-10-model-stops-mid-response"
      },
      {
        "label": "错误11：意外的远程主机",
        "anchor": "#error-11-unexpected-remote-host"
      },
      {
        "label": "错误12：LM Studio硬件检测与加载失败",
        "anchor": "#error-12-lm-studio-survey-and-load-failures"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "大多数本地LLM错误（内存不足、未检测到GPU、输出慢、连接被拒绝、回答中途停止）源于内存限制、驱动或停止运行的服务，每一种都可以在终端中检查。"
          },
          {
            "type": "plain-terms",
            "text": "本地AI环境出问题时，通常是几种已知问题之一：模型放不进内存、显卡没有被使用、服务器没有运行，或者应用与运行时不匹配。先看模型在哪里运行，再读日志，每次只改一处。"
          }
        ],
        "items": [
          "内存不足：选择更小的模型或更低的量化，关闭其他应用，或减小上下文长度。",
          "NVIDIA未检测到GPU：Ollama列出的要求是compute capability 5.0及以上、驱动550及以上（compute capability 5.0至6.2需570及以上）。用 `nvidia-smi` 查看驱动。",
          "输出慢：运行 `ollama ps`。Processor列显示 `100% CPU` 或CPU/GPU拆分，说明模型没有完全在GPU上。",
          "连接被拒绝：服务器没有运行。用 `ollama serve` 启动，或重启服务。",
          "回答中途停止：先检查上下文长度，再检查 `num_predict` 和停止序列。",
          "LM Studio的“Error surveying hardware”或加载失败：更新LM Studio及其运行时，然后减小上下文长度或模型大小。"
        ]
      },
      "error1": {
        "id": "error-1-out-of-memory",
        "title": "错误1：“Out of Memory”／内存不足崩溃",
        "content": "**内存不足错误表示模型、上下文和运行时所需内存超过了可用内存，并不代表硬件损坏。** 量化如何降低内存占用，参见[LLM量化详解](/zh/local-llms/llm-quantization-explained)。",
        "items": [
          "**用下面的命令检查可用内存。**",
          "**选择更低的量化。** 在模型页面（Ollama为ollama.com/library/<模型>/tags）选择位数更少的标签，例如用 `q4_K_M` 代替 `q8_0`。",
          "**加载模型前关闭其他应用。** 浏览器等应用会占用模型本可使用的内存。",
          "**选择更小的模型，** 例如用 `llama3.2:3b` 代替8B模型。",
          "**减小上下文长度。** KV缓存随上下文增长，上下文更小则内存占用更低（设置见错误10）。"
        ],
        "codeBlock": "# Linux\nfree -h\n\n# macOS: Activity Monitor > Memory tab, or in a terminal\nmemory_pressure\n\n# Windows (PowerShell): free physical memory in KB\nGet-CimInstance Win32_OperatingSystem | Select-Object FreePhysicalMemory",
        "codeLanguage": "bash"
      },
      "error2": {
        "id": "error-2-gpu-not-detected",
        "title": "错误2：GPU没有被使用（只用CPU）",
        "content": [
          "**如果不使用GPU，模型会在CPU上运行，速度慢得多，请先检查驱动安装。** 确认系统和Ollama都能看到你的GPU："
        ],
        "codeBlock": "# NVIDIA: GPU name and driver version\nnvidia-smi\n\n# AMD on Linux: list the GPUs ROCm can see\nrocminfo\n\n# macOS: GPU model and Metal support\nsystem_profiler SPDisplaysDataType\n\n# Ollama: PROCESSOR column shows 100% GPU, 100% CPU or a split\nollama ps",
        "codeLanguage": "bash"
      },
      "error2Fixes": {
        "title": "如何在Ollama中启用GPU？",
        "items": [
          "**NVIDIA：** Ollama的GPU文档列出compute capability 5.0及以上、驱动550及以上，对于compute capability 5.0至6.2的显卡需要驱动570及以上。更新驱动并重启Ollama，使其重新检测GPU。",
          "**Linux上的AMD：** Ollama需要ROCm v7驱动。对于不受支持的显卡，可以用 `HSA_OVERRIDE_GFX_VERSION` 尝试最接近的受支持目标（文档示例是为gfx1034显卡设置 `10.3.0`）；未核对自己的显卡前不要照抄数值。",
          "**Vulkan（Windows和Linux）：** 安装了该后端时，Ollama默认使用Vulkan。`OLLAMA_VULKAN=0` 可将其关闭。",
          "**Apple Silicon：** Ollama使用Metal API。加载模型后用 `ollama ps` 确认。",
          "**多块GPU：** `CUDA_VISIBLE_DEVICES`（NVIDIA）或 `ROCR_VISIBLE_DEVICES`（AMD）用于选择Ollama可使用的GPU。"
        ]
      },
      "error3": {
        "id": "error-3-very-slow-inference",
        "title": "错误3：推理非常慢",
        "content": "**输出非常慢通常意味着模型在CPU上运行，或因显存放不下而只有一部分在GPU上。** 速度取决于硬件、模型和上下文，请与自己之前的运行结果比较，而不是与其他机器的数字比较。",
        "items": [
          "**确认模型在哪里运行：** `ollama ps` 会显示 `100% GPU`、`100% CPU`，或类似 `48%/52% CPU/GPU` 的拆分。",
          "**如果被拆分，说明模型放不下：** 换用更小的模型、更低的量化或更短的上下文，让它留在GPU上。",
          "**关闭其他使用GPU的程序，** 然后重新运行。",
          "**LM Studio：** 在模型加载对话框中检查GPU卸载设置和上下文长度。",
          "更多影响速度的设置见[如何加速本地LLM](/zh/local-llms/double-local-llm-speed)。"
        ]
      },
      "error4": {
        "id": "error-4-connection-refused",
        "title": "错误4：调用API时出现“Connection refused”",
        "content": "**“Connection refused”表示该端口上没有程序在监听：`localhost:11434` 上的Ollama API只有在服务器运行时才会响应。** 请在调用API之前先启动它。在LM Studio中，从应用里启动本地服务器（默认端口1234）。",
        "codeBlock": "# Start Ollama manually\nollama serve\n\n# On Linux with systemd: restart the service\nsudo systemctl restart ollama\n\n# Verify it is running\ncurl http://localhost:11434\n# Expected: \"Ollama is running\"",
        "codeLanguage": "bash"
      },
      "error5": {
        "id": "error-5-model-not-found",
        "title": "错误5：“Model not found”",
        "content": [
          "**“Model not found”表示命令中的名称与已下载的模型不匹配。** Ollama的模型名称包含标签，必须与 `ollama list` 显示的一致。"
        ],
        "codeBlock": "# List all downloaded models\nollama list\n\n# Pull a model if it is missing\nollama pull llama3.2\n\n# Tags matter: \"llama3.2\" means llama3.2:latest (currently the 3B model); other sizes need their own tag, e.g. llama3.2:1b",
        "codeLanguage": "bash"
      },
      "error6": {
        "id": "error-6-corrupted-model-file",
        "title": "错误6：模型文件损坏",
        "content": "**下载中断后无法加载的模型文件，可以删除后重新下载。** 在LM Studio中，在My Models标签页删除该模型并重新下载。",
        "codeBlock": "# Remove the model\nollama rm llama3.2\n\n# Download it again\nollama pull llama3.2",
        "codeLanguage": "bash"
      },
      "error6lmstudio": {
        "id": "error-6b-lm-studio-model-resolution",
        "title": "错误6b：LM Studio中的“Failed to resolve model”",
        "content": "**“Failed to resolve model ...”表示LM Studio无法把模型引用对应到可用的文件。** 请尝试以下步骤；菜单名称可能因版本而异。",
        "items": [
          "**打开My Models并删除出错的条目，** 然后在模型浏览器中搜索同一模型并重新下载。",
          "**更新LM Studio及其运行时，** 然后重试。",
          "**在My Models中显示的模型目录里，检查模型文件是否完整。**"
        ]
      },
      "error6format": {
        "id": "error-6c-incompatible-format",
        "title": "错误6c：“No compatible options”或“No LM Runtime found for model format”",
        "content": "**这些错误表示已安装的运行时无法运行该模型格式，并不是下载损坏。** 当 `.safetensors` 或仅限MLX的文件被基于llama.cpp的运行时加载，或GGUF文件需要比已安装版本更新的运行时时，会出现这种情况。",
        "items": [
          "**检查文件格式：** Ollama和LM Studio中基于llama.cpp的运行时运行GGUF文件。MLX构建在Apple Silicon上使用MLX运行时运行。",
          "**打开运行时管理器**（Windows和Linux按Ctrl+Shift+R，Mac按Cmd+Shift+R）来更新或选择运行时，也可以使用下面的命令行。",
          "**如果下载的是 `.safetensors` 仓库，请下载该模型的GGUF版本。**"
        ],
        "codeBlock": "# LM Studio command line: list, update and select runtimes\nlms runtime ls\nlms runtime update\nlms runtime select",
        "codeLanguage": "bash"
      },
      "error7": {
        "id": "error-7-cuda-errors",
        "title": "错误7：CUDA / ROCm初始化错误",
        "content": "**CUDA和ROCm错误通常表示驱动问题、显卡不受支持，或运行时无法访问GPU：请更新驱动并查看服务器日志。**",
        "items": [
          "**Ollama日志中的NVIDIA错误码**（3 未初始化，46 设备不可用，100 无设备，999 未知）：Ollama的故障排查页面建议重新加载 `nvidia_uvm`、更新驱动并重启（命令见下）。",
          "**“No kernel image available”或显卡始终没有被列出：** GPU可能低于Ollama文档中的最低要求compute capability 5.0。",
          "**AMD：“failed to finish discovery before timeout”：** Ollama文档称驱动很可能是ROCm 6.x或更旧版本；请升级到ROCm v7并重启。同时检查你的用户是否在 `video` 或 `render` 组中。",
          "**容器：** 在怀疑Ollama之前，先用 `docker run --gpus all ubuntu nvidia-smi` 测试。",
          "**第二块GPU导致运行时崩溃：** 用 `CUDA_VISIBLE_DEVICES=0` 启动Ollama，只使用第一块GPU。"
        ],
        "codeBlock": "# Stop Ollama and any CUDA programs first (sudo systemctl stop ollama); rmmod fails while the module is in use. Linux only; reboot if it still fails.\n# NVIDIA on Linux: reload the unified-memory driver, then retry\nsudo nvidia-modprobe -u\nsudo rmmod nvidia_uvm\nsudo modprobe nvidia_uvm\n\n# More detail on CUDA errors, then read the kernel log\nCUDA_ERROR_LEVEL=50 ollama serve\nsudo dmesg | grep -i nvrm\nsudo dmesg | grep -i nvidia\n\n# Use only the first GPU (helps when a second GPU crashes the runtime)\nCUDA_VISIBLE_DEVICES=0 ollama serve\n\n# AMD on Linux: more detail\nAMD_LOG_LEVEL=3 OLLAMA_DEBUG=1 ollama serve\nsudo dmesg | grep -i amdgpu\nsudo dmesg | grep -i kfd\n\n# Logs: macOS\ncat ~/.ollama/logs/server.log\n# Logs: Linux with systemd\njournalctl -u ollama --no-pager --follow --pager-end",
        "codeLanguage": "bash"
      },
      "error8": {
        "id": "error-8-garbled-output",
        "title": "错误8：输出乱码、重复或毫无意义",
        "content": [
          "**输出乱码常见原因包括：提示词模板错误、把基础模型当作聊天模型使用、下载损坏，或上下文太小、量化过度。** 请按这个顺序逐项排查。",
          "基础（文本续写）版本会接着写下去，而不是回答问题。在Ollama库中，请在模型页面查看是否有类似 `-text` 的标签；大多数默认标签已针对聊天调优。如果是从Hugging Face下载的，请检查名称是否包含 `Instruct` 或 `chat`。",
          "如果模板正确，请重新下载模型（错误6），尝试位数更多的量化，并在不使用量化KV缓存的情况下测试。使用多块AMD GPU时，Ollama的故障排查页面链接了专门针对乱码输出的指南。在界面中切换模型变体，参见[如何安装LM Studio](/zh/local-llms/how-to-install-lm-studio)。"
        ]
      },
      "error9": {
        "id": "error-9-port-already-in-use",
        "title": "错误9：“Address already in use”——端口冲突",
        "content": "**“Address already in use”表示另一个进程占用了端口11434（Ollama）或1234（LM Studio）。** 找到该进程并停止它，或改用其他端口运行。除非希望网络中的其他设备访问API，否则请绑定到 `127.0.0.1`，不要绑定到 `0.0.0.0`。",
        "codeBlock": "# macOS/Linux: find what is using port 11434\nlsof -i :11434\n\n# Windows (cmd): find the process ID\nnetstat -ano | findstr :11434\n\n# macOS/Linux: stop it by process ID (use kill -9 only as a last resort)\nkill <PID>\n\n# Windows (cmd): stop it by process ID\ntaskkill /PID <PID> /F\n\n# Or run Ollama on another local port\nOLLAMA_HOST=127.0.0.1:11435 ollama serve",
        "codeLanguage": "bash"
      },
      "error10": {
        "id": "error-10-model-stops-mid-response",
        "title": "错误10：模型回答中途停止",
        "content": "**回答中途停止的模型，通常是达到了上下文上限、`num_predict` 过低、遇到停止序列，或客户端超时。** Ollama的默认上下文取决于显存：低于24 GiB为4k，24 GiB起为32k，48 GiB起为256k（[Ollama文档](https://docs.ollama.com/context-length)，2026-12-11查阅）。可用 `OLLAMA_CONTEXT_LENGTH` 或 `num_ctx` 覆盖；如有影响，请显式设置其中之一。",
        "items": [
          "**增大上下文长度：** 使用 `OLLAMA_CONTEXT_LENGTH`、`/set parameter num_ctx`，或Modelfile中的 `PARAMETER num_ctx`。上下文越大，占用内存越多。",
          "**检查 `num_predict`：** 文档中的默认值为-1（不限制）；值过低会截断输出。",
          "**检查停止序列：** 查看Modelfile和模板中是否有会提前结束生成的模式。",
          "**检查客户端：** 有些工具在超时后会关闭数据流。查看服务器日志（错误7），确认是服务器还是客户端停止的。"
        ],
        "codeBlock": "# Raise the context window for the Ollama server (uses more memory)\nOLLAMA_CONTEXT_LENGTH=8192 ollama serve\n\n# Or for one interactive session\nollama run llama3.2\n>>> /set parameter num_ctx 8192",
        "codeLanguage": "bash"
      },
      "error11": {
        "id": "error-11-unexpected-remote-host",
        "title": "错误11：“Failed to load LLM client”——意外的远程主机",
        "content": "**“failed to load LLM client: [主机名]:443”表示应用正试图通过HTTPS连接外部服务器，而不是你本地的Ollama或LM Studio。** Ollama和LM Studio在你的机器上运行模型，并会为下载和可选的在线功能联系各自厂商的服务器。这条消息里出现陌生域名，说明可能是第三方应用或内置了远程端点的分支版本，而该端点目前无法访问。",
        "items": [
          "**确定是哪个应用抛出了错误；** 这条消息并非直接来自Ollama或LM Studio。请查看该应用的设置和文档，了解它调用的端点。",
          "**检查网络：** 如果该应用本来就要调用云服务，请确认防火墙、VPN或杀毒软件没有拦截发往该主机443端口的HTTPS出站连接。",
          "**本地推理时，把客户端指向本地服务器：** Ollama为 `localhost:11434`，LM Studio为 `localhost:1234`。",
          "**在弄清远程端点是什么、应用为何需要它之前，不要在陌生客户端中输入API密钥或凭据。**"
        ]
      },
      "error12": {
        "id": "error-12-lm-studio-survey-and-load-failures",
        "title": "错误12：LM Studio的“Error surveying hardware”“0 GPUs detected”和加载失败",
        "content": "**这些LM Studio消息表示应用无法读取你的GPU，或模型加上下文放不进内存。** 下面是通用的排查步骤；运行时命令见LM Studio自己的文档，消息措辞可能随版本变化。",
        "items": [
          "**“Error surveying hardware”或“0 GPUs detected”：** 更新LM Studio，然后打开运行时管理器（Ctrl+Shift+R，Mac为Cmd+Shift+R），更新或切换到其他运行时以缩小问题范围。用 `nvidia-smi` 或 `rocminfo` 检查驱动（错误2）。",
          "**“The selected model could not be loaded because your machine does not have enough available memory”：** 关闭其他应用，选择更小的模型或量化，或在加载对话框中减小上下文长度。该消息还提到应用设置中的模型加载防护；放宽它并不会增加内存，所以确实放不下的模型仍可能失败或拖慢系统。",
          "**“Failed to initialize the context”并伴随“failed to allocate”（KV缓存或计算缓冲区）：** 上下文相对于可用内存太大。在加载对话框中减小上下文长度或GPU卸载；LM Studio提供按模型设置的GPU卸载、上下文大小和Flash Attention。",
          "**有两块GPU的机器启动时崩溃：** 启动前用 `CUDA_VISIBLE_DEVICES=0` 隐藏多余的GPU，或更新驱动。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "本地LLM出现OOM错误的原因是什么？",
            "a": "OOM（内存不足）发生在模型、上下文和运行时所需内存超过可用内存时。请选择更小的模型或更低的量化，关闭其他应用，并减小上下文长度。先用Linux的 `free -h` 或macOS的活动监视器查看空闲内存。"
          },
          {
            "q": "为什么Ollama检测不到我的GPU？",
            "a": "Ollama的GPU文档对NVIDIA列出compute capability 5.0及以上并需驱动550及以上（compute capability 5.0至6.2需570及以上），对Linux上的AMD要求ROCm v7驱动。请用 `nvidia-smi` 或 `rocminfo` 验证，更新驱动，重启Ollama并查看日志。Apple Silicon使用Metal。"
          },
          {
            "q": "运行Ollama时为什么11434端口被拒绝？",
            "a": "Ollama服务器没有运行时，11434端口会被拒绝。用 `ollama serve` 启动，再用 `curl http://localhost:11434` 检查；预期回复是“Ollama is running”。在使用systemd的Linux上，用 `sudo systemctl restart ollama` 重启服务。"
          },
          {
            "q": "为什么我的本地LLM在CPU而不是GPU上运行？",
            "a": "可能是没有检测到GPU，或模型放不进显存而被拆分到GPU和CPU。运行 `ollama ps` 并查看Processor列。更新驱动，使用更小的模型、更低的量化或更短的上下文，并在更新驱动后重启Ollama。"
          },
          {
            "q": "Ollama的日志在哪里？",
            "a": "macOS：`~/.ollama/logs/server.log`。使用systemd的Linux：`journalctl -u ollama --no-pager --follow --pager-end`。容器中：`docker logs <容器名>`。Windows：在资源管理器中打开 `%LOCALAPPDATA%\\Ollama`。设置 `OLLAMA_DEBUG=1` 可在GPU检测时获得更多细节。"
          },
          {
            "q": "如何修复损坏的Ollama模型下载？",
            "a": "删除模型并重新下载：先 `ollama rm <模型名>`，再 `ollama pull <模型名>`。当下载被中断、模型无法加载时，这样做有帮助。"
          },
          {
            "q": "如何检查Ollama是否在使用我的GPU？",
            "a": "在模型已加载时运行 `ollama ps`。Processor列会显示 `100% GPU`、`100% CPU` 或拆分。在NVIDIA上还可以观察 `nvidia-smi -l 1`；如果生成期间GPU利用率始终为0%，说明模型没有在GPU上运行。"
          },
          {
            "q": "为什么我的LLM生成会提前停止？",
            "a": "常见原因有：上下文上限、过低的 `num_predict`（默认-1，不限制）、Modelfile或模板中的停止序列，以及客户端超时。用 `OLLAMA_CONTEXT_LENGTH` 或 `num_ctx` 增大上下文，并查看服务器日志确认是哪一方停止的。"
          },
          {
            "q": "LM Studio显示“0 GPUs detected”或“Error surveying hardware”，该怎么办？",
            "a": "更新LM Studio，打开运行时管理器（Ctrl+Shift+R，Mac为Cmd+Shift+R）更新或切换运行时，并用 `nvidia-smi` 或 `rocminfo` 检查GPU驱动是否正常。有两块GPU时，启动前尝试 `CUDA_VISIBLE_DEVICES=0`。"
          },
          {
            "q": "LM Studio提示因内存不足无法加载模型，该怎么办？",
            "a": "关闭其他应用，选择更小的模型或量化，并在加载对话框中减小上下文长度或GPU卸载。针对KV缓存或计算缓冲区的“failed to allocate”消息，表示上下文相对于可用内存太大。"
          }
        ]
      },
      "relatedReading": {
        "title": "相关阅读",
        "items": [
          "[LLM量化详解](/zh/local-llms/llm-quantization-explained) -- 为什么Q4_K_M是常见选择，以及量化如何影响内存",
          "[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide) -- 运行7B–70B模型所需的硬件",
          "[如何安装Ollama](/zh/local-llms/how-to-install-ollama) -- 安装与设置指南",
          "[Ollama vs LM Studio](/zh/local-llms/ollama-vs-lm-studio) -- 两款常用本地LLM工具的比较",
          "[如何加速本地LLM](/zh/local-llms/double-local-llm-speed) -- 影响每秒token数的设置",
          "[在笔记本上运行本地LLM](/zh/local-llms/local-llm-on-laptop) -- 笔记本的散热与电池",
          "[适合新手的本地LLM模型](/zh/local-llms/best-beginner-local-llm-models) -- 适合8 GB内存的模型"
        ]
      },
      "moreTroubleshooting": {
        "title": "在哪里获得更多帮助",
        "content": "关于笔记本的散热降频和电池消耗，参见[在笔记本上运行本地LLM](/zh/local-llms/local-llm-on-laptop)。关于安全与隐私设置，参见[本地LLM安全与隐私清单](/zh/local-llms/local-llm-security-privacy-checklist)。已知的、与具体模型相关的问题，可查看[Ollama问题跟踪](https://github.com/ollama/ollama/issues)和[LM Studio缺陷跟踪](https://github.com/lmstudio-ai/lmstudio-bug-tracker/issues)。"
      },
      "commonMistakes": {
        "title": "排查本地LLM问题时的常见错误",
        "items": [
          "**把内存不足错误当成硬件故障。** 该错误表示模型放不下；请使用更小的模型、更低的量化或更短的上下文。",
          "**不检查模型在哪里运行。** 在改动其他设置前，先用 `ollama ps` 看模型在GPU、CPU还是拆分运行。",
          "**照抄旧指南里的驱动版本号。** 请查看Ollama或LM Studio针对你的GPU的最新文档，并用 `nvidia-smi` 查看自己的驱动。",
          "**在Ollama中使用错误的标签。** `llama3.2` 即 `llama3.2:latest`，目前与 `llama3.2:3b` 是同一个模型；`llama3.2:1b` 等其他大小需要使用各自的标签。用 `ollama list` 查看确切名称。",
          "**更新驱动后没有重启Ollama。** Ollama在启动时检测GPU，所以更新驱动后要重启它。",
          "**不小心暴露API。** 绑定到 `0.0.0.0` 会让网络中的设备访问到API；本地使用请用 `127.0.0.1`。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "Ollama. 故障排查（日志、NVIDIA和AMD检测、容器）。[github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx) -- 阅读于2026-12-11。",
          "Ollama. GPU支持（compute capability、驱动、ROCm、Vulkan、设备选择）。[github.com/ollama/ollama/blob/main/docs/gpu.mdx](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) -- 阅读于2026-12-11。",
          "Ollama. FAQ（上下文长度、ps、keep-alive）。[github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- 阅读于2026-12-11。",
          "Ollama. Modelfile参考（num_ctx、num_predict、stop）。[github.com/ollama/ollama/blob/main/docs/modelfile.mdx](https://github.com/ollama/ollama/blob/main/docs/modelfile.mdx) -- 阅读于2026-12-11。",
          "LM Studio. lms runtime命令。[lmstudio.ai/docs/cli/runtime/runtime](https://lmstudio.ai/docs/cli/runtime/runtime) -- 阅读于2026-12-11。",
          "LM Studio. 按模型设置（GPU卸载、上下文大小、Flash Attention）。[lmstudio.ai/docs/app/advanced/per-model](https://lmstudio.ai/docs/app/advanced/per-model) -- 阅读于2026-12-11。"
        ]
      }
    }
  },
  "ar": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Getting Started",
    "title": "إصلاح أخطاء النماذج المحلية 2026: 12 مشكلة في Ollama وLM Studio",
    "heroImage": "/images/troubleshooting-local-llm-setup-overview-hero-ar.webp",
    "seoTitle": "إصلاح أخطاء LLM المحلي: OOM وGPU والمنفذ 11434",
    "twitterDescription": "إصلاح أخطاء LLM المحلي: نفاد الذاكرة، عدم اكتشاف GPU، المنفذ 11434، وفشل تحميل النماذج في LM Studio.",
    "intro": "أكثر أخطاء النماذج اللغوية المحلية شيوعًا هي: توقف بسبب نفاد الذاكرة، وبطاقة رسومات لا تُستخدم، وإخراج بطيء، ورفض الاتصال بمنفذ واجهة API، وتوقف النموذج في منتصف الإجابة، وفشل التحميل أو فحص العتاد في LM Studio. يقدّم هذا الدليل خطوات التحقق والأوامر لاثني عشر خطأً اعتمادًا على وثائق Ollama وLM Studio. المنفذ الافتراضي لـ Ollama هو 11434 ولـ LM Studio هو 1234.",
    "metaDescription": "إصلاح 12 خطأً في النماذج المحلية: نفاد الذاكرة، GPU غير مكتشف، رفض المنفذ 11434، التوقف في منتصف الإجابة، وفشل LM Studio. مع الأوامر.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**تعود معظم أخطاء النماذج المحلية إلى الذاكرة أو برامج التشغيل أو خدمة غير قيد التشغيل. تحقق من مكان تشغيل النموذج (`ollama ps`) واقرأ سجل الخادم وغيّر عاملًا واحدًا في كل مرة.**",
    "audience": "المبتدئون الذين يشغّلون أول نموذج LLM محلي على عتاد استهلاكي",
    "readTime": "9 دقائق قراءة",
    "educationalLevel": "Beginner",
    "primaryTerm": "استكشاف أخطاء LLM المحلي وإصلاحها",
    "toc": [
      {
        "label": "الملخص",
        "anchor": "#key-takeaways"
      },
      {
        "label": "الخطأ 1: نفاد الذاكرة",
        "anchor": "#error-1-out-of-memory"
      },
      {
        "label": "الخطأ 2: GPU غير مكتشف",
        "anchor": "#error-2-gpu-not-detected"
      },
      {
        "label": "الخطأ 3: استدلال بطيء جدًا",
        "anchor": "#error-3-very-slow-inference"
      },
      {
        "label": "الخطأ 4: رفض الاتصال",
        "anchor": "#error-4-connection-refused"
      },
      {
        "label": "الخطأ 5: النموذج غير موجود",
        "anchor": "#error-5-model-not-found"
      },
      {
        "label": "الخطأ 6: ملف نموذج تالف",
        "anchor": "#error-6-corrupted-model-file"
      },
      {
        "label": "الخطأ 7: أخطاء CUDA / ROCm",
        "anchor": "#error-7-cuda-errors"
      },
      {
        "label": "الخطأ 8: إخراج مشوّه أو مكرر",
        "anchor": "#error-8-garbled-output"
      },
      {
        "label": "الخطأ 9: المنفذ مستخدم",
        "anchor": "#error-9-port-already-in-use"
      },
      {
        "label": "الخطأ 10: توقف النموذج في منتصف الإجابة",
        "anchor": "#error-10-model-stops-mid-response"
      },
      {
        "label": "الخطأ 11: مضيف بعيد غير متوقع",
        "anchor": "#error-11-unexpected-remote-host"
      },
      {
        "label": "الخطأ 12: فشل فحص العتاد والتحميل في LM Studio",
        "anchor": "#error-12-lm-studio-survey-and-load-failures"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "تنشأ معظم أخطاء النماذج المحلية (نفاد الذاكرة، GPU غير مكتشف، إخراج بطيء، رفض الاتصال، توقف في منتصف الإجابة) من حدود الذاكرة أو برامج التشغيل أو خدمة متوقفة، ويمكن فحص كل منها من الطرفية."
          },
          {
            "type": "plain-terms",
            "text": "إذا تعطل إعداد الذكاء الاصطناعي المحلي لديك فغالبًا هناك مشكلة من عدد محدود من المشكلات المعروفة: النموذج لا يتسع في الذاكرة، أو بطاقة الرسومات غير مستخدمة، أو الخادم لا يعمل، أو التطبيق لا يطابق بيئة التشغيل. انظر أين يعمل النموذج واقرأ السجل وغيّر شيئًا واحدًا في كل مرة."
          }
        ],
        "items": [
          "نفاد الذاكرة: اختر نموذجًا أصغر أو تكميمًا أقل، وأغلق التطبيقات الأخرى، أو قلّل طول السياق.",
          "GPU غير مكتشف على NVIDIA: تحدد وثائق Ollama قدرة حوسبة 5.0 فأعلى وبرنامج تشغيل 550 فأعلى (570 فأعلى لقدرة 5.0 إلى 6.2). تحقق من برنامج التشغيل بالأمر `nvidia-smi`.",
          "إخراج بطيء: شغّل `ollama ps`. إذا أظهر عمود Processor القيمة `100% CPU` أو توزيعًا بين CPU وGPU فالنموذج غير محمّل كليًا على GPU.",
          "رفض الاتصال: الخادم غير قيد التشغيل. ابدأه بالأمر `ollama serve` أو أعد تشغيل الخدمة.",
          "التوقف في منتصف الإجابة: تحقق أولًا من طول السياق ثم من `num_predict` وتسلسلات الإيقاف.",
          "رسالة \"Error surveying hardware\" أو فشل التحميل في LM Studio: حدّث LM Studio وبيئة التشغيل ثم قلّل طول السياق أو حجم النموذج."
        ]
      },
      "error1": {
        "id": "error-1-out-of-memory",
        "title": "الخطأ 1: \"Out of Memory\" / توقف بسبب نفاد الذاكرة",
        "content": "**يعني خطأ نفاد الذاكرة أن النموذج والسياق وبيئة التشغيل تحتاج إلى ذاكرة أكثر مما هو متاح، ولا يدل على عطل في العتاد.** لمعرفة كيف يقلل التكميم استخدام الذاكرة راجع [شرح تكميم LLM](/ar/local-llms/llm-quantization-explained).",
        "items": [
          "**تحقق من الذاكرة المتاحة بالأوامر أدناه.**",
          "**اختر تكميمًا أقل.** من صفحة النموذج (في Ollama: ollama.com/library/<النموذج>/tags) اختر وسمًا بعدد بتات أقل مثل `q4_K_M` بدل `q8_0`.",
          "**أغلق التطبيقات الأخرى قبل تحميل النموذج.** المتصفحات وغيرها تشغل ذاكرة يمكن للنموذج استخدامها.",
          "**اختر نموذجًا أصغر.** مثلًا `llama3.2:3b` بدل نموذج 8B.",
          "**قلّل طول السياق.** تنمو ذاكرة KV مع السياق، لذا يقل استخدام الذاكرة بسياق أصغر (انظر الخطأ 10 للإعداد)."
        ],
        "codeBlock": "# Linux\nfree -h\n\n# macOS: Activity Monitor > Memory tab, or in a terminal\nmemory_pressure\n\n# Windows (PowerShell): free physical memory in KB\nGet-CimInstance Win32_OperatingSystem | Select-Object FreePhysicalMemory",
        "codeLanguage": "bash"
      },
      "error2": {
        "id": "error-2-gpu-not-detected",
        "title": "الخطأ 2: GPU غير مستخدم (يعمل على CPU فقط)",
        "content": [
          "**إذا لم يُستخدم GPU يعمل النموذج على CPU وهو أبطأ بكثير. تحقق أولًا من تثبيت برنامج التشغيل.** تأكد من أن GPU ظاهر للنظام ولـ Ollama."
        ],
        "codeBlock": "# NVIDIA: GPU name and driver version\nnvidia-smi\n\n# AMD on Linux: list the GPUs ROCm can see\nrocminfo\n\n# macOS: GPU model and Metal support\nsystem_profiler SPDisplaysDataType\n\n# Ollama: PROCESSOR column shows 100% GPU, 100% CPU or a split\nollama ps",
        "codeLanguage": "bash"
      },
      "error2Fixes": {
        "title": "كيفية تفعيل GPU في Ollama",
        "items": [
          "**NVIDIA:** تحدد وثيقة GPU في Ollama قدرة حوسبة 5.0 فأعلى وبرنامج تشغيل 550 فأعلى، و570 فأعلى للبطاقات ذات القدرة 5.0 إلى 6.2. حدّث برنامج التشغيل وأعد تشغيل Ollama ليعيد اكتشاف GPU.",
          "**AMD على Linux:** يحتاج Ollama إلى برنامج تشغيل ROCm v7. للبطاقات غير المدعومة يمكن تجربة `HSA_OVERRIDE_GFX_VERSION` لأقرب هدف مدعوم (مثال الوثيقة `10.3.0` لبطاقات gfx1034). لا تنسخ القيمة دون التحقق من بطاقتك.",
          "**Vulkan (Windows وLinux):** يستخدم Ollama واجهة Vulkan افتراضيًا إذا كانت الواجهة الخلفية مثبتة. يمكن تعطيلها بـ `OLLAMA_VULKAN=0`.",
          "**Apple Silicon:** يستخدم Ollama واجهة Metal. تحقق بعد تحميل النموذج بالأمر `ollama ps`.",
          "**عدة بطاقات GPU:** اختر البطاقة التي يستخدمها Ollama بالمتغير `CUDA_VISIBLE_DEVICES` (NVIDIA) أو `ROCR_VISIBLE_DEVICES` (AMD)."
        ]
      },
      "error3": {
        "id": "error-3-very-slow-inference",
        "title": "الخطأ 3: استدلال بطيء جدًا",
        "content": "**يرجع الإخراج البطيء جدًا عادةً إلى تشغيل النموذج على CPU، أو إلى أنه لا يتسع في VRAM فيعمل جزئيًا على GPU.** تختلف السرعة باختلاف العتاد والنموذج والسياق، لذا قارن بتشغيلاتك السابقة وليس بأرقام أجهزة أخرى.",
        "items": [
          "**تحقق من مكان تشغيل النموذج.** يعرض `ollama ps` القيمة `100% GPU` أو `100% CPU` أو توزيعًا مثل `48%/52% CPU/GPU`.",
          "**إذا كان هناك توزيع فالنموذج لا يتسع.** استخدم نموذجًا أصغر أو تكميمًا أقل أو سياقًا أقصر ليبقى على GPU.",
          "**أغلق البرامج الأخرى التي تستخدم GPU** ثم أعد المحاولة.",
          "**LM Studio:** راجع إعدادات تفريغ GPU وطول السياق في نافذة تحميل النموذج.",
          "إعدادات أخرى تغيّر السرعة موجودة في [تسريع LLM المحلي](/ar/local-llms/double-local-llm-speed)."
        ]
      },
      "error4": {
        "id": "error-4-connection-refused",
        "title": "الخطأ 4: \"Connection refused\" عند استدعاء API",
        "content": "**يعني \"Connection refused\" أنه لا شيء يستمع على ذلك المنفذ. تستجيب واجهة Ollama على `localhost:11434` فقط أثناء تشغيل الخادم.** شغّل الخادم قبل استدعاء API. في LM Studio ابدأ الخادم المحلي من التطبيق (المنفذ الافتراضي 1234).",
        "codeBlock": "# Start Ollama manually\nollama serve\n\n# On Linux with systemd: restart the service\nsudo systemctl restart ollama\n\n# Verify it is running\ncurl http://localhost:11434\n# Expected: \"Ollama is running\"",
        "codeLanguage": "bash"
      },
      "error5": {
        "id": "error-5-model-not-found",
        "title": "الخطأ 5: \"Model not found\"",
        "content": [
          "**يعني \"Model not found\" أن الاسم في الأمر لا يطابق النموذج الذي نزّلته.** تتضمن أسماء نماذج Ollama الوسم ويجب أن تطابق الاسم الذي يعرضه `ollama list`."
        ],
        "codeBlock": "# List all downloaded models\nollama list\n\n# Pull a model if it is missing\nollama pull llama3.2\n\n# Tags matter: \"llama3.2\" means llama3.2:latest (currently the 3B model); other sizes need their own tag, e.g. llama3.2:1b",
        "codeLanguage": "bash"
      },
      "error6": {
        "id": "error-6-corrupted-model-file",
        "title": "الخطأ 6: ملف نموذج تالف",
        "content": "**يمكن حذف ملف نموذج لا يُحمَّل بعد انقطاع التنزيل ثم إعادة تنزيله.** في LM Studio احذف النموذج من تبويب My Models ثم نزّله مجددًا.",
        "codeBlock": "# Remove the model\nollama rm llama3.2\n\n# Download it again\nollama pull llama3.2",
        "codeLanguage": "bash"
      },
      "error6lmstudio": {
        "id": "error-6b-lm-studio-model-resolution",
        "title": "الخطأ 6b: \"Failed to resolve model\" في LM Studio",
        "content": "**تعني \"Failed to resolve model ...\" أن LM Studio لم يستطع ربط مرجع النموذج بملف قابل للاستخدام.** جرّب الخطوات التالية، وقد تختلف أسماء القوائم بين الإصدارات.",
        "items": [
          "**افتح My Models واحذف العنصر الفاشل،** ثم ابحث عن النموذج نفسه في متصفح النماذج ونزّله مجددًا.",
          "**حدّث LM Studio وبيئات التشغيل** ثم أعد المحاولة.",
          "**تحقق من اكتمال ملفات النموذج في مجلد النماذج الظاهر في My Models.**"
        ]
      },
      "error6format": {
        "id": "error-6c-incompatible-format",
        "title": "الخطأ 6c: \"No compatible options\" أو \"No LM Runtime found for model format\"",
        "content": "**تعني هذه الأخطاء أن بيئة التشغيل المثبتة لا تستطيع تشغيل صيغة هذا النموذج، وليست دليلًا على تلف التنزيل.** يحدث ذلك عند تحميل ملف `.safetensors` أو ملف خاص بـ MLX في بيئة تعتمد llama.cpp، أو عندما يتطلب ملف GGUF بيئة أحدث من المثبتة.",
        "items": [
          "**تحقق من صيغة الملف.** تشغّل بيئات llama.cpp في Ollama وLM Studio ملفات GGUF. تعمل إصدارات MLX على Apple Silicon ببيئة MLX.",
          "**افتح مدير بيئات التشغيل** (Ctrl+Shift+R على Windows وLinux، وCmd+Shift+R على Mac). يمكنك تحديث البيئة أو اختيارها، ويمكن استخدام سطر الأوامر أدناه أيضًا.",
          "**إذا كان المستودع بصيغة `.safetensors` فنزّل إصدار GGUF من النموذج.**"
        ],
        "codeBlock": "# LM Studio command line: list, update and select runtimes\nlms runtime ls\nlms runtime update\nlms runtime select",
        "codeLanguage": "bash"
      },
      "error7": {
        "id": "error-7-cuda-errors",
        "title": "الخطأ 7: أخطاء تهيئة CUDA / ROCm",
        "content": "**تشير أخطاء CUDA وROCm عادةً إلى مشكلة في برنامج التشغيل أو بطاقة غير مدعومة أو بيئة تشغيل لا تصل إلى GPU. حدّث برنامج التشغيل واقرأ سجل الخادم.**",
        "items": [
          "**رموز أخطاء NVIDIA في سجل Ollama** (3 غير مهيأ، 46 الجهاز غير متاح، 100 لا يوجد جهاز، 999 غير معروف): تقترح صفحة استكشاف الأخطاء في Ollama إعادة تحميل `nvidia_uvm` وتحديث برنامج التشغيل وإعادة التشغيل (الأوامر أدناه).",
          "**\"No kernel image available\" أو بطاقة لا تظهر في القائمة:** قد يكون GPU أقل من الحد الأدنى في وثائق Ollama وهو قدرة حوسبة 5.0.",
          "**AMD: \"failed to finish discovery before timeout\":** تذكر وثائق Ollama أن برنامج التشغيل غالبًا ROCm 6.x أو أقدم، وتنصح بالترقية إلى ROCm v7 وإعادة التشغيل. تحقق أيضًا من انتماء المستخدم إلى المجموعتين `video` أو `render`.",
          "**الحاويات:** اختبر بالأمر `docker run --gpus all ubuntu nvidia-smi` قبل الاشتباه في Ollama.",
          "**بطاقة ثانية تعطّل بيئة التشغيل:** شغّل Ollama مع `CUDA_VISIBLE_DEVICES=0` لاستخدام أول GPU فقط."
        ],
        "codeBlock": "# Stop Ollama and any CUDA programs first (sudo systemctl stop ollama); rmmod fails while the module is in use. Linux only; reboot if it still fails.\n# NVIDIA on Linux: reload the unified-memory driver, then retry\nsudo nvidia-modprobe -u\nsudo rmmod nvidia_uvm\nsudo modprobe nvidia_uvm\n\n# More detail on CUDA errors, then read the kernel log\nCUDA_ERROR_LEVEL=50 ollama serve\nsudo dmesg | grep -i nvrm\nsudo dmesg | grep -i nvidia\n\n# Use only the first GPU (helps when a second GPU crashes the runtime)\nCUDA_VISIBLE_DEVICES=0 ollama serve\n\n# AMD on Linux: more detail\nAMD_LOG_LEVEL=3 OLLAMA_DEBUG=1 ollama serve\nsudo dmesg | grep -i amdgpu\nsudo dmesg | grep -i kfd\n\n# Logs: macOS\ncat ~/.ollama/logs/server.log\n# Logs: Linux with systemd\njournalctl -u ollama --no-pager --follow --pager-end",
        "codeLanguage": "bash"
      },
      "error8": {
        "id": "error-8-garbled-output",
        "title": "الخطأ 8: إخراج مشوّه أو مكرر أو بلا معنى",
        "content": [
          "**غالبًا ما يرجع الإخراج المشوّه إلى قالب موجّه خاطئ، أو استخدام نموذج أساسي كنموذج محادثة، أو تنزيل تالف، أو سياق صغير جدًا أو تكميم مفرط.** افحص الأسباب بهذا الترتيب.",
          "الإصدارات الأساسية (إكمال النص) لا تجيب عن الأسئلة بل تكمل الكتابة. في مكتبة Ollama تحقق من وجود وسوم مثل `-text` في صفحة النموذج. معظم الوسوم الافتراضية مضبوطة للمحادثة. إذا نزّلت من Hugging Face فتأكد أن الاسم يتضمن `Instruct` أو `chat`.",
          "إذا كان القالب صحيحًا فأعد تنزيل النموذج (الخطأ 6) وجرّب تكميمًا بعدد بتات أكبر واختبر بدون ذاكرة KV مكمّمة. عند وجود عدة بطاقات AMD تربط صفحة استكشاف الأخطاء في Ollama بدليل منفصل للإخراج بلا معنى. لتغيير نسخة النموذج من الواجهة الرسومية راجع [كيفية تثبيت LM Studio](/ar/local-llms/how-to-install-lm-studio)."
        ]
      },
      "error9": {
        "id": "error-9-port-already-in-use",
        "title": "الخطأ 9: \"Address already in use\" -- تعارض المنفذ",
        "content": "**يعني \"Address already in use\" أن عملية أخرى تستخدم المنفذ 11434 (Ollama) أو 1234 (LM Studio).** ابحث عن العملية وأنهِها أو شغّل على منفذ آخر. اربط على `127.0.0.1` وليس `0.0.0.0` ما لم يكن لازمًا أن تصل أجهزة أخرى في الشبكة إلى API.",
        "codeBlock": "# macOS/Linux: find what is using port 11434\nlsof -i :11434\n\n# Windows (cmd): find the process ID\nnetstat -ano | findstr :11434\n\n# macOS/Linux: stop it by process ID (use kill -9 only as a last resort)\nkill <PID>\n\n# Windows (cmd): stop it by process ID\ntaskkill /PID <PID> /F\n\n# Or run Ollama on another local port\nOLLAMA_HOST=127.0.0.1:11435 ollama serve",
        "codeLanguage": "bash"
      },
      "error10": {
        "id": "error-10-model-stops-mid-response",
        "title": "الخطأ 10: يتوقف النموذج في منتصف الإجابة",
        "content": "**النموذج الذي يتوقف في منتصف الإجابة بلغ عادةً حد السياق أو قيمة `num_predict` منخفضة أو تسلسل إيقاف أو مهلة العميل.** يعتمد السياق الافتراضي في Ollama على VRAM: 4k تحت 24 GiB، و32k من 24 GiB، و256k من 48 GiB ([وثائق Ollama](https://docs.ollama.com/context-length)، قُرئت في 2026-12-11). يمكن تجاوزه بـ `OLLAMA_CONTEXT_LENGTH` أو `num_ctx`؛ اضبط أحدهما صراحةً إذا كان الأمر مهمًا.",
        "items": [
          "**ارفع طول السياق.** استخدم `OLLAMA_CONTEXT_LENGTH` أو `/set parameter num_ctx` أو `PARAMETER num_ctx` في Modelfile. السياق الأكبر يحتاج ذاكرة أكثر.",
          "**تحقق من `num_predict`.** القيمة الافتراضية الموثقة هي -1 (بلا حد)، والقيمة المنخفضة تقطع الإخراج.",
          "**تحقق من تسلسلات الإيقاف.** ابحث في Modelfile والقالب عن أنماط تنهي التوليد مبكرًا.",
          "**تحقق من العميل.** بعض الأدوات تغلق التدفق بعد مهلة. اقرأ سجل الخادم (الخطأ 7) لمعرفة أيهما توقف."
        ],
        "codeBlock": "# Raise the context window for the Ollama server (uses more memory)\nOLLAMA_CONTEXT_LENGTH=8192 ollama serve\n\n# Or for one interactive session\nollama run llama3.2\n>>> /set parameter num_ctx 8192",
        "codeLanguage": "bash"
      },
      "error11": {
        "id": "error-11-unexpected-remote-host",
        "title": "الخطأ 11: \"Failed to load LLM client\" -- مضيف بعيد غير متوقع",
        "content": "**يعني خطأ \"failed to load LLM client: [اسم المضيف]:443\" أن التطبيق يحاول الاتصال بخادم خارجي عبر HTTPS بدل Ollama أو LM Studio المحليين.** يشغّل Ollama وLM Studio النماذج على جهازك ويتصلان بخوادم الجهة المطوّرة للتنزيلات والميزات الاختيارية عبر الإنترنت. إذا ظهر نطاق غير مألوف في الرسالة فقد يكون تطبيقًا أو نسخة معدّلة من جهة ثالثة تتضمن نقطة نهاية بعيدة لا يمكن الوصول إليها حاليًا.",
        "items": [
          "**حدّد التطبيق الذي يُصدر الخطأ.** هذه الرسالة لا تصدر مباشرة من Ollama أو LM Studio. راجع إعدادات التطبيق ووثائقه لمعرفة نقطة النهاية التي يستدعيها.",
          "**تحقق من الشبكة.** إذا كان التطبيق مصممًا لاستدعاء خدمة سحابية فتأكد أن جدار الحماية أو VPN أو برنامج مكافحة الفيروسات لا يحجب اتصال HTTPS الخارجي على المنفذ 443 بذلك المضيف.",
          "**للاستدلال المحلي وجّه العميل إلى الخادم المحلي.** `localhost:11434` لـ Ollama و`localhost:1234` لـ LM Studio.",
          "**لا تُدخل مفاتيح API أو بيانات اعتماد في عميل غير مألوف قبل أن تعرف ما نقطة النهاية البعيدة ولماذا يحتاجها التطبيق.**"
        ]
      },
      "error12": {
        "id": "error-12-lm-studio-survey-and-load-failures",
        "title": "الخطأ 12: \"Error surveying hardware\" و\"0 GPUs detected\" وفشل التحميل في LM Studio",
        "content": "**تعني رسائل LM Studio هذه أن التطبيق لم يستطع قراءة GPU أو أن النموذج والسياق لا يتسعان في الذاكرة.** الخطوات أدناه استكشاف عام للأخطاء، وأوامر بيئة التشغيل موجودة في وثائق LM Studio، وقد تتغير صياغة الرسائل بين الإصدارات.",
        "items": [
          "**\"Error surveying hardware\" أو \"0 GPUs detected\":** حدّث LM Studio ثم افتح مدير بيئات التشغيل (Ctrl+Shift+R، وCmd+Shift+R على Mac) لتحديث بيئة أخرى أو التبديل إليها لتضييق السبب. تحقق من برنامج التشغيل بـ `nvidia-smi` أو `rocminfo` (الخطأ 2).",
          "**\"The selected model could not be loaded because your machine does not have enough available memory\":** أغلق التطبيقات الأخرى، أو اختر نموذجًا أو تكميمًا أصغر، أو قلّل طول السياق في نافذة التحميل. تشير الرسالة أيضًا إلى ضوابط حماية تحميل النماذج في إعدادات التطبيق، لكن تخفيفها لا يوفر ذاكرة، فالنموذج الذي لا يتسع فعليًا قد يفشل أو يبطئ النظام.",
          "**\"Failed to initialize the context\" ورسائل \"failed to allocate\" (ذاكرة KV أو مخازن الحساب):** السياق كبير جدًا بالنسبة للذاكرة المتبقية. قلّل طول السياق أو تفريغ GPU في نافذة التحميل. يوفر LM Studio إعدادات لكل نموذج لتفريغ GPU وحجم السياق وFlash Attention.",
          "**التوقف عند البدء على جهاز بوحدتي GPU:** أخفِ GPU الإضافي بـ `CUDA_VISIBLE_DEVICES=0` قبل التشغيل أو حدّث برنامج التشغيل."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما سبب أخطاء OOM في النماذج المحلية؟",
            "a": "يحدث OOM (نفاد الذاكرة) عندما يحتاج النموذج والسياق وبيئة التشغيل إلى ذاكرة أكثر من المتاحة. اختر نموذجًا أصغر أو تكميمًا أقل وأغلق التطبيقات الأخرى وقلّل طول السياق. تحقق أولًا من الذاكرة المتبقية بـ `free -h` على Linux أو مراقب النشاط على macOS."
          },
          {
            "q": "لماذا لا يكتشف Ollama بطاقة GPU؟",
            "a": "تحدد وثيقة GPU في Ollama لـ NVIDIA قدرة حوسبة 5.0 فأعلى وبرنامج تشغيل 550 فأعلى (570 فأعلى لقدرة 5.0 إلى 6.2)، ولـ AMD على Linux برنامج ROCm v7. تحقق بـ `nvidia-smi` أو `rocminfo` وحدّث برنامج التشغيل وأعد تشغيل Ollama واقرأ السجل. يستخدم Apple Silicon واجهة Metal."
          },
          {
            "q": "لماذا يُرفض المنفذ 11434 عند تشغيل Ollama؟",
            "a": "يُرفض المنفذ 11434 عندما لا يعمل خادم Ollama. ابدأه بـ `ollama serve` ثم تحقق بـ `curl http://localhost:11434`. الاستجابة السليمة هي \"Ollama is running\". على Linux مع systemd أعد تشغيل الخدمة بـ `sudo systemctl restart ollama`."
          },
          {
            "q": "لماذا يعمل النموذج المحلي على CPU وليس GPU؟",
            "a": "قد لا يكون GPU مكتشفًا، أو لا يتسع النموذج في VRAM فيُقسَّم بين GPU وCPU. شغّل `ollama ps` وانظر عمود Processor. حدّث برنامج التشغيل واستخدم نموذجًا أصغر أو تكميمًا أقل أو سياقًا أقصر، وأعد تشغيل Ollama بعد تحديث برنامج التشغيل."
          },
          {
            "q": "أين توجد سجلات Ollama؟",
            "a": "على macOS: `~/.ollama/logs/server.log`. على Linux مع systemd: `journalctl -u ollama --no-pager --follow --pager-end`. في الحاويات: `docker logs <اسم الحاوية>`. على Windows افتح `%LOCALAPPDATA%\\Ollama` في المستكشف. اضبط `OLLAMA_DEBUG=1` لمعلومات أكثر أثناء اكتشاف GPU."
          },
          {
            "q": "كيف أصلح تنزيل نموذج Ollama تالفًا؟",
            "a": "احذف النموذج وأعد تنزيله: `ollama rm <اسم النموذج>` ثم `ollama pull <اسم النموذج>`. يفيد ذلك عندما يتعذر تحميل نموذج بعد انقطاع pull."
          },
          {
            "q": "كيف أعرف أن Ollama يستخدم GPU؟",
            "a": "شغّل `ollama ps` والنموذج محمّل. يعرض عمود Processor القيمة `100% GPU` أو `100% CPU` أو توزيعًا. على NVIDIA يمكنك أيضًا مراقبة `nvidia-smi -l 1`، فإذا بقي استخدام GPU 0% أثناء التوليد فالنموذج لا يعمل عليه."
          },
          {
            "q": "لماذا يتوقف توليد النموذج مبكرًا؟",
            "a": "الأسباب الشائعة: حد السياق، أو `num_predict` منخفض (الافتراضي -1 أي بلا حد)، أو تسلسلات إيقاف في Modelfile أو القالب، أو مهلة العميل. ارفع السياق بـ `OLLAMA_CONTEXT_LENGTH` أو `num_ctx` واقرأ سجل الخادم لمعرفة من توقف."
          },
          {
            "q": "يعرض LM Studio \"0 GPUs detected\" أو \"Error surveying hardware\". ماذا أفعل؟",
            "a": "حدّث LM Studio وحدّث بيئة التشغيل أو بدّلها في مدير بيئات التشغيل (Ctrl+Shift+R، وCmd+Shift+R على Mac)، ثم تحقق بـ `nvidia-smi` أو `rocminfo` من عمل برنامج تشغيل GPU. إذا كان لديك GPU ثانٍ فجرّب `CUDA_VISIBLE_DEVICES=0` قبل التشغيل."
          },
          {
            "q": "يقول LM Studio إنه لا يستطيع تحميل النموذج بسبب الذاكرة. ماذا أفعل؟",
            "a": "أغلق التطبيقات الأخرى، واختر نموذجًا أو تكميمًا أصغر، وقلّل طول السياق أو تفريغ GPU في نافذة التحميل. تعني رسائل \"failed to allocate\" لذاكرة KV أو مخازن الحساب أن السياق كبير جدًا بالنسبة للذاكرة المتبقية."
          }
        ]
      },
      "relatedReading": {
        "title": "قراءات ذات صلة",
        "items": [
          "[شرح تكميم LLM](/ar/local-llms/llm-quantization-explained) -- لماذا Q4_K_M اختيار شائع وكيف يؤثر التكميم في الذاكرة",
          "[دليل عتاد LLM المحلي](/ar/local-llms/local-llm-hardware-guide) -- العتاد اللازم لتشغيل نماذج من 7B إلى 70B",
          "[كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama) -- دليل التثبيت والإعداد",
          "[Ollama مقابل LM Studio](/ar/local-llms/ollama-vs-lm-studio) -- مقارنة بين أداتين شائعتين للنماذج المحلية",
          "[تسريع LLM المحلي](/ar/local-llms/double-local-llm-speed) -- إعدادات تغيّر عدد الرموز في الثانية",
          "[تشغيل LLM محلي على حاسوب محمول](/ar/local-llms/local-llm-on-laptop) -- الحرارة والبطارية على الحواسيب المحمولة",
          "[نماذج LLM محلية للمبتدئين](/ar/local-llms/best-beginner-local-llm-models) -- نماذج مقترحة لذاكرة 8 GB"
        ]
      },
      "moreTroubleshooting": {
        "title": "أين تجد مساعدة إضافية",
        "content": "لمشكلات الحواسيب المحمولة مثل خفض الأداء بسبب الحرارة واستهلاك البطارية راجع [تشغيل LLM محلي على حاسوب محمول](/ar/local-llms/local-llm-on-laptop). لإعدادات الأمان والخصوصية راجع [قائمة التحقق من أمان وخصوصية LLM المحلي](/ar/local-llms/local-llm-security-privacy-checklist). للأخطاء الخاصة بنماذج معينة راجع [متتبع مشكلات Ollama](https://github.com/ollama/ollama/issues) و[متتبع أخطاء LM Studio](https://github.com/lmstudio-ai/lmstudio-bug-tracker/issues)."
      },
      "commonMistakes": {
        "title": "أخطاء شائعة عند استكشاف الأخطاء",
        "items": [
          "**اعتبار خطأ نفاد الذاكرة عطلًا في العتاد.** يعني الخطأ أن النموذج لا يتسع. استخدم نموذجًا أصغر أو تكميمًا أقل أو سياقًا أقصر.",
          "**عدم التحقق من مكان تشغيل النموذج.** قبل تغيير أي شيء شغّل `ollama ps` لمعرفة هل يعمل على GPU أو CPU أو موزعًا.",
          "**اتباع أرقام برامج التشغيل من أدلة قديمة.** راجع أحدث وثائق Ollama أو LM Studio لبطاقتك، وتحقق من برنامج التشغيل لديك بـ `nvidia-smi`.",
          "**استخدام وسم خاطئ في Ollama.** `llama3.2` يعني `llama3.2:latest`، وهو حاليًا النموذج نفسه `llama3.2:3b`؛ أما الأحجام الأخرى مثل `llama3.2:1b` فتحتاج إلى وسمها الخاص. تحقق من الاسم الدقيق بـ `ollama list`.",
          "**عدم إعادة تشغيل Ollama بعد تحديث برنامج التشغيل.** يكتشف Ollama وحدات GPU عند بدء التشغيل، لذا أعد تشغيله بعد التحديث.",
          "**كشف API دون قصد.** الربط على `0.0.0.0` يجعل API متاحة على الشبكة. استخدم `127.0.0.1` للاستخدام المحلي."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "Ollama. استكشاف الأخطاء (السجلات، اكتشاف NVIDIA وAMD، الحاويات). [github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx) -- تمت القراءة في 2026-12-11.",
          "Ollama. دعم GPU (قدرة الحوسبة، برامج التشغيل، ROCm، Vulkan، اختيار الجهاز). [github.com/ollama/ollama/blob/main/docs/gpu.mdx](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) -- تمت القراءة في 2026-12-11.",
          "Ollama. الأسئلة الشائعة (طول السياق، ps، keep-alive). [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- تمت القراءة في 2026-12-11.",
          "Ollama. مرجع Modelfile (num_ctx وnum_predict وstop). [github.com/ollama/ollama/blob/main/docs/modelfile.mdx](https://github.com/ollama/ollama/blob/main/docs/modelfile.mdx) -- تمت القراءة في 2026-12-11.",
          "LM Studio. أوامر lms runtime. [lmstudio.ai/docs/cli/runtime/runtime](https://lmstudio.ai/docs/cli/runtime/runtime) -- تمت القراءة في 2026-12-11.",
          "LM Studio. الإعدادات لكل نموذج (تفريغ GPU، حجم السياق، Flash Attention). [lmstudio.ai/docs/app/advanced/per-model](https://lmstudio.ai/docs/app/advanced/per-model) -- تمت القراءة في 2026-12-11."
        ]
      }
    }
  },
  "ko": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Getting Started",
    "title": "2026년 로컬 LLM 오류 해결: Ollama와 LM Studio의 12가지 문제",
    "heroImage": "/images/troubleshooting-local-llm-setup-overview-hero-ko.webp",
    "seoTitle": "로컬 LLM 오류 해결: OOM, GPU, 11434 포트",
    "twitterDescription": "로컬 LLM 오류 해결: 메모리 부족, GPU 미검출, 11434 포트, LM Studio 모델 로드 실패.",
    "intro": "로컬 LLM에서 가장 흔한 오류는 메모리 부족으로 인한 중단, GPU가 사용되지 않음, 느린 출력, API 포트 연결 거부, 답변 도중 모델 중단, 그리고 LM Studio의 로드 및 하드웨어 검사 실패입니다. 이 가이드는 Ollama와 LM Studio 문서를 바탕으로 이 가운데 12가지의 확인 절차와 명령어를 제공합니다. Ollama의 기본 포트는 11434이고 LM Studio는 1234입니다.",
    "metaDescription": "로컬 LLM 12가지 오류 해결: 메모리 부족, GPU 미검출, 11434 포트 거부, 답변 중단, LM Studio 검사·로드 실패. 명령어 포함.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**대부분의 로컬 LLM 오류는 메모리, 드라이버 또는 실행되지 않는 서비스에서 비롯됩니다. 모델이 어디에서 실행되는지(`ollama ps`) 확인하고, 서버 로그를 읽으며, 한 번에 한 가지만 바꾸십시오.**",
    "audience": "소비자용 하드웨어에서 처음으로 로컬 LLM을 실행하는 초보자",
    "readTime": "9분 읽기",
    "educationalLevel": "Beginner",
    "primaryTerm": "로컬 LLM 문제 해결",
    "toc": [
      {
        "label": "핵심 내용",
        "anchor": "#key-takeaways"
      },
      {
        "label": "오류 1: 메모리 부족",
        "anchor": "#error-1-out-of-memory"
      },
      {
        "label": "오류 2: GPU 미검출",
        "anchor": "#error-2-gpu-not-detected"
      },
      {
        "label": "오류 3: 매우 느린 추론",
        "anchor": "#error-3-very-slow-inference"
      },
      {
        "label": "오류 4: 연결 거부",
        "anchor": "#error-4-connection-refused"
      },
      {
        "label": "오류 5: 모델을 찾을 수 없음",
        "anchor": "#error-5-model-not-found"
      },
      {
        "label": "오류 6: 손상된 모델 파일",
        "anchor": "#error-6-corrupted-model-file"
      },
      {
        "label": "오류 7: CUDA / ROCm 오류",
        "anchor": "#error-7-cuda-errors"
      },
      {
        "label": "오류 8: 깨지거나 반복되는 출력",
        "anchor": "#error-8-garbled-output"
      },
      {
        "label": "오류 9: 포트 이미 사용 중",
        "anchor": "#error-9-port-already-in-use"
      },
      {
        "label": "오류 10: 답변 도중 모델 중단",
        "anchor": "#error-10-model-stops-mid-response"
      },
      {
        "label": "오류 11: 예상치 못한 원격 호스트",
        "anchor": "#error-11-unexpected-remote-host"
      },
      {
        "label": "오류 12: LM Studio 하드웨어 검사 및 로드 실패",
        "anchor": "#error-12-lm-studio-survey-and-load-failures"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "대부분의 로컬 LLM 오류(메모리 부족, GPU 미검출, 느린 출력, 연결 거부, 답변 도중 중단)는 메모리 한계, 드라이버 또는 중지된 서비스에서 비롯되며, 각각 터미널에서 확인할 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "로컬 AI 환경이 고장 났다면 대개 알려진 몇 가지 문제 중 하나입니다. 모델이 메모리에 들어가지 않거나, 그래픽 카드가 사용되지 않거나, 서버가 실행되지 않거나, 앱과 런타임이 맞지 않는 경우입니다. 모델이 어디에서 실행되는지 보고, 로그를 읽고, 한 번에 한 가지만 바꾸십시오."
          }
        ],
        "items": [
          "메모리 부족: 더 작은 모델이나 낮은 양자화를 선택하고, 다른 앱을 닫거나 컨텍스트 길이를 줄이십시오.",
          "NVIDIA에서 GPU 미검출: Ollama는 compute capability 5.0 이상과 드라이버 550 이상(compute capability 5.0~6.2는 570 이상)을 명시합니다. `nvidia-smi`로 드라이버를 확인하십시오.",
          "느린 출력: `ollama ps`를 실행하십시오. Processor 열이 `100% CPU`이거나 CPU/GPU 분할이면 모델이 GPU에 완전히 올라가 있지 않은 것입니다.",
          "연결 거부: 서버가 실행되지 않고 있습니다. `ollama serve`로 시작하거나 서비스를 다시 시작하십시오.",
          "답변 도중 중단: 먼저 컨텍스트 길이를 확인한 다음 `num_predict`와 중지 시퀀스를 확인하십시오.",
          "LM Studio의 \"Error surveying hardware\" 또는 로드 실패: LM Studio와 런타임을 업데이트한 뒤 컨텍스트 길이나 모델 크기를 줄이십시오."
        ]
      },
      "error1": {
        "id": "error-1-out-of-memory",
        "title": "오류 1: \"Out of Memory\" / 메모리 부족으로 인한 중단",
        "content": "**메모리 부족 오류는 모델, 컨텍스트, 런타임이 남은 메모리보다 더 많이 필요하다는 뜻이며, 하드웨어 고장을 의미하지 않습니다.** 양자화가 메모리 사용량을 줄이는 방식은 [LLM 양자화 설명](/ko/local-llms/llm-quantization-explained)을 참고하십시오.",
        "items": [
          "**아래 명령어로 사용 가능한 메모리를 확인하십시오.**",
          "**더 낮은 양자화를 선택하십시오.** 모델 페이지(Ollama는 ollama.com/library/<모델>/tags)에서 `q8_0` 대신 `q4_K_M`처럼 비트 수가 적은 태그를 고릅니다.",
          "**모델을 로드하기 전에 다른 애플리케이션을 닫으십시오.** 브라우저 등이 모델이 쓸 수 있는 메모리를 차지합니다.",
          "**더 작은 모델을 선택하십시오.** 예를 들어 8B 모델 대신 `llama3.2:3b`를 사용합니다.",
          "**컨텍스트 길이를 줄이십시오.** KV 캐시는 컨텍스트에 따라 커지므로, 컨텍스트가 작으면 메모리 사용량이 줄어듭니다(설정은 오류 10 참조)."
        ],
        "codeBlock": "# Linux\nfree -h\n\n# macOS: Activity Monitor > Memory tab, or in a terminal\nmemory_pressure\n\n# Windows (PowerShell): free physical memory in KB\nGet-CimInstance Win32_OperatingSystem | Select-Object FreePhysicalMemory",
        "codeLanguage": "bash"
      },
      "error2": {
        "id": "error-2-gpu-not-detected",
        "title": "오류 2: GPU가 사용되지 않음(CPU만 사용)",
        "content": [
          "**GPU가 사용되지 않으면 모델이 CPU에서 실행되어 훨씬 느립니다. 먼저 드라이버 설치를 확인하십시오.** GPU가 시스템과 Ollama에 보이는지 확인합니다."
        ],
        "codeBlock": "# NVIDIA: GPU name and driver version\nnvidia-smi\n\n# AMD on Linux: list the GPUs ROCm can see\nrocminfo\n\n# macOS: GPU model and Metal support\nsystem_profiler SPDisplaysDataType\n\n# Ollama: PROCESSOR column shows 100% GPU, 100% CPU or a split\nollama ps",
        "codeLanguage": "bash"
      },
      "error2Fixes": {
        "title": "Ollama에서 GPU를 활성화하려면",
        "items": [
          "**NVIDIA:** Ollama의 GPU 문서는 compute capability 5.0 이상과 드라이버 550 이상, compute capability 5.0~6.2 카드에는 드라이버 570 이상을 명시합니다. 드라이버를 업데이트하고 Ollama를 다시 시작해 GPU를 다시 검출하게 하십시오.",
          "**Linux의 AMD:** Ollama에는 ROCm v7 드라이버가 필요합니다. 지원되지 않는 카드는 `HSA_OVERRIDE_GFX_VERSION`으로 가장 가까운 지원 대상을 시도해 볼 수 있습니다(문서 예시는 gfx1034 카드용 `10.3.0`). 자신의 카드를 확인하지 않고 값을 복사하지 마십시오.",
          "**Vulkan(Windows 및 Linux):** 백엔드가 설치되어 있으면 Ollama는 기본적으로 Vulkan을 사용합니다. `OLLAMA_VULKAN=0`으로 끌 수 있습니다.",
          "**Apple Silicon:** Ollama는 Metal API를 사용합니다. 모델을 로드한 뒤 `ollama ps`로 확인하십시오.",
          "**여러 GPU:** `CUDA_VISIBLE_DEVICES`(NVIDIA) 또는 `ROCR_VISIBLE_DEVICES`(AMD)로 Ollama가 사용할 GPU를 선택합니다."
        ]
      },
      "error3": {
        "id": "error-3-very-slow-inference",
        "title": "오류 3: 매우 느린 추론",
        "content": "**출력이 매우 느린 것은 대개 모델이 CPU에서 실행되거나, VRAM에 들어가지 않아 일부만 GPU에서 실행되기 때문입니다.** 속도는 하드웨어, 모델, 컨텍스트에 따라 달라지므로, 다른 기기의 수치가 아니라 자신의 이전 실행과 비교하십시오.",
        "items": [
          "**모델이 어디에서 실행되는지 확인하십시오.** `ollama ps`는 `100% GPU`, `100% CPU` 또는 `48%/52% CPU/GPU` 같은 분할을 보여 줍니다.",
          "**분할되어 있다면 모델이 들어가지 않는 것입니다.** 더 작은 모델, 더 낮은 양자화, 더 짧은 컨텍스트로 GPU에 유지하십시오.",
          "**GPU를 사용하는 다른 프로그램을 닫고** 다시 실행하십시오.",
          "**LM Studio:** 모델 로드 대화 상자에서 GPU 오프로드 설정과 컨텍스트 길이를 확인하십시오.",
          "속도를 바꾸는 다른 설정은 [로컬 LLM 속도 높이기](/ko/local-llms/double-local-llm-speed)에 있습니다."
        ]
      },
      "error4": {
        "id": "error-4-connection-refused",
        "title": "오류 4: API 호출 시 \"Connection refused\"",
        "content": "**\"Connection refused\"는 해당 포트에서 대기 중인 것이 없다는 뜻입니다. `localhost:11434`의 Ollama API는 서버가 실행되는 동안에만 응답합니다.** API를 호출하기 전에 서버를 시작하십시오. LM Studio에서는 앱에서 로컬 서버(기본 포트 1234)를 시작합니다.",
        "codeBlock": "# Start Ollama manually\nollama serve\n\n# On Linux with systemd: restart the service\nsudo systemctl restart ollama\n\n# Verify it is running\ncurl http://localhost:11434\n# Expected: \"Ollama is running\"",
        "codeLanguage": "bash"
      },
      "error5": {
        "id": "error-5-model-not-found",
        "title": "오류 5: \"Model not found\"",
        "content": [
          "**\"Model not found\"는 명령어의 이름이 다운로드한 모델과 일치하지 않는다는 뜻입니다.** Ollama 모델 이름에는 태그가 포함되며, `ollama list`가 보여 주는 이름과 일치해야 합니다."
        ],
        "codeBlock": "# List all downloaded models\nollama list\n\n# Pull a model if it is missing\nollama pull llama3.2\n\n# Tags matter: \"llama3.2\" means llama3.2:latest (currently the 3B model); other sizes need their own tag, e.g. llama3.2:1b",
        "codeLanguage": "bash"
      },
      "error6": {
        "id": "error-6-corrupted-model-file",
        "title": "오류 6: 손상된 모델 파일",
        "content": "**다운로드가 중단된 뒤 로드되지 않는 모델 파일은 삭제하고 다시 다운로드할 수 있습니다.** LM Studio에서는 My Models 탭에서 모델을 삭제하고 다시 다운로드하십시오.",
        "codeBlock": "# Remove the model\nollama rm llama3.2\n\n# Download it again\nollama pull llama3.2",
        "codeLanguage": "bash"
      },
      "error6lmstudio": {
        "id": "error-6b-lm-studio-model-resolution",
        "title": "오류 6b: LM Studio의 \"Failed to resolve model\"",
        "content": "**\"Failed to resolve model ...\"은 LM Studio가 모델 참조를 사용할 수 있는 파일과 연결하지 못한다는 뜻입니다.** 다음 단계를 시도하십시오. 메뉴 이름은 버전에 따라 다를 수 있습니다.",
        "items": [
          "**My Models를 열어 실패한 항목을 제거하고,** 모델 브라우저에서 같은 모델을 검색해 다시 다운로드하십시오.",
          "**LM Studio와 런타임을 업데이트한 뒤** 다시 시도하십시오.",
          "**My Models에 표시되는 모델 디렉터리에서 모델 파일이 완전한지 확인하십시오.**"
        ]
      },
      "error6format": {
        "id": "error-6c-incompatible-format",
        "title": "오류 6c: \"No compatible options\" 또는 \"No LM Runtime found for model format\"",
        "content": "**이 오류들은 설치된 런타임이 이 모델 형식을 실행할 수 없다는 뜻이며, 다운로드 손상이 아닙니다.** `.safetensors`나 MLX 전용 파일을 llama.cpp 기반 런타임으로 로드하거나, GGUF 파일이 설치된 것보다 최신 런타임을 요구할 때 발생합니다.",
        "items": [
          "**파일 형식을 확인하십시오.** Ollama와 LM Studio의 llama.cpp 기반 런타임은 GGUF 파일을 실행합니다. MLX 빌드는 Apple Silicon에서 MLX 런타임으로 실행됩니다.",
          "**런타임 관리자를 여십시오**(Windows와 Linux는 Ctrl+Shift+R, Mac은 Cmd+Shift+R). 런타임을 업데이트하거나 선택할 수 있으며, 아래 명령줄도 사용할 수 있습니다.",
          "**`.safetensors` 저장소였다면 해당 모델의 GGUF 버전을 다운로드하십시오.**"
        ],
        "codeBlock": "# LM Studio command line: list, update and select runtimes\nlms runtime ls\nlms runtime update\nlms runtime select",
        "codeLanguage": "bash"
      },
      "error7": {
        "id": "error-7-cuda-errors",
        "title": "오류 7: CUDA / ROCm 초기화 오류",
        "content": "**CUDA와 ROCm 오류는 보통 드라이버 문제, 지원되지 않는 카드 또는 GPU에 접근하지 못하는 런타임을 나타냅니다. 드라이버를 업데이트하고 서버 로그를 읽으십시오.**",
        "items": [
          "**Ollama 로그의 NVIDIA 오류 코드**(3 초기화 안 됨, 46 장치 사용 불가, 100 장치 없음, 999 알 수 없음): Ollama 문제 해결 페이지는 `nvidia_uvm` 다시 로드, 드라이버 업데이트, 재부팅을 제안합니다(명령어는 아래).",
          "**\"No kernel image available\" 또는 목록에 전혀 나타나지 않는 카드:** GPU가 Ollama 문서의 최소 요건인 compute capability 5.0보다 낮을 수 있습니다.",
          "**AMD: \"failed to finish discovery before timeout\":** Ollama 문서는 드라이버가 ROCm 6.x 이하일 가능성이 높다고 하며, ROCm v7로 업그레이드하고 재부팅하라고 안내합니다. 사용자가 `video` 또는 `render` 그룹에 속해 있는지도 확인하십시오.",
          "**컨테이너:** Ollama를 의심하기 전에 `docker run --gpus all ubuntu nvidia-smi`로 테스트하십시오.",
          "**두 번째 GPU 때문에 런타임이 중단됨:** `CUDA_VISIBLE_DEVICES=0`으로 Ollama를 시작해 첫 번째 GPU만 사용하십시오."
        ],
        "codeBlock": "# Stop Ollama and any CUDA programs first (sudo systemctl stop ollama); rmmod fails while the module is in use. Linux only; reboot if it still fails.\n# NVIDIA on Linux: reload the unified-memory driver, then retry\nsudo nvidia-modprobe -u\nsudo rmmod nvidia_uvm\nsudo modprobe nvidia_uvm\n\n# More detail on CUDA errors, then read the kernel log\nCUDA_ERROR_LEVEL=50 ollama serve\nsudo dmesg | grep -i nvrm\nsudo dmesg | grep -i nvidia\n\n# Use only the first GPU (helps when a second GPU crashes the runtime)\nCUDA_VISIBLE_DEVICES=0 ollama serve\n\n# AMD on Linux: more detail\nAMD_LOG_LEVEL=3 OLLAMA_DEBUG=1 ollama serve\nsudo dmesg | grep -i amdgpu\nsudo dmesg | grep -i kfd\n\n# Logs: macOS\ncat ~/.ollama/logs/server.log\n# Logs: Linux with systemd\njournalctl -u ollama --no-pager --follow --pager-end",
        "codeLanguage": "bash"
      },
      "error8": {
        "id": "error-8-garbled-output",
        "title": "오류 8: 깨지거나 반복되거나 의미 없는 출력",
        "content": [
          "**출력이 깨지는 원인은 잘못된 프롬프트 템플릿, 베이스 모델을 채팅 모델로 사용한 경우, 손상된 다운로드, 너무 작거나 과도하게 양자화된 컨텍스트인 경우가 많습니다.** 이 순서대로 원인을 확인하십시오.",
          "베이스(텍스트 완성) 버전은 질문에 답하지 않고 글을 이어 씁니다. Ollama 라이브러리에서는 모델 페이지에 `-text` 같은 태그가 있는지 확인하십시오. 기본 태그 대부분은 채팅용으로 조정되어 있습니다. Hugging Face에서 받았다면 이름에 `Instruct`나 `chat`이 포함되어 있는지 확인하십시오.",
          "템플릿이 맞다면 모델을 다시 다운로드하고(오류 6), 비트 수가 더 많은 양자화를 시도하고, 양자화된 KV 캐시 없이 테스트하십시오. AMD GPU가 여러 개일 때는 Ollama 문제 해결 페이지가 의미 없는 출력을 다루는 별도 가이드를 링크합니다. GUI에서 모델 변형을 바꾸는 방법은 [LM Studio 설치 방법](/ko/local-llms/how-to-install-lm-studio)을 참고하십시오."
        ]
      },
      "error9": {
        "id": "error-9-port-already-in-use",
        "title": "오류 9: \"Address already in use\" -- 포트 충돌",
        "content": "**\"Address already in use\"는 다른 프로세스가 포트 11434(Ollama) 또는 1234(LM Studio)를 사용 중이라는 뜻입니다.** 프로세스를 찾아 종료하거나 다른 포트로 실행하십시오. 네트워크의 다른 기기가 API에 접근해야 하는 경우가 아니라면 `0.0.0.0`이 아니라 `127.0.0.1`에 바인딩하십시오.",
        "codeBlock": "# macOS/Linux: find what is using port 11434\nlsof -i :11434\n\n# Windows (cmd): find the process ID\nnetstat -ano | findstr :11434\n\n# macOS/Linux: stop it by process ID (use kill -9 only as a last resort)\nkill <PID>\n\n# Windows (cmd): stop it by process ID\ntaskkill /PID <PID> /F\n\n# Or run Ollama on another local port\nOLLAMA_HOST=127.0.0.1:11435 ollama serve",
        "codeLanguage": "bash"
      },
      "error10": {
        "id": "error-10-model-stops-mid-response",
        "title": "오류 10: 답변 도중 모델이 멈춤",
        "content": "**답변 도중 멈추는 모델은 대개 컨텍스트 한계, 낮은 `num_predict`, 중지 시퀀스 또는 클라이언트 시간 초과에 도달한 것입니다.** Ollama의 기본 컨텍스트는 VRAM에 따라 달라집니다. 24 GiB 미만은 4k, 24 GiB부터 32k, 48 GiB부터 256k입니다([Ollama 문서](https://docs.ollama.com/context-length), 2026-12-11 확인). `OLLAMA_CONTEXT_LENGTH` 또는 `num_ctx`로 덮어쓸 수 있으며, 중요하다면 둘 중 하나를 명시적으로 설정하십시오.",
        "items": [
          "**컨텍스트 길이를 늘리십시오.** `OLLAMA_CONTEXT_LENGTH`, `/set parameter num_ctx` 또는 Modelfile의 `PARAMETER num_ctx`를 사용합니다. 컨텍스트가 커지면 메모리가 더 필요합니다.",
          "**`num_predict`를 확인하십시오.** 문서화된 기본값은 -1(무제한)이며, 값이 낮으면 출력이 잘립니다.",
          "**중지 시퀀스를 확인하십시오.** Modelfile과 템플릿에 생성을 일찍 끝내는 패턴이 없는지 봅니다.",
          "**클라이언트를 확인하십시오.** 일부 도구는 시간 초과 후 스트림을 닫습니다. 서버 로그(오류 7)를 읽어 서버와 클라이언트 중 어느 쪽이 멈췄는지 확인하십시오."
        ],
        "codeBlock": "# Raise the context window for the Ollama server (uses more memory)\nOLLAMA_CONTEXT_LENGTH=8192 ollama serve\n\n# Or for one interactive session\nollama run llama3.2\n>>> /set parameter num_ctx 8192",
        "codeLanguage": "bash"
      },
      "error11": {
        "id": "error-11-unexpected-remote-host",
        "title": "오류 11: \"Failed to load LLM client\" -- 예상치 못한 원격 호스트",
        "content": "**\"failed to load LLM client: [호스트명]:443\" 오류는 애플리케이션이 로컬 Ollama나 LM Studio가 아니라 외부 서버에 HTTPS로 접속하려 한다는 뜻입니다.** Ollama와 LM Studio는 모델을 사용자의 기기에서 실행하며, 다운로드와 선택적 온라인 기능을 위해 각 제공사의 서버와 통신합니다. 이 메시지에 낯선 도메인이 보인다면, 원격 엔드포인트가 내장된 서드파티 앱이나 포크이며 그 엔드포인트에 현재 접속할 수 없는 경우일 수 있습니다.",
        "items": [
          "**어떤 앱이 오류를 내는지 확인하십시오.** 이 메시지는 Ollama나 LM Studio에서 직접 나온 것이 아닙니다. 앱의 설정과 문서에서 호출하는 엔드포인트를 확인하십시오.",
          "**네트워크를 확인하십시오.** 앱이 클라우드 서비스를 호출하도록 되어 있다면, 방화벽, VPN 또는 백신이 해당 호스트의 443 포트 HTTPS 외부 연결을 막고 있지 않은지 확인하십시오.",
          "**로컬 추론에서는 클라이언트가 로컬 서버를 가리키게 하십시오.** Ollama는 `localhost:11434`, LM Studio는 `localhost:1234`입니다.",
          "**원격 엔드포인트가 무엇이고 앱이 왜 필요로 하는지 알기 전에는 낯선 클라이언트에 API 키나 자격 증명을 입력하지 마십시오.**"
        ]
      },
      "error12": {
        "id": "error-12-lm-studio-survey-and-load-failures",
        "title": "오류 12: LM Studio \"Error surveying hardware\", \"0 GPUs detected\" 및 로드 실패",
        "content": "**이 LM Studio 메시지들은 앱이 GPU를 읽지 못했거나 모델과 컨텍스트가 메모리에 들어가지 않는다는 뜻입니다.** 아래 단계는 일반적인 문제 해결이며, 런타임 명령어는 LM Studio 문서에 있고 메시지 문구는 버전에 따라 바뀔 수 있습니다.",
        "items": [
          "**\"Error surveying hardware\" 또는 \"0 GPUs detected\":** LM Studio를 업데이트한 다음 런타임 관리자(Ctrl+Shift+R, Mac은 Cmd+Shift+R)를 열어 다른 런타임으로 업데이트하거나 전환해 원인을 좁히십시오. `nvidia-smi` 또는 `rocminfo`로 드라이버를 확인하십시오(오류 2).",
          "**\"The selected model could not be loaded because your machine does not have enough available memory\":** 다른 앱을 닫고, 더 작은 모델이나 양자화를 선택하거나, 로드 대화 상자에서 컨텍스트 길이를 줄이십시오. 이 메시지는 앱 설정의 모델 로드 가드레일도 언급하지만, 이를 완화해도 메모리가 생기지는 않으므로 실제로 들어가지 않는 모델은 여전히 실패하거나 시스템을 느리게 할 수 있습니다.",
          "**\"Failed to initialize the context\"와 \"failed to allocate\" 메시지(KV 캐시 또는 컴퓨트 버퍼):** 컨텍스트가 남은 메모리에 비해 너무 큽니다. 로드 대화 상자에서 컨텍스트 길이나 GPU 오프로드를 줄이십시오. LM Studio에는 모델별 GPU 오프로드, 컨텍스트 크기, Flash Attention 설정이 있습니다.",
          "**GPU가 두 개인 기기에서 시작 시 중단됨:** 실행 전에 `CUDA_VISIBLE_DEVICES=0`으로 추가 GPU를 숨기거나 드라이버를 업데이트하십시오."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "로컬 LLM에서 OOM 오류가 발생하는 원인은 무엇입니까?",
            "a": "OOM(메모리 부족)은 모델, 컨텍스트, 런타임이 남은 메모리보다 많이 필요할 때 발생합니다. 더 작은 모델이나 낮은 양자화를 선택하고, 다른 앱을 닫고, 컨텍스트 길이를 줄이십시오. 먼저 Linux에서는 `free -h`, macOS에서는 활성 상태 보기로 남은 메모리를 확인하십시오."
          },
          {
            "q": "Ollama가 GPU를 검출하지 못하는 이유는 무엇입니까?",
            "a": "Ollama의 GPU 문서는 NVIDIA에 대해 compute capability 5.0 이상과 드라이버 550 이상(compute capability 5.0~6.2는 570 이상), Linux의 AMD에는 ROCm v7 드라이버를 명시합니다. `nvidia-smi` 또는 `rocminfo`로 확인하고, 드라이버를 업데이트하고, Ollama를 다시 시작한 뒤 로그를 읽으십시오. Apple Silicon은 Metal을 사용합니다."
          },
          {
            "q": "Ollama를 실행할 때 11434 포트가 거부되는 이유는 무엇입니까?",
            "a": "Ollama 서버가 실행되지 않으면 11434 포트가 거부됩니다. `ollama serve`로 시작한 뒤 `curl http://localhost:11434`로 확인하십시오. 정상 응답은 \"Ollama is running\"입니다. systemd를 쓰는 Linux에서는 `sudo systemctl restart ollama`로 서비스를 다시 시작하십시오."
          },
          {
            "q": "로컬 LLM이 GPU가 아니라 CPU에서 실행되는 이유는 무엇입니까?",
            "a": "GPU가 검출되지 않았거나, 모델이 VRAM에 들어가지 않아 GPU와 CPU로 분할되었을 수 있습니다. `ollama ps`를 실행해 Processor 열을 확인하십시오. 드라이버를 업데이트하고, 더 작은 모델·낮은 양자화·짧은 컨텍스트를 사용하며, 드라이버 업데이트 후에는 Ollama를 다시 시작하십시오."
          },
          {
            "q": "Ollama 로그는 어디에 있습니까?",
            "a": "macOS: `~/.ollama/logs/server.log`. systemd를 쓰는 Linux: `journalctl -u ollama --no-pager --follow --pager-end`. 컨테이너: `docker logs <컨테이너 이름>`. Windows: 탐색기에서 `%LOCALAPPDATA%\\Ollama`를 여십시오. `OLLAMA_DEBUG=1`을 설정하면 GPU 검출 중 더 자세한 정보를 볼 수 있습니다."
          },
          {
            "q": "손상된 Ollama 모델 다운로드는 어떻게 고칩니까?",
            "a": "모델을 삭제하고 다시 다운로드하십시오. `ollama rm <모델 이름>` 다음 `ollama pull <모델 이름>`을 실행합니다. pull이 중단되어 모델이 로드되지 않을 때 도움이 됩니다."
          },
          {
            "q": "Ollama가 GPU를 사용하는지 어떻게 확인합니까?",
            "a": "모델이 로드된 상태에서 `ollama ps`를 실행하십시오. Processor 열에 `100% GPU`, `100% CPU` 또는 분할이 표시됩니다. NVIDIA에서는 `nvidia-smi -l 1`도 볼 수 있으며, 생성 중 GPU 사용률이 0%에 머문다면 모델이 GPU에서 실행되지 않는 것입니다."
          },
          {
            "q": "LLM 생성이 일찍 멈추는 이유는 무엇입니까?",
            "a": "흔한 원인은 컨텍스트 한계, 낮은 `num_predict`(기본값 -1, 무제한), Modelfile이나 템플릿의 중지 시퀀스, 클라이언트 시간 초과입니다. `OLLAMA_CONTEXT_LENGTH` 또는 `num_ctx`로 컨텍스트를 늘리고, 서버 로그를 읽어 어느 쪽이 멈췄는지 확인하십시오."
          },
          {
            "q": "LM Studio에 \"0 GPUs detected\" 또는 \"Error surveying hardware\"가 표시됩니다. 어떻게 해야 합니까?",
            "a": "LM Studio를 업데이트하고, 런타임 관리자(Ctrl+Shift+R, Mac은 Cmd+Shift+R)에서 런타임을 업데이트하거나 전환한 뒤, `nvidia-smi` 또는 `rocminfo`로 GPU 드라이버가 작동하는지 확인하십시오. GPU가 두 개라면 실행 전에 `CUDA_VISIBLE_DEVICES=0`을 시도하십시오."
          },
          {
            "q": "LM Studio가 메모리 때문에 모델을 로드할 수 없다고 합니다. 어떻게 해야 합니까?",
            "a": "다른 앱을 닫고, 더 작은 모델이나 양자화를 선택하고, 로드 대화 상자에서 컨텍스트 길이나 GPU 오프로드를 줄이십시오. KV 캐시나 컴퓨트 버퍼에 대한 \"failed to allocate\" 메시지는 컨텍스트가 남은 메모리에 비해 너무 크다는 뜻입니다."
          }
        ]
      },
      "relatedReading": {
        "title": "관련 글",
        "items": [
          "[LLM 양자화 설명](/ko/local-llms/llm-quantization-explained) -- Q4_K_M이 흔한 선택인 이유와 양자화가 메모리에 미치는 영향",
          "[로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) -- 7B~70B 모델 실행에 필요한 하드웨어",
          "[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama) -- 설치 및 설정 가이드",
          "[Ollama vs LM Studio](/ko/local-llms/ollama-vs-lm-studio) -- 널리 쓰이는 두 로컬 LLM 도구 비교",
          "[로컬 LLM 속도 높이기](/ko/local-llms/double-local-llm-speed) -- 초당 토큰 수를 바꾸는 설정",
          "[노트북에서 로컬 LLM 실행하기](/ko/local-llms/local-llm-on-laptop) -- 노트북의 발열과 배터리",
          "[초보자용 로컬 LLM 모델](/ko/local-llms/best-beginner-local-llm-models) -- 8 GB RAM용 모델 추천"
        ]
      },
      "moreTroubleshooting": {
        "title": "추가 도움을 받을 수 있는 곳",
        "content": "발열로 인한 성능 저하와 배터리 소모 같은 노트북 문제는 [노트북에서 로컬 LLM 실행하기](/ko/local-llms/local-llm-on-laptop)를 참고하십시오. 보안 및 개인정보 설정은 [로컬 LLM 보안·개인정보 체크리스트](/ko/local-llms/local-llm-security-privacy-checklist)를 참고하십시오. 모델별로 알려진 버그는 [Ollama 이슈 트래커](https://github.com/ollama/ollama/issues)와 [LM Studio 버그 트래커](https://github.com/lmstudio-ai/lmstudio-bug-tracker/issues)에서 확인할 수 있습니다."
      },
      "commonMistakes": {
        "title": "문제 해결 시 흔한 실수",
        "items": [
          "**메모리 부족 오류를 하드웨어 고장으로 오해하기.** 이 오류는 모델이 들어가지 않는다는 뜻입니다. 더 작은 모델, 더 낮은 양자화, 더 짧은 컨텍스트를 사용하십시오.",
          "**모델이 어디에서 실행되는지 확인하지 않기.** 다른 것을 바꾸기 전에 `ollama ps`로 GPU, CPU, 분할 여부를 확인하십시오.",
          "**오래된 가이드의 드라이버 번호를 그대로 따르기.** 자신의 GPU에 대한 최신 Ollama 또는 LM Studio 문서를 확인하고, 자신의 드라이버는 `nvidia-smi`로 확인하십시오.",
          "**Ollama에서 잘못된 태그 사용하기.** `llama3.2`는 `llama3.2:latest`를 뜻하며 현재 `llama3.2:3b`와 같은 모델입니다. `llama3.2:1b` 같은 다른 크기는 해당 태그를 지정해야 합니다. `ollama list`로 정확한 이름을 확인하십시오.",
          "**드라이버 업데이트 후 Ollama를 다시 시작하지 않기.** Ollama는 시작할 때 GPU를 검출하므로 업데이트 후 다시 시작하십시오.",
          "**실수로 API를 노출하기.** `0.0.0.0`에 바인딩하면 네트워크에서 API에 접근할 수 있습니다. 로컬 사용에는 `127.0.0.1`을 사용하십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "Ollama. 문제 해결(로그, NVIDIA 및 AMD 검출, 컨테이너). [github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.mdx) -- 2026-12-11 확인.",
          "Ollama. GPU 지원(compute capability, 드라이버, ROCm, Vulkan, 장치 선택). [github.com/ollama/ollama/blob/main/docs/gpu.mdx](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) -- 2026-12-11 확인.",
          "Ollama. FAQ(컨텍스트 길이, ps, keep-alive). [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- 2026-12-11 확인.",
          "Ollama. Modelfile 참조(num_ctx, num_predict, stop). [github.com/ollama/ollama/blob/main/docs/modelfile.mdx](https://github.com/ollama/ollama/blob/main/docs/modelfile.mdx) -- 2026-12-11 확인.",
          "LM Studio. lms runtime 명령어. [lmstudio.ai/docs/cli/runtime/runtime](https://lmstudio.ai/docs/cli/runtime/runtime) -- 2026-12-11 확인.",
          "LM Studio. 모델별 설정(GPU 오프로드, 컨텍스트 크기, Flash Attention). [lmstudio.ai/docs/app/advanced/per-model](https://lmstudio.ai/docs/app/advanced/per-model) -- 2026-12-11 확인."
        ]
      }
    }
  }
};
