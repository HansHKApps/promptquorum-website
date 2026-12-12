// Power Local LLM — Local TTS and Voice Cloning 2026: Piper vs Coqui vs XTTS v2 vs F5-TTS vs Bark vs StyleTTS 2
// Slug: local-tts-voice-cloning-piper-coqui-xtts
// Category: Voice, Speech & Multimodal

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-12',
    lastFactChecked: '2026-12-12',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: 'Local TTS & Voice Cloning Licenses 2026: Which Engines Allow Commercial Use (Piper, XTTS v2, F5-TTS, Coqui)',
    seoTitle: 'Official Coqui XTTS v2 License (CPML): Commercial Use 2026',
    intro:
      'Can you use a local text-to-speech engine in a commercial product? It depends on the license of the code and, separately, of the model weights and voices. Piper is GPL-3.0-or-later (not MIT) and each Piper voice has its own license. Bark is MIT, Kokoro and Tortoise are Apache 2.0, and the Coqui TTS toolkit is MPL 2.0. StyleTTS 2 code is MIT, but its pre-trained models carry a disclosure condition. XTTS v2 (Coqui Public Model License, CPML) and the released F5-TTS weights (CC-BY-NC) are non-commercial. This guide lists the license per engine, explains the COQUI_TOS_AGREED variable for Docker and CI, and compares hardware needs and voice cloning. It is factual reference, not legal advice; read each license before commercial use.',
    metaDescription:
      'Official CPML license text for XTTS v2 (non-commercial), linked from Hugging Face. Piper=GPL-3.0-or-later, F5-TTS=CC-BY-NC. Full license table, VRAM comparison.',
    heroImage: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-en.webp',
    twitterDescription:
      'Local TTS licenses: XTTS v2 (CPML) and F5-TTS weights (CC-BY-NC) are non-commercial. Piper engine is GPL-3.0-or-later, voices are licensed one by one. Bark MIT, Kokoro and Tortoise Apache 2.0.',
    audience:
      'Developers, makers, content creators, and privacy-focused users who want offline text-to-speech and voice cloning without cloud API costs or data exposure.',
    readTime: '14 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local text-to-speech',
    targetKeywords: [
      'coqui xtts v2 license commercial use',
      'coqui public model license commercial use',
      'coqui xtts v2 license cpml',
      'xtts v2 license open source voice cloning',
      'f5-tts open source voice cloning license',
      'piper tts license commercial use',
      'coqui public model license',
      'coqui xtts v2 supported languages',
      'xtts v2 vram requirements',
      'coqui stt discontinued',
      'COQUI_TOS_AGREED',
      'local TTS 2026',
      'best local TTS',
      'local voice cloning',
      'piper vs coqui',
      'XTTS v2 voice cloning',
      'F5-TTS voice cloning',
      'offline voice cloning',
      'bark TTS',
      'StyleTTS 2',
      'piper TTS setup',
      'coqui TTS offline',
    ],
    current_models_mentioned: [
      'Piper TTS',
      'Coqui TTS',
      'XTTS v2',
      'F5-TTS',
      'Bark',
      'StyleTTS 2',
      'Kokoro TTS',
      'Tortoise TTS',
    ],
    current_hardware_mentioned: [
      'CPU (x86/ARM)',
      'Raspberry Pi',
      '2–4 GB GPU',
      '3–5 GB GPU',
      '4–6 GB GPU',
      '4–8 GB GPU',
      'RTX 4070',
    ],
    leadAnswerBlock:
      '**For commercial use, check two licenses: the engine or code, and the model or voice you load.** Bark (MIT), Kokoro and Tortoise (Apache 2.0) allow commercial use. Piper is GPL-3.0-or-later (not MIT): commercial use is possible with GPL duties, and every voice has its own license. StyleTTS 2 code is MIT, with a disclosure condition on the pre-trained models. **XTTS v2 is non-commercial under the Coqui Public Model License (CPML)** and **the released F5-TTS weights are non-commercial (CC-BY-NC)**, although the F5-TTS code is MIT. Coqui Inc shut down in January 2024, so no XTTS v2 commercial license is on sale that we could find. For speed on a CPU choose Piper or Kokoro; for voice cloning XTTS v2 or F5-TTS (non-commercial) or Tortoise (Apache 2.0). Factual reference, not legal advice.',
    quickAnswerTop: {
      en: {
        question: 'Which local TTS engines can I use commercially?',
        answer:
          'Bark (MIT), Kokoro and Tortoise (Apache 2.0) allow commercial use. Piper (GPL-3.0-or-later) can be used commercially with GPL duties, and each voice license must be checked. The Coqui TTS toolkit code is MPL 2.0, but its models have their own licenses. XTTS v2 (CPML) and the F5-TTS weights (CC-BY-NC) are non-commercial. Factual reference, not legal advice.',
        bullets: [
          'Commercial use → Bark (MIT), Kokoro and Tortoise (Apache 2.0).',
          'With conditions → Piper (GPL-3.0-or-later engine, per-voice licenses), StyleTTS 2 (MIT code, model disclosure rule), Coqui toolkit (MPL 2.0 code).',
          'Non-commercial → XTTS v2 (CPML) and the released F5-TTS weights (CC-BY-NC).',
          'Voice cloning with XTTS v2 → a short reference clip, 17 languages. Accept the CPML in Docker/CI with COQUI_TOS_AGREED=1.',
          'Commercial voice cloning → Tortoise (Apache 2.0), or StyleTTS 2 zero-shot with its disclosure or consent condition.',
          'CPU / Raspberry Pi → Piper or Kokoro.',
          'Laughter, sighs and sound effects → Bark (MIT).',
          'All of these can run offline after the models are downloaded.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'Why Local TTS Matters', anchor: '#why-local-tts' },
      { label: 'Head-to-Head Comparison Table', anchor: '#comparison-table' },
      { label: 'First-Audio Latency: What to Expect', anchor: '#latency-table' },
      { label: 'Piper TTS — Lightweight Local Speech', anchor: '#piper' },
      { label: 'Coqui TTS — Open-Source Toolkit', anchor: '#coqui' },
      { label: 'XTTS v2 — Multilingual Voice Cloning', anchor: '#xtts' },
      { label: 'Bark — Generative Audio Beyond Speech', anchor: '#bark' },
      { label: 'StyleTTS 2 — English Speech Synthesis', anchor: '#styletts' },
      { label: 'F5-TTS — Zero-Shot Voice Cloning', anchor: '#f5tts' },
      { label: 'Licenses & Commercial Use (CPML, MIT, CC-BY-NC)', anchor: '#licenses' },
      { label: 'What Is the Coqui Public Model License (CPML)?', anchor: '#cpml-explained' },
      { label: 'Accept the CPML Non-Interactively (COQUI_TOS_AGREED)', anchor: '#cpml-noninteractive' },
      { label: 'How Local TTS Compares to ElevenLabs', anchor: '#local-vs-cloud' },
      { label: 'How to Choose', anchor: '#how-to-choose' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Piper is the pick for CPU and embedded use.** It runs without a GPU and offers voices in more than 50 languages. The engine is GPL-3.0-or-later (changed from MIT), and each voice has its own license.',
          '**XTTS v2 clones a voice from a short clip in 17 languages, but it is non-commercial (CPML).** Plan for about 4–6 GB of GPU memory. Accept the CPML in Docker/CI with `COQUI_TOS_AGREED=1`.',
          '**F5-TTS is a flow-matching alternative for zero-shot cloning.** The code is MIT; the released weights are CC-BY-NC, so they are non-commercial.',
          '**Coqui TTS is a toolkit with many model types (MPL 2.0).** The company shut down in January 2024; the Idiap fork continues it. Each model keeps its own license. It supports multiple backends (Tacotron2, VITS, XTTS), voice cloning, and 20+ languages under an MPL 2.0 license.',
          '**Bark generates non-speech audio** such as laughter, sighs and simple sound effects. Output varies from run to run. License: MIT.',
          '**StyleTTS 2 aims at natural English speech.** Its authors report human-level quality in their listening tests. The code is MIT; the pre-trained models ask you to disclose synthetic speech unless the speaker consented.',
          '**Commercial use:** Bark, Kokoro and Tortoise are permissive. Piper, StyleTTS 2 and the Coqui toolkit come with conditions. XTTS v2 and the F5-TTS weights are non-commercial. Factual reference, not legal advice.',
          '**Cloud services such as ElevenLabs can still sound better.** Local TTS makes sense when privacy, running costs or offline use matter more.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Light and CPU-friendly:** Piper; Kokoro is a second option.',
          '**Voice cloning in many languages:** XTTS v2, 17 languages (non-commercial).',
          '**Zero-shot cloning:** F5-TTS (released weights non-commercial).',
          '**Toolkit:** Coqui TTS, maintained as the `coqui-tts` fork.',
          '**Non-speech sounds:** Bark.',
          '**English narration:** StyleTTS 2.',
          '**Commercial use:** Bark (MIT), Kokoro and Tortoise (Apache 2.0); Piper (GPL) and StyleTTS 2 with conditions. **Non-commercial:** XTTS v2, F5-TTS weights.',
          '**XTTS v2 voices and languages:** you supply a reference clip; built-in speakers exist too. Languages: en, es, fr, de, it, pt, pl, tr, ru, nl, cs, ar, zh-cn, ja, hu, ko, hi.',
          '**XTTS v2 hardware:** about 4–6 GB of GPU memory is a practical guide; CPU works but is much slower.',
          '**CPML in CI/Docker:** `export COQUI_TOS_AGREED=1`.',
          '**Rough GPU memory guide:** Piper none; Kokoro none needed; StyleTTS 2 2–4 GB; F5-TTS 3–5 GB; XTTS v2 4–6 GB; Tortoise about 4 GB; Bark 8 GB (small models) to 12 GB (full).',
        ],
      },
      whyLocalTTS: {
        id: 'why-local-tts',
        title: 'Why Local TTS Matters',
        content:
          'Cloud TTS services (ElevenLabs, Google TTS, Amazon Polly, Azure Speech) are convenient, but they usually bill per character or by subscription, process your text on the provider\'s servers and need a network connection. Fully local TTS avoids these three points.',
        items: [
          '**Privacy:** Your text content never leaves your machine. Critical for medical dictation, legal summaries, private diary narration, or confidential document read-aloud.',
          '**Cost:** cloud TTS is usually billed per character or by subscription. Local TTS costs hardware and electricity instead of a per-character fee.',
          '**Latency:** there is no network round trip, so response time depends on your hardware and the model. Piper is built for fast local synthesis.',
          '**Customization:** voice cloning (XTTS v2, F5-TTS, Tortoise) builds a voice from a short recording. Only clone voices you have permission to use, and check the model license.',
          '**Offline operation:** Works on planes, in secure facilities, in remote areas with no internet. Embedded voice UI for kiosks and appliances.',
          '**Smart home:** Piper is a common choice for local voice interfaces and needs no GPU. For an offline voice assistant wired into Home Assistant, see [local voice assistant for smart home →](/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Head-to-Head Comparison Table',
        content:
          'All engines side by side: cloning, languages, hardware and license.',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-en.webp',
          imageCaption: 'Approximate GPU memory: Piper runs on the CPU; Bark needs about 2–12 GB depending on settings, Tortoise about 4 GB.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper and Kokoro are light enough for CPUs; XTTS v2 and F5-TTS clone voices but their weights are non-commercial; Bark adds laughter and sound effects; StyleTTS 2 targets English narration.',
          },
          {
            type: 'plain-terms',
            text: 'Pick Piper for simple offline speech, XTTS v2 or F5-TTS for non-commercial voice cloning, Tortoise for commercial cloning, Bark for sound effects.',
          },
        ],
        note: 'Speed and quality are rough relative labels, not benchmark results. GPU memory figures are approximate and depend on settings.',
        columns: [
          'Tool',
          'Quality',
          'Speed',
          'Voice Cloning',
          'Multilingual',
          'VRAM',
          'License',
        ],
        rows: [
          { 'Tool': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', 'Quality': 'Good', 'Speed': 'Very fast (CPU)', 'Voice Cloning': 'No', 'Multilingual': 'Yes (50+ langs)', 'VRAM': 'CPU only', 'License': 'GPL-3.0' },
          { 'Tool': '[Kokoro](https://github.com/hexgrad/kokoro)', 'Quality': 'Very good', 'Speed': 'Fast (CPU)', 'Voice Cloning': 'No', 'Multilingual': '8 languages', 'VRAM': 'CPU / 1–2 GB', 'License': 'Apache 2.0' },
          { 'Tool': '[Coqui TTS](https://github.com/idiap/coqui-ai-TTS)', 'Quality': 'Very good', 'Speed': 'Medium', 'Voice Cloning': 'Yes (by model)', 'Multilingual': 'Yes (20+ langs)', 'VRAM': '2–4 GB', 'License': 'MPL 2.0 (code)' },
          { 'Tool': '[XTTS v2](https://huggingface.co/coqui/XTTS-v2)', 'Quality': 'Excellent', 'Speed': 'Slow', 'Voice Cloning': 'Yes', 'Multilingual': 'Yes (17 langs)', 'VRAM': '4–6 GB', 'License': 'CPML (non-commercial)' },
          { 'Tool': '[F5-TTS](https://github.com/SWivid/F5-TTS)', 'Quality': 'Excellent', 'Speed': 'Medium-fast', 'Voice Cloning': 'Yes (zero-shot)', 'Multilingual': 'Yes (multilingual)', 'VRAM': '3–5 GB', 'License': 'CC-BY-NC (weights)' },
          { 'Tool': '[Bark](https://github.com/suno-ai/bark)', 'Quality': 'Unique / variable', 'Speed': 'Slow', 'Voice Cloning': 'Limited', 'Multilingual': 'Yes (multilingual)', 'VRAM': '2–12 GB', 'License': 'MIT' },
          { 'Tool': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', 'Quality': 'Excellent (English)', 'Speed': 'Medium', 'Voice Cloning': 'Yes (zero-shot)', 'Multilingual': 'English mainly', 'VRAM': '2–4 GB', 'License': 'MIT (code)' },
          { 'Tool': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', 'Quality': 'Excellent', 'Speed': 'Slow', 'Voice Cloning': 'Yes', 'Multilingual': 'English mainly', 'VRAM': 'about 4 GB', 'License': 'Apache 2.0' },
        ],
      },
      latencyTable: {
        id: 'latency-table',
        title: 'First-Audio Latency: What to Expect',
        content:
          'There is no common latency benchmark for these engines, so this table gives no millisecond figures. Measure on your own hardware with the model loaded.',
        columns: [
          'Engine',
          'Without a GPU',
          'What to expect',
        ],
        rows: [
          { 'Engine': 'Piper', 'Without a GPU': 'Yes', 'What to expect': 'Built for fast local synthesis; keep the model loaded' },
          { 'Engine': 'Kokoro', 'Without a GPU': 'Yes', 'What to expect': 'Small 82M model; light to run' },
          { 'Engine': 'F5-TTS', 'Without a GPU': 'Possible, slow', 'What to expect': 'GPU recommended' },
          { 'Engine': 'XTTS v2', 'Without a GPU': 'Possible, slow', 'What to expect': 'Streaming mode shortens the wait' },
          { 'Engine': 'Bark', 'Without a GPU': 'Possible, very slow', 'What to expect': 'Generates whole clips' },
          { 'Engine': 'StyleTTS 2', 'Without a GPU': 'Possible, slower', 'What to expect': 'GPU helps' },
        ],
      },
      piperDeep: {
        id: 'piper',
        title: 'Piper TTS — Lightweight Local Speech',
        content:
          '**Piper is a fast, local neural text-to-speech engine, now developed under the Open Home Foundation.** It runs ONNX voice models with espeak-ng phonemization and works on a Raspberry Pi without a GPU. The current release line is 1.9 (1.9.1 at the time of writing), and the foundation is looking for maintainers.',
        items: [
          '**Architecture:** VITS-based voices run with ONNX Runtime; optional GPU acceleration with `--cuda`.',
          '**Installation:** `pip install piper-tts` (Python 3.9 or newer). Since 1.9.0 the Python package is `piper_tts`; the old `import piper` is deprecated and will be removed in 2.0.',
          '**Usage:** `python3 -m piper_tts.download_voices en_US-joe-medium`, then `python3 -m piper_tts -m en_US-joe-medium -f test.wav -- \'Hello, world.\'`',
          '**Voices:** more than 50 languages in the [voice list](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md), often several voices per language.',
          '**Voice licenses:** they differ per voice. Read the `MODEL_CARD`, including the base voice it was fine-tuned from. The [commercial-use list](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) names voices whose training chain permits it; many voices built on the `lessac` base do not.',
          '**Hardware:** CPU is enough, including Apple Silicon and Raspberry Pi. For repeated requests use the built-in web server so the model is not reloaded each time.',
          '**Listen to samples:** [Piper voice samples](https://rhasspy.github.io/piper-samples/)',
          '**Best for:** home assistants, kiosks, embedded voice output and private read-aloud.',
          '**Limitation:** no voice cloning from a short clip; new voices need training. Quality is "good" — natural sounding but clearly synthetic compared to XTTS v2 or StyleTTS 2.',
          '**Engine license:** GPL-3.0-or-later (the archived [rhasspy/piper](https://github.com/rhasspy/piper) repository was MIT). If you distribute Piper or software built with it, GPL duties apply; check them for your product. Development: [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl).',
          '**Kokoro as an alternative:** [Kokoro](https://github.com/hexgrad/kokoro) is an 82-million-parameter open-weight model under Apache 2.0, small enough to run without a large GPU. Compare both voices with your own text. If Piper\'s quality doesn\'t meet your needs but you can\'t afford GPU VRAM, [Kokoro](https://github.com/hexgrad/kokoro) is worth testing.',
        ],
      },
      coquiDeep: {
        id: 'coqui',
        title: 'Coqui TTS — Open-Source Toolkit',
        content:
          '**Coqui TTS is a Python toolkit for text-to-speech with several model architectures, voice cloning and voice conversion.** The Coqui company shut down in January 2024. The Idiap Research Institute fork, published as `coqui-tts`, continues development. The toolkit supports Tacotron2, VITS, and XTTS backends.',
        items: [
          '**Installation:** install PyTorch for your hardware, then `pip install coqui-tts` (Python 3.10–3.14). The old `TTS` package is no longer updated. The original `TTS` PyPI package is no longer updated; `coqui-tts` is the actively maintained fork\'s package (same `tts` CLI and `from TTS.api import TTS` import). Models download automatically on first use.',
          '**Voice cloning:** `tts --text "Hello" --model_name tts_models/multilingual/multi-dataset/xtts_v2 --speaker_wav sample.wav --language_idx en --out_path output.wav` (XTTS v2, non-commercial).',
          '**Models:** XTTS v2 (CPML), YourTTS (CC BY-NC-ND 4.0), single-speaker or multi-speaker VITS models such as VCTK (preset voices, no cloning from your own clip), and voice conversion models such as OpenVoice v2 (listed as MIT).',
          '**Languages:** run `tts --list_models`; the project also supports Fairseq models in about 1,100 languages.',
          '**Hardware:** small VITS models need little memory; XTTS v2 needs about 4–6 GB of GPU memory.',
          '**Status:** the original [`coqui-ai/TTS`](https://github.com/coqui-ai/TTS) repository is inactive; [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS) is maintained.',
          '**License:** the toolkit code is MPL 2.0: commercial use is allowed, and changes to MPL-covered files must stay available as source. Each model has its own license.',
          '**Best for:** developers who want one Python API for many models.',
          '**Listen to samples:** see the [XTTS demo space](https://huggingface.co/spaces/coqui/xtts).',
        ],
      },
      xttsDeep: {
        id: 'xtts',
        title: 'XTTS v2 — Multilingual Voice Cloning',
        content:
          '**XTTS v2 is Coqui\'s multilingual voice cloning model.** It clones a voice from a short reference clip and can speak in 17 languages with that voice, including a language the speaker did not record.',
        items: [
          '**Architecture:** a GPT-style autoregressive model built on ideas from Tortoise, conditioned on the reference audio.',
          '**Voice cloning:** the model card names a 6-second clip; a clean, single-speaker recording works better.',
          '**Cross-language cloning:** clone in one language, generate in another.',
          '**Languages (17):** English, Spanish, French, German, Italian, Portuguese, Polish, Turkish, Russian, Dutch, Czech, Arabic, Chinese (zh-cn), Japanese, Hungarian, Korean and Hindi.',
          '**Voices:** there is no fixed voice catalog. Built-in speakers exist for quick tests; the usual workflow is your own `speaker_wav`.',
          '**Hardware:** about 4–6 GB of GPU memory is a practical guide. It runs on CPU, much slower.',
          '**Streaming:** the Coqui TTS documentation states under 200 ms latency for streaming inference; your hardware decides what you get.',
          '**Download and demo:** model files are on [Hugging Face](https://huggingface.co/coqui/XTTS-v2); there is a [demo space](https://huggingface.co/spaces/coqui/xtts).',
          '**License:** CPML, non-commercial for the model and its outputs. See [accepting the CPML non-interactively](#cpml-noninteractive). The CPML permits personal, research, and hobby use of the model **and its audio outputs**, but prohibits commercial use (any paid product, SaaS, ad-supported content, or client work) without a separate commercial agreement.',
        ],
        codeBlock: `from TTS.api import TTS

# Load XTTS v2 model
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")

# Clone voice from 6-second reference audio and synthesize in any of 17 languages
tts.tts_to_file(
    text="Bonjour, je suis votre assistant vocal.",
    speaker_wav="reference_voice.wav",   # 6+ seconds of the target speaker
    language="fr",                        # Output in French using the cloned voice
    file_path="output.wav"
)`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'warning',
            text: 'XTTS v2 and its audio output are covered by the non-commercial CPML. Coqui Inc shut down in January 2024 and we found no one selling commercial licenses. For commercial cloning look at Tortoise (Apache 2.0) instead. Factual reference, not legal advice; read the CPML before deploying.',
          },
        ],
      },
      barkDeep: {
        id: 'bark',
        title: 'Bark — Generative Audio Beyond Speech',
        content:
          '**Bark (by Suno AI) is a generative text-to-audio model that produces speech, music, laughter, coughing, sighs, and ambient sounds from text prompts.** It is not a traditional TTS engine — it is a generative model that interprets text prompts as audio generation instructions.',
        items: [
          '**Non-speech audio:** tags such as `[laughs]`, `[sighs]`, `[clears throat]` or `[music]` steer Bark towards those sounds.',
          '**Less controllable than classic TTS:** output varies between runs and can drift from the text. Quality is inconsistent — some outputs are excellent, others have artifacts or unintelligible segments.',
          '**Speed:** the project says it can reach roughly real time on enterprise GPUs; older GPUs and CPUs are much slower.',
          '**Apple Silicon:** do not expect real-time speed; test it on your Mac.',
          '**Best for:** creative audio, sound effects in podcasts, interactive fiction.',
          '**GPU memory:** about 12 GB for the full models, about 8 GB with `SUNO_USE_SMALL_MODELS=True`, less with offloading settings.',
          '**Installation:** `pip install git+https://github.com/suno-ai/bark.git` (the project warns that `pip install bark` is a different package).',
          '**License:** MIT, commercial use allowed.',
          '**Limitation:** speaker presets only; custom voice cloning is not supported. The "voice presets" bundled with Bark are approximate — not a true voice cloning system.',
        ],
      },
      styleTtsDeep: {
        id: 'styletts',
        title: 'StyleTTS 2 — English Speech Synthesis',
        content:
          '**StyleTTS 2 is a style-diffusion text-to-speech model.** Its authors report that it reaches or passes human recordings in listening tests on the LJSpeech dataset.',
        items: [
          '**Architecture:** style diffusion with adversarial training against large speech language models. Samples from a learned distribution of speaking styles rather than deterministically mapping text to audio.',
          '**Quality:** the human-level result is the authors\' own study; test it with your text.',
          '**Best for:** English narration and voiceover.',
          '**Installation:** clone the GitHub repository, install the requirements and download checkpoints. Inference relies on a GPL-licensed phonemizer; see the README.',
          '**Languages:** primarily English; other languages need your own training. Limited multilingual capability — not recommended for non-English use.',
          '**Voice cloning:** the LibriTTS model supports zero-shot speaker adaptation from a reference clip.',
          '**GPU memory:** about 2–4 GB as a rough guide.',
          '**Listen to samples:** [StyleTTS 2 on GitHub](https://github.com/yl4579/StyleTTS2)',
          '**License:** code MIT. Pre-trained models: tell listeners the speech is synthesized unless you have the speaker\'s permission to use the voice.',
        ],
      },
      f5TtsDeep: {
        id: 'f5tts',
        title: 'F5-TTS — Zero-Shot Voice Cloning',
        content:
          '**F5-TTS is a flow-matching text-to-speech model with zero-shot voice cloning from a short reference clip.** The project is actively maintained (release 1.2.0 in November 2026).',
        items: [
          '**Architecture:** flow matching with a diffusion transformer.',
          '**Voice cloning:** a few seconds of reference audio, no fine-tuning needed.',
          '**Quality:** compare it with XTTS v2 on your own voice and text; we cite no score.',
          '**Speed:** depends strongly on GPU and settings.',
          '**Languages:** the base model focuses on English and Chinese; community models add others, each with its own license.',
          '**Apple Silicon:** a community MLX port, [f5-tts-mlx](https://github.com/lucasnewman/f5-tts-mlx), exists.',
          '**GPU memory:** about 3–5 GB as a rough guide.',
          '**Installation:** `pip install f5-tts` or clone from [GitHub](https://github.com/SWivid/F5-TTS).',
          '**License:** code MIT; released pre-trained weights CC-BY-NC because of the Emilia training data, so non-commercial.',
        ],
      },
      licenseBreakdown: {
        id: 'licenses',
        title: 'Licenses & Commercial Use — Can I Use This TTS Engine Commercially?',
        content:
          'The license decides what you may ship. Permissive licenses (MIT, Apache 2.0) allow commercial use. GPL, MPL and models with disclosure rules allow it with conditions. The CPML and CC-BY-NC weights are non-commercial. The table lists the license and the commercial answer per engine. Restricted engines (CPML, CC-BY-NC-4.0) are non-commercial — using them in a paid product, SaaS, ad-supported content, or client work requires a separate agreement.',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-license-matrix-hero-en.webp',
          imageCaption: 'License matrix: Bark, Kokoro and Tortoise are permissive; Piper is GPL; XTTS v2 and the F5-TTS weights are non-commercial.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'For a commercial product, Bark (MIT), Kokoro and Tortoise (Apache 2.0) are permissive; Piper (GPL), StyleTTS 2 and the Coqui toolkit have conditions; XTTS v2 and the F5-TTS weights are non-commercial.',
          },
          {
            type: 'plain-terms',
            text: 'Check the code license and the model or voice license separately. XTTS v2 and F5-TTS weights are not for commercial use.',
          },
        ],
        columns: ['Tool', 'License', 'Commercial OK?', 'Key Condition'],
        rows: [
          { 'Tool': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', 'License': 'GPL-3.0-or-later', 'Commercial OK?': 'Yes, with conditions', 'Key Condition': 'GPL duties when you distribute; check each voice license' },
          { 'Tool': '[Kokoro](https://github.com/hexgrad/kokoro)', 'License': 'Apache 2.0', 'Commercial OK?': 'Yes', 'Key Condition': 'Include the Apache 2.0 notice' },
          { 'Tool': '[Coqui TTS (toolkit)](https://github.com/idiap/coqui-ai-TTS)', 'License': 'MPL 2.0 (code)', 'Commercial OK?': 'Yes, with conditions', 'Key Condition': 'Model licenses vary (XTTS v2: CPML)' },
          { 'Tool': '[XTTS v2 (model)](https://huggingface.co/coqui/XTTS-v2)', 'License': 'CPML', 'Commercial OK?': 'No, non-commercial', 'Key Condition': 'No license on sale that we found since Coqui closed' },
          { 'Tool': '[F5-TTS](https://github.com/SWivid/F5-TTS)', 'License': 'CC-BY-NC (weights)', 'Commercial OK?': 'No, non-commercial', 'Key Condition': 'Code is MIT; released weights are non-commercial' },
          { 'Tool': '[Bark](https://github.com/suno-ai/bark)', 'License': 'MIT', 'Commercial OK?': 'Yes', 'Key Condition': 'Include the MIT notice' },
          { 'Tool': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', 'License': 'MIT (code)', 'Commercial OK?': 'Yes, with conditions', 'Key Condition': 'Disclose synthetic speech unless the speaker consented' },
          { 'Tool': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', 'License': 'Apache 2.0', 'Commercial OK?': 'Yes', 'Key Condition': 'Include notice; get consent for cloned voices' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'The Coqui TTS toolkit code (MPL 2.0) and the XTTS v2 weights (CPML) are licensed differently. The toolkit can be used commercially under MPL 2.0, but every model you load has its own license, so check it. The CPML limit covers the XTTS v2 weights and their output.',
          },
          {
            type: 'warning',
            text: 'This is factual reference, not legal advice. Licenses change and edge cases (voice consent, dataset terms, per-voice model licenses) matter. Read each engine\'s license file yourself, and consult a lawyer, before relying on any of these terms for commercial deployment.',
          },
        ],
      },
      cpmlExplained: {
        id: 'cpml-explained',
        title: 'What Is the Coqui Public Model License (CPML)?',
        content:
          'The Coqui Public Model License (CPML) governs the XTTS v2 model weights. It is not the license of the Coqui TTS toolkit code (MPL 2.0) and not an open-source license. The weights are publicly downloadable, but the license withholds commercial-use rights. Coqui Inc shut down in January 2024 and we found no one selling commercial licenses, so plan for non-commercial use only.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'The Coqui Public Model License (CPML) is Coqui AI\'s custom non-commercial license for the XTTS v2 model weights — it allows personal, research, and academic use but prohibits commercial use, and no official commercial-use license is currently for sale.',
          },
          {
            type: 'plain-terms',
            text: 'CPML is a separate license from the Coqui TTS toolkit\'s MPL 2.0 code license — it applies specifically to the XTTS v2 model weights and their audio outputs. Read the CPML text yourself before using XTTS v2 in anything that generates revenue.',
          },
        ],
        items: [
          '**Full name:** Coqui Public Model License (CPML) — a source-available, non-commercial license written by Coqui AI specifically for the XTTS v2 model weights.',
          '**Commercial use, official status:** Not permitted. The CPML text explicitly restricts commercial use, and there is no official commercial-use license currently for sale — Coqui Inc shut down in January 2024.',
          '**CPML non-commercial scope:** Personal use, research, and academic work are allowed, including using the generated audio outputs — as long as no revenue is earned from the deployment.',
          '**Not open source:** The Open Source Initiative (OSI) has not approved the CPML. It is source-available, not open source, despite the model weights being publicly downloadable.',
          '**Applies to weights, not the toolkit:** The CPML governs the XTTS v2 model file itself. The surrounding Coqui TTS toolkit code is licensed separately under MPL 2.0, which is commercial-friendly with source-disclosure conditions.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'This is factual reference, not legal advice. Read the official CPML text yourself, and consult a lawyer, before relying on this summary for a commercial decision.',
          },
        ],
      },
      cpmlNonInteractive: {
        id: 'cpml-noninteractive',
        title: 'Accept the CPML Non-Interactively (COQUI_TOS_AGREED)',
        content:
          'The first time you load an XTTS / Coqui model that is covered by the CPML, the library prints the license terms and waits for you to type "y" to accept. That interactive prompt hangs in Docker builds, CI pipelines, and headless servers. To accept the CPML non-interactively, set the `COQUI_TOS_AGREED` environment variable to `1` — this records that you have read and agreed to the Coqui Public Model License before the model loads. It does not change the license: the CPML is still non-commercial, and setting the variable is your agreement to those terms, not a waiver of them.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Set the environment variable COQUI_TOS_AGREED=1 to accept the Coqui Public Model License (CPML) without the interactive prompt in Docker, CI, or any headless environment.',
          },
          {
            type: 'plain-terms',
            text: 'In a shell or Dockerfile use `export COQUI_TOS_AGREED=1`; in Python set `os.environ["COQUI_TOS_AGREED"] = "1"` before importing or loading the model. Either way the model loads without waiting for keyboard input.',
          },
        ],
        items: [
          '**Shell / CI:** `export COQUI_TOS_AGREED=1` before running your script.',
          '**Docker:** add `ENV COQUI_TOS_AGREED=1` to your Dockerfile, or pass `-e COQUI_TOS_AGREED=1` to `docker run`.',
          '**Python (set it before the model loads):** `import os; os.environ["COQUI_TOS_AGREED"] = "1"` — must run before `TTS(...)` instantiates the XTTS model.',
          '**What it does:** records non-interactive acceptance of the CPML so model load does not block on a `y/n` prompt. It is not a commercial license and does not remove the non-commercial restriction.',
        ],
        codeBlock: `# 1) Shell / CI — accept the CPML once for the session
export COQUI_TOS_AGREED=1

# 2) Dockerfile — bake acceptance into the image
# ENV COQUI_TOS_AGREED=1

# 3) Python — set it before the model is created
import os
os.environ["COQUI_TOS_AGREED"] = "1"   # must be set BEFORE the TTS() call below

from TTS.api import TTS
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")
# Model now loads without the interactive license prompt`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'warning',
            text: 'COQUI_TOS_AGREED=1 only suppresses the interactive prompt — it is your acceptance of the CPML, which remains a non-commercial license. It does not grant commercial rights to XTTS v2.',
          },
        ],
      },
      localVsCloud: {
        id: 'local-vs-cloud',
        title: 'How Local TTS Compares to ElevenLabs and Cloud TTS',
        content:
          'Cloud services such as ElevenLabs, Google Text-to-Speech and Azure Speech can still sound better. This section shows where local engines compete and where cloud still helps.',
        items: [
          '**Quality:** commercial services can sound more consistent and expressive. Compare with your own text.',
          '**Latency:** local synthesis avoids the network round trip; the actual time depends on your hardware.',
          '**Cost:** cloud services charge by subscription or usage; local TTS costs hardware and power. ElevenLabs charges $5–99/month by tier. Local TTS costs $0 after one-time hardware. At scale (millions of characters/month), local is significantly cheaper.',
          '**Voice cloning:** cloud services and local models both clone voices; consent rules apply to both.',
          '**Privacy:** fully local synthesis keeps your text and audio on your machine; a cloud API processes them on the provider\'s servers.',
          '**Offline:** local engines work without internet after download; a cloud API needs a connection.',
          '**When to use cloud:** high-end voiceover or many voices without your own hardware.',
          '**When to use local:** private content, embedded devices, batch jobs, offline sites.',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'How to Choose',
        content:
          'A decision flowchart from your requirement to the right TTS engine:',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Voice cloning: XTTS v2 or F5-TTS (non-commercial), or Tortoise (commercial). CPU speed: Piper. Sound effects: Bark. English narration: StyleTTS 2.',
          },
          {
            type: 'plain-terms',
            text: 'Cloning for yourself: XTTS v2 or F5-TTS. Cloning for a product: Tortoise. Raspberry Pi: Piper. Podcast effects: Bark.',
          },
        ],
        items: [
          '**Need voice cloning?** → Non-commercial: XTTS v2 or F5-TTS. Commercial: Tortoise (Apache 2.0).',
          '**CPU or Raspberry Pi only?** → Piper; Kokoro as an alternative.',
          '**Laughter, sighs or effects?** → Bark.',
          '**Natural English narration?** → StyleTTS 2.',
          '**Many languages?** → Piper (50+ language voices), XTTS v2 (17, cross-language cloning).',
          '**Commercial product?** → Bark, Kokoro, Tortoise; Piper after checking GPL duties and the voice license.',
          '**Cloned voice in a commercial product?** → Tortoise, or StyleTTS 2 with its disclosure or consent condition.',
          '**Describe the voice in text?** → [Parler-TTS](https://github.com/huggingface/parler-tts) (Apache 2.0) generates a voice from a description. Describe the voice you want ("a calm elderly man speaking slowly") and it generates matching speech. Novel approach — no reference audio needed, no voice cloning.',
          '**Building a voice assistant?** → Piper for output; see [build a local voice assistant](/power-local-llm/build-local-voice-assistant-2026).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is the Coqui Public Model License (CPML) and what does it allow?',
            a: 'The CPML is the license of the XTTS v2 weights. It allows only non-commercial use of the model and its output, such as personal projects, research, and testing or evaluation by companies. Revenue-generating use is excluded. Factual reference, not legal advice. It permits personal use, research, academic work, and hobby projects — including using the generated audio outputs non-commercially. The CPML is not an open-source license (the Open Source Initiative has not approved it).',
          },
          {
            q: 'Is F5-TTS commercially usable?',
            a: 'The code is MIT, but the released pre-trained weights are CC-BY-NC because of the Emilia training data, so they are for non-commercial use. A model you train yourself on suitably licensed data is a different case; get legal advice. For non-commercial voice cloning — personal projects, academic research, open-source demos — F5-TTS is freely usable with attribution.',
          },
          {
            q: 'How much reference audio do I need for voice cloning with XTTS v2?',
            a: 'The XTTS v2 model card names a 6-second clip, and the Coqui TTS documentation mentions cloning from 3 seconds. Use a clean recording of one speaker without music or noise, and try a longer clip if the result is weak.',
          },
          {
            q: 'Can I use Piper TTS in a commercial product?',
            a: 'Yes, with conditions. The engine is GPL-3.0-or-later, so GPL duties apply when you distribute it. Voices are licensed separately: read each MODEL_CARD, including the base voice. The project grants no license over voice models.',
          },
          {
            q: 'Is Coqui TTS still maintained after the company shut down?',
            a: 'Yes, through the Idiap fork [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS), published as `coqui-tts`. The original repository is inactive. Development continues at the [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS) fork (Idiap Research Institute), released on PyPI as the `coqui-tts` package (install with `pip install coqui-tts`; the old `TTS` package is stale).',
          },
          {
            q: 'Which local TTS engine has the best multilingual support?',
            a: 'For breadth, Piper has voices in more than 50 languages. For cloning one voice across languages, XTTS v2 covers 17. The Coqui toolkit also runs Fairseq models in about 1,100 languages.',
          },
          {
            q: 'Can Bark produce music?',
            a: 'Bark can produce short musical or singing snippets when prompted with tags such as `[music]`. It is not a dedicated music generator and results vary. It is not a dedicated music generator — outputs are short, inconsistent, and often artifact-laden. It is best used for adding emotional non-speech sounds (laughter, coughing, sighs) to speech output rather than for full music tracks.',
          },
          {
            q: 'What is the best free local TTS for voice cloning?',
            a: 'For non-commercial projects, try XTTS v2 and F5-TTS. For commercial use, Tortoise (Apache 2.0) clones voices; StyleTTS 2 can too, under its disclosure or consent condition.',
          },
          {
            q: 'Can I run XTTS v2 on an Apple Silicon Mac?',
            a: 'Yes, it runs, commonly on the CPU, which is slower than on an NVIDIA GPU. Test with your own text before planning real-time use.',
          },
          {
            q: 'Which local TTS engine sounds most human?',
            a: 'There is no neutral ranking. StyleTTS 2 authors report human-level English results; XTTS v2 and F5-TTS are good candidates for cloned voices. Listen to samples with your own text.',
          },
          {
            q: 'Can I use XTTS v2 commercially?',
            a: 'No. The CPML allows only non-commercial use of the model and its output. Coqui Inc shut down in January 2024 and we found no one selling commercial licenses. Factual reference, not legal advice. XTTS v2 is released under the Coqui Public Model License (CPML), which permits personal, research, and hobby use of the model and its audio outputs but prohibits commercial use — any paid product, SaaS, ad-supported content, or client work.',
          },
          {
            q: 'How do I accept the Coqui CPML license non-interactively (Docker / CI)?',
            a: 'Set the environment variable COQUI_TOS_AGREED to 1. The Coqui/XTTS library normally prints the CPML and waits for you to type "y", which hangs in Docker builds, CI, and headless servers. Setting COQUI_TOS_AGREED=1 records your acceptance so the model loads without the prompt. Use `export COQUI_TOS_AGREED=1` in a shell or CI step, `ENV COQUI_TOS_AGREED=1` in a Dockerfile, or `os.environ["COQUI_TOS_AGREED"] = "1"` in Python before the TTS() call. It only suppresses the prompt — it is your agreement to the CPML and does not grant commercial rights.',
          },
          {
            q: 'How many voices and languages does XTTS v2 support?',
            a: 'XTTS v2 has no fixed catalog of named voices — it is a cloning model, so you supply a 6-second reference clip and it reproduces that speaker (the repo also ships a few built-in speaker presets for quick tests). It generates speech in 17 languages: English, Spanish, French, German, Italian, Portuguese, Polish, Turkish, Russian, Dutch, Czech, Arabic, Chinese (zh-cn), Japanese, Hungarian, Korean, and Hindi. Cloning is cross-lingual: clone a voice once and generate it in any of the 17 languages.',
          },
          {
            q: 'Kokoro vs Piper: which lightweight CPU TTS should I use?',
            a: 'Kokoro has Apache 2.0 weights and a small 82M model. Piper has voices in more than 50 languages but a GPL-3.0 engine and per-voice licenses. Compare the voices in your language. For a Raspberry Pi or always-on assistant, Piper; for a desktop/server read-aloud where quality matters more than milliseconds, Kokoro.',
          },
          {
            q: 'Does XTTS v2 support Lithuanian?',
            a: 'No. XTTS v2 supports exactly 17 languages: English, Spanish, French, German, Italian, Portuguese, Polish, Turkish, Russian, Dutch, Czech, Arabic, Chinese (zh-cn), Japanese, Hungarian, Korean, and Hindi. Lithuanian is not on that list, and there is no official roadmap for adding it. For Lithuanian text-to-speech, Piper (GPL-3.0-or-later) has a Lithuanian voice pack in its voices repository — check the Piper voices listing on Hugging Face for current availability, since coverage there is community-contributed and changes over time.',
          },
          {
            q: 'Does XTTS v2 support Kazakh?',
            a: 'No. XTTS v2 supports exactly 17 languages: English, Spanish, French, German, Italian, Portuguese, Polish, Turkish, Russian, Dutch, Czech, Arabic, Chinese (zh-cn), Japanese, Hungarian, Korean, and Hindi. Kazakh is not on that list, and there is no official roadmap for adding it. For Kazakh text-to-speech, check the Piper (GPL-3.0-or-later) voices repository on Hugging Face for current community-contributed coverage — availability changes over time.',
          },
          {
            q: 'Does XTTS v2 support Ukrainian?',
            a: 'No. XTTS v2 supports exactly 17 languages: English, Spanish, French, German, Italian, Portuguese, Polish, Turkish, Russian, Dutch, Czech, Arabic, Chinese (zh-cn), Japanese, Hungarian, Korean, and Hindi. Ukrainian is not on that list, and there is no official roadmap for adding it. For Ukrainian text-to-speech, check the Piper (GPL-3.0-or-later) voices repository on Hugging Face for current community-contributed coverage — availability changes over time.',
          },
          {
            q: 'Is Coqui STT the same as Coqui TTS or XTTS v2?',
            a: 'No, they are separate projects. Coqui STT is a speech-to-text engine that came out of Mozilla DeepSpeech; its README says it is no longer actively maintained. Coqui TTS (the toolkit, MPL 2.0) and XTTS v2 (the model, CPML) are different things. For local speech-to-text now, look at Whisper.cpp or faster-whisper; see our [local speech-to-text comparison](/power-local-llm/local-whisper-stt-comparison).',
          },
          {
            q: 'Where can I download XTTS v2 and try a demo?',
            a: 'The model files are at [huggingface.co/coqui/XTTS-v2](https://huggingface.co/coqui/XTTS-v2), and `coqui-tts` downloads them on first use. A [demo space](https://huggingface.co/spaces/coqui/xtts) runs in the browser; audio you upload there leaves your machine.',
          },
          {
            q: 'Does XTTS v2 support German?',
            a: 'Yes. German (`de`) is one of the 17 languages, including cloning from a reference recorded in another language. The CPML non-commercial limit applies to German output too.',
          },
          {
            q: 'What are the licensing options for embedding TTS in a consumer device?',
            a: 'Look at permissive weights such as Kokoro (Apache 2.0), or Piper with GPL duties and a voice whose license chain allows commercial use. XTTS v2 and F5-TTS weights are non-commercial. Also check the phonemizer (espeak-ng is GPL) and get legal advice.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Piper (piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — Piper engine, install and documentation',
          '[Piper LICENSING.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) — Piper voice licensing per voice',
          '[Piper COMMERCIAL_USE.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — Piper voices cleared for commercial use',
          '[piper-voices (Hugging Face)](https://huggingface.co/rhasspy/piper-voices) — Piper voice files',
          '[Piper samples](https://rhasspy.github.io/piper-samples/) — Piper audio samples',
          '[coqui-ai-TTS (Idiap)](https://github.com/idiap/coqui-ai-TTS) — Maintained Coqui TTS fork',
          '[XTTS docs](https://coqui-tts.readthedocs.io/en/latest/models/xtts.html) — XTTS documentation',
          '[XTTS-v2 (Hugging Face)](https://huggingface.co/coqui/XTTS-v2) — XTTS v2 model and demo files',
          '[XTTS-v2 LICENSE.txt (CPML)](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — Full CPML text',
          '[F5-TTS](https://github.com/SWivid/F5-TTS) — F5-TTS code and license note',
          '[Bark](https://github.com/suno-ai/bark) — Bark code and usage notes',
          '[StyleTTS 2](https://github.com/yl4579/StyleTTS2) — StyleTTS 2 code and model conditions',
          '[Kokoro](https://github.com/hexgrad/kokoro) — Kokoro code and weights',
          '[Tortoise TTS](https://github.com/neonbjb/tortoise-tts) — Tortoise TTS code, Apache 2.0',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Coqui TTS Review](/power-local-llm/coqui-tts-review) — a dedicated review of the Coqui TTS toolkit covered in this guide, including its maintenance status after Coqui AI shut down.',
          '[XTTS v2 Review](/power-local-llm/xtts-v2-review) — a dedicated review of the XTTS v2 model itself, including real usage commands and its non-commercial CPML license.',
          '[Bark Review](/power-local-llm/bark-tts-review) — a dedicated review of Suno\'s MIT-licensed generative audio model, which adds laughter and other non-speech sounds but does not support voice cloning.',
          '[StyleTTS 2 Review](/power-local-llm/styletts-2-review) — a dedicated review of Columbia University\'s MIT-licensed, style-diffusion speech model, including its README-level disclosure condition and maintenance status.',
          '[Build a Fully Offline Voice Assistant in 2026](/power-local-llm/build-local-voice-assistant-2026) — Use Piper or Coqui TTS as the output layer of a complete Whisper + LLM + TTS pipeline.',
          '[Local Speech-to-Text 2026: Whisper.cpp vs faster-whisper](/power-local-llm/local-whisper-stt-comparison) — The input side of a voice pipeline: STT to complement TTS.',
          '[Local Multimodal AI Pipeline 2026](/power-local-llm/local-multimodal-pipeline-voice-vision-text) — Integrate TTS as the voice output layer of a full multimodal stack.',
          '[Build a Local Voice Assistant on Your Phone](/power-local-llm/voice-assistant-local-mobile-offline) — Mobile voice assistant using iOS system TTS or Piper.',
          '[Best Budget GPUs for Local LLM](/local-llms/best-budget-gpus-local-llm) — GPU selection for running XTTS v2, F5-TTS, Bark, or StyleTTS 2 inference.',
          '[Best AI Text-to-Speech for Content Creators](/prompt-bites/best-ai-text-to-speech-for-content-creators) — Piper vs Coqui XTTS vs ElevenLabs Local: voice quality and latency comparison.',
          '[Piper TTS Review](/power-local-llm/piper-tts-review) — a deep dive on Piper alone: history, install walkthrough, real usage examples, license, and when to pick XTTS v2 instead.',
        ],
      },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-12',
    lastFactChecked: '2026-12-12',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: 'Lokale TTS- und Voice-Cloning-Lizenzen 2026: Welche Engines erlauben kommerzielle Nutzung (Piper, XTTS v2, F5-TTS, Coqui)',
    seoTitle: 'Offizielle XTTS v2 Lizenz (CPML): Kommerzielle Nutzung 2026',
    intro:
      'Dürfen Sie eine lokale Text-to-Speech-Engine in einem kommerziellen Produkt einsetzen? Das hängt von der Lizenz des Codes und getrennt davon von der Lizenz der Modellgewichte und Stimmen ab. Piper steht unter GPL-3.0-or-later (nicht MIT), und jede Piper-Stimme hat ihre eigene Lizenz. Bark steht unter MIT, Kokoro und Tortoise unter Apache 2.0, das Coqui-TTS-Toolkit unter MPL 2.0. Der Code von StyleTTS 2 ist MIT, die vortrainierten Modelle haben aber eine Offenlegungsbedingung. XTTS v2 (Coqui Public Model License, CPML) und die veröffentlichten F5-TTS-Gewichte (CC-BY-NC) sind nicht kommerziell. Dieser Leitfaden nennt die Lizenz je Engine, erklärt die Variable COQUI_TOS_AGREED für Docker und CI und vergleicht Hardwarebedarf und Voice-Cloning. Sachliche Referenz, keine Rechtsberatung; lesen Sie jede Lizenz vor der kommerziellen Nutzung.',
    metaDescription:
      'Offizieller CPML-Lizenztext für XTTS v2 (nicht kommerziell), verlinkt von Hugging Face. Piper=GPL-3.0-or-later, F5-TTS=CC-BY-NC. Lizenztabelle, VRAM-Vergleich.',
    heroImage: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-de.webp',
    twitterDescription:
      'Lokale TTS-Lizenzen: XTTS v2 (CPML) und F5-TTS-Gewichte (CC-BY-NC) sind nicht kommerziell. Piper-Engine unter GPL-3.0-or-later, Stimmen einzeln lizenziert. Bark MIT, Kokoro und Tortoise Apache 2.0.',
    readTime: '16 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Piper ist die Wahl für CPU und Embedded-Geräte.** Es läuft ohne GPU und bietet Stimmen in mehr als 50 Sprachen. Die Engine steht unter GPL-3.0-or-later (früher MIT), jede Stimme hat ihre eigene Lizenz.',
          '**XTTS v2 klont eine Stimme aus einem kurzen Clip in 17 Sprachen, ist aber nicht kommerziell (CPML).** Rechnen Sie mit etwa 4–6 GB GPU-Speicher. In Docker/CI akzeptieren Sie die CPML mit `COQUI_TOS_AGREED=1`.',
          '**F5-TTS ist eine Flow-Matching-Alternative für Zero-Shot-Cloning.** Der Code ist MIT, die veröffentlichten Gewichte sind CC-BY-NC und damit nicht kommerziell.',
          '**Coqui TTS ist ein Toolkit mit vielen Modelltypen (MPL 2.0).** Das Unternehmen schloss im Januar 2024; der Idiap-Fork führt es weiter. Jedes Modell behält seine eigene Lizenz. Es unterstützt mehrere Backends (Tacotron2, VITS, XTTS), Voice-Cloning und 20+ Sprachen unter MPL 2.0-Lizenz.',
          '**Bark erzeugt auch nicht-sprachliche Klänge** wie Lachen, Seufzer und einfache Effekte. Die Ausgabe variiert von Lauf zu Lauf. Lizenz: MIT.',
          '**StyleTTS 2 zielt auf natürliches Englisch.** Die Autoren berichten in eigenen Hörtests von menschenähnlicher Qualität. Code unter MIT; die vortrainierten Modelle verlangen den Hinweis auf synthetische Sprache, sofern der Sprecher nicht zugestimmt hat.',
          '**Kommerzielle Nutzung:** Bark, Kokoro und Tortoise sind freizügig. Piper, StyleTTS 2 und das Coqui-Toolkit haben Bedingungen. XTTS v2 und die F5-TTS-Gewichte sind nicht kommerziell. Sachliche Referenz, keine Rechtsberatung.',
          '**Cloud-Dienste wie ElevenLabs können weiterhin besser klingen.** Lokale TTS lohnt sich, wenn Datenschutz, laufende Kosten oder Offline-Betrieb wichtiger sind.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Kurzübersicht',
        items: [
          '**Leicht und CPU-tauglich:** Piper; Kokoro als zweite Option.',
          '**Voice-Cloning in vielen Sprachen:** XTTS v2, 17 Sprachen (nicht kommerziell).',
          '**Zero-Shot-Cloning:** F5-TTS (veröffentlichte Gewichte nicht kommerziell).',
          '**Toolkit:** Coqui TTS, gepflegt als Fork `coqui-tts`.',
          '**Nicht-sprachliche Klänge:** Bark.',
          '**Englische Sprecherstimme:** StyleTTS 2.',
          '**Kommerziell:** Bark (MIT), Kokoro und Tortoise (Apache 2.0); Piper (GPL) und StyleTTS 2 mit Bedingungen. **Nicht kommerziell:** XTTS v2, F5-TTS-Gewichte.',
          '**XTTS v2 Stimmen und Sprachen:** Sie liefern einen Referenzclip; eingebaute Sprecher gibt es ebenfalls. Sprachen: en, es, fr, de, it, pt, pl, tr, ru, nl, cs, ar, zh-cn, ja, hu, ko, hi.',
          '**XTTS v2 Hardware:** etwa 4–6 GB GPU-Speicher als praktischer Richtwert; auf der CPU deutlich langsamer.',
          '**CPML in CI/Docker:** `export COQUI_TOS_AGREED=1`.',
          '**Grober GPU-Speicher:** Piper keiner; Kokoro nicht nötig; StyleTTS 2 2–4 GB; F5-TTS 3–5 GB; XTTS v2 4–6 GB; Tortoise etwa 4 GB; Bark 8 GB (kleine Modelle) bis 12 GB (voll).',
        ],
      },
      whyLocalTTS: {
        id: 'why-local-tts',
        title: 'Warum lokales TTS wichtig ist',
        content: 'Cloud-TTS-Dienste (ElevenLabs, Google TTS, Amazon Polly, Azure Speech) sind bequem, rechnen aber meist pro Zeichen oder im Abo ab, verarbeiten Ihren Text auf Anbieterservern und brauchen eine Netzverbindung. Vollständig lokale TTS vermeidet diese drei Punkte.',
        items: [
          '**Datenschutz:** Ihr Textinhalt verlässt niemals Ihren Computer. Kritisch für medizinische Diktate, rechtliche Zusammenfassungen, private Tagebuchnarration oder vertrauliches Vorlesen von Dokumenten.',
          '**Kosten:** Cloud-TTS wird meist pro Zeichen oder im Abo abgerechnet. Lokal zahlen Sie Hardware und Strom statt einer Zeichengebühr.',
          '**Latenz:** Es gibt keinen Netzwerk-Umweg; die Antwortzeit hängt von Hardware und Modell ab. Piper ist für schnelle lokale Synthese gebaut.',
          '**Anpassung:** Voice-Cloning (XTTS v2, F5-TTS, Tortoise) erzeugt eine Stimme aus einer kurzen Aufnahme. Klonen Sie nur Stimmen mit Erlaubnis und prüfen Sie die Modelllizenz.',
          '**Offline-Betrieb:** Funktioniert in Flugzeugen, in gesicherten Einrichtungen, in abgelegenen Gebieten ohne Internet. Eingebettete Sprach-UI für Kioske und Geräte.',
          '**Smart Home:** Piper ist eine verbreitete Wahl für lokale Sprachschnittstellen und braucht keine GPU. Für einen Offline-Sprachassistenten in Home Assistant siehe [lokaler Sprachassistent für Smart Home →](/de/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Direkter Vergleich',
        content: 'Alle Engines im Überblick: Cloning, Sprachen, Hardware und Lizenz.',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-de.webp',
          imageCaption: 'Ungefährer GPU-Speicher: Piper läuft auf der CPU; Bark braucht je nach Einstellung etwa 2–12 GB, Tortoise etwa 4 GB.',
snippetBlocks: [
          { type: 'one-sentence', text: 'Piper und Kokoro laufen auf CPUs; XTTS v2 und F5-TTS klonen Stimmen, ihre Gewichte sind aber nicht kommerziell; Bark ergänzt Lachen und Effekte; StyleTTS 2 zielt auf englische Erzählstimmen.' },
          { type: 'plain-terms', text: 'Piper für einfache Offline-Sprachausgabe, XTTS v2 oder F5-TTS für nicht-kommerzielles Cloning, Tortoise für kommerzielles Cloning, Bark für Effekte.' },
        ],
        note: 'Geschwindigkeit und Qualität sind grobe Einordnungen, keine Benchmarkwerte. Angaben zum GPU-Speicher sind Näherungen.',
        columns: [
          'Tool',
          'Qualität',
          'Geschwindigkeit',
          'Voice-Cloning',
          'Mehrsprachig',
          'VRAM',
          'Lizenz',
        ],
        rows: [
          { 'Tool': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', 'Qualität': 'Gut', 'Geschwindigkeit': 'Sehr schnell (CPU)', 'Voice-Cloning': 'Nein', 'Mehrsprachig': 'Ja (50+ Sprachen)', 'VRAM': 'Nur CPU', 'Lizenz': 'GPL-3.0' },
          { 'Tool': '[Kokoro](https://github.com/hexgrad/kokoro)', 'Qualität': 'Sehr gut', 'Geschwindigkeit': 'Schnell (CPU)', 'Voice-Cloning': 'Nein', 'Mehrsprachig': '8 Sprachen', 'VRAM': 'CPU / 1–2 GB', 'Lizenz': 'Apache 2.0' },
          { 'Tool': '[Coqui TTS](https://github.com/idiap/coqui-ai-TTS)', 'Qualität': 'Sehr gut', 'Geschwindigkeit': 'Mittel', 'Voice-Cloning': 'Ja (je Modell)', 'Mehrsprachig': 'Ja (20+ Sprachen)', 'VRAM': '2–4 GB', 'Lizenz': 'MPL 2.0 (Code)' },
          { 'Tool': '[XTTS v2](https://huggingface.co/coqui/XTTS-v2)', 'Qualität': 'Ausgezeichnet', 'Geschwindigkeit': 'Langsam', 'Voice-Cloning': 'Ja', 'Mehrsprachig': 'Ja (17 Sprachen)', 'VRAM': '4–6 GB', 'Lizenz': 'CPML (nicht-kommerziell)' },
          { 'Tool': '[F5-TTS](https://github.com/SWivid/F5-TTS)', 'Qualität': 'Ausgezeichnet', 'Geschwindigkeit': 'Mittel-schnell', 'Voice-Cloning': 'Ja (Zero-Shot)', 'Mehrsprachig': 'Ja (mehrsprachig)', 'VRAM': '3–5 GB', 'Lizenz': 'CC-BY-NC (Gewichte)' },
          { 'Tool': '[Bark](https://github.com/suno-ai/bark)', 'Qualität': 'Einzigartig / variabel', 'Geschwindigkeit': 'Langsam', 'Voice-Cloning': 'Begrenzt', 'Mehrsprachig': 'Ja (mehrsprachig)', 'VRAM': '2–12 GB', 'Lizenz': 'MIT' },
          { 'Tool': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', 'Qualität': 'Ausgezeichnet (Englisch)', 'Geschwindigkeit': 'Mittel', 'Voice-Cloning': 'Ja (Zero-Shot)', 'Mehrsprachig': 'Hauptsächlich Englisch', 'VRAM': '2–4 GB', 'Lizenz': 'MIT (Code)' },
          { 'Tool': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', 'Qualität': 'Ausgezeichnet', 'Geschwindigkeit': 'Langsam', 'Voice-Cloning': 'Ja', 'Mehrsprachig': 'Hauptsächlich Englisch', 'VRAM': 'etwa 4 GB', 'Lizenz': 'Apache 2.0' },
        ],
      },
      latencyTable: {
        id: 'latency-table',
        title: 'Zeit bis zum ersten Audio: Was zu erwarten ist',
        content: 'Für diese Engines gibt es keinen gemeinsamen Latenz-Benchmark, deshalb nennt die Tabelle keine Millisekunden. Messen Sie auf eigener Hardware mit geladenem Modell.',
        columns: [
          'Engine',
          'Ohne GPU',
          'Was zu erwarten ist',
        ],
        rows: [
          { 'Engine': 'Piper', 'Ohne GPU': 'Ja', 'Was zu erwarten ist': 'Für schnelle lokale Synthese gebaut; Modell geladen halten' },
          { 'Engine': 'Kokoro', 'Ohne GPU': 'Ja', 'Was zu erwarten ist': 'Kleines 82M-Modell, leichtgewichtig' },
          { 'Engine': 'F5-TTS', 'Ohne GPU': 'Möglich, langsam', 'Was zu erwarten ist': 'GPU empfohlen' },
          { 'Engine': 'XTTS v2', 'Ohne GPU': 'Möglich, langsam', 'Was zu erwarten ist': 'Streaming verkürzt die Wartezeit' },
          { 'Engine': 'Bark', 'Ohne GPU': 'Möglich, sehr langsam', 'Was zu erwarten ist': 'Erzeugt ganze Clips' },
          { 'Engine': 'StyleTTS 2', 'Ohne GPU': 'Möglich, langsamer', 'Was zu erwarten ist': 'GPU hilft' },
        ],
      },
      piperDeep: {
        id: 'piper',
        title: 'Piper TTS — Leichte lokale Sprachausgabe',
        content: '**Piper ist eine schnelle, lokale neuronale Text-to-Speech-Engine, heute unter dem Dach der Open Home Foundation.** Es führt ONNX-Stimmen mit espeak-ng-Phonemisierung aus und läuft ohne GPU auf einem Raspberry Pi. Aktuell ist die Versionslinie 1.9 (1.9.1 bei Redaktionsschluss); die Stiftung sucht Maintainer.',
        items: [
          '**Architektur:** VITS-basierte Stimmen mit ONNX Runtime; optionale GPU-Beschleunigung mit `--cuda`.',
          '**Installation:** `pip install piper-tts` (Python 3.9 oder neuer). Seit 1.9.0 heißt das Python-Paket `piper_tts`; das alte `import piper` ist veraltet und entfällt in 2.0.',
          '**Verwendung:** `python3 -m piper_tts.download_voices de_DE-thorsten-medium`, dann `python3 -m piper_tts -m de_DE-thorsten-medium -f test.wav -- \'Hallo Welt.\'`',
          '**Stimmen:** mehr als 50 Sprachen in der [Stimmenliste](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md), oft mehrere Stimmen je Sprache.',
          '**Stimmenlizenzen:** Sie unterscheiden sich je Stimme. Lesen Sie die `MODEL_CARD`, auch die der Basisstimme. Die [Liste zur kommerziellen Nutzung](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) nennt Stimmen, deren Trainingskette das erlaubt; viele auf der `lessac`-Basis gehören nicht dazu.',
          '**Hardware:** Eine CPU reicht, auch Apple Silicon und Raspberry Pi. Für wiederholte Anfragen nutzen Sie den eingebauten Webserver.',
          '**Hörproben:** [Piper-Stimmbeispiele](https://rhasspy.github.io/piper-samples/)',
          '**Geeignet für:** Heimassistenten, Kioske, eingebettete Sprachausgabe und privates Vorlesen.',
          '**Einschränkung:** kein Cloning aus einem kurzen Clip; neue Stimmen müssen trainiert werden. Qualität ist „gut" — natürlich klingend, aber klar synthetisch im Vergleich zu XTTS v2 oder StyleTTS 2.',
          '**Engine-Lizenz:** GPL-3.0-or-later (das archivierte Repository [rhasspy/piper](https://github.com/rhasspy/piper) war MIT). Wenn Sie Piper oder darauf aufbauende Software weitergeben, gelten GPL-Pflichten; prüfen Sie diese für Ihr Produkt. Entwicklung: [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl).',
          '**Kokoro als Alternative:** [Kokoro](https://github.com/hexgrad/kokoro) ist ein offenes 82-Millionen-Parameter-Modell unter Apache 2.0 und braucht keine große GPU. Vergleichen Sie beide mit eigenem Text. Wenn Pipers Qualität Ihre Anforderungen nicht erfüllt, Sie sich aber keine GPU-VRAM leisten können, ist [Kokoro](https://github.com/hexgrad/kokoro) einen Test wert.',
        ],
      },
      coquiDeep: {
        id: 'coqui',
        title: 'Coqui TTS — Open-Source-Toolkit',
        content: '**Coqui TTS ist ein Python-Toolkit für Sprachsynthese mit mehreren Modellarchitekturen, Voice-Cloning und Stimmkonvertierung.** Das Unternehmen Coqui schloss im Januar 2024. Der Fork des Idiap Research Institute, veröffentlicht als `coqui-tts`, führt die Entwicklung fort. Das Toolkit unterstützt Tacotron2-, VITS- und XTTS-Backends.',
        items: [
          '**Installation:** zuerst PyTorch für Ihre Hardware, dann `pip install coqui-tts` (Python 3.10–3.14). Das alte Paket `TTS` wird nicht mehr aktualisiert. Das ursprüngliche `TTS`-Paket auf PyPI wird nicht mehr aktualisiert; `coqui-tts` ist das Paket des aktiv gepflegten Forks (gleiche `tts`-CLI und `from TTS.api import TTS`-Import). Modelle werden beim ersten Gebrauch automatisch heruntergeladen.',
          '**Voice-Cloning:** `tts --text "Hallo" --model_name tts_models/multilingual/multi-dataset/xtts_v2 --speaker_wav sample.wav --language_idx de --out_path output.wav` (XTTS v2, nicht kommerziell).',
          '**Modelle:** XTTS v2 (CPML), YourTTS (CC BY-NC-ND 4.0), VITS-Modelle wie VCTK (feste Stimmen, kein Cloning aus eigenem Clip) und Stimmkonvertierungsmodelle wie OpenVoice v2 (als MIT geführt).',
          '**Sprachen:** siehe `tts --list_models`; zusätzlich Fairseq-Modelle in rund 1.100 Sprachen.',
          '**Hardware:** kleine VITS-Modelle brauchen wenig Speicher, XTTS v2 etwa 4–6 GB GPU-Speicher.',
          '**Status:** Das ursprüngliche [`coqui-ai/TTS`](https://github.com/coqui-ai/TTS) ist inaktiv; gepflegt wird [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS).',
          '**Lizenz:** Der Toolkit-Code steht unter MPL 2.0: kommerzielle Nutzung erlaubt, Änderungen an MPL-Dateien müssen als Quellcode verfügbar bleiben. Jedes Modell hat eine eigene Lizenz.',
          '**Geeignet für:** Entwickler, die eine Python-API für viele Modelle wollen.',
          '**Hörproben:** [XTTS-Demo](https://huggingface.co/spaces/coqui/xtts).',
        ],
      },
      xttsDeep: {
        id: 'xtts',
        title: 'XTTS v2 — Mehrsprachiges Voice-Cloning',
        content: '**XTTS v2 ist Coquis mehrsprachiges Voice-Cloning-Modell.** Es klont eine Stimme aus einem kurzen Referenzclip und spricht damit in 17 Sprachen, auch in Sprachen, die die Person nie aufgenommen hat.',
        items: [
          '**Architektur:** ein autoregressives Modell im GPT-Stil, aufbauend auf Ideen von Tortoise und auf das Referenzaudio konditioniert.',
          '**Voice-Cloning:** Die Modellkarte nennt einen 6-Sekunden-Clip; saubere Aufnahmen mit einer Person funktionieren besser.',
          '**Sprachübergreifendes Cloning:** in einer Sprache klonen, in einer anderen erzeugen.',
          '**Sprachen (17):** Englisch, Spanisch, Französisch, Deutsch, Italienisch, Portugiesisch, Polnisch, Türkisch, Russisch, Niederländisch, Tschechisch, Arabisch, Chinesisch (zh-cn), Japanisch, Ungarisch, Koreanisch und Hindi.',
          '**Stimmen:** kein fester Katalog. Eingebaute Sprecher dienen zum Testen; üblich ist die eigene `speaker_wav`.',
          '**Hardware:** etwa 4–6 GB GPU-Speicher als Richtwert. Auf der CPU läuft es deutlich langsamer.',
          '**Streaming:** Die Coqui-TTS-Dokumentation nennt unter 200 ms Latenz beim Streaming; was Sie erreichen, hängt von der Hardware ab.',
          '**Download und Demo:** Modelldateien auf [Hugging Face](https://huggingface.co/coqui/XTTS-v2), außerdem eine [Demo](https://huggingface.co/spaces/coqui/xtts).',
          '**Lizenz:** CPML, nicht kommerziell für Modell und Ausgaben. Siehe [CPML nicht-interaktiv akzeptieren](#cpml-noninteractive). Die CPML erlaubt persönliche, Forschungs- und Hobby-Nutzung des Modells **und seiner Audio-Ausgaben**, untersagt aber die kommerzielle Nutzung (jedes kostenpflichtige Produkt, SaaS, werbefinanzierte Inhalte oder Auftragsarbeit) ohne separate kommerzielle Vereinbarung.',
        ],
        codeBlock: `from TTS.api import TTS\n\n# Load XTTS v2 model\ntts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")\n\n# Clone voice from 6-second reference audio and synthesize in any of 17 languages\ntts.tts_to_file(\n    text="Bonjour, je suis votre assistant vocal.",\n    speaker_wav="reference_voice.wav",   # 6+ seconds of the target speaker\n    language="fr",                        # Output in French using the cloned voice\n    file_path="output.wav"\n)`,
        codeLanguage: 'python',
        callouts: [
          { type: 'warning', text: 'XTTS v2 und seine Audioausgaben fallen unter die nicht-kommerzielle CPML. Coqui Inc schloss im Januar 2024, und wir haben niemanden gefunden, der kommerzielle Lizenzen verkauft. Für kommerzielles Cloning kommt Tortoise (Apache 2.0) infrage. Keine Rechtsberatung; lesen Sie die CPML vor dem Einsatz.' },
        ],
      },
      barkDeep: {
        id: 'bark',
        title: 'Bark — Generatives Audio jenseits von Sprache',
        content: '**Bark (von Suno AI) ist ein generatives Text-to-Audio-Modell, das Sprache, Musik, Lachen, Husten, Seufzer und Umgebungsgeräusche aus Textprompts erzeugt.** Es ist kein traditionelles TTS-System — es ist ein generatives Modell, das Textprompts als Audiogenerierungs-Anweisungen interpretiert.',
        items: [
          '**Nicht-sprachliche Klänge:** Tags wie `[laughs]`, `[sighs]`, `[clears throat]` oder `[music]` lenken Bark in diese Richtung.',
          '**Weniger steuerbar als klassische TTS:** Die Ausgabe variiert und kann vom Text abweichen. Die Qualität ist inkonsistent — manche Ausgaben sind ausgezeichnet, andere haben Artefakte oder unverständliche Segmente.',
          '**Geschwindigkeit:** Laut Projekt etwa Echtzeit auf Enterprise-GPUs; ältere GPUs und CPUs sind deutlich langsamer.',
          '**Apple Silicon:** Erwarten Sie keine Echtzeit; testen Sie auf Ihrem Mac.',
          '**Geeignet für:** kreative Audioinhalte, Effekte in Podcasts, interaktive Fiktion.',
          '**GPU-Speicher:** etwa 12 GB für die vollen Modelle, etwa 8 GB mit `SUNO_USE_SMALL_MODELS=True`, weniger mit Offloading.',
          '**Installation:** `pip install git+https://github.com/suno-ai/bark.git` (laut Projekt ist `pip install bark` ein anderes Paket).',
          '**Lizenz:** MIT, kommerzielle Nutzung erlaubt.',
          '**Einschränkung:** nur Sprecher-Presets; eigenes Voice-Cloning wird nicht unterstützt. Die mit Bark gebündelten „Voice-Presets" sind näherungsweise — kein echtes Voice-Cloning-System.',
        ],
      },
      styleTtsDeep: {
        id: 'styletts',
        title: 'StyleTTS 2 — Englische Sprachsynthese',
        content: '**StyleTTS 2 ist ein Sprachsynthesemodell mit Style-Diffusion.** Die Autoren berichten, dass es in Hörtests auf dem LJSpeech-Datensatz menschliche Aufnahmen erreicht oder übertrifft.',
        items: [
          '**Architektur:** Style-Diffusion mit adversarialem Training gegen große Sprachmodelle für gesprochene Sprache. Sampling aus einer gelernten Verteilung von Sprechstilen statt deterministischer Zuordnung von Text zu Audio.',
          '**Qualität:** Das Ergebnis stammt aus der Studie der Autoren; testen Sie mit eigenem Text.',
          '**Geeignet für:** englische Erzählstimme und Voiceover.',
          '**Installation:** GitHub-Repository klonen, Abhängigkeiten installieren, Checkpoints laden. Die Inferenz nutzt einen GPL-lizenzierten Phonemizer; siehe README.',
          '**Sprachen:** vor allem Englisch; andere Sprachen erfordern eigenes Training. Nicht empfohlen für Nicht-Englisch-Verwendung.',
          '**Voice-Cloning:** Das LibriTTS-Modell unterstützt Zero-Shot-Sprecheranpassung mit einem Referenzclip.',
          '**GPU-Speicher:** etwa 2–4 GB als grober Richtwert.',
          '**Hörproben:** [StyleTTS 2 auf GitHub](https://github.com/yl4579/StyleTTS2)',
          '**Lizenz:** Code MIT. Vortrainierte Modelle: Weisen Sie auf synthetische Sprache hin, sofern Sie keine Erlaubnis der sprechenden Person haben.',
        ],
      },
      f5TtsDeep: {
        id: 'f5tts',
        title: 'F5-TTS — Zero-Shot-Voice-Cloning',
        content: '**F5-TTS ist ein Flow-Matching-Modell mit Zero-Shot-Voice-Cloning aus einem kurzen Referenzclip.** Das Projekt wird aktiv gepflegt (Release 1.2.0 im November 2026).',
        items: [
          '**Architektur:** Flow-Matching mit Diffusion-Transformer.',
          '**Voice-Cloning:** wenige Sekunden Referenzaudio, ohne Fine-Tuning.',
          '**Qualität:** Vergleichen Sie mit XTTS v2 anhand eigener Stimme und eigener Texte; wir nennen keinen Score.',
          '**Geschwindigkeit:** hängt stark von GPU und Einstellungen ab.',
          '**Sprachen:** Das Basismodell konzentriert sich auf Englisch und Chinesisch; Community-Modelle ergänzen weitere, mit eigener Lizenz.',
          '**Apple Silicon:** Es gibt eine MLX-Portierung aus der Community, [f5-tts-mlx](https://github.com/lucasnewman/f5-tts-mlx).',
          '**GPU-Speicher:** etwa 3–5 GB als grober Richtwert.',
          '**Installation:** `pip install f5-tts` oder von [GitHub](https://github.com/SWivid/F5-TTS) klonen.',
          '**Lizenz:** Code MIT; die veröffentlichten Gewichte sind wegen der Emilia-Trainingsdaten CC-BY-NC, also nicht kommerziell.',
        ],
      },
      licenseBreakdown: {
        id: 'licenses',
        title: 'Lizenzen & kommerzielle Nutzung — Darf ich diese TTS-Engine kommerziell nutzen?',
        content: 'Die Lizenz entscheidet, was Sie ausliefern dürfen. Freizügige Lizenzen (MIT, Apache 2.0) erlauben die kommerzielle Nutzung. GPL, MPL und Modelle mit Offenlegungsregeln erlauben sie unter Bedingungen. CPML- und CC-BY-NC-Gewichte sind nicht kommerziell. Die Tabelle nennt Lizenz und Antwort je Engine. Eingeschränkte Engines (CPML, CC-BY-NC-4.0) sind nicht-kommerziell — ihre Nutzung in einem kostenpflichtigen Produkt, SaaS, werbefinanzierten Inhalten oder Auftragsarbeit erfordert eine separate Vereinbarung.',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-license-matrix-hero-de.webp',
          imageCaption: 'Lizenzübersicht: Bark, Kokoro, Tortoise freizügig; Piper GPL; XTTS v2 und F5-TTS-Gewichte nicht kommerziell.',
snippetBlocks: [
          { type: 'one-sentence', text: 'Für kommerzielle Produkte sind Bark (MIT), Kokoro und Tortoise (Apache 2.0) freizügig; Piper (GPL), StyleTTS 2 und das Coqui-Toolkit haben Bedingungen; XTTS v2 und F5-TTS-Gewichte sind nicht kommerziell.' },
          { type: 'plain-terms', text: 'Prüfen Sie Code-Lizenz und Modell- oder Stimmenlizenz getrennt. XTTS v2 und F5-TTS-Gewichte sind nicht für die kommerzielle Nutzung.' },
        ],
        columns: ['Tool', 'Lizenz', 'Kommerziell erlaubt?', 'Hauptbedingung'],
        rows: [
          { 'Tool': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', 'Lizenz': 'GPL-3.0-or-later', 'Kommerziell erlaubt?': 'Ja, mit Bedingungen', 'Hauptbedingung': 'GPL-Pflichten bei Weitergabe; jede Stimmenlizenz prüfen' },
          { 'Tool': '[Kokoro](https://github.com/hexgrad/kokoro)', 'Lizenz': 'Apache 2.0', 'Kommerziell erlaubt?': 'Ja', 'Hauptbedingung': 'Apache-2.0-Hinweis beilegen' },
          { 'Tool': '[Coqui TTS (Toolkit)](https://github.com/idiap/coqui-ai-TTS)', 'Lizenz': 'MPL 2.0 (Code)', 'Kommerziell erlaubt?': 'Ja, mit Bedingungen', 'Hauptbedingung': 'Modelllizenzen variieren (XTTS v2: CPML)' },
          { 'Tool': '[XTTS v2 (Modell)](https://huggingface.co/coqui/XTTS-v2)', 'Lizenz': 'CPML', 'Kommerziell erlaubt?': 'Nein, nicht kommerziell', 'Hauptbedingung': 'Seit Coqui-Schließung kein Lizenzangebot gefunden' },
          { 'Tool': '[F5-TTS](https://github.com/SWivid/F5-TTS)', 'Lizenz': 'CC-BY-NC (Gewichte)', 'Kommerziell erlaubt?': 'Nein, nicht kommerziell', 'Hauptbedingung': 'Code MIT; veröffentlichte Gewichte nicht kommerziell' },
          { 'Tool': '[Bark](https://github.com/suno-ai/bark)', 'Lizenz': 'MIT', 'Kommerziell erlaubt?': 'Ja', 'Hauptbedingung': 'MIT-Hinweis beilegen' },
          { 'Tool': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', 'Lizenz': 'MIT (Code)', 'Kommerziell erlaubt?': 'Ja, mit Bedingungen', 'Hauptbedingung': 'Synthetische Sprache offenlegen, außer mit Zustimmung' },
          { 'Tool': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', 'Lizenz': 'Apache 2.0', 'Kommerziell erlaubt?': 'Ja', 'Hauptbedingung': 'Hinweis beilegen; Zustimmung zum Klonen einholen' },
        ],
        callouts: [
          { type: 'note', text: 'Der Code des Coqui-TTS-Toolkits (MPL 2.0) und die XTTS-v2-Gewichte (CPML) sind unterschiedlich lizenziert. Das Toolkit darf unter MPL 2.0 kommerziell genutzt werden, aber jedes geladene Modell hat eine eigene Lizenz, die Sie prüfen müssen. Die CPML-Grenze gilt für die XTTS-v2-Gewichte und deren Ausgaben.' },
          { type: 'warning', text: 'Dies ist eine sachliche Referenz, keine Rechtsberatung. Lizenzen ändern sich, und Sonderfälle (Stimm-Einwilligung, Datensatz-Bedingungen, Lizenzen einzelner Voice-Modelle) sind relevant. Lesen Sie die Lizenzdatei jeder Engine selbst und konsultieren Sie einen Anwalt, bevor Sie sich für einen kommerziellen Einsatz auf eine dieser Bedingungen verlassen.' },
        ],
      },
      cpmlExplained: {
        id: 'cpml-explained',
        title: 'Was ist die Coqui Public Model License (CPML)?',
        content:
          'Die Coqui Public Model License (CPML) regelt die XTTS-v2-Modellgewichte. Sie ist nicht die Lizenz des Coqui-TTS-Toolkit-Codes (MPL 2.0) und keine Open-Source-Lizenz. Die Gewichte sind öffentlich herunterladbar, doch die Lizenz gewährt keine kommerziellen Rechte. Coqui Inc schloss im Januar 2024, und wir haben niemanden gefunden, der kommerzielle Lizenzen verkauft; planen Sie daher nur nicht-kommerzielle Nutzung ein.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Die Coqui Public Model License (CPML) ist Coqui AIs eigene nicht-kommerzielle Lizenz für die XTTS-v2-Modellgewichte — sie erlaubt private, Forschungs- und akademische Nutzung, verbietet aber kommerzielle Nutzung, und derzeit ist keine offizielle kommerzielle Lizenz erhältlich.',
          },
          {
            type: 'plain-terms',
            text: 'Die CPML ist eine eigenständige Lizenz, getrennt von der MPL-2.0-Codelizenz des Coqui-TTS-Toolkits — sie gilt speziell für die XTTS-v2-Modellgewichte und deren Audio-Ausgaben. Lesen Sie den CPML-Text selbst, bevor Sie XTTS v2 in irgendetwas einsetzen, das Umsatz erzeugt.',
          },
        ],
        items: [
          '**Vollständiger Name:** Coqui Public Model License (CPML) — eine „source-available", nicht-kommerzielle Lizenz, die Coqui AI eigens für die XTTS-v2-Modellgewichte verfasst hat.',
          '**Kommerzielle Nutzung, offizieller Status:** Nicht erlaubt. Der CPML-Text schließt kommerzielle Nutzung ausdrücklich aus, und es gibt derzeit keine offizielle kommerzielle Lizenz zu kaufen — Coqui Inc hat im Januar 2024 geschlossen.',
          '**Nicht-kommerzieller Umfang der CPML:** Private Nutzung, Forschung und akademische Arbeit sind erlaubt, einschließlich der Nutzung der generierten Audio-Ausgaben — solange mit dem Einsatz kein Umsatz erzielt wird.',
          '**Keine Open-Source-Lizenz:** Die Open Source Initiative (OSI) hat die CPML nicht anerkannt. Sie ist „source-available", nicht Open Source, obwohl die Modellgewichte öffentlich herunterladbar sind.',
          '**Gilt für die Gewichte, nicht das Toolkit:** Die CPML regelt die XTTS-v2-Modelldatei selbst. Der umgebende Coqui-TTS-Toolkit-Code ist separat unter MPL 2.0 lizenziert, was kommerzielle Nutzung mit Offenlegungspflichten für Änderungen erlaubt.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Dies ist eine sachliche Referenz, keine Rechtsberatung. Lesen Sie den offiziellen CPML-Text selbst und konsultieren Sie einen Anwalt, bevor Sie sich bei einer kommerziellen Entscheidung auf diese Zusammenfassung verlassen.',
          },
        ],
      },
      cpmlNonInteractive: {
        id: 'cpml-noninteractive',
        title: 'Die CPML nicht-interaktiv akzeptieren (COQUI_TOS_AGREED)',
        content: 'Wenn Sie ein XTTS-/Coqui-Modell, das von der CPML abgedeckt ist, zum ersten Mal laden, gibt die Bibliothek die Lizenzbedingungen aus und wartet, bis Sie zum Akzeptieren „y" eingeben. Diese interaktive Eingabeaufforderung blockiert in Docker-Builds, CI-Pipelines und Headless-Servern. Um die CPML nicht-interaktiv zu akzeptieren, setzen Sie die Umgebungsvariable `COQUI_TOS_AGREED` auf `1` — dies hält fest, dass Sie die Coqui Public Model License gelesen und ihr zugestimmt haben, bevor das Modell lädt. Es ändert die Lizenz nicht: Die CPML bleibt nicht-kommerziell, und das Setzen der Variable ist Ihre Zustimmung zu diesen Bedingungen, kein Verzicht darauf.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Setzen Sie die Umgebungsvariable COQUI_TOS_AGREED=1, um die Coqui Public Model License (CPML) ohne die interaktive Eingabeaufforderung in Docker, CI oder jeder Headless-Umgebung zu akzeptieren.' },
          { type: 'plain-terms', text: 'In einer Shell oder einem Dockerfile verwenden Sie `export COQUI_TOS_AGREED=1`; in Python setzen Sie `os.environ["COQUI_TOS_AGREED"] = "1"` vor dem Importieren oder Laden des Modells. In beiden Fällen lädt das Modell, ohne auf Tastatureingaben zu warten.' },
        ],
        items: [
          '**Shell / CI:** `export COQUI_TOS_AGREED=1` vor dem Ausführen Ihres Skripts.',
          '**Docker:** Fügen Sie `ENV COQUI_TOS_AGREED=1` zu Ihrem Dockerfile hinzu oder übergeben Sie `-e COQUI_TOS_AGREED=1` an `docker run`.',
          '**Python (vor dem Laden des Modells setzen):** `import os; os.environ["COQUI_TOS_AGREED"] = "1"` — muss vor der Instanziierung des XTTS-Modells durch `TTS(...)` laufen.',
          '**Was es bewirkt:** Es hält die nicht-interaktive Zustimmung zur CPML fest, sodass das Laden des Modells nicht an einer `y/n`-Eingabeaufforderung blockiert. Es ist keine kommerzielle Lizenz und hebt die nicht-kommerzielle Beschränkung nicht auf.',
        ],
        codeBlock: `# 1) Shell / CI — die CPML einmal für die Session akzeptieren
export COQUI_TOS_AGREED=1

# 2) Dockerfile — Zustimmung in das Image einbacken
# ENV COQUI_TOS_AGREED=1

# 3) Python — vor der Erstellung des Modells setzen
import os
os.environ["COQUI_TOS_AGREED"] = "1"   # muss VOR dem TTS()-Aufruf unten gesetzt sein

from TTS.api import TTS
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")
# Das Modell lädt nun ohne die interaktive Lizenz-Eingabeaufforderung`,
        codeLanguage: 'python',
        callouts: [
          { type: 'warning', text: 'COQUI_TOS_AGREED=1 unterdrückt nur die interaktive Eingabeaufforderung — es ist Ihre Zustimmung zur CPML, die eine nicht-kommerzielle Lizenz bleibt. Es gewährt keine kommerziellen Rechte an XTTS v2.' },
        ],
      },
      localVsCloud: {
        id: 'local-vs-cloud',
        title: 'Lokales TTS im Vergleich zu ElevenLabs und Cloud-TTS',
        content: 'Cloud-Dienste wie ElevenLabs, Google Text-to-Speech und Azure Speech können weiterhin besser klingen. Dieser Abschnitt zeigt, wo lokale Engines mithalten und wo die Cloud noch hilft.',
        items: [
          '**Qualität:** Kommerzielle Dienste können gleichmäßiger und ausdrucksstärker klingen. Vergleichen Sie mit eigenem Text.',
          '**Latenz:** Lokale Synthese spart den Netzwerk-Umweg; die Zeit hängt von der Hardware ab.',
          '**Kosten:** Cloud-Dienste rechnen per Abo oder Nutzung ab; lokal zahlen Sie Hardware und Strom. ElevenLabs berechnet 5–99 €/Monat nach Tarif. Lokales TTS kostet 0 € nach einmaliger Hardware.',
          '**Voice-Cloning:** Cloud und lokale Modelle klonen Stimmen; die Einwilligung ist in beiden Fällen nötig.',
          '**Datenschutz:** Vollständig lokale Synthese hält Text und Audio auf Ihrem Rechner; eine Cloud-API verarbeitet sie auf Anbieterservern.',
          '**Offline:** Lokale Engines laufen nach dem Download ohne Internet; eine Cloud-API braucht eine Verbindung.',
          '**Wann Cloud:** hochwertiges Voiceover oder viele Stimmen ohne eigene Hardware.',
          '**Wann lokal:** vertrauliche Inhalte, Embedded-Geräte, Stapelverarbeitung, Standorte ohne Netz.',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'Wie Sie wählen',
        content: 'Ein Entscheidungsdiagramm von Ihrer Anforderung zur richtigen TTS-Engine:',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Voice-Cloning: XTTS v2 oder F5-TTS (nicht kommerziell) oder Tortoise (kommerziell). CPU: Piper. Effekte: Bark. Englische Erzählstimme: StyleTTS 2.' },
          { type: 'plain-terms', text: 'Cloning privat: XTTS v2 oder F5-TTS. Cloning fürs Produkt: Tortoise. Raspberry Pi: Piper. Podcast-Effekte: Bark.' },
        ],
        items: [
          '**Voice-Cloning nötig?** → Nicht kommerziell: XTTS v2 oder F5-TTS. Kommerziell: Tortoise (Apache 2.0).',
          '**Nur CPU oder Raspberry Pi?** → Piper; alternativ Kokoro.',
          '**Lachen, Seufzer oder Effekte?** → Bark.',
          '**Natürliche englische Erzählstimme?** → StyleTTS 2.',
          '**Viele Sprachen?** → Piper (Stimmen in 50+ Sprachen), XTTS v2 (17, sprachübergreifendes Cloning).',
          '**Kommerzielles Produkt?** → Bark, Kokoro, Tortoise; Piper nach Prüfung von GPL-Pflichten und Stimmenlizenz.',
          '**Geklonte Stimme im Produkt?** → Tortoise oder StyleTTS 2 mit dessen Offenlegungs- bzw. Zustimmungsbedingung.',
          '**Stimme per Text beschreiben?** → [Parler-TTS](https://github.com/huggingface/parler-tts) (Apache 2.0).',
          '**Sprachassistent bauen?** → Piper für die Ausgabe; siehe [lokalen Sprachassistenten bauen](/de/power-local-llm/build-local-voice-assistant-2026).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wie viel Referenz-Audio benötige ich für Voice-Cloning mit XTTS v2?',
            a: 'Die Modellkarte von XTTS v2 nennt einen 6-Sekunden-Clip, die Coqui-TTS-Dokumentation Cloning ab 3 Sekunden. Nehmen Sie eine saubere Aufnahme einer Person ohne Musik und Störgeräusche und testen Sie bei schwachem Ergebnis einen längeren Clip.',
          },
          {
            q: 'Kann ich Piper TTS in einem kommerziellen Produkt verwenden?',
            a: 'Ja, mit Bedingungen. Die Engine steht unter GPL-3.0-or-later, bei Weitergabe gelten GPL-Pflichten. Stimmen sind separat lizenziert: Lesen Sie jede MODEL_CARD samt Basisstimme. Das Projekt vergibt keine Lizenz für Stimmmodelle.',
          },
          {
            q: 'Muss ich bei lokalen TTS-Engines die DSGVO beachten?',
            a: 'Ja, sobald Text oder Stimmaufnahmen Personenbezug haben. Lokale Verarbeitung vermeidet die Übermittlung an einen Cloud-Anbieter, ersetzt aber nicht Rechtsgrundlage, Löschfristen und Schutz gespeicherter Dateien. Keine Rechtsberatung.',
          },
          {
            q: 'Ist lokale TTS für den deutschen Mittelstand geeignet?',
            a: 'Oft ja, etwa für Ansagen, Vorlesefunktionen oder interne Assistenten. Prüfen Sie Lizenz, Qualität in Ihrer Sprache, Betrieb und Datenschutz im Einzelfall; XTTS v2 scheidet für kommerzielle Zwecke aus.',
          },
          {
            q: 'Darf ich XTTS v2 kommerziell nutzen?',
            a: 'Nein. Die CPML erlaubt nur die nicht-kommerzielle Nutzung von Modell und Ausgaben. Coqui Inc schloss im Januar 2024, und wir haben niemanden gefunden, der kommerzielle Lizenzen verkauft. Keine Rechtsberatung. XTTS v2 wird unter der Coqui Public Model License (CPML) veröffentlicht, die persönliche, Forschungs- und Hobby-Nutzung des Modells und seiner Audio-Ausgaben erlaubt, aber die kommerzielle Nutzung untersagt — jedes kostenpflichtige Produkt, SaaS, werbefinanzierte Inhalte oder Auftragsarbeit.',
          },
          {
            q: 'Wie akzeptiere ich die Coqui-CPML-Lizenz nicht-interaktiv (Docker / CI)?',
            a: 'Setzen Sie die Umgebungsvariable COQUI_TOS_AGREED auf 1. Die Coqui-/XTTS-Bibliothek gibt normalerweise die CPML aus und wartet, bis Sie „y" eingeben, was in Docker-Builds, CI und Headless-Servern blockiert. Das Setzen von COQUI_TOS_AGREED=1 hält Ihre Zustimmung fest, sodass das Modell ohne die Eingabeaufforderung lädt. Verwenden Sie `export COQUI_TOS_AGREED=1` in einer Shell oder einem CI-Schritt, `ENV COQUI_TOS_AGREED=1` in einem Dockerfile oder `os.environ["COQUI_TOS_AGREED"] = "1"` in Python vor dem TTS()-Aufruf. Es unterdrückt nur die Eingabeaufforderung — es ist Ihre Zustimmung zur CPML und gewährt keine kommerziellen Rechte.',
          },
          {
            q: 'Wie viele Stimmen und Sprachen unterstützt XTTS v2?',
            a: 'XTTS v2 hat keinen festen Katalog benannter Stimmen — es ist ein Cloning-Modell, Sie liefern also einen 6-Sekunden-Referenzclip, und es reproduziert diesen Sprecher (das Repo liefert außerdem einige eingebaute Speaker-Presets für schnelle Tests). Es generiert Sprache in 17 Sprachen: Englisch, Spanisch, Französisch, Deutsch, Italienisch, Portugiesisch, Polnisch, Türkisch, Russisch, Niederländisch, Tschechisch, Arabisch, Chinesisch (zh-cn), Japanisch, Ungarisch, Koreanisch und Hindi. Das Cloning ist sprachübergreifend: Klonen Sie eine Stimme einmal und generieren Sie sie in jeder der 17 Sprachen.',
          },
          {
            q: 'Kokoro oder Piper: Welche leichte CPU-TTS passt?',
            a: 'Kokoro hat Apache-2.0-Gewichte und ein kleines 82M-Modell. Piper bietet Stimmen in mehr als 50 Sprachen, hat aber eine GPL-3.0-Engine und Lizenzen je Stimme. Vergleichen Sie die Stimmen Ihrer Sprache. Für einen Raspberry Pi oder einen immer-aktiven Assistenten: Piper; für ein Desktop-/Server-Vorlesen, bei dem Qualität wichtiger ist als Millisekunden: Kokoro.',
          },
          {
            q: 'Unterstützt XTTS v2 Litauisch?',
            a: 'Nein. XTTS v2 unterstützt genau 17 Sprachen: Englisch, Spanisch, Französisch, Deutsch, Italienisch, Portugiesisch, Polnisch, Türkisch, Russisch, Niederländisch, Tschechisch, Arabisch, Chinesisch (zh-cn), Japanisch, Ungarisch, Koreanisch und Hindi. Litauisch steht nicht auf dieser Liste, und es gibt keine offizielle Roadmap dafür. Für litauische Sprachsynthese bietet Piper (GPL-3.0-or-later) ein litauisches Voice-Pack im Voices-Repository — prüfen Sie die aktuelle Verfügbarkeit in der Piper-Voices-Liste auf Hugging Face, da die Abdeckung dort community-basiert ist und sich ändert.',
          },
          {
            q: 'Unterstützt XTTS v2 Kasachisch?',
            a: 'Nein. XTTS v2 unterstützt genau 17 Sprachen: Englisch, Spanisch, Französisch, Deutsch, Italienisch, Portugiesisch, Polnisch, Türkisch, Russisch, Niederländisch, Tschechisch, Arabisch, Chinesisch (zh-cn), Japanisch, Ungarisch, Koreanisch und Hindi. Kasachisch steht nicht auf dieser Liste, und es gibt keine offizielle Roadmap dafür. Für kasachische Sprachsynthese prüfen Sie das Piper (GPL-3.0-or-later) Voices-Repository auf Hugging Face für aktuelle, community-basierte Abdeckung — die Verfügbarkeit ändert sich mit der Zeit.',
          },
          {
            q: 'Unterstützt XTTS v2 Ukrainisch?',
            a: 'Nein. XTTS v2 unterstützt genau 17 Sprachen: Englisch, Spanisch, Französisch, Deutsch, Italienisch, Portugiesisch, Polnisch, Türkisch, Russisch, Niederländisch, Tschechisch, Arabisch, Chinesisch (zh-cn), Japanisch, Ungarisch, Koreanisch und Hindi. Ukrainisch steht nicht auf dieser Liste, und es gibt keine offizielle Roadmap dafür. Für ukrainische Sprachsynthese prüfen Sie das Piper (GPL-3.0-or-later) Voices-Repository auf Hugging Face für aktuelle, community-basierte Abdeckung — die Verfügbarkeit ändert sich mit der Zeit.',
          },
          {
            q: 'Ist Coqui STT dasselbe wie Coqui TTS oder XTTS v2?',
            a: 'Nein, das sind getrennte Projekte. Coqui STT ist eine Spracherkennungs-Engine, die aus Mozilla DeepSpeech hervorging; laut README wird sie nicht mehr aktiv gepflegt. Coqui TTS (Toolkit, MPL 2.0) und XTTS v2 (Modell, CPML) sind etwas anderes. Für lokale Spracherkennung eignen sich heute Whisper.cpp oder faster-whisper; siehe unseren [Vergleich lokaler Sprache-zu-Text-Engines](/de/power-local-llm/local-whisper-stt-comparison).',
          },
          {
            q: 'Was ist die Coqui Public Model License (CPML) und was erlaubt sie?',
            a: 'Die CPML ist die Lizenz der XTTS-v2-Gewichte. Sie erlaubt nur die nicht-kommerzielle Nutzung von Modell und Ausgaben, etwa private Projekte, Forschung sowie Tests und Evaluierung durch Unternehmen. Umsatzbringende Nutzung ist ausgeschlossen. Keine Rechtsberatung.',
          },
          {
            q: 'Darf ich F5-TTS kommerziell nutzen?',
            a: 'Der Code ist MIT, die veröffentlichten Gewichte sind aber wegen der Emilia-Trainingsdaten CC-BY-NC und damit nicht kommerziell. Ein selbst auf passend lizenzierten Daten trainiertes Modell ist ein anderer Fall; lassen Sie sich beraten.',
          },
          {
            q: 'Wird Coqui TTS nach der Schließung der Firma noch gepflegt?',
            a: 'Ja, im Idiap-Fork [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS), veröffentlicht als `coqui-tts`. Das ursprüngliche Repository ist inaktiv.',
          },
          {
            q: 'Welche lokale TTS-Engine unterstützt die meisten Sprachen?',
            a: 'In der Breite bietet Piper Stimmen in mehr als 50 Sprachen. Eine Stimme sprachübergreifend klonen kann XTTS v2 in 17 Sprachen. Das Coqui-Toolkit führt zudem Fairseq-Modelle in rund 1.100 Sprachen aus.',
          },
          {
            q: 'Kann Bark Musik erzeugen?',
            a: 'Bark kann mit Tags wie `[music]` kurze Musik- oder Gesangsschnipsel erzeugen. Es ist kein Musikgenerator, und die Ergebnisse schwanken.',
          },
          {
            q: 'Was ist die beste kostenlose lokale TTS für Voice-Cloning?',
            a: 'Für nicht-kommerzielle Projekte lohnen XTTS v2 und F5-TTS. Kommerziell klont Tortoise (Apache 2.0) Stimmen; StyleTTS 2 ebenfalls, unter seiner Offenlegungs- bzw. Zustimmungsbedingung.',
          },
          {
            q: 'Läuft XTTS v2 auf einem Mac mit Apple Silicon?',
            a: 'Ja, meist auf der CPU und damit langsamer als auf einer NVIDIA-GPU. Testen Sie mit eigenem Text, bevor Sie Echtzeit einplanen.',
          },
          {
            q: 'Welche lokale TTS klingt am menschlichsten?',
            a: 'Ein neutrales Ranking gibt es nicht. Die StyleTTS-2-Autoren berichten menschenähnliche Ergebnisse für Englisch; für geklonte Stimmen kommen XTTS v2 und F5-TTS infrage. Hören Sie Proben mit eigenem Text.',
          },
          {
            q: 'Wo kann ich XTTS v2 herunterladen und eine Demo testen?',
            a: 'Die Modelldateien liegen unter [huggingface.co/coqui/XTTS-v2](https://huggingface.co/coqui/XTTS-v2), `coqui-tts` lädt sie beim ersten Start. Eine [Demo](https://huggingface.co/spaces/coqui/xtts) läuft im Browser; dort hochgeladenes Audio verlässt Ihren Rechner.',
          },
          {
            q: 'Unterstützt XTTS v2 Deutsch?',
            a: 'Ja. Deutsch (`de`) ist eine der 17 Sprachen, auch beim Cloning aus einer Referenz in anderer Sprache. Die nicht-kommerzielle CPML gilt auch für deutsche Ausgaben.',
          },
          {
            q: 'Welche Lizenzwege gibt es, um TTS in ein Verbrauchergerät einzubauen?',
            a: 'Prüfen Sie freizügige Gewichte wie Kokoro (Apache 2.0) oder Piper mit GPL-Pflichten und einer Stimme, deren Lizenzkette kommerzielle Nutzung erlaubt. XTTS-v2- und F5-TTS-Gewichte sind nicht kommerziell. Beachten Sie auch den Phonemizer (espeak-ng ist GPL) und holen Sie Rechtsrat ein.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Piper (piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — Piper-Engine, Installation und Dokumentation',
          '[Piper LICENSING.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) — Lizenzen je Piper-Stimme',
          '[Piper COMMERCIAL_USE.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — Kommerziell nutzbare Piper-Stimmen',
          '[piper-voices (Hugging Face)](https://huggingface.co/rhasspy/piper-voices) — Stimmdateien von Piper',
          '[Piper samples](https://rhasspy.github.io/piper-samples/) — Hörproben von Piper',
          '[coqui-ai-TTS (Idiap)](https://github.com/idiap/coqui-ai-TTS) — Gepflegter Coqui-TTS-Fork',
          '[XTTS docs](https://coqui-tts.readthedocs.io/en/latest/models/xtts.html) — XTTS-Dokumentation',
          '[XTTS-v2 (Hugging Face)](https://huggingface.co/coqui/XTTS-v2) — XTTS-v2-Modelldateien',
          '[XTTS-v2 LICENSE.txt (CPML)](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — Vollständiger CPML-Text',
          '[F5-TTS](https://github.com/SWivid/F5-TTS) — F5-TTS-Code und Lizenzhinweis',
          '[Bark](https://github.com/suno-ai/bark) — Bark-Code und Hinweise',
          '[StyleTTS 2](https://github.com/yl4579/StyleTTS2) — StyleTTS-2-Code und Modellbedingungen',
          '[Kokoro](https://github.com/hexgrad/kokoro) — Kokoro-Code und Gewichte',
          '[Tortoise TTS](https://github.com/neonbjb/tortoise-tts) — Tortoise-TTS-Code, Apache 2.0',
        ],
      },
      countrySpecific: {
        id: 'country-specific-de',
        title: 'TTS in Deutschland: DSGVO-konforme Sprachsynthese und deutsche Modelle',
        content: [
          'Im deutschsprachigen Markt ist Datenschutz oft der Hauptgrund, lokale TTS-Engines in Betracht zu ziehen: Sprachsynthese für Kundenservice, Barrierefreiheit oder Content-Produktion muss nach der DSGVO keine Audio-Rohdaten an externe Server übermitteln, wenn sie komplett offline läuft.',
          'Piper verarbeitet Text offline, ohne ihn an einen externen Server zu senden. Das kann die Dokumentation gegenüber Cloud-APIs vereinfachen; ob eine Implementierung DSGVO-konform ist, hängt von der gesamten Verarbeitungskette ab und ist im Einzelfall zu prüfen. Dies ist keine Rechtsberatung.',
        ],
        items: [
          '**Piper-Stimmen für Deutsch:** unter anderem `de_DE-thorsten-medium` (Datensatz CC0, laut Projekt in der Liste zur kommerziellen Nutzung). Prüfen Sie die `MODEL_CARD` Ihrer Kopie.',
          '**XTTS v2 für Deutsch:** Deutsch wird mit Zero-Shot-Cloning unterstützt, aber nur nicht kommerziell (CPML). Rechnen Sie mit etwa 4–6 GB GPU-Speicher. Nützlich ist das für private Hörbuch-Projekte und barrierefreie Dokumente.',
          '**Datenschutz bei Stimmen:** Stimmaufnahmen sind personenbezogene Daten; dienen sie der eindeutigen Identifizierung, greift zusätzlich Art. 9 DSGVO. Holen Sie eine Einwilligung ein und lassen Sie den Fall prüfen.',
          '**Offene deutsche Stimmdaten:** Das [Thorsten-Voice-Projekt](https://github.com/thorstenMueller/Thorsten-Voice) stellt Aufnahmen bereit; die Piper-Stimme nennt CC0.',
          '**Österreich und Schweiz:** Die Stimmen sprechen Standarddeutsch; für Dialekte prüfen Sie die Stimmenliste und testen selbst.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Coqui TTS im Test](/de/power-local-llm/coqui-tts-review) — ein dedizierter Test des in diesem Leitfaden behandelten Coqui-TTS-Toolkits, einschließlich seines Pflegestatus nach der Schließung von Coqui AI.',
          '[XTTS v2 im Test](/de/power-local-llm/xtts-v2-review) — ein dedizierter Test des XTTS-v2-Modells selbst, mit echten Nutzungsbefehlen und seiner nicht-kommerziellen CPML-Lizenz.',
          '[Bark im Test](/de/power-local-llm/bark-tts-review) — ein dedizierter Test von Sunos MIT-lizenziertem generativem Audio-Modell, das Lachen und andere nicht-sprachliche Laute hinzufügt, aber kein Voice-Cloning unterstützt.',
          '[StyleTTS 2 im Test](/de/power-local-llm/styletts-2-review) — ein dedizierter Test von Columbia Universitys MIT-lizenziertem, Style-Diffusion-Sprachmodell, einschließlich seiner README-Offenlegungsbedingung und seines Wartungsstatus.',
          '[Vollständig offlinetem Sprach-Assistenten bauen 2026](/de/power-local-llm/build-local-voice-assistant-2026) — Verwenden Sie Piper oder Coqui TTS als Ausgabeschicht einer vollständigen Whisper + LLM + TTS-Pipeline.',
          '[Lokale Sprache-zu-Text 2026: Whisper.cpp vs faster-whisper](/de/power-local-llm/local-whisper-stt-comparison) — Die Eingabeseite einer Sprach-Pipeline.',
          '[Lokale multimodale KI-Pipeline 2026](/de/power-local-llm/local-multimodal-pipeline-voice-vision-text) — TTS als Sprach-Ausgabeschicht eines vollständigen multimodalen Stacks integrieren.',
          '[Beste Budget-GPUs für lokale LLMs](/de/local-llms/best-budget-gpus-local-llm) — GPU-Auswahl für den Betrieb von XTTS v2, F5-TTS, Bark oder StyleTTS 2.',
          '[Beste KI-Sprachsynthese für Content-Creator](/de/prompt-bites/best-ai-text-to-speech-for-content-creators) — Piper vs Coqui XTTS vs ElevenLabs Local: Sprachqualität und Latenzvergleich.',
        ],
      },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-12',
    lastFactChecked: '2026-12-12',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: 'Licences TTS local et clonage vocal 2026 : quels moteurs autorisent l\'usage commercial (Piper, XTTS v2, F5-TTS, Coqui)',
    seoTitle: 'Licence officielle XTTS v2 (CPML) : usage commercial 2026',
    intro:
      'Pouvez-vous utiliser un moteur de synthèse vocale local dans un produit commercial ? Cela dépend de la licence du code et, séparément, de celle des poids et des voix. Piper est sous GPL-3.0-or-later (pas MIT) et chaque voix Piper a sa propre licence. Bark est sous MIT, Kokoro et Tortoise sous Apache 2.0, la boîte à outils Coqui TTS sous MPL 2.0. Le code de StyleTTS 2 est MIT, mais ses modèles pré-entraînés imposent une condition de divulgation. XTTS v2 (Coqui Public Model License, CPML) et les poids publiés de F5-TTS (CC-BY-NC) sont non commerciaux. Ce guide donne la licence par moteur, explique la variable COQUI_TOS_AGREED pour Docker et CI et compare le matériel et le clonage vocal. Référence factuelle, pas un avis juridique ; lisez chaque licence avant tout usage commercial.',
    metaDescription:
      'Texte officiel de la licence CPML pour XTTS v2 (non commerciale), lié depuis Hugging Face. Piper=GPL-3.0-or-later, F5-TTS=CC-BY-NC. Tableau des licences, comparatif VRAM.',
    heroImage: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-fr.webp',
    twitterDescription:
      'Licences TTS locales : XTTS v2 (CPML) et les poids F5-TTS (CC-BY-NC) sont non commerciaux. Moteur Piper sous GPL-3.0-or-later, voix sous licences propres. Bark MIT, Kokoro et Tortoise Apache 2.0.',
    readTime: '14 min de lecture',
    educationalLevel: 'Intermediate',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Piper convient au CPU et à l\'embarqué.** Il fonctionne sans GPU et propose des voix dans plus de 50 langues. Le moteur est sous GPL-3.0-or-later (auparavant MIT) et chaque voix a sa licence.',
          '**XTTS v2 clone une voix à partir d\'un court extrait en 17 langues, mais reste non commercial (CPML).** Prévoyez environ 4 à 6 Go de mémoire GPU. En Docker/CI, acceptez la CPML avec `COQUI_TOS_AGREED=1`.',
          '**F5-TTS est une alternative à flow matching pour le clonage zero-shot.** Le code est MIT ; les poids publiés sont CC-BY-NC, donc non commerciaux.',
          '**Coqui TTS est une boîte à outils avec de nombreux types de modèles (MPL 2.0).** L\'entreprise a fermé en janvier 2024 ; le fork d\'Idiap la poursuit. Chaque modèle garde sa licence. Il supporte plusieurs backends (Tacotron2, VITS, XTTS), le clonage vocal et 20+ langues sous licence MPL 2.0.',
          '**Bark génère aussi des sons non verbaux** comme des rires, des soupirs et des effets simples. Le résultat varie d\'une exécution à l\'autre. Licence : MIT.',
          '**StyleTTS 2 vise un anglais naturel.** Ses auteurs rapportent une qualité de niveau humain dans leurs tests d\'écoute. Code MIT ; les modèles pré-entraînés demandent de signaler la voix synthétique sauf accord de la personne.',
          '**Usage commercial :** Bark, Kokoro et Tortoise sont permissifs. Piper, StyleTTS 2 et la boîte à outils Coqui posent des conditions. XTTS v2 et les poids F5-TTS sont non commerciaux. Référence factuelle, pas un avis juridique.',
          '**Les services cloud comme ElevenLabs peuvent encore mieux sonner.** Le TTS local se justifie quand la confidentialité, les coûts récurrents ou le hors ligne comptent davantage.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Points clés',
        items: [
          '**Léger et adapté au CPU :** Piper ; Kokoro en seconde option.',
          '**Clonage multilingue :** XTTS v2, 17 langues (non commercial).',
          '**Clonage zero-shot :** F5-TTS (poids publiés non commerciaux).',
          '**Boîte à outils :** Coqui TTS, maintenue sous le fork `coqui-tts`.',
          '**Sons non verbaux :** Bark.',
          '**Narration anglaise :** StyleTTS 2.',
          '**Usage commercial :** Bark (MIT), Kokoro et Tortoise (Apache 2.0) ; Piper (GPL) et StyleTTS 2 sous conditions. **Non commercial :** XTTS v2, poids F5-TTS.',
          '**Voix et langues XTTS v2 :** vous fournissez un extrait de référence ; des locuteurs intégrés existent aussi. Langues : en, es, fr, de, it, pt, pl, tr, ru, nl, cs, ar, zh-cn, ja, hu, ko, hi.',
          '**Matériel pour XTTS v2 :** environ 4 à 6 Go de mémoire GPU comme repère ; sur CPU, c\'est bien plus lent.',
          '**CPML en CI/Docker :** `export COQUI_TOS_AGREED=1`.',
          '**Mémoire GPU indicative :** Piper aucune ; Kokoro non requise ; StyleTTS 2 2–4 Go ; F5-TTS 3–5 Go ; XTTS v2 4–6 Go ; Tortoise environ 4 Go ; Bark 8 Go (petits modèles) à 12 Go (complets).',
        ],
      },
      whyLocalTTS: {
        id: 'why-local-tts',
        title: 'Pourquoi le TTS local est important',
        content: 'Les services TTS cloud (ElevenLabs, Google TTS, Amazon Polly, Azure Speech) sont pratiques, mais facturent souvent au caractère ou par abonnement, traitent votre texte sur les serveurs du fournisseur et exigent une connexion. Un TTS entièrement local évite ces trois points.',
        items: [
          '**Confidentialité :** Votre contenu textuel ne quitte jamais votre machine. Essentiel pour la dictée médicale, les résumés juridiques, la narration de journaux privés ou la lecture à voix haute de documents confidentiels.',
          '**Coût :** le TTS cloud est en général facturé au caractère ou par abonnement. En local, vous payez le matériel et l\'électricité.',
          '**Latence :** pas d\'aller-retour réseau ; le délai dépend du matériel et du modèle. Piper est conçu pour une synthèse locale rapide.',
          '**Personnalisation :** le clonage vocal (XTTS v2, F5-TTS, Tortoise) crée une voix à partir d\'un court enregistrement. Ne clonez qu\'avec autorisation et vérifiez la licence du modèle.',
          '**Fonctionnement hors ligne :** Fonctionne dans les avions, dans les installations sécurisées, dans les zones éloignées sans internet. Interface vocale embarquée pour bornes et appareils.',
          '**Maison connectée :** Piper est un choix courant pour les interfaces vocales locales et ne demande pas de GPU. Pour un assistant hors ligne relié à Home Assistant, voir [assistant vocal local pour la maison connectée →](/fr/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tableau de comparaison',
        content: 'Tous les moteurs côte à côte : clonage, langues, matériel et licence.',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-fr.webp',
          imageCaption: 'Mémoire GPU approximative : Piper tourne sur CPU ; Bark demande environ 2 à 12 Go selon les réglages, Tortoise environ 4 Go.',
snippetBlocks: [
          { type: 'one-sentence', text: 'Piper et Kokoro tournent sur CPU ; XTTS v2 et F5-TTS clonent des voix mais leurs poids sont non commerciaux ; Bark ajoute rires et effets ; StyleTTS 2 vise la narration anglaise.' },
          { type: 'plain-terms', text: 'Piper pour la synthèse hors ligne simple, XTTS v2 ou F5-TTS pour le clonage non commercial, Tortoise pour le clonage commercial, Bark pour les effets.' },
        ],
        note: 'Vitesse et qualité sont des indications relatives, pas des benchmarks. La mémoire GPU est approximative.',
        columns: [
          'Outil',
          'Qualité',
          'Vitesse',
          'Clonage vocal',
          'Multilingue',
          'VRAM',
          'Licence',
        ],
        rows: [
          { 'Outil': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', 'Qualité': 'Bon', 'Vitesse': 'Très rapide (CPU)', 'Clonage vocal': 'Non', 'Multilingue': 'Oui (50+ langues)', 'VRAM': 'CPU uniquement', 'Licence': 'GPL-3.0' },
          { 'Outil': '[Kokoro](https://github.com/hexgrad/kokoro)', 'Qualité': 'Très bon', 'Vitesse': 'Rapide (CPU)', 'Clonage vocal': 'Non', 'Multilingue': '8 langues', 'VRAM': 'CPU / 1–2 Go', 'Licence': 'Apache 2.0' },
          { 'Outil': '[Coqui TTS](https://github.com/idiap/coqui-ai-TTS)', 'Qualité': 'Très bon', 'Vitesse': 'Moyen', 'Clonage vocal': 'Oui (selon modèle)', 'Multilingue': 'Oui (20+ langues)', 'VRAM': '2–4 Go', 'Licence': 'MPL 2.0 (code)' },
          { 'Outil': '[XTTS v2](https://huggingface.co/coqui/XTTS-v2)', 'Qualité': 'Excellent', 'Vitesse': 'Lent', 'Clonage vocal': 'Oui', 'Multilingue': 'Oui (17 langues)', 'VRAM': '4–6 Go', 'Licence': 'CPML (non commercial)' },
          { 'Outil': '[F5-TTS](https://github.com/SWivid/F5-TTS)', 'Qualité': 'Excellent', 'Vitesse': 'Moyen-rapide', 'Clonage vocal': 'Oui (zéro-shot)', 'Multilingue': 'Oui (multilingue)', 'VRAM': '3–5 Go', 'Licence': 'CC-BY-NC (poids)' },
          { 'Outil': '[Bark](https://github.com/suno-ai/bark)', 'Qualité': 'Unique / variable', 'Vitesse': 'Lent', 'Clonage vocal': 'Limité', 'Multilingue': 'Oui (multilingue)', 'VRAM': '2–12 Go', 'Licence': 'MIT' },
          { 'Outil': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', 'Qualité': 'Excellent (anglais)', 'Vitesse': 'Moyen', 'Clonage vocal': 'Oui (zero-shot)', 'Multilingue': 'Anglais principalement', 'VRAM': '2–4 Go', 'Licence': 'MIT (code)' },
          { 'Outil': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', 'Qualité': 'Excellent', 'Vitesse': 'Lent', 'Clonage vocal': 'Oui', 'Multilingue': 'Anglais principalement', 'VRAM': 'environ 4 Go', 'Licence': 'Apache 2.0' },
        ],
      },
      latencyTable: {
        id: 'latency-table',
        title: 'Délai avant le premier son : à quoi s\'attendre',
        content: 'Il n\'existe pas de benchmark de latence commun à ces moteurs ; le tableau ne donne donc aucune milliseconde. Mesurez sur votre matériel, modèle chargé.',
        columns: [
          'Moteur',
          'Sans GPU',
          'À quoi s\'attendre',
        ],
        rows: [
          { 'Moteur': 'Piper', 'Sans GPU': 'Oui', 'À quoi s\'attendre': 'Conçu pour la synthèse locale rapide ; gardez le modèle chargé' },
          { 'Moteur': 'Kokoro', 'Sans GPU': 'Oui', 'À quoi s\'attendre': 'Petit modèle de 82M, léger' },
          { 'Moteur': 'F5-TTS', 'Sans GPU': 'Possible, lent', 'À quoi s\'attendre': 'GPU conseillé' },
          { 'Moteur': 'XTTS v2', 'Sans GPU': 'Possible, lent', 'À quoi s\'attendre': 'Le streaming réduit l\'attente' },
          { 'Moteur': 'Bark', 'Sans GPU': 'Possible, très lent', 'À quoi s\'attendre': 'Génère des clips entiers' },
          { 'Moteur': 'StyleTTS 2', 'Sans GPU': 'Possible, plus lent', 'À quoi s\'attendre': 'Un GPU aide' },
        ],
      },
      piperDeep: {
        id: 'piper',
        title: 'Piper TTS — Synthèse locale légère',
        content: '**Piper est un moteur neuronal de synthèse vocale local et rapide, désormais sous l\'égide de l\'Open Home Foundation.** Il exécute des voix ONNX avec la phonémisation espeak-ng et tourne sans GPU sur un Raspberry Pi. La branche actuelle est la 1.9 (1.9.1 à la rédaction) ; la fondation cherche des mainteneurs.',
        items: [
          '**Architecture :** voix basées sur VITS avec ONNX Runtime ; accélération GPU facultative avec `--cuda`.',
          '**Installation :** `pip install piper-tts` (Python 3.9 ou plus récent). Depuis la 1.9.0, le paquet Python s\'appelle `piper_tts` ; l\'ancien `import piper` est obsolète et disparaîtra en 2.0.',
          '**Utilisation :** `python3 -m piper_tts.download_voices fr_FR-siwis-medium`, puis `python3 -m piper_tts -m fr_FR-siwis-medium -f test.wav -- \'Bonjour à tous.\'`',
          '**Voix :** plus de 50 langues dans la [liste des voix](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md), souvent plusieurs par langue.',
          '**Licences des voix :** elles diffèrent d\'une voix à l\'autre. Lisez la `MODEL_CARD`, y compris celle de la voix de base. La [liste d\'usage commercial](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) cite les voix dont la chaîne d\'entraînement le permet ; beaucoup de voix issues de `lessac` n\'y figurent pas.',
          '**Matériel :** un CPU suffit, y compris Apple Silicon et Raspberry Pi. Pour des requêtes répétées, utilisez le serveur web intégré.',
          '**Écouter des exemples :** [échantillons Piper](https://rhasspy.github.io/piper-samples/)',
          '**Idéal pour :** assistants domestiques, bornes, voix embarquée et lecture privée.',
          '**Limite :** pas de clonage à partir d\'un court extrait ; une nouvelle voix s\'entraîne. La qualité est « bonne » — naturelle mais clairement synthétique par rapport à XTTS v2 ou StyleTTS 2.',
          '**Licence du moteur :** GPL-3.0-or-later (le dépôt archivé [rhasspy/piper](https://github.com/rhasspy/piper) était sous MIT). Si vous distribuez Piper ou un logiciel qui l\'intègre, les obligations GPL s\'appliquent ; vérifiez-les pour votre produit. Développement : [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl).',
          '**Kokoro comme alternative :** [Kokoro](https://github.com/hexgrad/kokoro) est un modèle ouvert de 82 millions de paramètres sous Apache 2.0, sans grosse carte graphique. Comparez les deux avec vos textes. Si la qualité de Piper ne répond pas à vos besoins mais que vous ne pouvez pas vous permettre la VRAM GPU, [Kokoro](https://github.com/hexgrad/kokoro) vaut la peine d\'être testé.',
        ],
      },
      coquiDeep: {
        id: 'coqui',
        title: 'Coqui TTS — Boîte à outils open source',
        content: '**Coqui TTS est une boîte à outils Python de synthèse vocale avec plusieurs architectures, clonage et conversion de voix.** L\'entreprise Coqui a fermé en janvier 2024. Le fork de l\'institut Idiap, publié sous `coqui-tts`, poursuit le développement. Le toolkit supporte les backends Tacotron2, VITS et XTTS.',
        items: [
          '**Installation :** installez PyTorch pour votre matériel, puis `pip install coqui-tts` (Python 3.10–3.14). L\'ancien paquet `TTS` n\'est plus mis à jour. L\'ancien paquet `TTS` sur PyPI n\'est plus mis à jour ; `coqui-tts` est le paquet du fork activement maintenu (même CLI `tts` et même import `from TTS.api import TTS`). Les modèles se téléchargent automatiquement à la première utilisation.',
          '**Clonage vocal :** `tts --text "Bonjour" --model_name tts_models/multilingual/multi-dataset/xtts_v2 --speaker_wav sample.wav --language_idx fr --out_path output.wav` (XTTS v2, non commercial).',
          '**Modèles :** XTTS v2 (CPML), YourTTS (CC BY-NC-ND 4.0), modèles VITS comme VCTK (voix prédéfinies, pas de clonage de votre extrait) et conversion de voix comme OpenVoice v2 (indiqué MIT).',
          '**Langues :** voir `tts --list_models` ; s\'ajoutent des modèles Fairseq dans environ 1 100 langues.',
          '**Matériel :** les petits modèles VITS demandent peu de mémoire, XTTS v2 environ 4 à 6 Go de mémoire GPU.',
          '**Statut :** le dépôt d\'origine [`coqui-ai/TTS`](https://github.com/coqui-ai/TTS) est inactif ; [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS) est maintenu.',
          '**Licence :** code de la boîte à outils sous MPL 2.0 : usage commercial autorisé, les modifications des fichiers MPL doivent rester disponibles en source. Chaque modèle a sa licence.',
          '**Idéal pour :** les développeurs qui veulent une seule API Python pour de nombreux modèles.',
          '**Écouter des exemples :** [démo XTTS](https://huggingface.co/spaces/coqui/xtts).',
        ],
      },
      xttsDeep: {
        id: 'xtts',
        title: 'XTTS v2 — Clonage vocal multilingue',
        content: '**XTTS v2 est le modèle multilingue de clonage vocal de Coqui.** Il clone une voix à partir d\'un court extrait et la fait parler en 17 langues, y compris dans une langue que la personne n\'a pas enregistrée.',
        items: [
          '**Architecture :** modèle autorégressif de type GPT, inspiré de Tortoise et conditionné par l\'audio de référence.',
          '**Clonage vocal :** la fiche du modèle indique un extrait de 6 secondes ; un enregistrement propre à une seule voix fonctionne mieux.',
          '**Clonage multilingue :** clonez dans une langue, générez dans une autre.',
          '**Langues (17) :** anglais, espagnol, français, allemand, italien, portugais, polonais, turc, russe, néerlandais, tchèque, arabe, chinois (zh-cn), japonais, hongrois, coréen et hindi.',
          '**Voix :** pas de catalogue fixe. Des locuteurs intégrés servent aux essais ; on fournit habituellement son propre `speaker_wav`.',
          '**Matériel :** environ 4 à 6 Go de mémoire GPU comme repère. Sur CPU, c\'est nettement plus lent.',
          '**Streaming :** la documentation de Coqui TTS annonce moins de 200 ms de latence en streaming ; le résultat dépend de votre matériel.',
          '**Téléchargement et démo :** fichiers sur [Hugging Face](https://huggingface.co/coqui/XTTS-v2) et [démo en ligne](https://huggingface.co/spaces/coqui/xtts).',
          '**Licence :** CPML, non commerciale pour le modèle et ses sorties. Voir [accepter la CPML sans interaction](#cpml-noninteractive). La CPML autorise l\'usage personnel, de recherche et de loisir du modèle **et de ses sorties audio**, mais interdit l\'usage commercial (tout produit payant, SaaS, contenu financé par la publicité ou travail client) sans accord commercial séparé.',
        ],
        codeBlock: `from TTS.api import TTS\n\n# Load XTTS v2 model\ntts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")\n\n# Clone voice from 6-second reference audio and synthesize in any of 17 languages\ntts.tts_to_file(\n    text="Bonjour, je suis votre assistant vocal.",\n    speaker_wav="reference_voice.wav",   # 6+ seconds of the target speaker\n    language="fr",                        # Output in French using the cloned voice\n    file_path="output.wav"\n)`,
        codeLanguage: 'python',
        callouts: [
          { type: 'warning', text: 'XTTS v2 et ses sorties audio relèvent de la CPML non commerciale. Coqui Inc a fermé en janvier 2024 et nous n\'avons trouvé personne qui vende des licences commerciales. Pour un clonage commercial, voyez Tortoise (Apache 2.0). Pas un avis juridique ; lisez la CPML avant tout déploiement.' },
        ],
      },
      barkDeep: {
        id: 'bark',
        title: 'Bark — Audio génératif au-delà de la parole',
        content: '**Bark (par Suno AI) est un modèle génératif texte-vers-audio qui produit de la parole, de la musique, des rires, des toussotements, des soupirs et des sons ambiants à partir de prompts textuels.** Ce n\'est pas un moteur TTS traditionnel — c\'est un modèle génératif qui interprète les prompts textuels comme des instructions de génération audio.',
        items: [
          '**Sons non verbaux :** des balises comme `[laughs]`, `[sighs]`, `[clears throat]` ou `[music]` orientent Bark vers ces sons.',
          '**Moins contrôlable qu\'un TTS classique :** le résultat varie et peut s\'écarter du texte. La qualité est inconsistante — certaines sorties sont excellentes, d\'autres ont des artefacts ou des segments incompréhensibles.',
          '**Vitesse :** selon le projet, environ temps réel sur des GPU professionnels ; les GPU anciens et les CPU sont bien plus lents.',
          '**Apple Silicon :** n\'attendez pas le temps réel ; testez sur votre Mac.',
          '**Idéal pour :** audio créatif, effets de podcast, fiction interactive.',
          '**Mémoire GPU :** environ 12 Go pour les modèles complets, environ 8 Go avec `SUNO_USE_SMALL_MODELS=True`, moins avec le déchargement.',
          '**Installation :** `pip install git+https://github.com/suno-ai/bark.git` (le projet signale que `pip install bark` installe un autre paquet).',
          '**Licence :** MIT, usage commercial autorisé.',
          '**Limite :** uniquement des voix prédéfinies ; pas de clonage personnalisé. Les « préréglages de voix » fournis avec Bark sont approximatifs — pas un vrai système de clonage vocal.',
        ],
      },
      styleTtsDeep: {
        id: 'styletts',
        title: 'StyleTTS 2 — Synthèse vocale anglaise',
        content: '**StyleTTS 2 est un modèle de synthèse à diffusion de style.** Ses auteurs rapportent qu\'il atteint ou dépasse des enregistrements humains dans leurs tests d\'écoute sur le jeu LJSpeech.',
        items: [
          '**Architecture :** diffusion de style et entraînement adversarial avec de grands modèles de parole. Échantillonnage à partir d\'une distribution apprise de styles d\'élocution plutôt que d\'un mappage déterministe du texte vers l\'audio.',
          '**Qualité :** le résultat vient de l\'étude des auteurs ; testez avec vos textes.',
          '**Idéal pour :** narration et voix off en anglais.',
          '**Installation :** clonez le dépôt GitHub, installez les dépendances et téléchargez les checkpoints. L\'inférence utilise un phonémiseur sous GPL ; voir le README.',
          '**Langues :** surtout l\'anglais ; d\'autres langues demandent un entraînement. Non recommandé pour une utilisation non-anglophone.',
          '**Clonage vocal :** le modèle LibriTTS permet une adaptation zero-shot à partir d\'un extrait.',
          '**Mémoire GPU :** environ 2 à 4 Go à titre indicatif.',
          '**Écouter des exemples :** [StyleTTS 2 sur GitHub](https://github.com/yl4579/StyleTTS2)',
          '**Licence :** code MIT. Modèles pré-entraînés : signalez que la voix est synthétique sauf autorisation de la personne.',
        ],
      },
      f5TtsDeep: {
        id: 'f5tts',
        title: 'F5-TTS — Clonage vocal zero-shot',
        content: '**F5-TTS est un modèle à flow matching avec clonage vocal zero-shot à partir d\'un court extrait.** Le projet est activement maintenu (version 1.2.0 en novembre 2026).',
        items: [
          '**Architecture :** flow matching avec un transformeur de diffusion.',
          '**Clonage vocal :** quelques secondes d\'audio de référence, sans fine-tuning.',
          '**Qualité :** comparez avec XTTS v2 sur votre voix et vos textes ; nous ne citons aucun score.',
          '**Vitesse :** dépend fortement du GPU et des réglages.',
          '**Langues :** le modèle de base vise l\'anglais et le chinois ; des modèles communautaires en ajoutent, avec leurs licences.',
          '**Apple Silicon :** un portage MLX communautaire existe, [f5-tts-mlx](https://github.com/lucasnewman/f5-tts-mlx).',
          '**Mémoire GPU :** environ 3 à 5 Go à titre indicatif.',
          '**Installation :** `pip install f5-tts` ou clonez depuis [GitHub](https://github.com/SWivid/F5-TTS).',
          '**Licence :** code MIT ; poids publiés sous CC-BY-NC à cause des données Emilia, donc non commerciaux.',
        ],
      },
      licenseBreakdown: {
        id: 'licenses',
        title: 'Licences et usage commercial — puis-je utiliser ce moteur TTS commercialement ?',
        content: 'La licence détermine ce que vous pouvez distribuer. Les licences permissives (MIT, Apache 2.0) autorisent l\'usage commercial. La GPL, la MPL et les modèles à obligation de divulgation l\'autorisent sous conditions. Les poids CPML et CC-BY-NC sont non commerciaux. Le tableau donne la licence et la réponse par moteur. Les moteurs restreints (CPML, CC-BY-NC-4.0) sont non commerciaux — les utiliser dans un produit payant, un SaaS, du contenu financé par la publicité ou du travail client nécessite un accord séparé.',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-license-matrix-hero-fr.webp',
          imageCaption: 'Licences : Bark, Kokoro, Tortoise permissifs ; Piper GPL ; XTTS v2 et poids F5-TTS non commerciaux.',
snippetBlocks: [
          { type: 'one-sentence', text: 'Pour un produit commercial, Bark (MIT), Kokoro et Tortoise (Apache 2.0) sont permissifs ; Piper (GPL), StyleTTS 2 et Coqui posent des conditions ; XTTS v2 et les poids F5-TTS sont non commerciaux.' },
          { type: 'plain-terms', text: 'Vérifiez séparément la licence du code et celle du modèle ou de la voix. XTTS v2 et les poids F5-TTS excluent l\'usage commercial.' },
        ],
        columns: ['Outil', 'Licence', 'Commercial autorisé?', 'Condition principale'],
        rows: [
          { 'Outil': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', 'Licence': 'GPL-3.0-or-later', 'Commercial autorisé?': 'Oui, sous conditions', 'Condition principale': 'Obligations GPL à la distribution ; vérifier chaque voix' },
          { 'Outil': '[Kokoro](https://github.com/hexgrad/kokoro)', 'Licence': 'Apache 2.0', 'Commercial autorisé?': 'Oui', 'Condition principale': 'Joindre la mention Apache 2.0' },
          { 'Outil': '[Coqui TTS (toolkit)](https://github.com/idiap/coqui-ai-TTS)', 'Licence': 'MPL 2.0 (code)', 'Commercial autorisé?': 'Oui, sous conditions', 'Condition principale': 'Licences des modèles variables (XTTS v2 : CPML)' },
          { 'Outil': '[XTTS v2 (modèle)](https://huggingface.co/coqui/XTTS-v2)', 'Licence': 'CPML', 'Commercial autorisé?': 'Non, non commercial', 'Condition principale': 'Aucune offre de licence trouvée depuis la fermeture' },
          { 'Outil': '[F5-TTS](https://github.com/SWivid/F5-TTS)', 'Licence': 'CC-BY-NC (poids)', 'Commercial autorisé?': 'Non, non commercial', 'Condition principale': 'Code MIT ; poids publiés non commerciaux' },
          { 'Outil': '[Bark](https://github.com/suno-ai/bark)', 'Licence': 'MIT', 'Commercial autorisé?': 'Oui', 'Condition principale': 'Joindre la mention MIT' },
          { 'Outil': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', 'Licence': 'MIT (code)', 'Commercial autorisé?': 'Oui, sous conditions', 'Condition principale': 'Signaler la voix synthétique, sauf accord' },
          { 'Outil': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', 'Licence': 'Apache 2.0', 'Commercial autorisé?': 'Oui', 'Condition principale': 'Joindre la mention ; accord pour cloner une voix' },
        ],
        callouts: [
          { type: 'note', text: 'Le code de la boîte à outils Coqui TTS (MPL 2.0) et les poids XTTS v2 (CPML) ont des licences différentes. La boîte à outils peut servir commercialement sous MPL 2.0, mais chaque modèle chargé a sa propre licence, à vérifier. La limite CPML vise les poids XTTS v2 et leurs sorties.' },
          { type: 'warning', text: 'Ceci est une référence factuelle, pas un conseil juridique. Les licences changent et les cas limites (consentement vocal, conditions des jeux de données, licences de modèle par voix) comptent. Lisez vous-même le fichier de licence de chaque moteur, et consultez un juriste, avant de vous appuyer sur ces conditions pour un déploiement commercial.' },
        ],
      },
      cpmlExplained: {
        id: 'cpml-explained',
        title: 'Qu\'est-ce que la Coqui Public Model License (CPML) ?',
        content:
          'La Coqui Public Model License (CPML) régit les poids du modèle XTTS v2. Ce n\'est ni la licence du code de Coqui TTS (MPL 2.0) ni une licence open source. Les poids sont téléchargeables publiquement, mais la licence n\'accorde pas l\'usage commercial. Coqui Inc a fermé en janvier 2024 et nous n\'avons trouvé aucun vendeur de licences commerciales : prévoyez un usage non commercial.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La Coqui Public Model License (CPML) est la licence non commerciale personnalisée de Coqui AI pour les poids du modèle XTTS v2 — elle autorise l\'usage personnel, la recherche et le cadre académique, mais interdit l\'usage commercial, et aucune licence commerciale officielle n\'est actuellement en vente.',
          },
          {
            type: 'plain-terms',
            text: 'La CPML est une licence distincte de la licence de code MPL 2.0 du toolkit Coqui TTS — elle s\'applique spécifiquement aux poids du modèle XTTS v2 et à leurs sorties audio. Lisez vous-même le texte de la CPML avant d\'utiliser XTTS v2 dans quoi que ce soit qui génère des revenus.',
          },
        ],
        items: [
          '**Nom complet :** Coqui Public Model License (CPML) — une licence « source-available », non commerciale, rédigée par Coqui AI spécifiquement pour les poids du modèle XTTS v2.',
          '**Usage commercial, statut officiel :** Non autorisé. Le texte de la CPML exclut explicitement l\'usage commercial, et aucune licence commerciale officielle n\'est actuellement en vente — Coqui Inc a fermé en janvier 2024.',
          '**Périmètre non commercial de la CPML :** L\'usage personnel, la recherche et le travail académique sont autorisés, y compris l\'utilisation des sorties audio générées — tant qu\'aucun revenu n\'est tiré du déploiement.',
          '**Pas open source :** L\'Open Source Initiative (OSI) n\'a pas approuvé la CPML. Elle est « source-available », pas open source, bien que les poids du modèle soient téléchargeables publiquement.',
          '**S\'applique aux poids, pas au toolkit :** La CPML régit le fichier de modèle XTTS v2 lui-même. Le code du toolkit Coqui TTS qui l\'entoure est licencié séparément sous MPL 2.0, ce qui autorise un usage commercial sous conditions de divulgation des modifications.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ceci est une référence factuelle, pas un conseil juridique. Lisez vous-même le texte officiel de la CPML, et consultez un juriste, avant de vous appuyer sur ce résumé pour une décision commerciale.',
          },
        ],
      },
      cpmlNonInteractive: {
        id: 'cpml-noninteractive',
        title: 'Accepter la CPML de manière non interactive (COQUI_TOS_AGREED)',
        content: 'La première fois que vous chargez un modèle XTTS / Coqui couvert par la CPML, la bibliothèque affiche les conditions de licence et attend que vous tapiez « y » pour accepter. Cette invite interactive bloque les builds Docker, les pipelines CI et les serveurs sans interface. Pour accepter la CPML de manière non interactive, définissez la variable d\'environnement `COQUI_TOS_AGREED` à `1` — cela enregistre que vous avez lu et accepté la Coqui Public Model License avant le chargement du modèle. Cela ne change pas la licence : la CPML reste non commerciale, et définir la variable constitue votre accord à ces conditions, pas une renonciation à celles-ci.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Définissez la variable d\'environnement COQUI_TOS_AGREED=1 pour accepter la Coqui Public Model License (CPML) sans l\'invite interactive dans Docker, CI ou tout environnement sans interface.' },
          { type: 'plain-terms', text: 'Dans un shell ou un Dockerfile, utilisez `export COQUI_TOS_AGREED=1` ; en Python, définissez `os.environ["COQUI_TOS_AGREED"] = "1"` avant d\'importer ou de charger le modèle. Dans les deux cas, le modèle se charge sans attendre de saisie clavier.' },
        ],
        items: [
          '**Shell / CI :** `export COQUI_TOS_AGREED=1` avant d\'exécuter votre script.',
          '**Docker :** ajoutez `ENV COQUI_TOS_AGREED=1` à votre Dockerfile, ou passez `-e COQUI_TOS_AGREED=1` à `docker run`.',
          '**Python (à définir avant le chargement du modèle) :** `import os; os.environ["COQUI_TOS_AGREED"] = "1"` — doit s\'exécuter avant que `TTS(...)` n\'instancie le modèle XTTS.',
          '**Ce que cela fait :** enregistre l\'acceptation non interactive de la CPML afin que le chargement du modèle ne bloque pas sur une invite `y/n`. Ce n\'est pas une licence commerciale et cela ne supprime pas la restriction non commerciale.',
        ],
        codeBlock: `# 1) Shell / CI — accepter la CPML une fois pour la session
export COQUI_TOS_AGREED=1

# 2) Dockerfile — intégrer l'acceptation dans l'image
# ENV COQUI_TOS_AGREED=1

# 3) Python — la définir avant la création du modèle
import os
os.environ["COQUI_TOS_AGREED"] = "1"   # doit être défini AVANT l'appel TTS() ci-dessous

from TTS.api import TTS
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")
# Le modèle se charge maintenant sans l'invite de licence interactive`,
        codeLanguage: 'python',
        callouts: [
          { type: 'warning', text: 'COQUI_TOS_AGREED=1 ne fait que supprimer l\'invite interactive — il s\'agit de votre acceptation de la CPML, qui reste une licence non commerciale. Il n\'accorde pas de droits commerciaux sur XTTS v2.' },
        ],
      },
      localVsCloud: {
        id: 'local-vs-cloud',
        title: 'Comment le TTS local se compare à ElevenLabs et au TTS cloud',
        content: 'Les services cloud comme ElevenLabs, Google Text-to-Speech et Azure Speech peuvent encore mieux sonner. Cette section montre où le local rivalise et où le cloud reste utile.',
        items: [
          '**Qualité :** les services commerciaux peuvent sembler plus réguliers et expressifs. Comparez avec vos textes.',
          '**Latence :** la synthèse locale évite l\'aller-retour réseau ; le délai dépend du matériel.',
          '**Coût :** le cloud facture par abonnement ou à l\'usage ; en local, matériel et électricité. ElevenLabs facture 5–99 €/mois par palier. Le TTS local coûte 0 € après l\'achat matériel unique.',
          '**Clonage vocal :** cloud et modèles locaux clonent des voix ; le consentement s\'impose dans les deux cas.',
          '**Confidentialité :** une synthèse entièrement locale garde texte et audio sur votre machine ; une API cloud les traite sur les serveurs du fournisseur.',
          '**Hors ligne :** les moteurs locaux fonctionnent sans Internet après téléchargement ; une API cloud exige une connexion.',
          '**Quand choisir le cloud :** voix off haut de gamme ou nombreuses voix sans matériel.',
          '**Quand choisir le local :** contenus sensibles, embarqué, traitement par lots, sites sans réseau.',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'Comment choisir',
        content: 'Un organigramme de décision de votre besoin vers le bon moteur TTS :',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Clonage : XTTS v2 ou F5-TTS (non commercial) ou Tortoise (commercial). CPU : Piper. Effets : Bark. Narration anglaise : StyleTTS 2.' },
          { type: 'plain-terms', text: 'Clonage personnel : XTTS v2 ou F5-TTS. Clonage pour un produit : Tortoise. Raspberry Pi : Piper. Effets de podcast : Bark.' },
        ],
        items: [
          '**Besoin de clonage vocal ?** → Non commercial : XTTS v2 ou F5-TTS. Commercial : Tortoise (Apache 2.0).',
          '**CPU ou Raspberry Pi uniquement ?** → Piper ; Kokoro en alternative.',
          '**Rires, soupirs ou effets ?** → Bark.',
          '**Narration anglaise naturelle ?** → StyleTTS 2.',
          '**Beaucoup de langues ?** → Piper (voix dans 50+ langues), XTTS v2 (17, clonage multilingue).',
          '**Produit commercial ?** → Bark, Kokoro, Tortoise ; Piper après vérification des obligations GPL et de la voix.',
          '**Voix clonée dans un produit ?** → Tortoise, ou StyleTTS 2 avec sa condition de divulgation ou d\'accord.',
          '**Décrire la voix par texte ?** → [Parler-TTS](https://github.com/huggingface/parler-tts) (Apache 2.0).',
          '**Assistant vocal ?** → Piper en sortie ; voir [construire un assistant vocal local](/fr/power-local-llm/build-local-voice-assistant-2026).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Combien d\'audio de référence me faut-il pour le clonage vocal avec XTTS v2?',
            a: 'La fiche du modèle XTTS v2 indique un extrait de 6 secondes et la documentation de Coqui TTS un clonage à partir de 3 secondes. Utilisez un enregistrement propre d\'une seule personne, sans musique ni bruit, et essayez un extrait plus long si le résultat est faible.',
          },
          {
            q: 'Puis-je utiliser Piper TTS dans un produit commercial ?',
            a: 'Oui, sous conditions. Le moteur est sous GPL-3.0-or-later : les obligations GPL s\'appliquent à la distribution. Les voix ont des licences propres : lisez chaque MODEL_CARD, voix de base comprise. Le projet n\'accorde aucune licence sur les voix.',
          },
          {
            q: 'Quel moteur TTS local couvre le plus de langues ?',
            a: 'En étendue, Piper propose des voix dans plus de 50 langues. Pour cloner une voix d\'une langue à l\'autre, XTTS v2 en couvre 17. Coqui exécute aussi des modèles Fairseq dans environ 1 100 langues.',
          },
          {
            q: 'Quel moteur TTS local sonne le plus humain ?',
            a: 'Il n\'existe pas de classement neutre. Les auteurs de StyleTTS 2 rapportent des résultats de niveau humain en anglais ; pour le clonage, XTTS v2 et F5-TTS sont à essayer. Écoutez avec vos textes.',
          },
          {
            q: 'Puis-je utiliser XTTS v2 commercialement ?',
            a: 'Non. La CPML n\'autorise que l\'usage non commercial du modèle et de ses sorties. Coqui Inc a fermé en janvier 2024 et nous n\'avons trouvé aucun vendeur de licences commerciales. Pas un avis juridique. XTTS v2 est publié sous la Coqui Public Model License (CPML), qui autorise l\'usage personnel, de recherche et de loisir du modèle et de ses sorties audio mais interdit l\'usage commercial — tout produit payant, SaaS, contenu financé par la publicité ou travail client.',
          },
          {
            q: 'Comment accepter la licence Coqui CPML de manière non interactive (Docker / CI)?',
            a: 'Définissez la variable d\'environnement COQUI_TOS_AGREED à 1. La bibliothèque Coqui/XTTS affiche normalement la CPML et attend que vous tapiez « y », ce qui bloque les builds Docker, la CI et les serveurs sans interface. Définir COQUI_TOS_AGREED=1 enregistre votre acceptation afin que le modèle se charge sans l\'invite. Utilisez `export COQUI_TOS_AGREED=1` dans un shell ou une étape CI, `ENV COQUI_TOS_AGREED=1` dans un Dockerfile, ou `os.environ["COQUI_TOS_AGREED"] = "1"` en Python avant l\'appel TTS(). Cela ne fait que supprimer l\'invite — c\'est votre accord à la CPML et cela n\'accorde pas de droits commerciaux.',
          },
          {
            q: 'Combien de voix et de langues XTTS v2 prend-il en charge?',
            a: 'XTTS v2 n\'a pas de catalogue fixe de voix nommées — c\'est un modèle de clonage, vous fournissez donc un extrait de référence de 6 secondes et il reproduit ce locuteur (le dépôt livre aussi quelques préréglages de locuteurs intégrés pour des tests rapides). Il génère la parole dans 17 langues : anglais, espagnol, français, allemand, italien, portugais, polonais, turc, russe, néerlandais, tchèque, arabe, chinois (zh-cn), japonais, hongrois, coréen et hindi. Le clonage est multilingue : clonez une voix une fois et générez-la dans n\'importe laquelle des 17 langues.',
          },
          {
            q: 'Kokoro ou Piper : quel TTS léger sur CPU ?',
            a: 'Kokoro a des poids Apache 2.0 et un petit modèle de 82M. Piper propose des voix dans plus de 50 langues mais un moteur GPL-3.0 et des licences par voix. Comparez les voix de votre langue. Pour un Raspberry Pi ou un assistant toujours actif, Piper ; pour une lecture à voix haute sur poste de travail/serveur où la qualité importe plus que les millisecondes, Kokoro.',
          },
          {
            q: 'XTTS v2 prend-il en charge le lituanien ?',
            a: 'Non. XTTS v2 prend en charge exactement 17 langues : anglais, espagnol, français, allemand, italien, portugais, polonais, turc, russe, néerlandais, tchèque, arabe, chinois (zh-cn), japonais, hongrois, coréen et hindi. Le lituanien ne figure pas sur cette liste, et aucune feuille de route officielle ne prévoit de l\'ajouter. Pour la synthèse vocale en lituanien, Piper (GPL-3.0-or-later) propose un pack de voix lituanien dans son dépôt de voix — vérifiez la liste des voix Piper sur Hugging Face pour la disponibilité actuelle, car la couverture y est contribuée par la communauté et évolue.',
          },
          {
            q: 'XTTS v2 prend-il en charge le kazakh ?',
            a: 'Non. XTTS v2 prend en charge exactement 17 langues : anglais, espagnol, français, allemand, italien, portugais, polonais, turc, russe, néerlandais, tchèque, arabe, chinois (zh-cn), japonais, hongrois, coréen et hindi. Le kazakh ne figure pas sur cette liste, et aucune feuille de route officielle ne prévoit de l\'ajouter. Pour la synthèse vocale en kazakh, consultez le dépôt de voix Piper (GPL-3.0-or-later) sur Hugging Face pour la couverture communautaire actuelle — la disponibilité évolue avec le temps.',
          },
          {
            q: 'XTTS v2 prend-il en charge l\'ukrainien ?',
            a: 'Non. XTTS v2 prend en charge exactement 17 langues : anglais, espagnol, français, allemand, italien, portugais, polonais, turc, russe, néerlandais, tchèque, arabe, chinois (zh-cn), japonais, hongrois, coréen et hindi. L\'ukrainien ne figure pas sur cette liste, et aucune feuille de route officielle ne prévoit de l\'ajouter. Pour la synthèse vocale en ukrainien, consultez le dépôt de voix Piper (GPL-3.0-or-later) sur Hugging Face pour la couverture communautaire actuelle — la disponibilité évolue avec le temps.',
          },
          {
            q: 'Coqui STT est-il la même chose que Coqui TTS ou XTTS v2 ?',
            a: 'Non, ce sont des projets distincts. Coqui STT est un moteur de reconnaissance vocale issu de Mozilla DeepSpeech ; son README indique qu\'il n\'est plus activement maintenu. Coqui TTS (boîte à outils, MPL 2.0) et XTTS v2 (modèle, CPML) sont autre chose. Pour la transcription locale, voyez Whisper.cpp ou faster-whisper dans notre [comparatif de reconnaissance vocale locale](/fr/power-local-llm/local-whisper-stt-comparison).',
          },
          {
            q: 'Qu\'est-ce que la Coqui Public Model License (CPML) et que permet-elle ?',
            a: 'La CPML est la licence des poids XTTS v2. Elle n\'autorise que l\'usage non commercial du modèle et de ses sorties : projets personnels, recherche, tests et évaluation en entreprise. Les usages générant des revenus sont exclus. Pas un avis juridique.',
          },
          {
            q: 'Puis-je utiliser F5-TTS commercialement ?',
            a: 'Le code est MIT, mais les poids publiés sont sous CC-BY-NC à cause des données Emilia : usage non commercial. Un modèle que vous entraînez sur des données adaptées est un autre cas ; demandez conseil.',
          },
          {
            q: 'Coqui TTS est-il encore maintenu après la fermeture de l\'entreprise ?',
            a: 'Oui, via le fork d\'Idiap [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS), publié sous `coqui-tts`. Le dépôt d\'origine est inactif.',
          },
          {
            q: 'Bark peut-il produire de la musique ?',
            a: 'Avec des balises comme `[music]`, Bark produit de courts extraits musicaux ou chantés. Ce n\'est pas un générateur de musique et les résultats varient.',
          },
          {
            q: 'Quel est le meilleur TTS local gratuit pour cloner une voix ?',
            a: 'Pour un projet non commercial, essayez XTTS v2 et F5-TTS. Pour un usage commercial, Tortoise (Apache 2.0) clone des voix, StyleTTS 2 aussi sous sa condition de divulgation ou d\'accord.',
          },
          {
            q: 'XTTS v2 fonctionne-t-il sur un Mac Apple Silicon ?',
            a: 'Oui, généralement sur CPU, donc plus lentement que sur un GPU NVIDIA. Testez avec vos textes avant de prévoir du temps réel.',
          },
          {
            q: 'Où télécharger XTTS v2 et essayer une démo ?',
            a: 'Les fichiers sont sur [huggingface.co/coqui/XTTS-v2](https://huggingface.co/coqui/XTTS-v2) et `coqui-tts` les télécharge au premier usage. Une [démo](https://huggingface.co/spaces/coqui/xtts) tourne dans le navigateur ; l\'audio envoyé quitte votre machine.',
          },
          {
            q: 'XTTS v2 prend-il en charge l\'allemand ?',
            a: 'Oui. L\'allemand (`de`) fait partie des 17 langues, y compris avec une référence enregistrée dans une autre langue. La CPML non commerciale s\'applique aussi à ces sorties.',
          },
          {
            q: 'Quelles options de licence pour intégrer un TTS dans un appareil grand public ?',
            a: 'Regardez des poids permissifs comme Kokoro (Apache 2.0), ou Piper avec les obligations GPL et une voix dont la chaîne de licences permet le commerce. Les poids XTTS v2 et F5-TTS sont non commerciaux. Vérifiez aussi le phonémiseur (espeak-ng est sous GPL) et consultez un juriste.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Piper (piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — Moteur Piper, installation et documentation',
          '[Piper LICENSING.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) — Licences voix par voix de Piper',
          '[Piper COMMERCIAL_USE.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — Voix Piper utilisables commercialement',
          '[piper-voices (Hugging Face)](https://huggingface.co/rhasspy/piper-voices) — Fichiers des voix Piper',
          '[Piper samples](https://rhasspy.github.io/piper-samples/) — Exemples audio Piper',
          '[coqui-ai-TTS (Idiap)](https://github.com/idiap/coqui-ai-TTS) — Fork maintenu de Coqui TTS',
          '[XTTS docs](https://coqui-tts.readthedocs.io/en/latest/models/xtts.html) — Documentation XTTS',
          '[XTTS-v2 (Hugging Face)](https://huggingface.co/coqui/XTTS-v2) — Fichiers du modèle XTTS v2',
          '[XTTS-v2 LICENSE.txt (CPML)](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — Texte complet de la CPML',
          '[F5-TTS](https://github.com/SWivid/F5-TTS) — Code F5-TTS et note de licence',
          '[Bark](https://github.com/suno-ai/bark) — Code et notes de Bark',
          '[StyleTTS 2](https://github.com/yl4579/StyleTTS2) — Code et conditions de StyleTTS 2',
          '[Kokoro](https://github.com/hexgrad/kokoro) — Code et poids de Kokoro',
          '[Tortoise TTS](https://github.com/neonbjb/tortoise-tts) — Code Tortoise TTS, Apache 2.0',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecture complémentaire',
        items: [
          '[Avis Coqui TTS](/fr/power-local-llm/coqui-tts-review) — un avis dédié au kit Coqui TTS couvert dans ce guide, y compris son statut de maintenance depuis la fermeture de Coqui AI.',
          '[XTTS v2 : avis](/fr/power-local-llm/xtts-v2-review) — un avis dédié au modèle XTTS v2 lui-même, avec des commandes d\'utilisation réelles et sa licence CPML non commerciale.',
          '[Avis Bark](/fr/power-local-llm/bark-tts-review) — un avis dédié au modèle audio génératif sous licence MIT de Suno, qui ajoute le rire et d\'autres sons non verbaux mais ne prend pas en charge le clonage vocal.',
          '[Avis StyleTTS 2](/fr/power-local-llm/styletts-2-review) — un avis dédié au modèle vocal à diffusion de style de l\'université Columbia, sous licence MIT, incluant sa condition de divulgation du README et son statut de maintenance.',
          '[Construire un assistant vocal entièrement hors ligne en 2026](/fr/power-local-llm/build-local-voice-assistant-2026) — Utilisez Piper ou Coqui TTS comme couche de sortie d\'un pipeline complet Whisper + LLM + TTS.',
          '[Reconnaissance vocale locale 2026 : Whisper.cpp vs faster-whisper](/fr/power-local-llm/local-whisper-stt-comparison) — Le côté entrée d\'un pipeline vocal.',
          '[Pipeline IA multimodale locale 2026](/fr/power-local-llm/local-multimodal-pipeline-voice-vision-text) — Intégrer le TTS comme couche de sortie vocale d\'une pile multimodale complète.',
          '[Meilleurs GPU budget pour LLM local](/fr/local-llms/best-budget-gpus-local-llm) — Sélection de GPU pour exécuter XTTS v2, F5-TTS, Bark ou StyleTTS 2.',
          '[Meilleure IA text-to-speech pour créateurs de contenu](/fr/prompt-bites/best-ai-text-to-speech-for-content-creators) — Piper vs Coqui XTTS vs ElevenLabs Local : comparaison qualité vocale et latence.',
        ],
      },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-12',
    lastFactChecked: '2026-12-12',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: 'ローカルTTSとボイスクローニングのライセンス2026：商用利用できるエンジンは？（Piper、XTTS v2、F5-TTS、Coqui）',
    seoTitle: 'XTTS v2公式ライセンス(CPML)：商用利用2026',
    intro:
      'ローカルの音声合成エンジンは商用製品で使えるのでしょうか。答えはコードのライセンスと、それとは別のモデル重み・音声のライセンスで決まります。PiperはGPL-3.0-or-later（MITではありません）で、Piperの音声はそれぞれ独自のライセンスを持ちます。BarkはMIT、KokoroとTortoiseはApache 2.0、Coqui TTSツールキットはMPL 2.0です。StyleTTS 2のコードはMITですが、事前学習モデルには合成音声であることを伝える条件があります。XTTS v2（Coqui Public Model License、CPML）と公開されているF5-TTSの重み（CC-BY-NC）は非商用です。本ガイドではエンジンごとのライセンス、DockerやCI向けのCOQUI_TOS_AGREED変数、必要ハードウェアと声のクローンを比較します。事実の整理であり法的助言ではありません。商用利用の前に各ライセンスをご確認ください。',
    metaDescription:
      'XTTS v2の公式CPMLライセンス全文（非商用)、Hugging Faceへのリンク付き。Piper=GPL-3.0-or-later、F5-TTS=CC-BY-NC。ライセンス表とVRAM比較。2026年版。',
    heroImage: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-ja.webp',
    twitterDescription:
      'ローカルTTSのライセンス：XTTS v2（CPML）とF5-TTSの重み（CC-BY-NC）は非商用。PiperエンジンはGPL-3.0-or-laterで音声ごとに別ライセンス。BarkはMIT、KokoroとTortoiseはApache 2.0。',
    readTime: '16分で読める',
    educationalLevel: 'Intermediate',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**CPUや組み込みならPiperです。** GPUなしで動き、50を超える言語の音声があります。エンジンはGPL-3.0-or-later（以前はMIT）で、音声ごとにライセンスが異なります。',
          '**XTTS v2は短い音声から17言語で声をクローンできますが、非商用（CPML）です。** GPUメモリは4〜6 GB程度が目安です。Docker/CIでは`COQUI_TOS_AGREED=1`でCPMLに同意します。',
          '**F5-TTSはフローマッチング方式のゼロショット・クローン用の選択肢です。** コードはMITですが、公開重みはCC-BY-NCのため非商用です。',
          '**Coqui TTSは多様なモデルを扱うツールキット（MPL 2.0）です。** 会社は2024年1月に閉鎖し、Idiapのフォークが開発を続けています。モデルごとのライセンスは別です。複数のバックエンド（Tacotron2、VITS、XTTS）、ボイスクローニング、20+言語をMPL 2.0ライセンスでサポートしています。',
          '**Barkは笑い声やため息、簡単な効果音など言葉以外の音も生成します。** 出力は実行ごとに変わります。ライセンスはMITです。',
          '**StyleTTS 2は自然な英語音声を狙ったモデルです。** 著者は自らの聴取テストで人間並みの品質を報告しています。コードはMIT。事前学習モデルは、話者の同意がない限り合成音声であることを伝える必要があります。',
          '**商用利用：** Bark、Kokoro、Tortoiseは寛容なライセンス。Piper、StyleTTS 2、Coquiは条件付き。XTTS v2とF5-TTSの重みは非商用です。法的助言ではありません。',
          '**ElevenLabsなどのクラウドのほうが良く聞こえる場合は今もあります。** プライバシー、継続費用、オフライン動作を重視するならローカルが向いています。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**軽量でCPU向き：** Piper。次点はKokoro。',
          '**多言語クローン：** XTTS v2、17言語（非商用）。',
          '**ゼロショット・クローン：** F5-TTS（公開重みは非商用）。',
          '**ツールキット：** Coqui TTS（`coqui-tts`フォークで保守）。',
          '**言葉以外の音：** Bark。',
          '**英語ナレーション：** StyleTTS 2。',
          '**商用可：** Bark（MIT）、Kokoro・Tortoise（Apache 2.0）。Piper（GPL）とStyleTTS 2は条件付き。**非商用：** XTTS v2、F5-TTSの重み。',
          '**XTTS v2の声と言語：** 参照音声を用意します。内蔵話者もあります。言語：en, es, fr, de, it, pt, pl, tr, ru, nl, cs, ar, zh-cn, ja, hu, ko, hi。',
          '**XTTS v2のハードウェア：** GPUメモリ4〜6 GB程度が目安。CPUではかなり遅くなります。',
          '**CI/DockerでのCPML同意：** `export COQUI_TOS_AGREED=1`',
          '**GPUメモリの目安：** Piper不要、Kokoro不要でも可、StyleTTS 2 2〜4 GB、F5-TTS 3〜5 GB、XTTS v2 4〜6 GB、Tortoise約4 GB、Bark 8 GB（小型）〜12 GB（フル）。',
        ],
      },
      whyLocalTTS: {
        id: 'why-local-tts',
        title: 'ローカルTTSが重要な理由',
        content: 'クラウドTTS（ElevenLabs、Google TTS、Amazon Polly、Azure Speech）は便利ですが、多くは文字数課金や定額制で、テキストは事業者のサーバーで処理され、通信が必要です。完全ローカルのTTSならこの3点を避けられます。',
        items: [
          '**プライバシー：** テキストコンテンツが端末の外に出ることは一切ありません。医療口述、法律要約、日記の読み上げ、機密文書の音声化に不可欠です。',
          '**費用：** クラウドTTSは文字数課金か定額が一般的です。ローカルは文字ごとの料金の代わりにハードウェアと電気代がかかります。',
          '**遅延：** ネットワーク往復がなく、応答時間はハードウェアとモデル次第です。Piperは高速なローカル合成向けに作られています。',
          '**カスタマイズ：** 声のクローン（XTTS v2、F5-TTS、Tortoise）は短い録音から声を作ります。許可のある声だけを使い、モデルのライセンスを確認してください。',
          '**オフライン動作：** 飛行機内、セキュリティ施設、インターネットのない遠隔地で動作します。キオスクや機器向けの組み込み音声UIとして使用できます。',
          '**スマートホーム：** Piperはローカル音声インターフェースでよく使われ、GPUは不要です。Home Assistantと組み合わせたオフライン音声アシスタントは[スマートホーム向けローカル音声アシスタント →](/ja/smart-home/local-voice-assistant-smart-home)をご覧ください。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '比較表',
        content: 'クローン、言語、ハードウェア、ライセンスを一覧で比較します。',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-ja.webp',
          imageCaption: 'GPUメモリの目安：PiperはCPUで動作。Barkは設定により約2〜12 GB、Tortoiseは約4 GBです。',
snippetBlocks: [
          { type: 'one-sentence', text: 'PiperとKokoroはCPU向き。XTTS v2とF5-TTSは声をクローンできますが重みは非商用。Barkは笑い声や効果音、StyleTTS 2は英語ナレーション向けです。' },
          { type: 'plain-terms', text: '簡単なオフライン読み上げはPiper、非商用のクローンはXTTS v2かF5-TTS、商用のクローンはTortoise、効果音はBarkです。' },
        ],
        note: '速度と品質は相対的な目安で、ベンチマーク結果ではありません。GPUメモリは概算です。',
        columns: [
          'ツール',
          '品質',
          '速度',
          'ボイスクローニング',
          '多言語',
          'VRAM',
          'ライセンス',
        ],
        rows: [
          { 'ツール': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', '品質': '良い', '速度': '非常に速い（CPU）', 'ボイスクローニング': 'なし', '多言語': 'あり（50以上の言語）', 'VRAM': 'CPUのみ', 'ライセンス': 'GPL-3.0' },
          { 'ツール': '[Kokoro](https://github.com/hexgrad/kokoro)', '品質': '非常に良い', '速度': '速い（CPU）', 'ボイスクローニング': 'なし', '多言語': '8言語', 'VRAM': 'CPU / 1〜2 GB', 'ライセンス': 'Apache 2.0' },
          { 'ツール': '[Coqui TTS](https://github.com/idiap/coqui-ai-TTS)', '品質': '非常に良い', '速度': '中程度', 'ボイスクローニング': 'あり（モデル次第）', '多言語': 'あり（20+言語）', 'VRAM': '2〜4 GB', 'ライセンス': 'MPL 2.0（コード）' },
          { 'ツール': '[XTTS v2](https://huggingface.co/coqui/XTTS-v2)', '品質': '優秀', '速度': '遅い', 'ボイスクローニング': 'あり', '多言語': 'あり（17言語）', 'VRAM': '4〜6 GB', 'ライセンス': 'CPML（非商用）' },
          { 'ツール': '[F5-TTS](https://github.com/SWivid/F5-TTS)', '品質': '優秀', '速度': '中程度〜速い', 'ボイスクローニング': 'あり（ゼロショット）', '多言語': 'あり（多言語）', 'VRAM': '3〜5 GB', 'ライセンス': 'CC-BY-NC（重み）' },
          { 'ツール': '[Bark](https://github.com/suno-ai/bark)', '品質': 'ユニーク / 変動', '速度': '遅い', 'ボイスクローニング': '限定', '多言語': 'あり（多言語）', 'VRAM': '2〜12 GB', 'ライセンス': 'MIT' },
          { 'ツール': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', '品質': '優秀（英語）', '速度': '中程度', 'ボイスクローニング': 'あり（ゼロショット）', '多言語': '主に英語', 'VRAM': '2〜4 GB', 'ライセンス': 'MIT（コード）' },
          { 'ツール': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', '品質': '優秀', '速度': '遅い', 'ボイスクローニング': 'あり', '多言語': '主に英語', 'VRAM': '約4 GB', 'ライセンス': 'Apache 2.0' },
        ],
      },
      latencyTable: {
        id: 'latency-table',
        title: '最初の音声が出るまで：何を想定すべきか',
        content: 'これらのエンジンに共通の遅延ベンチマークはないため、ミリ秒の値は掲載しません。モデルを読み込んだ状態で手元の環境を測ってください。',
        columns: [
          'エンジン',
          'GPUなし',
          '想定できること',
        ],
        rows: [
          { 'エンジン': 'Piper', 'GPUなし': '可', '想定できること': '高速なローカル合成向け。モデルは常駐させる' },
          { 'エンジン': 'Kokoro', 'GPUなし': '可', '想定できること': '82Mの小型モデルで軽量' },
          { 'エンジン': 'F5-TTS', 'GPUなし': '可（遅い）', '想定できること': 'GPU推奨' },
          { 'エンジン': 'XTTS v2', 'GPUなし': '可（遅い）', '想定できること': 'ストリーミングで待ち時間を短縮' },
          { 'エンジン': 'Bark', 'GPUなし': '可（非常に遅い）', '想定できること': 'クリップ単位で生成' },
          { 'エンジン': 'StyleTTS 2', 'GPUなし': '可（遅め）', '想定できること': 'GPUが有効' },
        ],
      },
      piperDeep: {
        id: 'piper',
        title: 'Piper TTS — 軽量なローカル音声合成',
        content: '**Piperは高速なローカル向けニューラル音声合成エンジンで、現在はOpen Home Foundationの下で開発されています。** espeak-ngで音素化し、ONNX音声を実行します。Raspberry PiでもGPUなしで動きます。現行は1.9系（執筆時点で1.9.1）で、財団はメンテナーを募集しています。',
        items: [
          '**構成：** VITS系の音声をONNX Runtimeで実行。`--cuda`でGPUも利用できます。',
          '**インストール：** `pip install piper-tts`（Python 3.9以上）。1.9.0からPythonパッケージ名は`piper_tts`です。旧`import piper`は非推奨で、2.0で削除予定です。',
          '**使い方（英語音声の例）：** `python3 -m piper_tts.download_voices en_US-joe-medium`の後、`python3 -m piper_tts -m en_US-joe-medium -f test.wav -- \'Hello.\'`',
          '**音声：** [音声一覧](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md)に50を超える言語があります。',
          '**音声のライセンス：** 音声ごとに異なります。元になった音声も含めて`MODEL_CARD`を確認してください。[商用利用一覧](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md)には学習の系譜全体が商用を許す音声が載っています。`lessac`由来の多くは含まれません。',
          '**ハードウェア：** CPUで足ります（Apple Silicon、Raspberry Piを含む）。繰り返し使う場合は内蔵Webサーバーを利用してください。',
          '**サンプル：** [Piperの音声サンプル](https://rhasspy.github.io/piper-samples/)',
          '**向いている用途：** ホームアシスタント、キオスク、組み込み音声、手元での読み上げ。',
          '**制約：** 短い音声からのクローンはできません。新しい声は学習が必要です。品質は「良い」水準 — 自然に聞こえますが、XTTS v2やStyleTTS 2と比べると明確に合成音声。',
          '**エンジンのライセンス：** GPL-3.0-or-later（アーカイブ済みの[rhasspy/piper](https://github.com/rhasspy/piper)はMITでした）。Piperやそれを組み込んだソフトを配布する場合はGPLの義務が生じるため、製品ごとに確認してください。開発：[OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)',
          '**代替のKokoro：** [Kokoro](https://github.com/hexgrad/kokoro)は8200万パラメータの公開重みモデル（Apache 2.0）で、大きなGPUは不要です。自分の文章で聴き比べてください。Piperのクオリティがニーズを満たしていないが、GPU VRAMを用意できない場合は、[Kokoro](https://github.com/hexgrad/kokoro)を試す価値があります。',
        ],
      },
      coquiDeep: {
        id: 'coqui',
        title: 'Coqui TTS — オープンソースのツールキット',
        content: '**Coqui TTSは複数のモデル構造、声のクローン、声質変換を備えたPythonツールキットです。** Coqui社は2024年1月に閉鎖しました。Idiap研究所のフォーク（`coqui-tts`）が開発を続けています。このツールキットはTacotron2、VITS、XTTSバックエンドをサポートしています。',
        items: [
          '**インストール：** 環境に合うPyTorchを入れてから`pip install coqui-tts`（Python 3.10〜3.14）。旧`TTS`パッケージは更新されていません。PyPIの旧`TTS`パッケージはもう更新されていません。`coqui-tts`が現在アクティブにメンテナンスされているフォークのパッケージです（CLIは同じ`tts`、インポートも同じ`from TTS.api import TTS`）。',
          '**クローン：** `tts --text "こんにちは" --model_name tts_models/multilingual/multi-dataset/xtts_v2 --speaker_wav sample.wav --language_idx ja --out_path output.wav`（XTTS v2、非商用。日本語は追加の依存関係`coqui-tts[ja]`が必要）',
          '**モデル：** XTTS v2（CPML）、YourTTS（CC BY-NC-ND 4.0）、VCTKなどのVITS（固定の声で、手持ち音声のクローンは不可）、OpenVoice v2などの声質変換（MITと記載）。',
          '**言語：** `tts --list_models`で確認。約1100言語のFairseqモデルも使えます。',
          '**ハードウェア：** 小型VITSは少メモリ、XTTS v2はGPUメモリ4〜6 GB程度。',
          '**状況：** 元の[`coqui-ai/TTS`](https://github.com/coqui-ai/TTS)は停止状態、[`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS)は保守されています。',
          '**ライセンス：** ツールキットのコードはMPL 2.0。商用利用できますが、MPL対象ファイルの変更はソース公開が必要です。モデルは別ライセンスです。',
          '**向いている人：** 一つのPython APIで多くのモデルを使いたい開発者。',
          '**サンプル：** [XTTSデモ](https://huggingface.co/spaces/coqui/xtts)',
        ],
      },
      xttsDeep: {
        id: 'xtts',
        title: 'XTTS v2 — 多言語ボイスクローン',
        content: '**XTTS v2はCoquiの多言語ボイスクローン・モデルです。** 短い参照音声から声をクローンし、本人が録音していない言語を含む17言語で話せます。',
        items: [
          '**構造：** Tortoiseの考え方を基にしたGPT型の自己回帰モデルで、参照音声を条件にします。',
          '**クローン：** モデルカードは6秒の音声を挙げています。話者一人の雑音の少ない録音が有利です。',
          '**言語をまたぐクローン：** ある言語でクローンし、別の言語で生成できます。',
          '**言語（17）：** 英語、スペイン語、フランス語、ドイツ語、イタリア語、ポルトガル語、ポーランド語、トルコ語、ロシア語、オランダ語、チェコ語、アラビア語、中国語（zh-cn）、日本語、ハンガリー語、韓国語、ヒンディー語。',
          '**声：** 固定の声カタログはありません。内蔵話者は試用向けで、通常は自分の`speaker_wav`を使います。',
          '**ハードウェア：** GPUメモリ4〜6 GB程度が目安。CPUではかなり遅くなります。',
          '**ストリーミング：** Coqui TTSの文書は200ms未満の遅延を挙げています。実際はハードウェア次第です。',
          '**ダウンロードとデモ：** [Hugging Face](https://huggingface.co/coqui/XTTS-v2)にモデル、[デモ](https://huggingface.co/spaces/coqui/xtts)もあります。',
          '**ライセンス：** CPML。モデルと出力は非商用です。[非対話でのCPML同意](#cpml-noninteractive)を参照。CPMLはモデル**およびその音声出力**の個人・研究・趣味利用を許可しますが、別途の商用契約なしでの商用利用（有料製品、SaaS、広告付きコンテンツ、クライアント業務など）を禁止しています。',
        ],
        codeBlock: `from TTS.api import TTS\n\n# Load XTTS v2 model\ntts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")\n\n# Clone voice from 6-second reference audio and synthesize in any of 17 languages\ntts.tts_to_file(\n    text="Bonjour, je suis votre assistant vocal.",\n    speaker_wav="reference_voice.wav",   # 6+ seconds of the target speaker\n    language="fr",                        # Output in French using the cloned voice\n    file_path="output.wav"\n)`,
        codeLanguage: 'python',
        callouts: [
          { type: 'warning', text: 'XTTS v2とその音声出力は非商用のCPMLの対象です。Coqui社は2024年1月に閉鎖し、商用ライセンスの販売元は見つかりませんでした。商用のクローンにはTortoise（Apache 2.0）を検討してください。法的助言ではありません。導入前にCPMLを読んでください。' },
        ],
      },
      barkDeep: {
        id: 'bark',
        title: 'Bark — 音声を超えた生成的オーディオ',
        content: '**Bark（Suno AI製）は、テキストプロンプトから音声、音楽、笑い声、咳、ため息、環境音を生成する生成型テキスト-オーディオモデルです。** 従来のTTSエンジンではなく、テキストプロンプトをオーディオ生成の指示として解釈する生成モデルです。',
        items: [
          '**言葉以外の音：** `[laughs]`、`[sighs]`、`[clears throat]`、`[music]`などのタグで誘導します。',
          '**制御は難しめ：** 出力は毎回変わり、本文から外れることがあります。品質は一貫していません — 優れた出力もあれば、アーティファクトや不明瞭なセグメントがある出力もあります。',
          '**速度：** プロジェクトによれば業務用GPUでほぼ実時間。古いGPUやCPUはかなり遅いです。',
          '**Apple Silicon：** 実時間は期待せず、手元で試してください。',
          '**向いている用途：** 創作音声、ポッドキャストの効果音、インタラクティブ作品。',
          '**GPUメモリ：** フルモデル約12 GB、`SUNO_USE_SMALL_MODELS=True`で約8 GB、オフロードでさらに削減。',
          '**インストール：** `pip install git+https://github.com/suno-ai/bark.git`（`pip install bark`は別のパッケージだと注意書きがあります）。',
          '**ライセンス：** MIT。商用利用できます。',
          '**制約：** 話者プリセットのみで、独自の声のクローンには対応しません。Barkに付属する「音声プリセット」は概算的なもの — 真のボイスクローニングシステムではありません。',
        ],
      },
      styleTtsDeep: {
        id: 'styletts',
        title: 'StyleTTS 2 — 英語音声合成',
        content: '**StyleTTS 2はスタイル拡散を使う音声合成モデルです。** 著者はLJSpeechでの聴取テストで人間の録音と同等以上だったと報告しています。',
        items: [
          '**構造：** スタイル拡散と、大規模音声言語モデルを使う敵対的学習。テキストを音声に決定論的にマッピングするのではなく、スピーキングスタイルの学習した分布からサンプリング。',
          '**品質：** 上記は著者自身の研究結果です。自分の文章で確認してください。',
          '**向いている用途：** 英語のナレーション。',
          '**インストール：** GitHubを複製し、依存関係を入れてチェックポイントを取得します。推論はGPLの音素化ライブラリに依存します（README参照）。',
          '**言語：** 主に英語。他言語は独自の学習が必要です。非英語での使用は推奨しません。',
          '**クローン：** LibriTTSモデルは参照音声によるゼロショット話者適応に対応します。',
          '**GPUメモリ：** 2〜4 GBが大まかな目安。',
          '**サンプル：** [GitHubのStyleTTS 2](https://github.com/yl4579/StyleTTS2)',
          '**ライセンス：** コードはMIT。事前学習モデルは、話者の許可がなければ合成音声であることを伝える必要があります。',
        ],
      },
      f5TtsDeep: {
        id: 'f5tts',
        title: 'F5-TTS — ゼロショット・ボイスクローン',
        content: '**F5-TTSは短い参照音声でゼロショット・クローンを行うフローマッチングのモデルです。** 開発は活発です（2026年11月に1.2.0を公開）。',
        items: [
          '**構造：** 拡散Transformerによるフローマッチング。',
          '**クローン：** 数秒の参照音声で、追加学習は不要です。',
          '**品質：** 自分の声と文章でXTTS v2と比較してください。点数は掲載しません。',
          '**速度：** GPUと設定に大きく左右されます。',
          '**言語：** 基本モデルは英語と中国語が中心。コミュニティモデルは各自のライセンスです。',
          '**Apple Silicon：** コミュニティ製のMLX移植[f5-tts-mlx](https://github.com/lucasnewman/f5-tts-mlx)があります。',
          '**GPUメモリ：** 3〜5 GBが大まかな目安。',
          '**インストール：** `pip install f5-tts`、または[GitHub](https://github.com/SWivid/F5-TTS)から。',
          '**ライセンス：** コードはMIT。公開重みは学習データEmiliaのためCC-BY-NCで非商用です。',
        ],
      },
      licenseBreakdown: {
        id: 'licenses',
        title: 'ライセンスと商用利用 — このTTSエンジンを商用利用できるか？',
        content: '何を配布できるかはライセンスで決まります。寛容なライセンス（MIT、Apache 2.0）は商用利用できます。GPL、MPL、開示条件のあるモデルは条件付きです。CPMLとCC-BY-NCの重みは非商用です。表にエンジンごとのライセンスと可否を示します。制限付きのエンジン（CPML、CC-BY-NC-4.0）は非商用であり、有料製品、SaaS、広告付きコンテンツ、クライアント業務で使うには別途の契約が必要です。',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-license-matrix-hero-ja.webp',
          imageCaption: 'ライセンス一覧：Bark・Kokoro・Tortoiseは寛容、PiperはGPL、XTTS v2とF5-TTS重みは非商用。',
snippetBlocks: [
          { type: 'one-sentence', text: '商用製品ではBark（MIT）、Kokoro・Tortoise（Apache 2.0）が寛容。Piper（GPL）、StyleTTS 2、Coquiは条件付き。XTTS v2とF5-TTSの重みは非商用です。' },
          { type: 'plain-terms', text: 'コードと、モデルや音声のライセンスは別々に確認してください。XTTS v2とF5-TTSの重みは商用利用できません。' },
        ],
        columns: ['ツール', 'ライセンス', '商用利用可?', '主な条件'],
        rows: [
          { 'ツール': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', 'ライセンス': 'GPL-3.0-or-later', '商用利用可?': '条件付きで可', '主な条件': '配布時はGPLの義務。音声ごとに確認' },
          { 'ツール': '[Kokoro](https://github.com/hexgrad/kokoro)', 'ライセンス': 'Apache 2.0', '商用利用可?': '可', '主な条件': 'Apache 2.0の表示を同梱' },
          { 'ツール': '[Coqui TTS（ツールキット）](https://github.com/idiap/coqui-ai-TTS)', 'ライセンス': 'MPL 2.0（コード）', '商用利用可?': '条件付きで可', '主な条件': 'モデルごとに異なる（XTTS v2はCPML）' },
          { 'ツール': '[XTTS v2（モデル）](https://huggingface.co/coqui/XTTS-v2)', 'ライセンス': 'CPML', '商用利用可?': '不可（非商用）', '主な条件': '閉鎖後、販売元は確認できず' },
          { 'ツール': '[F5-TTS](https://github.com/SWivid/F5-TTS)', 'ライセンス': 'CC-BY-NC（重み）', '商用利用可?': '不可（非商用）', '主な条件': 'コードはMIT、公開重みは非商用' },
          { 'ツール': '[Bark](https://github.com/suno-ai/bark)', 'ライセンス': 'MIT', '商用利用可?': '可', '主な条件': 'MITの表示を同梱' },
          { 'ツール': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', 'ライセンス': 'MIT（コード）', '商用利用可?': '条件付きで可', '主な条件': '同意がなければ合成音声と明示' },
          { 'ツール': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', 'ライセンス': 'Apache 2.0', '商用利用可?': '可', '主な条件': '表示を同梱し、声の複製は本人の同意を得る' },
        ],
        callouts: [
          { type: 'note', text: 'Coqui TTSツールキットのコード（MPL 2.0）とXTTS v2の重み（CPML）はライセンスが異なります。ツールキットはMPL 2.0の下で商用利用できますが、読み込むモデルにはそれぞれ別のライセンスがあるため確認が必要です。CPMLの制限はXTTS v2の重みと出力に及びます。' },
          { type: 'warning', text: 'これは事実に基づく参考情報であり、法的助言ではありません。ライセンスは変更されることがあり、エッジケース（音声の同意、データセット条項、音声ごとのモデルライセンス）が問題になります。商用デプロイでこれらの条項に依拠する前に、各エンジンのライセンスファイルをご自身で読み、弁護士に相談してください。' },
        ],
      },
      cpmlExplained: {
        id: 'cpml-explained',
        title: 'Coqui Public Model License（CPML）とは何か？',
        content:
          'Coqui Public Model License（CPML）はXTTS v2のモデル重みに適用されます。Coqui TTSツールキットのコードのライセンス（MPL 2.0）とは別で、オープンソースライセンスでもありません。重みは公開ダウンロードできますが、商用利用の権利は与えられません。Coqui社は2024年1月に閉鎖し、商用ライセンスの販売元は見つからないため、非商用を前提にしてください。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Coqui Public Model License（CPML）は、XTTS v2のモデル重みに対するCoqui AI独自の非商用ライセンスです — 個人利用、研究、学術利用は許可されますが商用利用は禁止されており、現在公式な商用ライセンスは販売されていません。',
          },
          {
            type: 'plain-terms',
            text: 'CPMLはCoqui TTSツールキットのMPL 2.0コードライセンスとは別のライセンスであり、XTTS v2のモデル重みとその音声出力に特定して適用されます。収益を生むものにXTTS v2を使用する前に、CPMLの本文をご自身で読んでください。',
          },
        ],
        items: [
          '**正式名称：** Coqui Public Model License（CPML）— Coqui AIがXTTS v2のモデル重みのために特別に作成した、ソース公開型の非商用ライセンス。',
          '**商用利用・公式ステータス：** 許可されていません。CPML本文は商用利用を明確に制限しており、現在公式な商用ライセンスは販売されていません — Coqui Incは2024年1月に閉鎖しました。',
          '**CPMLの非商用範囲：** 個人利用、研究、学術利用は許可されており、生成された音声出力の利用も含まれます — ただしその展開から収益を得ない場合に限ります。',
          '**オープンソースではない：** Open Source Initiative（OSI）はCPMLを承認していません。モデル重みが一般公開・ダウンロード可能であっても、ソース公開型であってオープンソースではありません。',
          '**モデル重みに適用され、ツールキットには適用されない：** CPMLはXTTS v2のモデルファイル自体を規定します。周辺のCoqui TTSツールキットのコードは別途MPL 2.0の下でライセンスされており、変更内容の開示を条件に商用利用が可能です。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'これは事実に基づく参考情報であり、法的助言ではありません。商用判断のためにこの要約に依拠する前に、公式のCPML本文をご自身で読み、弁護士に相談してください。',
          },
        ],
      },
      cpmlNonInteractive: {
        id: 'cpml-noninteractive',
        title: 'CPMLを非対話的に承諾する（COQUI_TOS_AGREED）',
        content: 'CPMLの対象となるXTTS / Coquiモデルを初めて読み込むとき、ライブラリはライセンス条項を表示し、承諾のために「y」の入力を待ちます。この対話的なプロンプトはDockerビルド、CIパイプライン、ヘッドレスサーバーでハングします。CPMLを非対話的に承諾するには、環境変数`COQUI_TOS_AGREED`を`1`に設定します — これはモデルが読み込まれる前に、Coqui Public Model Licenseを読んで同意したことを記録します。ライセンスそのものは変わりません：CPMLは依然として非商用であり、この変数を設定することはその条項への同意であって、放棄ではありません。',
        snippetBlocks: [
          { type: 'one-sentence', text: '環境変数COQUI_TOS_AGREED=1を設定すると、Docker、CI、その他あらゆるヘッドレス環境で対話的なプロンプトなしにCoqui Public Model License（CPML）を承諾できます。' },
          { type: 'plain-terms', text: 'シェルやDockerfileでは`export COQUI_TOS_AGREED=1`を使い、Pythonではモデルをインポート・読み込みする前に`os.environ["COQUI_TOS_AGREED"] = "1"`を設定します。いずれの場合もキーボード入力を待たずにモデルが読み込まれます。' },
        ],
        items: [
          '**シェル / CI：** スクリプトを実行する前に`export COQUI_TOS_AGREED=1`。',
          '**Docker：** Dockerfileに`ENV COQUI_TOS_AGREED=1`を追加するか、`docker run`に`-e COQUI_TOS_AGREED=1`を渡す。',
          '**Python（モデル読み込み前に設定）：** `import os; os.environ["COQUI_TOS_AGREED"] = "1"` — `TTS(...)`がXTTSモデルをインスタンス化する前に実行する必要があります。',
          '**何をするか：** CPMLの非対話的な承諾を記録し、モデル読み込みが`y/n`プロンプトでブロックされないようにします。商用ライセンスではなく、非商用制限を取り除くものでもありません。',
        ],
        codeBlock: `# 1) シェル / CI — セッションに対して一度CPMLを承諾する
export COQUI_TOS_AGREED=1

# 2) Dockerfile — 承諾をイメージに焼き込む
# ENV COQUI_TOS_AGREED=1

# 3) Python — モデル作成前に設定する
import os
os.environ["COQUI_TOS_AGREED"] = "1"   # 下記の TTS() 呼び出しより前に設定する必要がある

from TTS.api import TTS
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")
# これでモデルは対話的なライセンスプロンプトなしに読み込まれる`,
        codeLanguage: 'python',
        callouts: [
          { type: 'warning', text: 'COQUI_TOS_AGREED=1は対話的なプロンプトを抑制するだけです — これはCPMLへのあなたの承諾であり、CPMLは依然として非商用ライセンスです。XTTS v2に商用権を付与するものではありません。' },
        ],
      },
      localVsCloud: {
        id: 'local-vs-cloud',
        title: 'ローカルTTSとElevenLabsおよびクラウドTTSの比較',
        content: 'ElevenLabs、Google Text-to-Speech、Azure Speechなどのクラウドのほうが良く聞こえる場合は今もあります。ここではローカルが競える点とクラウドが役立つ点を示します。',
        items: [
          '**品質：** 商用サービスのほうが安定して表情豊かなことがあります。自分の文章で比較してください。',
          '**遅延：** ローカル合成はネットワーク往復がありません。時間はハードウェア次第です。',
          '**費用：** クラウドは定額や従量課金、ローカルは機器と電気代です。ElevenLabsは月5〜99ドルのティア制。ローカルTTSは一度のハードウェア購入後0ドル。',
          '**クローン：** どちらも声を複製でき、本人の同意はどちらでも必要です。',
          '**プライバシー：** 完全ローカルの合成では文章と音声が手元に残ります。クラウドAPIは事業者のサーバーで処理します。',
          '**オフライン：** ローカルはダウンロード後はネット不要、クラウドAPIは接続が必要です。',
          '**クラウドが向く場合：** 高品質なナレーションや、機器なしで多くの声が必要なとき。',
          '**ローカルが向く場合：** 機密情報、組み込み機器、一括処理、ネットのない環境。',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: '選び方',
        content: '要件から適切なTTSエンジンへの意思決定フロー：',
        snippetBlocks: [
          { type: 'one-sentence', text: '声のクローン：XTTS v2かF5-TTS（非商用）、商用はTortoise。CPU：Piper。効果音：Bark。英語ナレーション：StyleTTS 2。' },
          { type: 'plain-terms', text: '個人のクローンはXTTS v2かF5-TTS、製品ならTortoise。Raspberry PiはPiper、ポッドキャストの効果音はBarkです。' },
        ],
        items: [
          '**声のクローンが必要？** → 非商用はXTTS v2かF5-TTS、商用はTortoise（Apache 2.0）。',
          '**CPUやRaspberry Piのみ？** → Piper。代替はKokoro。',
          '**笑い声や効果音？** → Bark。',
          '**自然な英語ナレーション？** → StyleTTS 2。',
          '**多くの言語？** → Piper（50以上の言語の音声）、XTTS v2（17言語、言語横断クローン）。',
          '**商用製品？** → Bark、Kokoro、Tortoise。PiperはGPL義務と音声ライセンスを確認のうえで。',
          '**製品でクローン音声を使う？** → Tortoise、または開示・同意の条件を守ってStyleTTS 2。',
          '**文章で声を指定したい？** → [Parler-TTS](https://github.com/huggingface/parler-tts)（Apache 2.0）。',
          '**音声アシスタントを作る？** → 出力はPiper。[ローカル音声アシスタントの構築](/ja/power-local-llm/build-local-voice-assistant-2026)を参照。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'XTTS v2でボイスクローニングに必要な参照オーディオの量は？',
            a: 'XTTS v2のモデルカードは6秒の音声を挙げ、Coqui TTSの文書は3秒からのクローンに触れています。音楽や雑音のない話者一人の録音を使い、結果が弱い場合は長めの音声で試してください。',
          },
          {
            q: 'Piper TTSを商用製品で使えますか？',
            a: '条件付きで使えます。エンジンはGPL-3.0-or-laterで、配布時はGPLの義務が生じます。音声は別ライセンスなので、元の音声を含めMODEL_CARDを確認してください。プロジェクトは音声の利用許諾を与えていません。',
          },
          {
            q: '対応言語が多いローカルTTSはどれですか？',
            a: '幅広さではPiperが50を超える言語の音声を持ちます。一つの声を言語をまたいでクローンするならXTTS v2の17言語です。Coquiは約1100言語のFairseqモデルも実行できます。',
          },
          {
            q: '最も人間らしいローカルTTSは？',
            a: '中立な順位表はありません。StyleTTS 2の著者は英語で人間並みの結果を報告しています。クローン音声ならXTTS v2とF5-TTSを、自分の文章で聴き比べてください。',
          },
          {
            q: 'XTTS v2を商用利用できますか？',
            a: 'できません。CPMLはモデルと出力の非商用利用のみを認めます。Coqui社は2024年1月に閉鎖し、商用ライセンスの販売元は見つかりませんでした。法的助言ではありません。XTTS v2はCoqui Public Model License（CPML）の下で公開されており、CPMLはモデルとその音声出力の個人・研究・趣味利用を許可しますが、商用利用 — 有料製品、SaaS、広告付きコンテンツ、クライアント業務 — を禁止しています。',
          },
          {
            q: 'Coqui CPMLライセンスを非対話的に承諾するには（Docker / CI）？',
            a: '環境変数COQUI_TOS_AGREEDを1に設定します。Coqui/XTTSライブラリは通常CPMLを表示して「y」の入力を待ちますが、これはDockerビルド、CI、ヘッドレスサーバーでハングします。COQUI_TOS_AGREED=1を設定すると承諾が記録され、プロンプトなしにモデルが読み込まれます。シェルやCIステップでは`export COQUI_TOS_AGREED=1`、Dockerfileでは`ENV COQUI_TOS_AGREED=1`、PythonではTTS()呼び出しの前に`os.environ["COQUI_TOS_AGREED"] = "1"`を使います。これはプロンプトを抑制するだけ — CPMLへの同意であり、商用権を付与するものではありません。',
          },
          {
            q: 'XTTS v2はいくつの音声と言語をサポートしていますか？',
            a: 'XTTS v2には名前付きの音声の固定カタログはありません — クローニングモデルであるため、6秒の参照クリップを与えるとその話者を再現します（リポジトリには手早くテストするための組み込み話者プリセットもいくつか同梱されています）。17言語で音声を生成します：英語、スペイン語、フランス語、ドイツ語、イタリア語、ポルトガル語、ポーランド語、トルコ語、ロシア語、オランダ語、チェコ語、アラビア語、中国語（zh-cn）、日本語、ハンガリー語、韓国語、ヒンディー語。クローニングは多言語対応です：一度音声をクローンすれば、17言語のいずれでも生成できます。',
          },
          {
            q: 'KokoroとPiper、軽量なCPU向けはどちら？',
            a: 'Kokoroは重みがApache 2.0の82Mの小型モデルです。Piperは50を超える言語の音声がありますが、エンジンはGPL-3.0で音声ごとにライセンスがあります。使う言語の音声を比べてください。Raspberry Piや常時稼働のアシスタントにはPiper、ミリ秒よりも品質が重要なデスクトップ/サーバーの読み上げにはKokoroです。',
          },
          {
            q: 'XTTS v2はリトアニア語に対応していますか？',
            a: 'いいえ。XTTS v2が対応するのは正確に17言語です：英語、スペイン語、フランス語、ドイツ語、イタリア語、ポルトガル語、ポーランド語、トルコ語、ロシア語、オランダ語、チェコ語、アラビア語、中国語（zh-cn）、日本語、ハンガリー語、韓国語、ヒンディー語。リトアニア語はこのリストに含まれておらず、追加の公式ロードマップもありません。リトアニア語の音声合成にはPiper（GPL-3.0-or-later）のボイスリポジトリにリトアニア語ボイスパックがあります — 対応状況はコミュニティ提供で変動するため、Hugging FaceのPiperボイス一覧で最新の有無を確認してください。',
          },
          {
            q: 'XTTS v2はカザフ語に対応していますか？',
            a: 'いいえ。XTTS v2が対応するのは正確に17言語です：英語、スペイン語、フランス語、ドイツ語、イタリア語、ポルトガル語、ポーランド語、トルコ語、ロシア語、オランダ語、チェコ語、アラビア語、中国語（zh-cn）、日本語、ハンガリー語、韓国語、ヒンディー語。カザフ語はこのリストに含まれておらず、追加の公式ロードマップもありません。カザフ語の音声合成にはHugging FaceのPiper（GPL-3.0-or-later）ボイスリポジトリでコミュニティ提供の対応状況を確認してください — 対応状況は変動します。',
          },
          {
            q: 'XTTS v2はウクライナ語に対応していますか？',
            a: 'いいえ。XTTS v2が対応するのは正確に17言語です：英語、スペイン語、フランス語、ドイツ語、イタリア語、ポルトガル語、ポーランド語、トルコ語、ロシア語、オランダ語、チェコ語、アラビア語、中国語（zh-cn）、日本語、ハンガリー語、韓国語、ヒンディー語。ウクライナ語はこのリストに含まれておらず、追加の公式ロードマップもありません。ウクライナ語の音声合成にはHugging FaceのPiper（GPL-3.0-or-later）ボイスリポジトリでコミュニティ提供の対応状況を確認してください — 対応状況は変動します。',
          },
          {
            q: 'Coqui STTはCoqui TTSやXTTS v2と同じものですか？',
            a: 'いいえ、別のプロジェクトです。Coqui STTはMozilla DeepSpeechから派生した音声認識エンジンで、READMEには積極的な保守を終了したと書かれています。Coqui TTS（ツールキット、MPL 2.0）やXTTS v2（モデル、CPML）とは異なります。ローカルの音声認識にはWhisper.cppやfaster-whisperを検討してください（[ローカル音声認識の比較](/ja/power-local-llm/local-whisper-stt-comparison)）。',
          },
          {
            q: 'Coqui Public Model License（CPML）とは何を許可するライセンスですか？',
            a: 'CPMLはXTTS v2の重みのライセンスです。モデルと出力の非商用利用のみを認め、個人の制作、研究、企業での試験・評価などが該当します。収益を生む利用は除外されます。法的助言ではありません。',
          },
          {
            q: 'F5-TTSは商用利用できますか？',
            a: 'コードはMITですが、公開重みは学習データEmiliaのためCC-BY-NCで、非商用です。適切なライセンスのデータで自ら学習したモデルは別の扱いになります。専門家にご相談ください。',
          },
          {
            q: '会社の閉鎖後もCoqui TTSは保守されていますか？',
            a: 'はい。Idiapのフォーク[`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS)が`coqui-tts`として公開されています。元のリポジトリは停止状態です。',
          },
          {
            q: 'Barkで音楽は作れますか？',
            a: '`[music]`などのタグで短い音楽や歌の断片を生成できます。音楽生成専用ではなく、結果にはばらつきがあります。',
          },
          {
            q: '声のクローンに向く無料のローカルTTSは？',
            a: '非商用ならXTTS v2とF5-TTSを試してください。商用ではTortoise（Apache 2.0）がクローンに対応し、StyleTTS 2も開示・同意の条件下で使えます。',
          },
          {
            q: 'Apple SiliconのMacでXTTS v2は動きますか？',
            a: '動きます。通常はCPU実行で、NVIDIA GPUより遅くなります。リアルタイム用途の前に手元の文章で試してください。',
          },
          {
            q: 'XTTS v2はどこでダウンロードでき、デモはありますか？',
            a: 'モデルは[huggingface.co/coqui/XTTS-v2](https://huggingface.co/coqui/XTTS-v2)にあり、`coqui-tts`は初回に自動取得します。ブラウザの[デモ](https://huggingface.co/spaces/coqui/xtts)もありますが、アップロードした音声は手元から外へ出ます。',
          },
          {
            q: 'XTTS v2はドイツ語に対応していますか？',
            a: 'はい。ドイツ語（`de`）は17言語の一つで、別言語の参照音声からのクローンにも対応します。出力には非商用のCPMLが適用されます。',
          },
          {
            q: '民生機器にTTSを組み込む場合のライセンスの選択肢は？',
            a: 'Kokoro（Apache 2.0）のような寛容な重み、またはGPLの義務を満たしたPiperと、系譜全体が商用可の音声を検討してください。XTTS v2とF5-TTSの重みは非商用です。音素化部分（espeak-ngはGPL）も確認し、法律の専門家に相談してください。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'ソース',
        items: [
          '[Piper (piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — Piperエンジン、導入と文書',
          '[Piper LICENSING.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) — Piperの音声ごとのライセンス',
          '[Piper COMMERCIAL_USE.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — 商用利用できるPiper音声',
          '[piper-voices (Hugging Face)](https://huggingface.co/rhasspy/piper-voices) — Piperの音声ファイル',
          '[Piper samples](https://rhasspy.github.io/piper-samples/) — Piperの音声サンプル',
          '[coqui-ai-TTS (Idiap)](https://github.com/idiap/coqui-ai-TTS) — 保守されているCoqui TTSフォーク',
          '[XTTS docs](https://coqui-tts.readthedocs.io/en/latest/models/xtts.html) — XTTSの文書',
          '[XTTS-v2 (Hugging Face)](https://huggingface.co/coqui/XTTS-v2) — XTTS v2のモデルファイル',
          '[XTTS-v2 LICENSE.txt (CPML)](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — CPML全文',
          '[F5-TTS](https://github.com/SWivid/F5-TTS) — F5-TTSのコードとライセンス注記',
          '[Bark](https://github.com/suno-ai/bark) — Barkのコードと注意点',
          '[StyleTTS 2](https://github.com/yl4579/StyleTTS2) — StyleTTS 2のコードとモデル条件',
          '[Kokoro](https://github.com/hexgrad/kokoro) — Kokoroのコードと重み',
          '[Tortoise TTS](https://github.com/neonbjb/tortoise-tts) — Tortoise TTSのコード（Apache 2.0）',
        ],
      },
      countrySpecific: {
        id: 'country-specific-ja',
        title: '日本語TTS完全ガイド：VOICEVOX・Style-Bert-VITS2・XTTS v2',
        content: [
          'VOICEVOXは日本語音声合成で広く使われている無料ソフトです。利用規約と各キャラクター（音声ライブラリ）の規約があり、商用利用ではクレジット表記などの条件を確認する必要があります。PiperやXTTS v2とは別の系統です。',
          '日本語の音声合成では漢字の読みの処理が課題です。日本語向けのソフトは内部で処理します。Coqui TTSで日本語を扱う場合は追加の依存関係（`coqui-tts[ja]`）が必要です。',
        ],
        items: [
          '**VOICEVOX：** 無料でオフライン動作。四国めたん、ずんだもんなどの声があります。利用条件は[公式の利用規約](https://voicevox.hiroshiba.jp/term/)と各音声の規約で確認してください。',
          '**Style-Bert-VITS2：** 感情表現を調整でき、学習データがあれば話者モデルも作れます。コードは[AGPL-3.0](https://github.com/litagin02/Style-Bert-VITS2)です。',
          '**XTTS v2の日本語対応：** 17言語の一つで、声のクローンに対応します。非商用（CPML）です。',
          '**個人情報への配慮：** 声の録音は個人情報になり得ます。ローカル処理なら外部送信を避けられますが、利用目的の扱いや本人の同意は用途ごとに確認してください。法的助言ではありません。',
          '**情報源：** VOICEVOX公式サイトと各プロジェクトのGitHubで最新情報を確認してください。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Coqui TTSレビュー](/ja/power-local-llm/coqui-tts-review) — 本ガイドで扱うCoqui TTSツールキットの専用レビュー。Coqui AI閉鎖後の保守状況も解説。',
          '[XTTS v2レビュー](/ja/power-local-llm/xtts-v2-review) — XTTS v2モデル自体の専用レビュー。実際の使用コマンドと非商用CPMLライセンスを解説。',
          '[Barkレビュー](/ja/power-local-llm/bark-tts-review) — 笑い声などの非音声サウンドを追加できるがボイスクローニングには対応していない、SunoのMITライセンス生成音声モデルの専用レビュー。',
          '[StyleTTS 2レビュー](/ja/power-local-llm/styletts-2-review) — コロンビア大学のMITライセンス、スタイル拡散音声モデルの専用レビュー。READMEの開示条件とメンテナンス状況を解説。',
          '[2026年の完全オフライン音声アシスタント構築](/ja/power-local-llm/build-local-voice-assistant-2026) — PiperまたはCoqui TTSをWhisper + LLM + TTSパイプラインの出力レイヤーとして使用。',
          '[ローカル音声認識2026：Whisper.cpp vs faster-whisper](/ja/power-local-llm/local-whisper-stt-comparison) — 音声パイプラインの入力側。',
          '[ローカルマルチモーダルAIパイプライン2026](/ja/power-local-llm/local-multimodal-pipeline-voice-vision-text) — 完全なマルチモーダルスタックの音声出力レイヤーとしてTTSを統合。',
          '[ローカルLLM向けベストバジェットGPU](/ja/local-llms/best-budget-gpus-local-llm) — XTTS v2、F5-TTS、Bark、またはStyleTTS 2を実行するためのGPU選択。',
          '[コンテンツクリエイター向けベストAI音声合成](/ja/prompt-bites/best-ai-text-to-speech-for-content-creators) — Piper vs Coqui XTTS vs ElevenLabs Local：音声品質とレイテンシ比較。',
        ],
      },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-12',
    lastFactChecked: '2026-12-12',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: '本地TTS与声音克隆许可证2026：哪些引擎允许商业使用（Piper、XTTS v2、F5-TTS、Coqui）',
    seoTitle: 'XTTS v2官方许可证(CPML)：商用指南2026',
    intro:
      '本地文本转语音引擎能用于商业产品吗？这取决于代码许可证，以及单独的模型权重和语音许可证。Piper 采用 GPL-3.0-or-later（不是 MIT），每个 Piper 语音都有自己的许可证。Bark 为 MIT，Kokoro 和 Tortoise 为 Apache 2.0，Coqui TTS 工具包为 MPL 2.0。StyleTTS 2 的代码为 MIT，但预训练模型要求告知听众语音为合成。XTTS v2（Coqui Public Model License，CPML）和公开发布的 F5-TTS 权重（CC-BY-NC）仅限非商业使用。本指南列出各引擎的许可证，说明用于 Docker 和 CI 的 COQUI_TOS_AGREED 变量，并比较硬件需求和声音克隆。内容仅为事实参考，不构成法律建议；商用前请自行阅读各许可证。',
    metaDescription:
      'XTTS v2的官方CPML许可证全文（非商业），链接自Hugging Face。Piper=GPL-3.0-or-later，F5-TTS=CC-BY-NC。含许可证对照表与VRAM对比。2026版。',
    heroImage: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-zh.webp',
    twitterDescription:
      '本地 TTS 许可证：XTTS v2（CPML）和 F5-TTS 权重（CC-BY-NC）仅限非商用。Piper 引擎为 GPL-3.0-or-later，语音逐个授权。Bark 为 MIT，Kokoro 和 Tortoise 为 Apache 2.0。',
    readTime: '阅读约16分钟',
    educationalLevel: 'Intermediate',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**CPU 和嵌入式场景选 Piper。** 无需 GPU，提供 50 多种语言的语音。引擎为 GPL-3.0-or-later（原为 MIT），每个语音另有许可证。',
          '**XTTS v2 可凭一小段音频以 17 种语言克隆声音，但仅限非商用（CPML）。** 显存大约按 4–6 GB 准备。在 Docker/CI 中用 `COQUI_TOS_AGREED=1` 接受 CPML。',
          '**F5-TTS 是基于流匹配的零样本克隆方案。** 代码为 MIT，公开权重为 CC-BY-NC，即非商用。',
          '**Coqui TTS 是支持多种模型的工具包（MPL 2.0）。** 公司于 2024 年 1 月关闭，由 Idiap 分支继续开发。各模型许可证单独计算。它支持多个后端（Tacotron2、VITS、XTTS）、声音克隆和20+种语言，采用MPL 2.0许可证。',
          '**Bark 还能生成笑声、叹息和简单音效等非语言声音。** 每次输出会有差异。许可证为 MIT。',
          '**StyleTTS 2 侧重自然的英语语音。** 作者称其在自家听测中达到真人水平。代码为 MIT；预训练模型要求在未获说话人同意时告知听众为合成语音。',
          '**商业使用：** Bark、Kokoro、Tortoise 许可宽松；Piper、StyleTTS 2 和 Coqui 有条件；XTTS v2 与 F5-TTS 权重仅限非商用。不构成法律建议。',
          '**ElevenLabs 等云服务有时仍更好听。** 当隐私、持续成本或离线运行更重要时，本地 TTS 更合适。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速概览',
        items: [
          '**轻量、适合 CPU：** Piper，其次是 Kokoro。',
          '**多语言克隆：** XTTS v2，17 种语言（非商用）。',
          '**零样本克隆：** F5-TTS（公开权重非商用）。',
          '**工具包：** Coqui TTS，由 `coqui-tts` 分支维护。',
          '**非语言声音：** Bark。',
          '**英语朗读：** StyleTTS 2。',
          '**可商用：** Bark（MIT）、Kokoro 和 Tortoise（Apache 2.0）；Piper（GPL）和 StyleTTS 2 有条件。**非商用：** XTTS v2、F5-TTS 权重。',
          '**XTTS v2 的声音与语言：** 由你提供参考音频，也有内置说话人。语言：en, es, fr, de, it, pt, pl, tr, ru, nl, cs, ar, zh-cn, ja, hu, ko, hi。',
          '**XTTS v2 硬件：** 显存约 4–6 GB 可作参考；用 CPU 会慢很多。',
          '**在 CI/Docker 中接受 CPML：** `export COQUI_TOS_AGREED=1`',
          '**显存粗略参考：** Piper 不需要；Kokoro 可不需要；StyleTTS 2 为 2–4 GB；F5-TTS 3–5 GB；XTTS v2 4–6 GB；Tortoise 约 4 GB；Bark 8 GB（小模型）到 12 GB（完整）。',
        ],
      },
      whyLocalTTS: {
        id: 'why-local-tts',
        title: '为什么本地TTS很重要',
        content: '云端 TTS 服务（ElevenLabs、Google TTS、Amazon Polly、Azure Speech）使用方便，但通常按字符或订阅收费，文本在服务商服务器上处理，并且需要联网。完全本地的 TTS 可避免这三点。',
        items: [
          '**隐私：** 您的文本内容永远不会离开您的设备。对医疗口述、法律摘要、私人日记朗读或机密文件读取至关重要。',
          '**成本：** 云端 TTS 通常按字符或订阅收费；本地方案改为承担硬件和电费。',
          '**延迟：** 没有网络往返，响应时间取决于硬件和模型。Piper 专为快速本地合成设计。',
          '**定制：** 声音克隆（XTTS v2、F5-TTS、Tortoise）可用短录音生成声音。请只克隆获得授权的声音，并核对模型许可证。',
          '**离线操作：** 在飞机上、安全设施中、没有互联网的偏远地区均可工作。适用于信息亭和设备的嵌入式语音界面。',
          '**智能家居：** Piper 是本地语音界面的常见选择，无需 GPU。与 Home Assistant 集成的离线语音助手见[智能家居本地语音助手 →](/zh/smart-home/local-voice-assistant-smart-home)。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '对比表',
        content: '并列比较各引擎的克隆、语言、硬件和许可证。',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-zh.webp',
          imageCaption: '显存近似值：Piper 用 CPU 运行；Bark 视设置约 2–12 GB，Tortoise 约 4 GB。',
snippetBlocks: [
          { type: 'one-sentence', text: 'Piper 和 Kokoro 可在 CPU 上运行；XTTS v2 和 F5-TTS 能克隆声音但权重非商用；Bark 可加笑声和音效；StyleTTS 2 面向英语朗读。' },
          { type: 'plain-terms', text: '简单离线朗读选 Piper，非商用克隆选 XTTS v2 或 F5-TTS，商用克隆选 Tortoise，音效选 Bark。' },
        ],
        note: '速度和质量为相对定性描述，并非基准测试结果。显存数值为近似值。',
        columns: [
          '工具',
          '质量',
          '速度',
          '声音克隆',
          '多语言',
          'VRAM',
          '许可证',
        ],
        rows: [
          { '工具': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', '质量': '良好', '速度': '很快（CPU）', '声音克隆': '否', '多语言': '支持（50+ 语言）', 'VRAM': '仅CPU', '许可证': 'GPL-3.0' },
          { '工具': '[Kokoro](https://github.com/hexgrad/kokoro)', '质量': '很好', '速度': '快（CPU）', '声音克隆': '否', '多语言': '8 种语言', 'VRAM': 'CPU / 1〜2 GB', '许可证': 'Apache 2.0' },
          { '工具': '[Coqui TTS](https://github.com/idiap/coqui-ai-TTS)', '质量': '很好', '速度': '中等', '声音克隆': '支持（视模型）', '多语言': '是（20+语言）', 'VRAM': '2〜4 GB', '许可证': 'MPL 2.0（代码）' },
          { '工具': '[XTTS v2](https://huggingface.co/coqui/XTTS-v2)', '质量': '优秀', '速度': '慢', '声音克隆': '是', '多语言': '是（17种语言）', 'VRAM': '4〜6 GB', '许可证': 'CPML（非商用）' },
          { '工具': '[F5-TTS](https://github.com/SWivid/F5-TTS)', '质量': '优秀', '速度': '中快', '声音克隆': '是（零样本）', '多语言': '是（多语言）', 'VRAM': '3〜5 GB', '许可证': 'CC-BY-NC（权重）' },
          { '工具': '[Bark](https://github.com/suno-ai/bark)', '质量': '独特 / 可变', '速度': '慢', '声音克隆': '有限', '多语言': '是（多语言）', 'VRAM': '2–12 GB', '许可证': 'MIT' },
          { '工具': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', '质量': '优秀（英语）', '速度': '中等', '声音克隆': '支持（零样本）', '多语言': '主要英语', 'VRAM': '2〜4 GB', '许可证': 'MIT（代码）' },
          { '工具': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', '质量': '优秀', '速度': '慢', '声音克隆': '是', '多语言': '主要英语', 'VRAM': '约 4 GB', '许可证': 'Apache 2.0' },
        ],
      },
      latencyTable: {
        id: 'latency-table',
        title: '首段音频延迟：可以预期什么',
        content: '这些引擎没有统一的延迟基准，因此本表不给出毫秒数。请在自己的硬件上、模型已加载的状态下实测。',
        columns: [
          '引擎',
          '无 GPU 时',
          '预期情况',
        ],
        rows: [
          { '引擎': 'Piper', '无 GPU 时': '可以', '预期情况': '为快速本地合成设计，保持模型常驻' },
          { '引擎': 'Kokoro', '无 GPU 时': '可以', '预期情况': '82M 小模型，很轻量' },
          { '引擎': 'F5-TTS', '无 GPU 时': '可以但慢', '预期情况': '建议使用 GPU' },
          { '引擎': 'XTTS v2', '无 GPU 时': '可以但慢', '预期情况': '流式模式可缩短等待' },
          { '引擎': 'Bark', '无 GPU 时': '可以但很慢', '预期情况': '按整段生成' },
          { '引擎': 'StyleTTS 2', '无 GPU 时': '可以但较慢', '预期情况': 'GPU 有帮助' },
        ],
      },
      piperDeep: {
        id: 'piper',
        title: 'Piper TTS — 轻量级本地语音合成',
        content: '**Piper 是快速的本地神经语音合成引擎，现由 Open Home Foundation 旗下开发。** 它用 espeak-ng 做音素化、运行 ONNX 语音，在树莓派上无需 GPU。当前为 1.9 系列（撰写时为 1.9.1），基金会正在招募维护者。',
        items: [
          '**架构：** 基于 VITS 的语音，用 ONNX Runtime 运行；可用 `--cuda` 启用 GPU。',
          '**安装：** `pip install piper-tts`（Python 3.9 或更高）。自 1.9.0 起 Python 包名为 `piper_tts`；旧的 `import piper` 已弃用，将在 2.0 移除。',
          '**用法：** `python3 -m piper_tts.download_voices zh_CN-chaowen-medium`，然后 `python3 -m piper_tts -m zh_CN-chaowen-medium -f test.wav -- \'你好。\'`（中文语音可能会下载额外模型）',
          '**语音：** [语音列表](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md)涵盖 50 多种语言。',
          '**语音许可证：** 各不相同。请阅读 `MODEL_CARD`，包括其基础语音。[商用清单](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md)列出训练链条全部允许商用的语音；许多基于 `lessac` 的语音不在其中。',
          '**硬件：** CPU 即可，包括 Apple Silicon 和树莓派。重复请求时建议使用内置 Web 服务器。',
          '**试听：** [Piper 语音样本](https://rhasspy.github.io/piper-samples/)',
          '**适用：** 家庭助手、自助终端、嵌入式语音和私密朗读。',
          '**限制：** 不能用短音频克隆声音，新声音需要训练。质量"良好" — 听起来自然，但与XTTS v2或StyleTTS 2相比明显是合成音。',
          '**引擎许可证：** GPL-3.0-or-later（已归档的 [rhasspy/piper](https://github.com/rhasspy/piper) 曾为 MIT）。分发 Piper 或内嵌它的软件时需履行 GPL 义务，请按产品核对。开发仓库：[OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)。',
          '**替代方案 Kokoro：** [Kokoro](https://github.com/hexgrad/kokoro) 是 8200 万参数的开放权重模型（Apache 2.0），无需大显卡。请用自己的文本对比。如果Piper的质量不能满足您的需求，但您无法负担GPU VRAM，[Kokoro](https://github.com/hexgrad/kokoro)值得测试。',
        ],
      },
      coquiDeep: {
        id: 'coqui',
        title: 'Coqui TTS — 开源工具包',
        content: '**Coqui TTS 是支持多种模型架构、声音克隆和声音转换的 Python 语音合成工具包。** Coqui 公司于 2024 年 1 月关闭，Idiap 研究所的分支（`coqui-tts`）继续开发。该工具包支持Tacotron2、VITS和XTTS后端。',
        items: [
          '**安装：** 先安装适合硬件的 PyTorch，再执行 `pip install coqui-tts`（Python 3.10–3.14）。旧的 `TTS` 包已停止更新。PyPI上原来的`TTS`包已不再更新；`coqui-tts`是目前活跃维护的分支所发布的包（CLI仍是`tts`，导入方式仍是`from TTS.api import TTS`）。模型在首次使用时自动下载。',
          '**克隆：** `tts --text "你好" --model_name tts_models/multilingual/multi-dataset/xtts_v2 --speaker_wav sample.wav --language_idx zh-cn --out_path output.wav`（XTTS v2，非商用；中文需额外依赖 `coqui-tts[zh]`）',
          '**模型：** XTTS v2（CPML）、YourTTS（CC BY-NC-ND 4.0）、VCTK 等 VITS 模型（固定音色，不能克隆你的音频），以及 OpenVoice v2 等声音转换模型（标注为 MIT）。',
          '**语言：** 用 `tts --list_models` 查看；另支持约 1100 种语言的 Fairseq 模型。',
          '**硬件：** 小型 VITS 模型占用很少，XTTS v2 约需 4–6 GB 显存。',
          '**现状：** 原仓库 [`coqui-ai/TTS`](https://github.com/coqui-ai/TTS) 已停滞，[`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS) 在维护。',
          '**许可证：** 工具包代码为 MPL 2.0，可商用，但对 MPL 文件的修改须保持源码可得。各模型另有许可证。',
          '**适合：** 想用一套 Python API 调用多种模型的开发者。',
          '**试听：** [XTTS 演示](https://huggingface.co/spaces/coqui/xtts)。',
        ],
      },
      xttsDeep: {
        id: 'xtts',
        title: 'XTTS v2 — 多语言声音克隆',
        content: '**XTTS v2 是 Coqui 的多语言声音克隆模型。** 它用一小段参考音频克隆声音，并能用该声音说 17 种语言，包括说话人从未录过的语言。',
        items: [
          '**架构：** 借鉴 Tortoise 思路的 GPT 式自回归模型，以参考音频为条件。',
          '**克隆：** 模型卡给出的是 6 秒音频；单人、干净的录音效果更好。',
          '**跨语言克隆：** 用一种语言克隆，用另一种语言生成。',
          '**语言（17 种）：** 英语、西班牙语、法语、德语、意大利语、葡萄牙语、波兰语、土耳其语、俄语、荷兰语、捷克语、阿拉伯语、中文（zh-cn）、日语、匈牙利语、韩语和印地语。',
          '**声音：** 没有固定音色目录。内置说话人用于试用，通常提供自己的 `speaker_wav`。',
          '**硬件：** 显存约 4–6 GB 可作参考；用 CPU 明显更慢。',
          '**流式输出：** Coqui TTS 文档称流式推理延迟低于 200 毫秒，实际取决于硬件。',
          '**下载与演示：** 模型文件在 [Hugging Face](https://huggingface.co/coqui/XTTS-v2)，另有[在线演示](https://huggingface.co/spaces/coqui/xtts)。',
          '**许可证：** CPML，模型及其输出仅限非商用。见[非交互式接受 CPML](#cpml-noninteractive)。CPML允许对模型**及其音频输出**进行个人、研究和爱好用途，但未经单独的商业协议禁止商业使用（任何付费产品、SaaS、广告支持内容或客户工作）。',
        ],
        codeBlock: `from TTS.api import TTS\n\n# Load XTTS v2 model\ntts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")\n\n# Clone voice from 6-second reference audio and synthesize in any of 17 languages\ntts.tts_to_file(\n    text="Bonjour, je suis votre assistant vocal.",\n    speaker_wav="reference_voice.wav",   # 6+ seconds of the target speaker\n    language="fr",                        # Output in French using the cloned voice\n    file_path="output.wav"\n)`,
        codeLanguage: 'python',
        callouts: [
          { type: 'warning', text: 'XTTS v2 及其音频输出受非商业的 CPML 约束。Coqui 公司于 2024 年 1 月关闭，我们未找到出售商业许可证的主体。商用克隆可考虑 Tortoise（Apache 2.0）。不构成法律建议，部署前请阅读 CPML。' },
        ],
      },
      barkDeep: {
        id: 'bark',
        title: 'Bark — 超越语音的生成式音频',
        content: '**Bark（由Suno AI开发）是一个生成式文字转音频模型，可从文本提示生成语音、音乐、笑声、咳嗽、叹息和环境声音。** 它不是传统的TTS引擎 — 而是将文本提示解释为音频生成指令的生成模型。',
        items: [
          '**非语言声音：** `[laughs]`、`[sighs]`、`[clears throat]`、`[music]` 等标签可引导 Bark 生成这些声音。',
          '**可控性较弱：** 每次输出不同，可能偏离文本。质量不一致 — 有些输出出色，有些有噪音或难以理解的片段。',
          '**速度：** 项目称在企业级 GPU 上大致实时；旧显卡和 CPU 慢很多。',
          '**Apple Silicon：** 不要指望实时，请在自己的 Mac 上测试。',
          '**适用：** 创意音频、播客音效、互动小说。',
          '**显存：** 完整模型约 12 GB，设置 `SUNO_USE_SMALL_MODELS=True` 约 8 GB，启用卸载可更低。',
          '**安装：** `pip install git+https://github.com/suno-ai/bark.git`（项目提醒 `pip install bark` 是另一个包）。',
          '**许可证：** MIT，可商用。',
          '**限制：** 只有预设说话人，不支持自定义声音克隆。Bark附带的"语音预设"是近似的 — 不是真正的声音克隆系统。',
        ],
      },
      styleTtsDeep: {
        id: 'styletts',
        title: 'StyleTTS 2 — 英语语音合成',
        content: '**StyleTTS 2 是采用风格扩散的语音合成模型。** 作者称其在 LJSpeech 数据集的听测中达到或超过真人录音。',
        items: [
          '**架构：** 风格扩散，配合大型语音语言模型进行对抗训练。从学习到的说话风格分布中采样，而不是将文本确定性地映射到音频。',
          '**质量：** 上述结果来自作者自己的研究，请用自己的文本测试。',
          '**适用：** 英语朗读与配音。',
          '**安装：** 克隆 GitHub 仓库、安装依赖并下载权重。推理依赖 GPL 许可的音素化库，详见 README。',
          '**语言：** 以英语为主，其他语言需自行训练。不建议用于非英语场景。',
          '**声音克隆：** LibriTTS 模型支持用参考音频做零样本说话人适配。',
          '**显存：** 粗略参考约 2–4 GB。',
          '**试听：** [GitHub 上的 StyleTTS 2](https://github.com/yl4579/StyleTTS2)',
          '**许可证：** 代码为 MIT。使用预训练模型时，若未获说话人许可，须告知语音为合成。',
        ],
      },
      f5TtsDeep: {
        id: 'f5tts',
        title: 'F5-TTS — 零样本声音克隆',
        content: '**F5-TTS 是基于流匹配、可用短参考音频零样本克隆声音的模型。** 项目维护活跃（2026 年 11 月发布 1.2.0）。',
        items: [
          '**架构：** 扩散 Transformer 上的流匹配。',
          '**克隆：** 几秒参考音频即可，无需微调。',
          '**质量：** 请用自己的声音和文本与 XTTS v2 对比；本文不引用分数。',
          '**速度：** 很大程度取决于 GPU 和设置。',
          '**语言：** 基础模型以英语和中文为主，社区模型扩展其他语言，各有许可证。',
          '**Apple Silicon：** 有社区 MLX 移植版 [f5-tts-mlx](https://github.com/lucasnewman/f5-tts-mlx)。',
          '**显存：** 粗略参考约 3–5 GB。',
          '**安装：** `pip install f5-tts`，或从 [GitHub](https://github.com/SWivid/F5-TTS) 克隆。',
          '**许可证：** 代码为 MIT；因训练数据 Emilia，公开权重为 CC-BY-NC，仅限非商用。',
        ],
      },
      licenseBreakdown: {
        id: 'licenses',
        title: '许可证与商业使用 — 我能商用这款TTS引擎吗？',
        content: '许可证决定你能发布什么。宽松许可证（MIT、Apache 2.0）允许商用；GPL、MPL 以及带告知要求的模型为有条件允许；CPML 和 CC-BY-NC 权重仅限非商用。下表列出各引擎的许可证和结论。受限引擎（CPML、CC-BY-NC-4.0）为非商用 — 将其用于付费产品、SaaS、广告支持内容或客户工作需要单独的协议。',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-license-matrix-hero-zh.webp',
          imageCaption: '许可证一览：Bark、Kokoro、Tortoise 宽松；Piper 为 GPL；XTTS v2 和 F5-TTS 权重非商用。',
snippetBlocks: [
          { type: 'one-sentence', text: '商业产品中，Bark（MIT）、Kokoro 和 Tortoise（Apache 2.0）宽松；Piper（GPL）、StyleTTS 2 和 Coqui 有条件；XTTS v2 和 F5-TTS 权重仅限非商用。' },
          { type: 'plain-terms', text: '代码许可证和模型或语音许可证要分别核对。XTTS v2 和 F5-TTS 权重不可商用。' },
        ],
        columns: ['工具', '许可证', '商业使用？', '主要条件'],
        rows: [
          { '工具': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', '许可证': 'GPL-3.0-or-later', '商业使用？': '有条件可以', '主要条件': '分发时须履行 GPL 义务，逐个核对语音' },
          { '工具': '[Kokoro](https://github.com/hexgrad/kokoro)', '许可证': 'Apache 2.0', '商业使用？': '可以', '主要条件': '附带 Apache 2.0 声明' },
          { '工具': '[Coqui TTS（工具包）](https://github.com/idiap/coqui-ai-TTS)', '许可证': 'MPL 2.0（代码）', '商业使用？': '有条件可以', '主要条件': '模型许可各异（XTTS v2 为 CPML）' },
          { '工具': '[XTTS v2（模型）](https://huggingface.co/coqui/XTTS-v2)', '许可证': 'CPML', '商业使用？': '否，非商用', '主要条件': '公司关闭后未发现出售许可' },
          { '工具': '[F5-TTS](https://github.com/SWivid/F5-TTS)', '许可证': 'CC-BY-NC（权重）', '商业使用？': '否，非商用', '主要条件': '代码 MIT，公开权重非商用' },
          { '工具': '[Bark](https://github.com/suno-ai/bark)', '许可证': 'MIT', '商业使用？': '可以', '主要条件': '附带 MIT 声明' },
          { '工具': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', '许可证': 'MIT（代码）', '商业使用？': '有条件可以', '主要条件': '未获同意须标明合成语音' },
          { '工具': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', '许可证': 'Apache 2.0', '商业使用？': '可以', '主要条件': '附带声明；克隆声音须获同意' },
        ],
        callouts: [
          { type: 'note', text: 'Coqui TTS 工具包代码（MPL 2.0）与 XTTS v2 权重（CPML）的许可证不同。工具包可按 MPL 2.0 商用，但加载的每个模型另有许可证，需逐一核对。CPML 限制适用于 XTTS v2 权重及其输出。' },
          { type: 'warning', text: '本文为事实参考，非法律意见。许可证会变更，边缘情形（声音同意、数据集条款、每个语音模型的许可证）也很重要。商业部署前请自行阅读每款引擎的许可证文件，并咨询律师。' },
        ],
      },
      cpmlExplained: {
        id: 'cpml-explained',
        title: '什么是 Coqui Public Model License（CPML）？',
        content:
          'Coqui Public Model License（CPML）适用于 XTTS v2 模型权重。它不是 Coqui TTS 工具包代码的许可证（MPL 2.0），也不是开源许可证。权重可公开下载，但许可证不授予商用权利。Coqui 公司于 2024 年 1 月关闭，我们未找到出售商业许可证的主体，因此请按仅限非商用来规划。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Coqui Public Model License（CPML）是 Coqui AI 为 XTTS v2 模型权重制定的专属非商用许可证 —— 允许个人、研究和学术用途，但禁止商业使用，且目前没有官方商用许可证在售。',
          },
          {
            type: 'plain-terms',
            text: 'CPML 是独立于 Coqui TTS 工具包 MPL 2.0 代码许可证的另一份许可证 —— 专门适用于 XTTS v2 模型权重及其音频输出。在将 XTTS v2 用于任何产生收入的用途之前，请自行阅读 CPML 全文。',
          },
        ],
        items: [
          '**全称：** Coqui Public Model License（CPML）—— Coqui AI 专为 XTTS v2 模型权重撰写的源代码可见、非商用许可证。',
          '**商业使用、官方状态：** 不允许。CPML 文本明确限制商业使用，且目前没有官方商用许可证在售 —— Coqui Inc 已于 2024 年 1 月关闭。',
          '**CPML 的非商用范围：** 允许个人使用、研究和学术工作，包括使用生成的音频输出 —— 只要该部署不产生收入。',
          '**并非开源：** 开放源代码促进会（OSI）未认证 CPML。尽管模型权重可公开下载，它仍是「源代码可见」而非开源。',
          '**适用于模型权重，而非工具包：** CPML 规范的是 XTTS v2 模型文件本身。周边的 Coqui TTS 工具包代码单独以 MPL 2.0 许可，在披露修改内容的条件下允许商业使用。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '本文为事实参考，非法律意见。在依据本摘要做出商业决策之前，请自行阅读官方 CPML 全文，并咨询律师。',
          },
        ],
      },
      cpmlNonInteractive: {
        id: 'cpml-noninteractive',
        title: '非交互式接受CPML（COQUI_TOS_AGREED）',
        content: '首次加载受CPML约束的XTTS / Coqui模型时，库会打印许可证条款并等待你输入「y」以接受。该交互式提示会在Docker构建、CI管道和无头服务器中卡住。要非交互式接受CPML，请将`COQUI_TOS_AGREED`环境变量设为`1` — 这会记录你在模型加载前已阅读并同意Coqui Public Model License。它不会改变许可证：CPML仍为非商用，设置该变量是你对这些条款的同意，而非对它们的豁免。',
        snippetBlocks: [
          { type: 'one-sentence', text: '设置环境变量COQUI_TOS_AGREED=1，即可在Docker、CI或任何无头环境中无需交互式提示地接受Coqui Public Model License（CPML）。' },
          { type: 'plain-terms', text: '在shell或Dockerfile中使用`export COQUI_TOS_AGREED=1`；在Python中于导入或加载模型前设置`os.environ["COQUI_TOS_AGREED"] = "1"`。两种方式都能让模型加载时无需等待键盘输入。' },
        ],
        items: [
          '**Shell / CI：** 运行脚本前执行`export COQUI_TOS_AGREED=1`。',
          '**Docker：** 在Dockerfile中加入`ENV COQUI_TOS_AGREED=1`，或向`docker run`传入`-e COQUI_TOS_AGREED=1`。',
          '**Python（在模型加载前设置）：** `import os; os.environ["COQUI_TOS_AGREED"] = "1"` — 必须在`TTS(...)`实例化XTTS模型之前运行。',
          '**它的作用：** 记录对CPML的非交互式接受，使模型加载不会卡在`y/n`提示上。它不是商业许可证，也不会移除非商用限制。',
        ],
        codeBlock: `# 1) Shell / CI — accept the CPML once for the session
export COQUI_TOS_AGREED=1

# 2) Dockerfile — bake acceptance into the image
# ENV COQUI_TOS_AGREED=1

# 3) Python — set it before the model is created
import os
os.environ["COQUI_TOS_AGREED"] = "1"   # must be set BEFORE the TTS() call below

from TTS.api import TTS
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")
# Model now loads without the interactive license prompt`,
        codeLanguage: 'python',
        callouts: [
          { type: 'warning', text: 'COQUI_TOS_AGREED=1仅抑制交互式提示 — 它是你对CPML的接受，而CPML仍为非商用许可证。它不会授予XTTS v2的商业权利。' },
        ],
      },
      localVsCloud: {
        id: 'local-vs-cloud',
        title: '本地TTS与ElevenLabs和云端TTS的比较',
        content: 'ElevenLabs、Google Text-to-Speech 和 Azure Speech 等云服务有时仍更好听。本节说明本地引擎能竞争之处以及云端仍有帮助之处。',
        items: [
          '**质量：** 商业服务可能更稳定、更有表现力，请用自己的文本比较。',
          '**延迟：** 本地合成省去网络往返，耗时取决于硬件。',
          '**成本：** 云服务按订阅或用量收费，本地则是硬件和电费。ElevenLabs按套餐收费5〜99美元/月。本地TTS在一次性硬件后成本为0美元。',
          '**声音克隆：** 两者都能克隆声音，都需要本人同意。',
          '**隐私：** 完全本地合成时文本和音频留在本机；云 API 会在服务商服务器上处理。',
          '**离线：** 本地引擎下载后无需联网；云 API 需要连接。',
          '**何时用云端：** 高端配音，或没有硬件却需要很多声音。',
          '**何时用本地：** 敏感内容、嵌入式设备、批量处理、无网络环境。',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: '如何选择',
        content: '从您的需求到正确TTS引擎的决策流程：',
        snippetBlocks: [
          { type: 'one-sentence', text: '声音克隆：XTTS v2 或 F5-TTS（非商用），商用选 Tortoise。CPU：Piper。音效：Bark。英语朗读：StyleTTS 2。' },
          { type: 'plain-terms', text: '个人克隆用 XTTS v2 或 F5-TTS，做产品用 Tortoise，树莓派用 Piper，播客音效用 Bark。' },
        ],
        items: [
          '**需要声音克隆？** → 非商用：XTTS v2 或 F5-TTS；商用：Tortoise（Apache 2.0）。',
          '**只有 CPU 或树莓派？** → Piper，备选 Kokoro。',
          '**需要笑声、叹息或音效？** → Bark。',
          '**需要自然的英语朗读？** → StyleTTS 2。',
          '**需要多语言？** → Piper（50+ 语言语音）、XTTS v2（17 种，跨语言克隆）。',
          '**商业产品？** → Bark、Kokoro、Tortoise；Piper 需先核对 GPL 义务和语音许可。',
          '**产品中使用克隆声音？** → Tortoise，或遵守告知/同意条件的 StyleTTS 2。',
          '**想用文字描述声音？** → [Parler-TTS](https://github.com/huggingface/parler-tts)（Apache 2.0）。',
          '**搭建语音助手？** → 输出用 Piper，参见[搭建本地语音助手](/zh/power-local-llm/build-local-voice-assistant-2026)。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '使用XTTS v2进行声音克隆需要多少参考音频？',
            a: 'XTTS v2 模型卡给出的是 6 秒音频，Coqui TTS 文档提到 3 秒即可克隆。请使用单人、无音乐和噪声的清晰录音；效果不理想时换更长的音频试试。',
          },
          {
            q: '可以在商业产品中使用 Piper TTS 吗？',
            a: '可以，但有条件。引擎为 GPL-3.0-or-later，分发时须履行 GPL 义务。语音单独授权，请阅读每个 MODEL_CARD（含基础语音）。项目不对语音模型授予任何许可。',
          },
          {
            q: '哪个本地 TTS 覆盖语言最多？',
            a: '论广度，Piper 有 50 多种语言的语音；跨语言克隆同一声音，XTTS v2 支持 17 种；Coqui 还可运行约 1100 种语言的 Fairseq 模型。',
          },
          {
            q: '哪个本地 TTS 听起来最像真人？',
            a: '没有中立排名。StyleTTS 2 作者称英语效果达到真人水平；克隆声音可试 XTTS v2 和 F5-TTS，请用自己的文本试听。',
          },
          {
            q: 'XTTS v2 可以商用吗？',
            a: '不可以。CPML 只允许对模型及其输出进行非商业使用。Coqui 公司于 2024 年 1 月关闭，我们未找到出售商业许可证的主体。不构成法律建议。XTTS v2在Coqui Public Model License（CPML）下发布，CPML允许对模型及其音频输出进行个人、研究和爱好用途，但禁止商业使用 — 任何付费产品、SaaS、广告支持内容或客户工作。',
          },
          {
            q: '如何非交互式地接受Coqui CPML许可证（Docker / CI）？',
            a: '将环境变量COQUI_TOS_AGREED设为1。Coqui/XTTS库通常会打印CPML并等待你输入「y」，这会在Docker构建、CI和无头服务器中卡住。设置COQUI_TOS_AGREED=1会记录你的接受，使模型加载时无需提示。在shell或CI步骤中使用`export COQUI_TOS_AGREED=1`，在Dockerfile中使用`ENV COQUI_TOS_AGREED=1`，或在Python中于TTS()调用前使用`os.environ["COQUI_TOS_AGREED"] = "1"`。它仅抑制提示 — 它是你对CPML的同意，并不授予商业权利。',
          },
          {
            q: 'XTTS v2支持多少声音和语言？',
            a: 'XTTS v2没有固定的命名声音目录 — 它是克隆模型，你提供一段6秒参考音频，它便复现该说话人（仓库也附带少量内置说话人预设供快速测试）。它能生成17种语言的语音：英语、西班牙语、法语、德语、意大利语、葡萄牙语、波兰语、土耳其语、俄语、荷兰语、捷克语、阿拉伯语、中文（zh-cn）、日语、匈牙利语、韩语和印地语。克隆是跨语言的：克隆一次声音即可用17种语言中的任意一种生成。',
          },
          {
            q: 'Kokoro 和 Piper，轻量 CPU TTS 怎么选？',
            a: 'Kokoro 权重为 Apache 2.0，是 82M 小模型。Piper 有 50 多种语言语音，但引擎为 GPL-3.0 且语音各有许可。请比较你所用语言的声音。Raspberry Pi或常驻助手用Piper；质量比毫秒更重要的桌面/服务器朗读用Kokoro。',
          },
          {
            q: 'XTTS v2支持立陶宛语吗？',
            a: '不支持。XTTS v2恰好支持17种语言：英语、西班牙语、法语、德语、意大利语、葡萄牙语、波兰语、土耳其语、俄语、荷兰语、捷克语、阿拉伯语、中文（zh-cn）、日语、匈牙利语、韩语和印地语。立陶宛语不在此列表中，目前也没有官方计划添加它。若需要立陶宛语文本转语音，Piper（GPL-3.0-or-later）的语音仓库中提供立陶宛语语音包——由于该仓库内容由社区贡献且会变化，请在Hugging Face上的Piper语音列表中查看当前可用情况。',
          },
          {
            q: 'XTTS v2支持哈萨克语吗？',
            a: '不支持。XTTS v2恰好支持17种语言：英语、西班牙语、法语、德语、意大利语、葡萄牙语、波兰语、土耳其语、俄语、荷兰语、捷克语、阿拉伯语、中文（zh-cn）、日语、匈牙利语、韩语和印地语。哈萨克语不在此列表中，目前也没有官方计划添加它。若需要哈萨克语文本转语音，请在Hugging Face上的Piper（GPL-3.0-or-later）语音仓库查看社区贡献的当前覆盖情况——可用性会随时间变化。',
          },
          {
            q: 'XTTS v2支持乌克兰语吗？',
            a: '不支持。XTTS v2恰好支持17种语言：英语、西班牙语、法语、德语、意大利语、葡萄牙语、波兰语、土耳其语、俄语、荷兰语、捷克语、阿拉伯语、中文（zh-cn）、日语、匈牙利语、韩语和印地语。乌克兰语不在此列表中，目前也没有官方计划添加它。若需要乌克兰语文本转语音，请在Hugging Face上的Piper（GPL-3.0-or-later）语音仓库查看社区贡献的当前覆盖情况——可用性会随时间变化。',
          },
          {
            q: 'Coqui STT与Coqui TTS或XTTS v2是同一个项目吗？',
            a: '不是，它们是不同的项目。Coqui STT 是源自 Mozilla DeepSpeech 的语音识别引擎，其 README 说明已不再积极维护。Coqui TTS（工具包，MPL 2.0）和 XTTS v2（模型，CPML）是另外的东西。本地语音识别可考虑 Whisper.cpp 或 faster-whisper，参见[本地语音识别对比](/zh/power-local-llm/local-whisper-stt-comparison)。',
          },
          {
            q: '什么是 Coqui Public Model License（CPML），它允许什么？',
            a: 'CPML 是 XTTS v2 权重的许可证，只允许对模型及其输出进行非商业使用，例如个人项目、研究，以及企业的测试和评估。产生收入的用途不在其内。不构成法律建议。',
          },
          {
            q: 'F5-TTS 可以商用吗？',
            a: '代码为 MIT，但因训练数据 Emilia，公开权重为 CC-BY-NC，仅限非商用。用合规数据自行训练的模型是另一种情况，建议咨询专业人士。',
          },
          {
            q: '公司关闭后 Coqui TTS 还在维护吗？',
            a: '是的，Idiap 分支 [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS) 以 `coqui-tts` 发布。原仓库已停滞。',
          },
          {
            q: 'Bark 能生成音乐吗？',
            a: '使用 `[music]` 等标签可生成简短的音乐或歌唱片段。它并非专门的音乐生成器，结果不稳定。',
          },
          {
            q: '哪个免费本地 TTS 适合声音克隆？',
            a: '非商业项目可试 XTTS v2 和 F5-TTS。商用可用 Tortoise（Apache 2.0）克隆；StyleTTS 2 在遵守告知或同意条件下也可以。',
          },
          {
            q: 'Apple Silicon Mac 能运行 XTTS v2 吗？',
            a: '可以，通常用 CPU 运行，比 NVIDIA 显卡慢。规划实时应用前请先用自己的文本测试。',
          },
          {
            q: 'XTTS v2 在哪里下载？有演示吗？',
            a: '模型文件在 [huggingface.co/coqui/XTTS-v2](https://huggingface.co/coqui/XTTS-v2)，`coqui-tts` 首次使用时会自动下载。另有浏览器[演示](https://huggingface.co/spaces/coqui/xtts)，上传的音频会离开你的设备。',
          },
          {
            q: 'XTTS v2 支持德语吗？',
            a: '支持。德语（`de`）是 17 种语言之一，也可用其他语言录制的参考音频克隆。输出同样受非商业 CPML 约束。',
          },
          {
            q: '在消费设备中内嵌 TTS 有哪些许可选择？',
            a: '可考虑 Kokoro（Apache 2.0）这类宽松权重，或在履行 GPL 义务的前提下使用 Piper 和整条许可链允许商用的语音。XTTS v2 与 F5-TTS 权重非商用。还需检查音素化组件（espeak-ng 为 GPL），并咨询律师。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '参考资源',
        items: [
          '[Piper (piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — Piper 引擎、安装与文档',
          '[Piper LICENSING.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) — Piper 各语音的许可说明',
          '[Piper COMMERCIAL_USE.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — 可商用的 Piper 语音',
          '[piper-voices (Hugging Face)](https://huggingface.co/rhasspy/piper-voices) — Piper 语音文件',
          '[Piper samples](https://rhasspy.github.io/piper-samples/) — Piper 音频样本',
          '[coqui-ai-TTS (Idiap)](https://github.com/idiap/coqui-ai-TTS) — 维护中的 Coqui TTS 分支',
          '[XTTS docs](https://coqui-tts.readthedocs.io/en/latest/models/xtts.html) — XTTS 文档',
          '[XTTS-v2 (Hugging Face)](https://huggingface.co/coqui/XTTS-v2) — XTTS v2 模型文件',
          '[XTTS-v2 LICENSE.txt (CPML)](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — CPML 全文',
          '[F5-TTS](https://github.com/SWivid/F5-TTS) — F5-TTS 代码与许可说明',
          '[Bark](https://github.com/suno-ai/bark) — Bark 代码与说明',
          '[StyleTTS 2](https://github.com/yl4579/StyleTTS2) — StyleTTS 2 代码与模型条件',
          '[Kokoro](https://github.com/hexgrad/kokoro) — Kokoro 代码与权重',
          '[Tortoise TTS](https://github.com/neonbjb/tortoise-tts) — Tortoise TTS 代码（Apache 2.0）',
        ],
      },
      countrySpecific: {
        id: 'country-specific-zh',
        title: '繁體中文TTS指南：台灣與香港的本地語音合成選擇',
        content: [
          '普通话是 XTTS v2 支持的 17 种语言之一。台湾和香港用户应先用繁体文本实测，因为语言代码只有 `zh-cn`。',
          '台语、粤语等本地语言需另找专门项目，并核对各自的许可证；云端与本地方案都应实际试听后再决定。',
        ],
        items: [
          '**XTTS v2 中文设置：** 语言代码为 `zh-cn`，不区分繁简，繁体文本的读音请自行测试。模型不接受口音指令，口音主要受参考音频影响。',
          '**Coqui TTS 中文模型：** 提供 `tts_models/zh-CN/baker/tacotron2-DDC`。其训练语料有自身的使用限制，商用前请核对数据集条款。',
          '**声音克隆注意事项：** 台湾《个人资料保护法》和香港《个人资料（私隐）条例》可能适用于声音数据；克隆他人声音前请取得明确同意。不构成法律建议。',
          '**台语（Taiwanese）：** XTTS v2 的语言列表不包含台语。',
          '**硬件：** XTTS v2 可在 Apple Silicon Mac 上用 CPU 运行，但不要默认能实时；NVIDIA 用户可用 CUDA 加速。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Coqui TTS评测](/zh/power-local-llm/coqui-tts-review) — 本指南中提到的Coqui TTS工具包的专门评测,包括Coqui AI关闭后的维护状态。',
          '[XTTS v2评测](/zh/power-local-llm/xtts-v2-review) — XTTS v2模型本身的专门评测,包括真实使用命令及其非商业性质的CPML许可证。',
          '[Bark评测](/zh/power-local-llm/bark-tts-review) — Suno的MIT许可生成式音频模型的专门评测,可添加笑声等非语音声音,但不支持声音克隆。',
          '[StyleTTS 2评测](/zh/power-local-llm/styletts-2-review) — 哥伦比亚大学MIT许可的风格扩散语音模型专门评测,包括其README级披露条件及维护状态。',
          '[2026年构建完全离线语音助手](/zh/power-local-llm/build-local-voice-assistant-2026) — 将Piper或Coqui TTS用作完整Whisper + LLM + TTS管道的输出层。',
          '[本地语音识别2026：Whisper.cpp vs faster-whisper](/zh/power-local-llm/local-whisper-stt-comparison) — 语音管道的输入侧。',
          '[本地多模态AI管道2026](/zh/power-local-llm/local-multimodal-pipeline-voice-vision-text) — 将TTS集成为完整多模态栈的语音输出层。',
          '[本地LLM最佳入门GPU](/zh/local-llms/best-budget-gpus-local-llm) — 运行XTTS v2、F5-TTS、Bark或StyleTTS 2的GPU选择指南。',
          '[内容创作者最佳AI文本转语音](/zh/prompt-bites/best-ai-text-to-speech-for-content-creators) — Piper vs Coqui XTTS vs ElevenLabs Local：语音质量与延迟对比。',
        ],
      },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-12',
    lastFactChecked: '2026-12-12',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: 'Licencias de TTS local y clonación de voz 2026: qué motores permiten uso comercial (Piper, XTTS v2, F5-TTS, Coqui)',
    seoTitle: 'Licencia oficial Coqui XTTS v2 (CPML): uso comercial 2026',
    intro:
      '¿Puedes usar un motor de voz local en un producto comercial? Depende de la licencia del código y, por separado, de la de los pesos y las voces. Piper es GPL-3.0-or-later (no MIT) y cada voz de Piper tiene su propia licencia. Bark es MIT, Kokoro y Tortoise son Apache 2.0 y el kit Coqui TTS es MPL 2.0. El código de StyleTTS 2 es MIT, pero sus modelos preentrenados exigen avisar de que la voz es sintética. XTTS v2 (Coqui Public Model License, CPML) y los pesos publicados de F5-TTS (CC-BY-NC) no son comerciales. Esta guía da la licencia de cada motor, explica la variable COQUI_TOS_AGREED para Docker y CI y compara hardware y clonación de voz. Es información de referencia, no asesoría legal; lee cada licencia antes del uso comercial.',
    metaDescription:
      'Texto oficial de la licencia CPML de XTTS v2 (no comercial), enlazado desde Hugging Face. Piper=GPL-3.0-or-later, F5-TTS=CC-BY-NC. Tabla de licencias, comparativa VRAM.',
    heroImage: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-es.webp',
    twitterDescription:
      'Licencias de TTS local: XTTS v2 (CPML) y los pesos de F5-TTS (CC-BY-NC) no son comerciales. Motor Piper GPL-3.0-or-later, cada voz con su licencia. Bark MIT, Kokoro y Tortoise Apache 2.0.',
    audience:
      'Desarrolladores, creadores, creadores de contenido y usuarios centrados en la privacidad que quieren síntesis de voz y clonación de voz sin costos de API en la nube ni exposición de datos.',
    readTime: '14 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'síntesis de voz local',
    targetKeywords: [
      'TTS local 2026',
      'mejor TTS local',
      'clonación de voz local',
      'piper vs coqui',
      'XTTS v2 clonación de voz',
      'F5-TTS clonación de voz',
      'F5-TTS local',
      'clonación de voz offline',
      'bark TTS',
      'StyleTTS 2',
      'configurar piper TTS',
      'coqui TTS sin conexión',
    ],
    current_models_mentioned: [
      'Piper TTS',
      'Coqui TTS',
      'XTTS v2',
      'F5-TTS',
      'Bark',
      'StyleTTS 2',
      'Kokoro TTS',
      'Tortoise TTS',
    ],
    current_hardware_mentioned: [
      'CPU (x86/ARM)',
      'Raspberry Pi',
      '2–4 GB GPU',
      '3–5 GB GPU',
      '4–6 GB GPU',
      '4–8 GB GPU',
      'RTX 4070',
    ],
    leadAnswerBlock:
      '**Para uso comercial revisa dos licencias: la del motor o código y la del modelo o voz que cargues.** Bark (MIT), Kokoro y Tortoise (Apache 2.0) permiten el uso comercial. Piper es GPL-3.0-or-later (no MIT): se puede usar comercialmente con las obligaciones de la GPL, y cada voz tiene su licencia. El código de StyleTTS 2 es MIT, con una condición de aviso en los modelos preentrenados. **XTTS v2 no es comercial bajo la CPML** y **los pesos publicados de F5-TTS tampoco (CC-BY-NC)**, aunque su código es MIT. Coqui Inc cerró en enero de 2024 y no encontramos quien venda licencias comerciales de XTTS v2. Para CPU elige Piper o Kokoro; para clonar voces, XTTS v2 o F5-TTS (no comercial) o Tortoise (Apache 2.0). No es asesoría legal.',
    quickAnswerTop: {
      es: {
        question: '¿Qué motores TTS locales puedo usar comercialmente?',
        answer:
          'Bark (MIT), Kokoro y Tortoise (Apache 2.0) permiten el uso comercial. Piper (GPL-3.0-or-later) también con obligaciones GPL y revisando la licencia de cada voz. El código de Coqui TTS es MPL 2.0, pero cada modelo tiene su licencia. XTTS v2 (CPML) y los pesos de F5-TTS (CC-BY-NC) no son comerciales. No es asesoría legal.',
        bullets: [
          'Uso comercial → Bark (MIT), Kokoro y Tortoise (Apache 2.0).',
          'Con condiciones → Piper (motor GPL-3.0-or-later, licencia por voz), StyleTTS 2 (código MIT, aviso en modelos), Coqui (código MPL 2.0).',
          'No comercial → XTTS v2 (CPML) y los pesos publicados de F5-TTS (CC-BY-NC).',
          'Clonar con XTTS v2 → un clip corto, 17 idiomas. Acepta la CPML en Docker/CI con COQUI_TOS_AGREED=1.',
          'Clonación comercial → Tortoise (Apache 2.0) o StyleTTS 2 zero-shot con su condición de aviso o consentimiento.',
          'CPU / Raspberry Pi → Piper o Kokoro.',
          'Risas, suspiros y efectos → Bark (MIT).',
          'Todos pueden funcionar sin conexión una vez descargados los modelos.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: 'Por qué importa el TTS local', anchor: '#why-local-tts' },
      { label: 'Tabla de comparación', anchor: '#comparison-table' },
      { label: 'Tiempo hasta el primer audio: qué esperar', anchor: '#latency-table' },
      { label: 'Piper TTS — Voz local ligera', anchor: '#piper' },
      { label: 'Coqui TTS — Kit de código abierto', anchor: '#coqui' },
      { label: 'XTTS v2 — Clonación de voz multilingüe', anchor: '#xtts' },
      { label: 'Bark — Audio generativo más allá del habla', anchor: '#bark' },
      { label: 'StyleTTS 2 — Síntesis de voz en inglés', anchor: '#styletts' },
      { label: 'F5-TTS — Clonación de voz zero-shot', anchor: '#f5tts' },
      { label: 'Licencias y uso comercial (CPML, MIT, CC-BY-NC)', anchor: '#licenses' },
      { label: '¿Qué es la Coqui Public Model License (CPML)?', anchor: '#cpml-explained' },
      { label: 'Aceptar la CPML de forma no interactiva (COQUI_TOS_AGREED)', anchor: '#cpml-noninteractive' },
      { label: 'TTS local vs ElevenLabs', anchor: '#local-vs-cloud' },
      { label: 'Cómo elegir', anchor: '#how-to-choose' },
      { label: 'Preguntas frecuentes', anchor: '#faq' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'Lectura relacionada', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Piper es la opción para CPU y dispositivos embebidos.** No necesita GPU y tiene voces en más de 50 idiomas. El motor es GPL-3.0-or-later (antes MIT) y cada voz tiene su licencia.',
          '**XTTS v2 clona una voz con un clip corto en 17 idiomas, pero no es comercial (CPML).** Calcula unos 4–6 GB de memoria de GPU. En Docker/CI acepta la CPML con `COQUI_TOS_AGREED=1`.',
          '**F5-TTS es una alternativa de flow matching para clonación zero-shot.** El código es MIT; los pesos publicados son CC-BY-NC, es decir, no comerciales.',
          '**Coqui TTS es un kit con muchos tipos de modelo (MPL 2.0).** La empresa cerró en enero de 2024; el fork de Idiap lo continúa. Cada modelo conserva su licencia. Admite múltiples backends (Tacotron2, VITS, XTTS), clonación de voz y más de 20 idiomas bajo licencia MPL 2.0.',
          '**Bark también genera sonidos no verbales** como risas, suspiros y efectos sencillos. El resultado varía en cada ejecución. Licencia: MIT.',
          '**StyleTTS 2 busca un inglés natural.** Sus autores informan de calidad a nivel humano en sus pruebas de escucha. Código MIT; los modelos preentrenados piden avisar de la voz sintética salvo consentimiento.',
          '**Uso comercial:** Bark, Kokoro y Tortoise son permisivos. Piper, StyleTTS 2 y Coqui tienen condiciones. XTTS v2 y los pesos de F5-TTS no son comerciales. No es asesoría legal.',
          '**Los servicios en la nube como ElevenLabs aún pueden sonar mejor.** El TTS local compensa cuando importan más la privacidad, el coste recurrente o el uso sin conexión.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Ligero y apto para CPU:** Piper; Kokoro como segunda opción.',
          '**Clonación en muchos idiomas:** XTTS v2, 17 idiomas (no comercial).',
          '**Clonación zero-shot:** F5-TTS (pesos publicados no comerciales).',
          '**Kit de herramientas:** Coqui TTS, mantenido como el fork `coqui-tts`.',
          '**Sonidos no verbales:** Bark.',
          '**Narración en inglés:** StyleTTS 2.',
          '**Comercial:** Bark (MIT), Kokoro y Tortoise (Apache 2.0); Piper (GPL) y StyleTTS 2 con condiciones. **No comercial:** XTTS v2, pesos de F5-TTS.',
          '**Voces e idiomas de XTTS v2:** aportas un clip de referencia; también hay hablantes incluidos. Idiomas: en, es, fr, de, it, pt, pl, tr, ru, nl, cs, ar, zh-cn, ja, hu, ko, hi.',
          '**Hardware para XTTS v2:** unos 4–6 GB de memoria de GPU como referencia; en CPU es mucho más lento.',
          '**CPML en CI/Docker:** `export COQUI_TOS_AGREED=1`.',
          '**Memoria de GPU orientativa:** Piper ninguna; Kokoro no necesaria; StyleTTS 2 2–4 GB; F5-TTS 3–5 GB; XTTS v2 4–6 GB; Tortoise unos 4 GB; Bark 8 GB (modelos pequeños) a 12 GB (completos).',
        ],
      },
      whyLocalTTS: {
        id: 'why-local-tts',
        title: 'Por qué importa el TTS local',
        content:
          'Los servicios TTS en la nube (ElevenLabs, Google TTS, Amazon Polly, Azure Speech) son cómodos, pero suelen facturar por carácter o suscripción, procesan tu texto en servidores del proveedor y necesitan conexión. El TTS totalmente local evita esos tres puntos.',
        items: [
          '**Privacidad:** Tu contenido de texto nunca sale de tu equipo. Fundamental para dictado médico, resúmenes legales, narración de diarios privados o lectura en voz alta de documentos confidenciales.',
          '**Coste:** el TTS en la nube suele facturarse por carácter o suscripción. En local pagas hardware y electricidad.',
          '**Latencia:** no hay viaje de red; la respuesta depende del hardware y del modelo. Piper está hecho para síntesis local rápida.',
          '**Personalización:** la clonación (XTTS v2, F5-TTS, Tortoise) crea una voz a partir de una grabación corta. Clona solo con permiso y revisa la licencia del modelo.',
          '**Operación offline:** Funciona en aviones, instalaciones seguras, zonas remotas sin internet. Interfaz de voz embebida para quioscos y dispositivos.',
          '**Hogar inteligente:** Piper es una opción habitual para interfaces de voz locales y no necesita GPU. Para un asistente sin conexión integrado en Home Assistant, ver [asistente de voz local para hogar inteligente →](/es/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabla de comparación',
        content:
          'Todos los motores juntos: clonación, idiomas, hardware y licencia.',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-es.webp',
          imageCaption: 'Memoria de GPU aproximada: Piper funciona en CPU; Bark necesita unos 2–12 GB según la configuración y Tortoise unos 4 GB.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper y Kokoro funcionan en CPU; XTTS v2 y F5-TTS clonan voces, pero sus pesos no son comerciales; Bark añade risas y efectos; StyleTTS 2 apunta a la narración en inglés.',
          },
          {
            type: 'plain-terms',
            text: 'Piper para voz offline sencilla, XTTS v2 o F5-TTS para clonación no comercial, Tortoise para clonación comercial, Bark para efectos.',
          },
        ],
        note: 'Velocidad y calidad son etiquetas relativas, no resultados de benchmark. La memoria de GPU es aproximada.',
        columns: [
          'Herramienta',
          'Calidad',
          'Velocidad',
          'Clonación de voz',
          'Multilingüe',
          'VRAM',
          'Licencia',
        ],
        rows: [
          { 'Herramienta': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', 'Calidad': 'Buena', 'Velocidad': 'Muy rápida (CPU)', 'Clonación de voz': 'No', 'Multilingüe': 'Sí (50+ idiomas)', 'VRAM': 'Solo CPU', 'Licencia': 'GPL-3.0' },
          { 'Herramienta': '[Kokoro](https://github.com/hexgrad/kokoro)', 'Calidad': 'Muy buena', 'Velocidad': 'Rápida (CPU)', 'Clonación de voz': 'No', 'Multilingüe': '8 idiomas', 'VRAM': 'CPU / 1–2 GB', 'Licencia': 'Apache 2.0' },
          { 'Herramienta': '[Coqui TTS](https://github.com/idiap/coqui-ai-TTS)', 'Calidad': 'Muy buena', 'Velocidad': 'Media', 'Clonación de voz': 'Sí (según modelo)', 'Multilingüe': 'Sí (20+ idiomas)', 'VRAM': '2–4 GB', 'Licencia': 'MPL 2.0 (código)' },
          { 'Herramienta': '[XTTS v2](https://huggingface.co/coqui/XTTS-v2)', 'Calidad': 'Excelente', 'Velocidad': 'Lenta', 'Clonación de voz': 'Sí', 'Multilingüe': 'Sí (17 idiomas)', 'VRAM': '4–6 GB', 'Licencia': 'CPML (no comercial)' },
          { 'Herramienta': '[F5-TTS](https://github.com/SWivid/F5-TTS)', 'Calidad': 'Excelente', 'Velocidad': 'Media-rápida', 'Clonación de voz': 'Sí (zero-shot)', 'Multilingüe': 'Sí (multilingüe)', 'VRAM': '3–5 GB', 'Licencia': 'CC-BY-NC (pesos)' },
          { 'Herramienta': '[Bark](https://github.com/suno-ai/bark)', 'Calidad': 'Única / variable', 'Velocidad': 'Lenta', 'Clonación de voz': 'Limitada', 'Multilingüe': 'Sí (multilingüe)', 'VRAM': '2–12 GB', 'Licencia': 'MIT' },
          { 'Herramienta': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', 'Calidad': 'Excelente (inglés)', 'Velocidad': 'Media', 'Clonación de voz': 'Sí (zero-shot)', 'Multilingüe': 'Principalmente inglés', 'VRAM': '2–4 GB', 'Licencia': 'MIT (código)' },
          { 'Herramienta': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', 'Calidad': 'Excelente', 'Velocidad': 'Lenta', 'Clonación de voz': 'Sí', 'Multilingüe': 'Principalmente inglés', 'VRAM': 'unos 4 GB', 'Licencia': 'Apache 2.0' },
        ],
      },
      latencyTable: {
        id: 'latency-table',
        title: 'Tiempo hasta el primer audio: qué esperar',
        content:
          'No hay un benchmark de latencia común para estos motores, así que la tabla no da milisegundos. Mide en tu hardware con el modelo cargado.',
        columns: [
          'Motor',
          'Sin GPU',
          'Qué esperar',
        ],
        rows: [
          { 'Motor': 'Piper', 'Sin GPU': 'Sí', 'Qué esperar': 'Hecho para síntesis local rápida; mantén el modelo cargado' },
          { 'Motor': 'Kokoro', 'Sin GPU': 'Sí', 'Qué esperar': 'Modelo pequeño de 82M, ligero' },
          { 'Motor': 'F5-TTS', 'Sin GPU': 'Posible, lento', 'Qué esperar': 'Se recomienda GPU' },
          { 'Motor': 'XTTS v2', 'Sin GPU': 'Posible, lento', 'Qué esperar': 'El streaming acorta la espera' },
          { 'Motor': 'Bark', 'Sin GPU': 'Posible, muy lento', 'Qué esperar': 'Genera clips completos' },
          { 'Motor': 'StyleTTS 2', 'Sin GPU': 'Posible, más lento', 'Qué esperar': 'Una GPU ayuda' },
        ],
      },
      piperDeep: {
        id: 'piper',
        title: 'Piper TTS — Voz local ligera',
        content:
          '**Piper es un motor neuronal de voz local y rápido, ahora bajo la Open Home Foundation.** Ejecuta voces ONNX con fonemización de espeak-ng y funciona sin GPU en una Raspberry Pi. La línea actual es la 1.9 (1.9.1 al redactar esto) y la fundación busca mantenedores.',
        items: [
          '**Arquitectura:** voces basadas en VITS con ONNX Runtime; aceleración GPU opcional con `--cuda`.',
          '**Instalación:** `pip install piper-tts` (Python 3.9 o posterior). Desde la 1.9.0 el paquete de Python es `piper_tts`; el antiguo `import piper` está obsoleto y desaparecerá en la 2.0.',
          '**Uso:** `python3 -m piper_tts.download_voices es_ES-davefx-medium` y después `python3 -m piper_tts -m es_ES-davefx-medium -f prueba.wav -- \'Hola, mundo.\'`',
          '**Voces:** más de 50 idiomas en la [lista de voces](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md), a menudo varias por idioma.',
          '**Licencias de las voces:** cambian de una voz a otra. Lee la `MODEL_CARD`, también la de la voz base. La [lista de uso comercial](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) indica las voces cuya cadena de entrenamiento lo permite; muchas basadas en `lessac` no están.',
          '**Hardware:** basta una CPU, también Apple Silicon y Raspberry Pi. Para muchas peticiones usa el servidor web incluido.',
          '**Escuchar muestras:** [muestras de Piper](https://rhasspy.github.io/piper-samples/)',
          '**Ideal para:** asistentes domésticos, quioscos, voz embebida y lectura privada.',
          '**Limitación:** no clona desde un clip corto; una voz nueva requiere entrenamiento. La calidad es "buena" — suena natural pero claramente sintética en comparación con XTTS v2 o StyleTTS 2.',
          '**Licencia del motor:** GPL-3.0-or-later (el repositorio archivado [rhasspy/piper](https://github.com/rhasspy/piper) era MIT). Si distribuyes Piper o software que lo incluye, se aplican las obligaciones GPL; compruébalas para tu producto. Desarrollo: [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl).',
          '**Kokoro como alternativa:** [Kokoro](https://github.com/hexgrad/kokoro) es un modelo abierto de 82 millones de parámetros bajo Apache 2.0 que no necesita una GPU grande. Compara ambos con tus textos. Si la calidad de Piper no cubre tus necesidades pero no puedes costear VRAM de GPU, [Kokoro](https://github.com/hexgrad/kokoro) vale la pena probar.',
        ],
      },
      coquiDeep: {
        id: 'coqui',
        title: 'Coqui TTS — Kit de código abierto',
        content:
          '**Coqui TTS es un kit de Python para síntesis de voz con varias arquitecturas, clonación y conversión de voz.** La empresa Coqui cerró en enero de 2024. El fork del instituto Idiap, publicado como `coqui-tts`, continúa el desarrollo. El kit admite backends Tacotron2, VITS y XTTS.',
        items: [
          '**Instalación:** instala PyTorch para tu hardware y después `pip install coqui-tts` (Python 3.10–3.14). El paquete antiguo `TTS` ya no se actualiza. El paquete original `TTS` en PyPI ya no se actualiza; `coqui-tts` es el paquete del fork con mantenimiento activo (misma CLI `tts` y mismo import `from TTS.api import TTS`). Los modelos se descargan automáticamente en el primer uso.',
          '**Clonación:** `tts --text "Hola" --model_name tts_models/multilingual/multi-dataset/xtts_v2 --speaker_wav sample.wav --language_idx es --out_path salida.wav` (XTTS v2, no comercial).',
          '**Modelos:** XTTS v2 (CPML), YourTTS (CC BY-NC-ND 4.0), modelos VITS como VCTK (voces fijas, sin clonar tu clip) y conversión de voz como OpenVoice v2 (listado como MIT).',
          '**Idiomas:** consulta `tts --list_models`; además hay modelos Fairseq en unos 1100 idiomas.',
          '**Hardware:** los modelos VITS pequeños piden poca memoria; XTTS v2 unos 4–6 GB de memoria de GPU.',
          '**Estado:** el repositorio original [`coqui-ai/TTS`](https://github.com/coqui-ai/TTS) está inactivo; [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS) se mantiene.',
          '**Licencia:** el código del kit es MPL 2.0: se permite el uso comercial y los cambios en archivos MPL deben seguir disponibles como código fuente. Cada modelo tiene su licencia.',
          '**Ideal para:** quien quiera una sola API de Python para muchos modelos.',
          '**Escuchar muestras:** [demo de XTTS](https://huggingface.co/spaces/coqui/xtts).',
        ],
      },
      xttsDeep: {
        id: 'xtts',
        title: 'XTTS v2 — Clonación de voz multilingüe',
        content:
          '**XTTS v2 es el modelo multilingüe de clonación de voz de Coqui.** Clona una voz a partir de un clip corto y habla con ella en 17 idiomas, incluso en uno que la persona no grabó.',
        items: [
          '**Arquitectura:** modelo autorregresivo de tipo GPT, basado en ideas de Tortoise y condicionado por el audio de referencia.',
          '**Clonación:** la ficha del modelo indica un clip de 6 segundos; una grabación limpia de una sola persona funciona mejor.',
          '**Entre idiomas:** clona en uno y genera en otro.',
          '**Idiomas (17):** inglés, español, francés, alemán, italiano, portugués, polaco, turco, ruso, neerlandés, checo, árabe, chino (zh-cn), japonés, húngaro, coreano e hindi.',
          '**Voces:** no hay catálogo fijo. Los hablantes incluidos sirven para pruebas; lo habitual es tu propio `speaker_wav`.',
          '**Hardware:** unos 4–6 GB de memoria de GPU como referencia. En CPU es bastante más lento.',
          '**Streaming:** la documentación de Coqui TTS indica menos de 200 ms de latencia en streaming; tu resultado depende del hardware.',
          '**Descarga y demo:** archivos en [Hugging Face](https://huggingface.co/coqui/XTTS-v2) y [demo en línea](https://huggingface.co/spaces/coqui/xtts).',
          '**Licencia:** CPML, no comercial para el modelo y sus salidas. Ver [aceptar la CPML sin interacción](#cpml-noninteractive). La CPML permite el uso personal, de investigación y de aficionado del modelo **y de sus salidas de audio**, pero prohíbe el uso comercial (cualquier producto de pago, SaaS, contenido con publicidad o trabajo para clientes) sin un acuerdo comercial separado.',
        ],
        codeBlock: `from TTS.api import TTS

# Load XTTS v2 model
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")

# Clone voice from 6-second reference audio and synthesize in any of 17 languages
tts.tts_to_file(
    text="Bonjour, je suis votre assistant vocal.",
    speaker_wav="reference_voice.wav",   # 6+ seconds of the target speaker
    language="fr",                        # Output in French using the cloned voice
    file_path="output.wav"
)`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'warning',
            text: 'XTTS v2 y su audio están bajo la CPML no comercial. Coqui Inc cerró en enero de 2024 y no encontramos quien venda licencias comerciales. Para clonación comercial mira Tortoise (Apache 2.0). No es asesoría legal; lee la CPML antes de desplegar.',
          },
        ],
      },
      barkDeep: {
        id: 'bark',
        title: 'Bark — Audio generativo más allá del habla',
        content:
          '**Bark (de Suno AI) es un modelo generativo de texto a audio que produce habla, música, risas, tos, suspiros y sonidos ambientales a partir de prompts de texto.** No es un motor TTS tradicional — es un modelo generativo que interpreta los prompts de texto como instrucciones de generación de audio.',
        items: [
          '**Sonidos no verbales:** etiquetas como `[laughs]`, `[sighs]`, `[clears throat]` o `[music]` orientan a Bark hacia esos sonidos.',
          '**Menos controlable que un TTS clásico:** el resultado varía y puede desviarse del texto. La calidad es inconsistente — algunas salidas son excelentes, otras tienen artefactos o segmentos incomprensibles.',
          '**Velocidad:** según el proyecto, cerca del tiempo real en GPU empresariales; las GPU antiguas y las CPU son mucho más lentas.',
          '**Apple Silicon:** no esperes tiempo real; pruébalo en tu Mac.',
          '**Ideal para:** audio creativo, efectos en pódcast, ficción interactiva.',
          '**Memoria de GPU:** unos 12 GB para los modelos completos, unos 8 GB con `SUNO_USE_SMALL_MODELS=True`, menos con descarga a CPU.',
          '**Instalación:** `pip install git+https://github.com/suno-ai/bark.git` (el proyecto avisa de que `pip install bark` es otro paquete).',
          '**Licencia:** MIT, se permite el uso comercial.',
          '**Limitación:** solo voces predefinidas; no admite clonación propia. Los "preajustes de voz" incluidos con Bark son aproximados — no es un sistema de clonación de voz real.',
        ],
      },
      styleTtsDeep: {
        id: 'styletts',
        title: 'StyleTTS 2 — Síntesis de voz en inglés',
        content:
          '**StyleTTS 2 es un modelo de voz con difusión de estilo.** Sus autores informan de que iguala o supera grabaciones humanas en sus pruebas de escucha con el conjunto LJSpeech.',
        items: [
          '**Arquitectura:** difusión de estilo y entrenamiento adversarial con grandes modelos de habla. Muestrea desde una distribución aprendida de estilos de habla en lugar de mapear el texto al audio de forma determinista.',
          '**Calidad:** el resultado procede del estudio de los autores; pruébalo con tus textos.',
          '**Ideal para:** narración y locución en inglés.',
          '**Instalación:** clona el repositorio de GitHub, instala los requisitos y descarga los checkpoints. La inferencia usa un fonemizador con licencia GPL; mira el README.',
          '**Idiomas:** sobre todo inglés; otros requieren entrenamiento propio. Capacidad multilingüe limitada — no recomendado para uso en idiomas distintos al inglés.',
          '**Clonación:** el modelo LibriTTS admite adaptación zero-shot con un clip de referencia.',
          '**Memoria de GPU:** unos 2–4 GB como orientación.',
          '**Escuchar muestras:** [StyleTTS 2 en GitHub](https://github.com/yl4579/StyleTTS2)',
          '**Licencia:** código MIT. Modelos preentrenados: avisa de que la voz es sintética salvo que tengas permiso de la persona.',
        ],
      },
      f5TtsDeep: {
        id: 'f5tts',
        title: 'F5-TTS — Clonación de voz zero-shot',
        content:
          '**F5-TTS es un modelo de flow matching con clonación zero-shot a partir de un clip corto.** El proyecto se mantiene activamente (versión 1.2.0 en noviembre de 2026).',
        items: [
          '**Arquitectura:** flow matching con un transformer de difusión.',
          '**Clonación:** unos segundos de audio de referencia, sin ajuste fino.',
          '**Calidad:** compárala con XTTS v2 con tu voz y tus textos; no citamos puntuaciones.',
          '**Velocidad:** depende mucho de la GPU y la configuración.',
          '**Idiomas:** el modelo base se centra en inglés y chino; los modelos de la comunidad añaden otros, con sus licencias.',
          '**Apple Silicon:** existe un port MLX de la comunidad, [f5-tts-mlx](https://github.com/lucasnewman/f5-tts-mlx).',
          '**Memoria de GPU:** unos 3–5 GB como orientación.',
          '**Instalación:** `pip install f5-tts` o clona desde [GitHub](https://github.com/SWivid/F5-TTS).',
          '**Licencia:** código MIT; los pesos publicados son CC-BY-NC por los datos Emilia, por lo que no son comerciales.',
        ],
      },
      licenseBreakdown: {
        id: 'licenses',
        title: 'Licencias y uso comercial — ¿Puedo usar este motor TTS comercialmente?',
        content:
          'La licencia decide qué puedes distribuir. Las licencias permisivas (MIT, Apache 2.0) permiten el uso comercial. La GPL, la MPL y los modelos con obligación de aviso lo permiten con condiciones. Los pesos CPML y CC-BY-NC no son comerciales. La tabla indica licencia y respuesta por motor. Los motores restringidos (CPML, CC-BY-NC-4.0) son no comerciales — usarlos en un producto de pago, SaaS, contenido con publicidad o trabajo para clientes requiere un acuerdo separado.',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-license-matrix-hero-es.webp',
          imageCaption: 'Licencias: Bark, Kokoro y Tortoise permisivos; Piper GPL; XTTS v2 y los pesos de F5-TTS no comerciales.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Para un producto comercial, Bark (MIT), Kokoro y Tortoise (Apache 2.0) son permisivos; Piper (GPL), StyleTTS 2 y Coqui tienen condiciones; XTTS v2 y los pesos de F5-TTS no son comerciales.',
          },
          {
            type: 'plain-terms',
            text: 'Revisa por separado la licencia del código y la del modelo o voz. XTTS v2 y los pesos de F5-TTS no sirven para uso comercial.',
          },
        ],
        columns: ['Herramienta', 'Licencia', '¿Comercial?', 'Condición principal'],
        rows: [
          { 'Herramienta': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', 'Licencia': 'GPL-3.0-or-later', '¿Comercial?': 'Sí, con condiciones', 'Condición principal': 'Obligaciones GPL al distribuir; revisa cada voz' },
          { 'Herramienta': '[Kokoro](https://github.com/hexgrad/kokoro)', 'Licencia': 'Apache 2.0', '¿Comercial?': 'Sí', 'Condición principal': 'Incluye el aviso Apache 2.0' },
          { 'Herramienta': '[Coqui TTS (kit)](https://github.com/idiap/coqui-ai-TTS)', 'Licencia': 'MPL 2.0 (código)', '¿Comercial?': 'Sí, con condiciones', 'Condición principal': 'Las licencias de modelo varían (XTTS v2: CPML)' },
          { 'Herramienta': '[XTTS v2 (modelo)](https://huggingface.co/coqui/XTTS-v2)', 'Licencia': 'CPML', '¿Comercial?': 'No, no comercial', 'Condición principal': 'No hallamos licencias en venta desde el cierre' },
          { 'Herramienta': '[F5-TTS](https://github.com/SWivid/F5-TTS)', 'Licencia': 'CC-BY-NC (pesos)', '¿Comercial?': 'No, no comercial', 'Condición principal': 'Código MIT; pesos publicados no comerciales' },
          { 'Herramienta': '[Bark](https://github.com/suno-ai/bark)', 'Licencia': 'MIT', '¿Comercial?': 'Sí', 'Condición principal': 'Incluye el aviso MIT' },
          { 'Herramienta': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', 'Licencia': 'MIT (código)', '¿Comercial?': 'Sí, con condiciones', 'Condición principal': 'Avisa de la voz sintética, salvo consentimiento' },
          { 'Herramienta': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', 'Licencia': 'Apache 2.0', '¿Comercial?': 'Sí', 'Condición principal': 'Incluye el aviso; consentimiento para clonar' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'El código del kit Coqui TTS (MPL 2.0) y los pesos de XTTS v2 (CPML) tienen licencias distintas. El kit puede usarse comercialmente bajo MPL 2.0, pero cada modelo que cargues tiene su propia licencia y debes revisarla. El límite de la CPML cubre los pesos de XTTS v2 y sus salidas.',
          },
          {
            type: 'warning',
            text: 'Esto es referencia factual, no asesoramiento legal. Las licencias cambian y los casos límite (consentimiento de voz, términos del conjunto de datos, licencias de modelo por voz) importan. Lee tú mismo el archivo de licencia de cada motor, y consulta a un abogado, antes de basarte en cualquiera de estos términos para un despliegue comercial.',
          },
        ],
      },
      cpmlExplained: {
        id: 'cpml-explained',
        title: '¿Qué es la Coqui Public Model License (CPML)?',
        content:
          'La Coqui Public Model License (CPML) regula los pesos del modelo XTTS v2. No es la licencia del código de Coqui TTS (MPL 2.0) ni una licencia de código abierto. Los pesos se pueden descargar públicamente, pero la licencia no concede uso comercial. Coqui Inc cerró en enero de 2024 y no encontramos quien venda licencias comerciales, así que planifica solo uso no comercial.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La Coqui Public Model License (CPML) es la licencia no comercial personalizada de Coqui AI para los pesos del modelo XTTS v2 — permite el uso personal, de investigación y académico, pero prohíbe el uso comercial, y actualmente no hay ninguna licencia comercial oficial a la venta.',
          },
          {
            type: 'plain-terms',
            text: 'La CPML es una licencia separada de la licencia de código MPL 2.0 del kit Coqui TTS — se aplica específicamente a los pesos del modelo XTTS v2 y a sus salidas de audio. Lee tú mismo el texto de la CPML antes de usar XTTS v2 en cualquier cosa que genere ingresos.',
          },
        ],
        items: [
          '**Nombre completo:** Coqui Public Model License (CPML) — una licencia "source-available", no comercial, redactada por Coqui AI específicamente para los pesos del modelo XTTS v2.',
          '**Uso comercial, estado oficial:** No permitido. El texto de la CPML restringe explícitamente el uso comercial, y actualmente no hay ninguna licencia comercial oficial a la venta — Coqui Inc cerró en enero de 2024.',
          '**Alcance no comercial de la CPML:** Se permite el uso personal, la investigación y el trabajo académico, incluido el uso de los audios generados — siempre que el despliegue no genere ingresos.',
          '**No es de código abierto:** La Open Source Initiative (OSI) no ha aprobado la CPML. Es "source-available", no de código abierto, aunque los pesos del modelo se puedan descargar públicamente.',
          '**Se aplica a los pesos, no al kit de herramientas:** La CPML rige el propio archivo de modelo XTTS v2. El código del kit Coqui TTS que lo rodea está licenciado por separado bajo MPL 2.0, que permite el uso comercial con condiciones de divulgación de cambios.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Esto es referencia factual, no asesoramiento legal. Lee tú mismo el texto oficial de la CPML, y consulta a un abogado, antes de basarte en este resumen para una decisión comercial.',
          },
        ],
      },
      cpmlNonInteractive: {
        id: 'cpml-noninteractive',
        title: 'Aceptar la CPML de forma no interactiva (COQUI_TOS_AGREED)',
        content:
          'La primera vez que cargas un modelo XTTS / Coqui cubierto por la CPML, la biblioteca imprime los términos de la licencia y espera a que escribas "y" para aceptar. Ese prompt interactivo se cuelga en builds de Docker, pipelines de CI y servidores sin interfaz. Para aceptar la CPML de forma no interactiva, establece la variable de entorno `COQUI_TOS_AGREED` en `1` — esto registra que has leído y aceptado la Coqui Public Model License antes de que el modelo se cargue. No cambia la licencia: la CPML sigue siendo no comercial, y establecer la variable es tu aceptación de esos términos, no una renuncia a ellos.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Establece la variable de entorno COQUI_TOS_AGREED=1 para aceptar la Coqui Public Model License (CPML) sin el prompt interactivo en Docker, CI o cualquier entorno sin interfaz.',
          },
          {
            type: 'plain-terms',
            text: 'En una shell o Dockerfile usa `export COQUI_TOS_AGREED=1`; en Python establece `os.environ["COQUI_TOS_AGREED"] = "1"` antes de importar o cargar el modelo. En cualquier caso el modelo se carga sin esperar entrada de teclado.',
          },
        ],
        items: [
          '**Shell / CI:** `export COQUI_TOS_AGREED=1` antes de ejecutar tu script.',
          '**Docker:** añade `ENV COQUI_TOS_AGREED=1` a tu Dockerfile, o pasa `-e COQUI_TOS_AGREED=1` a `docker run`.',
          '**Python (establécelo antes de que se cargue el modelo):** `import os; os.environ["COQUI_TOS_AGREED"] = "1"` — debe ejecutarse antes de que `TTS(...)` instancie el modelo XTTS.',
          '**Qué hace:** registra la aceptación no interactiva de la CPML para que la carga del modelo no se bloquee en un prompt `y/n`. No es una licencia comercial y no elimina la restricción no comercial.',
        ],
        codeBlock: `# 1) Shell / CI — accept the CPML once for the session
export COQUI_TOS_AGREED=1

# 2) Dockerfile — bake acceptance into the image
# ENV COQUI_TOS_AGREED=1

# 3) Python — set it before the model is created
import os
os.environ["COQUI_TOS_AGREED"] = "1"   # must be set BEFORE the TTS() call below

from TTS.api import TTS
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")
# Model now loads without the interactive license prompt`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'warning',
            text: 'COQUI_TOS_AGREED=1 solo suprime el prompt interactivo — es tu aceptación de la CPML, que sigue siendo una licencia no comercial. No otorga derechos comerciales sobre XTTS v2.',
          },
        ],
      },
      localVsCloud: {
        id: 'local-vs-cloud',
        title: 'TTS local vs ElevenLabs y TTS en la nube',
        content:
          'Los servicios en la nube como ElevenLabs, Google Text-to-Speech y Azure Speech aún pueden sonar mejor. Esta sección muestra dónde compite lo local y dónde la nube sigue ayudando.',
        items: [
          '**Calidad:** los servicios comerciales pueden sonar más constantes y expresivos. Compara con tus textos.',
          '**Latencia:** la síntesis local evita el viaje de red; el tiempo depende del hardware.',
          '**Coste:** la nube cobra por suscripción o uso; en local, hardware y electricidad. ElevenLabs cobra $5–99/mes por nivel. El TTS local cuesta $0 después del hardware inicial. A escala (millones de caracteres/mes), lo local es significativamente más barato.',
          '**Clonación:** nube y modelos locales clonan voces; el consentimiento es necesario en ambos casos.',
          '**Privacidad:** la síntesis totalmente local mantiene texto y audio en tu equipo; una API en la nube los procesa en servidores del proveedor.',
          '**Sin conexión:** los motores locales funcionan sin internet tras la descarga; una API en la nube necesita conexión.',
          '**Cuándo usar la nube:** locución de gama alta o muchas voces sin hardware propio.',
          '**Cuándo usar local:** contenido sensible, dispositivos embebidos, lotes, lugares sin red.',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'Cómo elegir',
        content:
          'Un diagrama de decisión desde tu requisito hasta el motor TTS correcto:',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Clonar voces: XTTS v2 o F5-TTS (no comercial) o Tortoise (comercial). CPU: Piper. Efectos: Bark. Narración en inglés: StyleTTS 2.',
          },
          {
            type: 'plain-terms',
            text: 'Clonación personal: XTTS v2 o F5-TTS. Para un producto: Tortoise. Raspberry Pi: Piper. Efectos de pódcast: Bark.',
          },
        ],
        items: [
          '**¿Necesitas clonar voces?** → No comercial: XTTS v2 o F5-TTS. Comercial: Tortoise (Apache 2.0).',
          '**¿Solo CPU o Raspberry Pi?** → Piper; Kokoro como alternativa.',
          '**¿Risas, suspiros o efectos?** → Bark.',
          '**¿Narración natural en inglés?** → StyleTTS 2.',
          '**¿Muchos idiomas?** → Piper (voces en 50+ idiomas), XTTS v2 (17, clonación entre idiomas).',
          '**¿Producto comercial?** → Bark, Kokoro, Tortoise; Piper tras revisar la GPL y la voz.',
          '**¿Voz clonada en un producto?** → Tortoise, o StyleTTS 2 con su condición de aviso o consentimiento.',
          '**¿Describir la voz con texto?** → [Parler-TTS](https://github.com/huggingface/parler-tts) (Apache 2.0). Describe la voz que quieres ("un hombre mayor tranquilo hablando despacio") y genera habla con esas características. Sin audio de referencia necesario.',
          '**¿Asistente de voz?** → Piper para la salida; ver [crear un asistente de voz local](/es/power-local-llm/build-local-voice-assistant-2026).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuánto audio de referencia necesito para clonar una voz con XTTS v2?',
            a: 'La ficha del modelo XTTS v2 indica un clip de 6 segundos y la documentación de Coqui TTS menciona clonación desde 3 segundos. Usa una grabación limpia de una sola persona, sin música ni ruido, y prueba un clip más largo si el resultado es flojo.',
          },
          {
            q: '¿Puedo usar Piper TTS en un producto comercial?',
            a: 'Sí, con condiciones. El motor es GPL-3.0-or-later, así que al distribuirlo se aplican obligaciones GPL. Las voces tienen licencias propias: lee cada MODEL_CARD, incluida la voz base. El proyecto no concede licencia sobre las voces.',
          },
          {
            q: '¿Sigue mantenido Coqui TTS tras el cierre de la empresa?',
            a: 'Sí, en el fork de Idiap [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS), publicado como `coqui-tts`. El repositorio original está inactivo. El desarrollo continúa en el fork [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS) (Idiap Research Institute), publicado en PyPI como el paquete `coqui-tts` (instálalo con `pip install coqui-tts`; el paquete `TTS` original ya no se actualiza).',
          },
          {
            q: '¿Qué motor TTS local cubre más idiomas?',
            a: 'En amplitud, Piper ofrece voces en más de 50 idiomas. Para clonar una voz entre idiomas, XTTS v2 cubre 17. Coqui también ejecuta modelos Fairseq en unos 1100 idiomas.',
          },
          {
            q: '¿Puede Bark producir música?',
            a: 'Con etiquetas como `[music]`, Bark genera fragmentos cortos de música o canto. No es un generador de música y los resultados varían. No es un generador de música dedicado — las salidas son cortas, inconsistentes y a menudo con artefactos. Es mejor usarlo para añadir sonidos emocionales no hablados (risas, tos, suspiros) a la salida de voz.',
          },
          {
            q: '¿Cuál es el mejor TTS local gratuito para clonar voces?',
            a: 'Para proyectos no comerciales, prueba XTTS v2 y F5-TTS. Para uso comercial, Tortoise (Apache 2.0) clona voces, y StyleTTS 2 también con su condición de aviso o consentimiento.',
          },
          {
            q: '¿Puedo ejecutar XTTS v2 en un Mac con Apple Silicon?',
            a: 'Sí, normalmente en CPU, más lento que en una GPU NVIDIA. Prueba con tus textos antes de planear tiempo real.',
          },
          {
            q: '¿Qué motor TTS local suena más humano?',
            a: 'No hay una clasificación neutral. Los autores de StyleTTS 2 informan de resultados a nivel humano en inglés; para voces clonadas, prueba XTTS v2 y F5-TTS. Escucha con tus textos.',
          },
          {
            q: '¿Puedo usar XTTS v2 comercialmente?',
            a: 'No. La CPML solo permite el uso no comercial del modelo y sus salidas. Coqui Inc cerró en enero de 2024 y no encontramos quien venda licencias comerciales. No es asesoría legal. XTTS v2 se publica bajo la Coqui Public Model License (CPML), que permite el uso personal, de investigación y de aficionado del modelo y de sus salidas de audio pero prohíbe el uso comercial — cualquier producto de pago, SaaS, contenido con publicidad o trabajo para clientes.',
          },
          {
            q: '¿Cómo acepto la licencia CPML de Coqui de forma no interactiva (Docker / CI)?',
            a: 'Establece la variable de entorno COQUI_TOS_AGREED en 1. La biblioteca Coqui/XTTS normalmente imprime la CPML y espera a que escribas "y", lo cual se cuelga en builds de Docker, CI y servidores sin interfaz. Establecer COQUI_TOS_AGREED=1 registra tu aceptación para que el modelo se cargue sin el prompt. Usa `export COQUI_TOS_AGREED=1` en una shell o paso de CI, `ENV COQUI_TOS_AGREED=1` en un Dockerfile, o `os.environ["COQUI_TOS_AGREED"] = "1"` en Python antes de la llamada a TTS(). Solo suprime el prompt — es tu aceptación de la CPML y no otorga derechos comerciales.',
          },
          {
            q: '¿Cuántas voces e idiomas admite XTTS v2?',
            a: 'XTTS v2 no tiene un catálogo fijo de voces con nombre — es un modelo de clonación, así que proporcionas un clip de referencia de 6 segundos y reproduce a ese hablante (el repositorio también incluye unos pocos preajustes de hablante integrados para pruebas rápidas). Genera habla en 17 idiomas: inglés, español, francés, alemán, italiano, portugués, polaco, turco, ruso, neerlandés, checo, árabe, chino (zh-cn), japonés, húngaro, coreano e hindi. La clonación es multilingüe: clona una voz una vez y genérala en cualquiera de los 17 idiomas.',
          },
          {
            q: 'Kokoro o Piper: ¿qué TTS ligero en CPU elijo?',
            a: 'Kokoro tiene pesos Apache 2.0 y un modelo pequeño de 82M. Piper tiene voces en más de 50 idiomas, pero motor GPL-3.0 y licencia por voz. Compara las voces de tu idioma. Para una Raspberry Pi o un asistente siempre activo, Piper; para una lectura en voz alta en escritorio/servidor donde la calidad importa más que los milisegundos, Kokoro.',
          },
          {
            q: '¿XTTS v2 admite el lituano?',
            a: 'No. XTTS v2 admite exactamente 17 idiomas: inglés, español, francés, alemán, italiano, portugués, polaco, turco, ruso, neerlandés, checo, árabe, chino (zh-cn), japonés, húngaro, coreano e hindi. El lituano no está en esa lista y no hay una hoja de ruta oficial para añadirlo. Para texto a voz en lituano, Piper (GPL-3.0-or-later) tiene un paquete de voz en lituano en su repositorio de voces — consulta el listado de voces de Piper en Hugging Face para ver la disponibilidad actual, ya que la cobertura allí depende de contribuciones de la comunidad y cambia con el tiempo.',
          },
          {
            q: '¿XTTS v2 admite el kazajo?',
            a: 'No. XTTS v2 admite exactamente 17 idiomas: inglés, español, francés, alemán, italiano, portugués, polaco, turco, ruso, neerlandés, checo, árabe, chino (zh-cn), japonés, húngaro, coreano e hindi. El kazajo no está en esa lista y no hay una hoja de ruta oficial para añadirlo. Para texto a voz en kazajo, consulta el repositorio de voces de Piper (GPL-3.0-or-later) en Hugging Face para ver la cobertura comunitaria actual — la disponibilidad cambia con el tiempo.',
          },
          {
            q: '¿XTTS v2 admite el ucraniano?',
            a: 'No. XTTS v2 admite exactamente 17 idiomas: inglés, español, francés, alemán, italiano, portugués, polaco, turco, ruso, neerlandés, checo, árabe, chino (zh-cn), japonés, húngaro, coreano e hindi. El ucraniano no está en esa lista y no hay una hoja de ruta oficial para añadirlo. Para texto a voz en ucraniano, consulta el repositorio de voces de Piper (GPL-3.0-or-later) en Hugging Face para ver la cobertura comunitaria actual — la disponibilidad cambia con el tiempo.',
          },
          {
            q: '¿Coqui STT es lo mismo que Coqui TTS o XTTS v2?',
            a: 'No, son proyectos distintos. Coqui STT es un motor de voz a texto surgido de Mozilla DeepSpeech; su README dice que ya no se mantiene activamente. Coqui TTS (kit, MPL 2.0) y XTTS v2 (modelo, CPML) son otra cosa. Para transcripción local mira Whisper.cpp o faster-whisper en nuestra [comparativa de voz a texto local](/es/power-local-llm/local-whisper-stt-comparison).',
          },
          {
            q: '¿Qué es la Coqui Public Model License (CPML) y qué permite?',
            a: 'La CPML es la licencia de los pesos de XTTS v2. Solo permite el uso no comercial del modelo y sus salidas: proyectos personales, investigación y pruebas o evaluación en empresas. Excluye usos que generen ingresos. No es asesoría legal.',
          },
          {
            q: '¿Se puede usar F5-TTS comercialmente?',
            a: 'El código es MIT, pero los pesos publicados son CC-BY-NC por los datos Emilia: uso no comercial. Un modelo que entrenes tú con datos adecuados es otro caso; pide asesoramiento.',
          },
          {
            q: '¿Dónde descargo XTTS v2 y pruebo una demo?',
            a: 'Los archivos están en [huggingface.co/coqui/XTTS-v2](https://huggingface.co/coqui/XTTS-v2) y `coqui-tts` los descarga al primer uso. Hay una [demo](https://huggingface.co/spaces/coqui/xtts) en el navegador; el audio que subas sale de tu equipo.',
          },
          {
            q: '¿XTTS v2 admite el alemán?',
            a: 'Sí. El alemán (`de`) es uno de los 17 idiomas, incluso con una referencia grabada en otro idioma. La CPML no comercial también se aplica a esas salidas.',
          },
          {
            q: '¿Qué opciones de licencia hay para integrar TTS en un dispositivo de consumo?',
            a: 'Mira pesos permisivos como Kokoro (Apache 2.0), o Piper con obligaciones GPL y una voz cuya cadena de licencias permita el comercio. Los pesos de XTTS v2 y F5-TTS no son comerciales. Revisa también el fonemizador (espeak-ng es GPL) y consulta a un abogado.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Piper (piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — Motor Piper, instalación y documentación',
          '[Piper LICENSING.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) — Licencias por voz de Piper',
          '[Piper COMMERCIAL_USE.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — Voces de Piper aptas para uso comercial',
          '[piper-voices (Hugging Face)](https://huggingface.co/rhasspy/piper-voices) — Archivos de voces de Piper',
          '[Piper samples](https://rhasspy.github.io/piper-samples/) — Muestras de audio de Piper',
          '[coqui-ai-TTS (Idiap)](https://github.com/idiap/coqui-ai-TTS) — Fork mantenido de Coqui TTS',
          '[XTTS docs](https://coqui-tts.readthedocs.io/en/latest/models/xtts.html) — Documentación de XTTS',
          '[XTTS-v2 (Hugging Face)](https://huggingface.co/coqui/XTTS-v2) — Archivos del modelo XTTS v2',
          '[XTTS-v2 LICENSE.txt (CPML)](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — Texto completo de la CPML',
          '[F5-TTS](https://github.com/SWivid/F5-TTS) — Código de F5-TTS y nota de licencia',
          '[Bark](https://github.com/suno-ai/bark) — Código y notas de Bark',
          '[StyleTTS 2](https://github.com/yl4579/StyleTTS2) — Código y condiciones de StyleTTS 2',
          '[Kokoro](https://github.com/hexgrad/kokoro) — Código y pesos de Kokoro',
          '[Tortoise TTS](https://github.com/neonbjb/tortoise-tts) — Código de Tortoise TTS, Apache 2.0',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectura relacionada',
        items: [
          '[Análisis de Coqui TTS](/es/power-local-llm/coqui-tts-review) — un análisis dedicado del kit Coqui TTS cubierto en esta guía, incluido su estado de mantenimiento tras el cierre de Coqui AI.',
          '[Análisis de XTTS v2](/es/power-local-llm/xtts-v2-review) — un análisis dedicado del propio modelo XTTS v2, con comandos de uso reales y su licencia CPML no comercial.',
          '[Análisis de Bark](/es/power-local-llm/bark-tts-review) — un análisis dedicado del modelo de audio generativo con licencia MIT de Suno, que añade risas y otros sonidos no verbales pero no admite clonación de voz.',
          '[Análisis de StyleTTS 2](/es/power-local-llm/styletts-2-review) — un análisis dedicado del modelo de voz por difusión de estilo de la Universidad de Columbia, con licencia MIT, incluida su condición de divulgación del README y su estado de mantenimiento.',
          '[Construye un asistente de voz completamente offline en 2026](/es/power-local-llm/build-local-voice-assistant-2026) — Usa Piper o Coqui TTS como capa de salida de un pipeline completo de Whisper + LLM + TTS.',
          '[Reconocimiento de voz local 2026: Whisper.cpp vs faster-whisper](/es/power-local-llm/local-whisper-stt-comparison) — El lado de entrada de un pipeline de voz: STT para complementar el TTS.',
          '[Pipeline de IA multimodal local 2026](/es/power-local-llm/local-multimodal-pipeline-voice-vision-text) — Integra el TTS como capa de salida de voz de un stack multimodal completo.',
          '[Construye un asistente de voz local en tu teléfono](/es/power-local-llm/voice-assistant-local-mobile-offline) — Asistente de voz móvil usando TTS del sistema iOS o Piper.',
          '[Mejores GPU económicas para LLM local](/es/local-llms/best-budget-gpus-local-llm) — Selección de GPU para ejecutar inferencia de XTTS v2, F5-TTS, Bark o StyleTTS 2.',
          '[Mejor IA de texto a voz para creadores de contenido](/es/prompt-bites/best-ai-text-to-speech-for-content-creators) — Piper vs Coqui XTTS vs ElevenLabs Local: comparación de calidad de voz y latencia.',
        ],
      },
    },
       schema: {
       '@context': 'https://schema.org',
       '@type': 'TechArticle',
       headline: 'Licencias de TTS local y clonación de voz 2026: qué motores permiten uso comercial (Piper, XTTS v2, F5-TTS, Coqui)',
       description: '¿Qué motores TTS locales permiten uso comercial? Licencias de Piper (GPL-3.0-or-later), XTTS v2 (CPML), F5-TTS (CC-BY-NC) y Coqui, más la variable COQUI_TOS_AGREED. Guía 2026.',
       url: 'https://www.promptquorum.com/es/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts',
       inLanguage: 'es',
       datePublished: '2026-05-24',
       dateModified: '2026-12-12',
       author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
       publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
       'proficiencyLevel': 'Intermediate',
     },
},
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-12',
    lastFactChecked: '2026-12-12',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: '로컬 TTS 및 음성 복제 라이선스 2026: 상업적 사용이 가능한 엔진 (Piper, XTTS v2, F5-TTS, Coqui)',
    seoTitle: 'XTTS v2 공식 라이선스(CPML): 상업적 이용 2026',
    intro: '로컬 음성 합성 엔진을 상업용 제품에 사용할 수 있습니까? 답은 코드 라이선스와, 별도인 모델 가중치·음성 라이선스에 달려 있습니다. Piper는 GPL-3.0-or-later(MIT 아님)이며 Piper 음성은 각각 별도의 라이선스를 가집니다. Bark는 MIT, Kokoro와 Tortoise는 Apache 2.0, Coqui TTS 툴킷은 MPL 2.0입니다. StyleTTS 2 코드는 MIT이지만 사전 학습 모델에는 합성 음성임을 알려야 하는 조건이 있습니다. XTTS v2(Coqui Public Model License, CPML)와 공개된 F5-TTS 가중치(CC-BY-NC)는 비상업용입니다. 이 가이드는 엔진별 라이선스, Docker와 CI용 COQUI_TOS_AGREED 변수, 하드웨어와 음성 복제를 비교합니다. 사실 참고 자료이며 법률 자문이 아닙니다. 상업적 사용 전에 각 라이선스를 직접 읽으십시오.',
    metaDescription: 'XTTS v2의 공식 CPML 라이선스 전문(비상업용), Hugging Face 링크 포함. Piper=GPL-3.0-or-later, F5-TTS=CC-BY-NC. 라이선스 표와 VRAM 비교.',
    heroImage: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-ko.webp',
    twitterDescription: '로컬 TTS 라이선스: XTTS v2(CPML)와 F5-TTS 가중치(CC-BY-NC)는 비상업용입니다. Piper 엔진은 GPL-3.0-or-later이며 음성마다 라이선스가 다릅니다. Bark MIT, Kokoro·Tortoise Apache 2.0.',
    audience: '클라우드 API 비용이나 데이터 노출 없이 음성 합성 및 음성 복제를 원하는 개발자, 크리에이터, 콘텐츠 제작자 및 프라이버시 중심 사용자.',
    readTime: '14분 분량',
    educationalLevel: 'Intermediate',
    primaryTerm: '로컬 음성 합성',
    targetKeywords: ['로컬 TTS 2026', '최고의 로컬 TTS', '로컬 음성 복제', 'piper vs coqui', 'XTTS v2 음성 복제', 'F5-TTS 음성 복제', 'F5-TTS 로컬', '오프라인 음성 복제', 'bark TTS', 'StyleTTS 2', 'piper TTS 설정', 'coqui TTS 오프라인'],
    current_models_mentioned: ['Piper TTS', 'Coqui TTS', 'XTTS v2', 'F5-TTS', 'Bark', 'StyleTTS 2', 'Kokoro TTS', 'Tortoise TTS'],
    current_hardware_mentioned: ['CPU (x86/ARM)', 'Raspberry Pi', '2–4 GB GPU', '3–5 GB GPU', '4–6 GB GPU', '4–8 GB GPU', 'RTX 4070'],
    leadAnswerBlock: '**상업적 사용에는 두 가지 라이선스를 확인해야 합니다. 엔진(코드)의 라이선스와 불러오는 모델·음성의 라이선스입니다.** Bark(MIT), Kokoro와 Tortoise(Apache 2.0)는 상업적 사용을 허용합니다. Piper는 GPL-3.0-or-later(MIT 아님)로, GPL 의무를 지키면 상업적으로 쓸 수 있고 음성마다 라이선스가 따로 있습니다. StyleTTS 2 코드는 MIT이며 사전 학습 모델에는 고지 조건이 있습니다. **XTTS v2는 CPML에 따라 비상업용**이고 **공개된 F5-TTS 가중치도 비상업용(CC-BY-NC)** 입니다(코드는 MIT). Coqui Inc는 2024년 1월에 문을 닫았고, XTTS v2 상업용 라이선스를 판매하는 곳은 찾지 못했습니다. CPU에서는 Piper나 Kokoro, 음성 복제에는 XTTS v2·F5-TTS(비상업) 또는 Tortoise(Apache 2.0)를 선택하십시오. 법률 자문이 아닙니다.',
    quickAnswerTop: {
      ko: {
        question: '상업적으로 사용할 수 있는 로컬 TTS 엔진은 무엇입니까?',
        answer: 'Bark(MIT), Kokoro와 Tortoise(Apache 2.0)는 상업적 사용을 허용합니다. Piper(GPL-3.0-or-later)는 GPL 의무를 지키고 음성 라이선스를 확인하면 사용할 수 있습니다. Coqui TTS 코드는 MPL 2.0이지만 모델마다 라이선스가 있습니다. XTTS v2(CPML)와 F5-TTS 가중치(CC-BY-NC)는 비상업용입니다. 법률 자문이 아닙니다.',
        bullets: [
          '상업적 사용 → Bark(MIT), Kokoro·Tortoise(Apache 2.0).',
          '조건부 → Piper(GPL-3.0-or-later 엔진, 음성별 라이선스), StyleTTS 2(MIT 코드, 모델 고지 조건), Coqui(MPL 2.0 코드).',
          '비상업용 → XTTS v2(CPML), 공개된 F5-TTS 가중치(CC-BY-NC).',
          'XTTS v2 복제 → 짧은 참조 클립, 17개 언어. Docker/CI에서는 COQUI_TOS_AGREED=1로 CPML에 동의합니다.',
          '상업용 음성 복제 → Tortoise(Apache 2.0), 또는 고지·동의 조건을 지킨 StyleTTS 2 제로샷.',
          'CPU / Raspberry Pi → Piper 또는 Kokoro.',
          '웃음, 한숨, 효과음 → Bark(MIT).',
          '모델을 내려받은 뒤에는 모두 오프라인으로 실행할 수 있습니다.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: '핵심 사항', anchor: '#key-takeaways' },
      { label: '빠른 사실', anchor: '#quick-facts' },
      { label: '로컬 TTS가 중요한 이유', anchor: '#why-local-tts' },
      { label: '비교 표', anchor: '#comparison-table' },
      { label: '첫 오디오까지의 시간: 예상할 수 있는 것', anchor: '#latency-table' },
      { label: 'Piper TTS — 가벼운 로컬 음성 합성', anchor: '#piper' },
      { label: 'Coqui TTS — 오픈소스 툴킷', anchor: '#coqui' },
      { label: 'XTTS v2 — 다국어 음성 복제', anchor: '#xtts' },
      { label: 'Bark — 음성을 넘어선 생성적 오디오', anchor: '#bark' },
      { label: 'StyleTTS 2 — 영어 음성 합성', anchor: '#styletts' },
      { label: 'F5-TTS — 제로샷 음성 복제', anchor: '#f5tts' },
      { label: '라이선스 및 상업적 사용 (CPML, MIT, CC-BY-NC)', anchor: '#licenses' },
      { label: 'CPML(Coqui Public Model License)이란?', anchor: '#cpml-explained' },
      { label: 'CPML 비대화형 수락 (COQUI_TOS_AGREED)', anchor: '#cpml-noninteractive' },
      { label: '로컬 TTS vs ElevenLabs', anchor: '#local-vs-cloud' },
      { label: '선택 방법', anchor: '#how-to-choose' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '참고 자료', anchor: '#sources' },
      { label: '관련 읽을거리', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**CPU와 임베디드에는 Piper입니다.** GPU 없이 동작하며 50개가 넘는 언어의 음성이 있습니다. 엔진은 GPL-3.0-or-later(이전 MIT)이고 음성마다 라이선스가 다릅니다.',
          '**XTTS v2는 짧은 클립으로 17개 언어에서 음성을 복제하지만 비상업용(CPML)입니다.** GPU 메모리는 약 4~6 GB를 예상하십시오. Docker/CI에서는 `COQUI_TOS_AGREED=1`로 CPML에 동의합니다.',
          '**F5-TTS는 flow matching 방식의 제로샷 복제 대안입니다.** 코드는 MIT, 공개 가중치는 CC-BY-NC로 비상업용입니다.',
          '**Coqui TTS는 다양한 모델을 다루는 툴킷(MPL 2.0)입니다.** 회사는 2024년 1월에 문을 닫았고 Idiap 포크가 이어갑니다. 모델별 라이선스는 따로입니다. MPL 2.0 라이선스 하에 다양한 백엔드(Tacotron2, VITS, XTTS), 음성 복제, 20개 이상의 언어를 지원합니다.',
          '**Bark는 웃음, 한숨, 간단한 효과음 같은 비언어 소리도 만듭니다.** 실행마다 결과가 달라집니다. 라이선스는 MIT입니다.',
          '**StyleTTS 2는 자연스러운 영어를 목표로 합니다.** 저자들은 자체 청취 시험에서 사람 수준의 품질을 보고했습니다. 코드는 MIT이며, 사전 학습 모델은 화자 동의가 없으면 합성 음성임을 알려야 합니다.',
          '**상업적 사용:** Bark, Kokoro, Tortoise는 허용적입니다. Piper, StyleTTS 2, Coqui는 조건부, XTTS v2와 F5-TTS 가중치는 비상업용입니다. 법률 자문이 아닙니다.',
          '**ElevenLabs 같은 클라우드 서비스가 여전히 더 좋게 들릴 수 있습니다.** 개인정보, 지속 비용, 오프라인이 중요할 때 로컬 TTS가 적합합니다.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**가볍고 CPU에 적합:** Piper, 차선은 Kokoro.',
          '**다국어 복제:** XTTS v2, 17개 언어(비상업용).',
          '**제로샷 복제:** F5-TTS(공개 가중치는 비상업용).',
          '**툴킷:** Coqui TTS, `coqui-tts` 포크로 유지 관리.',
          '**비언어 소리:** Bark.',
          '**영어 내레이션:** StyleTTS 2.',
          '**상업 가능:** Bark(MIT), Kokoro·Tortoise(Apache 2.0). Piper(GPL)와 StyleTTS 2는 조건부. **비상업:** XTTS v2, F5-TTS 가중치.',
          '**XTTS v2 음성과 언어:** 참조 클립을 제공하며 내장 화자도 있습니다. 언어: en, es, fr, de, it, pt, pl, tr, ru, nl, cs, ar, zh-cn, ja, hu, ko, hi.',
          '**XTTS v2 하드웨어:** GPU 메모리 약 4~6 GB가 기준이며 CPU에서는 훨씬 느립니다.',
          '**CI/Docker에서 CPML 동의:** `export COQUI_TOS_AGREED=1`',
          '**대략적인 GPU 메모리:** Piper 불필요, Kokoro 없어도 가능, StyleTTS 2 2~4 GB, F5-TTS 3~5 GB, XTTS v2 4~6 GB, Tortoise 약 4 GB, Bark 8 GB(소형)~12 GB(전체).',
        ],
      },
      whyLocalTTS: {
        id: 'why-local-tts',
        title: '로컬 TTS가 중요한 이유',
        content: '클라우드 TTS 서비스(ElevenLabs, Google TTS, Amazon Polly, Azure Speech)는 편리하지만 보통 문자 수나 구독으로 과금하고, 텍스트를 제공업체 서버에서 처리하며, 네트워크 연결이 필요합니다. 완전한 로컬 TTS는 이 세 가지를 피합니다.',
        items: [
          '**프라이버시:** 텍스트 콘텐츠가 컴퓨터를 벗어나지 않습니다. 의료 받아쓰기, 법적 요약, 기밀 문서 낭독에 필수적입니다.',
          '**비용:** 클라우드 TTS는 보통 문자 수나 구독으로 과금합니다. 로컬은 하드웨어와 전기 비용이 듭니다.',
          '**지연 시간:** 네트워크 왕복이 없으며 응답 시간은 하드웨어와 모델에 달려 있습니다. Piper는 빠른 로컬 합성을 위해 만들어졌습니다.',
          '**맞춤화:** 음성 복제(XTTS v2, F5-TTS, Tortoise)는 짧은 녹음으로 목소리를 만듭니다. 허락받은 목소리만 복제하고 모델 라이선스를 확인하십시오.',
          '**오프라인 운영:** 비행기, 보안 시설, 인터넷이 없는 원격 지역에서 작동합니다.',
          '**스마트 홈:** Piper는 로컬 음성 인터페이스에 흔히 쓰이며 GPU가 필요 없습니다. Home Assistant와 연동한 오프라인 음성 비서는 [스마트 홈용 로컬 음성 어시스턴트 →](/ko/smart-home/local-voice-assistant-smart-home)를 참고하십시오.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '비교 표',
        content: '복제, 언어, 하드웨어, 라이선스를 한눈에 비교합니다.',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-ko.webp',
          imageCaption: '대략적인 GPU 메모리: Piper는 CPU에서 동작하고, Bark는 설정에 따라 약 2~12 GB, Tortoise는 약 4 GB가 필요합니다.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper와 Kokoro는 CPU에서 동작합니다. XTTS v2와 F5-TTS는 음성을 복제하지만 가중치가 비상업용입니다. Bark는 웃음과 효과음을, StyleTTS 2는 영어 내레이션을 겨냥합니다.',
          },
          {
            type: 'plain-terms',
            text: '간단한 오프라인 음성은 Piper, 비상업 복제는 XTTS v2나 F5-TTS, 상업 복제는 Tortoise, 효과음은 Bark를 선택하십시오.',
          },
        ],
        note: '속도와 품질은 상대적인 표현이며 벤치마크 결과가 아닙니다. GPU 메모리는 근삿값입니다.',
        columns: [
          '도구',
          '품질',
          '속도',
          '음성 복제',
          '다국어',
          'VRAM',
          '라이선스',
        ],
        rows: [
          { '도구': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', '품질': '좋음', '속도': '매우 빠름(CPU)', '음성 복제': '없음', '다국어': '예(50개 이상 언어)', 'VRAM': 'CPU 전용', '라이선스': 'GPL-3.0' },
          { '도구': '[Kokoro](https://github.com/hexgrad/kokoro)', '품질': '매우 좋음', '속도': '빠름(CPU)', '음성 복제': '없음', '다국어': '8개 언어', 'VRAM': 'CPU / 1~2 GB', '라이선스': 'Apache 2.0' },
          { '도구': '[Coqui TTS](https://github.com/idiap/coqui-ai-TTS)', '품질': '매우 좋음', '속도': '보통', '음성 복제': '예(모델에 따라)', '다국어': '예(20개+ 언어)', 'VRAM': '2~4 GB', '라이선스': 'MPL 2.0(코드)' },
          { '도구': '[XTTS v2](https://huggingface.co/coqui/XTTS-v2)', '품질': '우수', '속도': '느림', '음성 복제': '있음', '다국어': '예(17개 언어)', 'VRAM': '4~6 GB', '라이선스': 'CPML(비상업용)' },
          { '도구': '[F5-TTS](https://github.com/SWivid/F5-TTS)', '품질': '우수', '속도': '보통~빠름', '음성 복제': '있음(zero-shot)', '다국어': '예(다국어)', 'VRAM': '3~5 GB', '라이선스': 'CC-BY-NC(가중치)' },
          { '도구': '[Bark](https://github.com/suno-ai/bark)', '품질': '독특함/가변적', '속도': '느림', '음성 복제': '제한적', '다국어': '예(다국어)', 'VRAM': '2~12 GB', '라이선스': 'MIT' },
          { '도구': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', '품질': '우수(영어)', '속도': '보통', '음성 복제': '예(제로샷)', '다국어': '주로 영어', 'VRAM': '2~4 GB', '라이선스': 'MIT(코드)' },
          { '도구': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', '품질': '우수', '속도': '느림', '음성 복제': '있음', '다국어': '주로 영어', 'VRAM': '약 4 GB', '라이선스': 'Apache 2.0' },
        ],
      },
      latencyTable: {
        id: 'latency-table',
        title: '첫 오디오까지의 시간: 예상할 수 있는 것',
        content: '이 엔진들에 공통된 지연 시간 벤치마크가 없어 밀리초 값은 제시하지 않습니다. 모델을 불러온 상태에서 직접 측정하십시오.',
        columns: [
          '엔진',
          'GPU 없이',
          '예상',
        ],
        rows: [
          { '엔진': 'Piper', 'GPU 없이': '가능', '예상': '빠른 로컬 합성용. 모델을 상주시키십시오' },
          { '엔진': 'Kokoro', 'GPU 없이': '가능', '예상': '82M 소형 모델로 가벼움' },
          { '엔진': 'F5-TTS', 'GPU 없이': '가능하나 느림', '예상': 'GPU 권장' },
          { '엔진': 'XTTS v2', 'GPU 없이': '가능하나 느림', '예상': '스트리밍으로 대기 단축' },
          { '엔진': 'Bark', 'GPU 없이': '가능하나 매우 느림', '예상': '클립 단위로 생성' },
          { '엔진': 'StyleTTS 2', 'GPU 없이': '가능하나 더 느림', '예상': 'GPU가 도움' },
        ],
      },
      piperDeep: {
        id: 'piper',
        title: 'Piper TTS — 가벼운 로컬 음성 합성',
        content: '**Piper는 빠른 로컬 신경망 음성 합성 엔진이며 현재 Open Home Foundation에서 개발합니다.** espeak-ng 음소 변환과 ONNX 음성을 사용하며 Raspberry Pi에서 GPU 없이 동작합니다. 현재 1.9 계열(작성 시점 1.9.1)이고 재단은 메인테이너를 찾고 있습니다.',
        items: [
          '**아키텍처:** VITS 기반 음성을 ONNX Runtime으로 실행하며 `--cuda`로 GPU를 쓸 수 있습니다.',
          '**설치:** `pip install piper-tts`(Python 3.9 이상). 1.9.0부터 Python 패키지는 `piper_tts`이며, 기존 `import piper`는 지원 중단 예정으로 2.0에서 제거됩니다.',
          '**사용(영어 음성 예):** `python3 -m piper_tts.download_voices en_US-joe-medium` 후 `python3 -m piper_tts -m en_US-joe-medium -f test.wav -- \'Hello.\'`',
          '**음성:** [음성 목록](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md)에 50개가 넘는 언어가 있습니다.',
          '**음성 라이선스:** 음성마다 다릅니다. 기반 음성까지 `MODEL_CARD`를 확인하십시오. [상업적 사용 목록](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md)은 학습 계보 전체가 상업적 사용을 허용하는 음성을 정리하며, `lessac` 기반의 많은 음성은 제외됩니다.',
          '**하드웨어:** CPU로 충분합니다(Apple Silicon, Raspberry Pi 포함). 반복 요청에는 내장 웹 서버를 사용하십시오.',
          '**샘플 듣기:** [Piper 음성 샘플](https://rhasspy.github.io/piper-samples/)',
          '**적합한 용도:** 홈 어시스턴트, 키오스크, 임베디드 음성, 개인용 읽어주기.',
          '**제한:** 짧은 클립으로는 복제할 수 없고 새 음성은 학습이 필요합니다.',
          '**엔진 라이선스:** GPL-3.0-or-later(보관 처리된 [rhasspy/piper](https://github.com/rhasspy/piper)는 MIT였습니다). Piper나 이를 포함한 소프트웨어를 배포하면 GPL 의무가 적용되므로 제품별로 확인하십시오. 개발: [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl).',
          '**대안 Kokoro:** [Kokoro](https://github.com/hexgrad/kokoro)는 8,200만 파라미터의 공개 가중치 모델(Apache 2.0)로 큰 GPU가 필요 없습니다. 직접 문장으로 비교하십시오.',
        ],
      },
      coquiDeep: {
        id: 'coqui',
        title: 'Coqui TTS — 오픈소스 툴킷',
        content: '**Coqui TTS는 여러 모델 구조, 음성 복제, 음성 변환을 지원하는 Python 음성 합성 툴킷입니다.** Coqui 회사는 2024년 1월에 문을 닫았고 Idiap 연구소의 포크(`coqui-tts`)가 개발을 이어갑니다. 툴킷은 Tacotron2, VITS, XTTS 백엔드를 지원합니다.',
        items: [
          '**설치:** 하드웨어에 맞는 PyTorch를 설치한 뒤 `pip install coqui-tts`(Python 3.10~3.14). 기존 `TTS` 패키지는 더 이상 갱신되지 않습니다. PyPI의 기존 `TTS` 패키지는 더 이상 업데이트되지 않습니다. `coqui-tts`가 현재 활발히 관리되는 포크의 패키지입니다(동일한 `tts` CLI, 동일한 `from TTS.api import TTS` 임포트).',
          '**복제:** `tts --text "안녕하세요" --model_name tts_models/multilingual/multi-dataset/xtts_v2 --speaker_wav sample.wav --language_idx ko --out_path output.wav`(XTTS v2, 비상업용. 한국어는 추가 의존성 `coqui-tts[ko]` 필요)',
          '**모델:** XTTS v2(CPML), YourTTS(CC BY-NC-ND 4.0), VCTK 같은 VITS 모델(고정 음성, 내 클립 복제 불가), OpenVoice v2 같은 음성 변환(MIT 표기).',
          '**언어:** `tts --list_models`로 확인하며 약 1,100개 언어의 Fairseq 모델도 지원합니다.',
          '**하드웨어:** 작은 VITS 모델은 메모리를 적게 쓰고 XTTS v2는 GPU 메모리 약 4~6 GB가 필요합니다.',
          '**현황:** 원본 [`coqui-ai/TTS`](https://github.com/coqui-ai/TTS)는 비활성이고 [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS)가 유지 관리됩니다.',
          '**라이선스:** 툴킷 코드는 MPL 2.0으로 상업적 사용이 가능하며, MPL 파일의 수정본은 소스를 제공해야 합니다. 모델은 별도 라이선스입니다.',
          '**적합한 대상:** 하나의 Python API로 여러 모델을 쓰려는 개발자.',
          '**샘플 듣기:** [XTTS 데모](https://huggingface.co/spaces/coqui/xtts).',
        ],
      },
      xttsDeep: {
        id: 'xtts',
        title: 'XTTS v2 — 다국어 음성 복제',
        content: '**XTTS v2는 Coqui의 다국어 음성 복제 모델입니다.** 짧은 참조 클립으로 목소리를 복제해 본인이 녹음하지 않은 언어를 포함한 17개 언어로 말합니다.',
        items: [
          '**아키텍처:** Tortoise의 아이디어를 바탕으로 한 GPT형 자기회귀 모델이며 참조 오디오를 조건으로 씁니다.',
          '**복제:** 모델 카드는 6초 클립을 제시합니다. 화자 한 명의 깨끗한 녹음이 유리합니다.',
          '**언어 간 복제:** 한 언어로 복제해 다른 언어로 생성합니다.',
          '**언어(17):** 영어, 스페인어, 프랑스어, 독일어, 이탈리아어, 포르투갈어, 폴란드어, 튀르키예어, 러시아어, 네덜란드어, 체코어, 아랍어, 중국어(zh-cn), 일본어, 헝가리어, 한국어, 힌디어.',
          '**음성:** 고정 음성 목록은 없습니다. 내장 화자는 시험용이며 보통 자신의 `speaker_wav`를 씁니다.',
          '**하드웨어:** GPU 메모리 약 4~6 GB가 기준입니다. CPU에서는 훨씬 느립니다.',
          '**스트리밍:** Coqui TTS 문서는 200ms 미만의 지연을 제시하며 실제 결과는 하드웨어에 따릅니다.',
          '**다운로드와 데모:** [Hugging Face](https://huggingface.co/coqui/XTTS-v2)의 모델 파일과 [데모](https://huggingface.co/spaces/coqui/xtts)가 있습니다.',
          '**라이선스:** CPML로 모델과 출력물은 비상업용입니다. [CPML 비대화형 동의](#cpml-noninteractive)를 참고하십시오. CPML은 모델 **및 그 오디오 출력**의 개인, 연구, 취미 용도를 허용하지만, 별도의 상업용 계약 없이는 상업적 사용(유료 제품, SaaS, 광고 지원 콘텐츠, 클라이언트 작업)을 금지합니다.',
        ],
        codeBlock: 'from TTS.api import TTS\n\ntts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")\ntts.tts_to_file(\n    text="안녕하세요, 저는 당신의 음성 어시스턴트입니다.",\n    speaker_wav="reference_voice.wav",\n    language="ko",\n    file_path="output.wav"\n)',
        codeLanguage: 'python',
        callouts: [
          { type: 'warning', text: 'XTTS v2와 그 음성 출력은 비상업용 CPML의 적용을 받습니다. Coqui Inc는 2024년 1월에 문을 닫았고 상업용 라이선스 판매처는 찾지 못했습니다. 상업용 복제에는 Tortoise(Apache 2.0)를 검토하십시오. 법률 자문이 아니며 배포 전에 CPML을 읽으십시오.' },
        ],
      },
      barkDeep: {
        id: 'bark',
        title: 'Bark — 음성을 넘어선 생성적 오디오',
        content: '**Bark(Suno AI 제작)는 텍스트 프롬프트에서 음성, 음악, 웃음, 기침, 한숨 및 환경음을 생성하는 텍스트-오디오 생성 모델입니다.**',
        items: [
          '**비언어 소리:** `[laughs]`, `[sighs]`, `[clears throat]`, `[music]` 같은 태그로 유도합니다.',
          '**제어가 어려움:** 결과가 매번 달라지고 본문에서 벗어날 수 있습니다.',
          '**속도:** 프로젝트에 따르면 기업용 GPU에서는 거의 실시간이며 구형 GPU와 CPU는 훨씬 느립니다.',
          '**Apple Silicon:** 실시간을 기대하지 말고 직접 시험하십시오.',
          '**적합한 용도:** 창작 오디오, 팟캐스트 효과음, 인터랙티브 작품.',
          '**GPU 메모리:** 전체 모델 약 12 GB, `SUNO_USE_SMALL_MODELS=True`면 약 8 GB, 오프로딩 시 더 적게.',
          '**설치:** `pip install git+https://github.com/suno-ai/bark.git`(프로젝트는 `pip install bark`가 다른 패키지라고 안내합니다).',
          '**라이선스:** MIT, 상업적 사용 가능.',
          '**제한:** 화자 프리셋만 있으며 사용자 음성 복제는 지원하지 않습니다.',
        ],
      },
      styleTtsDeep: {
        id: 'styletts',
        title: 'StyleTTS 2 — 영어 음성 합성',
        content: '**StyleTTS 2는 스타일 확산을 사용하는 음성 합성 모델입니다.** 저자들은 LJSpeech 청취 시험에서 사람 녹음과 같거나 더 높은 평가를 받았다고 보고합니다.',
        items: [
          '**아키텍처:** 스타일 확산과 대형 음성 언어 모델을 이용한 적대적 학습.',
          '**품질:** 위 결과는 저자들의 연구이므로 직접 문장으로 확인하십시오.',
          '**적합한 용도:** 영어 내레이션과 보이스오버.',
          '**설치:** GitHub 저장소를 복제하고 의존성을 설치한 뒤 체크포인트를 받습니다. 추론은 GPL 음소 변환 라이브러리에 의존합니다(README 참고).',
          '**언어:** 주로 영어이며 다른 언어는 직접 학습해야 합니다.',
          '**복제:** LibriTTS 모델은 참조 클립을 이용한 제로샷 화자 적응을 지원합니다.',
          '**GPU 메모리:** 대략 2~4 GB.',
          '**샘플 듣기:** [GitHub의 StyleTTS 2](https://github.com/yl4579/StyleTTS2)',
          '**라이선스:** 코드 MIT. 사전 학습 모델은 화자의 허락이 없으면 합성 음성임을 알려야 합니다.',
        ],
      },
      f5TtsDeep: {
        id: 'f5tts',
        title: 'F5-TTS — 제로샷 음성 복제',
        content: '**F5-TTS는 짧은 참조 클립으로 제로샷 음성 복제를 하는 flow matching 모델입니다.** 활발히 유지 관리됩니다(2026년 11월 1.2.0 출시).',
        items: [
          '**아키텍처:** 확산 트랜스포머 기반 flow matching.',
          '**복제:** 몇 초의 참조 오디오로 가능하며 파인튜닝이 필요 없습니다.',
          '**품질:** 자신의 목소리와 문장으로 XTTS v2와 비교하십시오. 점수는 인용하지 않습니다.',
          '**속도:** GPU와 설정에 크게 좌우됩니다.',
          '**언어:** 기본 모델은 영어와 중국어 중심이며 커뮤니티 모델은 각자의 라이선스를 가집니다.',
          '**Apple Silicon:** 커뮤니티 MLX 이식판 [f5-tts-mlx](https://github.com/lucasnewman/f5-tts-mlx)가 있습니다.',
          '**GPU 메모리:** 대략 3~5 GB.',
          '**설치:** `pip install f5-tts` 또는 [GitHub](https://github.com/SWivid/F5-TTS)에서 복제.',
          '**라이선스:** 코드 MIT. 공개 가중치는 Emilia 학습 데이터 때문에 CC-BY-NC로 비상업용입니다.',
        ],
      },
      licenseBreakdown: {
        id: 'licenses',
        title: '라이선스 및 상업적 사용 — 이 TTS 엔진을 상업적으로 사용할 수 있습니까?',
        content: '무엇을 배포할 수 있는지는 라이선스가 정합니다. 허용적 라이선스(MIT, Apache 2.0)는 상업적 사용이 가능합니다. GPL, MPL, 고지 의무가 있는 모델은 조건부입니다. CPML과 CC-BY-NC 가중치는 비상업용입니다. 표에 엔진별 라이선스와 가능 여부가 있습니다. 제한된 엔진(CPML, CC-BY-NC-4.0)은 비상업용입니다 — 유료 제품, SaaS, 광고 지원 콘텐츠 또는 클라이언트 작업에 사용하려면 별도 계약이 필요합니다.',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-license-matrix-hero-ko.webp',
          imageCaption: '라이선스 요약: Bark·Kokoro·Tortoise는 허용적, Piper는 GPL, XTTS v2와 F5-TTS 가중치는 비상업용.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: '상업용 제품에는 Bark(MIT), Kokoro·Tortoise(Apache 2.0)가 허용적입니다. Piper(GPL), StyleTTS 2, Coqui는 조건부이며 XTTS v2와 F5-TTS 가중치는 비상업용입니다.',
          },
          {
            type: 'plain-terms',
            text: '코드 라이선스와 모델·음성 라이선스를 따로 확인하십시오. XTTS v2와 F5-TTS 가중치는 상업적으로 쓸 수 없습니다.',
          },
        ],
        columns: ['도구', '라이선스', '상업적 가능?', '주요 조건'],
        rows: [
          { '도구': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', '라이선스': 'GPL-3.0-or-later', '상업적 가능?': '조건부 가능', '주요 조건': '배포 시 GPL 의무, 음성별 라이선스 확인' },
          { '도구': '[Kokoro](https://github.com/hexgrad/kokoro)', '라이선스': 'Apache 2.0', '상업적 가능?': '가능', '주요 조건': 'Apache 2.0 고지 포함' },
          { '도구': '[Coqui TTS (툴킷)](https://github.com/idiap/coqui-ai-TTS)', '라이선스': 'MPL 2.0(코드)', '상업적 가능?': '조건부 가능', '주요 조건': '모델 라이선스 상이(XTTS v2: CPML)' },
          { '도구': '[XTTS v2 (모델)](https://huggingface.co/coqui/XTTS-v2)', '라이선스': 'CPML', '상업적 가능?': '불가(비상업용)', '주요 조건': '폐업 후 판매 중인 라이선스를 찾지 못함' },
          { '도구': '[F5-TTS](https://github.com/SWivid/F5-TTS)', '라이선스': 'CC-BY-NC(가중치)', '상업적 가능?': '불가(비상업용)', '주요 조건': '코드는 MIT, 공개 가중치는 비상업용' },
          { '도구': '[Bark](https://github.com/suno-ai/bark)', '라이선스': 'MIT', '상업적 가능?': '가능', '주요 조건': 'MIT 고지 포함' },
          { '도구': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', '라이선스': 'MIT(코드)', '상업적 가능?': '조건부 가능', '주요 조건': '동의가 없으면 합성 음성임을 고지' },
          { '도구': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', '라이선스': 'Apache 2.0', '상업적 가능?': '가능', '주요 조건': '고지 포함, 음성 복제는 본인 동의 필요' },
        ],
        callouts: [
          { type: 'note', text: 'Coqui TTS 툴킷 코드(MPL 2.0)와 XTTS v2 가중치(CPML)는 라이선스가 다릅니다. 툴킷은 MPL 2.0에 따라 상업적으로 쓸 수 있지만, 불러오는 모델마다 별도 라이선스가 있으므로 확인해야 합니다. CPML 제한은 XTTS v2 가중치와 출력물에 적용됩니다.' },
          { type: 'warning', text: '이는 사실 참고 자료이며 법률 자문이 아닙니다. 라이선스는 변경되며 예외 사례(음성 동의, 데이터셋 조건, 음성별 모델 라이선스)가 중요합니다. 상업적 배포를 위해 이러한 조건에 의존하기 전에 각 엔진의 라이선스 파일을 직접 읽고 변호사와 상담하십시오.' },
        ],
      },
      cpmlExplained: {
        id: 'cpml-explained',
        title: 'CPML(Coqui Public Model License)이란 무엇입니까?',
        content:
          'Coqui Public Model License(CPML)는 XTTS v2 모델 가중치에 적용됩니다. Coqui TTS 툴킷 코드의 라이선스(MPL 2.0)와 다르며 오픈소스 라이선스도 아닙니다. 가중치는 공개적으로 내려받을 수 있지만 상업적 사용 권리는 주어지지 않습니다. Coqui Inc는 2024년 1월에 문을 닫았고 상업용 라이선스 판매처는 찾지 못했으므로 비상업용으로만 계획하십시오.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Coqui Public Model License(CPML)는 XTTS v2 모델 가중치에 대한 Coqui AI의 자체 비상업용 라이선스입니다 — 개인, 연구, 학술 용도는 허용하지만 상업적 이용은 금지하며, 현재 공식 상업용 라이선스는 판매되지 않습니다.',
          },
          {
            type: 'plain-terms',
            text: 'CPML은 Coqui TTS 툴킷의 MPL 2.0 코드 라이선스와는 별개의 라이선스이며 — XTTS v2 모델 가중치와 그 오디오 출력에 특정하여 적용됩니다. 수익을 창출하는 용도로 XTTS v2를 사용하기 전에 CPML 전문을 직접 읽으십시오.',
          },
        ],
        items: [
          '**정식 명칭:** Coqui Public Model License(CPML) — Coqui AI가 XTTS v2 모델 가중치를 위해 특별히 작성한 소스 공개형 비상업용 라이선스.',
          '**상업적 사용, 공식 상태:** 허용되지 않음. CPML 문서는 상업적 이용을 명시적으로 제한하며, 현재 공식 상업용 라이선스는 판매되지 않습니다 — Coqui Inc는 2024년 1월에 문을 닫았습니다.',
          '**CPML의 비상업용 범위:** 개인 사용, 연구, 학술 작업은 허용되며 생성된 오디오 출력의 사용도 포함됩니다 — 단, 해당 배포에서 수익이 발생하지 않는 경우에 한합니다.',
          '**오픈소스가 아님:** Open Source Initiative(OSI)는 CPML을 승인하지 않았습니다. 모델 가중치가 공개적으로 다운로드 가능하더라도, 이는 오픈소스가 아닌 소스 공개형입니다.',
          '**모델 가중치에 적용되며 툴킷에는 적용되지 않음:** CPML은 XTTS v2 모델 파일 자체를 규정합니다. 이를 둘러싼 Coqui TTS 툴킷 코드는 별도로 MPL 2.0 하에 라이선스되어 있으며, 수정 사항 공개를 조건으로 상업적 이용이 허용됩니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '이는 사실 참고 자료이며 법률 자문이 아닙니다. 상업적 결정을 위해 이 요약에 의존하기 전에 공식 CPML 전문을 직접 읽고 변호사와 상담하십시오.',
          },
        ],
      },
      cpmlNonInteractive: {
        id: 'cpml-noninteractive',
        title: 'CPML 비대화형 수락 (COQUI_TOS_AGREED)',
        content: 'CPML의 적용을 받는 XTTS / Coqui 모델을 처음 로드하면, 라이브러리가 라이선스 조건을 출력하고 수락을 위해 "y" 입력을 기다립니다. 이 대화형 프롬프트는 Docker 빌드, CI 파이프라인, 헤드리스 서버에서 멈춥니다. CPML을 비대화형으로 수락하려면 `COQUI_TOS_AGREED` 환경 변수를 `1`로 설정하십시오 — 이는 모델이 로드되기 전에 Coqui Public Model License를 읽고 동의했음을 기록합니다. 이것은 라이선스를 변경하지 않습니다. CPML은 여전히 비상업용이며, 이 변수를 설정하는 것은 그 조건에 대한 동의이지 면제가 아닙니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '환경 변수 COQUI_TOS_AGREED=1을 설정하여 Docker, CI 또는 헤드리스 환경에서 대화형 프롬프트 없이 Coqui Public Model License(CPML)를 수락합니다.',
          },
          {
            type: 'plain-terms',
            text: '셸이나 Dockerfile에서는 `export COQUI_TOS_AGREED=1`을 사용하고, Python에서는 모델을 가져오거나 로드하기 전에 `os.environ["COQUI_TOS_AGREED"] = "1"`을 설정하십시오. 어느 쪽이든 모델이 키보드 입력을 기다리지 않고 로드됩니다.',
          },
        ],
        items: [
          '**셸 / CI:** 스크립트를 실행하기 전에 `export COQUI_TOS_AGREED=1`.',
          '**Docker:** Dockerfile에 `ENV COQUI_TOS_AGREED=1`을 추가하거나 `docker run`에 `-e COQUI_TOS_AGREED=1`을 전달하십시오.',
          '**Python(모델 로드 전에 설정):** `import os; os.environ["COQUI_TOS_AGREED"] = "1"` — `TTS(...)`가 XTTS 모델을 인스턴스화하기 전에 실행되어야 합니다.',
          '**기능:** CPML의 비대화형 수락을 기록하여 모델 로드가 `y/n` 프롬프트에서 멈추지 않도록 합니다. 상업용 라이선스가 아니며 비상업용 제한을 제거하지 않습니다.',
        ],
        codeBlock: `# 1) Shell / CI — accept the CPML once for the session
export COQUI_TOS_AGREED=1

# 2) Dockerfile — bake acceptance into the image
# ENV COQUI_TOS_AGREED=1

# 3) Python — set it before the model is created
import os
os.environ["COQUI_TOS_AGREED"] = "1"   # must be set BEFORE the TTS() call below

from TTS.api import TTS
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")
# Model now loads without the interactive license prompt`,
        codeLanguage: 'python',
        callouts: [
          { type: 'warning', text: 'COQUI_TOS_AGREED=1은 대화형 프롬프트만 억제합니다 — 이는 비상업용 라이선스로 남아 있는 CPML에 대한 동의입니다. XTTS v2에 대한 상업적 권리를 부여하지 않습니다.' },
        ],
      },
      localVsCloud: {
        id: 'local-vs-cloud',
        title: '로컬 TTS vs ElevenLabs 및 클라우드 TTS',
        content: 'ElevenLabs, Google Text-to-Speech, Azure Speech 같은 클라우드 서비스가 여전히 더 좋게 들릴 수 있습니다. 이 절에서는 로컬이 경쟁하는 지점과 클라우드가 여전히 도움이 되는 지점을 봅니다.',
        items: [
          '**품질:** 상용 서비스가 더 안정적이고 표현력이 좋을 수 있습니다. 직접 문장으로 비교하십시오.',
          '**지연 시간:** 로컬 합성은 네트워크 왕복이 없으며 시간은 하드웨어에 따릅니다.',
          '**비용:** 클라우드는 구독이나 사용량 과금, 로컬은 장비와 전기 비용입니다. ElevenLabs는 월 $5~99 요금을 청구합니다. 로컬 TTS는 초기 하드웨어 이후 $0입니다.',
          '**음성 복제:** 양쪽 모두 가능하며 어느 쪽이든 본인 동의가 필요합니다.',
          '**개인정보:** 완전한 로컬 합성은 텍스트와 오디오를 기기에 남깁니다. 클라우드 API는 제공업체 서버에서 처리합니다.',
          '**오프라인:** 로컬 엔진은 다운로드 후 인터넷이 필요 없고 클라우드 API는 연결이 필요합니다.',
          '**클라우드가 적합한 경우:** 고급 보이스오버, 장비 없이 많은 음성이 필요할 때.',
          '**로컬이 적합한 경우:** 민감한 콘텐츠, 임베디드 장치, 일괄 처리, 네트워크가 없는 환경.',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: '선택 방법',
        content: '요구 사항에서 올바른 TTS 엔진까지의 결정 다이어그램:',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '음성 복제: XTTS v2 또는 F5-TTS(비상업), 상업용은 Tortoise. CPU: Piper. 효과음: Bark. 영어 내레이션: StyleTTS 2.',
          },
          {
            type: 'plain-terms',
            text: '개인용 복제는 XTTS v2나 F5-TTS, 제품에는 Tortoise, Raspberry Pi에는 Piper, 팟캐스트 효과음에는 Bark를 쓰십시오.',
          },
        ],
        items: [
          '**음성 복제가 필요합니까?** → 비상업: XTTS v2 또는 F5-TTS. 상업: Tortoise(Apache 2.0).',
          '**CPU나 Raspberry Pi만 있습니까?** → Piper, 대안은 Kokoro.',
          '**웃음, 한숨, 효과음이 필요합니까?** → Bark.',
          '**자연스러운 영어 내레이션이 필요합니까?** → StyleTTS 2.',
          '**여러 언어가 필요합니까?** → Piper(50개 이상 언어 음성), XTTS v2(17개, 언어 간 복제).',
          '**상업용 제품입니까?** → Bark, Kokoro, Tortoise. Piper는 GPL 의무와 음성 라이선스 확인 후 사용.',
          '**제품에 복제 음성을 넣습니까?** → Tortoise, 또는 고지·동의 조건을 지킨 StyleTTS 2.',
          '**글로 음성을 묘사하고 싶습니까?** → [Parler-TTS](https://github.com/huggingface/parler-tts)(Apache 2.0).',
          '**음성 어시스턴트를 만듭니까?** → 출력은 Piper. [로컬 음성 어시스턴트 만들기](/ko/power-local-llm/build-local-voice-assistant-2026) 참고.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'XTTS v2로 음성을 복제하려면 얼마나 많은 참조 오디오가 필요합니까?',
            a: 'XTTS v2 모델 카드는 6초 클립을 제시하고, Coqui TTS 문서는 3초부터의 복제를 언급합니다. 음악과 잡음 없이 한 사람만 녹음한 깨끗한 음성을 쓰고, 결과가 약하면 더 긴 클립을 시험하십시오.',
          },
          {
            q: 'Piper TTS를 상업용 제품에 사용할 수 있습니까?',
            a: '조건부로 가능합니다. 엔진은 GPL-3.0-or-later라서 배포 시 GPL 의무가 생깁니다. 음성은 별도 라이선스이므로 기반 음성까지 MODEL_CARD를 확인하십시오. 프로젝트는 음성 모델에 라이선스를 부여하지 않습니다.',
          },
          {
            q: '회사 폐업 후에도 Coqui TTS가 유지 관리됩니까?',
            a: '예, Idiap 포크 [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS)가 `coqui-tts`로 배포합니다. 원본 저장소는 비활성입니다.',
          },
          {
            q: '어떤 로컬 TTS가 가장 많은 언어를 지원합니까?',
            a: '범위로는 Piper가 50개가 넘는 언어의 음성을 제공합니다. 한 목소리의 언어 간 복제는 XTTS v2가 17개 언어를 지원합니다. Coqui는 약 1,100개 언어의 Fairseq 모델도 실행합니다.',
          },
          {
            q: 'Bark로 음악을 만들 수 있습니까?',
            a: '`[music]` 같은 태그로 짧은 음악이나 노래 조각을 만들 수 있습니다. 전용 음악 생성기는 아니며 결과가 고르지 않습니다.',
          },
          {
            q: '음성 복제에 좋은 무료 로컬 TTS는 무엇입니까?',
            a: '비상업 프로젝트라면 XTTS v2와 F5-TTS를 시험하십시오. 상업용은 Tortoise(Apache 2.0)가 복제를 지원하며, StyleTTS 2도 고지·동의 조건 아래 가능합니다.',
          },
          {
            q: 'Apple Silicon Mac에서 XTTS v2를 실행할 수 있습니까?',
            a: '가능합니다. 보통 CPU로 실행하며 NVIDIA GPU보다 느립니다. 실시간 용도를 계획하기 전에 직접 시험하십시오.',
          },
          {
            q: '가장 사람처럼 들리는 로컬 TTS는 무엇입니까?',
            a: '중립적인 순위는 없습니다. StyleTTS 2 저자들은 영어에서 사람 수준의 결과를 보고했고, 복제 음성은 XTTS v2와 F5-TTS를 직접 문장으로 들어 보십시오.',
          },
          {
            q: 'XTTS v2를 상업적으로 사용할 수 있습니까?',
            a: '불가능합니다. CPML은 모델과 출력물의 비상업적 사용만 허용합니다. Coqui Inc는 2024년 1월에 문을 닫았고 상업용 라이선스 판매처는 찾지 못했습니다. 법률 자문이 아닙니다. XTTS v2는 Coqui Public Model License(CPML)로 배포되며, 이는 모델과 그 오디오 출력의 개인, 연구, 취미 용도는 허용하지만 상업적 사용 — 유료 제품, SaaS, 광고 지원 콘텐츠 또는 클라이언트 작업 — 은 금지합니다.',
          },
          {
            q: 'Docker / CI에서 Coqui CPML 라이선스를 비대화형으로 수락하는 방법은?',
            a: '환경 변수 COQUI_TOS_AGREED를 1로 설정하십시오. Coqui/XTTS 라이브러리는 일반적으로 CPML을 출력하고 "y" 입력을 기다리는데, 이는 Docker 빌드, CI, 헤드리스 서버에서 멈춥니다. COQUI_TOS_AGREED=1을 설정하면 수락이 기록되어 모델이 프롬프트 없이 로드됩니다. 셸이나 CI 단계에서는 `export COQUI_TOS_AGREED=1`, Dockerfile에서는 `ENV COQUI_TOS_AGREED=1`, Python에서는 TTS() 호출 전에 `os.environ["COQUI_TOS_AGREED"] = "1"`을 사용하십시오. 이는 프롬프트만 억제할 뿐입니다 — CPML에 대한 동의이며 상업적 권리를 부여하지 않습니다.',
          },
          {
            q: 'XTTS v2는 몇 개의 음성과 언어를 지원합니까?',
            a: 'XTTS v2에는 이름이 지정된 고정 음성 카탈로그가 없습니다 — 복제 모델이므로 6초의 참조 클립을 제공하면 해당 화자를 재현합니다(저장소에는 빠른 테스트를 위한 몇 가지 내장 화자 프리셋도 제공됩니다). 17개 언어로 음성을 생성합니다: 영어, 스페인어, 프랑스어, 독일어, 이탈리아어, 포르투갈어, 폴란드어, 터키어, 러시아어, 네덜란드어, 체코어, 아랍어, 중국어(zh-cn), 일본어, 헝가리어, 한국어, 힌디어. 복제는 다국어로 가능합니다: 음성을 한 번 복제하면 17개 언어 중 어느 것으로든 생성할 수 있습니다.',
          },
          {
            q: 'Kokoro와 Piper 중 가벼운 CPU TTS는 무엇이 좋습니까?',
            a: 'Kokoro는 Apache 2.0 가중치의 82M 소형 모델입니다. Piper는 50개가 넘는 언어 음성이 있지만 GPL-3.0 엔진과 음성별 라이선스를 가집니다. 사용할 언어의 음성을 비교하십시오. Raspberry Pi 또는 항상 켜진 어시스턴트에는 Piper, 밀리초보다 품질이 더 중요한 데스크톱/서버 낭독에는 Kokoro를 사용하십시오.',
          },
          {
            q: 'XTTS v2는 리투아니아어를 지원합니까?',
            a: '아니요. XTTS v2는 정확히 17개 언어를 지원합니다: 영어, 스페인어, 프랑스어, 독일어, 이탈리아어, 포르투갈어, 폴란드어, 터키어, 러시아어, 네덜란드어, 체코어, 아랍어, 중국어(zh-cn), 일본어, 헝가리어, 한국어, 힌디어. 리투아니아어는 이 목록에 없으며 추가에 대한 공식 로드맵도 없습니다. 리투아니아어 음성 합성이 필요하다면 Piper(GPL-3.0-or-later)의 음성 저장소에 리투아니아어 음성 팩이 있습니다 — 해당 저장소는 커뮤니티 기여로 운영되어 상황이 바뀌므로 Hugging Face의 Piper 음성 목록에서 현재 가용성을 확인하십시오.',
          },
          {
            q: 'XTTS v2는 카자흐어를 지원합니까?',
            a: '아니요. XTTS v2는 정확히 17개 언어를 지원합니다: 영어, 스페인어, 프랑스어, 독일어, 이탈리아어, 포르투갈어, 폴란드어, 터키어, 러시아어, 네덜란드어, 체코어, 아랍어, 중국어(zh-cn), 일본어, 헝가리어, 한국어, 힌디어. 카자흐어는 이 목록에 없으며 추가에 대한 공식 로드맵도 없습니다. 카자흐어 음성 합성이 필요하다면 Hugging Face의 Piper(GPL-3.0-or-later) 음성 저장소에서 커뮤니티 기여 기반의 현재 지원 현황을 확인하십시오 — 가용성은 시간에 따라 변합니다.',
          },
          {
            q: 'XTTS v2는 우크라이나어를 지원합니까?',
            a: '아니요. XTTS v2는 정확히 17개 언어를 지원합니다: 영어, 스페인어, 프랑스어, 독일어, 이탈리아어, 포르투갈어, 폴란드어, 터키어, 러시아어, 네덜란드어, 체코어, 아랍어, 중국어(zh-cn), 일본어, 헝가리어, 한국어, 힌디어. 우크라이나어는 이 목록에 없으며 추가에 대한 공식 로드맵도 없습니다. 우크라이나어 음성 합성이 필요하다면 Hugging Face의 Piper(GPL-3.0-or-later) 음성 저장소에서 커뮤니티 기여 기반의 현재 지원 현황을 확인하십시오 — 가용성은 시간에 따라 변합니다.',
          },
          {
            q: 'Coqui STT는 Coqui TTS 또는 XTTS v2와 같은 것입니까?',
            a: '아니요, 별개의 프로젝트입니다. Coqui STT는 Mozilla DeepSpeech에서 나온 음성 인식 엔진이며 README에 더 이상 활발히 유지 관리하지 않는다고 되어 있습니다. Coqui TTS(툴킷, MPL 2.0)와 XTTS v2(모델, CPML)는 다른 것입니다. 로컬 음성 인식에는 Whisper.cpp나 faster-whisper를 검토하십시오([로컬 음성 인식 비교](/ko/power-local-llm/local-whisper-stt-comparison)).',
          },
          {
            q: 'Coqui Public Model License(CPML)는 무엇을 허용합니까?',
            a: 'CPML은 XTTS v2 가중치의 라이선스로 모델과 출력물의 비상업적 사용만 허용합니다. 개인 프로젝트, 연구, 기업의 시험·평가가 해당하며 수익이 발생하는 사용은 제외됩니다. 법률 자문이 아닙니다.',
          },
          {
            q: 'F5-TTS를 상업적으로 사용할 수 있습니까?',
            a: '코드는 MIT이지만 공개 가중치는 Emilia 학습 데이터 때문에 CC-BY-NC로 비상업용입니다. 적법한 데이터로 직접 학습한 모델은 다른 경우이니 자문을 받으십시오.',
          },
          {
            q: 'XTTS v2는 어디서 내려받고 데모는 어디에 있습니까?',
            a: '모델 파일은 [huggingface.co/coqui/XTTS-v2](https://huggingface.co/coqui/XTTS-v2)에 있고 `coqui-tts`가 처음 사용할 때 내려받습니다. 브라우저 [데모](https://huggingface.co/spaces/coqui/xtts)도 있으며, 업로드한 오디오는 기기 밖으로 나갑니다.',
          },
          {
            q: 'XTTS v2는 독일어를 지원합니까?',
            a: '예. 독일어(`de`)는 17개 언어 중 하나이며 다른 언어의 참조 녹음으로도 복제할 수 있습니다. 출력물에도 비상업 CPML이 적용됩니다.',
          },
          {
            q: '소비자 기기에 TTS를 내장할 때 라이선스 선택지는 무엇입니까?',
            a: 'Kokoro(Apache 2.0) 같은 허용적 가중치나, GPL 의무를 지킨 Piper와 라이선스 계보가 상업적 사용을 허용하는 음성을 검토하십시오. XTTS v2와 F5-TTS 가중치는 비상업용입니다. 음소 변환기(espeak-ng는 GPL)도 확인하고 법률 자문을 받으십시오.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '참고 자료',
        items: [
          '[Piper (piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — Piper 엔진, 설치와 문서',
          '[Piper LICENSING.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) — Piper 음성별 라이선스',
          '[Piper COMMERCIAL_USE.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — 상업적 사용이 가능한 Piper 음성',
          '[piper-voices (Hugging Face)](https://huggingface.co/rhasspy/piper-voices) — Piper 음성 파일',
          '[Piper samples](https://rhasspy.github.io/piper-samples/) — Piper 오디오 샘플',
          '[coqui-ai-TTS (Idiap)](https://github.com/idiap/coqui-ai-TTS) — 유지 관리되는 Coqui TTS 포크',
          '[XTTS docs](https://coqui-tts.readthedocs.io/en/latest/models/xtts.html) — XTTS 문서',
          '[XTTS-v2 (Hugging Face)](https://huggingface.co/coqui/XTTS-v2) — XTTS v2 모델 파일',
          '[XTTS-v2 LICENSE.txt (CPML)](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — CPML 전문',
          '[F5-TTS](https://github.com/SWivid/F5-TTS) — F5-TTS 코드와 라이선스 안내',
          '[Bark](https://github.com/suno-ai/bark) — Bark 코드와 안내',
          '[StyleTTS 2](https://github.com/yl4579/StyleTTS2) — StyleTTS 2 코드와 모델 조건',
          '[Kokoro](https://github.com/hexgrad/kokoro) — Kokoro 코드와 가중치',
          '[Tortoise TTS](https://github.com/neonbjb/tortoise-tts) — Tortoise TTS 코드(Apache 2.0)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Coqui TTS 리뷰](/ko/power-local-llm/coqui-tts-review) — 이 가이드에서 다룬 Coqui TTS 툴킷에 대한 전용 리뷰로, Coqui AI 폐쇄 이후의 관리 상태도 포함합니다.',
          '[XTTS v2 리뷰](/ko/power-local-llm/xtts-v2-review) — XTTS v2 모델 자체에 대한 전용 리뷰로, 실제 사용 명령어와 비상업용 CPML 라이선스를 다룹니다.',
          '[Bark 리뷰](/ko/power-local-llm/bark-tts-review) — 웃음 등 비언어적 소리를 추가할 수 있지만 음성 클로닝은 지원하지 않는, Suno의 MIT 라이선스 생성형 오디오 모델에 대한 전용 리뷰입니다.',
          '[StyleTTS 2 리뷰](/ko/power-local-llm/styletts-2-review) — 컬럼비아 대학교의 MIT 라이선스 스타일 확산 음성 모델에 대한 전용 리뷰로, README 수준의 공개 조건과 유지보수 상태를 다룹니다.',
          '[2026년 완전 오프라인 음성 어시스턴트 구축](/ko/power-local-llm/build-local-voice-assistant-2026) — 완전한 Whisper + LLM + TTS 파이프라인의 출력 레이어로 Piper 또는 Coqui TTS를 사용합니다.',
          '[로컬 음성 인식 2026: Whisper.cpp vs faster-whisper](/ko/power-local-llm/local-whisper-stt-comparison) — 음성 파이프라인의 입력 측면: TTS를 보완하는 STT.',
          '[로컬 멀티모달 AI 파이프라인 2026](/ko/power-local-llm/local-multimodal-pipeline-voice-vision-text) — 완전한 멀티모달 스택의 음성 출력 레이어로 TTS를 통합합니다.',
          '[스마트폰에서 로컬 음성 어시스턴트 구축](/ko/power-local-llm/voice-assistant-local-mobile-offline) — iOS 시스템 TTS 또는 Piper를 사용한 모바일 음성 어시스턴트.',
          '[로컬 LLM용 최고의 예산 GPU](/ko/local-llms/best-budget-gpus-local-llm) — XTTS v2, F5-TTS, Bark 또는 StyleTTS 2 추론 실행을 위한 GPU 선택.',
          '[콘텐츠 크리에이터를 위한 최고의 AI 텍스트 음성 변환](/ko/prompt-bites/best-ai-text-to-speech-for-content-creators) — Piper vs Coqui XTTS vs ElevenLabs Local: 음성 품질 및 지연 시간 비교.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '로컬 TTS 및 음성 복제 라이선스 2026: 상업적 사용이 가능한 엔진 (Piper, XTTS v2, F5-TTS, Coqui)',
      description: '상업적 사용이 가능한 로컬 TTS 엔진은? Piper(GPL-3.0-or-later), XTTS v2(CPML), F5-TTS(CC-BY-NC), Coqui(MPL 2.0)의 정확한 라이선스와 COQUI_TOS_AGREED 환경 변수, 음성 복제 비교. 2026 가이드.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts',
      inLanguage: 'ko',
      datePublished: '2026-05-14',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: 'https://www.promptquorum.com/ko' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ko/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: '로컬 TTS 및 음성 복제 2026', item: 'https://www.promptquorum.com/ko/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts' },
      ],
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-12',
    lastFactChecked: '2026-12-12',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: 'Licenças de TTS local e clonagem de voz 2026: quais motores permitem uso comercial (Piper, XTTS v2, F5-TTS, Coqui)',
    seoTitle: 'Licença oficial Coqui XTTS v2 (CPML): uso comercial 2026',
    intro:
      'Você pode usar um motor de voz local em um produto comercial? Depende da licença do código e, separadamente, da licença dos pesos e das vozes. O Piper é GPL-3.0-or-later (não MIT) e cada voz do Piper tem sua própria licença. O Bark é MIT, Kokoro e Tortoise são Apache 2.0 e o kit Coqui TTS é MPL 2.0. O código do StyleTTS 2 é MIT, mas os modelos pré-treinados exigem avisar que a voz é sintética. O XTTS v2 (Coqui Public Model License, CPML) e os pesos publicados do F5-TTS (CC-BY-NC) não são comerciais. Este guia mostra a licença de cada motor, explica a variável COQUI_TOS_AGREED para Docker e CI e compara hardware e clonagem de voz. É referência factual, não aconselhamento jurídico; leia cada licença antes do uso comercial.',
    metaDescription:
      'Texto oficial da licença CPML do XTTS v2 (não comercial), vinculado do Hugging Face. Piper=GPL-3.0-or-later, F5-TTS=CC-BY-NC. Tabela de licenças, comparação VRAM.',
    heroImage: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-pt.webp',
    twitterDescription:
      'Licenças de TTS local: XTTS v2 (CPML) e os pesos do F5-TTS (CC-BY-NC) não são comerciais. Motor Piper GPL-3.0-or-later, cada voz com sua licença. Bark MIT, Kokoro e Tortoise Apache 2.0.',
    audience:
      'Desenvolvedores, criadores, produtores de conteúdo e usuários focados em privacidade que desejam síntese e clonagem de voz sem custos de API em nuvem nem exposição de dados.',
    readTime: '14 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'síntese de voz local',
    targetKeywords: [
      'TTS local 2026',
      'melhor TTS local',
      'clonagem de voz local',
      'piper vs coqui',
      'XTTS v2 clonagem de voz',
      'F5-TTS clonagem de voz',
      'F5-TTS local',
      'clonagem de voz offline',
      'bark TTS',
      'StyleTTS 2',
      'configurar piper TTS',
      'coqui TTS offline',
    ],
    current_models_mentioned: [
      'Piper TTS',
      'Coqui TTS',
      'XTTS v2',
      'F5-TTS',
      'Bark',
      'StyleTTS 2',
      'Kokoro TTS',
      'Tortoise TTS',
    ],
    current_hardware_mentioned: [
      'CPU (x86/ARM)',
      'Raspberry Pi',
      '2–4 GB GPU',
      '3–5 GB GPU',
      '4–6 GB GPU',
      '4–8 GB GPU',
      'RTX 4070',
    ],
    leadAnswerBlock:
      '**Para uso comercial, confira duas licenças: a do motor ou código e a do modelo ou voz que você carregar.** Bark (MIT), Kokoro e Tortoise (Apache 2.0) permitem uso comercial. O Piper é GPL-3.0-or-later (não MIT): pode ser usado comercialmente com as obrigações da GPL, e cada voz tem sua licença. O código do StyleTTS 2 é MIT, com uma condição de aviso nos modelos pré-treinados. **O XTTS v2 não é comercial sob a CPML** e **os pesos publicados do F5-TTS também não (CC-BY-NC)**, embora o código seja MIT. A Coqui Inc fechou em janeiro de 2024 e não encontramos quem venda licenças comerciais do XTTS v2. Para CPU, escolha Piper ou Kokoro; para clonar vozes, XTTS v2 ou F5-TTS (não comercial) ou Tortoise (Apache 2.0). Não é aconselhamento jurídico.',
    quickAnswerTop: {
      pt: {
        question: 'Quais motores TTS locais posso usar comercialmente?',
        answer:
          'Bark (MIT), Kokoro e Tortoise (Apache 2.0) permitem uso comercial. O Piper (GPL-3.0-or-later) também, com obrigações GPL e conferindo a licença de cada voz. O código do Coqui TTS é MPL 2.0, mas cada modelo tem sua licença. XTTS v2 (CPML) e os pesos do F5-TTS (CC-BY-NC) não são comerciais. Não é aconselhamento jurídico.',
        bullets: [
          'Uso comercial → Bark (MIT), Kokoro e Tortoise (Apache 2.0).',
          'Com condições → Piper (motor GPL-3.0-or-later, licença por voz), StyleTTS 2 (código MIT, aviso nos modelos), Coqui (código MPL 2.0).',
          'Não comercial → XTTS v2 (CPML) e os pesos publicados do F5-TTS (CC-BY-NC).',
          'Clonar com XTTS v2 → um clipe curto, 17 idiomas. Aceite a CPML no Docker/CI com COQUI_TOS_AGREED=1.',
          'Clonagem comercial → Tortoise (Apache 2.0) ou StyleTTS 2 zero-shot com sua condição de aviso ou consentimento.',
          'CPU / Raspberry Pi → Piper ou Kokoro.',
          'Risadas, suspiros e efeitos → Bark (MIT).',
          'Todos podem funcionar sem internet depois de baixar os modelos.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways' },
      { label: 'Dados rápidos', anchor: '#quick-facts' },
      { label: 'Por que o TTS local importa', anchor: '#why-local-tts' },
      { label: 'Tabela de comparação', anchor: '#comparison-table' },
      { label: 'Tempo até o primeiro áudio: o que esperar', anchor: '#latency-table' },
      { label: 'Piper TTS — Voz local leve', anchor: '#piper' },
      { label: 'Coqui TTS — Kit de código aberto', anchor: '#coqui' },
      { label: 'XTTS v2 — Clonagem de voz multilíngue', anchor: '#xtts' },
      { label: 'Bark — Áudio generativo além da fala', anchor: '#bark' },
      { label: 'StyleTTS 2 — Síntese de voz em inglês', anchor: '#styletts' },
      { label: 'F5-TTS — Clonagem de voz zero-shot', anchor: '#f5tts' },
      { label: 'Licenças e uso comercial (CPML, MIT, CC-BY-NC)', anchor: '#licenses' },
      { label: 'O que é a Coqui Public Model License (CPML)?', anchor: '#cpml-explained' },
      { label: 'Aceite a CPML de forma não interativa (COQUI_TOS_AGREED)', anchor: '#cpml-noninteractive' },
      { label: 'TTS local vs ElevenLabs', anchor: '#local-vs-cloud' },
      { label: 'Como escolher', anchor: '#how-to-choose' },
      { label: 'Perguntas frequentes', anchor: '#faq' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'Leitura relacionada', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**O Piper é a escolha para CPU e dispositivos embarcados.** Não precisa de GPU e tem vozes em mais de 50 idiomas. O motor é GPL-3.0-or-later (antes MIT) e cada voz tem sua licença.',
          '**O XTTS v2 clona uma voz com um clipe curto em 17 idiomas, mas não é comercial (CPML).** Considere cerca de 4–6 GB de memória de GPU. No Docker/CI, aceite a CPML com `COQUI_TOS_AGREED=1`.',
          '**O F5-TTS é uma alternativa com flow matching para clonagem zero-shot.** O código é MIT; os pesos publicados são CC-BY-NC, ou seja, não comerciais.',
          '**O Coqui TTS é um kit com muitos tipos de modelo (MPL 2.0).** A empresa fechou em janeiro de 2024; o fork da Idiap dá continuidade. Cada modelo mantém sua licença. Suporta múltiplos backends (Tacotron2, VITS, XTTS), clonagem de voz e mais de 20 idiomas sob licença MPL 2.0.',
          '**O Bark também gera sons não verbais** como risadas, suspiros e efeitos simples. O resultado varia a cada execução. Licença: MIT.',
          '**O StyleTTS 2 busca um inglês natural.** Os autores relatam qualidade de nível humano nos próprios testes de audição. Código MIT; os modelos pré-treinados pedem aviso de voz sintética, salvo consentimento.',
          '**Uso comercial:** Bark, Kokoro e Tortoise são permissivos. Piper, StyleTTS 2 e Coqui têm condições. XTTS v2 e os pesos do F5-TTS não são comerciais. Não é aconselhamento jurídico.',
          '**Serviços em nuvem como o ElevenLabs ainda podem soar melhor.** O TTS local compensa quando privacidade, custo recorrente ou uso offline importam mais.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Dados rápidos',
        items: [
          '**Leve e bom em CPU:** Piper; Kokoro como segunda opção.',
          '**Clonagem em muitos idiomas:** XTTS v2, 17 idiomas (não comercial).',
          '**Clonagem zero-shot:** F5-TTS (pesos publicados não comerciais).',
          '**Kit de ferramentas:** Coqui TTS, mantido como o fork `coqui-tts`.',
          '**Sons não verbais:** Bark.',
          '**Narração em inglês:** StyleTTS 2.',
          '**Comercial:** Bark (MIT), Kokoro e Tortoise (Apache 2.0); Piper (GPL) e StyleTTS 2 com condições. **Não comercial:** XTTS v2, pesos do F5-TTS.',
          '**Vozes e idiomas do XTTS v2:** você fornece um clipe de referência; há também falantes incluídos. Idiomas: en, es, fr, de, it, pt, pl, tr, ru, nl, cs, ar, zh-cn, ja, hu, ko, hi.',
          '**Hardware para XTTS v2:** cerca de 4–6 GB de memória de GPU como referência; na CPU é bem mais lento.',
          '**CPML em CI/Docker:** `export COQUI_TOS_AGREED=1`.',
          '**Memória de GPU aproximada:** Piper nenhuma; Kokoro dispensável; StyleTTS 2 2–4 GB; F5-TTS 3–5 GB; XTTS v2 4–6 GB; Tortoise cerca de 4 GB; Bark 8 GB (modelos pequenos) a 12 GB (completos).',
        ],
      },
      whyLocalTTS: {
        id: 'why-local-tts',
        title: 'Por que o TTS local importa',
        content:
          'Os serviços TTS em nuvem (ElevenLabs, Google TTS, Amazon Polly, Azure Speech) são práticos, mas costumam cobrar por caractere ou assinatura, processam seu texto nos servidores do provedor e precisam de conexão. O TTS totalmente local evita esses três pontos.',
        items: [
          '**Privacidade:** Seu conteúdo de texto nunca sai do seu equipamento. Fundamental para ditado médico, resumos jurídicos, narração de diários privados ou leitura em voz alta de documentos confidenciais.',
          '**Custo:** o TTS em nuvem costuma ser cobrado por caractere ou assinatura. No local você paga hardware e energia.',
          '**Latência:** não há ida e volta pela rede; a resposta depende do hardware e do modelo. O Piper foi feito para síntese local rápida.',
          '**Personalização:** a clonagem (XTTS v2, F5-TTS, Tortoise) cria uma voz a partir de uma gravação curta. Clone somente com permissão e confira a licença do modelo.',
          '**Operação offline:** Funciona em aviões, instalações seguras, zonas remotas sem internet. Interface de voz embarcada para quiosques e dispositivos.',
          '**Casa inteligente:** o Piper é uma escolha comum para interfaces de voz locais e não precisa de GPU. Para um assistente offline integrado ao Home Assistant, veja [assistente de voz local para casa inteligente →](/pt/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabela de comparação',
        content:
          'Todos os motores lado a lado: clonagem, idiomas, hardware e licença.',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-pt.webp',
          imageCaption: 'Memória de GPU aproximada: o Piper roda na CPU; o Bark precisa de cerca de 2–12 GB conforme a configuração e o Tortoise de cerca de 4 GB.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper e Kokoro rodam em CPU; XTTS v2 e F5-TTS clonam vozes, mas seus pesos não são comerciais; Bark acrescenta risadas e efeitos; StyleTTS 2 mira a narração em inglês.',
          },
          {
            type: 'plain-terms',
            text: 'Piper para voz offline simples, XTTS v2 ou F5-TTS para clonagem não comercial, Tortoise para clonagem comercial, Bark para efeitos.',
          },
        ],
        note: 'Velocidade e qualidade são rótulos relativos, não resultados de benchmark. A memória de GPU é aproximada.',
        columns: [
          'Ferramenta',
          'Qualidade',
          'Velocidade',
          'Clonagem de voz',
          'Multilíngue',
          'VRAM',
          'Licença',
        ],
        rows: [
          { 'Ferramenta': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', 'Qualidade': 'Boa', 'Velocidade': 'Muito rápida (CPU)', 'Clonagem de voz': 'Não', 'Multilíngue': 'Sim (50+ idiomas)', 'VRAM': 'Somente CPU', 'Licença': 'GPL-3.0' },
          { 'Ferramenta': '[Kokoro](https://github.com/hexgrad/kokoro)', 'Qualidade': 'Muito boa', 'Velocidade': 'Rápida (CPU)', 'Clonagem de voz': 'Não', 'Multilíngue': '8 idiomas', 'VRAM': 'CPU / 1–2 GB', 'Licença': 'Apache 2.0' },
          { 'Ferramenta': '[Coqui TTS](https://github.com/idiap/coqui-ai-TTS)', 'Qualidade': 'Muito boa', 'Velocidade': 'Média', 'Clonagem de voz': 'Sim (por modelo)', 'Multilíngue': 'Sim (20+ idiomas)', 'VRAM': '2–4 GB', 'Licença': 'MPL 2.0 (código)' },
          { 'Ferramenta': '[XTTS v2](https://huggingface.co/coqui/XTTS-v2)', 'Qualidade': 'Excelente', 'Velocidade': 'Lenta', 'Clonagem de voz': 'Sim', 'Multilíngue': 'Sim (17 idiomas)', 'VRAM': '4–6 GB', 'Licença': 'CPML (não comercial)' },
          { 'Ferramenta': '[F5-TTS](https://github.com/SWivid/F5-TTS)', 'Qualidade': 'Excelente', 'Velocidade': 'Média-rápida', 'Clonagem de voz': 'Sim (zero-shot)', 'Multilíngue': 'Sim (multilíngue)', 'VRAM': '3–5 GB', 'Licença': 'CC-BY-NC (pesos)' },
          { 'Ferramenta': '[Bark](https://github.com/suno-ai/bark)', 'Qualidade': 'Único / variável', 'Velocidade': 'Lenta', 'Clonagem de voz': 'Limitada', 'Multilíngue': 'Sim (multilíngue)', 'VRAM': '2–12 GB', 'Licença': 'MIT' },
          { 'Ferramenta': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', 'Qualidade': 'Excelente (inglês)', 'Velocidade': 'Média', 'Clonagem de voz': 'Sim (zero-shot)', 'Multilíngue': 'Principalmente inglês', 'VRAM': '2–4 GB', 'Licença': 'MIT (código)' },
          { 'Ferramenta': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', 'Qualidade': 'Excelente', 'Velocidade': 'Lenta', 'Clonagem de voz': 'Sim', 'Multilíngue': 'Principalmente inglês', 'VRAM': 'cerca de 4 GB', 'Licença': 'Apache 2.0' },
        ],
      },
      latencyTable: {
        id: 'latency-table',
        title: 'Tempo até o primeiro áudio: o que esperar',
        content:
          'Não há um benchmark de latência comum para esses motores, por isso a tabela não traz milissegundos. Meça no seu hardware com o modelo carregado.',
        columns: [
          'Motor',
          'Sem GPU',
          'O que esperar',
        ],
        rows: [
          { 'Motor': 'Piper', 'Sem GPU': 'Sim', 'O que esperar': 'Feito para síntese local rápida; mantenha o modelo carregado' },
          { 'Motor': 'Kokoro', 'Sem GPU': 'Sim', 'O que esperar': 'Modelo pequeno de 82M, leve' },
          { 'Motor': 'F5-TTS', 'Sem GPU': 'Possível, lento', 'O que esperar': 'GPU recomendada' },
          { 'Motor': 'XTTS v2', 'Sem GPU': 'Possível, lento', 'O que esperar': 'O streaming reduz a espera' },
          { 'Motor': 'Bark', 'Sem GPU': 'Possível, muito lento', 'O que esperar': 'Gera clipes inteiros' },
          { 'Motor': 'StyleTTS 2', 'Sem GPU': 'Possível, mais lento', 'O que esperar': 'Uma GPU ajuda' },
        ],
      },
      piperDeep: {
        id: 'piper',
        title: 'Piper TTS — Voz local leve',
        content:
          '**O Piper é um motor neural de voz local e rápido, hoje sob a Open Home Foundation.** Ele executa vozes ONNX com fonemização do espeak-ng e roda sem GPU em um Raspberry Pi. A linha atual é a 1.9 (1.9.1 no momento da redação) e a fundação procura mantenedores.',
        items: [
          '**Arquitetura:** vozes baseadas em VITS com ONNX Runtime; aceleração opcional por GPU com `--cuda`.',
          '**Instalação:** `pip install piper-tts` (Python 3.9 ou mais recente). Desde a 1.9.0 o pacote Python é `piper_tts`; o antigo `import piper` está obsoleto e sai na 2.0.',
          '**Uso:** `python3 -m piper_tts.download_voices pt_BR-faber-medium` e depois `python3 -m piper_tts -m pt_BR-faber-medium -f teste.wav -- \'Olá, mundo.\'`',
          '**Vozes:** mais de 50 idiomas na [lista de vozes](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md), muitas vezes com várias por idioma.',
          '**Licenças das vozes:** variam de voz para voz. Leia a `MODEL_CARD`, inclusive a da voz base. A [lista de uso comercial](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) indica as vozes cuja cadeia de treinamento permite; muitas baseadas na `lessac` não entram.',
          '**Hardware:** uma CPU basta, inclusive Apple Silicon e Raspberry Pi. Para muitas requisições, use o servidor web incluído.',
          '**Ouvir amostras:** [amostras do Piper](https://rhasspy.github.io/piper-samples/)',
          '**Ideal para:** assistentes residenciais, totens, voz embarcada e leitura privada.',
          '**Limitação:** não clona a partir de um clipe curto; uma voz nova exige treinamento. A qualidade é "boa" — soa natural mas claramente sintética em comparação com XTTS v2 ou StyleTTS 2.',
          '**Licença do motor:** GPL-3.0-or-later (o repositório arquivado [rhasspy/piper](https://github.com/rhasspy/piper) era MIT). Se você distribuir o Piper ou software que o inclua, valem as obrigações da GPL; verifique-as para o seu produto. Desenvolvimento: [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl).',
          '**Kokoro como alternativa:** o [Kokoro](https://github.com/hexgrad/kokoro) é um modelo aberto de 82 milhões de parâmetros sob Apache 2.0 que dispensa GPU grande. Compare os dois com seus textos.',
        ],
      },
      coquiDeep: {
        id: 'coqui',
        title: 'Coqui TTS — Kit de código aberto',
        content:
          '**O Coqui TTS é um kit Python de síntese de voz com várias arquiteturas, clonagem e conversão de voz.** A empresa Coqui fechou em janeiro de 2024. O fork do instituto Idiap, publicado como `coqui-tts`, continua o desenvolvimento.',
        items: [
          '**Instalação:** instale o PyTorch para o seu hardware e depois `pip install coqui-tts` (Python 3.10–3.14). O pacote antigo `TTS` não é mais atualizado. O pacote original `TTS` no PyPI não recebe mais atualizações; `coqui-tts` é o pacote do fork com manutenção ativa (mesma CLI `tts` e mesmo import `from TTS.api import TTS`). Os modelos são baixados automaticamente no primeiro uso.',
          '**Clonagem:** `tts --text "Olá" --model_name tts_models/multilingual/multi-dataset/xtts_v2 --speaker_wav sample.wav --language_idx pt --out_path saida.wav` (XTTS v2, não comercial).',
          '**Modelos:** XTTS v2 (CPML), YourTTS (CC BY-NC-ND 4.0), modelos VITS como VCTK (vozes fixas, sem clonar seu clipe) e conversão de voz como OpenVoice v2 (listado como MIT).',
          '**Idiomas:** veja `tts --list_models`; há ainda modelos Fairseq em cerca de 1.100 idiomas.',
          '**Hardware:** modelos VITS pequenos pedem pouca memória; o XTTS v2, cerca de 4–6 GB de memória de GPU.',
          '**Situação:** o repositório original [`coqui-ai/TTS`](https://github.com/coqui-ai/TTS) está inativo; o [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS) é mantido.',
          '**Licença:** o código do kit é MPL 2.0: uso comercial permitido, e mudanças em arquivos MPL precisam continuar disponíveis como código-fonte. Cada modelo tem sua licença.',
          '**Ideal para:** quem quer uma única API Python para muitos modelos.',
          '**Ouvir amostras:** [demo do XTTS](https://huggingface.co/spaces/coqui/xtts).',
        ],
      },
      xttsDeep: {
        id: 'xtts',
        title: 'XTTS v2 — Clonagem de voz multilíngue',
        content:
          '**O XTTS v2 é o modelo multilíngue de clonagem de voz da Coqui.** Ele clona uma voz a partir de um clipe curto e fala com ela em 17 idiomas, inclusive em um que a pessoa não gravou.',
        items: [
          '**Arquitetura:** modelo autorregressivo no estilo GPT, baseado em ideias do Tortoise e condicionado pelo áudio de referência.',
          '**Clonagem:** a ficha do modelo indica um clipe de 6 segundos; uma gravação limpa de uma só pessoa funciona melhor.',
          '**Entre idiomas:** clone em um e gere em outro.',
          '**Idiomas (17):** inglês, espanhol, francês, alemão, italiano, português, polonês, turco, russo, holandês, tcheco, árabe, chinês (zh-cn), japonês, húngaro, coreano e híndi.',
          '**Vozes:** não há catálogo fixo. Os falantes incluídos servem para testes; o usual é o seu próprio `speaker_wav`.',
          '**Hardware:** cerca de 4–6 GB de memória de GPU como referência. Na CPU é bem mais lento.',
          '**Streaming:** a documentação do Coqui TTS informa latência abaixo de 200 ms em streaming; o seu resultado depende do hardware.',
          '**Download e demo:** arquivos no [Hugging Face](https://huggingface.co/coqui/XTTS-v2) e [demo online](https://huggingface.co/spaces/coqui/xtts).',
          '**Licença:** CPML, não comercial para o modelo e suas saídas. Veja [aceitar a CPML sem interação](#cpml-noninteractive). A CPML permite uso pessoal, de pesquisa e de hobby do modelo **e de suas saídas de áudio**, mas proíbe uso comercial (qualquer produto pago, SaaS, conteúdo monetizado por anúncios ou trabalho para clientes) sem um acordo comercial separado.',
        ],
        codeBlock: `from TTS.api import TTS

# Load XTTS v2 model
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")

# Clone voice from 6-second reference audio and synthesize in any of 17 languages
tts.tts_to_file(
    text="Bonjour, je suis votre assistant vocal.",
    speaker_wav="reference_voice.wav",   # 6+ seconds of the target speaker
    language="fr",                        # Output in French using the cloned voice
    file_path="output.wav"
)`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'warning',
            text: 'O XTTS v2 e o áudio gerado estão sob a CPML não comercial. A Coqui Inc fechou em janeiro de 2024 e não encontramos quem venda licenças comerciais. Para clonagem comercial, veja o Tortoise (Apache 2.0). Não é aconselhamento jurídico; leia a CPML antes de implantar.',
          },
        ],
      },
      barkDeep: {
        id: 'bark',
        title: 'Bark — Áudio generativo além da fala',
        content:
          '**Bark (da Suno AI) é um modelo generativo de texto para áudio que produz fala, música, risadas, tosse, suspiros e sons ambientes a partir de prompts de texto.** Não é um motor TTS tradicional — é um modelo generativo que interpreta os prompts de texto como instruções de geração de áudio.',
        items: [
          '**Sons não verbais:** marcações como `[laughs]`, `[sighs]`, `[clears throat]` ou `[music]` direcionam o Bark para esses sons.',
          '**Menos controlável que um TTS clássico:** o resultado varia e pode se afastar do texto. A qualidade é inconsistente.',
          '**Velocidade:** segundo o projeto, perto do tempo real em GPUs corporativas; GPUs antigas e CPUs são bem mais lentas.',
          '**Apple Silicon:** não espere tempo real; teste no seu Mac.',
          '**Ideal para:** áudio criativo, efeitos em podcast, ficção interativa.',
          '**Memória de GPU:** cerca de 12 GB para os modelos completos, cerca de 8 GB com `SUNO_USE_SMALL_MODELS=True`, menos com descarregamento.',
          '**Instalação:** `pip install git+https://github.com/suno-ai/bark.git` (o projeto avisa que `pip install bark` é outro pacote).',
          '**Licença:** MIT, uso comercial permitido.',
          '**Limitação:** apenas vozes predefinidas; não há clonagem própria.',
        ],
      },
      styleTtsDeep: {
        id: 'styletts',
        title: 'StyleTTS 2 — Síntese de voz em inglês',
        content:
          '**O StyleTTS 2 é um modelo de voz com difusão de estilo.** Os autores relatam que ele iguala ou supera gravações humanas nos próprios testes de audição com o conjunto LJSpeech.',
        items: [
          '**Arquitetura:** difusão de estilo e treinamento adversarial com grandes modelos de fala.',
          '**Qualidade:** o resultado vem do estudo dos autores; teste com seus textos.',
          '**Ideal para:** narração e locução em inglês.',
          '**Instalação:** clone o repositório do GitHub, instale os requisitos e baixe os checkpoints. A inferência usa um fonemizador sob GPL; veja o README.',
          '**Idiomas:** principalmente inglês; outros exigem treinamento próprio. Não recomendado para uso em outros idiomas.',
          '**Clonagem:** o modelo LibriTTS permite adaptação zero-shot com um clipe de referência.',
          '**Memória de GPU:** cerca de 2–4 GB como estimativa.',
          '**Ouvir amostras:** [StyleTTS 2 no GitHub](https://github.com/yl4579/StyleTTS2)',
          '**Licença:** código MIT. Modelos pré-treinados: avise que a voz é sintética, a menos que tenha permissão da pessoa.',
        ],
      },
      f5TtsDeep: {
        id: 'f5tts',
        title: 'F5-TTS — Clonagem de voz zero-shot',
        content:
          '**O F5-TTS é um modelo de flow matching com clonagem zero-shot a partir de um clipe curto.** O projeto é mantido ativamente (versão 1.2.0 em novembro de 2026).',
        items: [
          '**Arquitetura:** flow matching com um transformer de difusão.',
          '**Clonagem:** alguns segundos de áudio de referência, sem ajuste fino.',
          '**Qualidade:** compare com o XTTS v2 usando sua voz e seus textos; não citamos notas.',
          '**Velocidade:** depende muito da GPU e das configurações.',
          '**Idiomas:** o modelo base foca em inglês e chinês; modelos da comunidade adicionam outros, com licenças próprias.',
          '**Apple Silicon:** existe um port MLX da comunidade, [f5-tts-mlx](https://github.com/lucasnewman/f5-tts-mlx).',
          '**Memória de GPU:** cerca de 3–5 GB como estimativa.',
          '**Instalação:** `pip install f5-tts` ou clone do [GitHub](https://github.com/SWivid/F5-TTS).',
          '**Licença:** código MIT; os pesos publicados são CC-BY-NC por causa dos dados Emilia, portanto não comerciais.',
        ],
      },
      licenseBreakdown: {
        id: 'licenses',
        title: 'Licenças e uso comercial — Posso usar este motor TTS comercialmente?',
        content:
          'A licença define o que você pode distribuir. Licenças permissivas (MIT, Apache 2.0) permitem uso comercial. GPL, MPL e modelos com obrigação de aviso permitem com condições. Pesos CPML e CC-BY-NC não são comerciais. A tabela traz licença e resposta por motor. Motores restritos (CPML, CC-BY-NC-4.0) são não comerciais — usá-los em um produto pago, SaaS, conteúdo monetizado por anúncios ou trabalho para clientes requer um acordo separado.',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-license-matrix-hero-pt.webp',
          imageCaption: 'Licenças: Bark, Kokoro e Tortoise permissivos; Piper GPL; XTTS v2 e pesos do F5-TTS não comerciais.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Para um produto comercial, Bark (MIT), Kokoro e Tortoise (Apache 2.0) são permissivos; Piper (GPL), StyleTTS 2 e Coqui têm condições; XTTS v2 e pesos do F5-TTS não são comerciais.',
          },
          {
            type: 'plain-terms',
            text: 'Confira separadamente a licença do código e a do modelo ou voz. XTTS v2 e pesos do F5-TTS não servem para uso comercial.',
          },
        ],
        columns: ['Ferramenta', 'Licença', 'Comercial?', 'Condição principal'],
        rows: [
          { 'Ferramenta': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', 'Licença': 'GPL-3.0-or-later', 'Comercial?': 'Sim, com condições', 'Condição principal': 'Obrigações GPL ao distribuir; confira cada voz' },
          { 'Ferramenta': '[Kokoro](https://github.com/hexgrad/kokoro)', 'Licença': 'Apache 2.0', 'Comercial?': 'Sim', 'Condição principal': 'Inclua o aviso Apache 2.0' },
          { 'Ferramenta': '[Coqui TTS (kit)](https://github.com/idiap/coqui-ai-TTS)', 'Licença': 'MPL 2.0 (código)', 'Comercial?': 'Sim, com condições', 'Condição principal': 'Licenças de modelo variam (XTTS v2: CPML)' },
          { 'Ferramenta': '[XTTS v2 (modelo)](https://huggingface.co/coqui/XTTS-v2)', 'Licença': 'CPML', 'Comercial?': 'Não, não comercial', 'Condição principal': 'Não achamos licença à venda desde o fechamento' },
          { 'Ferramenta': '[F5-TTS](https://github.com/SWivid/F5-TTS)', 'Licença': 'CC-BY-NC (pesos)', 'Comercial?': 'Não, não comercial', 'Condição principal': 'Código MIT; pesos publicados não comerciais' },
          { 'Ferramenta': '[Bark](https://github.com/suno-ai/bark)', 'Licença': 'MIT', 'Comercial?': 'Sim', 'Condição principal': 'Inclua o aviso MIT' },
          { 'Ferramenta': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', 'Licença': 'MIT (código)', 'Comercial?': 'Sim, com condições', 'Condição principal': 'Avise que a voz é sintética, salvo consentimento' },
          { 'Ferramenta': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', 'Licença': 'Apache 2.0', 'Comercial?': 'Sim', 'Condição principal': 'Inclua o aviso; consentimento para clonar' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'O código do kit Coqui TTS (MPL 2.0) e os pesos do XTTS v2 (CPML) têm licenças diferentes. O kit pode ser usado comercialmente sob a MPL 2.0, mas cada modelo carregado tem sua própria licença, que você deve conferir. O limite da CPML vale para os pesos do XTTS v2 e suas saídas.',
          },
          {
            type: 'warning',
            text: 'Isto é referência factual, não aconselhamento jurídico. Licenças mudam e casos extremos (consentimento de voz, termos de conjuntos de dados, licenças de modelo por voz) importam. Leia o arquivo de licença de cada motor você mesmo, e consulte um advogado, antes de se basear em qualquer um destes termos para implantação comercial.',
          },
        ],
      },
      cpmlExplained: {
        id: 'cpml-explained',
        title: 'O que é a Coqui Public Model License (CPML)?',
        content:
          'A Coqui Public Model License (CPML) rege os pesos do modelo XTTS v2. Não é a licença do código do Coqui TTS (MPL 2.0) nem uma licença de código aberto. Os pesos podem ser baixados publicamente, mas a licença não concede uso comercial. A Coqui Inc fechou em janeiro de 2024 e não encontramos quem venda licenças comerciais; planeje apenas uso não comercial.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'A Coqui Public Model License (CPML) é a licença não comercial personalizada da Coqui AI para os pesos do modelo XTTS v2 — permite uso pessoal, de pesquisa e acadêmico, mas proíbe o uso comercial, e atualmente não há nenhuma licença comercial oficial à venda.',
          },
          {
            type: 'plain-terms',
            text: 'A CPML é uma licença separada da licença de código MPL 2.0 do kit Coqui TTS — aplica-se especificamente aos pesos do modelo XTTS v2 e às suas saídas de áudio. Leia o texto da CPML você mesmo antes de usar o XTTS v2 em qualquer coisa que gere receita.',
          },
        ],
        items: [
          '**Nome completo:** Coqui Public Model License (CPML) — uma licença "source-available", não comercial, redigida pela Coqui AI especificamente para os pesos do modelo XTTS v2.',
          '**Uso comercial, status oficial:** Não permitido. O texto da CPML restringe explicitamente o uso comercial, e atualmente não há nenhuma licença comercial oficial à venda — a Coqui Inc fechou em janeiro de 2024.',
          '**Escopo não comercial da CPML:** Uso pessoal, pesquisa e trabalho acadêmico são permitidos, incluindo o uso das saídas de áudio geradas — desde que a implantação não gere receita.',
          '**Não é código aberto:** A Open Source Initiative (OSI) não aprovou a CPML. É "source-available", não código aberto, mesmo que os pesos do modelo estejam disponíveis publicamente para download.',
          '**Aplica-se aos pesos, não ao kit de ferramentas:** A CPML rege o próprio arquivo de modelo XTTS v2. O código do kit Coqui TTS ao redor é licenciado separadamente sob MPL 2.0, que permite uso comercial mediante condições de divulgação de alterações.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Isto é referência factual, não aconselhamento jurídico. Leia o texto oficial da CPML você mesmo, e consulte um advogado, antes de se basear neste resumo para uma decisão comercial.',
          },
        ],
      },
      cpmlNonInteractive: {
        id: 'cpml-noninteractive',
        title: 'Aceite a CPML de forma não interativa (COQUI_TOS_AGREED)',
        content:
          'Na primeira vez que você carrega um modelo XTTS / Coqui coberto pela CPML, a biblioteca imprime os termos da licença e espera você digitar "y" para aceitar. Esse prompt interativo trava em builds Docker, pipelines de CI e servidores headless. Para aceitar a CPML de forma não interativa, defina a variável de ambiente `COQUI_TOS_AGREED` como `1` — isso registra que você leu e concordou com a Coqui Public Model License antes de o modelo carregar. Isso não muda a licença: a CPML continua sendo não comercial, e definir a variável é a sua concordância com esses termos, não uma renúncia a eles.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Defina a variável de ambiente COQUI_TOS_AGREED=1 para aceitar a Coqui Public Model License (CPML) sem o prompt interativo em Docker, CI ou qualquer ambiente headless.',
          },
          {
            type: 'plain-terms',
            text: 'Em um shell ou Dockerfile use `export COQUI_TOS_AGREED=1`; em Python defina `os.environ["COQUI_TOS_AGREED"] = "1"` antes de importar ou carregar o modelo. De qualquer forma, o modelo carrega sem esperar por entrada de teclado.',
          },
        ],
        items: [
          '**Shell / CI:** `export COQUI_TOS_AGREED=1` antes de executar seu script.',
          '**Docker:** adicione `ENV COQUI_TOS_AGREED=1` ao seu Dockerfile, ou passe `-e COQUI_TOS_AGREED=1` ao `docker run`.',
          '**Python (defina antes de o modelo carregar):** `import os; os.environ["COQUI_TOS_AGREED"] = "1"` — deve rodar antes de `TTS(...)` instanciar o modelo XTTS.',
          '**O que faz:** registra a aceitação não interativa da CPML para que o carregamento do modelo não fique bloqueado em um prompt `y/n`. Não é uma licença comercial e não remove a restrição não comercial.',
        ],
        codeBlock: `# 1) Shell / CI — aceite a CPML uma vez para a sessão
export COQUI_TOS_AGREED=1

# 2) Dockerfile — incorpore a aceitação na imagem
# ENV COQUI_TOS_AGREED=1

# 3) Python — defina antes de o modelo ser criado
import os
os.environ["COQUI_TOS_AGREED"] = "1"   # deve ser definido ANTES da chamada TTS() abaixo

from TTS.api import TTS
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")
# O modelo agora carrega sem o prompt interativo de licença`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'warning',
            text: 'COQUI_TOS_AGREED=1 apenas suprime o prompt interativo — é a sua aceitação da CPML, que continua sendo uma licença não comercial. Não concede direitos comerciais sobre o XTTS v2.',
          },
        ],
      },
      localVsCloud: {
        id: 'local-vs-cloud',
        title: 'TTS local vs ElevenLabs e TTS em nuvem',
        content:
          'Serviços em nuvem como ElevenLabs, Google Text-to-Speech e Azure Speech ainda podem soar melhor. Esta seção mostra onde o local compete e onde a nuvem ainda ajuda.',
        items: [
          '**Qualidade:** serviços comerciais podem soar mais consistentes e expressivos. Compare com seus textos.',
          '**Latência:** a síntese local evita a ida à rede; o tempo depende do hardware.',
          '**Custo:** a nuvem cobra por assinatura ou uso; no local, hardware e energia. ElevenLabs cobra US$ 5–99/mês por nível. O TTS local custa US$ 0 após o hardware inicial.',
          '**Clonagem:** nuvem e modelos locais clonam vozes; o consentimento é necessário nos dois casos.',
          '**Privacidade:** a síntese totalmente local mantém texto e áudio no seu computador; uma API em nuvem os processa nos servidores do provedor.',
          '**Offline:** motores locais funcionam sem internet após o download; uma API em nuvem precisa de conexão.',
          '**Quando usar nuvem:** locução de alto nível ou muitas vozes sem hardware próprio.',
          '**Quando usar local:** conteúdo sensível, dispositivos embarcados, lotes, locais sem rede.',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'Como escolher',
        content:
          'Um diagrama de decisão do seu requisito ao motor TTS correto:',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Clonar vozes: XTTS v2 ou F5-TTS (não comercial) ou Tortoise (comercial). CPU: Piper. Efeitos: Bark. Narração em inglês: StyleTTS 2.',
          },
          {
            type: 'plain-terms',
            text: 'Clonagem pessoal: XTTS v2 ou F5-TTS. Para um produto: Tortoise. Raspberry Pi: Piper. Efeitos de podcast: Bark.',
          },
        ],
        items: [
          '**Precisa clonar vozes?** → Não comercial: XTTS v2 ou F5-TTS. Comercial: Tortoise (Apache 2.0).',
          '**Somente CPU ou Raspberry Pi?** → Piper; Kokoro como alternativa.',
          '**Risadas, suspiros ou efeitos?** → Bark.',
          '**Narração natural em inglês?** → StyleTTS 2.',
          '**Muitos idiomas?** → Piper (vozes em 50+ idiomas), XTTS v2 (17, clonagem entre idiomas).',
          '**Produto comercial?** → Bark, Kokoro, Tortoise; Piper após conferir a GPL e a voz.',
          '**Voz clonada em um produto?** → Tortoise, ou StyleTTS 2 com sua condição de aviso ou consentimento.',
          '**Descrever a voz em texto?** → [Parler-TTS](https://github.com/huggingface/parler-tts) (Apache 2.0).',
          '**Assistente de voz?** → Piper na saída; veja [como montar um assistente de voz local](/pt/power-local-llm/build-local-voice-assistant-2026).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quanto áudio de referência preciso para clonar uma voz com XTTS v2?',
            a: 'A ficha do modelo XTTS v2 indica um clipe de 6 segundos e a documentação do Coqui TTS menciona clonagem a partir de 3 segundos. Use uma gravação limpa de uma só pessoa, sem música nem ruído, e teste um clipe maior se o resultado for fraco.',
          },
          {
            q: 'Posso usar o Piper TTS em um produto comercial?',
            a: 'Sim, com condições. O motor é GPL-3.0-or-later, então a distribuição traz obrigações GPL. As vozes têm licenças próprias: leia cada MODEL_CARD, inclusive a da voz base. O projeto não concede licença sobre as vozes.',
          },
          {
            q: 'O Coqui TTS ainda é mantido após o fim da empresa?',
            a: 'Sim, no fork da Idiap [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS), publicado como `coqui-tts`. O repositório original está inativo. O desenvolvimento continua no fork [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS) (Idiap Research Institute), publicado no PyPI como o pacote `coqui-tts` (instale com `pip install coqui-tts`; o pacote `TTS` original já não é atualizado).',
          },
          {
            q: 'Qual motor TTS local cobre mais idiomas?',
            a: 'Em abrangência, o Piper oferece vozes em mais de 50 idiomas. Para clonar uma voz entre idiomas, o XTTS v2 cobre 17. O Coqui também roda modelos Fairseq em cerca de 1.100 idiomas.',
          },
          {
            q: 'O Bark consegue produzir música?',
            a: 'Com marcações como `[music]`, o Bark gera trechos curtos de música ou canto. Não é um gerador de música e os resultados variam.',
          },
          {
            q: 'Qual é o melhor TTS local gratuito para clonar vozes?',
            a: 'Para projetos não comerciais, teste XTTS v2 e F5-TTS. Para uso comercial, o Tortoise (Apache 2.0) clona vozes, e o StyleTTS 2 também, com sua condição de aviso ou consentimento.',
          },
          {
            q: 'Dá para rodar o XTTS v2 em um Mac com Apple Silicon?',
            a: 'Sim, geralmente na CPU, mais lento do que em uma GPU NVIDIA. Teste com seus textos antes de planejar tempo real.',
          },
          {
            q: 'Qual motor TTS local soa mais humano?',
            a: 'Não há ranking neutro. Os autores do StyleTTS 2 relatam resultados de nível humano em inglês; para vozes clonadas, teste XTTS v2 e F5-TTS. Ouça com seus textos.',
          },
          {
            q: 'Posso usar o XTTS v2 comercialmente?',
            a: 'Não. A CPML permite apenas uso não comercial do modelo e das saídas. A Coqui Inc fechou em janeiro de 2024 e não encontramos quem venda licenças comerciais. Não é aconselhamento jurídico. O XTTS v2 é lançado sob a Coqui Public Model License (CPML), que permite uso pessoal, de pesquisa e de hobby do modelo e de suas saídas de áudio, mas proíbe uso comercial — qualquer produto pago, SaaS, conteúdo monetizado por anúncios ou trabalho para clientes.',
          },
          {
            q: 'Como aceito a licença CPML da Coqui de forma não interativa (Docker / CI)?',
            a: 'Defina a variável de ambiente COQUI_TOS_AGREED como 1. A biblioteca Coqui/XTTS normalmente imprime a CPML e espera você digitar "y", o que trava em builds Docker, CI e servidores headless. Definir COQUI_TOS_AGREED=1 registra sua aceitação para que o modelo carregue sem o prompt. Use `export COQUI_TOS_AGREED=1` em um shell ou etapa de CI, `ENV COQUI_TOS_AGREED=1` em um Dockerfile, ou `os.environ["COQUI_TOS_AGREED"] = "1"` em Python antes da chamada TTS(). Isso apenas suprime o prompt — é a sua concordância com a CPML e não concede direitos comerciais.',
          },
          {
            q: 'Quantas vozes e idiomas o XTTS v2 suporta?',
            a: 'O XTTS v2 não tem catálogo fixo de vozes nomeadas — é um modelo de clonagem, então você fornece um clipe de referência de 6 segundos e ele reproduz aquele falante (o repositório também traz alguns presets de falantes embutidos para testes rápidos). Ele gera fala em 17 idiomas: inglês, espanhol, francês, alemão, italiano, português, polonês, turco, russo, holandês, tcheco, árabe, chinês (zh-cn), japonês, húngaro, coreano e hindi. A clonagem é multilíngue: clone uma voz uma vez e gere-a em qualquer um dos 17 idiomas.',
          },
          {
            q: 'Kokoro ou Piper: qual TTS leve em CPU escolher?',
            a: 'O Kokoro tem pesos Apache 2.0 e um modelo pequeno de 82M. O Piper tem vozes em mais de 50 idiomas, mas motor GPL-3.0 e licença por voz. Compare as vozes do seu idioma. Para uma Raspberry Pi ou assistente sempre ativo, Piper; para leitura em voz alta em desktop/servidor onde a qualidade importa mais que milissegundos, Kokoro.',
          },
          {
            q: 'O XTTS v2 suporta lituano?',
            a: 'Não. O XTTS v2 suporta exatamente 17 idiomas: inglês, espanhol, francês, alemão, italiano, português, polonês, turco, russo, holandês, tcheco, árabe, chinês (zh-cn), japonês, húngaro, coreano e hindi. O lituano não está nessa lista, e não há um roadmap oficial para adicioná-lo. Para texto em fala em lituano, o Piper (GPL-3.0-or-later) tem um pacote de voz em lituano em seu repositório de vozes — verifique a listagem de vozes do Piper no Hugging Face para disponibilidade atual, já que a cobertura ali é contribuída pela comunidade e muda ao longo do tempo.',
          },
          {
            q: 'O XTTS v2 suporta cazaque?',
            a: 'Não. O XTTS v2 suporta exatamente 17 idiomas: inglês, espanhol, francês, alemão, italiano, português, polonês, turco, russo, holandês, tcheco, árabe, chinês (zh-cn), japonês, húngaro, coreano e hindi. O cazaque não está nessa lista, e não há um roadmap oficial para adicioná-lo. Para texto em fala em cazaque, verifique o repositório de vozes do Piper (GPL-3.0-or-later) no Hugging Face para a cobertura atual contribuída pela comunidade — a disponibilidade muda ao longo do tempo.',
          },
          {
            q: 'O XTTS v2 suporta ucraniano?',
            a: 'Não. O XTTS v2 suporta exatamente 17 idiomas: inglês, espanhol, francês, alemão, italiano, português, polonês, turco, russo, holandês, tcheco, árabe, chinês (zh-cn), japonês, húngaro, coreano e hindi. O ucraniano não está nessa lista, e não há um roadmap oficial para adicioná-lo. Para texto em fala em ucraniano, verifique o repositório de vozes do Piper (GPL-3.0-or-later) no Hugging Face para a cobertura atual contribuída pela comunidade — a disponibilidade muda ao longo do tempo.',
          },
          {
            q: 'O Coqui STT é o mesmo que o Coqui TTS ou o XTTS v2?',
            a: 'Não, são projetos diferentes. O Coqui STT é um motor de fala para texto que surgiu do Mozilla DeepSpeech; o README informa que não é mais mantido ativamente. O Coqui TTS (kit, MPL 2.0) e o XTTS v2 (modelo, CPML) são outra coisa. Para transcrição local, veja Whisper.cpp ou faster-whisper no nosso [comparativo de fala para texto local](/pt/power-local-llm/local-whisper-stt-comparison).',
          },
          {
            q: 'O que é a Coqui Public Model License (CPML) e o que ela permite?',
            a: 'A CPML é a licença dos pesos do XTTS v2. Permite apenas uso não comercial do modelo e das saídas: projetos pessoais, pesquisa e testes ou avaliação em empresas. Usos que geram receita ficam de fora. Não é aconselhamento jurídico.',
          },
          {
            q: 'O F5-TTS pode ser usado comercialmente?',
            a: 'O código é MIT, mas os pesos publicados são CC-BY-NC por causa dos dados Emilia: uso não comercial. Um modelo treinado por você com dados adequados é outro caso; busque orientação.',
          },
          {
            q: 'Onde baixar o XTTS v2 e testar uma demo?',
            a: 'Os arquivos estão em [huggingface.co/coqui/XTTS-v2](https://huggingface.co/coqui/XTTS-v2) e o `coqui-tts` os baixa no primeiro uso. Há uma [demo](https://huggingface.co/spaces/coqui/xtts) no navegador; o áudio enviado sai do seu computador.',
          },
          {
            q: 'O XTTS v2 suporta alemão?',
            a: 'Sim. O alemão (`de`) é um dos 17 idiomas, mesmo com referência gravada em outro idioma. A CPML não comercial também vale para essas saídas.',
          },
          {
            q: 'Quais opções de licença existem para embutir TTS em um produto de consumo?',
            a: 'Avalie pesos permissivos como Kokoro (Apache 2.0), ou Piper com obrigações GPL e uma voz cuja cadeia de licenças permita comércio. Os pesos do XTTS v2 e do F5-TTS não são comerciais. Confira também o fonemizador (espeak-ng é GPL) e consulte um advogado.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Piper (piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — Motor Piper, instalação e documentação',
          '[Piper LICENSING.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) — Licenças por voz do Piper',
          '[Piper COMMERCIAL_USE.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — Vozes do Piper liberadas para uso comercial',
          '[piper-voices (Hugging Face)](https://huggingface.co/rhasspy/piper-voices) — Arquivos de voz do Piper',
          '[Piper samples](https://rhasspy.github.io/piper-samples/) — Amostras de áudio do Piper',
          '[coqui-ai-TTS (Idiap)](https://github.com/idiap/coqui-ai-TTS) — Fork mantido do Coqui TTS',
          '[XTTS docs](https://coqui-tts.readthedocs.io/en/latest/models/xtts.html) — Documentação do XTTS',
          '[XTTS-v2 (Hugging Face)](https://huggingface.co/coqui/XTTS-v2) — Arquivos do modelo XTTS v2',
          '[XTTS-v2 LICENSE.txt (CPML)](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — Texto completo da CPML',
          '[F5-TTS](https://github.com/SWivid/F5-TTS) — Código do F5-TTS e nota de licença',
          '[Bark](https://github.com/suno-ai/bark) — Código e notas do Bark',
          '[StyleTTS 2](https://github.com/yl4579/StyleTTS2) — Código e condições do StyleTTS 2',
          '[Kokoro](https://github.com/hexgrad/kokoro) — Código e pesos do Kokoro',
          '[Tortoise TTS](https://github.com/neonbjb/tortoise-tts) — Código do Tortoise TTS, Apache 2.0',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Coqui TTS](/pt/power-local-llm/coqui-tts-review) — uma análise dedicada ao kit Coqui TTS abordado neste guia, incluindo seu status de manutenção após o fechamento da Coqui AI.',
          '[Análise do XTTS v2](/pt/power-local-llm/xtts-v2-review) — uma análise dedicada ao próprio modelo XTTS v2, com comandos de uso reais e sua licença CPML não comercial.',
          '[Análise do Bark](/pt/power-local-llm/bark-tts-review) — uma análise dedicada ao modelo de áudio generativo com licença MIT da Suno, que adiciona risadas e outros sons não verbais, mas não suporta clonagem de voz.',
          '[Análise do StyleTTS 2](/pt/power-local-llm/styletts-2-review) — uma análise dedicada ao modelo de voz por difusão de estilo da Universidade Columbia, com licença MIT, incluindo sua condição de divulgação do README e status de manutenção.',
          '[Construa um assistente de voz totalmente offline em 2026](/pt/power-local-llm/build-local-voice-assistant-2026) — Use Piper ou Coqui TTS como camada de saída de um pipeline completo de Whisper + LLM + TTS.',
          '[Reconhecimento de voz local 2026: Whisper.cpp vs faster-whisper](/pt/power-local-llm/local-whisper-stt-comparison) — O lado de entrada de um pipeline de voz: STT para complementar o TTS.',
          '[Pipeline de IA multimodal local 2026](/pt/power-local-llm/local-multimodal-pipeline-voice-vision-text) — Integre o TTS como camada de saída de voz de um stack multimodal completo.',
          '[Construa um assistente de voz local no seu telefone](/pt/power-local-llm/voice-assistant-local-mobile-offline) — Assistente de voz móvel usando TTS do sistema iOS ou Piper.',
          '[Melhores GPUs econômicas para LLM local](/pt/local-llms/best-budget-gpus-local-llm) — Seleção de GPU para executar inferência de XTTS v2, F5-TTS, Bark ou StyleTTS 2.',
          '[Melhor IA de texto para voz para criadores de conteúdo](/pt/prompt-bites/best-ai-text-to-speech-for-content-creators) — Piper vs Coqui XTTS vs ElevenLabs Local: comparação de qualidade de voz e latência.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Licenças de TTS local e clonagem de voz 2026: quais motores permitem uso comercial (Piper, XTTS v2, F5-TTS, Coqui)',
      description: 'Quais motores TTS locais permitem uso comercial? Licenças de Piper (GPL-3.0-or-later), XTTS v2 (CPML), F5-TTS (CC-BY-NC) e Coqui, mais a variável COQUI_TOS_AGREED. Guia 2026.',
      url: 'https://www.promptquorum.com/pt/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts',
      inLanguage: 'pt',
      datePublished: '2026-05-14',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-12',
    lastFactChecked: '2026-12-12',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: 'تراخيص ⁨TTS⁩ المحلي واستنساخ الصوت ⁨2026⁩: أي المحركات تسمح بالاستخدام التجاري (⁨Piper⁩ و⁨XTTS v2⁩ و⁨F5-TTS⁩ و⁨Coqui⁩)',
    seoTitle: 'ترخيص ⁨XTTS v2⁩ الرسمي (⁨CPML⁩): الاستخدام التجاري ⁨2026⁩',
    intro:
      'هل يمكنك استخدام محرك تحويل نص إلى كلام محلي في منتج تجاري؟ يتوقف ذلك على ترخيص الكود، وبشكل منفصل على ترخيص أوزان النموذج والأصوات. يصدر Piper بترخيص GPL-3.0-or-later (وليس MIT)، ولكل صوت من أصوات Piper ترخيصه الخاص. أما Bark فترخيصه MIT، وKokoro وTortoise بترخيص Apache 2.0، ومجموعة أدوات Coqui TTS بترخيص MPL 2.0. كود StyleTTS 2 بترخيص MIT، لكن نماذجه المدربة مسبقًا تشترط الإفصاح عن أن الصوت اصطناعي. وXTTS v2 (Coqui Public Model License، ‏CPML) وأوزان F5-TTS المنشورة (CC-BY-NC) غير تجارية. يعرض هذا الدليل ترخيص كل محرك، ويشرح المتغير COQUI_TOS_AGREED لـ Docker وCI، ويقارن العتاد واستنساخ الصوت. هذه معلومات مرجعية وليست استشارة قانونية؛ اقرأ كل ترخيص قبل الاستخدام التجاري.',
    metaDescription:
      'نص ترخيص ⁨CPML⁩ الرسمي لـ ⁨XTTS v2⁩ (غير تجاري)، من ⁨Hugging Face⁩. ⁨Piper⁩=⁨GPL-3.0-or-later⁩، ⁨F5-TTS⁩=⁨CC-BY-NC⁩. جدول التراخيص ومقارنة ⁨VRAM⁩.',
    heroImage: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-ar.webp',
    twitterDescription:
      'تراخيص TTS المحلي: ‏XTTS v2 ‏(CPML) وأوزان F5-TTS ‏(CC-BY-NC) غير تجارية. محرك Piper بترخيص GPL-3.0-or-later ولكل صوت ترخيصه. Bark ‏MIT، وKokoro وTortoise ‏Apache 2.0.',
    audience:
      'المطورون والمبدعون ومنتجو المحتوى والمستخدمون المهتمون بالخصوصية الذين يريدون تحويل النص إلى كلام واستنساخ الصوت دون اتصال ودون تكاليف API السحابية أو تعرض البيانات.',
    readTime: '14 دقيقة للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'تحويل النص إلى كلام محليًا',
    targetKeywords: [
      'TTS محلي 2026',
      'أفضل TTS محلي',
      'استنساخ الصوت محليًا',
      'piper مقابل coqui',
      'XTTS v2 استنساخ الصوت',
      'F5-TTS استنساخ الصوت',
      'F5-TTS محلي',
      'استنساخ الصوت دون اتصال',
      'bark TTS',
      'StyleTTS 2',
      'إعداد piper TTS',
      'coqui TTS دون اتصال',
    ],
    current_models_mentioned: [
      'Piper TTS',
      'Coqui TTS',
      'XTTS v2',
      'F5-TTS',
      'Bark',
      'StyleTTS 2',
      'Kokoro TTS',
      'Tortoise TTS',
    ],
    current_hardware_mentioned: [
      'CPU (x86/ARM)',
      'Raspberry Pi',
      '2–4 GB GPU',
      '3–5 GB GPU',
      '4–6 GB GPU',
      '4–8 GB GPU',
      'RTX 4070',
    ],
    leadAnswerBlock:
      '**للاستخدام التجاري تحقق من ترخيصين: ترخيص المحرك أو الكود، وترخيص النموذج أو الصوت الذي تحمّله.** يسمح Bark ‏(MIT) وKokoro وTortoise ‏(Apache 2.0) بالاستخدام التجاري. ‏Piper بترخيص GPL-3.0-or-later (وليس MIT): يمكن استخدامه تجاريًا مع التزامات GPL، ولكل صوت ترخيصه. كود StyleTTS 2 بترخيص MIT مع شرط إفصاح في النماذج المدربة مسبقًا. **‏XTTS v2 غير تجاري بموجب CPML**، و**أوزان F5-TTS المنشورة غير تجارية أيضًا (CC-BY-NC)** رغم أن كوده MIT. أغلقت Coqui Inc في يناير 2024 ولم نجد من يبيع تراخيص تجارية لـ XTTS v2. للعمل على CPU اختر Piper أو Kokoro؛ ولاستنساخ الأصوات XTTS v2 أو F5-TTS (غير تجاري) أو Tortoise ‏(Apache 2.0). ليست استشارة قانونية.',
    quickAnswerTop: {
      ar: {
        question: 'ما محركات TTS المحلية التي يمكنني استخدامها تجاريًا؟',
        answer:
          'يسمح Bark ‏(MIT) وKokoro وTortoise ‏(Apache 2.0) بالاستخدام التجاري. ويمكن استخدام Piper ‏(GPL-3.0-or-later) مع التزامات GPL وبعد فحص ترخيص كل صوت. كود Coqui TTS بترخيص MPL 2.0 لكن لكل نموذج ترخيصه. أما XTTS v2 ‏(CPML) وأوزان F5-TTS ‏(CC-BY-NC) فغير تجارية. ليست استشارة قانونية.',
        bullets: [
          'استخدام تجاري → Bark ‏(MIT)، وKokoro وTortoise ‏(Apache 2.0).',
          'بشروط → Piper (محرك GPL-3.0-or-later وترخيص لكل صوت)، وStyleTTS 2 (كود MIT وشرط إفصاح للنماذج)، وCoqui (كود MPL 2.0).',
          'غير تجاري → XTTS v2 ‏(CPML) وأوزان F5-TTS المنشورة (CC-BY-NC).',
          'الاستنساخ بـ XTTS v2 → مقطع قصير و17 لغة. وافق على CPML في Docker/CI عبر COQUI_TOS_AGREED=1.',
          'استنساخ تجاري → Tortoise ‏(Apache 2.0)، أو StyleTTS 2 دون تدريب مع شرط الإفصاح أو الموافقة.',
          'CPU أو Raspberry Pi → Piper أو Kokoro.',
          'الضحك والتنهد والمؤثرات → Bark ‏(MIT).',
          'يمكن تشغيلها كلها دون اتصال بعد تنزيل النماذج.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'لماذا يهم TTS المحلي', anchor: '#why-local-tts' },
      { label: 'جدول المقارنة', anchor: '#comparison-table' },
      { label: 'زمن أول صوت: ماذا تتوقع', anchor: '#latency-table' },
      { label: 'Piper TTS — توليد كلام محلي خفيف', anchor: '#piper' },
      { label: 'Coqui TTS — مجموعة أدوات مفتوحة المصدر', anchor: '#coqui' },
      { label: 'XTTS v2 — استنساخ صوت متعدد اللغات', anchor: '#xtts' },
      { label: 'Bark — صوت إبداعي ما وراء الكلام', anchor: '#bark' },
      { label: 'StyleTTS 2 — توليد الكلام الإنجليزي', anchor: '#styletts' },
      { label: 'F5-TTS — استنساخ الصوت دون تدريب', anchor: '#f5tts' },
      { label: 'التراخيص والاستخدام التجاري (CPML وMIT وCC-BY-NC)', anchor: '#licenses' },
      { label: 'ما هي Coqui Public Model License (CPML)؟', anchor: '#cpml-explained' },
      { label: 'قبول CPML بشكل غير تفاعلي (COQUI_TOS_AGREED)', anchor: '#cpml-noninteractive' },
      { label: 'TTS محلي مقابل ElevenLabs', anchor: '#local-vs-cloud' },
      { label: 'كيفية الاختيار', anchor: '#how-to-choose' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'قراءة ذات صلة', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**‏Piper هو الخيار للمعالج المركزي والأجهزة المدمجة.** يعمل دون GPU ويوفر أصواتًا بأكثر من 50 لغة. المحرك بترخيص GPL-3.0-or-later (كان MIT) ولكل صوت ترخيصه.',
          '**‏XTTS v2 يستنسخ صوتًا من مقطع قصير بـ 17 لغة، لكنه غير تجاري (CPML).** خطط لنحو 4–6 GB من ذاكرة GPU. وافق على CPML في Docker/CI عبر `COQUI_TOS_AGREED=1`.',
          '**‏F5-TTS بديل يعتمد flow matching للاستنساخ دون تدريب.** الكود MIT، والأوزان المنشورة CC-BY-NC أي غير تجارية.',
          '**‏Coqui TTS مجموعة أدوات بأنواع نماذج كثيرة (MPL 2.0).** أغلقت الشركة في يناير 2024 ويواصلها تفرع Idiap. ولكل نموذج ترخيصه. يدعم backends متعددة (Tacotron2، VITS، XTTS) واستنساخ الصوت وأكثر من 20 لغة تحت ترخيص MPL 2.0.',
          '**‏Bark يولّد أيضًا أصواتًا غير لفظية** مثل الضحك والتنهد ومؤثرات بسيطة. تختلف النتيجة من تشغيل لآخر. الترخيص: MIT.',
          '**‏StyleTTS 2 يستهدف إنجليزية طبيعية.** يذكر مؤلفوه جودة بمستوى بشري في اختبارات استماعهم. الكود MIT، وتشترط النماذج المدربة مسبقًا الإفصاح عن اصطناعية الصوت ما لم يوافق المتحدث.',
          '**الاستخدام التجاري:** ‏Bark وKokoro وTortoise متساهلة. ‏Piper وStyleTTS 2 وCoqui بشروط. ‏XTTS v2 وأوزان F5-TTS غير تجارية. ليست استشارة قانونية.',
          '**قد تبقى الخدمات السحابية مثل ElevenLabs أفضل صوتًا.** يناسب TTS المحلي حين تكون الخصوصية أو التكلفة المستمرة أو العمل دون اتصال أهم.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**خفيف ومناسب لـ CPU:** ‏Piper، ثم Kokoro.',
          '**استنساخ بلغات كثيرة:** ‏XTTS v2 بـ 17 لغة (غير تجاري).',
          '**استنساخ دون تدريب:** ‏F5-TTS (الأوزان المنشورة غير تجارية).',
          '**مجموعة الأدوات:** ‏Coqui TTS، وتُصان عبر التفرع `coqui-tts`.',
          '**أصوات غير لفظية:** ‏Bark.',
          '**السرد بالإنجليزية:** ‏StyleTTS 2.',
          '**تجاري:** ‏Bark ‏(MIT)، وKokoro وTortoise ‏(Apache 2.0)؛ وPiper ‏(GPL) وStyleTTS 2 بشروط. **غير تجاري:** ‏XTTS v2 وأوزان F5-TTS.',
          '**أصوات ولغات XTTS v2:** تقدم مقطعًا مرجعيًا، وهناك متحدثون مدمجون. اللغات: en, es, fr, de, it, pt, pl, tr, ru, nl, cs, ar, zh-cn, ja, hu, ko, hi.',
          '**عتاد XTTS v2:** نحو 4–6 GB من ذاكرة GPU كمرجع؛ وعلى CPU أبطأ بكثير.',
          '**‏CPML في CI/Docker:** ‏`export COQUI_TOS_AGREED=1`',
          '**ذاكرة GPU التقريبية:** ‏Piper لا يحتاج؛ Kokoro يعمل دونها؛ StyleTTS 2 ‏2–4 GB؛ F5-TTS ‏3–5 GB؛ XTTS v2 ‏4–6 GB؛ Tortoise نحو 4 GB؛ Bark من 8 GB (نماذج صغيرة) إلى 12 GB (كاملة).',
        ],
      },
      whyLocalTTS: {
        id: 'why-local-tts',
        title: 'لماذا يهم TTS المحلي',
        content:
          'خدمات TTS السحابية (ElevenLabs وGoogle TTS وAmazon Polly وAzure Speech) مريحة، لكنها تُحاسِب غالبًا بالحرف أو بالاشتراك، وتعالج نصك على خوادم المزود، وتحتاج اتصالًا بالشبكة. يتجنب TTS المحلي بالكامل هذه النقاط الثلاث.',
        items: [
          '**الخصوصية:** محتوى نصك لا يغادر جهازك. ضروري للإملاء الطبي والملخصات القانونية وقراءة المستندات السرية بصوت عالٍ.',
          '**التكلفة:** ‏TTS السحابي يُحاسَب عادةً بالحرف أو الاشتراك. محليًا تدفع العتاد والكهرباء.',
          '**الاستجابة:** لا رحلة عبر الشبكة؛ ويتوقف الزمن على العتاد والنموذج. صُمم Piper للتوليد المحلي السريع.',
          '**التخصيص:** يصنع الاستنساخ (XTTS v2 وF5-TTS وTortoise) صوتًا من تسجيل قصير. استنسخ فقط ما أُذن لك به وتحقق من ترخيص النموذج.',
          '**التشغيل دون اتصال:** يعمل في الطائرات والمنشآت الآمنة والمناطق النائية بلا إنترنت.',
          '**المنزل الذكي:** ‏Piper خيار شائع للواجهات الصوتية المحلية ولا يحتاج GPU. لمساعد صوتي دون اتصال مدمج مع Home Assistant انظر [مساعد صوتي محلي للمنزل الذكي →](/ar/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'جدول المقارنة',
        content:
          'كل المحركات جنبًا إلى جنب: الاستنساخ واللغات والعتاد والترخيص.',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-vram-by-engine-hero-ar.webp',
          imageCaption: 'ذاكرة GPU التقريبية: يعمل Piper على CPU؛ ويحتاج Bark نحو 2–12 GB حسب الإعدادات وTortoise نحو 4 GB.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يعمل Piper وKokoro على CPU؛ ويستنسخ XTTS v2 وF5-TTS الأصوات لكن أوزانهما غير تجارية؛ ويضيف Bark الضحك والمؤثرات؛ ويستهدف StyleTTS 2 السرد الإنجليزي.',
          },
          {
            type: 'plain-terms',
            text: 'Piper للكلام البسيط دون اتصال، وXTTS v2 أو F5-TTS للاستنساخ غير التجاري، وTortoise للتجاري، وBark للمؤثرات.',
          },
        ],
        note: 'السرعة والجودة أوصاف نسبية وليست نتائج قياس. أرقام ذاكرة GPU تقريبية.',
        columns: [
          'الأداة',
          'الجودة',
          'السرعة',
          'استنساخ الصوت',
          'متعدد اللغات',
          'VRAM',
          'الترخيص',
        ],
        rows: [
          { 'الأداة': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', 'الجودة': 'جيدة', 'السرعة': 'سريع جدًا (CPU)', 'استنساخ الصوت': 'لا', 'متعدد اللغات': 'نعم (50+ لغة)', 'VRAM': 'CPU فقط', 'الترخيص': 'GPL-3.0' },
          { 'الأداة': '[Kokoro](https://github.com/hexgrad/kokoro)', 'الجودة': 'جيدة جدًا', 'السرعة': 'سريع (CPU)', 'استنساخ الصوت': 'لا', 'متعدد اللغات': '8 لغات', 'VRAM': 'CPU / 1–2 غيغابايت', 'الترخيص': 'Apache 2.0' },
          { 'الأداة': '[Coqui TTS](https://github.com/idiap/coqui-ai-TTS)', 'الجودة': 'جيدة جدًا', 'السرعة': 'متوسطة', 'استنساخ الصوت': 'نعم (حسب النموذج)', 'متعدد اللغات': 'نعم (20+ لغة)', 'VRAM': '2–4 غيغابايت', 'الترخيص': 'MPL 2.0 (كود)' },
          { 'الأداة': '[XTTS v2](https://huggingface.co/coqui/XTTS-v2)', 'الجودة': 'ممتازة', 'السرعة': 'بطيئة', 'استنساخ الصوت': 'نعم', 'متعدد اللغات': 'نعم (17 لغة)', 'VRAM': '4–6 غيغابايت', 'الترخيص': 'CPML (غير تجاري)' },
          { 'الأداة': '[F5-TTS](https://github.com/SWivid/F5-TTS)', 'الجودة': 'ممتازة', 'السرعة': 'متوسطة-سريعة', 'استنساخ الصوت': 'نعم (zero-shot)', 'متعدد اللغات': 'نعم (متعدد اللغات)', 'VRAM': '3–5 غيغابايت', 'الترخيص': 'CC-BY-NC (أوزان)' },
          { 'الأداة': '[Bark](https://github.com/suno-ai/bark)', 'الجودة': 'فريدة / متغيرة', 'السرعة': 'بطيئة', 'استنساخ الصوت': 'محدود', 'متعدد اللغات': 'نعم (متعدد اللغات)', 'VRAM': '2–12 GB', 'الترخيص': 'MIT' },
          { 'الأداة': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', 'الجودة': 'ممتازة (إنجليزي)', 'السرعة': 'متوسطة', 'استنساخ الصوت': 'نعم (دون تدريب)', 'متعدد اللغات': 'إنجليزي أساسًا', 'VRAM': '2–4 غيغابايت', 'الترخيص': 'MIT (كود)' },
          { 'الأداة': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', 'الجودة': 'ممتازة', 'السرعة': 'بطيء', 'استنساخ الصوت': 'نعم', 'متعدد اللغات': 'إنجليزي أساسًا', 'VRAM': 'نحو 4 GB', 'الترخيص': 'Apache 2.0' },
        ],
      },
      latencyTable: {
        id: 'latency-table',
        title: 'زمن أول صوت: ماذا تتوقع',
        content:
          'لا يوجد معيار موحد لزمن الاستجابة لهذه المحركات، لذا لا يورد الجدول أرقامًا بالملي ثانية. قِس على عتادك والنموذج محمّل.',
        columns: [
          'المحرك',
          'دون GPU',
          'ما تتوقعه',
        ],
        rows: [
          { 'المحرك': 'Piper', 'دون GPU': 'نعم', 'ما تتوقعه': 'مصمم للتوليد المحلي السريع؛ أبقِ النموذج محمّلًا' },
          { 'المحرك': 'Kokoro', 'دون GPU': 'نعم', 'ما تتوقعه': 'نموذج صغير 82M وخفيف' },
          { 'المحرك': 'F5-TTS', 'دون GPU': 'ممكن وبطيء', 'ما تتوقعه': 'يُنصح بـ GPU' },
          { 'المحرك': 'XTTS v2', 'دون GPU': 'ممكن وبطيء', 'ما تتوقعه': 'وضع البث يقصر الانتظار' },
          { 'المحرك': 'Bark', 'دون GPU': 'ممكن وبطيء جدًا', 'ما تتوقعه': 'يولد مقاطع كاملة' },
          { 'المحرك': 'StyleTTS 2', 'دون GPU': 'ممكن وأبطأ', 'ما تتوقعه': 'GPU يساعد' },
        ],
      },
      piperDeep: {
        id: 'piper',
        title: 'Piper TTS — توليد كلام محلي خفيف',
        content:
          '**‏Piper محرك عصبي محلي سريع لتحويل النص إلى كلام، ويُطوَّر الآن ضمن Open Home Foundation.** يشغّل أصوات ONNX مع تحويل صوتي عبر espeak-ng ويعمل على Raspberry Pi دون GPU. الإصدار الحالي 1.9 (‏1.9.1 وقت الكتابة) والمؤسسة تبحث عن مشرفين.',
        items: [
          '**البنية:** أصوات قائمة على VITS تعمل بـ ONNX Runtime مع تسريع اختياري عبر `--cuda`.',
          '**التثبيت:** ‏`pip install piper-tts` ‏(Python 3.9 أو أحدث). منذ 1.9.0 صار اسم حزمة Python ‏`piper_tts`، والاستيراد القديم `import piper` مهمل وسيُزال في 2.0.',
          '**الاستخدام:** ‏`python3 -m piper_tts.download_voices ar_JO-clartts-medium` ثم `python3 -m piper_tts -m ar_JO-clartts-medium -f test.wav -- \'مرحبا بالعالم.\'`',
          '**الأصوات:** أكثر من 50 لغة في [قائمة الأصوات](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md).',
          '**تراخيص الأصوات:** تختلف من صوت لآخر. اقرأ `MODEL_CARD` بما فيها صوت الأساس. تذكر [قائمة الاستخدام التجاري](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) الأصوات التي تسمح سلسلة تدريبها بذلك؛ وكثير من الأصوات المبنية على `lessac` ليست فيها.',
          '**العتاد:** يكفي CPU، بما في ذلك Apple Silicon وRaspberry Pi. للطلبات المتكررة استخدم خادم الويب المدمج.',
          '**استمع إلى عينات:** [عينات Piper](https://rhasspy.github.io/piper-samples/)',
          '**مناسب لـ:** المساعدات المنزلية والأكشاك والصوت المدمج والقراءة الخاصة.',
          '**القيد:** لا يستنسخ من مقطع قصير؛ الصوت الجديد يحتاج تدريبًا. الجودة "جيدة" — تبدو طبيعية لكن اصطناعية وضوحًا مقارنة بـXTTS v2 أو StyleTTS 2.',
          '**ترخيص المحرك:** ‏GPL-3.0-or-later (كان المستودع المؤرشف [rhasspy/piper](https://github.com/rhasspy/piper) بترخيص MIT). إذا وزعت Piper أو برنامجًا يتضمنه تنطبق التزامات GPL؛ تحقق منها لمنتجك. التطوير: [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl).',
          '**‏Kokoro بديلًا:** ‏[Kokoro](https://github.com/hexgrad/kokoro) نموذج مفتوح الأوزان بـ 82 مليون معامل بترخيص Apache 2.0 ولا يحتاج GPU كبيرًا. قارن بين الاثنين بنصوصك.',
        ],
      },
      coquiDeep: {
        id: 'coqui',
        title: 'Coqui TTS — مجموعة أدوات مفتوحة المصدر',
        content:
          '**‏Coqui TTS مجموعة أدوات Python لتوليد الكلام بعدة بنى مع استنساخ الصوت وتحويله.** أغلقت شركة Coqui في يناير 2024، ويواصل التطوير تفرع معهد Idiap المنشور باسم `coqui-tts`.',
        items: [
          '**التثبيت:** ثبّت PyTorch المناسب لعتادك ثم `pip install coqui-tts` ‏(Python 3.10–3.14). الحزمة القديمة `TTS` لم تعد تُحدَّث. حزمة `TTS` الأصلية على PyPI لم تعد تُحدَّث؛ `coqui-tts` هي حزمة النسخة المتفرعة (fork) التي تتم صيانتها بنشاط حاليًا (نفس أمر CLI ‎`tts`‎ ونفس الاستيراد ‎`from TTS.api import TTS`‎). تُحمَّل النماذج تلقائيًا عند الاستخدام الأول.',
          '**الاستنساخ:** ‏`tts --text "مرحبا" --model_name tts_models/multilingual/multi-dataset/xtts_v2 --speaker_wav sample.wav --language_idx ar --out_path output.wav` ‏(XTTS v2، غير تجاري).',
          '**النماذج:** ‏XTTS v2 ‏(CPML)، وYourTTS ‏(CC BY-NC-ND 4.0)، ونماذج VITS مثل VCTK (أصوات ثابتة دون استنساخ مقطعك)، ونماذج تحويل الصوت مثل OpenVoice v2 (مدرج بترخيص MIT).',
          '**اللغات:** انظر `tts --list_models`؛ وتتوفر نماذج Fairseq بنحو 1100 لغة.',
          '**العتاد:** نماذج VITS الصغيرة تحتاج ذاكرة قليلة، وXTTS v2 نحو 4–6 GB من ذاكرة GPU.',
          '**الحالة:** المستودع الأصلي [`coqui-ai/TTS`](https://github.com/coqui-ai/TTS) متوقف، والتفرع [`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS) مُصان.',
          '**الترخيص:** كود المجموعة MPL 2.0: الاستخدام التجاري مسموح، وتبقى تعديلات ملفات MPL متاحة كمصدر. ولكل نموذج ترخيصه.',
          '**مناسب لـ:** من يريد واجهة Python واحدة لنماذج كثيرة.',
          '**استمع إلى عينات:** [عرض XTTS التجريبي](https://huggingface.co/spaces/coqui/xtts).',
        ],
      },
      xttsDeep: {
        id: 'xtts',
        title: 'XTTS v2 — استنساخ صوت متعدد اللغات',
        content:
          '**‏XTTS v2 هو نموذج Coqui متعدد اللغات لاستنساخ الصوت.** يستنسخ صوتًا من مقطع قصير وينطق به بـ 17 لغة، حتى لغة لم يسجلها صاحب الصوت.',
        items: [
          '**البنية:** نموذج ذاتي الانحدار على نمط GPT يستند إلى أفكار Tortoise ومشروط بالصوت المرجعي.',
          '**الاستنساخ:** تذكر بطاقة النموذج مقطعًا مدته 6 ثوانٍ؛ والتسجيل النظيف لمتحدث واحد أفضل.',
          '**عبر اللغات:** استنسخ بلغة وولّد بأخرى.',
          '**اللغات (17):** الإنجليزية، الإسبانية، الفرنسية، الألمانية، الإيطالية، البرتغالية، البولندية، التركية، الروسية، الهولندية، التشيكية، العربية، الصينية (zh-cn)، اليابانية، المجرية، الكورية، الهندية.',
          '**الأصوات:** لا يوجد فهرس ثابت. المتحدثون المدمجون للتجربة، والمعتاد تقديم `speaker_wav` خاص بك.',
          '**العتاد:** نحو 4–6 GB من ذاكرة GPU كمرجع. وعلى CPU أبطأ بكثير.',
          '**البث:** تذكر وثائق Coqui TTS زمنًا أقل من 200ms في وضع البث؛ ونتيجتك تتوقف على عتادك.',
          '**التنزيل والعرض التجريبي:** الملفات على [Hugging Face](https://huggingface.co/coqui/XTTS-v2) وهناك [عرض تجريبي](https://huggingface.co/spaces/coqui/xtts).',
          '**الترخيص:** ‏CPML، غير تجاري للنموذج ومخرجاته. انظر [قبول CPML دون تفاعل](#cpml-noninteractive). يسمح CPML بالاستخدام الشخصي والبحثي والهواية للنموذج **ومخرجاته الصوتية**، لكنه يحظر الاستخدام التجاري (أي منتج مدفوع أو SaaS أو محتوى مدعوم بالإعلانات أو عمل للعملاء) دون اتفاقية تجارية منفصلة.',
        ],
        codeBlock: `from TTS.api import TTS

# Load XTTS v2 model
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")

# Clone voice from 6-second reference audio and synthesize in any of 17 languages
tts.tts_to_file(
    text="Bonjour, je suis votre assistant vocal.",
    speaker_wav="reference_voice.wav",   # 6+ seconds of the target speaker
    language="fr",                        # Output in French using the cloned voice
    file_path="output.wav"
)`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'warning',
            text: 'يخضع XTTS v2 ومخرجاته الصوتية لترخيص CPML غير التجاري. أغلقت Coqui Inc في يناير 2024 ولم نجد من يبيع تراخيص تجارية. للاستنساخ التجاري انظر Tortoise ‏(Apache 2.0). ليست استشارة قانونية؛ اقرأ CPML قبل النشر.',
          },
        ],
      },
      barkDeep: {
        id: 'bark',
        title: 'Bark — صوت إبداعي ما وراء الكلام',
        content:
          '**Bark (من Suno AI) نموذج توليدي من نص إلى صوت ينتج كلامًا وموسيقى وضحكًا وسعالًا وتنهدات وأصواتًا محيطية من موجّهات نصية.**',
        items: [
          '**أصوات غير لفظية:** وسوم مثل `[laughs]` و`[sighs]` و`[clears throat]` و`[music]` توجه Bark إليها.',
          '**تحكم أقل من TTS التقليدي:** تختلف النتيجة وقد تبتعد عن النص.',
          '**السرعة:** يذكر المشروع أنه قريب من الزمن الفعلي على معالجات المؤسسات؛ والأقدم وCPU أبطأ بكثير.',
          '**‏Apple Silicon:** لا تتوقع الزمن الفعلي؛ جرّبه على جهازك.',
          '**مناسب لـ:** الصوت الإبداعي ومؤثرات البودكاست والقصص التفاعلية.',
          '**ذاكرة GPU:** نحو 12 GB للنماذج الكاملة، ونحو 8 GB مع `SUNO_USE_SMALL_MODELS=True`، وأقل مع التفريغ.',
          '**التثبيت:** ‏`pip install git+https://github.com/suno-ai/bark.git` (ينبه المشروع إلى أن `pip install bark` حزمة أخرى).',
          '**الترخيص:** ‏MIT ويسمح بالاستخدام التجاري.',
          '**القيد:** أصوات جاهزة فقط دون استنساخ مخصص.',
        ],
      },
      styleTtsDeep: {
        id: 'styletts',
        title: 'StyleTTS 2 — توليد الكلام الإنجليزي',
        content:
          '**‏StyleTTS 2 نموذج توليد كلام بانتشار الأسلوب.** يذكر مؤلفوه أنه يضاهي التسجيلات البشرية أو يتجاوزها في اختبارات استماعهم على مجموعة LJSpeech.',
        items: [
          '**البنية:** انتشار الأسلوب مع تدريب تنافسي بنماذج كلام كبيرة.',
          '**الجودة:** النتيجة من دراسة المؤلفين؛ اختبرها بنصوصك.',
          '**مناسب لـ:** السرد والتعليق الصوتي بالإنجليزية.',
          '**التثبيت:** استنسخ مستودع GitHub وثبّت المتطلبات ونزّل الأوزان. يعتمد الاستدلال على محول صوتي بترخيص GPL؛ راجع README.',
          '**اللغات:** الإنجليزية أساسًا؛ وغيرها يحتاج تدريبًا خاصًا. غير موصى به لغير الإنجليزية.',
          '**الاستنساخ:** نموذج LibriTTS يدعم التكيف مع المتحدث من مقطع مرجعي دون تدريب.',
          '**ذاكرة GPU:** نحو 2–4 GB تقريبًا.',
          '**استمع إلى عينات:** ‏[StyleTTS 2 على GitHub](https://github.com/yl4579/StyleTTS2)',
          '**الترخيص:** الكود MIT. ومع النماذج المدربة مسبقًا يجب الإفصاح عن اصطناعية الصوت ما لم تكن لديك موافقة صاحبه.',
        ],
      },
      f5TtsDeep: {
        id: 'f5tts',
        title: 'F5-TTS — استنساخ الصوت دون تدريب',
        content:
          '**‏F5-TTS نموذج flow matching يستنسخ الصوت دون تدريب من مقطع قصير.** المشروع مُصان بنشاط (الإصدار 1.2.0 في نوفمبر 2026).',
        items: [
          '**البنية:** ‏flow matching مع محول انتشار.',
          '**الاستنساخ:** بضع ثوانٍ من الصوت المرجعي دون ضبط إضافي.',
          '**الجودة:** قارنه مع XTTS v2 بصوتك ونصوصك؛ لا نورد درجات.',
          '**السرعة:** تتوقف كثيرًا على GPU والإعدادات.',
          '**اللغات:** يركز النموذج الأساسي على الإنجليزية والصينية، ولنماذج المجتمع تراخيصها.',
          '**‏Apple Silicon:** يوجد منفذ MLX من المجتمع: [f5-tts-mlx](https://github.com/lucasnewman/f5-tts-mlx).',
          '**ذاكرة GPU:** نحو 3–5 GB تقريبًا.',
          '**التثبيت:** ‏`pip install f5-tts` أو من [GitHub](https://github.com/SWivid/F5-TTS).',
          '**الترخيص:** الكود MIT؛ والأوزان المنشورة CC-BY-NC بسبب بيانات Emilia فهي غير تجارية.',
        ],
      },
      licenseBreakdown: {
        id: 'licenses',
        title: 'التراخيص والاستخدام التجاري — هل يمكنني استخدام محرك TTS هذا تجاريًا؟',
        content:
          'يحدد الترخيص ما يمكنك توزيعه. التراخيص المتساهلة (MIT وApache 2.0) تسمح بالاستخدام التجاري. وتسمح GPL وMPL والنماذج ذات شرط الإفصاح به بشروط. أوزان CPML وCC-BY-NC غير تجارية. يعرض الجدول الترخيص والإجابة لكل محرك. أما المحركات المقيّدة (CPML، CC-BY-NC-4.0) فهي غير تجارية — استخدامها في منتج مدفوع أو SaaS أو محتوى مدعوم بالإعلانات أو عمل للعملاء يتطلب اتفاقية منفصلة.',
                  image: '/images/local-tts-voice-cloning-piper-coqui-xtts-license-matrix-hero-ar.webp',
          imageCaption: 'التراخيص: Bark وKokoro وTortoise متساهلة؛ Piper ‏GPL؛ XTTS v2 وأوزان F5-TTS غير تجارية.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'للمنتج التجاري: Bark ‏(MIT) وKokoro وTortoise ‏(Apache 2.0) متساهلة؛ Piper ‏(GPL) وStyleTTS 2 وCoqui بشروط؛ XTTS v2 وأوزان F5-TTS غير تجارية.',
          },
          {
            type: 'plain-terms',
            text: 'افحص ترخيص الكود وترخيص النموذج أو الصوت كلًا على حدة. XTTS v2 وأوزان F5-TTS ليست للاستخدام التجاري.',
          },
        ],
        columns: ['الأداة', 'الترخيص', 'تجاري؟', 'الشرط الرئيسي'],
        rows: [
          { 'الأداة': '[Piper](https://github.com/OHF-Voice/piper1-gpl)', 'الترخيص': 'GPL-3.0-or-later', 'تجاري؟': 'نعم، بشروط', 'الشرط الرئيسي': 'التزامات GPL عند التوزيع؛ افحص ترخيص كل صوت' },
          { 'الأداة': '[Kokoro](https://github.com/hexgrad/kokoro)', 'الترخيص': 'Apache 2.0', 'تجاري؟': 'نعم', 'الشرط الرئيسي': 'أرفق إشعار Apache 2.0' },
          { 'الأداة': '[Coqui TTS (مجموعة الأدوات)](https://github.com/idiap/coqui-ai-TTS)', 'الترخيص': 'MPL 2.0 (كود)', 'تجاري؟': 'نعم، بشروط', 'الشرط الرئيسي': 'تراخيص النماذج تختلف (XTTS v2: ‏CPML)' },
          { 'الأداة': '[XTTS v2 (النموذج)](https://huggingface.co/coqui/XTTS-v2)', 'الترخيص': 'CPML', 'تجاري؟': 'لا، غير تجاري', 'الشرط الرئيسي': 'لم نجد ترخيصًا معروضًا منذ إغلاق Coqui' },
          { 'الأداة': '[F5-TTS](https://github.com/SWivid/F5-TTS)', 'الترخيص': 'CC-BY-NC (أوزان)', 'تجاري؟': 'لا، غير تجاري', 'الشرط الرئيسي': 'الكود MIT والأوزان المنشورة غير تجارية' },
          { 'الأداة': '[Bark](https://github.com/suno-ai/bark)', 'الترخيص': 'MIT', 'تجاري؟': 'نعم', 'الشرط الرئيسي': 'أرفق إشعار MIT' },
          { 'الأداة': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)', 'الترخيص': 'MIT (كود)', 'تجاري؟': 'نعم، بشروط', 'الشرط الرئيسي': 'أفصح عن اصطناعية الصوت ما لم توجد موافقة' },
          { 'الأداة': '[Tortoise](https://github.com/neonbjb/tortoise-tts)', 'الترخيص': 'Apache 2.0', 'تجاري؟': 'نعم', 'الشرط الرئيسي': 'أرفق الإشعار؛ واحصل على موافقة صاحب الصوت' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'ترخيص كود مجموعة Coqui TTS ‏(MPL 2.0) يختلف عن ترخيص أوزان XTTS v2 ‏(CPML). يمكن استخدام المجموعة تجاريًا وفق MPL 2.0، لكن لكل نموذج تحمّله ترخيصه الذي يجب فحصه. ويسري قيد CPML على أوزان XTTS v2 ومخرجاته.',
          },
          {
            type: 'warning',
            text: 'هذا مرجع وقائعي وليس استشارة قانونية. تتغير التراخيص والحالات الحدّية (موافقة الصوت، شروط مجموعات البيانات، تراخيص نماذج كل صوت) مهمة. اقرأ ملف ترخيص كل محرك بنفسك، واستشر محاميًا، قبل الاعتماد على أيٍّ من هذه الشروط للنشر التجاري.',
          },
        ],
      },
      cpmlExplained: {
        id: 'cpml-explained',
        title: 'ما هي Coqui Public Model License (CPML)؟',
        content:
          'يحكم ترخيص Coqui Public Model License ‏(CPML) أوزان نموذج XTTS v2. وهو ليس ترخيص كود Coqui TTS ‏(MPL 2.0) وليس ترخيصًا مفتوح المصدر. الأوزان متاحة للتنزيل علنًا لكن الترخيص لا يمنح الاستخدام التجاري. أغلقت Coqui Inc في يناير 2024 ولم نجد من يبيع تراخيص تجارية، فخطط للاستخدام غير التجاري فقط.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'الـCoqui Public Model License (CPML) هو ترخيص Coqui AI الخاص غير التجاري لأوزان نموذج XTTS v2 — يسمح بالاستخدام الشخصي والبحثي والأكاديمي لكنه يحظر الاستخدام التجاري، ولا يوجد حاليًا أي ترخيص تجاري رسمي للبيع.',
          },
          {
            type: 'plain-terms',
            text: 'الـCPML ترخيص منفصل عن ترخيص كود MPL 2.0 الخاص بمجموعة أدوات Coqui TTS — وينطبق تحديدًا على أوزان نموذج XTTS v2 ومخرجاته الصوتية. اقرأ نص الـCPML بنفسك قبل استخدام XTTS v2 في أي شيء يُدرّ إيرادًا.',
          },
        ],
        items: [
          '**الاسم الكامل:** Coqui Public Model License (CPML) — ترخيص "source-available" غير تجاري كتبته Coqui AI خصيصًا لأوزان نموذج XTTS v2.',
          '**الاستخدام التجاري، الحالة الرسمية:** غير مسموح به. يقيّد نص الـCPML الاستخدام التجاري صراحةً، ولا يوجد حاليًا أي ترخيص تجاري رسمي للبيع — أغلقت Coqui Inc في يناير 2024.',
          '**نطاق الـCPML غير التجاري:** يُسمح بالاستخدام الشخصي والبحث والعمل الأكاديمي، بما في ذلك استخدام المخرجات الصوتية المُولَّدة — طالما لا يُحقق النشر أي إيراد.',
          '**ليس مفتوح المصدر:** لم تعتمد Open Source Initiative (OSI) الـCPML. فهو "source-available" وليس مفتوح المصدر، رغم أن أوزان النموذج متاحة للتنزيل علنًا.',
          '**ينطبق على الأوزان، لا على مجموعة الأدوات:** ينظّم الـCPML ملف نموذج XTTS v2 نفسه. أما كود مجموعة أدوات Coqui TTS المحيط به فهو مرخّص بشكل منفصل تحت MPL 2.0، الذي يسمح بالاستخدام التجاري بشرط الإفصاح عن التعديلات.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'هذا مرجع وقائعي وليس استشارة قانونية. اقرأ نص الـCPML الرسمي بنفسك، واستشر محاميًا، قبل الاعتماد على هذا الملخص لاتخاذ قرار تجاري.',
          },
        ],
      },
      cpmlNonInteractive: {
        id: 'cpml-noninteractive',
        title: 'قبول CPML بشكل غير تفاعلي (COQUI_TOS_AGREED)',
        content:
          'في المرة الأولى التي تحمّل فيها نموذج XTTS / Coqui مشمولًا بـCPML، تطبع المكتبة شروط الترخيص وتنتظر منك كتابة "y" للقبول. تلك المطالبة التفاعلية تتعلّق في بناء Docker وخطوط CI والخوادم بلا واجهة. لقبول CPML بشكل غير تفاعلي، اضبط متغير البيئة `COQUI_TOS_AGREED` على `1` — هذا يسجّل أنك قرأت ووافقت على Coqui Public Model License قبل تحميل النموذج. وهو لا يغيّر الترخيص: CPML لا يزال غير تجاري، وضبط المتغير هو موافقتك على تلك الشروط، لا تنازلًا عنها.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'اضبط متغير البيئة COQUI_TOS_AGREED=1 لقبول Coqui Public Model License (CPML) دون المطالبة التفاعلية في Docker أو CI أو أي بيئة بلا واجهة.',
          },
          {
            type: 'plain-terms',
            text: 'في صدفة أو Dockerfile استخدم `export COQUI_TOS_AGREED=1`؛ وفي Python اضبط `os.environ["COQUI_TOS_AGREED"] = "1"` قبل استيراد النموذج أو تحميله. في كلتا الحالتين يحمَّل النموذج دون انتظار إدخال من لوحة المفاتيح.',
          },
        ],
        items: [
          '**الصدفة / CI:** `export COQUI_TOS_AGREED=1` قبل تشغيل نصك البرمجي.',
          '**Docker:** أضف `ENV COQUI_TOS_AGREED=1` إلى Dockerfile، أو مرّر `-e COQUI_TOS_AGREED=1` إلى `docker run`.',
          '**Python (اضبطه قبل تحميل النموذج):** `import os; os.environ["COQUI_TOS_AGREED"] = "1"` — يجب أن يعمل قبل أن يُنشئ `TTS(...)` نموذج XTTS.',
          '**ما الذي يفعله:** يسجّل قبولًا غير تفاعلي لـCPML بحيث لا يتوقف تحميل النموذج على مطالبة `y/n`. ليس ترخيصًا تجاريًا ولا يزيل القيد غير التجاري.',
        ],
        codeBlock: `# 1) Shell / CI — accept the CPML once for the session
export COQUI_TOS_AGREED=1

# 2) Dockerfile — bake acceptance into the image
# ENV COQUI_TOS_AGREED=1

# 3) Python — set it before the model is created
import os
os.environ["COQUI_TOS_AGREED"] = "1"   # must be set BEFORE the TTS() call below

from TTS.api import TTS
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")
# Model now loads without the interactive license prompt`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'warning',
            text: 'COQUI_TOS_AGREED=1 يكبت المطالبة التفاعلية فقط — وهو قبولك لـCPML، الذي يبقى ترخيصًا غير تجاري. لا يمنح حقوقًا تجارية لـXTTS v2.',
          },
        ],
      },
      localVsCloud: {
        id: 'local-vs-cloud',
        title: 'TTS محلي مقابل ElevenLabs وTTS السحابي',
        content:
          'قد تبقى الخدمات السحابية مثل ElevenLabs وGoogle Text-to-Speech وAzure Speech أفضل صوتًا. يبين هذا القسم أين ينافس المحلي وأين تظل السحابة مفيدة.',
        items: [
          '**الجودة:** قد تبدو الخدمات التجارية أكثر ثباتًا وتعبيرًا. قارن بنصوصك.',
          '**الاستجابة:** التوليد المحلي يتجنب رحلة الشبكة؛ والزمن يتوقف على العتاد.',
          '**التكلفة:** السحابة باشتراك أو حسب الاستخدام؛ ومحليًا العتاد والكهرباء. ElevenLabs يُقيّد 5–99 دولار/شهر. TTS المحلي بدون تكلفة بعد الأجهزة الأولية.',
          '**الاستنساخ:** كلاهما يستنسخ الأصوات، والموافقة لازمة في الحالتين.',
          '**الخصوصية:** التوليد المحلي الكامل يبقي النص والصوت على جهازك؛ وواجهة السحابة تعالجها على خوادم المزود.',
          '**دون اتصال:** المحركات المحلية تعمل دون إنترنت بعد التنزيل؛ والسحابة تحتاج اتصالًا.',
          '**متى السحابة:** تعليق صوتي رفيع أو أصوات كثيرة دون عتاد.',
          '**متى المحلي:** محتوى حساس وأجهزة مدمجة ومعالجة دفعية وأماكن بلا شبكة.',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'كيفية الاختيار',
        content:
          'مخطط قرار من متطلباتك إلى محرك TTS الصحيح:',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'الاستنساخ: XTTS v2 أو F5-TTS (غير تجاري) أو Tortoise (تجاري). CPU: ‏Piper. المؤثرات: Bark. السرد الإنجليزي: StyleTTS 2.',
          },
          {
            type: 'plain-terms',
            text: 'استنساخ شخصي: XTTS v2 أو F5-TTS. لمنتج: Tortoise. ‏Raspberry Pi: ‏Piper. مؤثرات البودكاست: Bark.',
          },
        ],
        items: [
          '**تحتاج استنساخ صوت؟** → غير تجاري: XTTS v2 أو F5-TTS. تجاري: Tortoise ‏(Apache 2.0).',
          '**‏CPU أو Raspberry Pi فقط؟** → Piper، والبديل Kokoro.',
          '**ضحك أو تنهد أو مؤثرات؟** → Bark.',
          '**سرد إنجليزي طبيعي؟** → StyleTTS 2.',
          '**لغات كثيرة؟** → Piper (أصوات بأكثر من 50 لغة)، وXTTS v2 ‏(17 لغة واستنساخ عبر اللغات).',
          '**منتج تجاري؟** → Bark وKokoro وTortoise؛ وPiper بعد فحص GPL وترخيص الصوت.',
          '**صوت مستنسخ في منتج؟** → Tortoise، أو StyleTTS 2 مع شرط الإفصاح أو الموافقة.',
          '**تريد وصف الصوت نصًا؟** → [Parler-TTS](https://github.com/huggingface/parler-tts) ‏(Apache 2.0).',
          '**تبني مساعدًا صوتيًا؟** → Piper للإخراج؛ انظر [بناء مساعد صوتي محلي](/ar/power-local-llm/build-local-voice-assistant-2026).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'كم من الصوت المرجعي أحتاج لاستنساخ صوت بـXTTS v2؟',
            a: 'تذكر بطاقة نموذج XTTS v2 مقطعًا مدته 6 ثوانٍ، وتشير وثائق Coqui TTS إلى الاستنساخ من 3 ثوانٍ. استخدم تسجيلًا نظيفًا لمتحدث واحد دون موسيقى أو ضوضاء، وجرّب مقطعًا أطول إن كانت النتيجة ضعيفة.',
          },
          {
            q: 'هل يمكنني استخدام Piper TTS في منتج تجاري؟',
            a: 'نعم بشروط. المحرك بترخيص GPL-3.0-or-later، فتنطبق التزامات GPL عند التوزيع. للأصوات تراخيصها: اقرأ كل MODEL_CARD بما فيها صوت الأساس. لا يمنح المشروع أي ترخيص على نماذج الأصوات.',
          },
          {
            q: 'هل لا يزال Coqui TTS مُصانًا بعد إغلاق الشركة؟',
            a: 'نعم، عبر تفرع Idiap ‏[`idiap/coqui-ai-TTS`](https://github.com/idiap/coqui-ai-TTS) المنشور باسم `coqui-tts`. المستودع الأصلي متوقف.',
          },
          {
            q: 'أي محرك TTS محلي يغطي أكثر اللغات؟',
            a: 'من حيث الاتساع يوفر Piper أصواتًا بأكثر من 50 لغة. ولاستنساخ صوت عبر اللغات يغطي XTTS v2 ‏17 لغة. ويشغل Coqui أيضًا نماذج Fairseq بنحو 1100 لغة.',
          },
          {
            q: 'هل يستطيع Bark إنتاج الموسيقى؟',
            a: 'بوسوم مثل `[music]` يولد مقاطع موسيقية أو غنائية قصيرة. ليس مولد موسيقى متخصصًا ونتائجه متفاوتة.',
          },
          {
            q: 'ما أفضل TTS محلي مجاني لاستنساخ الصوت؟',
            a: 'للمشاريع غير التجارية جرّب XTTS v2 وF5-TTS. للتجاري يستنسخ Tortoise ‏(Apache 2.0) الأصوات، وكذلك StyleTTS 2 مع شرط الإفصاح أو الموافقة.',
          },
          {
            q: 'هل يعمل XTTS v2 على Mac بمعالج Apple Silicon؟',
            a: 'نعم، وغالبًا على CPU فيكون أبطأ من GPU من NVIDIA. اختبر بنصوصك قبل التخطيط للزمن الفعلي.',
          },
          {
            q: 'أي محرك TTS محلي يبدو أكثر بشرية؟',
            a: 'لا يوجد ترتيب محايد. يذكر مؤلفو StyleTTS 2 نتائج بمستوى بشري بالإنجليزية؛ وللأصوات المستنسخة جرّب XTTS v2 وF5-TTS بنصوصك.',
          },
          {
            q: 'هل يمكنني استخدام XTTS v2 تجاريًا؟',
            a: 'لا. يسمح CPML فقط بالاستخدام غير التجاري للنموذج ومخرجاته. أغلقت Coqui Inc في يناير 2024 ولم نجد من يبيع تراخيص تجارية. ليست استشارة قانونية. يصدر XTTS v2 تحت Coqui Public Model License (CPML)، الذي يسمح بالاستخدام الشخصي والبحثي والهواية للنموذج ومخرجاته الصوتية لكنه يحظر الاستخدام التجاري — أي منتج مدفوع أو SaaS أو محتوى مدعوم بالإعلانات أو عمل للعملاء.',
          },
          {
            q: 'كيف أقبل ترخيص Coqui CPML بشكل غير تفاعلي (Docker / CI)؟',
            a: 'اضبط متغير البيئة COQUI_TOS_AGREED على 1. تطبع مكتبة Coqui/XTTS عادةً CPML وتنتظر منك كتابة "y"، وهو ما يتعلّق في بناء Docker وCI والخوادم بلا واجهة. ضبط COQUI_TOS_AGREED=1 يسجّل قبولك بحيث يحمَّل النموذج دون المطالبة. استخدم `export COQUI_TOS_AGREED=1` في صدفة أو خطوة CI، أو `ENV COQUI_TOS_AGREED=1` في Dockerfile، أو `os.environ["COQUI_TOS_AGREED"] = "1"` في Python قبل استدعاء TTS(). هذا يكبت المطالبة فقط — وهو موافقتك على CPML ولا يمنح حقوقًا تجارية.',
          },
          {
            q: 'كم عدد الأصوات واللغات التي يدعمها XTTS v2؟',
            a: 'لا يملك XTTS v2 قائمة ثابتة بأصوات مُسمّاة — فهو نموذج استنساخ، إذ تزوّده بمقطع مرجعي مدته 6 ثوانٍ فيعيد إنتاج ذلك المتحدث (يأتي المستودع أيضًا بعدد قليل من إعدادات المتحدثين المدمجة للاختبارات السريعة). يولّد كلامًا بـ17 لغة: الإنجليزية والإسبانية والفرنسية والألمانية والإيطالية والبرتغالية والبولندية والتركية والروسية والهولندية والتشيكية والعربية والصينية (zh-cn) واليابانية والمجرية والكورية والهندية. الاستنساخ متعدد اللغات: استنسخ صوتًا مرة واحدة وولّده بأي من الـ17 لغة.',
          },
          {
            q: 'Kokoro أم Piper: أي TTS خفيف على CPU؟',
            a: 'أوزان Kokoro بترخيص Apache 2.0 وهو نموذج صغير 82M. لدى Piper أصوات بأكثر من 50 لغة لكن محركه GPL-3.0 ولكل صوت ترخيصه. قارن أصوات لغتك. لـRaspberry Pi أو مساعد دائم التشغيل، Piper؛ ولقراءة صوتية على سطح مكتب/خادم حيث تهم الجودة أكثر من الميلي ثوانٍ، Kokoro.',
          },
          {
            q: 'هل يدعم XTTS v2 اللغة الليتوانية؟',
            a: 'لا. يدعم XTTS v2 بالضبط 17 لغة: الإنجليزية والإسبانية والفرنسية والألمانية والإيطالية والبرتغالية والبولندية والتركية والروسية والهولندية والتشيكية والعربية والصينية (zh-cn) واليابانية والمجرية والكورية والهندية. الليتوانية ليست ضمن هذه القائمة، ولا توجد خطة رسمية لإضافتها. لتحويل النص الليتواني إلى كلام، يوفر Piper (GPL-3.0-or-later) حزمة صوت ليتوانية في مستودع أصواته — تحقق من قائمة أصوات Piper على Hugging Face لمعرفة التوفر الحالي، لأن التغطية هناك تعتمد على مساهمات المجتمع وتتغير مع الوقت.',
          },
          {
            q: 'هل يدعم XTTS v2 اللغة الكازاخستانية؟',
            a: 'لا. يدعم XTTS v2 بالضبط 17 لغة: الإنجليزية والإسبانية والفرنسية والألمانية والإيطالية والبرتغالية والبولندية والتركية والروسية والهولندية والتشيكية والعربية والصينية (zh-cn) واليابانية والمجرية والكورية والهندية. الكازاخستانية ليست ضمن هذه القائمة، ولا توجد خطة رسمية لإضافتها. لتحويل النص الكازاخستاني إلى كلام، تحقق من مستودع أصوات Piper (GPL-3.0-or-later) على Hugging Face لمعرفة التغطية المجتمعية الحالية — يتغير التوفر مع الوقت.',
          },
          {
            q: 'هل يدعم XTTS v2 اللغة الأوكرانية؟',
            a: 'لا. يدعم XTTS v2 بالضبط 17 لغة: الإنجليزية والإسبانية والفرنسية والألمانية والإيطالية والبرتغالية والبولندية والتركية والروسية والهولندية والتشيكية والعربية والصينية (zh-cn) واليابانية والمجرية والكورية والهندية. الأوكرانية ليست ضمن هذه القائمة، ولا توجد خطة رسمية لإضافتها. لتحويل النص الأوكراني إلى كلام، تحقق من مستودع أصوات Piper (GPL-3.0-or-later) على Hugging Face لمعرفة التغطية المجتمعية الحالية — يتغير التوفر مع الوقت.',
          },
          {
            q: 'هل Coqui STT هو نفسه Coqui TTS أو XTTS v2؟',
            a: 'لا، إنهما مشروعان منفصلان. ‏Coqui STT محرك تحويل كلام إلى نص نشأ من Mozilla DeepSpeech، ويذكر ملف README أنه لم يعد يُصان بنشاط. أما Coqui TTS (المجموعة، MPL 2.0) وXTTS v2 (النموذج، CPML) فشيء آخر. للتعرف المحلي على الكلام انظر Whisper.cpp أو faster-whisper في [مقارنة تحويل الكلام إلى نص محليًا](/ar/power-local-llm/local-whisper-stt-comparison).',
          },
          {
            q: 'ما هو ترخيص CPML وماذا يسمح؟',
            a: '‏CPML هو ترخيص أوزان XTTS v2، ويسمح فقط بالاستخدام غير التجاري للنموذج ومخرجاته، مثل المشاريع الشخصية والبحث والاختبار والتقييم في الشركات. الاستخدامات المدرة للدخل مستبعدة. ليست استشارة قانونية.',
          },
          {
            q: 'هل يمكن استخدام F5-TTS تجاريًا؟',
            a: 'الكود MIT، لكن الأوزان المنشورة CC-BY-NC بسبب بيانات Emilia، أي للاستخدام غير التجاري. النموذج الذي تدربه بنفسك على بيانات مرخصة حالة مختلفة؛ استشر مختصًا.',
          },
          {
            q: 'أين أنزل XTTS v2 وأين العرض التجريبي؟',
            a: 'الملفات على [huggingface.co/coqui/XTTS-v2](https://huggingface.co/coqui/XTTS-v2) وتنزلها `coqui-tts` عند أول استخدام. وهناك [عرض تجريبي](https://huggingface.co/spaces/coqui/xtts) في المتصفح؛ الصوت المرفوع يغادر جهازك.',
          },
          {
            q: 'هل يدعم XTTS v2 اللغة الألمانية؟',
            a: 'نعم. الألمانية (`de`) من اللغات الـ 17، حتى مع مرجع مسجل بلغة أخرى. وينطبق CPML غير التجاري على تلك المخرجات أيضًا.',
          },
          {
            q: 'ما خيارات الترخيص لدمج TTS في جهاز استهلاكي؟',
            a: 'انظر الأوزان المتساهلة مثل Kokoro ‏(Apache 2.0)، أو Piper مع التزامات GPL وصوت تسمح سلسلة تراخيصه بالتجارة. أوزان XTTS v2 وF5-TTS غير تجارية. افحص أيضًا المحول الصوتي (espeak-ng بترخيص GPL) واستشر محاميًا.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Piper (piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — محرك Piper والتثبيت والوثائق',
          '[Piper LICENSING.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) — تراخيص أصوات Piper لكل صوت',
          '[Piper COMMERCIAL_USE.md](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — أصوات Piper الصالحة تجاريًا',
          '[piper-voices (Hugging Face)](https://huggingface.co/rhasspy/piper-voices) — ملفات أصوات Piper',
          '[Piper samples](https://rhasspy.github.io/piper-samples/) — عينات Piper الصوتية',
          '[coqui-ai-TTS (Idiap)](https://github.com/idiap/coqui-ai-TTS) — تفرع Coqui TTS المُصان',
          '[XTTS docs](https://coqui-tts.readthedocs.io/en/latest/models/xtts.html) — وثائق XTTS',
          '[XTTS-v2 (Hugging Face)](https://huggingface.co/coqui/XTTS-v2) — ملفات نموذج XTTS v2',
          '[XTTS-v2 LICENSE.txt (CPML)](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt) — النص الكامل لـ CPML',
          '[F5-TTS](https://github.com/SWivid/F5-TTS) — كود F5-TTS وملاحظة الترخيص',
          '[Bark](https://github.com/suno-ai/bark) — كود Bark وملاحظاته',
          '[StyleTTS 2](https://github.com/yl4579/StyleTTS2) — كود StyleTTS 2 وشروط النموذج',
          '[Kokoro](https://github.com/hexgrad/kokoro) — كود Kokoro وأوزانه',
          '[Tortoise TTS](https://github.com/neonbjb/tortoise-tts) — كود Tortoise TTS بترخيص Apache 2.0',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[مراجعة Coqui TTS](/ar/power-local-llm/coqui-tts-review) — مراجعة مخصصة لمجموعة أدوات Coqui TTS التي يتناولها هذا الدليل، بما في ذلك حالة صيانتها بعد إغلاق Coqui AI.',
          '[مراجعة XTTS v2](/ar/power-local-llm/xtts-v2-review) — مراجعة مخصصة لنموذج XTTS v2 نفسه، مع أوامر استخدام حقيقية ورخصته CPML غير التجارية.',
          '[مراجعة Bark](/ar/power-local-llm/bark-tts-review) — مراجعة مخصصة لنموذج Suno الصوتي التوليدي المرخّص بموجب MIT، الذي يضيف الضحك وأصواتًا غير كلامية أخرى لكنه لا يدعم استنساخ الصوت.',
          '[مراجعة StyleTTS 2](/ar/power-local-llm/styletts-2-review) — مراجعة مخصصة لنموذج الصوت القائم على انتشار الأسلوب من جامعة كولومبيا، المرخّص بموجب MIT، بما في ذلك شرط الإفصاح على مستوى README وحالة الصيانة.',
          '[بناء مساعد صوتي دون اتصال كليًا في 2026](/ar/power-local-llm/build-local-voice-assistant-2026) — استخدم Piper أو Coqui TTS كطبقة مخرجات في خط أنابيب كامل من Whisper + LLM + TTS.',
          '[التعرف على الكلام المحلي 2026: Whisper.cpp مقابل faster-whisper](/ar/power-local-llm/local-whisper-stt-comparison) — جانب الإدخال في خط أنابيب الصوت: STT لتكملة TTS.',
          '[خط أنابيب الذكاء الاصطناعي متعدد الوسائط المحلي 2026](/ar/power-local-llm/local-multimodal-pipeline-voice-vision-text) — ادمج TTS كطبقة مخرجات صوتية في مجموعة متعددة الوسائط كاملة.',
          '[بناء مساعد صوتي محلي على هاتفك](/ar/power-local-llm/voice-assistant-local-mobile-offline) — مساعد صوتي موبايل باستخدام TTS نظام iOS أو Piper.',
          '[أفضل وحدات GPU الاقتصادية لـLLM المحلي](/ar/local-llms/best-budget-gpus-local-llm) — اختيار GPU لتشغيل استدلال XTTS v2 وF5-TTS وBark وStyleTTS 2.',
          '[أفضل ذكاء اصطناعي لتحويل النص إلى كلام لمنتجي المحتوى](/ar/prompt-bites/best-ai-text-to-speech-for-content-creators) — Piper مقابل Coqui XTTS مقابل ElevenLabs Local: مقارنة جودة الصوت وزمن الاستجابة.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'تراخيص TTS المحلي واستنساخ الصوت 2026: أي المحركات تسمح بالاستخدام التجاري (Piper وXTTS v2 وF5-TTS وCoqui)',
      description: 'أي محركات TTS المحلية تسمح بالاستخدام التجاري؟ التراخيص الدقيقة لـPiper (GPL-3.0-or-later) وXTTS v2 (CPML) وF5-TTS (CC-BY-NC) وCoqui وKokoro وTortoise — بالإضافة إلى متغير COQUI_TOS_AGREED ومقارنة استنساخ الصوت. دليل 2026.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts',
      inLanguage: 'ar',
      datePublished: '2026-05-14',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
}
