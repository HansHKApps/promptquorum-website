# ebook2audiobook (read for /power-local-llm/ebook2audiobook-review)

## 1. Not said up front
- Command-line default engine is XTTSv2; Coqui Public Model License allows non-commercial use of model and outputs only | https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt | read 2026-12-25
- Web app starts with Fairseq; MMS TTS models are CC BY-NC 4.0 | https://huggingface.co/facebook/mms-tts | read 2026-12-25
- Anonymised crash reports are on by default (bug_report_enabled), sent to radsl.net; DO_NOT_TRACK=1 disables | https://github.com/DrewThomasson/ebook2audiobook/blob/main/lib/conf.py | read 2026-12-25
## 2. Known problems
- README: modern engines are very slow on CPU only; EPUB and MOBI give the best chapter detection | https://github.com/DrewThomasson/ebook2audiobook | read 2026-12-25
## 3. Reasons for care
- First start installs programs and models of several GB; --share creates a public web link | https://github.com/DrewThomasson/ebook2audiobook | read 2026-12-25
- README restricts use to non-DRM, legally acquired eBooks | https://github.com/DrewThomasson/ebook2audiobook | read 2026-12-25
## 4. Alternatives (and when each is better)
- TTS WebUI: web interface for many speech models; Coqui TTS: toolkit to script yourself; Voicebox: desktop voice studio with cloning (our directory records)
## 5. What our page adds
- Voice-model licence limits and the crash-report default with its off switch stated first, in nine languages.
