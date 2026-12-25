# Kindi (read for /power-local-llm/kindi-review)

## 1. Not said up front
- The project page headline says "Free for personal and non-commercial use" and "If a company uses Kindi for commercial purposes, it needs a license", with "From $50 a year per system. Checkout is not open yet." | https://amirhusain.com/software/kindi/ | read 2026-12-25
- The repository license note ties the paid license to closed products and hosted services: "To use Kindi in a closed product or a hosted service without these obligations, you need a paid commercial license" (AGPL-3.0 otherwise). | https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md | read 2026-12-25
- Mac: CPU engine only, for Bonsai 2B, 4B and 9B, set up from a clone; "There is no engine for Apple GPUs. The installer and the Docker images are Linux only." | https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md | read 2026-12-25
- Windows on ARM cannot run Kindi; the native Windows package needs an NVIDIA card; the one-line installer sets up WSL2 and Docker. | https://github.com/ahtx/kindi/blob/main/docs/WINDOWS.md | read 2026-12-25

## 2. Known problems
- README Limits: "One request at a time. Concurrent requests queue (the card holds one engine)"; "At most two GPUs per model"; "Small models make mistakes. Check what it writes." The README release text also mentions "several requests at once" (0.7.0). | https://github.com/ahtx/kindi (README, Limits) | read 2026-12-25
- Release v1.2.2 fixed eight defects of 1.2.1 (start failure on RTX 30/40 with the CUDA 10.2 image, HTTP 500 on repeated long prompts on Python 3.6, others); user reports #113 and #123 are credited. | https://github.com/ahtx/kindi/releases/tag/v1.2.2 | read 2026-12-25
- Windows one-line command may be blocked by Defender or company security software; the guide offers a download-and-check route. | https://github.com/ahtx/kindi/blob/main/docs/WINDOWS.md | read 2026-12-25

## 3. Reasons for care
- Both install commands download and run a script from the maker's website (`curl ... | bash`, `irm ... | iex`); the project publishes sha256 values and a dry-run option. | https://amirhusain.com/software/kindi/ and docs/INSTALL.md | read 2026-12-25
- Server listens on 127.0.0.1:8093 by default; to serve a network set `host = 0.0.0.0` and an `api_key`. | README, Run the server | read 2026-12-25
- Model files are downloaded from Hugging Face and have their own licenses (for example the Qwen Community License for an MTP head; MIT for DeepSeek-V4.1-Flash; Apache-2.0 for Bonsai). | README, third-party notices | read 2026-12-25
- Website card checker sends typed input, matched card, screen-width class, language, time zone and anonymous ids with each check (website, not the software). | https://amirhusain.com/software/kindi/ | read 2026-12-25
- No telemetry setting was found in the README ("we found nothing", not "there is none"). Network traffic was not inspected.
- Privacy notice covers the website only (static site, contact form, reCAPTCHA, Amazon Associates links, YouTube API); it names no country in its text. | https://amirhusain.com/privacy/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- llama.cpp: the engine the Kindi README benchmarks against; MIT; Mac, Windows, Linux (own tile). Page says only that Kindi's README compares itself with it; no claim about when it is better is made beyond that.
- Ollama: runtime and manager with a desktop app (own tile), MIT.
- KoboldCpp: llama.cpp wrapper with a web UI, AGPL-3.0 (own tile).
- Strata: MIT engine with app installers per system (own tile).

## 5. What our page adds
- Both license statements side by side with their sources, the Mac limit, the platform table and a list of what was not verified. No hands-on test.
