# Phasyn Studio (read for /power-local-llm/phasyn-studio-review)

## 1. Not said up front
- Linux only with an NVIDIA driver for CUDA 13.0 (R580+); without a GPU only the interface is available; Mac and Windows not supported | https://github.com/phasyn/phasyn-studio and https://phasyn.dev/en/ | read 2026-12-25
- Disk: about 200 GB video weights, 31 GB image generation, 8 GB vision; Qwen-Image generation needs x86_64 | https://github.com/phasyn/phasyn-studio | read 2026-12-25
- Tested hardware named: RTX 3060, RTX 5080, DGX Spark (GB10) | same README | read 2026-12-25
- Install: git clone, `./install.sh --dry-run`, `./install.sh`; interface at 127.0.0.1:8080 | same README | read 2026-12-25
## 2. Known problems
- About page lists video reverse prompting as implemented but not verified, One-Click Character Swap in testing, background removal "Coming" | https://phasyn.dev/en/about/ | read 2026-12-25
- Release 1.2.0 commit message: "GPU inference not run" in the tests line (CPU suite, frontend tests, types, lint, contracts, build, secret scan passed) | https://github.com/phasyn/phasyn-studio/commits/main (commit "feat(studio): release Phasyn Studio 1.2.0") | read 2026-12-25
## 3. Reasons for care
- README: MiniMax-H3 and its videos may not be used or shown in the EU, UK, South Korea or the US; Qwen-Image 2.1 is non-commercial only; H3 videos may not train other AI models | https://github.com/phasyn/phasyn-studio | read 2026-12-25
- The site has no privacy policy, terms or legal page links; the About page does not say what data leaves the machine; it mentions rented remote H200 GPU and splitting jobs across machines | https://phasyn.dev/en/ , https://phasyn.dev/en/about/ | read 2026-12-25
- Maker: DennySORA, "personal, non-commercial project"; no company, address or country given | https://phasyn.dev/en/about/ | read 2026-12-25
- Speed claim (maker, own benchmark): 1.83x median attention speedup on an RTX 5080, attention only, not a full shot | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- LTX Desktop (Windows/Mac/Linux desktop app), ComfyUI (node UI, wider platform support), Pinokio (one-click launcher for open-source AI apps).
## 5. What our page adds
- Requirements and license limits in one place, plain-language, neutral alternatives table; no testing claims.
