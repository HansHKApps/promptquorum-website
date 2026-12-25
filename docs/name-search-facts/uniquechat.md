# UniqueChat (read for /power-local-llm/uniquechat-review)

## 1. Not said up front
- "The AI can work without internet" holds only after the package and model files are downloaded once; first install and first model download need internet, and Hub search is disabled offline | https://github.com/uniqueopensource/uniquechat#readme | read 2026-12-25
- No model is selected by default; loads Transformers causal chat models with safetensors weights; GGUF files, custom model code and image generation models are outside this version, so Ollama/LM Studio models are not reused | README | read 2026-12-25
- It is a Python package (3.10 to 3.13, virtual environment, script), no installer; the docs name no operating system | https://uniqueoss.com/docs/uniquechat and https://pypi.org/project/uniquechat/ | read 2026-12-25

## 2. Known problems
- Very young: PyPI 0.1.0 on 2026-11-26 and 0.1.1 on 2026-11-27; the repo page showed 1 star | PyPI, GitHub | read 2026-12-25
- README still says "After publication on PyPI" in its install paragraph although the package is on PyPI | README | read 2026-12-25

## 3. Reasons for care
- Model licences and memory needs vary; chats and attachments are saved in the browser on the device | README | read 2026-12-25
- The hosted browser demo on Hugging Face Spaces is a separate page that runs in each visitor's browser | README | read 2026-12-25
- Policies page covers the website only (no cookies, no analytics, Firebase Hosting) and names no country; no impressum: HQ country not set | https://uniqueoss.com/policies.html | read 2026-12-25

## 4. Alternatives (and when each is better)
- Jan or LM Studio for a ready desktop app; Ollama or Open WebUI for a model server with a browser front end | existing PromptQuorum reviews

## 5. What our page adds
- Python requirement, one-time online download and model format limits in one place, with attributed sources.
