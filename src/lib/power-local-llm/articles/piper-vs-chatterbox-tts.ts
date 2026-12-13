// Piper vs Chatterbox TTS: Fast Local Speech vs Zero-Shot Voice Cloning
// Slug: piper-vs-chatterbox-tts
// Companion to: piper-tts-review.ts (Piper deep dive), xtts-v2-review.ts (another voice-cloning
// model), local-tts-voice-cloning-piper-coqui-xtts.ts (licensing deep dive), and
// elevenlabs-vs-local-tts-piper-xtts.ts (cloud vs. local TTS comparison)

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-chatterbox-tts-hero-en.webp',
    title: 'Piper vs Chatterbox TTS (2026): Fast Local Speech or Voice Cloning?',
    seoTitle: 'Piper vs Chatterbox TTS (2026): Which One?',
    intro:
      'Piper and Chatterbox are both free, open-source text-to-speech engines, but they solve different problems. [Piper](/power-local-llm/piper-tts-review), maintained today by the [Open Home Foundation](https://www.openhomefoundation.org/) at [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), is a lightweight neural TTS engine built to run in real time on CPU-only hardware, including a Raspberry Pi, using a fixed set of pretrained voices. [Chatterbox](https://github.com/resemble-ai/chatterbox), released by [Resemble AI](https://www.resemble.ai/), is a 0.5-billion-parameter, Llama-backbone TTS model built for zero-shot voice cloning from a short reference clip, with an exaggeration control for emotional intensity, best run on a GPU. This comparison covers real install commands, current licenses, hardware requirements, and which one to actually use for a given project. Note: Chatterbox is no longer maintained. Its [repository](https://github.com/resemble-ai/chatterbox) says it has been retired research since August 2026; the code stays public under the MIT license.',
    metaDescription:
      'Piper vs Chatterbox TTS compared: Piper runs local speech synthesis on a Raspberry Pi CPU with fixed voices; Chatterbox clones a voice from a short clip on GPU. Real commands, current licenses, and which to pick.',
    twitterDescription:
      'Piper vs Chatterbox TTS 2026: one is a featherweight CPU engine that runs on a Raspberry Pi, the other is a GPU-hungry voice-cloning model from Resemble AI. Real commands, current licenses (GPL-3.0 vs MIT), and which one to actually use.',
    audience:
      'Developers building local voice assistants, dubbing/narration pipelines, or offline apps who need to pick between fast fixed-voice synthesis and zero-shot voice cloning.',
    readTime: '12 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Chatterbox TTS',
    targetKeywords: [
      'piper vs chatterbox tts',
      'chatterbox tts',
      'piper tts',
      'chatterbox vs piper',
      'local tts comparison',
      'chatterbox tts license',
      'piper tts license',
      'best local tts voice cloning',
    ],
    current_models_mentioned: ['Piper 1.9.1', 'Chatterbox', 'Chatterbox Multilingual V3', 'Chatterbox-Turbo', 'Chatterbox-Nano', 'F5-TTS', 'Kokoro', 'Kitten TTS'],
    current_hardware_mentioned: ['CPU', 'Raspberry Pi', 'NVIDIA GPU (CUDA)'],
    leadAnswerBlock:
      '**Use Piper if you need fast, fully local text-to-speech on CPU-only hardware with a fixed set of pretrained voices; use Chatterbox if you need to clone a specific voice from a short reference clip and have a GPU available.** Piper (`pip install piper-tts`) runs in real time on a Raspberry Pi and is currently licensed [GPL-3.0-or-later](https://github.com/OHF-Voice/piper1-gpl) under the Open Home Foundation. Chatterbox (`pip install chatterbox-tts`) is a 0.5B-parameter, Llama-backbone model from Resemble AI, [MIT-licensed](https://github.com/resemble-ai/chatterbox), that clones a voice from roughly 5–10 seconds of reference audio and adds an exaggeration knob for emotional intensity, with GPU acceleration recommended for real-time use. **Warning: Chatterbox is retired.** Resemble AI states it gets no support or updates since August 2026; the last code change was on July 21, 2026. Piper is still released (version 1.9.1, December 11, 2026).',
    quickAnswerTop: {
      question: 'Should I use Piper or Chatterbox for local text-to-speech?',
      answer:
        'Use Piper if your priority is speed and low resource use on hardware without a GPU — it runs in real time on a Raspberry Pi, has no voice cloning, and uses a fixed set of pretrained voices per language. Use Chatterbox instead if you need to clone a specific person\'s voice from a short reference clip and can run it on a GPU: it generates zero-shot voice clones from roughly 5–10 seconds of reference audio and includes an exaggeration control for emotional intensity, at the cost of meaningfully higher compute than Piper. Piper is currently licensed GPL-3.0-or-later (a change from its original MIT license, after development moved to the Open Home Foundation in 2025); Chatterbox is MIT-licensed. Neither tool is a drop-in replacement for the other — Piper cannot clone voices at all, and Chatterbox is not designed for CPU-only, embedded, real-time deployment the way Piper is. Keep in mind that Chatterbox has been retired since August 2026 and gets no further updates.',
      bullets: [
        'Piper: fixed pretrained voices, no cloning, real-time on CPU (Raspberry Pi capable), currently GPL-3.0-or-later.',
        'Chatterbox: zero-shot voice cloning from ~5–10 seconds of reference audio, 0.5B-parameter Llama backbone, MIT-licensed.',
        'Chatterbox adds an exaggeration parameter to control emotional intensity; Piper has no emotion control.',
        'Chatterbox is best run on a GPU (`device="cuda"`) for real-time generation; Piper needs no GPU at all.',
        'Resemble AI, Chatterbox\'s publisher, reports a blind-evaluator preference over ElevenLabs via a third-party platform — a vendor-published claim, not independently verified by PromptQuorum.',
        'Both are free with no paid tier for the software itself.',
        'Chatterbox is retired research since August 2026 (no updates or support); Piper 1.9.1 was released on December 11, 2026.',
      ],
      updatedDate: '2026-12-13',
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Each Tool Actually Does', anchor: 'what-they-do' },
      { label: 'Side-by-Side Comparison', anchor: 'comparison' },
      { label: 'Real Usage Examples', anchor: 'usage-examples' },
      { label: 'License and Hardware Cost', anchor: 'license-cost' },
      { label: 'Who Should Use Which', anchor: 'who-should-use' },
      { label: 'What Neither Tool Is Good For', anchor: 'limitations' },
      { label: 'Alternatives', anchor: 'alternatives' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper is a lightweight, CPU-only neural text-to-speech engine with fixed pretrained voices and no cloning, currently GPL-3.0-or-later; Chatterbox is a 0.5B-parameter, Llama-backbone, MIT-licensed model from Resemble AI that clones a voice from a short reference clip and runs best on a GPU.',
          },
          {
            type: 'plain-terms',
            text: 'Piper is the tool that reads text aloud fast on almost any computer, using voices someone else already recorded and trained. Chatterbox is the tool that can copy a specific person\'s voice from a short recording and then say new sentences in that voice, but it needs a more powerful graphics card to do it quickly.',
          },
        ],
        items: [
          'Piper: no voice cloning, fixed voices per language, real-time on CPU (Raspberry Pi capable), GPL-3.0-or-later license.',
          'Chatterbox: zero-shot voice cloning from ~5–10 seconds of audio, 0.5B-parameter Llama backbone, MIT license, GPU recommended.',
          'Chatterbox includes an exaggeration control for emotional intensity; Piper has no emotion controls.',
          'Resemble AI reports a blind-test preference over ElevenLabs for Chatterbox — a vendor claim from the model\'s own publisher, not a PromptQuorum finding.',
          'Both projects are free open-source software with no license fee.',
          'Pick based on hardware and the cloning requirement, not on which one is "better" in the abstract — they solve different problems.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Chatterbox is no longer maintained. The [official repository](https://github.com/resemble-ai/chatterbox) states that it has been retired research since August 2026, with no support, updates or paid tier; the last code change was on July 21, 2026. Check this before building on it. Piper had its latest release, 1.9.1, on December 11, 2026.',
          },
          {
            type: 'note',
            text: 'Piper\'s license changed from MIT to GPL-3.0-or-later in 2025 when active development moved to the Open Home Foundation. If you evaluated Piper before that under the MIT assumption, re-check before embedding it in a closed-source product — see the License and Hardware Cost section below.',
          },
        ],
      },
      whatTheyDo: {
        id: 'what-they-do',
        title: 'What Each Tool Actually Does',
        content: [
          '**Piper and Chatterbox both convert text to spoken audio, but they use fundamentally different architectures and solve different problems.** Piper is optimized for speed and low resource use with a fixed voice catalog; Chatterbox is optimized for cloning a specific voice on demand.',
        ],
        items: [
          '**Piper: fast, fixed-voice, CPU-first synthesis.** Piper converts text to phonemes using [espeak-ng](https://github.com/espeak-ng/espeak-ng), then synthesizes a waveform from those phonemes with a VITS-style model exported to [ONNX Runtime](https://onnxruntime.ai/), which is what makes it fast enough to run in real time on a Raspberry Pi. Each voice is a separately trained, downloadable model — there is no mechanism to generate a new voice from a sample.',
          '**Chatterbox: zero-shot voice cloning on a Llama-based backbone.** The original Chatterbox model has 0.5 billion parameters. Resemble AI\'s [model page](https://www.resemble.ai/learn/models/chatterbox) says it clones a voice from five seconds of audio, and the repository examples use a 10-second clip; no fine-tuning run is needed.',
          '**Exaggeration control (Chatterbox only).** Chatterbox exposes an `exaggeration` parameter (default 0.5) that adjusts emotional intensity in the generated speech; the project\'s own documentation notes that pushing it higher tends to speed up delivery, and lowering the `cfg` (classifier-free guidance) setting can help compensate with slower, more deliberate pacing.',
          '**The Chatterbox family.** The repository also lists Chatterbox-Turbo (350M, English), Chatterbox-Nano (110M, English, described by Resemble AI as 3x faster than real time on an 8-core CPU). A multilingual line, V3, has 500M parameters and covers 23+ languages. Turbo ignores the `exaggeration` and `cfg` settings. The 0.1.7 package on [PyPI](https://pypi.org/project/chatterbox-tts/) (March 2026) is older than V3 and Nano, so install from source for those. PromptQuorum has not tested them.',
          '**Neural watermarking (Chatterbox only).** Every audio clip Chatterbox generates includes an imperceptible [Perth watermark](https://github.com/resemble-ai/chatterbox), designed by Resemble AI to survive MP3 compression and common audio editing, intended to make AI-generated speech identifiable after the fact.',
          '**Piper has no cloning, no emotion control, and no watermarking** — it is a narrower tool by design, trading those capabilities for CPU-only speed and a much smaller resource footprint.',
        ],
        note: 'Piper and Chatterbox are not interchangeable — see the Side-by-Side Comparison and Who Should Use Which sections below for the concrete trade-offs.',
      },
      comparison: {
        id: 'comparison',
        title: 'Side-by-Side Comparison',
        content: [
          '**Piper wins on speed and hardware cost; Chatterbox wins on voice cloning and expressiveness.** Neither is a strict upgrade over the other — the table below maps the concrete differences that should drive your choice.',
        ],
        itemHeadings: true,
        columns: ['Feature', 'Piper', 'Chatterbox'],
        rows: [
          {
            'Feature': 'Primary use case',
            'Piper': 'Real-time speech on CPU-only / embedded hardware',
            'Chatterbox': 'Zero-shot voice cloning and expressive narration',
          },
          {
            'Feature': 'Voice cloning',
            'Piper': 'No — fixed pretrained voices only',
            'Chatterbox': 'Yes — from ~5–10 seconds of reference audio',
          },
          {
            'Feature': 'Emotion control',
            'Piper': 'None',
            'Chatterbox': 'Yes — `exaggeration` parameter',
          },
          {
            'Feature': 'Architecture',
            'Piper': 'VITS-style, ONNX Runtime, espeak-ng phonemes',
            'Chatterbox': '0.5B-parameter Llama backbone',
          },
          {
            'Feature': 'Hardware',
            'Piper': 'CPU (Raspberry Pi capable); optional CUDA',
            'Chatterbox': 'GPU recommended; Nano runs on CPU (vendor figure)',
          },
          {
            'Feature': 'Current license',
            'Piper': 'GPL-3.0-or-later',
            'Chatterbox': 'MIT',
          },
          {
            'Feature': 'Publisher / maintainer',
            'Piper': 'Open Home Foundation',
            'Chatterbox': 'Resemble AI',
          },
          {
            'Feature': 'Watermarking',
            'Piper': 'None',
            'Chatterbox': 'Yes — Perth neural watermark',
          },
          {
            'Feature': 'Project status',
            'Piper': 'Active: 1.9.1 (December 11, 2026)',
            'Chatterbox': 'Retired since August 2026',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Real Usage Examples',
        content: [
          'These commands use each project\'s own documented CLI and Python API.',
        ],
        codeBlock: `# ── Piper: install and synthesize on CPU ──────────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-joe-medium
python3 -m piper_tts -m en_US-joe-medium -f test.wav -- "This is a test."

# Piper Python API
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-joe-medium.onnx")
with open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Hello from Piper.", wav_file)

# ── Chatterbox: install and clone a voice ──────────────────────────────
pip install chatterbox-tts

import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

device = "cuda"  # GPU recommended; "cpu" also works, much slower
model = ChatterboxTTS.from_pretrained(device=device)

# Generate in the model's default voice
wav = model.generate("This is a test.")
ta.save("output.wav", wav, model.sr)

# Zero-shot clone from a short reference clip, with an exaggeration setting
AUDIO_PROMPT_PATH = "reference_voice.wav"
wav = model.generate(
    "This is the cloned voice speaking a new sentence.",
    audio_prompt_path=AUDIO_PROMPT_PATH,
    exaggeration=0.6,
)
ta.save("output_cloned.wav", wav, model.sr)`,
        codeLanguage: 'python',
        note: 'Both commands are from each project\'s own README — check the current [OHF-Voice/piper1-gpl documentation](https://github.com/OHF-Voice/piper1-gpl) and [resemble-ai/chatterbox documentation](https://github.com/resemble-ai/chatterbox) before deploying, since parameters and defaults can change between releases. Piper 1.9.0 renamed the Python package to `piper_tts`; the old `piper` name is deprecated. The example uses `en_US-joe-medium`, which is on Piper\'s [commercial-use list](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md).',
        items: [
          '**Piper needs no GPU setup at all** — `pip install piper-tts` pulls in its ONNX Runtime CPU dependency automatically.',
          '**Chatterbox works on CPU** (`device="cpu"`) but real-time generation and the documented low-latency performance assume GPU acceleration.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'License and Hardware Cost',
        content: [
          '**Piper\'s currently maintained repository, [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), is licensed GPL-3.0-or-later.** This is a change from the original [rhasspy/piper](https://github.com/rhasspy/piper) repository, which was MIT-licensed before it was archived (made read-only) on October 6, 2025. GPL-3.0 is copyleft: using Piper as an external tool (CLI, Python package, or web server called as a separate process) generally does not place your own application under GPL, but distributing a modified version of Piper\'s own source code requires releasing those modifications under the same license. This is not legal advice — check with a lawyer before a commercial deployment that modifies and redistributes Piper\'s source.',
          '**Chatterbox is MIT-licensed**, confirmed via the `LICENSE` file in [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) on GitHub — a permissive license that allows commercial use, modification, and redistribution with minimal conditions (retain the copyright notice and license text).',
          '**Hardware cost is the real differentiator, not license fees — both projects are free software.** Piper runs in real time on CPU-only hardware as unassuming as a Raspberry Pi, so its effective cost is close to zero beyond the device you already have. Chatterbox\'s documented low-latency performance assumes GPU acceleration (`device="cuda"`); running it well typically means budgeting for a CUDA-capable GPU, whether that is a consumer NVIDIA card or a rented cloud GPU instance, since CPU-only inference is meaningfully slower. Resemble AI says the smaller Chatterbox-Nano model runs on CPU; PromptQuorum has not tested that.',
        ],
        faqs: [
          {
            q: 'Are Piper voices free for commercial use?',
            a: 'Not all of them. The GPL-3.0-or-later license covers the engine, not the voice models: each voice has its own [MODEL_CARD](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md). Voices derived from the Lessac base, including `en_US-lessac-medium`, rest on a corpus that excludes commercial use. The project keeps a [list of voices whose whole training chain permits commercial use](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md). This is not legal advice.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use Which',
        content: [
          '**Use Piper if your project runs on CPU-only or embedded hardware and does not need voice cloning.** Use Chatterbox if you need to clone a specific voice from a short reference clip and can run it on a GPU. The decision comes down to those two constraints, not general quality preference.',
        ],
        items: [
          '**Voice assistants and embedded devices → Piper.** Real-time performance on a Raspberry Pi or similar low-power hardware, with no GPU dependency, is exactly what Piper is built for — it is the text-to-speech system [Home Assistant](https://www.home-assistant.io/) developed for its local voice setup.',
          '**Accessibility tools and screen readers → Piper.** Fixed, reliable voices and low latency on modest hardware matter more here than expressiveness or cloning.',
          '**Audiobook narration or dubbing in a specific voice → Chatterbox.** Zero-shot cloning from a short reference clip, combined with the exaggeration control for pacing and delivery, fits narration work that needs a consistent, recognizable voice.',
          '**Personalized or branded voice products → Chatterbox.** If the product\'s value proposition depends on a specific cloned voice — a narrator, a brand mascot, a personal assistant with a chosen persona — Piper cannot do this at all; Chatterbox is built for it.',
          '**Budget, CPU-only server fleets processing high call volume → Piper.** Piper\'s low resource use scales more predictably across many concurrent CPU-only instances than a GPU-bound model.',
          '**When unsure, start with Piper.** It has no GPU dependency, installs in one `pip install piper-tts` command, and covers the common case of "read this text aloud" without any cloning requirement. Move to Chatterbox specifically when a project requires cloning a particular voice.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'What Neither Tool Is Good For',
        content: [
          'Both tools have real limitations outside their core design goals.',
        ],
        items: [
          '**Piper cannot clone a voice from a sample, period.** If any part of the requirement involves reproducing a specific person\'s voice from reference audio, Piper is the wrong tool regardless of hardware constraints — use Chatterbox or [XTTS v2](/power-local-llm/xtts-v2-review) instead.',
          '**Chatterbox on CPU-only hardware is not a good fit for real-time use.** It runs on CPU (`device="cpu"`), but its documented low-latency performance assumes GPU acceleration; treat CPU-only Chatterbox as suitable for offline batch generation, not interactive real-time speech. The exception is Chatterbox-Nano, which Resemble AI describes as CPU-capable.',
          '**Neither tool addresses consent for cloning a real person\'s voice.** Cloning or synthesizing a real, identifiable person\'s voice without their knowledge or consent raises consent, right-of-publicity, and potentially fraud or impersonation concerns that exist independently of either project\'s software license — those apply regardless of which tool is used, and regardless of commercial or personal context.',
          '**GPL-3.0 in Piper\'s current repository is a real constraint for closed-source redistribution.** If a deployment involves modifying and redistributing Piper\'s own source code inside a closed-source product, the GPL-3.0-or-later terms of the current repository apply — this did not exist under the original MIT-licensed repository, so plans made before October 2025 should be re-verified.',
          '**The reported preference over ElevenLabs is a vendor claim, not an independent benchmark.** The repository links Resemble AI\'s [Podonos](https://www.podonos.com/) evaluations, including Chatterbox-Turbo against ElevenLabs Turbo v2.5. PromptQuorum has not reproduced them.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternatives',
        itemHeadings: true,
        columns: ['Tool', 'Best fit', 'License', 'Last update'],
        rows: [
          {
            'Tool': '[XTTS v2](/power-local-llm/xtts-v2-review)',
            'Best fit': 'Cross-lingual voice cloning across 17 languages from ~6 seconds of audio',
            'License': 'CPML (non-commercial)',
            'Last update': 'Dec 11, 2023 ⚠',
          },
          {
            'Tool': '[Coqui TTS toolkit](/power-local-llm/coqui-tts-review)',
            'Best fit': 'Flexible multi-backend toolkit (VITS, Tacotron2, XTTS) with broad language support',
            'License': 'MPL-2.0',
            'Last update': 'Dec 10, 2026',
          },
          {
            'Tool': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)',
            'Best fit': 'Style-diffusion speech; the LibriTTS model adapts to a new speaker',
            'License': 'MIT code; model terms',
            'Last update': 'Aug 10, 2024 ⚠',
          },
          {
            'Tool': '[Bark](/power-local-llm/bark-tts-review)',
            'Best fit': 'Expressive, non-speech audio — laughter, sighs, ambient sound',
            'License': 'MIT',
            'Last update': 'Aug 19, 2024 ⚠',
          },
          {
            'Tool': '[ElevenLabs](https://elevenlabs.io)',
            'Best fit': 'Managed cloud API for teams that prefer not to self-host, with commercial voice cloning',
            'License': 'Proprietary (paid cloud API)',
            'Last update': '—',
          },
          {
            'Tool': '[F5-TTS](https://github.com/SWivid/F5-TTS)',
            'Best fit': 'Clones a voice from a short sample (zero-shot)',
            'License': 'MIT code; CC-BY-NC models',
            'Last update': 'Dec 8, 2026',
          },
          {
            'Tool': '[Kokoro](https://github.com/hexgrad/kokoro)',
            'Best fit': 'Small 82M model, runs on CPU, no voice cloning',
            'License': 'Apache-2.0',
            'Last update': 'Aug 6, 2025 ⚠',
          },
          {
            'Tool': '[Kitten TTS](https://github.com/KittenML/KittenTTS)',
            'Best fit': 'Very small CPU models; a 1.7B model adds cloning',
            'License': 'Apache-2.0; 1.7B: own',
            'Last update': 'Dec 11, 2026',
          },
        ],
        note: '⚠ = no upstream update for more than three months, so the project may be unmaintained; check before relying on it. PromptQuorum has not tested F5-TTS, Kokoro or Kitten TTS.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is the main difference between Piper and Chatterbox TTS?',
            a: 'Piper is a lightweight, CPU-only text-to-speech engine with a fixed set of pretrained voices and no cloning capability. Chatterbox is a 0.5-billion-parameter, Llama-backbone model from Resemble AI that clones a specific voice from a short reference clip and works best with GPU acceleration. They solve different problems rather than competing on the same axis.',
          },
          {
            q: 'Can Piper clone a voice like Chatterbox does?',
            a: 'No. Piper synthesizes speech only from pretrained voice models you download and select; it has no mechanism to generate a new voice from a reference audio sample. For voice cloning, use Chatterbox or XTTS v2 instead.',
          },
          {
            q: 'Do I need a GPU to run Chatterbox?',
            a: 'Not strictly — Chatterbox supports `device="cpu"` — but its documented low-latency, real-time performance assumes GPU acceleration via `device="cuda"`. CPU-only Chatterbox is workable for offline batch generation but meaningfully slower than on a GPU. Chatterbox-Nano is the variant Resemble AI describes as built for CPU use.',
          },
          {
            q: 'Does Piper require a GPU?',
            a: 'No. Piper is designed to run in real time on CPU-only hardware, including a Raspberry Pi. Optional CUDA GPU acceleration is available via the onnxruntime-gpu package for higher throughput, but it is not required.',
          },
          {
            q: 'What license does Chatterbox use?',
            a: 'Chatterbox is MIT-licensed, per the LICENSE file in the resemble-ai/chatterbox GitHub repository — a permissive license that allows commercial use, modification, and redistribution with minimal conditions.',
          },
          {
            q: 'What license does Piper use, and did it change?',
            a: 'The actively maintained OHF-Voice/piper1-gpl repository is licensed GPL-3.0-or-later. The original rhasspy/piper repository was MIT-licensed before it was archived on October 6, 2025 when active development moved to the Open Home Foundation. Check the current license before embedding Piper in a closed-source product.',
          },
          {
            q: 'Is it true that Chatterbox beats ElevenLabs in blind tests?',
            a: 'Resemble AI says so: its [model page](https://www.resemble.ai/learn/models/chatterbox) states that Chatterbox consistently outperforms ElevenLabs in blind evaluations, and the repository links Podonos reports for Chatterbox-Turbo against ElevenLabs Turbo v2.5. These are the publisher\'s own claims; PromptQuorum has not reproduced them.',
          },
          {
            q: 'How much reference audio does Chatterbox need to clone a voice?',
            a: 'Resemble AI\'s model page says five seconds; the repository examples use a 10-second clip. A clean recording of a single speaker is the sensible input.',
          },
          {
            q: 'Which one should I use for a local voice assistant?',
            a: 'Piper, in almost all cases. Voice assistants typically run on modest, CPU-only hardware and don\'t require cloning a specific person\'s voice — Piper\'s real-time CPU performance and lack of GPU dependency fit that use case directly, and Home Assistant developed it for its local voice setup.',
          },
          {
            q: 'Can I use Piper and Chatterbox together in the same project?',
            a: 'Yes — there is no technical conflict. A common pattern is Piper for fast, general-purpose CPU-only narration and Chatterbox specifically for the subset of content that needs a cloned or emotionally expressive voice, accepting the added GPU requirement only where it\'s actually needed.',
          },
          {
            q: 'Is Chatterbox still maintained?',
            a: 'No. The [repository](https://github.com/resemble-ai/chatterbox) states that Chatterbox has been retired research since August 2026, with no support, updates or paid tier. Resemble AI [says it moved to deepfake detection](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection). The MIT-licensed code and models can still be downloaded and used.',
          },
          {
            q: 'Which languages and voices does Piper offer, for example French?',
            a: 'Piper\'s [voice list](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md) covers dozens of languages, including French, German, Spanish, Japanese, Korean, Arabic and Chinese. French voices include `siwis`, `tom`, `upmc`, `mls` and `gilles`; `fr_FR-siwis-medium` is on the commercial-use list, while the Japanese `hi_fi_captain` and Korean `kss` voices come from non-commercial datasets. PromptQuorum has not tested these voices.',
          },
          {
            q: 'What are the alternatives to Piper TTS?',
            a: 'It depends on the need. [Kokoro](https://github.com/hexgrad/kokoro) and [Kitten TTS](https://github.com/KittenML/KittenTTS) are small models that can run without a GPU. [F5-TTS](https://github.com/SWivid/F5-TTS) clones voices but its pretrained models are non-commercial (CC-BY-NC). [XTTS v2](/power-local-llm/xtts-v2-review) clones across 17 languages under a non-commercial license. PromptQuorum has not tested F5-TTS, Kokoro or Kitten TTS.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Piper and Chatterbox are not really competitors — they answer different questions. If the question is "how do I get fast, reliable, fully local speech synthesis on hardware without a GPU," Piper is the well-verified answer: real-time on a Raspberry Pi, no cloning needed or offered, and a straightforward `pip install piper-tts`. If the question is "how do I make a specific voice say new things from a short reference clip," Chatterbox is built for exactly that, with an MIT license, a 0.5B-parameter Llama backbone, and an exaggeration control for emotional delivery — at the cost of wanting a GPU to do it well. Chatterbox\'s reported edge over ElevenLabs in blind evaluations is worth knowing about, but it is Resemble AI\'s own claim, not an independently verified result, so weigh it as marketing evidence rather than a settled fact. For most local-voice-assistant and embedded projects, start with Piper; reach for Chatterbox only once cloning a specific voice is an actual requirement, and pair this comparison with PromptQuorum\'s dedicated [Piper TTS review](/power-local-llm/piper-tts-review) or [XTTS v2 review](/power-local-llm/xtts-v2-review) for a deeper look at either side. One thing changes the choice: Chatterbox is retired since August 2026. For a new project that needs cloning, weigh that against an alternative that still gets updates and check its model license.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[OHF-Voice/piper1-gpl on GitHub](https://github.com/OHF-Voice/piper1-gpl) — the actively maintained Piper repository: README, docs, license, release history.',
          '[rhasspy/piper on GitHub](https://github.com/rhasspy/piper) — the original, now-archived Piper repository (MIT license), archived October 6, 2025.',
          '[resemble-ai/chatterbox on GitHub](https://github.com/resemble-ai/chatterbox) — Chatterbox\'s official repository: README, license, install and usage documentation.',
          '[Resemble AI: Chatterbox model page](https://www.resemble.ai/learn/models/chatterbox) — the five-second cloning and ElevenLabs statements.',
          '[Piper TTS Review](/power-local-llm/piper-tts-review) — PromptQuorum\'s dedicated review of Piper, including its 2025 license change history.',
          '[Resemble AI: why it went all in on deepfake detection](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection) — the company\'s statement on leaving voice AI products.',
          '[Piper voice licensing](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) and [commercial-use list](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — license terms per voice.',
          '[Home Assistant: local voice assistant](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Piper on the Raspberry Pi 4.',
          '[F5-TTS](https://github.com/SWivid/F5-TTS), [Kokoro](https://github.com/hexgrad/kokoro) and [Kitten TTS](https://github.com/KittenML/KittenTTS) on GitHub — licenses and update dates.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Piper TTS Review](/power-local-llm/piper-tts-review) — the full history, install walkthrough, and license deep dive for Piper.',
          '[XTTS v2 Review](/power-local-llm/xtts-v2-review) — another zero-shot voice-cloning model, with a non-commercial license, compared for readers who need cross-lingual cloning.',
          '[Local TTS & Voice Cloning Licenses: Piper, XTTS v2, F5-TTS and Coqui](/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — the licensing deep dive across local TTS engines.',
          '[ElevenLabs vs Piper vs XTTS v2](/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — the cloud-vs-local comparison for readers deciding whether to self-host at all.',
          '[Build a Fully Offline Voice Assistant in 2026](/power-local-llm/build-local-voice-assistant-2026) — connect Piper to a local LLM and a speech-to-text engine into a complete voice pipeline.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper vs Chatterbox TTS (2026): Fast Local Speech or Voice Cloning?',
      description:
        'Piper vs Chatterbox TTS compared: Piper runs local speech synthesis on a Raspberry Pi CPU with fixed voices; Chatterbox clones a voice from a short clip on GPU. Real commands, current licenses, and which to pick.',
      url: 'https://www.promptquorum.com/power-local-llm/piper-vs-chatterbox-tts',
      inLanguage: 'en',
      datePublished: '2026-09-11',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Developers evaluating local, self-hosted text-to-speech tools' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Chatterbox' },
        { '@type': 'Thing', name: 'Text-to-speech' },
        { '@type': 'Thing', name: 'Voice cloning' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/piper-vs-chatterbox-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper vs Chatterbox TTS (2026)', item: 'https://www.promptquorum.com/power-local-llm/piper-vs-chatterbox-tts' },
      ],
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-chatterbox-tts-hero-de.webp',
    title: 'Piper vs. Chatterbox TTS (2026): Schnelle lokale Sprache oder Voice-Cloning?',
    seoTitle: 'Piper vs. Chatterbox TTS: Vergleich 2026',
    intro:
      'Piper und Chatterbox sind beide kostenlose, quelloffene Text-zu-Sprache-Engines, lösen aber unterschiedliche Aufgaben. [Piper](/de/power-local-llm/piper-tts-review), heute von der [Open Home Foundation](https://www.openhomefoundation.org/) bei [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) gepflegt, ist eine leichtgewichtige neuronale TTS-Engine für Echtzeitbetrieb auf reiner CPU-Hardware, einschließlich eines Raspberry Pi, mit einem festen Satz vortrainierter Stimmen. [Chatterbox](https://github.com/resemble-ai/chatterbox), veröffentlicht von [Resemble AI](https://www.resemble.ai/), ist ein Modell mit 0,5 Milliarden Parametern auf Llama-Basis für Zero-Shot-Voice-Cloning aus einer kurzen Referenzaufnahme, mit einem Regler für emotionale Intensität, am besten auf einer GPU betrieben. Dieser Vergleich behandelt echte Installationsbefehle, die aktuellen Lizenzen, Hardwareanforderungen und welches Tool sich für welches Projekt tatsächlich eignet. Hinweis: Chatterbox wird nicht mehr gepflegt. Laut [Repository](https://github.com/resemble-ai/chatterbox) ist es seit August 2026 eingestellte Forschung; der Code bleibt unter MIT-Lizenz öffentlich.',
    metaDescription:
      'Piper vs. Chatterbox TTS im Vergleich: Piper synthetisiert lokal auf einem Raspberry-Pi-CPU mit festen Stimmen, Chatterbox klont eine Stimme aus einer kurzen Aufnahme auf der GPU. Echte Befehle, aktuelle Lizenzen, klare Empfehlung.',
    twitterDescription:
      'Piper vs. Chatterbox TTS 2026: eine federleichte CPU-Engine, die auf einem Raspberry Pi läuft, gegen ein GPU-hungriges Voice-Cloning-Modell von Resemble AI. Echte Befehle, aktuelle Lizenzen (GPL-3.0 vs. MIT) und eine klare Empfehlung.',
    audience:
      'Entwickler, die lokale Sprachassistenten, Dubbing-/Narrations-Pipelines oder Offline-Apps bauen und zwischen schneller Festwertsynthese und Zero-Shot-Voice-Cloning wählen müssen.',
    readTime: '12 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs. Chatterbox TTS',
    targetKeywords: [
      'piper vs chatterbox tts',
      'chatterbox tts',
      'piper tts',
      'chatterbox vs piper',
      'lokaler tts vergleich',
      'chatterbox tts lizenz',
      'piper tts lizenz',
      'bestes lokales tts voice cloning',
    ],
    current_models_mentioned: ['Piper 1.9.1', 'Chatterbox', 'Chatterbox Multilingual V3', 'Chatterbox-Turbo', 'Chatterbox-Nano', 'F5-TTS', 'Kokoro', 'Kitten TTS'],
    current_hardware_mentioned: ['CPU', 'Raspberry Pi', 'NVIDIA GPU (CUDA)'],
    leadAnswerBlock:
      '**Nutzen Sie Piper, wenn Sie schnelle, vollständig lokale Sprachsynthese auf reiner CPU-Hardware mit einem festen Satz vortrainierter Stimmen benötigen; nutzen Sie Chatterbox, wenn Sie eine bestimmte Stimme aus einer kurzen Referenzaufnahme klonen möchten und eine GPU zur Verfügung haben.** Piper (`pip install piper-tts`) läuft in Echtzeit auf einem Raspberry Pi und steht aktuell unter der Lizenz [GPL-3.0-or-later](https://github.com/OHF-Voice/piper1-gpl) der Open Home Foundation. Chatterbox (`pip install chatterbox-tts`) ist ein Modell mit 0,5 Milliarden Parametern auf Llama-Basis von Resemble AI, [MIT-lizenziert](https://github.com/resemble-ai/chatterbox), das eine Stimme aus rund 5–10 Sekunden Referenzaudio klont und einen Regler für emotionale Intensität (Exaggeration) bietet, wobei GPU-Beschleunigung für Echtzeitbetrieb empfohlen wird. **Warnung: Chatterbox ist eingestellt.** Laut Resemble AI gibt es seit August 2026 weder Support noch Updates; die letzte Code-Änderung stammt vom 21. Juli 2026. Piper erscheint weiterhin (Version 1.9.1, 11. Dezember 2026).',
    quickAnswerTop: {
      question: 'Soll ich Piper oder Chatterbox für lokale Sprachsynthese verwenden?',
      answer:
        'Nutzen Sie Piper, wenn Geschwindigkeit und geringer Ressourcenverbrauch auf Hardware ohne GPU im Vordergrund stehen — es läuft in Echtzeit auf einem Raspberry Pi, bietet kein Voice-Cloning und verwendet je Sprache einen festen Satz vortrainierter Stimmen. Nutzen Sie stattdessen Chatterbox, wenn Sie die Stimme einer bestimmten Person aus einer kurzen Referenzaufnahme klonen möchten und eine GPU zur Verfügung haben: Es erzeugt Zero-Shot-Stimmklone aus rund 5–10 Sekunden Referenzaudio und bietet einen Regler für emotionale Intensität, allerdings bei deutlich höherem Rechenaufwand als Piper. Piper steht aktuell unter GPL-3.0-or-later (ein Wechsel gegenüber der ursprünglichen MIT-Lizenz, nachdem die Entwicklung 2025 zur Open Home Foundation wechselte); Chatterbox ist MIT-lizenziert. Keines der beiden Tools ersetzt das andere direkt — Piper kann überhaupt keine Stimmen klonen, und Chatterbox ist nicht für den CPU-only-Echtzeitbetrieb auf eingebetteter Hardware ausgelegt, wie es bei Piper der Fall ist. Beachten Sie, dass Chatterbox seit August 2026 eingestellt ist und keine Updates mehr erhält.',
      bullets: [
        'Piper: feste vortrainierte Stimmen, kein Cloning, Echtzeit auf CPU (Raspberry-Pi-fähig), aktuell GPL-3.0-or-later.',
        'Chatterbox: Zero-Shot-Voice-Cloning aus ca. 5–10 Sekunden Referenzaudio, 0,5-Milliarden-Parameter-Llama-Basis, MIT-lizenziert.',
        'Chatterbox bietet einen Exaggeration-Parameter zur Steuerung der emotionalen Intensität; Piper hat keine Emotionssteuerung.',
        'Chatterbox läuft für Echtzeitgenerierung am besten auf einer GPU (`device="cuda"`); Piper benötigt überhaupt keine GPU.',
        'Resemble AI, der Herausgeber von Chatterbox, berichtet über eine Präferenz von Blindtest-Bewertern gegenüber ElevenLabs auf einer Drittplattform — eine Herstellerangabe, von PromptQuorum nicht unabhängig verifiziert.',
        'Beide sind kostenlos, ohne kostenpflichtige Stufe für die Software selbst.',
        'Chatterbox ist seit August 2026 eingestellte Forschung (keine Updates, kein Support); Piper 1.9.1 erschien am 11. Dezember 2026.',
      ],
      updatedDate: '2026-12-13',
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was jedes Tool tatsächlich tut', anchor: 'what-they-do' },
      { label: 'Direkter Vergleich', anchor: 'comparison' },
      { label: 'Echte Nutzungsbeispiele', anchor: 'usage-examples' },
      { label: 'Lizenz und Hardwarekosten', anchor: 'license-cost' },
      { label: 'Wer sollte welches Tool nutzen', anchor: 'who-should-use' },
      { label: 'Wofür keines der Tools geeignet ist', anchor: 'limitations' },
      { label: 'Alternativen', anchor: 'alternatives' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper ist eine leichtgewichtige, reine CPU-Text-zu-Sprache-Engine mit festen vortrainierten Stimmen ohne Cloning, aktuell GPL-3.0-or-later lizenziert; Chatterbox ist ein 0,5-Milliarden-Parameter-Modell auf Llama-Basis von Resemble AI, MIT-lizenziert, das eine Stimme aus einer kurzen Referenzaufnahme klont und am besten auf einer GPU läuft.',
          },
          {
            type: 'plain-terms',
            text: 'Piper ist das Werkzeug, das Text auf fast jedem Computer schnell vorliest, mit Stimmen, die jemand anderes bereits aufgenommen und trainiert hat. Chatterbox ist das Werkzeug, das die Stimme einer bestimmten Person aus einer kurzen Aufnahme kopieren und dann neue Sätze in dieser Stimme sprechen kann — braucht dafür aber eine leistungsfähigere Grafikkarte, um schnell zu sein.',
          },
        ],
        items: [
          'Piper: kein Voice-Cloning, feste Stimmen je Sprache, Echtzeit auf CPU (Raspberry-Pi-fähig), Lizenz GPL-3.0-or-later.',
          'Chatterbox: Zero-Shot-Voice-Cloning aus ca. 5–10 Sekunden Audio, 0,5-Milliarden-Parameter-Llama-Basis, MIT-Lizenz, GPU empfohlen.',
          'Chatterbox bietet einen Regler für emotionale Intensität; Piper hat keine Emotionssteuerung.',
          'Resemble AI berichtet über eine Blindtest-Präferenz gegenüber ElevenLabs für Chatterbox — eine Herstellerangabe des Modell-Herausgebers, kein eigener Befund von PromptQuorum.',
          'Beide Projekte sind kostenlose Open-Source-Software ohne Lizenzgebühr.',
          'Die Wahl richtet sich nach Hardware und Cloning-Bedarf, nicht nach abstrakter "Qualität" — sie lösen unterschiedliche Aufgaben.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Chatterbox wird nicht mehr gepflegt. Das [offizielle Repository](https://github.com/resemble-ai/chatterbox) erklärt, dass es seit August 2026 eingestellte Forschung ist – ohne Support, Updates oder Bezahlangebot; die letzte Code-Änderung stammt vom 21. Juli 2026. Prüfen Sie das, bevor Sie darauf aufbauen. Pipers neueste Version 1.9.1 erschien am 11. Dezember 2026.',
          },
          {
            type: 'note',
            text: 'Pipers Lizenz wechselte 2025 von MIT zu GPL-3.0-or-later, als die aktive Entwicklung zur Open Home Foundation umzog. Wer Piper zuvor unter der MIT-Annahme bewertet hat, sollte dies vor dem Einbau in ein Closed-Source-Produkt prüfen — siehe Abschnitt Lizenz und Hardwarekosten unten.',
          },
        ],
      },
      whatTheyDo: {
        id: 'what-they-do',
        title: 'Was jedes Tool tatsächlich tut',
        content: [
          '**Piper und Chatterbox wandeln beide Text in gesprochenes Audio um, nutzen dafür aber grundlegend unterschiedliche Architekturen und lösen unterschiedliche Aufgaben.** Piper ist auf Geschwindigkeit und geringen Ressourcenverbrauch mit einem festen Stimmenkatalog optimiert; Chatterbox auf das Klonen einer bestimmten Stimme auf Abruf.',
        ],
        items: [
          '**Piper: schnelle, festwertige, CPU-first-Synthese.** Piper wandelt Text mit [espeak-ng](https://github.com/espeak-ng/espeak-ng) in Phoneme um und synthetisiert daraus mit einem VITS-ähnlichen Modell, das nach [ONNX Runtime](https://onnxruntime.ai/) exportiert ist, eine Wellenform — das macht es schnell genug für Echtzeitbetrieb auf einem Raspberry Pi. Jede Stimme ist ein separat trainiertes, herunterladbares Modell — es gibt keinen Mechanismus, eine neue Stimme aus einer Probe zu erzeugen.',
          '**Chatterbox: Zero-Shot-Voice-Cloning auf Llama-Basis.** Das ursprüngliche Chatterbox-Modell hat 0,5 Milliarden Parameter. Laut [Modellseite](https://www.resemble.ai/learn/models/chatterbox) von Resemble AI klont es eine Stimme aus fünf Sekunden Audio, die Beispiele im Repository nutzen eine Aufnahme von 10 Sekunden; ein Trainingslauf ist nicht nötig.',
          '**Exaggeration-Regler (nur Chatterbox).** Chatterbox stellt einen Parameter `exaggeration` (Standardwert 0,5) bereit, der die emotionale Intensität der erzeugten Sprache steuert; die Projektdokumentation merkt an, dass ein höherer Wert die Sprechgeschwindigkeit tendenziell erhöht und ein niedrigerer `cfg`-Wert (Classifier-Free Guidance) dies mit langsamerer, bedächtigerer Betonung ausgleichen kann.',
          '**Die Chatterbox-Familie.** Das Repository führt außerdem Chatterbox-Turbo (350M, Englisch), Chatterbox-Nano (110M, Englisch, laut Resemble AI 3x schneller als Echtzeit auf 8 CPU-Kernen) und Multilingual V3 (500M, 23+ Sprachen). Turbo ignoriert die Einstellungen `exaggeration` und `cfg`. Das Paket 0.1.7 auf [PyPI](https://pypi.org/project/chatterbox-tts/) (März 2026) ist älter als V3 und Nano, für diese ist die Installation aus dem Quellcode nötig. PromptQuorum hat sie nicht getestet.',
          '**Neuronales Wasserzeichen (nur Chatterbox).** Jeder von Chatterbox erzeugte Audioclip enthält ein von Resemble AI entwickeltes, nicht wahrnehmbares [Perth-Wasserzeichen](https://github.com/resemble-ai/chatterbox), das MP3-Kompression und gängige Audiobearbeitung übersteht und KI-generierte Sprache im Nachhinein erkennbar machen soll.',
          '**Piper bietet kein Cloning, keine Emotionssteuerung und kein Wasserzeichen** — es ist bewusst ein schmaleres Werkzeug und tauscht diese Fähigkeiten gegen reine CPU-Geschwindigkeit und einen deutlich kleineren Ressourcenbedarf.',
        ],
        note: 'Piper und Chatterbox sind nicht austauschbar — die konkreten Trade-offs finden Sie unten in den Abschnitten Direkter Vergleich und Wer sollte welches Tool nutzen.',
      },
      comparison: {
        id: 'comparison',
        title: 'Direkter Vergleich',
        content: [
          '**Piper gewinnt bei Geschwindigkeit und Hardwarekosten; Chatterbox gewinnt bei Voice-Cloning und Ausdruckskraft.** Keines ist ein grundsätzliches Upgrade gegenüber dem anderen — die Tabelle unten zeigt die konkreten Unterschiede, die Ihre Wahl bestimmen sollten.',
        ],
        itemHeadings: true,
        columns: ['Merkmal', 'Piper', 'Chatterbox'],
        rows: [
          {
            'Merkmal': 'Haupteinsatz',
            'Piper': 'Echtzeitsprache auf reiner CPU-/Embedded-Hardware',
            'Chatterbox': 'Zero-Shot-Voice-Cloning und ausdrucksstarke Narration',
          },
          {
            'Merkmal': 'Voice-Cloning',
            'Piper': 'Nein — nur feste vortrainierte Stimmen',
            'Chatterbox': 'Ja — aus ca. 5–10 Sekunden Referenzaudio',
          },
          {
            'Merkmal': 'Emotionssteuerung',
            'Piper': 'Keine',
            'Chatterbox': 'Ja — Parameter `exaggeration`',
          },
          {
            'Merkmal': 'Architektur',
            'Piper': 'VITS-ähnlich, ONNX Runtime, espeak-ng-Phoneme',
            'Chatterbox': '0,5-Milliarden-Parameter-Llama-Basis',
          },
          {
            'Merkmal': 'Hardware',
            'Piper': 'CPU (Raspberry-Pi-fähig); optional CUDA',
            'Chatterbox': 'GPU empfohlen; Nano läuft auf CPU (Herstellerangabe)',
          },
          {
            'Merkmal': 'Aktuelle Lizenz',
            'Piper': 'GPL-3.0-or-later',
            'Chatterbox': 'MIT',
          },
          {
            'Merkmal': 'Herausgeber/Pflege',
            'Piper': 'Open Home Foundation',
            'Chatterbox': 'Resemble AI',
          },
          {
            'Merkmal': 'Wasserzeichen',
            'Piper': 'Keines',
            'Chatterbox': 'Ja — Perth-Wasserzeichen',
          },
          {
            'Merkmal': 'Projektstatus',
            'Piper': 'Aktiv: 1.9.1 (11. Dezember 2026)',
            'Chatterbox': 'Seit August 2026 eingestellt',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Echte Nutzungsbeispiele',
        content: [
          'Diese Befehle stammen aus der jeweils eigenen dokumentierten CLI und Python-API der Projekte.',
        ],
        codeBlock: `# ── Piper: Installation und Synthese auf CPU ───────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-joe-medium
python3 -m piper_tts -m en_US-joe-medium -f test.wav -- "This is a test."

# Piper Python-API
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-joe-medium.onnx")
with open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Hello from Piper.", wav_file)

# ── Chatterbox: Installation und Stimme klonen ─────────────────────────
pip install chatterbox-tts

import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

device = "cuda"  # GPU empfohlen; "cpu" funktioniert auch, deutlich langsamer
model = ChatterboxTTS.from_pretrained(device=device)

# Generierung mit der Standardstimme des Modells
wav = model.generate("This is a test.")
ta.save("output.wav", wav, model.sr)

# Zero-Shot-Klon aus einer kurzen Referenzaufnahme, mit Exaggeration-Einstellung
AUDIO_PROMPT_PATH = "reference_voice.wav"
wav = model.generate(
    "This is the cloned voice speaking a new sentence.",
    audio_prompt_path=AUDIO_PROMPT_PATH,
    exaggeration=0.6,
)
ta.save("output_cloned.wav", wav, model.sr)`,
        codeLanguage: 'python',
        note: 'Beide Befehle stammen aus dem jeweiligen Projekt-README — prüfen Sie vor dem Einsatz die aktuelle [OHF-Voice/piper1-gpl-Dokumentation](https://github.com/OHF-Voice/piper1-gpl) und [resemble-ai/chatterbox-Dokumentation](https://github.com/resemble-ai/chatterbox), da sich Parameter und Standardwerte zwischen Versionen ändern können. Seit Piper 1.9.0 heißt das Python-Paket `piper_tts`; der alte Name `piper` ist veraltet. Das Beispiel nutzt `en_US-joe-medium`, das auf Pipers [Liste für kommerzielle Nutzung](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) steht.',
        items: [
          '**Piper benötigt überhaupt keine GPU-Einrichtung** — `pip install piper-tts` zieht automatisch die CPU-Abhängigkeit von ONNX Runtime nach.',
          '**Chatterbox funktioniert auf CPU** (`device="cpu"`), aber die dokumentierte Echtzeit- und Niedriglatenzleistung setzt GPU-Beschleunigung voraus.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'Lizenz und Hardwarekosten',
        content: [
          '**Pipers aktuell gepflegtes Repository, [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), steht unter GPL-3.0-or-later.** Das ist ein Wechsel gegenüber dem ursprünglichen Repository [rhasspy/piper](https://github.com/rhasspy/piper), das MIT-lizenziert war, bevor es am 6. Oktober 2025 archiviert (nur noch lesbar) wurde. GPL-3.0 ist Copyleft: Die Nutzung von Piper als externes Werkzeug (CLI, Python-Paket oder als separater Prozess aufgerufener Webserver) stellt Ihre eigene Anwendung in der Regel nicht unter GPL, aber das Verteilen einer modifizierten Version von Pipers eigenem Quellcode erfordert, diese Änderungen unter derselben Lizenz zu veröffentlichen. Dies ist keine Rechtsberatung — konsultieren Sie einen Anwalt, bevor Sie eine kommerzielle Bereitstellung planen, die Pipers Quellcode modifiziert und weiterverteilt.',
          '**Chatterbox ist MIT-lizenziert**, bestätigt über die `LICENSE`-Datei in [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) auf GitHub — eine freizügige Lizenz, die kommerzielle Nutzung, Modifikation und Weiterverbreitung mit minimalen Auflagen erlaubt (Beibehaltung von Copyright-Hinweis und Lizenztext).',
          '**Der eigentliche Unterschied liegt in den Hardwarekosten, nicht in Lizenzgebühren — beide Projekte sind kostenlose Software.** Piper läuft in Echtzeit auf so bescheidener CPU-Hardware wie einem Raspberry Pi, sodass die effektiven Kosten kaum über das bereits vorhandene Gerät hinausgehen. Chatterbox setzt für seine dokumentierte Niedriglatenzleistung GPU-Beschleunigung (`device="cuda"`) voraus; ein guter Betrieb bedeutet in der Regel, eine CUDA-fähige GPU einzuplanen, ob eine Consumer-Karte von NVIDIA oder eine gemietete Cloud-GPU-Instanz, da reine CPU-Inferenz deutlich langsamer ist. Laut Resemble AI läuft das kleinere Modell Chatterbox-Nano auf der CPU; PromptQuorum hat das nicht getestet.',
        ],
        faqs: [
          {
            q: 'Sind Piper-Stimmen frei für die kommerzielle Nutzung?',
            a: 'Nicht alle. Die Lizenz GPL-3.0-or-later gilt für die Engine, nicht für die Stimmmodelle: Jede Stimme hat eine eigene [MODEL_CARD](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md). Stimmen auf Lessac-Basis, darunter `en_US-lessac-medium`, beruhen auf einem Korpus, das kommerzielle Nutzung ausschließt. Das Projekt führt eine [Liste der Stimmen, deren gesamte Trainingskette kommerzielle Nutzung erlaubt](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md). Dies ist keine Rechtsberatung.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Wer sollte welches Tool nutzen',
        content: [
          '**Nutzen Sie Piper, wenn Ihr Projekt auf reiner CPU- oder Embedded-Hardware läuft und kein Voice-Cloning benötigt.** Nutzen Sie Chatterbox, wenn Sie eine bestimmte Stimme aus einer kurzen Referenzaufnahme klonen möchten und eine GPU zur Verfügung haben. Die Entscheidung hängt an diesen beiden Einschränkungen, nicht an einer allgemeinen Qualitätspräferenz.',
        ],
        items: [
          '**Sprachassistenten und Embedded-Geräte → Piper.** Echtzeitleistung auf einem Raspberry Pi oder ähnlicher stromsparender Hardware ohne GPU-Abhängigkeit ist genau das, wofür Piper gebaut ist — und [Home Assistant](https://www.home-assistant.io/) hat es für seine lokale Sprachsteuerung entwickelt.',
          '**Barrierefreiheits-Tools und Screenreader → Piper.** Feste, zuverlässige Stimmen und niedrige Latenz auf bescheidener Hardware zählen hier mehr als Ausdruckskraft oder Cloning.',
          '**Hörbuch-Narration oder Synchronisation in einer bestimmten Stimme → Chatterbox.** Zero-Shot-Cloning aus einer kurzen Referenzaufnahme, kombiniert mit dem Exaggeration-Regler für Tempo und Betonung, passt zu Narrationsarbeit, die eine konsistente, wiedererkennbare Stimme braucht.',
          '**Personalisierte oder markenspezifische Sprachprodukte → Chatterbox.** Wenn das Wertversprechen des Produkts von einer bestimmten geklonten Stimme abhängt — ein Erzähler, ein Markenmaskottchen, ein persönlicher Assistent mit gewählter Persona —, kann Piper das gar nicht leisten; Chatterbox ist genau dafür gebaut.',
          '**Budget-CPU-Serverflotten mit hohem Anrufvolumen → Piper.** Pipers geringer Ressourcenverbrauch skaliert über viele gleichzeitige reine CPU-Instanzen berechenbarer als ein GPU-gebundenes Modell.',
          '**Im Zweifel mit Piper beginnen.** Es hat keine GPU-Abhängigkeit, installiert sich mit einem einzigen Befehl `pip install piper-tts` und deckt den häufigen Fall "diesen Text vorlesen" ohne jede Cloning-Anforderung ab. Wechseln Sie gezielt zu Chatterbox, sobald ein Projekt tatsächlich eine bestimmte Stimme klonen muss.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Wofür keines der Tools geeignet ist',
        content: [
          'Beide Tools haben reale Grenzen außerhalb ihrer jeweiligen Kernziele.',
        ],
        items: [
          '**Piper kann grundsätzlich keine Stimme aus einer Probe klonen.** Wenn ein Teil der Anforderung darin besteht, die Stimme einer bestimmten Person aus Referenzaudio zu reproduzieren, ist Piper unabhängig von Hardwareeinschränkungen das falsche Werkzeug — nutzen Sie stattdessen Chatterbox oder [XTTS v2](/de/power-local-llm/xtts-v2-review).',
          '**Chatterbox auf reiner CPU-Hardware eignet sich nicht gut für Echtzeitbetrieb.** Es läuft auf CPU (`device="cpu"`), doch die dokumentierte Niedriglatenzleistung setzt GPU-Beschleunigung voraus; betrachten Sie CPU-only-Chatterbox als geeignet für Offline-Stapelverarbeitung, nicht für interaktive Echtzeitsprache. Ausnahme ist Chatterbox-Nano, das Resemble AI als CPU-tauglich beschreibt.',
          '**Keines der Tools adressiert die Einwilligung zum Klonen der Stimme einer realen Person.** Das Klonen oder Synthetisieren der Stimme einer realen, identifizierbaren Person ohne deren Wissen oder Einwilligung wirft Fragen zu Einwilligung, Persönlichkeitsrechten und potenziell Betrug oder Identitätsmissbrauch auf, die unabhängig von der Softwarelizenz beider Projekte bestehen — dies gilt unabhängig davon, welches Werkzeug genutzt wird, und unabhängig von kommerziellem oder privatem Kontext.',
          '**GPL-3.0 in Pipers aktuellem Repository ist eine reale Einschränkung für Closed-Source-Weiterverbreitung.** Wenn eine Bereitstellung das Modifizieren und Weiterverbreiten von Pipers eigenem Quellcode innerhalb eines Closed-Source-Produkts umfasst, gelten die GPL-3.0-or-later-Bedingungen des aktuellen Repositories — das gab es unter dem ursprünglichen MIT-lizenzierten Repository nicht, daher sollten vor Oktober 2025 getroffene Pläne erneut geprüft werden.',
          '**Die berichtete Präferenz gegenüber ElevenLabs ist eine Herstellerangabe, kein unabhängiger Benchmark.** Das Repository verlinkt die [Podonos](https://www.podonos.com/)-Auswertungen von Resemble AI, darunter Chatterbox-Turbo gegen ElevenLabs Turbo v2.5. PromptQuorum hat sie nicht reproduziert.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativen',
        itemHeadings: true,
        columns: ['Tool', 'Am besten für', 'Lizenz', 'Letztes Update'],
        rows: [
          {
            'Tool': '[XTTS v2](/de/power-local-llm/xtts-v2-review)',
            'Am besten für': 'Sprachübergreifendes Voice-Cloning über 17 Sprachen aus ca. 6 Sekunden Audio',
            'Lizenz': 'CPML (nicht-kommerziell)',
            'Letztes Update': '11.12.2023 ⚠',
          },
          {
            'Tool': '[Coqui-TTS-Toolkit](/de/power-local-llm/coqui-tts-review)',
            'Am besten für': 'Flexibles Multi-Backend-Toolkit (VITS, Tacotron2, XTTS) mit breiter Sprachunterstützung',
            'Lizenz': 'MPL-2.0',
            'Letztes Update': '10.12.2026',
          },
          {
            'Tool': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)',
            'Am besten für': 'Sprache per Style-Diffusion; das LibriTTS-Modell passt sich an neue Sprecher an',
            'Lizenz': 'Code MIT; Modellauflagen',
            'Letztes Update': '10.08.2024 ⚠',
          },
          {
            'Tool': '[Bark](/de/power-local-llm/bark-tts-review)',
            'Am besten für': 'Ausdrucksstarkes, nicht-sprachliches Audio — Lachen, Seufzer, Umgebungsgeräusche',
            'Lizenz': 'MIT',
            'Letztes Update': '19.08.2024 ⚠',
          },
          {
            'Tool': '[ElevenLabs](https://elevenlabs.io)',
            'Am besten für': 'Verwaltete Cloud-API für Teams ohne eigenes Hosting, mit kommerziellem Voice-Cloning',
            'Lizenz': 'Proprietär (kostenpflichtige Cloud-API)',
            'Letztes Update': '—',
          },
          {
            'Tool': '[F5-TTS](https://github.com/SWivid/F5-TTS)',
            'Am besten für': 'Zero-Shot-Voice-Cloning aus einer Referenzaufnahme',
            'Lizenz': 'Code MIT; Modelle CC-BY-NC',
            'Letztes Update': '08.12.2026',
          },
          {
            'Tool': '[Kokoro](https://github.com/hexgrad/kokoro)',
            'Am besten für': 'Kleines 82M-Modell, läuft auf CPU, kein Voice-Cloning',
            'Lizenz': 'Apache-2.0',
            'Letztes Update': '06.08.2025 ⚠',
          },
          {
            'Tool': '[Kitten TTS](https://github.com/KittenML/KittenTTS)',
            'Am besten für': 'Sehr kleine CPU-Modelle; ein 1,7B-Modell kann klonen',
            'Lizenz': 'Apache-2.0; 1,7B: eigene',
            'Letztes Update': '11.12.2026',
          },
        ],
        note: '⚠ = seit mehr als drei Monaten kein Update im Projekt, es ist also möglicherweise nicht mehr gepflegt; vor dem Einsatz prüfen. PromptQuorum hat F5-TTS, Kokoro und Kitten TTS nicht getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist der Hauptunterschied zwischen Piper und Chatterbox TTS?',
            a: 'Piper ist eine leichtgewichtige, reine CPU-Text-zu-Sprache-Engine mit einem festen Satz vortrainierter Stimmen und ohne Cloning-Fähigkeit. Chatterbox ist ein 0,5-Milliarden-Parameter-Modell auf Llama-Basis von Resemble AI, das eine bestimmte Stimme aus einer kurzen Referenzaufnahme klont und am besten mit GPU-Beschleunigung funktioniert. Sie lösen unterschiedliche Aufgaben, statt auf derselben Achse zu konkurrieren.',
          },
          {
            q: 'Kann Piper eine Stimme klonen wie Chatterbox?',
            a: 'Nein. Piper synthetisiert Sprache nur aus vortrainierten Stimmmodellen, die Sie herunterladen und auswählen; es gibt keinen Mechanismus, eine neue Stimme aus einer Referenzaudioprobe zu erzeugen. Für Voice-Cloning nutzen Sie stattdessen Chatterbox oder XTTS v2.',
          },
          {
            q: 'Brauche ich eine GPU, um Chatterbox auszuführen?',
            a: 'Nicht zwingend — Chatterbox unterstützt `device="cpu"` — aber die dokumentierte Niedriglatenz- und Echtzeitleistung setzt GPU-Beschleunigung über `device="cuda"` voraus. Reines CPU-Chatterbox eignet sich für Offline-Stapelverarbeitung, ist aber deutlich langsamer als auf einer GPU. Chatterbox-Nano ist die Variante, die Resemble AI ausdrücklich für die CPU vorsieht.',
          },
          {
            q: 'Benötigt Piper eine GPU?',
            a: 'Nein. Piper ist für Echtzeitbetrieb auf reiner CPU-Hardware ausgelegt, einschließlich eines Raspberry Pi. Optionale CUDA-GPU-Beschleunigung ist über das Paket onnxruntime-gpu für höheren Durchsatz verfügbar, aber nicht erforderlich.',
          },
          {
            q: 'Welche Lizenz nutzt Chatterbox?',
            a: 'Chatterbox ist MIT-lizenziert, laut der LICENSE-Datei im GitHub-Repository resemble-ai/chatterbox — eine freizügige Lizenz, die kommerzielle Nutzung, Modifikation und Weiterverbreitung mit minimalen Auflagen erlaubt.',
          },
          {
            q: 'Welche Lizenz nutzt Piper, und hat sie sich geändert?',
            a: 'Das aktiv gepflegte Repository OHF-Voice/piper1-gpl steht unter GPL-3.0-or-later. Das ursprüngliche Repository rhasspy/piper war MIT-lizenziert, bevor es am 6. Oktober 2025 archiviert wurde, als die aktive Entwicklung zur Open Home Foundation umzog. Prüfen Sie die aktuelle Lizenz, bevor Sie Piper in ein Closed-Source-Produkt einbauen.',
          },
          {
            q: 'Stimmt es, dass Chatterbox in Blindtests besser abschneidet als ElevenLabs?',
            a: 'Das behauptet Resemble AI: Laut [Modellseite](https://www.resemble.ai/learn/models/chatterbox) schneidet Chatterbox in Blindbewertungen durchweg besser ab als ElevenLabs, und das Repository verlinkt Podonos-Berichte zu Chatterbox-Turbo gegen ElevenLabs Turbo v2.5. Es sind Angaben des Herausgebers; PromptQuorum hat sie nicht reproduziert.',
          },
          {
            q: 'Wie viel Referenzaudio benötigt Chatterbox, um eine Stimme zu klonen?',
            a: 'Laut Modellseite von Resemble AI reichen fünf Sekunden; die Beispiele im Repository nutzen 10 Sekunden. Sinnvoll ist eine saubere Aufnahme mit nur einem Sprecher.',
          },
          {
            q: 'Welches Tool sollte ich für einen lokalen Sprachassistenten nutzen?',
            a: 'In fast allen Fällen Piper. Sprachassistenten laufen typischerweise auf bescheidener, reiner CPU-Hardware und benötigen kein Klonen einer bestimmten Person — Pipers Echtzeit-CPU-Leistung und fehlende GPU-Abhängigkeit passen direkt zu diesem Anwendungsfall, und Home Assistant hat es für seine lokale Sprachsteuerung entwickelt.',
          },
          {
            q: 'Kann ich Piper und Chatterbox im selben Projekt zusammen nutzen?',
            a: 'Ja — es gibt keinen technischen Konflikt. Ein verbreitetes Muster ist Piper für schnelle, universelle CPU-only-Narration und Chatterbox gezielt für den Teil der Inhalte, der eine geklonte oder emotional ausdrucksstarke Stimme braucht, wobei die zusätzliche GPU-Anforderung nur dort akzeptiert wird, wo sie tatsächlich benötigt wird.',
          },
          {
            q: 'Wird Chatterbox noch gepflegt?',
            a: 'Nein. Laut [Repository](https://github.com/resemble-ai/chatterbox) ist Chatterbox seit August 2026 eingestellte Forschung, ohne Support, Updates oder Bezahlangebot. Resemble AI [erklärt den Wechsel zur Deepfake-Erkennung](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection). Code und Modelle unter MIT-Lizenz lassen sich weiter herunterladen und nutzen.',
          },
          {
            q: 'Welche Sprachen und Stimmen bietet Piper, zum Beispiel Deutsch oder Französisch?',
            a: 'Pipers [Stimmenliste](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md) umfasst Dutzende Sprachen, darunter Deutsch, Französisch, Spanisch, Japanisch, Koreanisch, Arabisch und Chinesisch. `de_DE-thorsten-medium` steht auf der Liste für kommerzielle Nutzung, die japanische Stimme `hi_fi_captain` und die koreanische `kss` stammen dagegen aus nicht-kommerziellen Datensätzen. PromptQuorum hat diese Stimmen nicht getestet.',
          },
          {
            q: 'Welche Alternativen zu Piper TTS gibt es?',
            a: 'Das hängt vom Bedarf ab. [Kokoro](https://github.com/hexgrad/kokoro) und [Kitten TTS](https://github.com/KittenML/KittenTTS) sind kleine Modelle, die ohne GPU laufen können. [F5-TTS](https://github.com/SWivid/F5-TTS) klont Stimmen, seine vortrainierten Modelle sind aber nicht-kommerziell (CC-BY-NC). [XTTS v2](/de/power-local-llm/xtts-v2-review) klont über 17 Sprachen unter nicht-kommerzieller Lizenz. PromptQuorum hat F5-TTS, Kokoro und Kitten TTS nicht getestet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Piper und Chatterbox sind eigentlich keine Konkurrenten — sie beantworten unterschiedliche Fragen. Lautet die Frage "Wie bekomme ich schnelle, zuverlässige, vollständig lokale Sprachsynthese auf Hardware ohne GPU", ist Piper die gut belegte Antwort: Echtzeit auf einem Raspberry Pi, kein Cloning nötig oder angeboten, und ein einfaches `pip install piper-tts`. Lautet die Frage "Wie bringe ich eine bestimmte Stimme dazu, aus einer kurzen Referenzaufnahme Neues zu sagen", ist Chatterbox genau dafür gebaut, mit MIT-Lizenz, 0,5-Milliarden-Parameter-Llama-Basis und einem Regler für emotionale Betonung — auf Kosten des Wunsches nach einer GPU, um es gut zu machen. Chatterbox\'s berichteter Vorsprung gegenüber ElevenLabs in Blindbewertungen ist wissenswert, aber es ist Resemble AIs eigene Angabe, kein unabhängig verifiziertes Ergebnis — gewichten Sie sie als Marketingbeleg, nicht als feststehende Tatsache. Für die meisten Projekte mit lokalem Sprachassistenten und Embedded-Hardware beginnen Sie mit Piper; greifen Sie zu Chatterbox erst, sobald das Klonen einer bestimmten Stimme eine echte Anforderung ist, und kombinieren Sie diesen Vergleich mit PromptQuorums eigenständigem [Piper-TTS-Test](/de/power-local-llm/piper-tts-review) oder [XTTS-v2-Test](/de/power-local-llm/xtts-v2-review) für einen tieferen Blick auf beide Seiten. Eines ändert die Wahl: Chatterbox ist seit August 2026 eingestellt. Wer für ein neues Projekt Cloning braucht, sollte das gegen eine weiter gepflegte Alternative abwägen und deren Modelllizenz prüfen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[OHF-Voice/piper1-gpl auf GitHub](https://github.com/OHF-Voice/piper1-gpl) — das aktiv gepflegte Piper-Repository: README, Dokumentation, Lizenz, Versionshistorie.',
          '[rhasspy/piper auf GitHub](https://github.com/rhasspy/piper) — das ursprüngliche, heute archivierte Piper-Repository (MIT-Lizenz), archiviert am 6. Oktober 2025.',
          '[resemble-ai/chatterbox auf GitHub](https://github.com/resemble-ai/chatterbox) — Chatterbox\'s offizielles Repository: README, Lizenz, Installations- und Nutzungsdokumentation.',
          '[Resemble AI: Chatterbox-Modellseite](https://www.resemble.ai/learn/models/chatterbox) — Angaben zum Cloning aus fünf Sekunden und zu ElevenLabs.',
          '[Piper TTS Review](/de/power-local-llm/piper-tts-review) — PromptQuorums eigenständiger Test von Piper, einschließlich der Lizenzwechsel-Historie von 2025.',
          '[Resemble AI: Warum das Unternehmen auf Deepfake-Erkennung setzt](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection) — Erklärung zum Ausstieg aus Voice-AI-Produkten.',
          '[Piper: Stimmenlizenzen](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) und [Liste für kommerzielle Nutzung](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — Bedingungen je Stimme.',
          '[Home Assistant: lokaler Sprachassistent](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Piper auf dem Raspberry Pi 4.',
          '[F5-TTS](https://github.com/SWivid/F5-TTS), [Kokoro](https://github.com/hexgrad/kokoro) und [Kitten TTS](https://github.com/KittenML/KittenTTS) auf GitHub — Lizenzen und Update-Daten.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Piper TTS Review](/de/power-local-llm/piper-tts-review) — die vollständige Geschichte, Installationsanleitung und Lizenz-Deep-Dive für Piper.',
          '[XTTS v2 Review](/de/power-local-llm/xtts-v2-review) — ein weiteres Zero-Shot-Voice-Cloning-Modell mit nicht-kommerzieller Lizenz, verglichen für Leser mit Bedarf an sprachübergreifendem Cloning.',
          '[Local TTS & Voice Cloning Licenses: Piper, XTTS v2, F5-TTS und Coqui](/de/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — der Lizenz-Deep-Dive über lokale TTS-Engines hinweg.',
          '[ElevenLabs vs. Piper vs. XTTS v2](/de/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — der Cloud-vs.-lokal-Vergleich für Leser, die entscheiden, ob sie überhaupt selbst hosten wollen.',
          '[Build a Fully Offline Voice Assistant in 2026](/de/power-local-llm/build-local-voice-assistant-2026) — Piper mit einem lokalen LLM und einer Spracherkennungs-Engine zu einer vollständigen Sprachpipeline verbinden.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper vs. Chatterbox TTS (2026): Schnelle lokale Sprache oder Voice-Cloning?',
      description:
        'Piper vs. Chatterbox TTS im Vergleich: Piper synthetisiert lokal auf einem Raspberry-Pi-CPU mit festen Stimmen, Chatterbox klont eine Stimme aus einer kurzen Aufnahme auf der GPU. Echte Befehle, aktuelle Lizenzen, klare Empfehlung.',
      url: 'https://www.promptquorum.com/de/power-local-llm/piper-vs-chatterbox-tts',
      inLanguage: 'de',
      datePublished: '2026-09-11',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Entwickler, die lokale, selbst gehostete Text-zu-Sprache-Tools evaluieren' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Chatterbox' },
        { '@type': 'Thing', name: 'Text-zu-Sprache' },
        { '@type': 'Thing', name: 'Voice-Cloning' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/de/power-local-llm/piper-vs-chatterbox-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.promptquorum.com/de' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/de/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper vs. Chatterbox TTS (2026)', item: 'https://www.promptquorum.com/de/power-local-llm/piper-vs-chatterbox-tts' },
      ],
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-chatterbox-tts-hero-fr.webp',
    title: 'Piper vs Chatterbox TTS (2026) : parole locale rapide ou clonage vocal ?',
    seoTitle: 'Piper vs Chatterbox TTS : comparatif 2026',
    intro:
      'Piper et Chatterbox sont deux moteurs de synthèse vocale open source gratuits, mais ils répondent à des besoins différents. [Piper](/fr/power-local-llm/piper-tts-review), aujourd\'hui maintenu par l\'[Open Home Foundation](https://www.openhomefoundation.org/) sur [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), est un moteur TTS neuronal léger conçu pour fonctionner en temps réel sur du matériel CPU uniquement, y compris un Raspberry Pi, avec un ensemble fixe de voix préentraînées. [Chatterbox](https://github.com/resemble-ai/chatterbox), publié par [Resemble AI](https://www.resemble.ai/), est un modèle de 0,5 milliard de paramètres à base Llama conçu pour le clonage vocal zero-shot à partir d\'un court extrait de référence, avec un réglage d\'exagération pour l\'intensité émotionnelle, idéalement exécuté sur GPU. Ce comparatif détaille les commandes d\'installation réelles, les licences actuelles, les exigences matérielles et lequel choisir selon le projet. Remarque : Chatterbox n\'est plus maintenu. Selon son [dépôt](https://github.com/resemble-ai/chatterbox), c\'est un projet de recherche arrêté depuis août 2026 ; le code reste public sous licence MIT.',
    metaDescription:
      'Piper vs Chatterbox TTS : Piper synthétise localement sur un Raspberry Pi (CPU) avec des voix fixes ; Chatterbox clone une voix à partir d\'un court extrait sur GPU. Commandes réelles, licences actuelles, et lequel choisir.',
    twitterDescription:
      'Piper vs Chatterbox TTS 2026 : un moteur CPU ultraléger qui tourne sur Raspberry Pi contre un modèle de clonage vocal gourmand en GPU signé Resemble AI. Commandes réelles, licences actuelles (GPL-3.0 vs MIT), et le bon choix selon votre projet.',
    audience:
      'Développeurs qui construisent des assistants vocaux locaux, des pipelines de doublage/narration ou des applications hors ligne et doivent choisir entre synthèse rapide à voix fixe et clonage vocal zero-shot.',
    readTime: '12 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Chatterbox TTS',
    targetKeywords: [
      'piper vs chatterbox tts',
      'chatterbox tts',
      'piper tts',
      'chatterbox vs piper',
      'comparatif tts local',
      'licence chatterbox tts',
      'licence piper tts',
      'meilleur tts local clonage vocal',
    ],
    current_models_mentioned: ['Piper 1.9.1', 'Chatterbox', 'Chatterbox Multilingual V3', 'Chatterbox-Turbo', 'Chatterbox-Nano', 'F5-TTS', 'Kokoro', 'Kitten TTS'],
    current_hardware_mentioned: ['CPU', 'Raspberry Pi', 'GPU NVIDIA (CUDA)'],
    leadAnswerBlock:
      '**Utilisez Piper si vous avez besoin d\'une synthèse vocale locale rapide sur du matériel CPU uniquement avec un ensemble fixe de voix préentraînées ; utilisez Chatterbox si vous devez cloner une voix précise à partir d\'un court extrait de référence et disposez d\'un GPU.** Piper (`pip install piper-tts`) tourne en temps réel sur un Raspberry Pi et est actuellement sous licence [GPL-3.0-or-later](https://github.com/OHF-Voice/piper1-gpl) au sein de l\'Open Home Foundation. Chatterbox (`pip install chatterbox-tts`) est un modèle de 0,5 milliard de paramètres à base Llama signé Resemble AI, [sous licence MIT](https://github.com/resemble-ai/chatterbox), qui clone une voix à partir d\'environ 5 à 10 secondes d\'audio de référence et ajoute un réglage d\'exagération pour l\'intensité émotionnelle, l\'accélération GPU étant recommandée pour un usage en temps réel. **Attention : Chatterbox est arrêté.** Resemble AI indique qu\'il n\'y a plus ni support ni mises à jour depuis août 2026 ; la dernière modification du code date du 21 juillet 2026. Piper est toujours publié (version 1.9.1, 11 décembre 2026).',
    quickAnswerTop: {
      question: 'Dois-je utiliser Piper ou Chatterbox pour la synthèse vocale locale ?',
      answer:
        'Utilisez Piper si votre priorité est la rapidité et la faible consommation de ressources sur du matériel sans GPU — il tourne en temps réel sur un Raspberry Pi, ne propose aucun clonage vocal et utilise un ensemble fixe de voix préentraînées par langue. Utilisez plutôt Chatterbox si vous devez cloner la voix d\'une personne précise à partir d\'un court extrait de référence et pouvez l\'exécuter sur GPU : il génère des clones vocaux zero-shot à partir d\'environ 5 à 10 secondes d\'audio de référence et inclut un réglage d\'exagération pour l\'intensité émotionnelle, au prix d\'un calcul nettement supérieur à Piper. Piper est actuellement sous licence GPL-3.0-or-later (un changement par rapport à sa licence MIT d\'origine, depuis que le développement a rejoint l\'Open Home Foundation en 2025) ; Chatterbox est sous licence MIT. Aucun des deux outils ne remplace directement l\'autre — Piper ne peut absolument pas cloner de voix, et Chatterbox n\'est pas conçu pour un déploiement embarqué en temps réel sur CPU seul comme l\'est Piper. À noter : Chatterbox est arrêté depuis août 2026 et ne recevra plus de mises à jour.',
      bullets: [
        'Piper : voix préentraînées fixes, aucun clonage, temps réel sur CPU (compatible Raspberry Pi), actuellement GPL-3.0-or-later.',
        'Chatterbox : clonage vocal zero-shot à partir d\'environ 5 à 10 secondes d\'audio de référence, base Llama à 0,5 milliard de paramètres, sous licence MIT.',
        'Chatterbox ajoute un paramètre d\'exagération pour contrôler l\'intensité émotionnelle ; Piper n\'a aucun contrôle émotionnel.',
        'Chatterbox fonctionne mieux sur GPU (`device="cuda"`) pour une génération en temps réel ; Piper ne nécessite aucun GPU.',
        'Resemble AI, éditeur de Chatterbox, rapporte une préférence d\'évaluateurs en aveugle par rapport à ElevenLabs via une plateforme tierce — une affirmation publiée par l\'éditeur, non vérifiée indépendamment par PromptQuorum.',
        'Les deux sont gratuits, sans palier payant pour le logiciel lui-même.',
        'Chatterbox est une recherche arrêtée depuis août 2026 (ni mises à jour ni support) ; Piper 1.9.1 est sorti le 11 décembre 2026.',
      ],
      updatedDate: '2026-12-13',
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Ce que fait réellement chaque outil', anchor: 'what-they-do' },
      { label: 'Comparatif côte à côte', anchor: 'comparison' },
      { label: 'Exemples d\'utilisation réels', anchor: 'usage-examples' },
      { label: 'Licence et coût matériel', anchor: 'license-cost' },
      { label: 'Qui devrait utiliser quoi', anchor: 'who-should-use' },
      { label: 'Ce pour quoi aucun des deux n\'est adapté', anchor: 'limitations' },
      { label: 'Alternatives', anchor: 'alternatives' },
      { label: 'Questions fréquemment posées', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Pour aller plus loin', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper est un moteur de synthèse vocale neuronal léger, CPU uniquement, à voix préentraînées fixes et sans clonage, actuellement sous GPL-3.0-or-later ; Chatterbox est un modèle de 0,5 milliard de paramètres à base Llama, sous licence MIT, signé Resemble AI, qui clone une voix à partir d\'un court extrait de référence et fonctionne mieux sur GPU.',
          },
          {
            type: 'plain-terms',
            text: 'Piper est l\'outil qui lit du texte à voix haute rapidement sur presque n\'importe quel ordinateur, avec des voix déjà enregistrées et entraînées par quelqu\'un d\'autre. Chatterbox est l\'outil capable de copier la voix d\'une personne précise à partir d\'un court enregistrement, puis de prononcer de nouvelles phrases avec cette voix — mais il lui faut une carte graphique plus puissante pour le faire rapidement.',
          },
        ],
        items: [
          'Piper : aucun clonage vocal, voix fixes par langue, temps réel sur CPU (compatible Raspberry Pi), licence GPL-3.0-or-later.',
          'Chatterbox : clonage vocal zero-shot à partir d\'environ 5 à 10 secondes d\'audio, base Llama à 0,5 milliard de paramètres, licence MIT, GPU recommandé.',
          'Chatterbox inclut un réglage d\'exagération pour l\'intensité émotionnelle ; Piper n\'a aucun contrôle émotionnel.',
          'Resemble AI rapporte une préférence en aveugle pour Chatterbox par rapport à ElevenLabs — une affirmation de l\'éditeur du modèle, pas une conclusion de PromptQuorum.',
          'Les deux projets sont des logiciels open source gratuits, sans frais de licence.',
          'Le choix se fait selon le matériel et le besoin de clonage, pas selon une supériorité abstraite — ils résolvent des problèmes différents.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Chatterbox n\'est plus maintenu. Le [dépôt officiel](https://github.com/resemble-ai/chatterbox) indique que depuis août 2026 il s\'agit d\'une recherche arrêtée, sans support, mises à jour ni offre payante ; la dernière modification du code date du 21 juillet 2026. Vérifiez ce point avant de construire dessus. La dernière version de Piper, 1.9.1, date du 11 décembre 2026.',
          },
          {
            type: 'note',
            text: 'La licence de Piper est passée de MIT à GPL-3.0-or-later en 2025 lorsque le développement actif a rejoint l\'Open Home Foundation. Si vous avez évalué Piper avant cela en supposant une licence MIT, vérifiez avant de l\'intégrer dans un produit fermé — voir la section Licence et coût matériel ci-dessous.',
          },
        ],
      },
      whatTheyDo: {
        id: 'what-they-do',
        title: 'Ce que fait réellement chaque outil',
        content: [
          '**Piper et Chatterbox convertissent tous deux du texte en audio parlé, mais avec des architectures fondamentalement différentes et pour des besoins différents.** Piper est optimisé pour la rapidité et la faible consommation de ressources avec un catalogue de voix fixe ; Chatterbox est optimisé pour cloner une voix précise à la demande.',
        ],
        items: [
          '**Piper : synthèse rapide, à voix fixe, orientée CPU.** Piper convertit le texte en phonèmes via [espeak-ng](https://github.com/espeak-ng/espeak-ng), puis synthétise une forme d\'onde à partir de ces phonèmes avec un modèle de type VITS exporté vers [ONNX Runtime](https://onnxruntime.ai/), ce qui le rend assez rapide pour tourner en temps réel sur un Raspberry Pi. Chaque voix est un modèle entraîné séparément, téléchargeable — il n\'existe aucun mécanisme pour générer une nouvelle voix à partir d\'un échantillon.',
          '**Chatterbox : clonage vocal zero-shot sur une base Llama.** Le modèle Chatterbox d\'origine compte 0,5 milliard de paramètres. La [page du modèle](https://www.resemble.ai/learn/models/chatterbox) de Resemble AI indique qu\'il clone une voix à partir de cinq secondes d\'audio, et les exemples du dépôt utilisent un extrait de 10 secondes ; aucun entraînement n\'est nécessaire.',
          '**Réglage d\'exagération (Chatterbox uniquement).** Chatterbox expose un paramètre `exaggeration` (valeur par défaut 0,5) qui ajuste l\'intensité émotionnelle de la parole générée ; la documentation du projet précise qu\'augmenter ce paramètre tend à accélérer le débit, et qu\'abaisser le paramètre `cfg` (classifier-free guidance) peut compenser avec un débit plus lent et plus posé.',
          '**La famille Chatterbox.** Le dépôt liste aussi Chatterbox-Turbo (350M, anglais), Chatterbox-Nano (110M, anglais, présenté par Resemble AI comme 3 fois plus rapide que le temps réel sur 8 cœurs CPU) et Multilingual V3 (500M, 23 langues et plus). Turbo ignore les réglages `exaggeration` et `cfg`. Le paquet 0.1.7 sur [PyPI](https://pypi.org/project/chatterbox-tts/) (mars 2026) est antérieur à V3 et Nano : installez depuis les sources pour ceux-ci. PromptQuorum ne les a pas testés.',
          '**Filigrane neuronal (Chatterbox uniquement).** Chaque clip audio généré par Chatterbox inclut un [filigrane Perth](https://github.com/resemble-ai/chatterbox) imperceptible, conçu par Resemble AI pour résister à la compression MP3 et aux montages audio courants, destiné à rendre la parole générée par IA identifiable a posteriori.',
          '**Piper n\'offre ni clonage, ni contrôle émotionnel, ni filigrane** — c\'est un outil volontairement plus étroit, qui échange ces capacités contre de la rapidité CPU uniquement et une empreinte de ressources bien plus légère.',
        ],
        note: 'Piper et Chatterbox ne sont pas interchangeables — voir les sections Comparatif côte à côte et Qui devrait utiliser quoi ci-dessous pour les arbitrages concrets.',
      },
      comparison: {
        id: 'comparison',
        title: 'Comparatif côte à côte',
        content: [
          '**Piper l\'emporte sur la rapidité et le coût matériel ; Chatterbox l\'emporte sur le clonage vocal et l\'expressivité.** Aucun des deux n\'est une amélioration stricte de l\'autre — le tableau ci-dessous liste les différences concrètes qui doivent guider votre choix.',
        ],
        itemHeadings: true,
        columns: ['Critère', 'Piper', 'Chatterbox'],
        rows: [
          {
            'Critère': 'Usage principal',
            'Piper': 'Parole en temps réel sur CPU seul / matériel embarqué',
            'Chatterbox': 'Clonage vocal zero-shot et narration expressive',
          },
          {
            'Critère': 'Clonage vocal',
            'Piper': 'Non — voix préentraînées fixes uniquement',
            'Chatterbox': 'Oui — à partir d\'environ 5-10 secondes d\'audio',
          },
          {
            'Critère': 'Contrôle émotionnel',
            'Piper': 'Aucun',
            'Chatterbox': 'Oui — paramètre `exaggeration`',
          },
          {
            'Critère': 'Architecture',
            'Piper': 'Type VITS, ONNX Runtime, phonèmes espeak-ng',
            'Chatterbox': 'Base Llama à 0,5 milliard de paramètres',
          },
          {
            'Critère': 'Matériel',
            'Piper': 'CPU (compatible Raspberry Pi) ; CUDA en option',
            'Chatterbox': 'GPU recommandé ; Nano tourne sur CPU (éditeur)',
          },
          {
            'Critère': 'Licence actuelle',
            'Piper': 'GPL-3.0-or-later',
            'Chatterbox': 'MIT',
          },
          {
            'Critère': 'Éditeur / mainteneur',
            'Piper': 'Open Home Foundation',
            'Chatterbox': 'Resemble AI',
          },
          {
            'Critère': 'Filigrane',
            'Piper': 'Aucun',
            'Chatterbox': 'Oui — filigrane neuronal Perth',
          },
          {
            'Critère': 'État du projet',
            'Piper': 'Actif : 1.9.1 (11 décembre 2026)',
            'Chatterbox': 'Arrêté depuis août 2026',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Exemples d\'utilisation réels',
        content: [
          'Ces commandes proviennent de la CLI et de l\'API Python documentées de chaque projet.',
        ],
        codeBlock: `# ── Piper : installation et synthèse sur CPU ───────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-joe-medium
python3 -m piper_tts -m en_US-joe-medium -f test.wav -- "This is a test."

# API Python de Piper
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-joe-medium.onnx")
with open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Hello from Piper.", wav_file)

# ── Chatterbox : installation et clonage d'une voix ─────────────────────
pip install chatterbox-tts

import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

device = "cuda"  # GPU recommandé ; "cpu" fonctionne aussi, bien plus lent
model = ChatterboxTTS.from_pretrained(device=device)

# Génération avec la voix par défaut du modèle
wav = model.generate("This is a test.")
ta.save("output.wav", wav, model.sr)

# Clone zero-shot à partir d'un court extrait de référence, avec un réglage d'exagération
AUDIO_PROMPT_PATH = "reference_voice.wav"
wav = model.generate(
    "This is the cloned voice speaking a new sentence.",
    audio_prompt_path=AUDIO_PROMPT_PATH,
    exaggeration=0.6,
)
ta.save("output_cloned.wav", wav, model.sr)`,
        codeLanguage: 'python',
        note: 'Ces deux commandes proviennent du README de chaque projet — vérifiez la [documentation actuelle d\'OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) et celle de [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) avant tout déploiement, les paramètres et valeurs par défaut pouvant changer entre versions. Depuis Piper 1.9.0, le paquet Python s\'appelle `piper_tts` ; l\'ancien nom `piper` est déprécié. L\'exemple utilise `en_US-joe-medium`, qui figure sur la [liste d\'usage commercial](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) de Piper.',
        items: [
          '**Piper ne nécessite aucune configuration GPU** — `pip install piper-tts` installe automatiquement sa dépendance CPU ONNX Runtime.',
          '**Chatterbox fonctionne sur CPU** (`device="cpu"`), mais la génération en temps réel et la faible latence documentée supposent une accélération GPU.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'Licence et coût matériel',
        content: [
          '**Le dépôt actuellement maintenu de Piper, [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), est sous licence GPL-3.0-or-later.** Il s\'agit d\'un changement par rapport au dépôt d\'origine [rhasspy/piper](https://github.com/rhasspy/piper), qui était sous licence MIT avant d\'être archivé (passé en lecture seule) le 6 octobre 2025. GPL-3.0 est copyleft : utiliser Piper comme outil externe (CLI, paquet Python, ou serveur web appelé comme processus séparé) ne place généralement pas votre propre application sous GPL, mais distribuer une version modifiée du code source de Piper impose de publier ces modifications sous la même licence. Ceci n\'est pas un conseil juridique — consultez un avocat avant tout déploiement commercial qui modifie et redistribue le code source de Piper.',
          '**Chatterbox est sous licence MIT**, confirmé via le fichier `LICENSE` dans [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) sur GitHub — une licence permissive qui autorise l\'usage commercial, la modification et la redistribution avec des conditions minimales (conserver l\'avis de copyright et le texte de la licence).',
          '**Le coût matériel est le vrai facteur différenciant, pas les frais de licence — les deux projets sont des logiciels gratuits.** Piper tourne en temps réel sur du matériel CPU aussi modeste qu\'un Raspberry Pi, donc son coût effectif est proche de zéro au-delà de l\'appareil déjà possédé. Les performances à faible latence documentées de Chatterbox supposent une accélération GPU (`device="cuda"`) ; bien l\'exploiter implique généralement de prévoir un GPU compatible CUDA, qu\'il s\'agisse d\'une carte NVIDIA grand public ou d\'une instance GPU cloud louée, l\'inférence CPU seule étant nettement plus lente. Selon Resemble AI, le modèle plus petit Chatterbox-Nano fonctionne sur CPU ; PromptQuorum ne l\'a pas testé.',
        ],
        faqs: [
          {
            q: 'Les voix Piper sont-elles libres pour un usage commercial ?',
            a: 'Pas toutes. La licence GPL-3.0-or-later couvre le moteur, pas les modèles de voix : chaque voix a sa propre [MODEL_CARD](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md). Les voix dérivées de la base Lessac, dont `en_US-lessac-medium`, reposent sur un corpus qui exclut l\'usage commercial. Le projet tient une [liste des voix dont toute la chaîne d\'entraînement autorise l\'usage commercial](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md). Ceci n\'est pas un conseil juridique.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Qui devrait utiliser quoi',
        content: [
          '**Utilisez Piper si votre projet tourne sur du matériel CPU seul ou embarqué et n\'a pas besoin de clonage vocal.** Utilisez Chatterbox si vous devez cloner une voix précise à partir d\'un court extrait de référence et pouvez l\'exécuter sur GPU. La décision repose sur ces deux contraintes, pas sur une préférence générale de qualité.',
        ],
        items: [
          '**Assistants vocaux et appareils embarqués → Piper.** Des performances en temps réel sur un Raspberry Pi ou du matériel basse consommation similaire, sans dépendance GPU, c\'est exactement ce pour quoi Piper est conçu — et [Home Assistant](https://www.home-assistant.io/) l\'a développé pour sa commande vocale locale.',
          '**Outils d\'accessibilité et lecteurs d\'écran → Piper.** Des voix fixes et fiables et une faible latence sur du matériel modeste comptent ici davantage que l\'expressivité ou le clonage.',
          '**Narration de livres audio ou doublage avec une voix précise → Chatterbox.** Le clonage zero-shot à partir d\'un court extrait de référence, combiné au réglage d\'exagération pour le rythme et l\'interprétation, convient à un travail de narration nécessitant une voix cohérente et reconnaissable.',
          '**Produits vocaux personnalisés ou de marque → Chatterbox.** Si la proposition de valeur du produit repose sur une voix clonée précise — un narrateur, une mascotte de marque, un assistant personnel avec une persona choisie —, Piper en est totalement incapable ; Chatterbox est conçu pour cela.',
          '**Parcs de serveurs CPU seuls à budget serré, traitant un volume d\'appels élevé → Piper.** La faible consommation de ressources de Piper s\'échelonne plus prévisiblement sur de nombreuses instances CPU seules simultanées qu\'un modèle dépendant d\'un GPU.',
          '**En cas de doute, commencez par Piper.** Il n\'a aucune dépendance GPU, s\'installe en une seule commande `pip install piper-tts`, et couvre le cas courant de « lire ce texte à voix haute » sans aucune exigence de clonage. Ne passez à Chatterbox que lorsqu\'un projet exige réellement de cloner une voix précise.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Ce pour quoi aucun des deux n\'est adapté',
        content: [
          'Les deux outils ont de vraies limites en dehors de leurs objectifs de conception principaux.',
        ],
        items: [
          '**Piper ne peut absolument pas cloner une voix à partir d\'un échantillon.** Si une partie du besoin implique de reproduire la voix d\'une personne précise à partir d\'un audio de référence, Piper est le mauvais outil quelles que soient les contraintes matérielles — utilisez plutôt Chatterbox ou [XTTS v2](/fr/power-local-llm/xtts-v2-review).',
          '**Chatterbox sur matériel CPU seul ne convient pas bien au temps réel.** Il fonctionne sur CPU (`device="cpu"`), mais ses performances à faible latence documentées supposent une accélération GPU ; considérez Chatterbox en CPU seul comme adapté à la génération par lots hors ligne, pas à la parole interactive en temps réel. L\'exception est Chatterbox-Nano, que Resemble AI présente comme utilisable sur CPU.',
          '**Aucun des deux outils ne traite le consentement au clonage de la voix d\'une personne réelle.** Cloner ou synthétiser la voix d\'une personne réelle et identifiable sans son consentement soulève des questions de consentement, de droit à l\'image et potentiellement de fraude ou d\'usurpation d\'identité, qui existent indépendamment de la licence logicielle des deux projets — cela s\'applique quel que soit l\'outil utilisé, et quel que soit le contexte commercial ou personnel.',
          '**La licence GPL-3.0 du dépôt actuel de Piper est une contrainte réelle pour une redistribution en source fermée.** Si un déploiement implique de modifier et de redistribuer le code source de Piper à l\'intérieur d\'un produit fermé, les termes GPL-3.0-or-later du dépôt actuel s\'appliquent — ce qui n\'existait pas sous le dépôt d\'origine sous licence MIT, donc les plans établis avant octobre 2025 doivent être revérifiés.',
          '**La préférence annoncée face à ElevenLabs est une affirmation de l\'éditeur, pas un test indépendant.** Le dépôt renvoie aux évaluations [Podonos](https://www.podonos.com/) de Resemble AI, dont Chatterbox-Turbo contre ElevenLabs Turbo v2.5. PromptQuorum ne les a pas reproduites.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternatives',
        itemHeadings: true,
        columns: ['Outil', 'Idéal pour', 'Licence', 'Mise à jour'],
        rows: [
          {
            'Outil': '[XTTS v2](/fr/power-local-llm/xtts-v2-review)',
            'Idéal pour': 'Clonage vocal multilingue sur 17 langues à partir d\'environ 6 secondes d\'audio',
            'Licence': 'CPML (non commercial)',
            'Mise à jour': '11/12/2023 ⚠',
          },
          {
            'Outil': '[Boîte à outils Coqui TTS](/fr/power-local-llm/coqui-tts-review)',
            'Idéal pour': 'Boîte à outils multi-moteurs flexible (VITS, Tacotron2, XTTS) avec large support linguistique',
            'Licence': 'MPL-2.0',
            'Mise à jour': '10/12/2026',
          },
          {
            'Outil': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)',
            'Idéal pour': 'Synthèse par diffusion de style ; le modèle LibriTTS s\'adapte à un nouveau locuteur',
            'Licence': 'Code MIT ; conditions',
            'Mise à jour': '10/08/2024 ⚠',
          },
          {
            'Outil': '[Bark](/fr/power-local-llm/bark-tts-review)',
            'Idéal pour': 'Audio expressif non vocal — rires, soupirs, sons d\'ambiance',
            'Licence': 'MIT',
            'Mise à jour': '19/08/2024 ⚠',
          },
          {
            'Outil': '[ElevenLabs](https://elevenlabs.io)',
            'Idéal pour': 'API cloud gérée pour les équipes préférant ne pas s\'auto-héberger, avec clonage vocal commercial',
            'Licence': 'Propriétaire (API cloud payante)',
            'Mise à jour': '—',
          },
          {
            'Outil': '[F5-TTS](https://github.com/SWivid/F5-TTS)',
            'Idéal pour': 'Clonage vocal zero-shot à partir d\'un extrait',
            'Licence': 'Code MIT ; modèles CC-BY-NC',
            'Mise à jour': '08/12/2026',
          },
          {
            'Outil': '[Kokoro](https://github.com/hexgrad/kokoro)',
            'Idéal pour': 'Petit modèle 82M, tourne sur CPU, sans clonage',
            'Licence': 'Apache-2.0',
            'Mise à jour': '06/08/2025 ⚠',
          },
          {
            'Outil': '[Kitten TTS](https://github.com/KittenML/KittenTTS)',
            'Idéal pour': 'Très petits modèles CPU ; un modèle 1,7B clone',
            'Licence': 'Apache-2.0 ; 1,7B : propre',
            'Mise à jour': '11/12/2026',
          },
        ],
        note: '⚠ = aucune mise à jour du projet depuis plus de trois mois, il n\'est peut-être plus maintenu ; vérifiez avant de vous y fier. PromptQuorum n\'a testé ni F5-TTS, ni Kokoro, ni Kitten TTS.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Quelle est la principale différence entre Piper et Chatterbox TTS ?',
            a: 'Piper est un moteur de synthèse vocale léger, CPU uniquement, avec un ensemble fixe de voix préentraînées et aucune capacité de clonage. Chatterbox est un modèle de 0,5 milliard de paramètres à base Llama signé Resemble AI, qui clone une voix précise à partir d\'un court extrait de référence et fonctionne mieux avec une accélération GPU. Ils résolvent des problèmes différents plutôt que de rivaliser sur le même axe.',
          },
          {
            q: 'Piper peut-il cloner une voix comme Chatterbox ?',
            a: 'Non. Piper synthétise la parole uniquement à partir de modèles de voix préentraînés que vous téléchargez et sélectionnez ; il n\'a aucun mécanisme pour générer une nouvelle voix à partir d\'un échantillon audio de référence. Pour le clonage vocal, utilisez plutôt Chatterbox ou XTTS v2.',
          },
          {
            q: 'Ai-je besoin d\'un GPU pour exécuter Chatterbox ?',
            a: 'Pas strictement — Chatterbox prend en charge `device="cpu"` — mais ses performances à faible latence et en temps réel documentées supposent une accélération GPU via `device="cuda"`. Chatterbox en CPU seul reste viable pour la génération par lots hors ligne, mais nettement plus lent que sur GPU. Chatterbox-Nano est la variante que Resemble AI destine au CPU.',
          },
          {
            q: 'Piper nécessite-t-il un GPU ?',
            a: 'Non. Piper est conçu pour tourner en temps réel sur du matériel CPU uniquement, y compris un Raspberry Pi. Une accélération GPU CUDA optionnelle est disponible via le paquet onnxruntime-gpu pour un débit supérieur, mais elle n\'est pas requise.',
          },
          {
            q: 'Quelle licence utilise Chatterbox ?',
            a: 'Chatterbox est sous licence MIT, selon le fichier LICENSE du dépôt GitHub resemble-ai/chatterbox — une licence permissive qui autorise l\'usage commercial, la modification et la redistribution avec des conditions minimales.',
          },
          {
            q: 'Quelle licence utilise Piper, et a-t-elle changé ?',
            a: 'Le dépôt activement maintenu OHF-Voice/piper1-gpl est sous licence GPL-3.0-or-later. Le dépôt d\'origine rhasspy/piper était sous licence MIT avant d\'être archivé le 6 octobre 2025, lorsque le développement actif a rejoint l\'Open Home Foundation. Vérifiez la licence actuelle avant d\'intégrer Piper dans un produit fermé.',
          },
          {
            q: 'Est-il vrai que Chatterbox bat ElevenLabs dans des tests en aveugle ?',
            a: 'C\'est ce qu\'affirme Resemble AI : sa [page du modèle](https://www.resemble.ai/learn/models/chatterbox) indique que Chatterbox surpasse régulièrement ElevenLabs en évaluation à l\'aveugle, et le dépôt renvoie à des rapports Podonos de Chatterbox-Turbo contre ElevenLabs Turbo v2.5. Ce sont des affirmations de l\'éditeur ; PromptQuorum ne les a pas reproduites.',
          },
          {
            q: 'Combien d\'audio de référence faut-il à Chatterbox pour cloner une voix ?',
            a: 'La page du modèle de Resemble AI indique cinq secondes ; les exemples du dépôt utilisent un extrait de 10 secondes. Mieux vaut un enregistrement propre avec un seul locuteur.',
          },
          {
            q: 'Lequel utiliser pour un assistant vocal local ?',
            a: 'Piper, dans presque tous les cas. Les assistants vocaux tournent généralement sur du matériel CPU seul modeste et n\'ont pas besoin de cloner la voix d\'une personne précise — les performances CPU en temps réel de Piper et l\'absence de dépendance GPU correspondent directement à ce cas d\'usage, et Home Assistant l\'a développé pour sa commande vocale locale.',
          },
          {
            q: 'Puis-je utiliser Piper et Chatterbox ensemble dans le même projet ?',
            a: 'Oui — il n\'y a aucun conflit technique. Un schéma courant consiste à utiliser Piper pour une narration rapide et générique en CPU seul, et Chatterbox spécifiquement pour la partie du contenu nécessitant une voix clonée ou émotionnellement expressive, en n\'acceptant l\'exigence GPU supplémentaire que là où elle est réellement nécessaire.',
          },
          {
            q: 'Chatterbox est-il toujours maintenu ?',
            a: 'Non. Selon le [dépôt](https://github.com/resemble-ai/chatterbox), Chatterbox est une recherche arrêtée depuis août 2026, sans support, mises à jour ni offre payante. Resemble AI [explique s\'être tourné vers la détection de deepfakes](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection). Le code et les modèles sous licence MIT restent téléchargeables et utilisables.',
          },
          {
            q: 'Quelles langues et voix Piper propose-t-il, par exemple en français ?',
            a: 'La [liste des voix](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md) de Piper couvre des dizaines de langues, dont le français, l\'allemand, l\'espagnol, le japonais, le coréen, l\'arabe et le chinois. Les voix françaises incluent `siwis`, `tom`, `upmc`, `mls` et `gilles` ; `fr_FR-siwis-medium` figure sur la liste d\'usage commercial, tandis que la voix japonaise `hi_fi_captain` et la voix coréenne `kss` viennent de jeux de données non commerciaux. PromptQuorum n\'a pas testé ces voix.',
          },
          {
            q: 'Quelles sont les alternatives à Piper TTS ?',
            a: 'Cela dépend du besoin. [Kokoro](https://github.com/hexgrad/kokoro) et [Kitten TTS](https://github.com/KittenML/KittenTTS) sont de petits modèles qui peuvent tourner sans GPU. [F5-TTS](https://github.com/SWivid/F5-TTS) clone des voix, mais ses modèles préentraînés sont non commerciaux (CC-BY-NC). [XTTS v2](/fr/power-local-llm/xtts-v2-review) clone sur 17 langues sous licence non commerciale. PromptQuorum n\'a testé ni F5-TTS, ni Kokoro, ni Kitten TTS.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Piper et Chatterbox ne sont pas vraiment concurrents — ils répondent à des questions différentes. Si la question est « comment obtenir une synthèse vocale locale rapide, fiable et entièrement sur site, sur du matériel sans GPU », Piper est la réponse bien établie : temps réel sur un Raspberry Pi, aucun clonage nécessaire ni proposé, et un simple `pip install piper-tts`. Si la question est « comment faire dire de nouvelles choses à une voix précise à partir d\'un court extrait de référence », Chatterbox est conçu exactement pour cela, avec une licence MIT, une base Llama de 0,5 milliard de paramètres, et un réglage d\'exagération pour l\'interprétation émotionnelle — au prix de vouloir un GPU pour bien le faire. L\'avantage rapporté de Chatterbox par rapport à ElevenLabs dans des évaluations en aveugle mérite d\'être connu, mais c\'est l\'affirmation propre de Resemble AI, pas un résultat vérifié de manière indépendante — pesez-le comme un argument marketing, pas comme un fait établi. Pour la plupart des projets d\'assistant vocal local et de matériel embarqué, commencez par Piper ; passez à Chatterbox seulement lorsque le clonage d\'une voix précise devient un besoin réel, et associez ce comparatif au [test Piper TTS](/fr/power-local-llm/piper-tts-review) ou au [test XTTS v2](/fr/power-local-llm/xtts-v2-review) dédiés de PromptQuorum pour un regard plus approfondi sur chaque option. Un élément change le choix : Chatterbox est arrêté depuis août 2026. Pour un nouveau projet nécessitant le clonage, comparez avec une alternative encore mise à jour et vérifiez la licence de son modèle.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[OHF-Voice/piper1-gpl sur GitHub](https://github.com/OHF-Voice/piper1-gpl) — le dépôt Piper activement maintenu : README, documentation, licence, historique des versions.',
          '[rhasspy/piper sur GitHub](https://github.com/rhasspy/piper) — le dépôt Piper d\'origine, aujourd\'hui archivé (licence MIT), archivé le 6 octobre 2025.',
          '[resemble-ai/chatterbox sur GitHub](https://github.com/resemble-ai/chatterbox) — le dépôt officiel de Chatterbox : README, licence, documentation d\'installation et d\'utilisation.',
          '[Resemble AI : page du modèle Chatterbox](https://www.resemble.ai/learn/models/chatterbox) — clonage en cinq secondes et comparaison avec ElevenLabs.',
          '[Test Piper TTS](/fr/power-local-llm/piper-tts-review) — le test dédié de PromptQuorum sur Piper, incluant l\'historique du changement de licence de 2025.',
          '[Resemble AI : pourquoi l\'entreprise mise sur la détection de deepfakes](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection) — explication de l\'abandon des produits d\'IA vocale.',
          '[Piper : licences des voix](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) et [liste d\'usage commercial](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — conditions voix par voix.',
          '[Home Assistant : assistant vocal local](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Piper sur Raspberry Pi 4.',
          '[F5-TTS](https://github.com/SWivid/F5-TTS), [Kokoro](https://github.com/hexgrad/kokoro) et [Kitten TTS](https://github.com/KittenML/KittenTTS) sur GitHub — licences et dates de mise à jour.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Pour aller plus loin',
        items: [
          '[Test Piper TTS](/fr/power-local-llm/piper-tts-review) — l\'historique complet, le guide d\'installation et l\'analyse de licence pour Piper.',
          '[Test XTTS v2](/fr/power-local-llm/xtts-v2-review) — un autre modèle de clonage vocal zero-shot, sous licence non commerciale, comparé pour les lecteurs ayant besoin de clonage multilingue.',
          '[Licences TTS & clonage vocal locaux : Piper, XTTS v2, F5-TTS et Coqui](/fr/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — l\'analyse de licence approfondie sur les moteurs TTS locaux.',
          '[ElevenLabs vs Piper vs XTTS v2](/fr/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — le comparatif cloud vs local pour les lecteurs qui décident s\'ils veulent s\'auto-héberger du tout.',
          '[Build a Fully Offline Voice Assistant in 2026](/fr/power-local-llm/build-local-voice-assistant-2026) — connecter Piper à un LLM local et à un moteur de reconnaissance vocale pour créer une chaîne vocale complète.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper vs Chatterbox TTS (2026) : parole locale rapide ou clonage vocal ?',
      description:
        'Piper vs Chatterbox TTS : Piper synthétise localement sur un Raspberry Pi (CPU) avec des voix fixes ; Chatterbox clone une voix à partir d\'un court extrait sur GPU. Commandes réelles, licences actuelles, et lequel choisir.',
      url: 'https://www.promptquorum.com/fr/power-local-llm/piper-vs-chatterbox-tts',
      inLanguage: 'fr',
      datePublished: '2026-09-11',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Développeurs évaluant des outils de synthèse vocale locaux et auto-hébergés' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Chatterbox' },
        { '@type': 'Thing', name: 'Synthèse vocale' },
        { '@type': 'Thing', name: 'Clonage vocal' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/fr/power-local-llm/piper-vs-chatterbox-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://www.promptquorum.com/fr' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/fr/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper vs Chatterbox TTS (2026)', item: 'https://www.promptquorum.com/fr/power-local-llm/piper-vs-chatterbox-tts' },
      ],
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-chatterbox-tts-hero-es.webp',
    title: 'Piper vs Chatterbox TTS (2026): ¿voz local rápida o clonación de voz?',
    seoTitle: 'Piper vs Chatterbox TTS: comparativa 2026',
    intro:
      'Piper y Chatterbox son dos motores de texto a voz de código abierto y gratuitos, pero resuelven problemas distintos. [Piper](/es/power-local-llm/piper-tts-review), hoy mantenido por la [Open Home Foundation](https://www.openhomefoundation.org/) en [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), es un motor TTS neuronal ligero pensado para funcionar en tiempo real solo con CPU, incluida una Raspberry Pi, usando un conjunto fijo de voces preentrenadas. [Chatterbox](https://github.com/resemble-ai/chatterbox), publicado por [Resemble AI](https://www.resemble.ai/), es un modelo de 0,5 mil millones de parámetros con base Llama diseñado para clonación de voz zero-shot a partir de un clip de referencia corto, con un control de exageración para la intensidad emocional, ideal para ejecutarse en GPU. Esta comparativa cubre comandos reales de instalación, las licencias actuales, los requisitos de hardware y cuál usar según el proyecto. Nota: Chatterbox ya no se mantiene. Según su [repositorio](https://github.com/resemble-ai/chatterbox), es investigación retirada desde agosto de 2026; el código sigue público con licencia MIT.',
    metaDescription:
      'Piper vs Chatterbox TTS comparados: Piper sintetiza voz local en la CPU de una Raspberry Pi con voces fijas; Chatterbox clona una voz desde un clip corto en GPU. Comandos reales, licencias actuales y cuál elegir.',
    twitterDescription:
      'Piper vs Chatterbox TTS 2026: un motor CPU ultraligero que corre en una Raspberry Pi frente a un modelo de clonación de voz hambriento de GPU de Resemble AI. Comandos reales, licencias actuales (GPL-3.0 vs MIT) y cuál elegir realmente.',
    audience:
      'Desarrolladores que construyen asistentes de voz locales, pipelines de doblaje/narración o apps sin conexión y necesitan elegir entre síntesis rápida con voces fijas y clonación de voz zero-shot.',
    readTime: '12 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Chatterbox TTS',
    targetKeywords: [
      'piper vs chatterbox tts',
      'chatterbox tts',
      'piper tts',
      'chatterbox vs piper',
      'comparativa tts local',
      'licencia chatterbox tts',
      'licencia piper tts',
      'mejor tts local con clonación de voz',
    ],
    current_models_mentioned: ['Piper 1.9.1', 'Chatterbox', 'Chatterbox Multilingual V3', 'Chatterbox-Turbo', 'Chatterbox-Nano', 'F5-TTS', 'Kokoro', 'Kitten TTS'],
    current_hardware_mentioned: ['CPU', 'Raspberry Pi', 'GPU NVIDIA (CUDA)'],
    leadAnswerBlock:
      '**Usa Piper si necesitas texto a voz local rápido en hardware con solo CPU y un conjunto fijo de voces preentrenadas; usa Chatterbox si necesitas clonar una voz específica a partir de un clip de referencia corto y tienes GPU disponible.** Piper (`pip install piper-tts`) funciona en tiempo real en una Raspberry Pi y actualmente está bajo licencia [GPL-3.0-or-later](https://github.com/OHF-Voice/piper1-gpl) de la Open Home Foundation. Chatterbox (`pip install chatterbox-tts`) es un modelo de 0,5B parámetros con base Llama de Resemble AI, [con licencia MIT](https://github.com/resemble-ai/chatterbox), que clona una voz a partir de aproximadamente 5 a 10 segundos de audio de referencia y añade un control de exageración para la intensidad emocional, con aceleración GPU recomendada para uso en tiempo real. **Advertencia: Chatterbox está retirado.** Resemble AI indica que no hay soporte ni actualizaciones desde agosto de 2026; el último cambio de código es del 21 de julio de 2026. Piper sigue publicando versiones (1.9.1, 11 de diciembre de 2026).',
    quickAnswerTop: {
      question: '¿Debo usar Piper o Chatterbox para texto a voz local?',
      answer:
        'Usa Piper si tu prioridad es la velocidad y el bajo consumo de recursos en hardware sin GPU — funciona en tiempo real en una Raspberry Pi, no clona voces y usa un conjunto fijo de voces preentrenadas por idioma. Usa Chatterbox en cambio si necesitas clonar la voz de una persona específica a partir de un clip de referencia corto y puedes ejecutarlo en GPU: genera clones de voz zero-shot a partir de aproximadamente 5 a 10 segundos de audio de referencia e incluye un control de exageración para la intensidad emocional, a costa de un cómputo notablemente mayor que Piper. Piper actualmente está bajo licencia GPL-3.0-or-later (un cambio respecto a su licencia MIT original, desde que el desarrollo pasó a la Open Home Foundation en 2025); Chatterbox tiene licencia MIT. Ninguna herramienta reemplaza directamente a la otra — Piper no puede clonar voces en absoluto, y Chatterbox no está diseñado para despliegue embebido en tiempo real solo con CPU como lo está Piper. Tenga en cuenta que Chatterbox está retirado desde agosto de 2026 y no recibirá más actualizaciones.',
      bullets: [
        'Piper: voces preentrenadas fijas, sin clonación, tiempo real en CPU (compatible con Raspberry Pi), actualmente GPL-3.0-or-later.',
        'Chatterbox: clonación de voz zero-shot desde ~5-10 segundos de audio de referencia, base Llama de 0,5B parámetros, con licencia MIT.',
        'Chatterbox añade un parámetro de exageración para controlar la intensidad emocional; Piper no tiene control emocional.',
        'Chatterbox funciona mejor en GPU (`device="cuda"`) para generación en tiempo real; Piper no necesita GPU en absoluto.',
        'Resemble AI, el editor de Chatterbox, reporta una preferencia de evaluadores ciegos frente a ElevenLabs mediante una plataforma externa — una afirmación publicada por el proveedor, no verificada de forma independiente por PromptQuorum.',
        'Ambos son gratuitos, sin nivel de pago para el software en sí.',
        'Chatterbox es investigación retirada desde agosto de 2026 (sin actualizaciones ni soporte); Piper 1.9.1 salió el 11 de diciembre de 2026.',
      ],
      updatedDate: '2026-12-13',
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Qué hace realmente cada herramienta', anchor: 'what-they-do' },
      { label: 'Comparativa lado a lado', anchor: 'comparison' },
      { label: 'Ejemplos de uso reales', anchor: 'usage-examples' },
      { label: 'Licencia y coste de hardware', anchor: 'license-cost' },
      { label: 'Quién debería usar cuál', anchor: 'who-should-use' },
      { label: 'Para qué no sirve ninguna de las dos', anchor: 'limitations' },
      { label: 'Alternativas', anchor: 'alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper es un motor de texto a voz neuronal ligero, solo CPU, con voces preentrenadas fijas y sin clonación, actualmente con licencia GPL-3.0-or-later; Chatterbox es un modelo de 0,5B parámetros con base Llama y licencia MIT de Resemble AI que clona una voz a partir de un clip de referencia corto y funciona mejor en GPU.',
          },
          {
            type: 'plain-terms',
            text: 'Piper es la herramienta que lee texto en voz alta rápido en casi cualquier computadora, usando voces que alguien más ya grabó y entrenó. Chatterbox es la herramienta que puede copiar la voz de una persona específica a partir de una grabación corta y luego decir frases nuevas con esa voz, pero necesita una tarjeta gráfica más potente para hacerlo rápido.',
          },
        ],
        items: [
          'Piper: sin clonación de voz, voces fijas por idioma, tiempo real en CPU (compatible con Raspberry Pi), licencia GPL-3.0-or-later.',
          'Chatterbox: clonación de voz zero-shot desde ~5-10 segundos de audio, base Llama de 0,5B parámetros, licencia MIT, GPU recomendada.',
          'Chatterbox incluye un control de exageración para la intensidad emocional; Piper no tiene controles emocionales.',
          'Resemble AI reporta una preferencia en pruebas ciegas frente a ElevenLabs para Chatterbox — una afirmación del propio editor del modelo, no un hallazgo de PromptQuorum.',
          'Ambos proyectos son software de código abierto gratuito, sin cuota de licencia.',
          'Elige según el hardware y la necesidad de clonación, no según cuál es "mejor" en abstracto — resuelven problemas distintos.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Chatterbox ya no se mantiene. El [repositorio oficial](https://github.com/resemble-ai/chatterbox) indica que desde agosto de 2026 es investigación retirada, sin soporte, actualizaciones ni oferta de pago; el último cambio de código es del 21 de julio de 2026. Compruébelo antes de construir sobre él. La última versión de Piper, 1.9.1, es del 11 de diciembre de 2026.',
          },
          {
            type: 'note',
            text: 'La licencia de Piper cambió de MIT a GPL-3.0-or-later en 2025 cuando el desarrollo activo pasó a la Open Home Foundation. Si evaluaste Piper antes bajo el supuesto MIT, revísalo antes de integrarlo en un producto de código cerrado — ver la sección Licencia y coste de hardware más abajo.',
          },
        ],
      },
      whatTheyDo: {
        id: 'what-they-do',
        title: 'Qué hace realmente cada herramienta',
        content: [
          '**Piper y Chatterbox convierten texto en audio hablado, pero usan arquitecturas fundamentalmente distintas y resuelven problemas diferentes.** Piper está optimizado para velocidad y bajo consumo de recursos con un catálogo fijo de voces; Chatterbox está optimizado para clonar una voz específica bajo demanda.',
        ],
        items: [
          '**Piper: síntesis rápida, de voz fija, orientada a CPU.** Piper convierte texto a fonemas usando [espeak-ng](https://github.com/espeak-ng/espeak-ng), y luego sintetiza una forma de onda a partir de esos fonemas con un modelo tipo VITS exportado a [ONNX Runtime](https://onnxruntime.ai/), lo que lo hace lo bastante rápido para funcionar en tiempo real en una Raspberry Pi. Cada voz es un modelo entrenado y descargable por separado — no existe mecanismo para generar una voz nueva a partir de una muestra.',
          '**Chatterbox: clonación de voz zero-shot sobre una base Llama.** El modelo Chatterbox original tiene 0,5 mil millones de parámetros. La [página del modelo](https://www.resemble.ai/learn/models/chatterbox) de Resemble AI dice que clona una voz con cinco segundos de audio, y los ejemplos del repositorio usan un clip de 10 segundos; no hace falta entrenamiento.',
          '**Control de exageración (solo Chatterbox).** Chatterbox expone un parámetro `exaggeration` (valor por defecto 0,5) que ajusta la intensidad emocional del habla generada; la propia documentación del proyecto indica que subirlo tiende a acelerar el ritmo, y bajar el parámetro `cfg` (guía sin clasificador) puede compensarlo con un ritmo más lento y pausado.',
          '**La familia Chatterbox.** El repositorio también incluye Chatterbox-Turbo (350M, inglés), Chatterbox-Nano (110M, inglés, descrito por Resemble AI como 3 veces más rápido que el tiempo real en 8 núcleos de CPU) y Multilingual V3 (500M, 23 idiomas o más). Turbo ignora los ajustes `exaggeration` y `cfg`. El paquete 0.1.7 de [PyPI](https://pypi.org/project/chatterbox-tts/) (marzo de 2026) es anterior a V3 y Nano; para usarlos hay que instalar desde el código fuente. PromptQuorum no los ha probado.',
          '**Marca de agua neuronal (solo Chatterbox).** Cada clip de audio que genera Chatterbox incluye una [marca de agua Perth](https://github.com/resemble-ai/chatterbox) imperceptible, diseñada por Resemble AI para sobrevivir a la compresión MP3 y a la edición de audio habitual, pensada para que el habla generada por IA sea identificable después.',
          '**Piper no tiene clonación, control emocional ni marca de agua** — es una herramienta deliberadamente más estrecha, que cambia esas capacidades por velocidad solo con CPU y un consumo de recursos mucho menor.',
        ],
        note: 'Piper y Chatterbox no son intercambiables — ver las secciones Comparativa lado a lado y Quién debería usar cuál más abajo para las compensaciones concretas.',
      },
      comparison: {
        id: 'comparison',
        title: 'Comparativa lado a lado',
        content: [
          '**Piper gana en velocidad y coste de hardware; Chatterbox gana en clonación de voz y expresividad.** Ninguno es una mejora absoluta sobre el otro — la tabla siguiente muestra las diferencias concretas que deberían guiar tu elección.',
        ],
        itemHeadings: true,
        columns: ['Característica', 'Piper', 'Chatterbox'],
        rows: [
          {
            'Característica': 'Uso principal',
            'Piper': 'Voz en tiempo real en CPU / hardware embebido',
            'Chatterbox': 'Clonación de voz zero-shot y narración expresiva',
          },
          {
            'Característica': 'Clonación de voz',
            'Piper': 'No — solo voces preentrenadas fijas',
            'Chatterbox': 'Sí — desde ~5-10 segundos de audio de referencia',
          },
          {
            'Característica': 'Control emocional',
            'Piper': 'Ninguno',
            'Chatterbox': 'Sí — parámetro `exaggeration`',
          },
          {
            'Característica': 'Arquitectura',
            'Piper': 'Tipo VITS, ONNX Runtime, fonemas espeak-ng',
            'Chatterbox': 'Base Llama de 0,5B parámetros',
          },
          {
            'Característica': 'Hardware',
            'Piper': 'CPU (compatible con Raspberry Pi); CUDA opcional',
            'Chatterbox': 'GPU recomendada; Nano corre en CPU (fabricante)',
          },
          {
            'Característica': 'Licencia actual',
            'Piper': 'GPL-3.0-or-later',
            'Chatterbox': 'MIT',
          },
          {
            'Característica': 'Editor / mantenedor',
            'Piper': 'Open Home Foundation',
            'Chatterbox': 'Resemble AI',
          },
          {
            'Característica': 'Marca de agua',
            'Piper': 'Ninguna',
            'Chatterbox': 'Sí — marca de agua neuronal Perth',
          },
          {
            'Característica': 'Estado del proyecto',
            'Piper': 'Activo: 1.9.1 (11 de diciembre de 2026)',
            'Chatterbox': 'Retirado desde agosto de 2026',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Ejemplos de uso reales',
        content: [
          'Estos comandos provienen de la CLI y la API de Python documentadas de cada proyecto.',
        ],
        codeBlock: `# ── Piper: instalar y sintetizar en CPU ────────────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-joe-medium
python3 -m piper_tts -m en_US-joe-medium -f test.wav -- "This is a test."

# API de Python de Piper
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-joe-medium.onnx")
with open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Hello from Piper.", wav_file)

# ── Chatterbox: instalar y clonar una voz ──────────────────────────────
pip install chatterbox-tts

import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

device = "cuda"  # GPU recomendada; "cpu" también funciona, mucho más lento
model = ChatterboxTTS.from_pretrained(device=device)

# Generar con la voz por defecto del modelo
wav = model.generate("This is a test.")
ta.save("output.wav", wav, model.sr)

# Clon zero-shot desde un clip de referencia corto, con ajuste de exageración
AUDIO_PROMPT_PATH = "reference_voice.wav"
wav = model.generate(
    "This is the cloned voice speaking a new sentence.",
    audio_prompt_path=AUDIO_PROMPT_PATH,
    exaggeration=0.6,
)
ta.save("output_cloned.wav", wav, model.sr)`,
        codeLanguage: 'python',
        note: 'Ambos comandos proceden del README de cada proyecto — revisa la [documentación actual de OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) y de [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) antes de desplegar, ya que los parámetros y valores por defecto pueden cambiar entre versiones. Desde Piper 1.9.0 el paquete de Python se llama `piper_tts`; el nombre antiguo `piper` está obsoleto. El ejemplo usa `en_US-joe-medium`, incluida en la [lista de uso comercial](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) de Piper.',
        items: [
          '**Piper no necesita ninguna configuración de GPU** — `pip install piper-tts` instala automáticamente su dependencia de CPU de ONNX Runtime.',
          '**Chatterbox funciona en CPU** (`device="cpu"`), pero la generación en tiempo real y el bajo rendimiento de latencia documentado asumen aceleración por GPU.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'Licencia y coste de hardware',
        content: [
          '**El repositorio actualmente mantenido de Piper, [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), tiene licencia GPL-3.0-or-later.** Es un cambio respecto al repositorio original [rhasspy/piper](https://github.com/rhasspy/piper), que tenía licencia MIT antes de archivarse (pasar a solo lectura) el 6 de octubre de 2025. GPL-3.0 es copyleft: usar Piper como herramienta externa (CLI, paquete de Python, o servidor web llamado como proceso separado) generalmente no pone tu propia aplicación bajo GPL, pero distribuir una versión modificada del código fuente de Piper exige publicar esas modificaciones bajo la misma licencia. Esto no es asesoría legal — consulta a un abogado antes de un despliegue comercial que modifique y redistribuya el código fuente de Piper.',
          '**Chatterbox tiene licencia MIT**, confirmado mediante el archivo `LICENSE` en [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) en GitHub — una licencia permisiva que permite uso comercial, modificación y redistribución con condiciones mínimas (conservar el aviso de copyright y el texto de la licencia).',
          '**El coste de hardware es el verdadero factor diferenciador, no las cuotas de licencia — ambos proyectos son software gratuito.** Piper funciona en tiempo real en hardware de CPU tan modesto como una Raspberry Pi, así que su coste efectivo es casi cero más allá del dispositivo que ya tienes. El rendimiento de baja latencia documentado de Chatterbox asume aceleración por GPU (`device="cuda"`); ejecutarlo bien normalmente implica presupuestar una GPU compatible con CUDA, ya sea una tarjeta NVIDIA de consumo o una instancia de GPU en la nube alquilada, ya que la inferencia solo con CPU es notablemente más lenta. Según Resemble AI, el modelo más pequeño Chatterbox-Nano funciona en CPU; PromptQuorum no lo ha probado.',
        ],
        faqs: [
          {
            q: '¿Las voces de Piper son libres para uso comercial?',
            a: 'No todas. La licencia GPL-3.0-or-later cubre el motor, no los modelos de voz: cada voz tiene su propia [MODEL_CARD](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md). Las voces derivadas de la base Lessac, incluida `en_US-lessac-medium`, parten de un corpus que excluye el uso comercial. El proyecto mantiene una [lista de voces cuya cadena de entrenamiento completa permite el uso comercial](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md). Esto no es asesoramiento legal.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quién debería usar cuál',
        content: [
          '**Usa Piper si tu proyecto corre en hardware solo CPU o embebido y no necesita clonación de voz.** Usa Chatterbox si necesitas clonar una voz específica a partir de un clip de referencia corto y puedes ejecutarlo en GPU. La decisión se reduce a esas dos restricciones, no a una preferencia general de calidad.',
        ],
        items: [
          '**Asistentes de voz y dispositivos embebidos → Piper.** Rendimiento en tiempo real en una Raspberry Pi o hardware de bajo consumo similar, sin dependencia de GPU, es exactamente para lo que está construido Piper — y [Home Assistant](https://www.home-assistant.io/) lo desarrolló para su control por voz local.',
          '**Herramientas de accesibilidad y lectores de pantalla → Piper.** Voces fijas y confiables, y baja latencia en hardware modesto, importan aquí más que la expresividad o la clonación.',
          '**Narración de audiolibros o doblaje con una voz específica → Chatterbox.** La clonación zero-shot desde un clip de referencia corto, combinada con el control de exageración para el ritmo y la interpretación, encaja con trabajo de narración que necesita una voz consistente y reconocible.',
          '**Productos de voz personalizados o de marca → Chatterbox.** Si la propuesta de valor del producto depende de una voz clonada específica — un narrador, una mascota de marca, un asistente personal con una persona elegida —, Piper no puede hacer esto en absoluto; Chatterbox está construido para ello.',
          '**Flotas de servidores solo CPU con presupuesto ajustado y alto volumen de llamadas → Piper.** El bajo consumo de recursos de Piper escala de forma más predecible en muchas instancias concurrentes solo con CPU que un modelo atado a GPU.',
          '**Si tienes dudas, empieza con Piper.** No tiene dependencia de GPU, se instala con un solo comando `pip install piper-tts`, y cubre el caso común de "leer este texto en voz alta" sin ningún requisito de clonación. Pasa a Chatterbox específicamente cuando un proyecto necesite clonar una voz en particular.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Para qué no sirve ninguna de las dos',
        content: [
          'Ambas herramientas tienen limitaciones reales fuera de sus objetivos de diseño principales.',
        ],
        items: [
          '**Piper no puede clonar una voz a partir de una muestra, punto.** Si alguna parte del requisito implica reproducir la voz de una persona específica a partir de audio de referencia, Piper es la herramienta equivocada sin importar las restricciones de hardware — usa Chatterbox o [XTTS v2](/es/power-local-llm/xtts-v2-review) en su lugar.',
          '**Chatterbox en hardware solo CPU no encaja bien con el uso en tiempo real.** Funciona en CPU (`device="cpu"`), pero su rendimiento de baja latencia documentado asume aceleración por GPU; trata a Chatterbox solo con CPU como adecuado para generación por lotes fuera de línea, no para voz interactiva en tiempo real. La excepción es Chatterbox-Nano, que Resemble AI describe como apto para CPU.',
          '**Ninguna herramienta aborda el consentimiento para clonar la voz de una persona real.** Clonar o sintetizar la voz de una persona real e identificable sin su conocimiento o consentimiento plantea cuestiones de consentimiento, derecho de imagen y potencialmente fraude o suplantación de identidad que existen con independencia de la licencia de software de ambos proyectos — esto aplica sin importar qué herramienta se use, y sin importar el contexto comercial o personal.',
          '**GPL-3.0 en el repositorio actual de Piper es una restricción real para redistribución de código cerrado.** Si un despliegue implica modificar y redistribuir el propio código fuente de Piper dentro de un producto de código cerrado, aplican los términos GPL-3.0-or-later del repositorio actual — esto no existía bajo el repositorio original con licencia MIT, así que los planes hechos antes de octubre de 2025 deben revisarse de nuevo.',
          '**La preferencia declarada frente a ElevenLabs es una afirmación del fabricante, no una prueba independiente.** El repositorio enlaza las evaluaciones [Podonos](https://www.podonos.com/) de Resemble AI, entre ellas Chatterbox-Turbo contra ElevenLabs Turbo v2.5. PromptQuorum no las ha reproducido.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativas',
        itemHeadings: true,
        columns: ['Herramienta', 'Mejor para', 'Licencia', 'Actualización'],
        rows: [
          {
            'Herramienta': '[XTTS v2](/es/power-local-llm/xtts-v2-review)',
            'Mejor para': 'Clonación de voz multilingüe en 17 idiomas desde ~6 segundos de audio',
            'Licencia': 'CPML (no comercial)',
            'Actualización': '11/12/2023 ⚠',
          },
          {
            'Herramienta': '[Kit de herramientas Coqui TTS](/es/power-local-llm/coqui-tts-review)',
            'Mejor para': 'Kit flexible multi-backend (VITS, Tacotron2, XTTS) con amplio soporte de idiomas',
            'Licencia': 'MPL-2.0',
            'Actualización': '10/12/2026',
          },
          {
            'Herramienta': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)',
            'Mejor para': 'Voz por difusión de estilo; el modelo LibriTTS se adapta a un hablante nuevo',
            'Licencia': 'Código MIT; condiciones',
            'Actualización': '10/08/2024 ⚠',
          },
          {
            'Herramienta': '[Bark](/es/power-local-llm/bark-tts-review)',
            'Mejor para': 'Audio expresivo no hablado — risas, suspiros, sonido ambiental',
            'Licencia': 'MIT',
            'Actualización': '19/08/2024 ⚠',
          },
          {
            'Herramienta': '[ElevenLabs](https://elevenlabs.io)',
            'Mejor para': 'API en la nube gestionada para equipos que prefieren no autoalojar, con clonación de voz comercial',
            'Licencia': 'Propietaria (API en la nube de pago)',
            'Actualización': '—',
          },
          {
            'Herramienta': '[F5-TTS](https://github.com/SWivid/F5-TTS)',
            'Mejor para': 'Clonación de voz zero-shot desde un clip',
            'Licencia': 'Código MIT; modelos CC-BY-NC',
            'Actualización': '08/12/2026',
          },
          {
            'Herramienta': '[Kokoro](https://github.com/hexgrad/kokoro)',
            'Mejor para': 'Modelo pequeño 82M, corre en CPU, sin clonación',
            'Licencia': 'Apache-2.0',
            'Actualización': '06/08/2025 ⚠',
          },
          {
            'Herramienta': '[Kitten TTS](https://github.com/KittenML/KittenTTS)',
            'Mejor para': 'Modelos CPU muy pequeños; uno de 1,7B clona',
            'Licencia': 'Apache-2.0; 1,7B: propia',
            'Actualización': '11/12/2026',
          },
        ],
        note: '⚠ = sin actualizaciones del proyecto desde hace más de tres meses, por lo que puede estar sin mantenimiento; compruébelo antes de depender de él. PromptQuorum no ha probado F5-TTS, Kokoro ni Kitten TTS.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuál es la diferencia principal entre Piper y Chatterbox TTS?',
            a: 'Piper es un motor de texto a voz ligero, solo CPU, con un conjunto fijo de voces preentrenadas y sin capacidad de clonación. Chatterbox es un modelo de 0,5 mil millones de parámetros con base Llama de Resemble AI que clona una voz específica a partir de un clip de referencia corto y funciona mejor con aceleración por GPU. Resuelven problemas distintos en lugar de competir en el mismo eje.',
          },
          {
            q: '¿Puede Piper clonar una voz como hace Chatterbox?',
            a: 'No. Piper sintetiza voz únicamente a partir de modelos de voz preentrenados que descargas y seleccionas; no tiene ningún mecanismo para generar una voz nueva a partir de una muestra de audio de referencia. Para clonación de voz, usa Chatterbox o XTTS v2 en su lugar.',
          },
          {
            q: '¿Necesito una GPU para ejecutar Chatterbox?',
            a: 'No estrictamente — Chatterbox admite `device="cpu"` — pero su rendimiento documentado de baja latencia en tiempo real asume aceleración por GPU vía `device="cuda"`. Chatterbox solo con CPU es viable para generación por lotes fuera de línea, pero notablemente más lento que en GPU. Chatterbox-Nano es la variante que Resemble AI orienta a CPU.',
          },
          {
            q: '¿Piper requiere una GPU?',
            a: 'No. Piper está diseñado para funcionar en tiempo real en hardware solo CPU, incluida una Raspberry Pi. Hay aceleración GPU CUDA opcional disponible mediante el paquete onnxruntime-gpu para mayor rendimiento, pero no es obligatoria.',
          },
          {
            q: '¿Qué licencia usa Chatterbox?',
            a: 'Chatterbox tiene licencia MIT, según el archivo LICENSE del repositorio de GitHub resemble-ai/chatterbox — una licencia permisiva que permite uso comercial, modificación y redistribución con condiciones mínimas.',
          },
          {
            q: '¿Qué licencia usa Piper, y ha cambiado?',
            a: 'El repositorio activamente mantenido OHF-Voice/piper1-gpl tiene licencia GPL-3.0-or-later. El repositorio original rhasspy/piper tenía licencia MIT antes de archivarse el 6 de octubre de 2025, cuando el desarrollo activo pasó a la Open Home Foundation. Revisa la licencia actual antes de integrar Piper en un producto de código cerrado.',
          },
          {
            q: '¿Es cierto que Chatterbox supera a ElevenLabs en pruebas ciegas?',
            a: 'Eso afirma Resemble AI: su [página del modelo](https://www.resemble.ai/learn/models/chatterbox) dice que Chatterbox supera de forma constante a ElevenLabs en evaluaciones a ciegas, y el repositorio enlaza informes de Podonos de Chatterbox-Turbo contra ElevenLabs Turbo v2.5. Son afirmaciones del fabricante; PromptQuorum no las ha reproducido.',
          },
          {
            q: '¿Cuánto audio de referencia necesita Chatterbox para clonar una voz?',
            a: 'La página del modelo de Resemble AI habla de cinco segundos; los ejemplos del repositorio usan un clip de 10 segundos. Conviene una grabación limpia de un solo hablante.',
          },
          {
            q: '¿Cuál debería usar para un asistente de voz local?',
            a: 'Piper, en casi todos los casos. Los asistentes de voz normalmente corren en hardware modesto solo con CPU y no requieren clonar la voz de una persona específica — el rendimiento en tiempo real de Piper en CPU y su falta de dependencia de GPU encajan directamente con ese caso de uso, y Home Assistant lo desarrolló para su control por voz local.',
          },
          {
            q: '¿Puedo usar Piper y Chatterbox juntos en el mismo proyecto?',
            a: 'Sí — no hay conflicto técnico. Un patrón común es usar Piper para narración rápida y de propósito general solo con CPU, y Chatterbox específicamente para la parte del contenido que necesita una voz clonada o emocionalmente expresiva, aceptando el requisito adicional de GPU solo donde realmente hace falta.',
          },
          {
            q: '¿Se sigue manteniendo Chatterbox?',
            a: 'No. Según el [repositorio](https://github.com/resemble-ai/chatterbox), Chatterbox es investigación retirada desde agosto de 2026, sin soporte, actualizaciones ni oferta de pago. Resemble AI [explica que se ha centrado en detectar deepfakes](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection). El código y los modelos con licencia MIT aún se pueden descargar y usar.',
          },
          {
            q: '¿Qué idiomas y voces ofrece Piper, por ejemplo en español?',
            a: 'La [lista de voces](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md) de Piper cubre decenas de idiomas, entre ellos español, francés, alemán, japonés, coreano, árabe y chino. `es_ES-davefx-medium` figura en la lista de uso comercial, mientras que la voz japonesa `hi_fi_captain` y la coreana `kss` proceden de datos no comerciales. PromptQuorum no ha probado estas voces.',
          },
          {
            q: '¿Qué alternativas a Piper TTS hay?',
            a: 'Depende de la necesidad. [Kokoro](https://github.com/hexgrad/kokoro) y [Kitten TTS](https://github.com/KittenML/KittenTTS) son modelos pequeños que pueden funcionar sin GPU. [F5-TTS](https://github.com/SWivid/F5-TTS) clona voces, pero sus modelos preentrenados no permiten uso comercial (CC-BY-NC). [XTTS v2](/es/power-local-llm/xtts-v2-review) clona en 17 idiomas con licencia no comercial. PromptQuorum no ha probado F5-TTS, Kokoro ni Kitten TTS.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Piper y Chatterbox no son realmente competidores — responden preguntas distintas. Si la pregunta es "cómo consigo síntesis de voz local rápida, confiable y totalmente local en hardware sin GPU", Piper es la respuesta bien verificada: tiempo real en una Raspberry Pi, sin clonación necesaria ni ofrecida, y un simple `pip install piper-tts`. Si la pregunta es "cómo hago que una voz específica diga cosas nuevas a partir de un clip de referencia corto", Chatterbox está construido exactamente para eso, con licencia MIT, una base Llama de 0,5B parámetros, y un control de exageración para la interpretación emocional — al costo de necesitar una GPU para hacerlo bien. La ventaja reportada de Chatterbox sobre ElevenLabs en evaluaciones ciegas vale la pena conocerla, pero es una afirmación propia de Resemble AI, no un resultado verificado de forma independiente, así que pondérala como evidencia de marketing, no como un hecho establecido. Para la mayoría de proyectos de asistentes de voz locales y embebidos, empieza con Piper; recurre a Chatterbox solo cuando clonar una voz específica sea un requisito real, y combina esta comparativa con el [análisis de Piper TTS](/es/power-local-llm/piper-tts-review) o el [análisis de XTTS v2](/es/power-local-llm/xtts-v2-review) dedicados de PromptQuorum para profundizar en cualquiera de las dos opciones. Un factor cambia la elección: Chatterbox está retirado desde agosto de 2026. Para un proyecto nuevo que necesite clonación, compárelo con una alternativa que siga actualizándose y revise la licencia de su modelo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[OHF-Voice/piper1-gpl en GitHub](https://github.com/OHF-Voice/piper1-gpl) — el repositorio de Piper activamente mantenido: README, documentación, licencia, historial de versiones.',
          '[rhasspy/piper en GitHub](https://github.com/rhasspy/piper) — el repositorio original de Piper, hoy archivado (licencia MIT), archivado el 6 de octubre de 2025.',
          '[resemble-ai/chatterbox en GitHub](https://github.com/resemble-ai/chatterbox) — el repositorio oficial de Chatterbox: README, licencia, documentación de instalación y uso.',
          '[Resemble AI: página del modelo Chatterbox](https://www.resemble.ai/learn/models/chatterbox) — clonación con cinco segundos y comparación con ElevenLabs.',
          '[Análisis de Piper TTS](/es/power-local-llm/piper-tts-review) — el análisis dedicado de PromptQuorum sobre Piper, incluyendo el historial del cambio de licencia de 2025.',
          '[Resemble AI: por qué se centra en detectar deepfakes](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection) — explicación de la salida de los productos de voz.',
          '[Piper: licencias de voces](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) y [lista de uso comercial](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — condiciones de cada voz.',
          '[Home Assistant: asistente de voz local](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Piper en Raspberry Pi 4.',
          '[F5-TTS](https://github.com/SWivid/F5-TTS), [Kokoro](https://github.com/hexgrad/kokoro) y [Kitten TTS](https://github.com/KittenML/KittenTTS) en GitHub — licencias y fechas de actualización.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Piper TTS](/es/power-local-llm/piper-tts-review) — la historia completa, el paso a paso de instalación y el análisis de licencia de Piper.',
          '[Análisis de XTTS v2](/es/power-local-llm/xtts-v2-review) — otro modelo de clonación de voz zero-shot, con licencia no comercial, comparado para lectores que necesitan clonación multilingüe.',
          '[Licencias de TTS y clonación de voz locales: Piper, XTTS v2, F5-TTS y Coqui](/es/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — el análisis de licencias en profundidad para motores TTS locales.',
          '[ElevenLabs vs Piper vs XTTS v2](/es/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — la comparativa nube vs local para lectores que deciden si quieren autoalojar.',
          '[Build a Fully Offline Voice Assistant in 2026](/es/power-local-llm/build-local-voice-assistant-2026) — conecta Piper con un LLM local y un motor de reconocimiento de voz para formar una canalización de voz completa.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper vs Chatterbox TTS (2026): ¿voz local rápida o clonación de voz?',
      description:
        'Piper vs Chatterbox TTS comparados: Piper sintetiza voz local en la CPU de una Raspberry Pi con voces fijas; Chatterbox clona una voz desde un clip corto en GPU. Comandos reales, licencias actuales y cuál elegir.',
      url: 'https://www.promptquorum.com/es/power-local-llm/piper-vs-chatterbox-tts',
      inLanguage: 'es',
      datePublished: '2026-09-11',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Desarrolladores que evalúan herramientas de texto a voz locales y autoalojadas' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Chatterbox' },
        { '@type': 'Thing', name: 'Texto a voz' },
        { '@type': 'Thing', name: 'Clonación de voz' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/es/power-local-llm/piper-vs-chatterbox-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://www.promptquorum.com/es' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/es/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper vs Chatterbox TTS (2026)', item: 'https://www.promptquorum.com/es/power-local-llm/piper-vs-chatterbox-tts' },
      ],
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-chatterbox-tts-hero-ja.webp',
    title: 'Piper対Chatterbox TTS比較(2026年版):高速ローカル音声か音声クローンか',
    seoTitle: 'Piper vs Chatterbox TTS比較(2026)',
    intro:
      'PiperとChatterboxはどちらも無料でオープンソースのテキスト読み上げ(TTS)エンジンですが、解決する課題が異なります。[Piper](/ja/power-local-llm/piper-tts-review)は現在[Open Home Foundation](https://www.openhomefoundation.org/)が[OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)で保守する軽量なニューラルTTSエンジンで、Raspberry Piを含むCPUのみのハードウェアでリアルタイム動作し、固定の事前学習済み音声セットを使用します。[Chatterbox](https://github.com/resemble-ai/chatterbox)は[Resemble AI](https://www.resemble.ai/)が公開した5億パラメータのLlamaベースモデルで、短い参照音声からのゼロショット音声クローンを実現し、感情強度を調整するexaggerationパラメータを備え、GPUでの実行が推奨されます。この比較では実際のインストールコマンド、現行ライセンス、ハードウェア要件、そしてどちらをどんなプロジェクトで使うべきかを解説します。なお、Chatterboxはすでに保守されていない。[リポジトリ](https://github.com/resemble-ai/chatterbox)によれば2026年8月以降は終了した研究扱いで、コードはMITライセンスのまま公開されている。',
    metaDescription:
      'Piper対Chatterbox TTSを比較。PiperはRaspberry PiのCPUで固定音声によるローカル合成、ChatterboxはGPUで短い音声から声をクローン。実コマンド、現行ライセンス、選び方を解説。',
    twitterDescription:
      'Piper対Chatterbox TTS 2026年版:Raspberry Piで動く超軽量CPUエンジンと、Resemble AIのGPUを要する音声クローンモデルの比較。実コマンド、現行ライセンス(GPL-3.0対MIT)、そして実際にどちらを選ぶべきかを解説。',
    audience:
      'ローカル音声アシスタント、吹き替え・ナレーションパイプライン、オフラインアプリを構築し、高速な固定音声合成とゼロショット音声クローンのどちらを選ぶか判断する必要がある開発者。',
    readTime: '12分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Chatterbox TTS',
    targetKeywords: [
      'piper vs chatterbox tts',
      'chatterbox tts',
      'piper tts',
      'chatterbox vs piper',
      'ローカルtts比較',
      'chatterbox tts ライセンス',
      'piper tts ライセンス',
      '音声クローン ローカルtts おすすめ',
    ],
    current_models_mentioned: ['Piper 1.9.1', 'Chatterbox', 'Chatterbox Multilingual V3', 'Chatterbox-Turbo', 'Chatterbox-Nano', 'F5-TTS', 'Kokoro', 'Kitten TTS'],
    current_hardware_mentioned: ['CPU', 'Raspberry Pi', 'NVIDIA GPU(CUDA)'],
    leadAnswerBlock:
      '**GPUなしのCPUのみのハードウェアで固定の事前学習済み音声セットによる高速なローカルTTSが必要ならPiperを、短い参照音声から特定の声をクローンしたく、GPUが使えるならChatterboxを使用してください。** Piper(`pip install piper-tts`)はRaspberry Piでリアルタイム動作し、現在はOpen Home Foundationの[GPL-3.0-or-later](https://github.com/OHF-Voice/piper1-gpl)ライセンスです。Chatterbox(`pip install chatterbox-tts`)はResemble AIによる5億パラメータのLlamaベースモデルで、[MITライセンス](https://github.com/resemble-ai/chatterbox)、約5〜10秒の参照音声から声をクローンし、感情強度を調整するexaggerationパラメータを備え、リアルタイム利用にはGPUアクセラレーションが推奨されます。**警告：Chatterboxは開発終了。** Resemble AIによると2026年8月以降、サポートも更新もなく、最後のコード変更は2026年7月21日。Piperはリリースが続いている（バージョン1.9.1、2026年12月11日）。',
    quickAnswerTop: {
      question: 'ローカルTTSにはPiperとChatterboxのどちらを使うべきか?',
      answer:
        'GPUのないハードウェアで速度と低リソース消費を優先するならPiperを使ってください。Raspberry Piでもリアルタイム動作し、音声クローンはできず、言語ごとに固定の事前学習済み音声セットを使います。特定の人物の声を短い参照音声からクローンしたく、GPUを利用できるなら、代わりにChatterboxを使ってください。約5〜10秒の参照音声からゼロショットで声をクローンし、感情強度を調整するexaggerationパラメータを備えますが、Piperより計算コストが明確に高くなります。Piperは現在GPL-3.0-or-later(2025年に開発がOpen Home Foundationへ移った際、元のMITライセンスから変更)、ChatterboxはMITライセンスです。どちらも他方の完全な代替にはなりません — Piperには音声クローン機能が一切なく、ChatterboxはPiperのようなCPUのみでの組み込みリアルタイム動作を想定していません。ただしChatterboxは2026年8月に開発終了しており、今後の更新はない。',
      bullets: [
        'Piper:固定の事前学習済み音声、クローン不可、CPUでリアルタイム動作(Raspberry Pi対応)、現行GPL-3.0-or-later。',
        'Chatterbox:約5〜10秒の参照音声からのゼロショット音声クローン、5億パラメータのLlamaベース、MITライセンス。',
        'Chatterboxは感情強度を制御するexaggerationパラメータを持つ;Piperには感情制御機能がない。',
        'Chatterboxはリアルタイム生成にはGPU(`device="cuda"`)での実行が最適;PiperはGPUを一切必要としない。',
        'Chatterboxの発行元であるResemble AIは、第三者プラットフォームを通じてElevenLabsに対するブラインド評価者の選好を報告している — これはベンダーが公表した主張であり、PromptQuorumが独自に検証したものではない。',
        'どちらもソフトウェア自体に有料プランはなく無料。',
        'Chatterboxは2026年8月以降は終了した研究（更新・サポートなし）。Piper 1.9.1は2026年12月11日に公開。',
      ],
      updatedDate: '2026-12-13',
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: '両ツールが実際に行うこと', anchor: 'what-they-do' },
      { label: '徹底比較', anchor: 'comparison' },
      { label: '実際の使用例', anchor: 'usage-examples' },
      { label: 'ライセンスとハードウェアコスト', anchor: 'license-cost' },
      { label: 'どちらを使うべきか', anchor: 'who-should-use' },
      { label: 'どちらにも向かない用途', anchor: 'limitations' },
      { label: '代替ツール', anchor: 'alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piperは固定の事前学習済み音声のみを持ちクローン機能を持たない軽量なCPU専用ニューラルTTSエンジンで現行GPL-3.0-or-laterライセンス、Chatterboxは短い参照音声から声をクローンしGPUで最も性能を発揮するResemble AI製の5億パラメータLlamaベースMITライセンスモデルである。',
          },
          {
            type: 'plain-terms',
            text: 'Piperはほぼどんなコンピューターでもテキストを高速に読み上げるツールで、誰かがすでに収録・学習させた音声を使う。Chatterboxは短い録音から特定の人物の声をコピーし、その声で新しい文章を話せるツールだが、高速に動かすにはより強力なグラフィックカードが必要になる。',
          },
        ],
        items: [
          'Piper:音声クローンなし、言語ごとに固定音声、CPUでリアルタイム動作(Raspberry Pi対応)、GPL-3.0-or-laterライセンス。',
          'Chatterbox:約5〜10秒の音声からゼロショット音声クローン、5億パラメータのLlamaベース、MITライセンス、GPU推奨。',
          'Chatterboxは感情強度を制御するexaggerationパラメータを備える;Piperには感情制御機能がない。',
          'Resemble AIはChatterboxがElevenLabsに対しブラインドテストで選好されたと報告している — これはモデル発行元自身の主張であり、PromptQuorum独自の調査結果ではない。',
          'どちらもライセンス料無料のオープンソースソフトウェア。',
          '抽象的な「優劣」ではなく、ハードウェアとクローンの必要性に基づいて選ぶこと — 両者は解決する課題が異なる。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Chatterboxは保守されていない。[公式リポジトリ](https://github.com/resemble-ai/chatterbox)は、2026年8月時点で終了した研究であり、サポート・更新・有料プランはないと明記している。最後のコード変更は2026年7月21日。採用前に確認してほしい。Piperの最新版1.9.1は2026年12月11日に公開された。',
          },
          {
            type: 'note',
            text: 'Pipeのライセンスは、開発がOpen Home Foundationへ移った2025年にMITからGPL-3.0-or-laterへ変更された。MITを前提にPiperを以前評価したことがあるなら、クローズドソース製品への組み込み前に再確認してほしい — 詳細は下記「ライセンスとハードウェアコスト」を参照。',
          },
        ],
      },
      whatTheyDo: {
        id: 'what-they-do',
        title: '両ツールが実際に行うこと',
        content: [
          '**PiperとChatterboxはどちらもテキストを音声に変換するが、アーキテクチャは根本的に異なり、解決する課題も異なる。** Piperは固定音声カタログによる速度と低リソース消費に最適化され、Chatterboxは要求に応じて特定の声をクローンすることに最適化されている。',
        ],
        items: [
          '**Piper:高速・固定音声・CPU優先の合成。** Piperは[espeak-ng](https://github.com/espeak-ng/espeak-ng)でテキストを音素に変換し、その音素から[ONNX Runtime](https://onnxruntime.ai/)にエクスポートされたVITS系モデルで波形を合成する。これによりRaspberry Piでもリアルタイム動作できるほど高速になる。各音声は個別に学習されダウンロード可能なモデルであり、サンプルから新しい声を生成する仕組みはない。',
          '**Chatterbox：Llamaベースのゼロショット音声クローン。** 元のChatterboxモデルは5億パラメータ。Resemble AIの[モデルページ](https://www.resemble.ai/learn/models/chatterbox)は5秒の音声から声をクローンできるとしており、リポジトリの例では10秒のクリップを使う。追加学習は不要。',
          '**Exaggerationパラメータ(Chatterboxのみ)。** Chatterboxは生成音声の感情強度を調整する`exaggeration`パラメータ(デフォルト0.5)を公開しており、プロジェクトのドキュメントでは値を上げると発話速度が速くなる傾向があり、`cfg`(クラシファイアフリーガイダンス)を下げることでよりゆっくりと丁寧な話し方に調整できると説明されている。',
          '**Chatterboxのモデル群。** リポジトリにはChatterbox-Turbo（350M、英語）、Chatterbox-Nano（110M、英語、Resemble AIによれば8コアCPUで実時間の3倍速）、Multilingual V3（500M、23言語以上）も掲載されている。Turboは`exaggeration`と`cfg`の設定を無視する。[PyPI](https://pypi.org/project/chatterbox-tts/)の0.1.7（2026年3月）はV3とNanoより前のため、これらはソースからインストールする。PromptQuorumはこれらを検証していない。',
          '**ニューラル電子透かし(Chatterboxのみ)。** Chatterboxが生成するすべての音声クリップには、Resemble AIが設計した知覚不能な[Perth透かし](https://github.com/resemble-ai/chatterbox)が埋め込まれており、MP3圧縮や一般的な音声編集を経ても残存するよう設計され、AI生成音声を後から識別できることを目的としている。',
          '**Piperにはクローン機能、感情制御、透かし機能のいずれもない** — これは意図的に機能範囲を絞ったツールであり、その代わりにCPU専用での速度とはるかに小さいリソース消費を実現している。',
        ],
        note: 'PiperとChatterboxは互いに置き換えられるものではない — 具体的なトレードオフは下記「徹底比較」と「どちらを使うべきか」を参照。',
      },
      comparison: {
        id: 'comparison',
        title: '徹底比較',
        content: [
          '**速度とハードウェアコストではPiperが優位、音声クローンと表現力ではChatterboxが優位。** どちらも単純な上位互換ではない — 以下の表は選択の判断材料となる具体的な違いをまとめたもの。',
        ],
        itemHeadings: true,
        columns: ['項目', 'Piper', 'Chatterbox'],
        rows: [
          {
            '項目': '主な用途',
            'Piper': 'CPUのみ/組み込みハードウェアでのリアルタイム音声',
            'Chatterbox': 'ゼロショット音声クローンと表現力豊かなナレーション',
          },
          {
            '項目': '音声クローン',
            'Piper': '不可 — 固定の事前学習済み音声のみ',
            'Chatterbox': '可能 — 約5〜10秒の参照音声から',
          },
          {
            '項目': '感情制御',
            'Piper': 'なし',
            'Chatterbox': 'あり — `exaggeration`パラメータ',
          },
          {
            '項目': 'アーキテクチャ',
            'Piper': 'VITS系、ONNX Runtime、espeak-ng音素',
            'Chatterbox': '5億パラメータのLlamaベース',
          },
          {
            '項目': 'ハードウェア',
            'Piper': 'CPU(Raspberry Pi対応)、CUDAはオプション',
            'Chatterbox': 'GPU推奨。NanoはCPUで動作（開発元の説明）',
          },
          {
            '項目': '現行ライセンス',
            'Piper': 'GPL-3.0-or-later',
            'Chatterbox': 'MIT',
          },
          {
            '項目': '発行元/保守元',
            'Piper': 'Open Home Foundation',
            'Chatterbox': 'Resemble AI',
          },
          {
            '項目': '電子透かし',
            'Piper': 'なし',
            'Chatterbox': 'あり — Perthニューラル透かし',
          },
          {
            '項目': '開発状況',
            'Piper': '継続中：1.9.1（2026年12月11日）',
            'Chatterbox': '2026年8月に終了',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: '実際の使用例',
        content: [
          '以下のコマンドは、それぞれのプロジェクト自身が公開するCLIおよびPython APIに基づくもの。',
        ],
        codeBlock: `# ── Piper: CPUでインストールと合成 ──────────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-joe-medium
python3 -m piper_tts -m en_US-joe-medium -f test.wav -- "This is a test."

# Piper Python API
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-joe-medium.onnx")
with open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Hello from Piper.", wav_file)

# ── Chatterbox: インストールと声のクローン ─────────────────────
pip install chatterbox-tts

import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

device = "cuda"  # GPU推奨;"cpu"も可だが大幅に低速
model = ChatterboxTTS.from_pretrained(device=device)

# モデルのデフォルト音声で生成
wav = model.generate("This is a test.")
ta.save("output.wav", wav, model.sr)

# 短い参照音声からのゼロショットクローン、exaggeration設定付き
AUDIO_PROMPT_PATH = "reference_voice.wav"
wav = model.generate(
    "This is the cloned voice speaking a new sentence.",
    audio_prompt_path=AUDIO_PROMPT_PATH,
    exaggeration=0.6,
)
ta.save("output_cloned.wav", wav, model.sr)`,
        codeLanguage: 'python',
        note: 'どちらのコマンドも各プロジェクト自身のREADMEに基づく — パラメータやデフォルト値はバージョンごとに変わる可能性があるため、導入前に最新の[OHF-Voice/piper1-gplドキュメント](https://github.com/OHF-Voice/piper1-gpl)と[resemble-ai/chatterboxドキュメント](https://github.com/resemble-ai/chatterbox)を確認すること。Piper 1.9.0からPythonパッケージ名は`piper_tts`になり、旧名`piper`は非推奨。例で使う`en_US-joe-medium`はPiperの[商用利用リスト](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md)に含まれる。',
        items: [
          '**PiperはGPUの設定が一切不要** — `pip install piper-tts`によりONNX RuntimeのCPU依存関係が自動的に導入される。',
          '**Chatterboxは`device="cpu"`でも動作する**が、リアルタイム生成と公表された低レイテンシ性能はGPUアクセラレーションを前提としている。',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'ライセンスとハードウェアコスト',
        content: [
          '**Piperの現行保守リポジトリである[OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)はGPL-3.0-or-laterライセンスである。** これは元のリポジトリ[rhasspy/piper](https://github.com/rhasspy/piper)からの変更で、rhasspy/piperは2025年10月6日にアーカイブ(読み取り専用化)される前はMITライセンスだった。GPL-3.0はコピーレフトであり、Piperを外部ツールとして利用する場合(CLI、Pythonパッケージ、または別プロセスとして呼び出すWebサーバー)は通常自分のアプリケーションをGPLの対象にしないが、Piper自身のソースコードを改変して配布する場合はその改変部分を同じライセンスで公開する必要がある。これは法的助言ではない — Piperのソースを改変して再配布する商用展開の前には弁護士に相談すること。',
          '**Chatterboxは[resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox)のGitHub上の`LICENSE`ファイルで確認できる通りMITライセンスである** — 著作権表示とライセンス文の保持といった最小限の条件で商用利用、改変、再配布を許可する寛容なライセンス。',
          '**実際の差別化要因はハードウェアコストであり、ライセンス料ではない — どちらのプロジェクトも無料ソフトウェアである。** PiperはRaspberry Piのような控えめなCPUハードウェアでもリアルタイム動作するため、すでに所有しているデバイス以外の実質コストはほぼゼロに近い。Chatterboxの公表された低レイテンシ性能はGPUアクセラレーション(`device="cuda"`)を前提としており、良好に動かすには通常、CUDA対応GPU(コンシューマー向けNVIDIAカードでもレンタルのクラウドGPUインスタンスでも)を予算に組み込む必要がある。CPUのみの推論は明確に低速になる。Resemble AIによれば、より小型のChatterbox-NanoはCPUで動作する。PromptQuorumは未検証。',
        ],
        faqs: [
          {
            q: 'Piperの音声は商用利用できる？',
            a: 'すべてではない。GPL-3.0-or-laterはエンジンのライセンスで、音声モデルは対象外。各音声に固有の[MODEL_CARD](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md)がある。`en_US-lessac-medium`などLessac由来の音声は、商用利用を認めないコーパスが元になっている。プロジェクトは[学習の系統全体が商用利用を認める音声の一覧](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md)を公開している。これは法的助言ではない。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'どちらを使うべきか',
        content: [
          '**CPUのみまたは組み込みハードウェア上で動作し、音声クローンが不要なプロジェクトにはPiperを使用する。** 短い参照音声から特定の声をクローンする必要があり、GPUを利用できるならChatterboxを使用する。判断は一般的な品質の好みではなく、この2つの制約次第となる。',
        ],
        items: [
          '**音声アシスタントと組み込み機器 → Piper。** Raspberry Piや同様の低電力ハードウェアでGPUに依存せずリアルタイム動作することこそPiperが設計された目的そのものであり、[Home Assistant](https://www.home-assistant.io/)がローカル音声操作向けに開発したのもPiperである。',
          '**アクセシビリティツールとスクリーンリーダー → Piper。** 控えめなハードウェアでの固定で信頼できる音声と低レイテンシは、表現力やクローンよりもここでは重要になる。',
          '**特定の声によるオーディオブックのナレーションや吹き替え → Chatterbox。** 短い参照音声からのゼロショットクローンと、テンポ・話し方を調整するexaggerationパラメータの組み合わせは、一貫性があり聞き分けやすい声が求められるナレーション作業に適する。',
          '**パーソナライズされたブランド音声製品 → Chatterbox。** 製品の価値提案が特定のクローンされた声 — ナレーター、ブランドのマスコット、選ばれたペルソナを持つパーソナルアシスタント — に依存する場合、Piperにはこれが一切できない;Chatterboxはまさにそのために作られている。',
          '**通話量の多い低予算・CPUのみのサーバー群 → Piper。** Piperの低リソース消費は、GPU依存のモデルよりも多数の同時CPUのみインスタンスにわたって予測しやすくスケールする。',
          '**迷ったらまずPiperから始める。** GPUへの依存がなく、`pip install piper-tts`の1コマンドで導入でき、クローン要件のない「このテキストを読み上げる」という一般的なケースをカバーする。特定の声をクローンする必要が実際に生じた時点で、Chatterboxへの移行を検討すればよい。',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'どちらにも向かない用途',
        content: [
          'どちらのツールにも、それぞれの主な設計目標の外側に実際の限界がある。',
        ],
        items: [
          '**Piperはサンプルからの音声クローンを一切できない。** 要件の一部でも参照音声から特定の人物の声を再現することが含まれるなら、ハードウェア制約にかかわらずPiperは不適切なツールであり、代わりにChatterboxまたは[XTTS v2](/ja/power-local-llm/xtts-v2-review)を使用すること。',
          '**CPUのみのハードウェアでのChatterboxはリアルタイム利用に適さない。** CPU(`device="cpu"`)でも動作するが、公表されている低レイテンシ性能はGPUアクセラレーションを前提としている。CPUのみのChatterboxはオフラインのバッチ生成には適するが、対話的なリアルタイム音声には向かないと考えること。例外はResemble AIがCPU対応と説明するChatterbox-Nanoである。',
          '**どちらのツールも実在の人物の声をクローンする際の同意の問題には対応していない。** 本人の知識や同意なしに実在する特定できる人物の声をクローンまたは合成することは、両プロジェクトのソフトウェアライセンスとは無関係に存在する同意、パブリシティ権、さらには詐欺や成りすましに関する懸念を生じさせる — これはどちらのツールを使うかにかかわらず、商用・個人利用いずれの文脈でも当てはまる。',
          '**Piperの現行リポジトリにおけるGPL-3.0は、クローズドソースでの再配布に対する実質的な制約となる。** Piper自身のソースコードを改変し、クローズドソース製品内で再配布する展開の場合、現行リポジトリのGPL-3.0-or-later条件が適用される — これは元のMITライセンスのリポジトリには存在しなかった制約であり、2025年10月以前に立てた計画は再確認する必要がある。',
          '**ElevenLabsより好まれたという結果は開発元の主張であり、独立した評価ではない。** リポジトリはResemble AIの[Podonos](https://www.podonos.com/)評価（Chatterbox-Turbo対ElevenLabs Turbo v2.5など）にリンクしている。PromptQuorumは再現していない。',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '代替ツール',
        itemHeadings: true,
        columns: ['ツール', '最適な用途', 'ライセンス', '最終更新'],
        rows: [
          {
            'ツール': '[XTTS v2](/ja/power-local-llm/xtts-v2-review)',
            '最適な用途': '約6秒の音声から17言語にわたる多言語音声クローン',
            'ライセンス': 'CPML(非商用)',
            '最終更新': '2023/12/11 ⚠',
          },
          {
            'ツール': '[Coqui TTSツールキット](/ja/power-local-llm/coqui-tts-review)',
            '最適な用途': '幅広い言語対応の柔軟なマルチバックエンドツールキット(VITS、Tacotron2、XTTS)',
            'ライセンス': 'MPL-2.0',
            '最終更新': '2026/12/10',
          },
          {
            'ツール': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)',
            '最適な用途': 'スタイル拡散型。LibriTTSモデルは新しい話者に適応できる',
            'ライセンス': 'コードMIT、モデルは条件付き',
            '最終更新': '2024/08/10 ⚠',
          },
          {
            'ツール': '[Bark](/ja/power-local-llm/bark-tts-review)',
            '最適な用途': '表現力豊かな非発話音声 — 笑い声、ため息、環境音',
            'ライセンス': 'MIT',
            '最終更新': '2024/08/19 ⚠',
          },
          {
            'ツール': '[ElevenLabs](https://elevenlabs.io)',
            '最適な用途': '自前でホストしたくないチーム向けのマネージドクラウドAPI、商用音声クローン対応',
            'ライセンス': 'プロプライエタリ(有料クラウドAPI)',
            '最終更新': '—',
          },
          {
            'ツール': '[F5-TTS](https://github.com/SWivid/F5-TTS)',
            '最適な用途': '参照クリップからのゼロショット音声クローン',
            'ライセンス': 'コードMIT、モデルCC-BY-NC',
            '最終更新': '2026/12/08',
          },
          {
            'ツール': '[Kokoro](https://github.com/hexgrad/kokoro)',
            '最適な用途': '82Mの小型モデル。CPU動作、クローン非対応',
            'ライセンス': 'Apache-2.0',
            '最終更新': '2025/08/06 ⚠',
          },
          {
            'ツール': '[Kitten TTS](https://github.com/KittenML/KittenTTS)',
            '最適な用途': '超小型のCPU向けモデル。1.7B版はクローン対応',
            'ライセンス': 'Apache-2.0、1.7Bは独自',
            '最終更新': '2026/12/11',
          },
        ],
        note: '⚠＝3か月以上プロジェクトの更新がなく、保守されていない可能性がある。利用前に確認してほしい。PromptQuorumはF5-TTS、Kokoro、Kitten TTSを検証していない。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'PiperとChatterbox TTSの主な違いは何か?',
            a: 'Piperは固定の事前学習済み音声セットを持ちクローン機能を持たない軽量なCPU専用TTSエンジンである。ChatterboxはResemble AI製の5億パラメータLlamaベースモデルで、短い参照音声から特定の声をクローンし、GPUアクセラレーションで最良の性能を発揮する。両者は同じ軸で競合するのではなく、異なる課題を解決する。',
          },
          {
            q: 'PiperはChatterboxのように音声をクローンできるか?',
            a: 'できない。Piperはダウンロードして選択した事前学習済み音声モデルからのみ音声を合成し、参照音声サンプルから新しい声を生成する仕組みは持たない。音声クローンには代わりにChatterboxまたはXTTS v2を使用すること。',
          },
          {
            q: 'Chatterboxの実行にGPUは必要か?',
            a: '厳密には必須ではない — Chatterboxは`device="cpu"`をサポートしている — が、公表されている低レイテンシ・リアルタイム性能は`device="cuda"`によるGPUアクセラレーションを前提としている。CPUのみのChatterboxはオフラインのバッチ生成には実用的だが、GPU利用時より明確に低速になる。CPU向けとしてResemble AIが用意しているのはChatterbox-Nanoである。',
          },
          {
            q: 'PiperにはGPUが必要か?',
            a: '不要。PiperはRaspberry Piを含むCPU専用ハードウェア上でリアルタイム動作するよう設計されている。onnxruntime-gpuパッケージによる任意のCUDA GPUアクセラレーションでスループットを高めることも可能だが、必須ではない。',
          },
          {
            q: 'Chatterboxはどのライセンスを使っているか?',
            a: 'ChatterboxはGitHubリポジトリresemble-ai/chatterboxのLICENSEファイルによればMITライセンスである — 著作権表示とライセンス文の保持といった最小限の条件で商用利用、改変、再配布を許可する寛容なライセンス。',
          },
          {
            q: 'Piperはどのライセンスを使っており、変更はあったか?',
            a: '現在活発に保守されているOHF-Voice/piper1-gplリポジトリはGPL-3.0-or-laterライセンスである。元のrhasspy/piperリポジトリは、開発がOpen Home Foundationへ移った2025年10月6日にアーカイブされる前はMITライセンスだった。Piperをクローズドソース製品に組み込む前に現行ライセンスを確認すること。',
          },
          {
            q: 'ブラインドテストでChatterboxがElevenLabsに勝っているというのは本当か?',
            a: 'Resemble AIはそう主張している。[モデルページ](https://www.resemble.ai/learn/models/chatterbox)はブラインド評価でChatterboxがElevenLabsを一貫して上回るとし、リポジトリはChatterbox-Turbo対ElevenLabs Turbo v2.5のPodonosレポートにリンクしている。いずれも開発元の主張で、PromptQuorumは再現していない。',
          },
          {
            q: 'Chatterboxが声をクローンするにはどれくらいの参照音声が必要か?',
            a: 'Resemble AIのモデルページは5秒としており、リポジトリの例では10秒のクリップを使う。話者が1人のきれいな録音を使うのが妥当。',
          },
          {
            q: 'ローカル音声アシスタントにはどちらを使うべきか?',
            a: 'ほとんどの場合はPiperである。音声アシスタントは通常控えめなCPU専用ハードウェアで動作し、特定の人物の声をクローンする必要はない — PiperのリアルタイムなCイス性能とGPU非依存性は、まさにこの用途に直結しており、Home Assistantがローカル音声操作向けに開発したのもPiperである。',
          },
          {
            q: '同じプロジェクトでPiperとChatterboxを併用できるか?',
            a: '可能である — 技術的な衝突はない。一般的なパターンは、高速で汎用的なCPUのみのナレーションにはPiperを使い、クローンされた声や感情表現が必要なコンテンツの一部にのみChatterboxを使い、GPUという追加要件を実際に必要な箇所だけで受け入れるというものである。',
          },
          {
            q: 'Chatterboxはまだ保守されている？',
            a: 'されていない。[リポジトリ](https://github.com/resemble-ai/chatterbox)によると2026年8月時点で終了した研究で、サポート・更新・有料プランはない。Resemble AIは[ディープフェイク検出に注力する理由を説明している](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection)。MITライセンスのコードとモデルは引き続きダウンロードして利用できる。',
          },
          {
            q: 'Piperは日本語などどの言語・音声に対応している？',
            a: 'Piperの[音声一覧](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md)は日本語、フランス語、ドイツ語、スペイン語、韓国語、アラビア語、中国語など数十言語を掲載している。ただし日本語の`hi_fi_captain`と韓国語の`kss`は非商用データセット由来なので、商用利用では注意が必要。PromptQuorumはこれらの音声を検証していない。',
          },
          {
            q: 'Piper TTSの代替は？',
            a: '用途による。[Kokoro](https://github.com/hexgrad/kokoro)と[Kitten TTS](https://github.com/KittenML/KittenTTS)はGPUなしでも動く小型モデル。[F5-TTS](https://github.com/SWivid/F5-TTS)は声をクローンできるが、学習済みモデルは非商用（CC-BY-NC）。[XTTS v2](/ja/power-local-llm/xtts-v2-review)は17言語でクローンできるが非商用ライセンス。PromptQuorumはF5-TTS、Kokoro、Kitten TTSを検証していない。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'PiperとChatterboxは実質的に競合関係にあるのではなく、異なる問いに答えるツールである。「GPUのないハードウェアで高速・信頼性の高い完全ローカルな音声合成をどう実現するか」という問いなら、Piperがその実証済みの答えである — Raspberry Piでのリアルタイム動作、クローンは不要かつ提供されておらず、`pip install piper-tts`だけで導入できる。「短い参照音声から特定の声に新しいことを話させるにはどうするか」という問いなら、Chatterboxはまさにそのために作られている — MITライセンス、5億パラメータのLlamaベース、感情表現を調整するexaggerationパラメータを備えるが、その代わりに良好に動かすにはGPUが欲しくなる。ChatterboxがブラインドテストでElevenLabsに対して優位だと報告している点は知っておく価値があるが、それはResemble AI自身の主張であり、独立して検証された結果ではないため、確立した事実としてではなくマーケティング上の根拠として重み付けすべきである。ほとんどのローカル音声アシスタントおよび組み込みプロジェクトでは、まずPiperから始め、特定の声のクローンが実際に必要になった時点でChatterboxに手を伸ばすとよい。それぞれをより深く知りたい場合は、PromptQuorum独自の[Piper TTSレビュー](/ja/power-local-llm/piper-tts-review)や[XTTS v2レビュー](/ja/power-local-llm/xtts-v2-review)も併せて参照してほしい。選択を左右する点が1つある。Chatterboxは2026年8月に開発終了した。新規プロジェクトでクローンが必要なら、更新が続く代替と比較し、そのモデルライセンスを確認したい。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[GitHub上のOHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) — 現在活発に保守されているPiperリポジトリ:README、ドキュメント、ライセンス、リリース履歴。',
          '[GitHub上のrhasspy/piper](https://github.com/rhasspy/piper) — 元のPiperリポジトリで現在はアーカイブ済み(MITライセンス)、2025年10月6日にアーカイブ。',
          '[GitHub上のresemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) — Chatterboxの公式リポジトリ:README、ライセンス、インストールおよび使用方法のドキュメント。',
          '[Resemble AI：Chatterboxモデルページ](https://www.resemble.ai/learn/models/chatterbox) — 5秒クローンとElevenLabsに関する記述。',
          '[Piper TTSレビュー](/ja/power-local-llm/piper-tts-review) — 2025年のライセンス変更の経緯を含む、PromptQuorum独自のPiperレビュー。',
          '[Resemble AI：ディープフェイク検出に注力する理由](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection) — 音声AI製品から撤退した経緯の説明。',
          '[Piperの音声ライセンス](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md)と[商用利用リスト](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — 音声ごとの条件。',
          '[Home Assistant：ローカル音声アシスタント](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Raspberry Pi 4でのPiper。',
          'GitHubの[F5-TTS](https://github.com/SWivid/F5-TTS)、[Kokoro](https://github.com/hexgrad/kokoro)、[Kitten TTS](https://github.com/KittenML/KittenTTS) — ライセンスと更新日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Piper TTSレビュー](/ja/power-local-llm/piper-tts-review) — Piperの経緯全体、インストール手順、ライセンスの詳細解説。',
          '[XTTS v2レビュー](/ja/power-local-llm/xtts-v2-review) — 非商用ライセンスのもう一つのゼロショット音声クローンモデル、多言語クローンが必要な読者向けに比較。',
          '[ローカルTTSと音声クローンのライセンス:Piper、XTTS v2、F5-TTS、Coqui](/ja/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — ローカルTTSエンジン全体にわたるライセンスの詳細解説。',
          '[ElevenLabs対Piper対XTTS v2](/ja/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — 自前でホストすべきかを判断する読者向けのクラウド対ローカル比較。',
          '[Build a Fully Offline Voice Assistant in 2026](/ja/power-local-llm/build-local-voice-assistant-2026) — Piperをローカルの大規模言語モデルおよび音声認識エンジンと組み合わせ、完全な音声パイプラインを構築する。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper対Chatterbox TTS比較(2026年版):高速ローカル音声か音声クローンか',
      description:
        'Piper対Chatterbox TTSを比較。PiperはRaspberry PiのCPUで固定音声によるローカル合成、ChatterboxはGPUで短い音声から声をクローン。実コマンド、現行ライセンス、選び方を解説。',
      url: 'https://www.promptquorum.com/ja/power-local-llm/piper-vs-chatterbox-tts',
      inLanguage: 'ja',
      datePublished: '2026-09-11',
      dateModified: '2026-12-13',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'ローカルで自己ホストするテキスト読み上げツールを評価する開発者' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Chatterbox' },
        { '@type': 'Thing', name: 'テキスト読み上げ' },
        { '@type': 'Thing', name: '音声クローン' },
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/ja/power-local-llm/piper-vs-chatterbox-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ホーム', item: 'https://www.promptquorum.com/ja' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ja/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper対Chatterbox TTS比較(2026年版)', item: 'https://www.promptquorum.com/ja/power-local-llm/piper-vs-chatterbox-tts' },
      ],
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-chatterbox-tts-hero-zh.webp',
    title: 'Piper对比Chatterbox TTS(2026):快速本地语音还是声音克隆?',
    seoTitle: 'Piper vs Chatterbox TTS 2026对比',
    intro:
      'Piper和Chatterbox都是免费的开源文本转语音引擎,但解决的问题不同。[Piper](/zh/power-local-llm/piper-tts-review)目前由[Open Home Foundation](https://www.openhomefoundation.org/)在[OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)维护,是一款轻量级神经网络TTS引擎,专为在纯CPU硬件(包括树莓派)上实时运行而设计,使用一组固定的预训练音色。[Chatterbox](https://github.com/resemble-ai/chatterbox)由[Resemble AI](https://www.resemble.ai/)发布,是一个基于Llama架构、参数量为5亿的模型,专为从短参考音频进行零样本声音克隆而设计,并带有控制情感强度的exaggeration参数,最适合在GPU上运行。本文对比两者真实的安装命令、当前许可证、硬件要求,以及针对不同项目该如何选择。请注意：Chatterbox已停止维护。其[代码仓库](https://github.com/resemble-ai/chatterbox)称自2026年8月起它属于已退役的研究项目，代码仍以MIT许可证公开。',
    metaDescription:
      'Piper与Chatterbox TTS对比:Piper在树莓派CPU上用固定音色进行本地语音合成,Chatterbox在GPU上从一段短音频克隆声音。提供真实命令、当前许可证及选型建议。',
    twitterDescription:
      'Piper对比Chatterbox TTS 2026:一个是能在树莓派上运行的超轻量CPU引擎,另一个是来自Resemble AI、需要GPU的声音克隆模型。真实命令、当前许可证(GPL-3.0对比MIT),以及实际该如何选择。',
    audience:
      '构建本地语音助手、配音/旁白流程或离线应用,需要在快速固定音色合成与零样本声音克隆之间做出选择的开发者。',
    readTime: '阅读约12分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Chatterbox TTS',
    targetKeywords: [
      'piper vs chatterbox tts',
      'chatterbox tts',
      'piper tts',
      'chatterbox vs piper',
      '本地tts对比',
      'chatterbox tts 许可证',
      'piper tts 许可证',
      '最佳本地tts声音克隆',
    ],
    current_models_mentioned: ['Piper 1.9.1', 'Chatterbox', 'Chatterbox Multilingual V3', 'Chatterbox-Turbo', 'Chatterbox-Nano', 'F5-TTS', 'Kokoro', 'Kitten TTS'],
    current_hardware_mentioned: ['CPU', 'Raspberry Pi', 'NVIDIA GPU(CUDA)'],
    leadAnswerBlock:
      '**如果需要在纯CPU硬件上使用一组固定预训练音色进行快速本地文本转语音,请使用Piper;如果需要从一段短参考音频克隆特定声音且有GPU可用,请使用Chatterbox。** Piper(`pip install piper-tts`)可在树莓派上实时运行,目前采用Open Home Foundation的[GPL-3.0-or-later](https://github.com/OHF-Voice/piper1-gpl)许可证。Chatterbox(`pip install chatterbox-tts`)是Resemble AI发布的参数量为5亿的Llama架构模型,[采用MIT许可证](https://github.com/resemble-ai/chatterbox),可从约5至10秒的参考音频克隆声音,并提供控制情感强度的exaggeration参数,实时使用建议启用GPU加速。**警告：Chatterbox已退役。** Resemble AI表示自2026年8月起不再提供支持和更新，最后一次代码改动在2026年7月21日。Piper仍在持续发布（1.9.1版，2026年12月11日）。',
    quickAnswerTop: {
      question: '本地文本转语音应该用Piper还是Chatterbox?',
      answer:
        '如果你的优先级是在没有GPU的硬件上追求速度和低资源占用,请使用Piper——它可在树莓派上实时运行,不支持声音克隆,每种语言使用一组固定的预训练音色。如果需要从一段短参考音频克隆特定人物的声音且能在GPU上运行,则改用Chatterbox:它可从约5至10秒的参考音频生成零样本声音克隆,并带有控制情感强度的exaggeration参数,代价是计算量明显高于Piper。Piper目前采用GPL-3.0-or-later许可证(2025年开发迁移至Open Home Foundation后,由原来的MIT许可证变更而来);Chatterbox采用MIT许可证。两者都不能直接替代对方——Piper完全无法克隆声音,而Chatterbox也不像Piper那样为纯CPU、实时嵌入式部署而设计。需要注意的是，Chatterbox自2026年8月起已退役，不会再有更新。',
      bullets: [
        'Piper:固定预训练音色,不支持克隆,可在CPU上实时运行(支持树莓派),目前采用GPL-3.0-or-later许可证。',
        'Chatterbox:可从约5-10秒参考音频进行零样本声音克隆,基于5亿参数的Llama架构,采用MIT许可证。',
        'Chatterbox新增exaggeration参数以控制情感强度;Piper没有情感控制功能。',
        'Chatterbox在GPU(`device="cuda"`)上实时生成效果最佳;Piper完全不需要GPU。',
        'Chatterbox的发布方Resemble AI通过第三方平台报告了盲测评审员对ElevenLabs的偏好数据——这是厂商自行发布的说法,PromptQuorum未独立验证。',
        '两者软件本身均免费,无付费档位。',
        'Chatterbox自2026年8月起为已退役研究项目（无更新、无支持）；Piper 1.9.1发布于2026年12月11日。',
      ],
      updatedDate: '2026-12-13',
    },
    toc: [
      { label: '快速解答', anchor: 'quick-answer' },
      { label: '两款工具各自的实际功能', anchor: 'what-they-do' },
      { label: '并排对比', anchor: 'comparison' },
      { label: '真实使用示例', anchor: 'usage-examples' },
      { label: '许可证与硬件成本', anchor: 'license-cost' },
      { label: '谁应该用哪一个', anchor: 'who-should-use' },
      { label: '两者都不适合的场景', anchor: 'limitations' },
      { label: '替代方案', anchor: 'alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '信息来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper是一款轻量级、纯CPU运行的神经网络文本转语音引擎,使用固定预训练音色、不支持声音克隆,目前采用GPL-3.0-or-later许可证;Chatterbox是Resemble AI发布的5亿参数Llama架构模型,采用MIT许可证,可从一段短参考音频克隆声音,在GPU上运行效果最佳。',
          },
          {
            type: 'plain-terms',
            text: 'Piper是一款能在几乎任何电脑上快速朗读文本的工具,使用别人已经录制并训练好的声音。Chatterbox则能从一段短录音中复制特定人物的声音,再用这个声音说出新的句子,但需要更强的显卡才能快速完成。',
          },
        ],
        items: [
          'Piper:不支持声音克隆,每种语言使用固定音色,可在CPU上实时运行(支持树莓派),许可证为GPL-3.0-or-later。',
          'Chatterbox:可从约5-10秒音频进行零样本声音克隆,基于5亿参数的Llama架构,MIT许可证,建议使用GPU。',
          'Chatterbox带有控制情感强度的exaggeration参数;Piper没有情感控制功能。',
          'Resemble AI报告Chatterbox在盲测中相对ElevenLabs更受青睐——这是模型发布方自身的说法,而非PromptQuorum的调查结论。',
          '两个项目均为免费开源软件,无许可费用。',
          '应根据硬件条件和是否需要克隆功能来选择,而非抽象地比较"谁更好"——两者解决的是不同的问题。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Chatterbox已停止维护。[官方仓库](https://github.com/resemble-ai/chatterbox)声明，自2026年8月起它是已退役的研究项目，没有支持、更新或付费服务；最后一次代码改动在2026年7月21日。基于它开发前请先确认这一点。Piper最新版1.9.1发布于2026年12月11日。',
          },
          {
            type: 'note',
            text: 'Piper的许可证在2025年随着活跃开发迁移至Open Home Foundation而从MIT变为GPL-3.0-or-later。如果你此前是在假设其为MIT许可证的情况下评估Piper的,在将其嵌入闭源产品前请重新核实——详见下方"许可证与硬件成本"部分。',
          },
        ],
      },
      whatTheyDo: {
        id: 'what-they-do',
        title: '两款工具各自的实际功能',
        content: [
          '**Piper和Chatterbox都能将文本转换为语音,但采用的架构根本不同,解决的问题也不同。** Piper针对固定音色库的速度和低资源占用进行优化;Chatterbox则针对按需克隆特定声音进行优化。',
        ],
        items: [
          '**Piper:快速、固定音色、CPU优先的合成方式。** Piper使用[espeak-ng](https://github.com/espeak-ng/espeak-ng)将文本转换为音素,再用导出到[ONNX Runtime](https://onnxruntime.ai/)的VITS风格模型从这些音素合成波形,这正是它能在树莓派上实时运行的原因。每种音色都是单独训练、可下载的模型——没有从样本生成新音色的机制。',
          '**Chatterbox：基于Llama架构的零样本声音克隆。** 原版Chatterbox模型参数量为5亿。Resemble AI的[模型页面](https://www.resemble.ai/learn/models/chatterbox)称5秒音频即可克隆声音，仓库示例使用10秒片段；无需额外训练。',
          '**Exaggeration情感强度控制(仅限Chatterbox)。** Chatterbox提供`exaggeration`参数(默认值0.5),用于调整生成语音的情感强度;项目自身的文档指出,调高该值往往会加快语速,而降低`cfg`(无分类器引导)设置可通过更慢、更从容的节奏来补偿。',
          '**Chatterbox系列。** 仓库还列出了Chatterbox-Turbo（350M，英语）、Chatterbox-Nano（110M，英语，Resemble AI称在8核CPU上比实时快3倍）和Multilingual V3（500M，23种以上语言）。Turbo会忽略`exaggeration`和`cfg`设置。[PyPI](https://pypi.org/project/chatterbox-tts/)上的0.1.7版（2026年3月）早于V3和Nano，使用它们需从源码安装。PromptQuorum未测试这些模型。',
          '**神经网络水印(仅限Chatterbox)。** Chatterbox生成的每段音频都包含一个由Resemble AI设计的不可感知的[Perth水印](https://github.com/resemble-ai/chatterbox),旨在经受MP3压缩和常见音频编辑后依然存在,目的是让AI生成的语音事后可被识别。',
          '**Piper没有克隆、情感控制或水印功能**——这是一款刻意保持功能范围较窄的工具,以此换取纯CPU的速度和小得多的资源占用。',
        ],
        note: 'Piper和Chatterbox并非可互相替代的工具——具体的取舍请参见下方"并排对比"和"谁应该用哪一个"部分。',
      },
      comparison: {
        id: 'comparison',
        title: '并排对比',
        content: [
          '**Piper在速度和硬件成本上占优,Chatterbox在声音克隆和表现力上占优。** 两者都不是对方的全面升级版——下表列出了应决定你选择的具体差异。',
        ],
        itemHeadings: true,
        columns: ['特性', 'Piper', 'Chatterbox'],
        rows: [
          {
            '特性': '主要用途',
            'Piper': '纯CPU/嵌入式硬件上的实时语音',
            'Chatterbox': '零样本声音克隆与富有表现力的旁白',
          },
          {
            '特性': '声音克隆',
            'Piper': '不支持——仅有固定预训练音色',
            'Chatterbox': '支持——来自约5-10秒的参考音频',
          },
          {
            '特性': '情感控制',
            'Piper': '无',
            'Chatterbox': '有——`exaggeration`参数',
          },
          {
            '特性': '架构',
            'Piper': 'VITS风格,ONNX Runtime,espeak-ng音素',
            'Chatterbox': '5亿参数的Llama架构',
          },
          {
            '特性': '硬件',
            'Piper': 'CPU(支持树莓派);CUDA可选',
            'Chatterbox': '建议GPU；Nano可在CPU运行（厂商说法）',
          },
          {
            '特性': '当前许可证',
            'Piper': 'GPL-3.0-or-later',
            'Chatterbox': 'MIT',
          },
          {
            '特性': '发布方/维护方',
            'Piper': 'Open Home Foundation',
            'Chatterbox': 'Resemble AI',
          },
          {
            '特性': '水印',
            'Piper': '无',
            'Chatterbox': '有——Perth神经网络水印',
          },
          {
            '特性': '项目状态',
            'Piper': '活跃：1.9.1（2026年12月11日）',
            'Chatterbox': '2026年8月起退役',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: '真实使用示例',
        content: [
          '以下命令来自各自项目官方记录的CLI和Python API。',
        ],
        codeBlock: `# ── Piper:在CPU上安装并合成 ─────────────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-joe-medium
python3 -m piper_tts -m en_US-joe-medium -f test.wav -- "This is a test."

# Piper Python API
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-joe-medium.onnx")
with open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Hello from Piper.", wav_file)

# ── Chatterbox:安装并克隆一个声音 ────────────────────────────
pip install chatterbox-tts

import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

device = "cuda"  # 建议使用GPU;"cpu"也可运行,但明显更慢
model = ChatterboxTTS.from_pretrained(device=device)

# 使用模型默认音色生成
wav = model.generate("This is a test.")
ta.save("output.wav", wav, model.sr)

# 从短参考音频进行零样本克隆,并设置情感强度
AUDIO_PROMPT_PATH = "reference_voice.wav"
wav = model.generate(
    "This is the cloned voice speaking a new sentence.",
    audio_prompt_path=AUDIO_PROMPT_PATH,
    exaggeration=0.6,
)
ta.save("output_cloned.wav", wav, model.sr)`,
        codeLanguage: 'python',
        note: '以上两组命令均来自各项目自身的README——部署前请查阅[OHF-Voice/piper1-gpl最新文档](https://github.com/OHF-Voice/piper1-gpl)和[resemble-ai/chatterbox最新文档](https://github.com/resemble-ai/chatterbox),因为参数和默认值可能随版本变化。自Piper 1.9.0起，Python包名为`piper_tts`，旧名`piper`已弃用。示例使用`en_US-joe-medium`，它列在Piper的[可商用清单](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md)中。',
        items: [
          '**Piper完全无需任何GPU配置**——`pip install piper-tts`会自动拉取其ONNX Runtime的CPU依赖。',
          '**Chatterbox可在CPU上运行**(`device="cpu"`),但其记录的实时生成和低延迟性能是以GPU加速为前提的。',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: '许可证与硬件成本',
        content: [
          '**Piper目前维护的仓库[OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)采用GPL-3.0-or-later许可证。** 这是相对原始仓库[rhasspy/piper](https://github.com/rhasspy/piper)的变化——rhasspy/piper在2025年10月6日被归档(设为只读)之前一直采用MIT许可证。GPL-3.0属于著佐权(copyleft)许可:将Piper作为外部工具使用(CLI、Python包,或作为独立进程调用的Web服务器)通常不会使你自己的应用受GPL约束,但如果分发经过修改的Piper自身源代码,则必须以相同许可证发布这些修改。这并非法律建议——在进行涉及修改并再分发Piper源代码的商业部署前,请咨询律师。',
          '**Chatterbox采用MIT许可证**,可通过[resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox)在GitHub上的`LICENSE`文件确认——这是一种宽松许可证,只需保留版权声明和许可证文本等最低条件即可允许商业使用、修改和再分发。',
          '**真正的差异化因素是硬件成本,而非许可费用——两个项目都是免费软件。** Piper可在树莓派这样简朴的CPU硬件上实时运行,因此除了已有的设备之外,其实际成本几乎为零。Chatterbox记录的低延迟性能以GPU加速(`device="cuda"`)为前提;要让其良好运行通常意味着需要预算一块支持CUDA的GPU,无论是消费级NVIDIA显卡还是租用的云GPU实例,因为纯CPU推理明显更慢。Resemble AI称更小的Chatterbox-Nano可在CPU上运行；PromptQuorum未测试。',
        ],
        faqs: [
          {
            q: 'Piper的语音可以免费商用吗？',
            a: '并非全部。GPL-3.0-or-later只覆盖引擎，不覆盖语音模型：每个语音都有自己的[MODEL_CARD](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md)。以Lessac为基础的语音（包括`en_US-lessac-medium`）源自禁止商用的语料库。项目维护着一份[整个训练链都允许商用的语音清单](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md)。本内容不构成法律意见。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '谁应该用哪一个',
        content: [
          '**如果你的项目运行在纯CPU或嵌入式硬件上且不需要声音克隆,请使用Piper。** 如果需要从一段短参考音频克隆特定声音且能在GPU上运行,请使用Chatterbox。这个决定取决于这两个约束条件,而非笼统的质量偏好。',
        ],
        items: [
          '**语音助手与嵌入式设备 → Piper。** 在树莓派或类似低功耗硬件上不依赖GPU实现实时性能,正是Piper的设计初衷——[Home Assistant](https://www.home-assistant.io/)的本地语音控制所用的Piper正是为此开发的。',
          '**无障碍工具与屏幕阅读器 → Piper。** 在简朴硬件上提供固定、可靠的音色和低延迟,在这里比表现力或克隆功能更重要。',
          '**以特定声音进行有声书旁白或配音 → Chatterbox。** 从短参考音频进行零样本克隆,结合调节节奏和表现力的exaggeration参数,适合需要一致、易识别声音的旁白工作。',
          '**个性化或品牌化语音产品 → Chatterbox。** 如果产品的价值主张依赖某个特定的克隆声音——旁白者、品牌吉祥物、拥有特定人设的个人助理——Piper完全无法做到这一点;Chatterbox正是为此而生。',
          '**处理高通话量的低预算纯CPU服务器集群 → Piper。** Piper的低资源占用在许多并发的纯CPU实例上比依赖GPU的模型更容易预测地扩展。',
          '**如果拿不定主意,先从Piper开始。** 它不依赖GPU,一条`pip install piper-tts`命令即可安装完成,能覆盖"朗读这段文字"这种没有克隆需求的常见场景。只有当项目确实需要克隆某个特定声音时,再转向Chatterbox。',
        ],
      },
      limitations: {
        id: 'limitations',
        title: '两者都不适合的场景',
        content: [
          '两款工具在各自核心设计目标之外都存在真实的局限性。',
        ],
        items: [
          '**Piper完全无法从样本克隆声音。** 只要需求中有任何部分涉及从参考音频还原特定人物的声音,无论硬件限制如何,Piper都是错误的选择——请改用Chatterbox或[XTTS v2](/zh/power-local-llm/xtts-v2-review)。',
          '**在纯CPU硬件上,Chatterbox不适合实时使用。** 它可以在CPU上运行(`device="cpu"`),但其记录的低延迟性能是以GPU加速为前提的;应将纯CPU的Chatterbox视为适合离线批量生成,而非交互式实时语音。例外是Chatterbox-Nano，Resemble AI称它可用于CPU。',
          '**两款工具都未涉及克隆真实人物声音时的同意问题。** 在未经本人知晓或同意的情况下克隆或合成真实、可识别人物的声音,会引发同意、公开权,乃至潜在欺诈或冒充等问题,这些问题与两个项目的软件许可证无关——无论使用哪款工具、无论商业还是个人场景,这些问题都同样适用。',
          '**Piper当前仓库中的GPL-3.0对闭源再分发构成实质性约束。** 如果某次部署涉及修改并在闭源产品中再分发Piper自身的源代码,则适用当前仓库的GPL-3.0-or-later条款——这在原始MIT许可的仓库下并不存在,因此2025年10月之前制定的计划应重新核实。',
          '**“优于ElevenLabs”是厂商说法，并非独立评测。** 仓库链接了Resemble AI的[Podonos](https://www.podonos.com/)评测，包括Chatterbox-Turbo对ElevenLabs Turbo v2.5。PromptQuorum未复现这些结果。',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '替代方案',
        itemHeadings: true,
        columns: ['工具', '最适合场景', '许可证', '最后更新'],
        rows: [
          {
            '工具': '[XTTS v2](/zh/power-local-llm/xtts-v2-review)',
            '最适合场景': '从约6秒音频实现跨17种语言的声音克隆',
            '许可证': 'CPML(非商业)',
            '最后更新': '2023/12/11 ⚠',
          },
          {
            '工具': '[Coqui TTS工具包](/zh/power-local-llm/coqui-tts-review)',
            '最适合场景': '支持多语言、多后端(VITS、Tacotron2、XTTS)的灵活工具包',
            '许可证': 'MPL-2.0',
            '最后更新': '2026/12/10',
          },
          {
            '工具': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)',
            '最适合场景': '风格扩散语音合成；LibriTTS模型可适应新说话人',
            '许可证': '代码MIT，模型有条件',
            '最后更新': '2024/08/10 ⚠',
          },
          {
            '工具': '[Bark](/zh/power-local-llm/bark-tts-review)',
            '最适合场景': '富有表现力的非语音音频——笑声、叹息、环境声',
            '许可证': 'MIT',
            '最后更新': '2024/08/19 ⚠',
          },
          {
            '工具': '[ElevenLabs](https://elevenlabs.io)',
            '最适合场景': '面向不想自行托管的团队的托管云API,支持商业声音克隆',
            '许可证': '专有(付费云API)',
            '最后更新': '—',
          },
          {
            '工具': '[F5-TTS](https://github.com/SWivid/F5-TTS)',
            '最适合场景': '基于参考片段的零样本声音克隆',
            '许可证': '代码MIT，模型CC-BY-NC',
            '最后更新': '2026/12/08',
          },
          {
            '工具': '[Kokoro](https://github.com/hexgrad/kokoro)',
            '最适合场景': '82M小模型，可在CPU运行，不支持克隆',
            '许可证': 'Apache-2.0',
            '最后更新': '2025/08/06 ⚠',
          },
          {
            '工具': '[Kitten TTS](https://github.com/KittenML/KittenTTS)',
            '最适合场景': '超小CPU模型；1.7B版本支持克隆',
            '许可证': 'Apache-2.0；1.7B自有',
            '最后更新': '2026/12/11',
          },
        ],
        note: '⚠ 表示项目超过三个月没有更新，可能已无人维护，使用前请确认。PromptQuorum未测试F5-TTS、Kokoro和Kitten TTS。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Piper和Chatterbox TTS之间的主要区别是什么?',
            a: 'Piper是一款轻量级纯CPU文本转语音引擎,使用一组固定的预训练音色,不具备克隆能力。Chatterbox是Resemble AI发布的5亿参数Llama架构模型,可从一段短参考音频克隆特定声音,在GPU加速下效果最佳。两者解决的是不同的问题,而非在同一维度上竞争。',
          },
          {
            q: 'Piper能像Chatterbox那样克隆声音吗?',
            a: '不能。Piper只能从你下载并选择的预训练音色模型合成语音;它没有任何机制可以从参考音频样本生成新的声音。若需要声音克隆,请改用Chatterbox或XTTS v2。',
          },
          {
            q: '运行Chatterbox需要GPU吗?',
            a: '并非严格必须——Chatterbox支持`device="cpu"`——但其记录的低延迟实时性能是以通过`device="cuda"`实现GPU加速为前提的。纯CPU运行的Chatterbox适合离线批量生成,但明显比GPU慢。Resemble AI面向CPU使用的版本是Chatterbox-Nano。',
          },
          {
            q: 'Piper需要GPU吗?',
            a: '不需要。Piper专为在纯CPU硬件(包括树莓派)上实时运行而设计。可通过onnxruntime-gpu软件包启用可选的CUDA GPU加速以提高吞吐量,但这并非必需。',
          },
          {
            q: 'Chatterbox使用什么许可证?',
            a: '根据GitHub仓库resemble-ai/chatterbox中的LICENSE文件,Chatterbox采用MIT许可证——这是一种宽松许可证,只需满足最低条件即可允许商业使用、修改和再分发。',
          },
          {
            q: 'Piper使用什么许可证,是否发生过变化?',
            a: '目前积极维护的OHF-Voice/piper1-gpl仓库采用GPL-3.0-or-later许可证。原始的rhasspy/piper仓库在2025年10月6日、开发迁移至Open Home Foundation之际被归档,归档前采用MIT许可证。在将Piper嵌入闭源产品前请核实当前许可证。',
          },
          {
            q: 'Chatterbox在盲测中真的胜过ElevenLabs吗?',
            a: '这是Resemble AI的说法：其[模型页面](https://www.resemble.ai/learn/models/chatterbox)称Chatterbox在盲测中持续优于ElevenLabs，仓库还链接了Chatterbox-Turbo对ElevenLabs Turbo v2.5的Podonos报告。这些都是发布方的声明，PromptQuorum未复现。',
          },
          {
            q: 'Chatterbox克隆一个声音需要多少参考音频?',
            a: 'Resemble AI的模型页面称5秒即可，仓库示例使用10秒片段。建议使用单一说话人的干净录音。',
          },
          {
            q: '本地语音助手应该用哪一个?',
            a: '几乎在所有情况下都应选择Piper。语音助手通常运行在简朴的纯CPU硬件上,也不需要克隆特定人物的声音——Piper的实时CPU性能和不依赖GPU的特性直接契合这一用例,Home Assistant也正是为本地语音控制开发了它。',
          },
          {
            q: '能在同一个项目中同时使用Piper和Chatterbox吗?',
            a: '可以——两者之间没有技术冲突。常见的做法是将Piper用于快速、通用的纯CPU旁白,而Chatterbox仅用于需要克隆或富有情感表现力声音的那部分内容,仅在确实需要的地方接受额外的GPU需求。',
          },
          {
            q: 'Chatterbox还在维护吗？',
            a: '没有。[仓库](https://github.com/resemble-ai/chatterbox)说明，自2026年8月起Chatterbox是已退役的研究项目，没有支持、更新或付费服务。Resemble AI[解释了转向深度伪造检测的原因](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection)。MIT许可证下的代码和模型仍可下载使用。',
          },
          {
            q: 'Piper支持中文等哪些语言和语音？',
            a: 'Piper的[语音列表](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md)涵盖数十种语言，包括中文、法语、德语、西班牙语、日语、韩语和阿拉伯语。`zh_CN-chaowen-medium`在可商用清单中，而日语`hi_fi_captain`和韩语`kss`来自非商用数据集。PromptQuorum未测试这些语音。',
          },
          {
            q: 'Piper TTS有哪些替代方案？',
            a: '视需求而定。[Kokoro](https://github.com/hexgrad/kokoro)和[Kitten TTS](https://github.com/KittenML/KittenTTS)是可不依赖GPU运行的小模型。[F5-TTS](https://github.com/SWivid/F5-TTS)可以克隆声音，但预训练模型限非商用（CC-BY-NC）。[XTTS v2](/zh/power-local-llm/xtts-v2-review)支持17种语言克隆，采用非商用许可证。PromptQuorum未测试F5-TTS、Kokoro和Kitten TTS。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'Piper和Chatterbox其实算不上真正的竞争对手——它们回答的是不同的问题。如果问题是"如何在没有GPU的硬件上实现快速、可靠、完全本地的语音合成",Piper就是经过验证的答案:在树莓派上实时运行,无需也不提供声音克隆,一条`pip install piper-tts`即可搞定。如果问题是"如何让特定声音从一段短参考音频出发说出新的内容",Chatterbox正是为此而生,拥有MIT许可证、5亿参数的Llama架构,以及用于调节情感表现的exaggeration参数——代价是要想效果好就需要一块GPU。Chatterbox在盲测中报告相对ElevenLabs的优势值得了解,但这是Resemble AI自身的说法,而非独立验证的结果,应将其视为营销证据而非既定事实来权衡。对于大多数本地语音助手和嵌入式项目,建议先从Piper开始;只有当克隆特定声音成为实际需求时再转向Chatterbox,并可结合PromptQuorum专门的[Piper TTS评测](/zh/power-local-llm/piper-tts-review)或[XTTS v2评测](/zh/power-local-llm/xtts-v2-review)进一步深入了解任意一方。有一点会影响选择：Chatterbox自2026年8月起已退役。新项目如需声音克隆，应与仍在更新的替代方案比较，并确认其模型许可证。',
      },
      sources: {
        id: 'sources',
        title: '信息来源',
        items: [
          '[GitHub上的OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)——积极维护的Piper仓库:README、文档、许可证、发布历史。',
          '[GitHub上的rhasspy/piper](https://github.com/rhasspy/piper)——原始的、现已归档的Piper仓库(MIT许可证),于2025年10月6日归档。',
          '[GitHub上的resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox)——Chatterbox的官方仓库:README、许可证、安装及使用文档。',
          '[Resemble AI：Chatterbox模型页面](https://www.resemble.ai/learn/models/chatterbox) — 5秒克隆及与ElevenLabs比较的说法。',
          '[Piper TTS评测](/zh/power-local-llm/piper-tts-review)——PromptQuorum对Piper的专门评测,包含2025年许可证变更的历史。',
          '[Resemble AI：为何全力投入深度伪造检测](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection) — 关于退出语音AI产品的说明。',
          '[Piper语音许可说明](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md)与[可商用清单](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — 各语音的条款。',
          '[Home Assistant：本地语音助手](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — 树莓派4上的Piper。',
          'GitHub上的[F5-TTS](https://github.com/SWivid/F5-TTS)、[Kokoro](https://github.com/hexgrad/kokoro)和[Kitten TTS](https://github.com/KittenML/KittenTTS) — 许可证与更新日期。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Piper TTS评测](/zh/power-local-llm/piper-tts-review)——Piper的完整历史、安装步骤和许可证深度解析。',
          '[XTTS v2评测](/zh/power-local-llm/xtts-v2-review)——另一款非商业许可的零样本声音克隆模型,为需要跨语言克隆的读者提供对比。',
          '[本地TTS与声音克隆许可证:Piper、XTTS v2、F5-TTS与Coqui](/zh/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts)——覆盖各本地TTS引擎的许可证深度解析。',
          '[ElevenLabs对比Piper对比XTTS v2](/zh/power-local-llm/elevenlabs-vs-local-tts-piper-xtts)——面向正在决定是否自行托管的读者的云端与本地对比。',
          '[Build a Fully Offline Voice Assistant in 2026](/zh/power-local-llm/build-local-voice-assistant-2026)——将Piper与本地大语言模型及语音识别引擎连接,构建完整的语音流程。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper对比Chatterbox TTS(2026):快速本地语音还是声音克隆?',
      description:
        'Piper与Chatterbox TTS对比:Piper在树莓派CPU上用固定音色进行本地语音合成,Chatterbox在GPU上从一段短音频克隆声音。提供真实命令、当前许可证及选型建议。',
      url: 'https://www.promptquorum.com/zh/power-local-llm/piper-vs-chatterbox-tts',
      inLanguage: 'zh',
      datePublished: '2026-09-11',
      dateModified: '2026-12-13',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '评估本地自托管文本转语音工具的开发者' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Chatterbox' },
        { '@type': 'Thing', name: '文本转语音' },
        { '@type': 'Thing', name: '声音克隆' },
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/zh/power-local-llm/piper-vs-chatterbox-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://www.promptquorum.com/zh' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/zh/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper对比Chatterbox TTS(2026)', item: 'https://www.promptquorum.com/zh/power-local-llm/piper-vs-chatterbox-tts' },
      ],
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-chatterbox-tts-hero-pt.webp',
    title: 'Piper vs Chatterbox TTS (2026): voz local rápida ou clonagem de voz?',
    seoTitle: 'Piper vs Chatterbox TTS: comparativo 2026',
    intro:
      'Piper e Chatterbox são dois motores de texto para voz gratuitos e de código aberto, mas resolvem problemas diferentes. O [Piper](/pt/power-local-llm/piper-tts-review), hoje mantido pela [Open Home Foundation](https://www.openhomefoundation.org/) no [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), é um motor TTS neural leve, feito para rodar em tempo real em hardware somente com CPU, incluindo um Raspberry Pi, usando um conjunto fixo de vozes pré-treinadas. O [Chatterbox](https://github.com/resemble-ai/chatterbox), lançado pela [Resemble AI](https://www.resemble.ai/), é um modelo de 0,5 bilhão de parâmetros com base Llama, construído para clonagem de voz zero-shot a partir de um clipe de referência curto, com um controle de exagero para intensidade emocional, idealmente executado em GPU. Este comparativo cobre comandos reais de instalação, as licenças atuais, os requisitos de hardware e qual usar em cada projeto. Observação: o Chatterbox não é mais mantido. Segundo o [repositório](https://github.com/resemble-ai/chatterbox), é pesquisa encerrada desde agosto de 2026; o código continua público sob licença MIT.',
    metaDescription:
      'Piper vs Chatterbox TTS comparados: Piper sintetiza voz local na CPU de um Raspberry Pi com vozes fixas; Chatterbox clona uma voz a partir de um clipe curto na GPU. Comandos reais, licenças atuais e como escolher.',
    twitterDescription:
      'Piper vs Chatterbox TTS 2026: um motor CPU leve que roda em um Raspberry Pi contra um modelo de clonagem de voz que exige GPU, da Resemble AI. Comandos reais, licenças atuais (GPL-3.0 vs MIT) e qual escolher de fato.',
    audience:
      'Desenvolvedores que constroem assistentes de voz locais, pipelines de dublagem/narração ou aplicativos offline e precisam decidir entre síntese rápida com vozes fixas e clonagem de voz zero-shot.',
    readTime: '12 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Chatterbox TTS',
    targetKeywords: [
      'piper vs chatterbox tts',
      'chatterbox tts',
      'piper tts',
      'chatterbox vs piper',
      'comparativo tts local',
      'licença chatterbox tts',
      'licença piper tts',
      'melhor tts local com clonagem de voz',
    ],
    current_models_mentioned: ['Piper 1.9.1', 'Chatterbox', 'Chatterbox Multilingual V3', 'Chatterbox-Turbo', 'Chatterbox-Nano', 'F5-TTS', 'Kokoro', 'Kitten TTS'],
    current_hardware_mentioned: ['CPU', 'Raspberry Pi', 'GPU NVIDIA (CUDA)'],
    leadAnswerBlock:
      '**Use o Piper se você precisa de texto para voz local rápido em hardware somente com CPU e um conjunto fixo de vozes pré-treinadas; use o Chatterbox se precisa clonar uma voz específica a partir de um clipe de referência curto e tem uma GPU disponível.** O Piper (`pip install piper-tts`) roda em tempo real em um Raspberry Pi e atualmente está sob a licença [GPL-3.0-or-later](https://github.com/OHF-Voice/piper1-gpl) da Open Home Foundation. O Chatterbox (`pip install chatterbox-tts`) é um modelo de 0,5B parâmetros com base Llama da Resemble AI, [licenciado sob MIT](https://github.com/resemble-ai/chatterbox), que clona uma voz a partir de cerca de 5 a 10 segundos de áudio de referência e adiciona um controle de exagero para intensidade emocional, com aceleração por GPU recomendada para uso em tempo real. **Atenção: o Chatterbox foi encerrado.** A Resemble AI informa que não há suporte nem atualizações desde agosto de 2026; a última mudança de código é de 21 de julho de 2026. O Piper continua sendo lançado (versão 1.9.1, 11 de dezembro de 2026).',
    quickAnswerTop: {
      question: 'Devo usar Piper ou Chatterbox para texto para voz local?',
      answer:
        'Use o Piper se sua prioridade é velocidade e baixo consumo de recursos em hardware sem GPU — ele roda em tempo real em um Raspberry Pi, não tem clonagem de voz e usa um conjunto fixo de vozes pré-treinadas por idioma. Use o Chatterbox se precisar clonar a voz de uma pessoa específica a partir de um clipe de referência curto e puder rodá-lo em GPU: ele gera clones de voz zero-shot a partir de cerca de 5 a 10 segundos de áudio de referência e inclui um controle de exagero para intensidade emocional, ao custo de um processamento bem maior que o do Piper. O Piper está atualmente sob a licença GPL-3.0-or-later (uma mudança em relação à licença MIT original, desde que o desenvolvimento passou para a Open Home Foundation em 2025); o Chatterbox é licenciado sob MIT. Nenhuma das ferramentas substitui diretamente a outra — o Piper não consegue clonar vozes de forma alguma, e o Chatterbox não é projetado para implantação embarcada em tempo real somente com CPU como o Piper. Lembre-se de que o Chatterbox está encerrado desde agosto de 2026 e não receberá mais atualizações.',
      bullets: [
        'Piper: vozes pré-treinadas fixas, sem clonagem, tempo real em CPU (compatível com Raspberry Pi), atualmente GPL-3.0-or-later.',
        'Chatterbox: clonagem de voz zero-shot a partir de ~5-10 segundos de áudio de referência, base Llama de 0,5B parâmetros, licenciado sob MIT.',
        'O Chatterbox adiciona um parâmetro de exagero para controlar a intensidade emocional; o Piper não tem controle emocional.',
        'O Chatterbox funciona melhor em GPU (`device="cuda"`) para geração em tempo real; o Piper não precisa de GPU nenhuma.',
        'A Resemble AI, publicadora do Chatterbox, relata uma preferência de avaliadores em teste cego em relação ao ElevenLabs via uma plataforma terceirizada — uma alegação publicada pelo fornecedor, não verificada de forma independente pelo PromptQuorum.',
        'Ambos são gratuitos, sem nível pago para o software em si.',
        'O Chatterbox é pesquisa encerrada desde agosto de 2026 (sem atualizações nem suporte); o Piper 1.9.1 saiu em 11 de dezembro de 2026.',
      ],
      updatedDate: '2026-12-13',
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que cada ferramenta realmente faz', anchor: 'what-they-do' },
      { label: 'Comparativo lado a lado', anchor: 'comparison' },
      { label: 'Exemplos reais de uso', anchor: 'usage-examples' },
      { label: 'Licença e custo de hardware', anchor: 'license-cost' },
      { label: 'Quem deve usar qual', anchor: 'who-should-use' },
      { label: 'Para que nenhuma das duas serve bem', anchor: 'limitations' },
      { label: 'Alternativas', anchor: 'alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Piper é um motor de texto para voz neural leve, somente CPU, com vozes pré-treinadas fixas e sem clonagem, atualmente sob a licença GPL-3.0-or-later; o Chatterbox é um modelo de 0,5B parâmetros com base Llama, licenciado sob MIT, da Resemble AI, que clona uma voz a partir de um clipe de referência curto e roda melhor em GPU.',
          },
          {
            type: 'plain-terms',
            text: 'O Piper é a ferramenta que lê texto em voz alta rapidamente em quase qualquer computador, usando vozes que alguém já gravou e treinou. O Chatterbox é a ferramenta que consegue copiar a voz de uma pessoa específica a partir de uma gravação curta e depois falar novas frases com essa voz, mas precisa de uma placa de vídeo mais potente para fazer isso rapidamente.',
          },
        ],
        items: [
          'Piper: sem clonagem de voz, vozes fixas por idioma, tempo real em CPU (compatível com Raspberry Pi), licença GPL-3.0-or-later.',
          'Chatterbox: clonagem de voz zero-shot a partir de ~5-10 segundos de áudio, base Llama de 0,5B parâmetros, licença MIT, GPU recomendada.',
          'O Chatterbox inclui um controle de exagero para intensidade emocional; o Piper não tem controles emocionais.',
          'A Resemble AI relata uma preferência em teste cego em relação ao ElevenLabs para o Chatterbox — uma alegação do próprio publicador do modelo, não uma conclusão do PromptQuorum.',
          'Ambos os projetos são softwares de código aberto gratuitos, sem taxa de licença.',
          'Escolha com base no hardware e na necessidade de clonagem, não em qual é "melhor" de forma abstrata — eles resolvem problemas diferentes.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'O Chatterbox não é mais mantido. O [repositório oficial](https://github.com/resemble-ai/chatterbox) informa que desde agosto de 2026 ele é pesquisa encerrada, sem suporte, atualizações ou plano pago; a última mudança de código é de 21 de julho de 2026. Verifique isso antes de construir sobre ele. A versão mais recente do Piper, 1.9.1, é de 11 de dezembro de 2026.',
          },
          {
            type: 'note',
            text: 'A licença do Piper mudou de MIT para GPL-3.0-or-later em 2025, quando o desenvolvimento ativo passou para a Open Home Foundation. Se você avaliou o Piper antes disso presumindo a licença MIT, verifique novamente antes de embutir a ferramenta em um produto de código fechado — veja a seção Licença e custo de hardware abaixo.',
          },
        ],
      },
      whatTheyDo: {
        id: 'what-they-do',
        title: 'O que cada ferramenta realmente faz',
        content: [
          '**Piper e Chatterbox convertem texto em áudio falado, mas usam arquiteturas fundamentalmente diferentes e resolvem problemas diferentes.** O Piper é otimizado para velocidade e baixo consumo de recursos com um catálogo fixo de vozes; o Chatterbox é otimizado para clonar uma voz específica sob demanda.',
        ],
        items: [
          '**Piper: síntese rápida, com voz fixa, focada em CPU.** O Piper converte texto em fonemas usando o [espeak-ng](https://github.com/espeak-ng/espeak-ng) e depois sintetiza uma forma de onda a partir desses fonemas com um modelo no estilo VITS exportado para o [ONNX Runtime](https://onnxruntime.ai/), o que o torna rápido o suficiente para rodar em tempo real em um Raspberry Pi. Cada voz é um modelo treinado e baixável separadamente — não há mecanismo para gerar uma nova voz a partir de uma amostra.',
          '**Chatterbox: clonagem de voz zero-shot sobre uma base Llama.** O modelo Chatterbox original tem 0,5 bilhão de parâmetros. A [página do modelo](https://www.resemble.ai/learn/models/chatterbox) da Resemble AI diz que ele clona uma voz a partir de cinco segundos de áudio, e os exemplos do repositório usam um clipe de 10 segundos; não é preciso treinar.',
          '**Controle de exagero (somente Chatterbox).** O Chatterbox expõe um parâmetro `exaggeration` (padrão 0,5) que ajusta a intensidade emocional da fala gerada; a própria documentação do projeto observa que aumentá-lo tende a acelerar a fala, e reduzir o valor de `cfg` (orientação livre de classificador) pode compensar com um ritmo mais lento e deliberado.',
          '**A família Chatterbox.** O repositório também lista o Chatterbox-Turbo (350M, inglês), o Chatterbox-Nano (110M, inglês, descrito pela Resemble AI como 3 vezes mais rápido que o tempo real em 8 núcleos de CPU) e o Multilingual V3 (500M, 23 idiomas ou mais). O Turbo ignora os ajustes `exaggeration` e `cfg`. O pacote 0.1.7 no [PyPI](https://pypi.org/project/chatterbox-tts/) (março de 2026) é anterior ao V3 e ao Nano; para usá-los, instale a partir do código-fonte. O PromptQuorum não os testou.',
          '**Marca d\'água neural (somente Chatterbox).** Todo clipe de áudio gerado pelo Chatterbox inclui uma [marca d\'água Perth](https://github.com/resemble-ai/chatterbox) imperceptível, projetada pela Resemble AI para sobreviver à compressão MP3 e a edições de áudio comuns, com o objetivo de tornar a fala gerada por IA identificável posteriormente.',
          '**O Piper não tem clonagem, controle emocional nem marca d\'água** — é uma ferramenta deliberadamente mais restrita por design, trocando esses recursos por velocidade somente em CPU e uma pegada de recursos muito menor.',
        ],
        note: 'Piper e Chatterbox não são intercambiáveis — veja as seções Comparativo lado a lado e Quem deve usar qual abaixo para as trocas concretas envolvidas.',
      },
      comparison: {
        id: 'comparison',
        title: 'Comparativo lado a lado',
        content: [
          '**O Piper vence em velocidade e custo de hardware; o Chatterbox vence em clonagem de voz e expressividade.** Nenhum é uma evolução estrita do outro — a tabela abaixo mapeia as diferenças concretas que devem guiar sua escolha.',
        ],
        itemHeadings: true,
        columns: ['Recurso', 'Piper', 'Chatterbox'],
        rows: [
          {
            'Recurso': 'Uso principal',
            'Piper': 'Voz em tempo real em hardware somente CPU/embarcado',
            'Chatterbox': 'Clonagem de voz zero-shot e narração expressiva',
          },
          {
            'Recurso': 'Clonagem de voz',
            'Piper': 'Não — apenas vozes pré-treinadas fixas',
            'Chatterbox': 'Sim — a partir de ~5-10 segundos de áudio de referência',
          },
          {
            'Recurso': 'Controle emocional',
            'Piper': 'Nenhum',
            'Chatterbox': 'Sim — parâmetro `exaggeration`',
          },
          {
            'Recurso': 'Arquitetura',
            'Piper': 'Estilo VITS, ONNX Runtime, fonemas espeak-ng',
            'Chatterbox': 'Base Llama de 0,5B parâmetros',
          },
          {
            'Recurso': 'Hardware',
            'Piper': 'CPU (compatível com Raspberry Pi); CUDA opcional',
            'Chatterbox': 'GPU recomendada; Nano roda em CPU (fabricante)',
          },
          {
            'Recurso': 'Licença atual',
            'Piper': 'GPL-3.0-or-later',
            'Chatterbox': 'MIT',
          },
          {
            'Recurso': 'Publicador/mantenedor',
            'Piper': 'Open Home Foundation',
            'Chatterbox': 'Resemble AI',
          },
          {
            'Recurso': 'Marca d\'água',
            'Piper': 'Nenhuma',
            'Chatterbox': 'Sim — marca d\'água neural Perth',
          },
          {
            'Recurso': 'Status do projeto',
            'Piper': 'Ativo: 1.9.1 (11 de dezembro de 2026)',
            'Chatterbox': 'Encerrado desde agosto de 2026',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Exemplos reais de uso',
        content: [
          'Estes comandos usam a CLI e a API Python documentadas de cada projeto.',
        ],
        codeBlock: `# ── Piper: instalar e sintetizar em CPU ────────────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-joe-medium
python3 -m piper_tts -m en_US-joe-medium -f test.wav -- "This is a test."

# API Python do Piper
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-joe-medium.onnx")
with open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Hello from Piper.", wav_file)

# ── Chatterbox: instalar e clonar uma voz ──────────────────────────────
pip install chatterbox-tts

import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

device = "cuda"  # GPU recomendada; "cpu" também funciona, bem mais lento
model = ChatterboxTTS.from_pretrained(device=device)

# Gerar com a voz padrão do modelo
wav = model.generate("This is a test.")
ta.save("output.wav", wav, model.sr)

# Clone zero-shot a partir de um clipe de referência curto, com configuração de exagero
AUDIO_PROMPT_PATH = "reference_voice.wav"
wav = model.generate(
    "This is the cloned voice speaking a new sentence.",
    audio_prompt_path=AUDIO_PROMPT_PATH,
    exaggeration=0.6,
)
ta.save("output_cloned.wav", wav, model.sr)`,
        codeLanguage: 'python',
        note: 'Ambos os comandos vêm do README de cada projeto — verifique a [documentação atual do OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) e do [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) antes de implantar, já que parâmetros e valores padrão podem mudar entre versões. Desde o Piper 1.9.0 o pacote Python se chama `piper_tts`; o nome antigo `piper` está obsoleto. O exemplo usa `en_US-joe-medium`, que está na [lista de uso comercial](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) do Piper.',
        items: [
          '**O Piper não precisa de nenhuma configuração de GPU** — `pip install piper-tts` já traz automaticamente sua dependência de CPU do ONNX Runtime.',
          '**O Chatterbox funciona em CPU** (`device="cpu"`), mas a geração em tempo real e o desempenho de baixa latência documentado pressupõem aceleração por GPU.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'Licença e custo de hardware',
        content: [
          '**O repositório atualmente mantido do Piper, [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), é licenciado sob GPL-3.0-or-later.** Isso é uma mudança em relação ao repositório original [rhasspy/piper](https://github.com/rhasspy/piper), que era licenciado sob MIT antes de ser arquivado (tornado somente leitura) em 6 de outubro de 2025. A GPL-3.0 é copyleft: usar o Piper como ferramenta externa (CLI, pacote Python ou servidor web chamado como processo separado) geralmente não coloca sua própria aplicação sob a GPL, mas distribuir uma versão modificada do código-fonte do próprio Piper exige publicar essas modificações sob a mesma licença. Isto não é aconselhamento jurídico — consulte um advogado antes de uma implantação comercial que modifique e redistribua o código-fonte do Piper.',
          '**O Chatterbox é licenciado sob MIT**, confirmado pelo arquivo `LICENSE` no [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) no GitHub — uma licença permissiva que permite uso comercial, modificação e redistribuição com condições mínimas (manter o aviso de copyright e o texto da licença).',
          '**O custo de hardware é o verdadeiro fator diferenciador, não taxas de licença — ambos os projetos são softwares gratuitos.** O Piper roda em tempo real em hardware de CPU tão modesto quanto um Raspberry Pi, então seu custo efetivo fica próximo de zero além do dispositivo que você já possui. O desempenho de baixa latência documentado do Chatterbox pressupõe aceleração por GPU (`device="cuda"`); rodá-lo bem normalmente significa orçar uma GPU compatível com CUDA, seja uma placa NVIDIA de consumo ou uma instância de GPU em nuvem alugada, já que a inferência somente em CPU é notavelmente mais lenta. Segundo a Resemble AI, o modelo menor Chatterbox-Nano roda em CPU; o PromptQuorum não testou isso.',
        ],
        faqs: [
          {
            q: 'As vozes do Piper são livres para uso comercial?',
            a: 'Nem todas. A licença GPL-3.0-or-later cobre o motor, não os modelos de voz: cada voz tem sua própria [MODEL_CARD](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md). Vozes derivadas da base Lessac, incluindo `en_US-lessac-medium`, partem de um corpus que exclui uso comercial. O projeto mantém uma [lista de vozes cuja cadeia de treinamento inteira permite uso comercial](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md). Isto não é aconselhamento jurídico.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quem deve usar qual',
        content: [
          '**Use o Piper se o seu projeto roda em hardware somente CPU ou embarcado e não precisa de clonagem de voz.** Use o Chatterbox se precisar clonar uma voz específica a partir de um clipe de referência curto e puder rodá-lo em GPU. A decisão se resume a essas duas restrições, não a uma preferência geral de qualidade.',
        ],
        items: [
          '**Assistentes de voz e dispositivos embarcados → Piper.** Desempenho em tempo real em um Raspberry Pi ou hardware de baixo consumo similar, sem dependência de GPU, é exatamente para o que o Piper foi construído — e o [Home Assistant](https://www.home-assistant.io/) o desenvolveu para o controle de voz local.',
          '**Ferramentas de acessibilidade e leitores de tela → Piper.** Vozes fixas e confiáveis e baixa latência em hardware modesto importam mais aqui do que expressividade ou clonagem.',
          '**Narração de audiolivros ou dublagem com uma voz específica → Chatterbox.** A clonagem zero-shot a partir de um clipe de referência curto, combinada com o controle de exagero para ritmo e interpretação, se encaixa em trabalhos de narração que precisam de uma voz consistente e reconhecível.',
          '**Produtos de voz personalizados ou de marca → Chatterbox.** Se a proposta de valor do produto depende de uma voz clonada específica — um narrador, um mascote de marca, um assistente pessoal com uma persona escolhida —, o Piper não consegue fazer isso de forma alguma; o Chatterbox foi construído para isso.',
          '**Frotas de servidores somente CPU com orçamento restrito e alto volume de chamadas → Piper.** O baixo consumo de recursos do Piper escala de forma mais previsível em muitas instâncias simultâneas somente com CPU do que um modelo dependente de GPU.',
          '**Na dúvida, comece com o Piper.** Ele não tem dependência de GPU, se instala com um único comando `pip install piper-tts` e cobre o caso comum de "ler este texto em voz alta" sem nenhuma exigência de clonagem. Migre para o Chatterbox especificamente quando um projeto exigir clonar uma voz específica.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Para que nenhuma das duas serve bem',
        content: [
          'Ambas as ferramentas têm limitações reais fora dos seus objetivos de design principais.',
        ],
        items: [
          '**O Piper não consegue clonar uma voz a partir de uma amostra, ponto final.** Se qualquer parte do requisito envolve reproduzir a voz de uma pessoa específica a partir de áudio de referência, o Piper é a ferramenta errada independentemente das restrições de hardware — use o Chatterbox ou o [XTTS v2](/pt/power-local-llm/xtts-v2-review) em vez disso.',
          '**O Chatterbox em hardware somente CPU não é adequado para uso em tempo real.** Ele roda em CPU (`device="cpu"`), mas seu desempenho de baixa latência documentado pressupõe aceleração por GPU; trate o Chatterbox somente CPU como adequado para geração em lote offline, não para fala interativa em tempo real. A exceção é o Chatterbox-Nano, que a Resemble AI descreve como adequado para CPU.',
          '**Nenhuma das ferramentas trata do consentimento para clonar a voz de uma pessoa real.** Clonar ou sintetizar a voz de uma pessoa real e identificável sem seu conhecimento ou consentimento levanta questões de consentimento, direito de imagem e potencialmente fraude ou personificação que existem independentemente da licença de software de ambos os projetos — isso se aplica independentemente da ferramenta usada, e independentemente do contexto comercial ou pessoal.',
          '**A GPL-3.0 no repositório atual do Piper é uma restrição real para redistribuição de código fechado.** Se uma implantação envolve modificar e redistribuir o próprio código-fonte do Piper dentro de um produto de código fechado, os termos GPL-3.0-or-later do repositório atual se aplicam — isso não existia sob o repositório original licenciado sob MIT, então planos feitos antes de outubro de 2025 devem ser reverificados.',
          '**A preferência relatada sobre a ElevenLabs é uma alegação do fabricante, não um teste independente.** O repositório leva às avaliações [Podonos](https://www.podonos.com/) da Resemble AI, incluindo Chatterbox-Turbo contra ElevenLabs Turbo v2.5. O PromptQuorum não as reproduziu.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativas',
        itemHeadings: true,
        columns: ['Ferramenta', 'Melhor para', 'Licença', 'Atualização'],
        rows: [
          {
            'Ferramenta': '[XTTS v2](/pt/power-local-llm/xtts-v2-review)',
            'Melhor para': 'Clonagem de voz multilíngue em 17 idiomas a partir de ~6 segundos de áudio',
            'Licença': 'CPML (não comercial)',
            'Atualização': '11/12/2023 ⚠',
          },
          {
            'Ferramenta': '[Ferramenta Coqui TTS](/pt/power-local-llm/coqui-tts-review)',
            'Melhor para': 'Kit flexível multi-backend (VITS, Tacotron2, XTTS) com amplo suporte a idiomas',
            'Licença': 'MPL-2.0',
            'Atualização': '10/12/2026',
          },
          {
            'Ferramenta': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)',
            'Melhor para': 'Fala por difusão de estilo; o modelo LibriTTS se adapta a um novo locutor',
            'Licença': 'Código MIT; condições',
            'Atualização': '10/08/2024 ⚠',
          },
          {
            'Ferramenta': '[Bark](/pt/power-local-llm/bark-tts-review)',
            'Melhor para': 'Áudio expressivo não falado — risadas, suspiros, som ambiente',
            'Licença': 'MIT',
            'Atualização': '19/08/2024 ⚠',
          },
          {
            'Ferramenta': '[ElevenLabs](https://elevenlabs.io)',
            'Melhor para': 'API em nuvem gerenciada para equipes que preferem não hospedar por conta própria, com clonagem de voz comercial',
            'Licença': 'Proprietária (API em nuvem paga)',
            'Atualização': '—',
          },
          {
            'Ferramenta': '[F5-TTS](https://github.com/SWivid/F5-TTS)',
            'Melhor para': 'Clonagem de voz zero-shot a partir de um clipe',
            'Licença': 'Código MIT; modelos CC-BY-NC',
            'Atualização': '08/12/2026',
          },
          {
            'Ferramenta': '[Kokoro](https://github.com/hexgrad/kokoro)',
            'Melhor para': 'Modelo pequeno 82M, roda em CPU, sem clonagem',
            'Licença': 'Apache-2.0',
            'Atualização': '06/08/2025 ⚠',
          },
          {
            'Ferramenta': '[Kitten TTS](https://github.com/KittenML/KittenTTS)',
            'Melhor para': 'Modelos de CPU bem pequenos; um de 1,7B clona',
            'Licença': 'Apache-2.0; 1,7B: própria',
            'Atualização': '11/12/2026',
          },
        ],
        note: '⚠ = sem atualização do projeto há mais de três meses, portanto ele pode estar sem manutenção; verifique antes de depender dele. O PromptQuorum não testou F5-TTS, Kokoro nem Kitten TTS.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual é a principal diferença entre Piper e Chatterbox TTS?',
            a: 'O Piper é um motor de texto para voz leve, somente CPU, com um conjunto fixo de vozes pré-treinadas e sem capacidade de clonagem. O Chatterbox é um modelo de 0,5 bilhão de parâmetros com base Llama da Resemble AI que clona uma voz específica a partir de um clipe de referência curto e funciona melhor com aceleração por GPU. Eles resolvem problemas diferentes em vez de competir no mesmo eixo.',
          },
          {
            q: 'O Piper consegue clonar uma voz como o Chatterbox faz?',
            a: 'Não. O Piper sintetiza fala apenas a partir de modelos de voz pré-treinados que você baixa e seleciona; ele não tem nenhum mecanismo para gerar uma nova voz a partir de uma amostra de áudio de referência. Para clonagem de voz, use o Chatterbox ou o XTTS v2.',
          },
          {
            q: 'Preciso de uma GPU para rodar o Chatterbox?',
            a: 'Não estritamente — o Chatterbox suporta `device="cpu"` — mas seu desempenho documentado de baixa latência e tempo real pressupõe aceleração por GPU via `device="cuda"`. O Chatterbox somente CPU é viável para geração em lote offline, mas notavelmente mais lento do que em GPU. O Chatterbox-Nano é a variante que a Resemble AI direciona para CPU.',
          },
          {
            q: 'O Piper exige GPU?',
            a: 'Não. O Piper é projetado para rodar em tempo real em hardware somente CPU, incluindo um Raspberry Pi. Aceleração GPU CUDA opcional está disponível via o pacote onnxruntime-gpu para maior throughput, mas não é obrigatória.',
          },
          {
            q: 'Qual licença o Chatterbox usa?',
            a: 'O Chatterbox é licenciado sob MIT, conforme o arquivo LICENSE no repositório GitHub resemble-ai/chatterbox — uma licença permissiva que permite uso comercial, modificação e redistribuição com condições mínimas.',
          },
          {
            q: 'Qual licença o Piper usa, e ela mudou?',
            a: 'O repositório ativamente mantido OHF-Voice/piper1-gpl é licenciado sob GPL-3.0-or-later. O repositório original rhasspy/piper era licenciado sob MIT antes de ser arquivado em 6 de outubro de 2025, quando o desenvolvimento ativo passou para a Open Home Foundation. Verifique a licença atual antes de embutir o Piper em um produto de código fechado.',
          },
          {
            q: 'É verdade que o Chatterbox vence o ElevenLabs em testes cegos?',
            a: 'É o que afirma a Resemble AI: a [página do modelo](https://www.resemble.ai/learn/models/chatterbox) diz que o Chatterbox supera consistentemente a ElevenLabs em avaliações cegas, e o repositório leva a relatórios Podonos do Chatterbox-Turbo contra o ElevenLabs Turbo v2.5. São alegações do fabricante; o PromptQuorum não as reproduziu.',
          },
          {
            q: 'Quanto áudio de referência o Chatterbox precisa para clonar uma voz?',
            a: 'A página do modelo da Resemble AI fala em cinco segundos; os exemplos do repositório usam um clipe de 10 segundos. O ideal é uma gravação limpa com um só locutor.',
          },
          {
            q: 'Qual devo usar para um assistente de voz local?',
            a: 'O Piper, em quase todos os casos. Assistentes de voz normalmente rodam em hardware modesto somente com CPU e não exigem clonar a voz de uma pessoa específica — o desempenho em tempo real do Piper na CPU e a ausência de dependência de GPU se encaixam diretamente nesse caso de uso, e o Home Assistant o desenvolveu para o controle de voz local.',
          },
          {
            q: 'Posso usar Piper e Chatterbox juntos no mesmo projeto?',
            a: 'Sim — não há conflito técnico. Um padrão comum é usar o Piper para narração rápida e de propósito geral somente com CPU, e o Chatterbox especificamente para a parte do conteúdo que precisa de uma voz clonada ou emocionalmente expressiva, aceitando a exigência extra de GPU apenas onde ela é realmente necessária.',
          },
          {
            q: 'O Chatterbox ainda é mantido?',
            a: 'Não. Segundo o [repositório](https://github.com/resemble-ai/chatterbox), o Chatterbox é pesquisa encerrada desde agosto de 2026, sem suporte, atualizações ou plano pago. A Resemble AI [explica que passou a focar em detecção de deepfakes](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection). O código e os modelos sob licença MIT ainda podem ser baixados e usados.',
          },
          {
            q: 'Quais idiomas e vozes o Piper oferece, por exemplo em português?',
            a: 'A [lista de vozes](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md) do Piper cobre dezenas de idiomas, entre eles português, francês, alemão, japonês, coreano, árabe e chinês. `pt_BR-faber-medium` está na lista de uso comercial, enquanto a voz japonesa `hi_fi_captain` e a coreana `kss` vêm de dados não comerciais. O PromptQuorum não testou essas vozes.',
          },
          {
            q: 'Quais são as alternativas ao Piper TTS?',
            a: 'Depende da necessidade. [Kokoro](https://github.com/hexgrad/kokoro) e [Kitten TTS](https://github.com/KittenML/KittenTTS) são modelos pequenos que podem rodar sem GPU. [F5-TTS](https://github.com/SWivid/F5-TTS) clona vozes, mas seus modelos pré-treinados não permitem uso comercial (CC-BY-NC). O [XTTS v2](/pt/power-local-llm/xtts-v2-review) clona em 17 idiomas sob licença não comercial. O PromptQuorum não testou F5-TTS, Kokoro nem Kitten TTS.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'Piper e Chatterbox não são realmente concorrentes — eles respondem perguntas diferentes. Se a pergunta é "como consigo síntese de voz local rápida, confiável e totalmente local em hardware sem GPU", o Piper é a resposta bem comprovada: tempo real em um Raspberry Pi, sem clonagem necessária nem oferecida, e um simples `pip install piper-tts`. Se a pergunta é "como faço uma voz específica dizer coisas novas a partir de um clipe de referência curto", o Chatterbox foi construído exatamente para isso, com licença MIT, uma base Llama de 0,5B parâmetros, e um controle de exagero para a entrega emocional — ao custo de precisar de uma GPU para fazer isso bem. A vantagem relatada do Chatterbox em relação ao ElevenLabs em avaliações cegas vale a pena conhecer, mas é uma alegação da própria Resemble AI, não um resultado verificado de forma independente, então pondere-a como evidência de marketing, não como um fato estabelecido. Para a maioria dos projetos de assistente de voz local e hardware embarcado, comece com o Piper; recorra ao Chatterbox somente quando clonar uma voz específica for uma exigência real, e combine este comparativo com a [análise dedicada do Piper TTS](/pt/power-local-llm/piper-tts-review) ou a [análise do XTTS v2](/pt/power-local-llm/xtts-v2-review) do PromptQuorum para um olhar mais profundo sobre qualquer um dos lados. Um fator muda a escolha: o Chatterbox está encerrado desde agosto de 2026. Para um projeto novo que precise de clonagem, compare com uma alternativa que ainda receba atualizações e confira a licença do modelo.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[OHF-Voice/piper1-gpl no GitHub](https://github.com/OHF-Voice/piper1-gpl) — o repositório ativamente mantido do Piper: README, documentação, licença, histórico de versões.',
          '[rhasspy/piper no GitHub](https://github.com/rhasspy/piper) — o repositório original do Piper, hoje arquivado (licença MIT), arquivado em 6 de outubro de 2025.',
          '[resemble-ai/chatterbox no GitHub](https://github.com/resemble-ai/chatterbox) — o repositório oficial do Chatterbox: README, licença, documentação de instalação e uso.',
          '[Resemble AI: página do modelo Chatterbox](https://www.resemble.ai/learn/models/chatterbox) — clonagem com cinco segundos e comparação com a ElevenLabs.',
          '[Análise do Piper TTS](/pt/power-local-llm/piper-tts-review) — a análise dedicada do PromptQuorum sobre o Piper, incluindo o histórico da mudança de licença de 2025.',
          '[Resemble AI: por que a empresa passou à detecção de deepfakes](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection) — explicação da saída dos produtos de voz.',
          '[Piper: licenças das vozes](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) e [lista de uso comercial](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — condições de cada voz.',
          '[Home Assistant: assistente de voz local](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Piper no Raspberry Pi 4.',
          '[F5-TTS](https://github.com/SWivid/F5-TTS), [Kokoro](https://github.com/hexgrad/kokoro) e [Kitten TTS](https://github.com/KittenML/KittenTTS) no GitHub — licenças e datas de atualização.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Piper TTS](/pt/power-local-llm/piper-tts-review) — a história completa, o passo a passo de instalação e a análise de licença do Piper.',
          '[Análise do XTTS v2](/pt/power-local-llm/xtts-v2-review) — outro modelo de clonagem de voz zero-shot, com licença não comercial, comparado para leitores que precisam de clonagem multilíngue.',
          '[Licenças de TTS e clonagem de voz locais: Piper, XTTS v2, F5-TTS e Coqui](/pt/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — a análise aprofundada de licenças entre motores TTS locais.',
          '[ElevenLabs vs Piper vs XTTS v2](/pt/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — o comparativo nuvem vs local para leitores decidindo se querem hospedar por conta própria.',
          '[Build a Fully Offline Voice Assistant in 2026](/pt/power-local-llm/build-local-voice-assistant-2026) — conectar o Piper a um LLM local e a um motor de reconhecimento de fala para formar um pipeline de voz completo.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper vs Chatterbox TTS (2026): voz local rápida ou clonagem de voz?',
      description:
        'Piper vs Chatterbox TTS comparados: Piper sintetiza voz local na CPU de um Raspberry Pi com vozes fixas; Chatterbox clona uma voz a partir de um clipe curto na GPU. Comandos reais, licenças atuais e como escolher.',
      url: 'https://www.promptquorum.com/pt/power-local-llm/piper-vs-chatterbox-tts',
      inLanguage: 'pt-BR',
      datePublished: '2026-09-11',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Desenvolvedores avaliando ferramentas de texto para voz locais e auto-hospedadas' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Chatterbox' },
        { '@type': 'Thing', name: 'Texto para voz' },
        { '@type': 'Thing', name: 'Clonagem de voz' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/pt/power-local-llm/piper-vs-chatterbox-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://www.promptquorum.com/pt' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/pt/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper vs Chatterbox TTS (2026)', item: 'https://www.promptquorum.com/pt/power-local-llm/piper-vs-chatterbox-tts' },
      ],
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-chatterbox-tts-hero-ar.webp',
    title: 'Piper مقابل Chatterbox TTS (2026): كلام محلي سريع أم استنساخ صوتي؟',
    seoTitle: 'Piper vs Chatterbox TTS: مقارنة 2026',
    intro:
      'يُعد Piper وChatterbox محركَي تحويل نص إلى كلام مجانيَّين ومفتوحَي المصدر، لكنهما يحلان مشكلتين مختلفتين. [Piper](/ar/power-local-llm/piper-tts-review)، الذي تتولى صيانته اليوم [Open Home Foundation](https://www.openhomefoundation.org/) عبر مستودع [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)، هو محرك TTS عصبي خفيف الوزن مصمم للعمل في الوقت الفعلي على أجهزة تعتمد على المعالج (CPU) فقط، بما في ذلك جهاز Raspberry Pi، باستخدام مجموعة ثابتة من الأصوات المدربة مسبقًا. أما [Chatterbox](https://github.com/resemble-ai/chatterbox)، الذي أصدرته [Resemble AI](https://www.resemble.ai/)، فهو نموذج بحجم 0.5 مليار معلمة قائم على بنية Llama، مصمم لاستنساخ الصوت من نوع zero-shot انطلاقًا من مقطع مرجعي قصير، مع عنصر تحكم في المبالغة (exaggeration) لضبط شدة المشاعر، ويُفضَّل تشغيله على وحدة معالجة رسومية (GPU). تتناول هذه المقارنة أوامر التثبيت الحقيقية، والتراخيص الحالية، ومتطلبات الأجهزة، وأيّهما يجب استخدامه فعليًا لكل مشروع. ملاحظة: لم يعد Chatterbox خاضعًا للصيانة. يذكر [المستودع](https://github.com/resemble-ai/chatterbox) أنه بحث متوقف منذ أغسطس 2026، ويبقى الكود متاحًا بترخيص MIT.',
    metaDescription:
      'مقارنة Piper وChatterbox TTS: يُشغّل Piper الكلام محليًا على معالج جهاز Raspberry Pi بأصوات ثابتة، بينما يستنسخ Chatterbox صوتًا من مقطع قصير على GPU. أوامر حقيقية، تراخيص حالية، وكيفية الاختيار.',
    twitterDescription:
      'Piper مقابل Chatterbox TTS 2026: محرك معالج خفيف الوزن يعمل على Raspberry Pi مقابل نموذج استنساخ صوتي من Resemble AI يتطلب GPU. أوامر حقيقية، تراخيص حالية (GPL-3.0 مقابل MIT)، وأيّهما تختار فعليًا.',
    audience:
      'المطورون الذين يبنون مساعدات صوتية محلية، أو مسارات دبلجة/سرد، أو تطبيقات تعمل دون اتصال، ويحتاجون إلى الاختيار بين التوليف السريع بأصوات ثابتة واستنساخ الصوت من نوع zero-shot.',
    readTime: '12 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Chatterbox TTS',
    targetKeywords: [
      'piper vs chatterbox tts',
      'chatterbox tts',
      'piper tts',
      'chatterbox vs piper',
      'مقارنة tts محلي',
      'ترخيص chatterbox tts',
      'ترخيص piper tts',
      'أفضل tts محلي لاستنساخ الصوت',
    ],
    current_models_mentioned: ['Piper 1.9.1', 'Chatterbox', 'Chatterbox Multilingual V3', 'Chatterbox-Turbo', 'Chatterbox-Nano', 'F5-TTS', 'Kokoro', 'Kitten TTS'],
    current_hardware_mentioned: ['CPU', 'Raspberry Pi', 'NVIDIA GPU (CUDA)'],
    leadAnswerBlock:
      '**استخدم Piper إذا كنت بحاجة إلى تحويل نص إلى كلام محلي سريع على أجهزة تعتمد على المعالج فقط مع مجموعة ثابتة من الأصوات المدربة مسبقًا؛ واستخدم Chatterbox إذا كنت بحاجة إلى استنساخ صوت محدد من مقطع مرجعي قصير ولديك GPU متاحة.** يعمل Piper (`pip install piper-tts`) في الوقت الفعلي على جهاز Raspberry Pi ويخضع حاليًا لترخيص [GPL-3.0-or-later](https://github.com/OHF-Voice/piper1-gpl) التابع لمؤسسة Open Home Foundation. أما Chatterbox (`pip install chatterbox-tts`) فهو نموذج بحجم 0.5B معلمة قائم على بنية Llama من Resemble AI، [مرخّص بموجب MIT](https://github.com/resemble-ai/chatterbox)، يستنسخ صوتًا من نحو 5 إلى 10 ثانية من الصوت المرجعي ويضيف عنصر تحكم في المبالغة لشدة المشاعر، مع تشغيل موصى به على GPU للاستخدام في الوقت الفعلي. **تحذير: توقف مشروع Chatterbox.** تقول Resemble AI إنه لا دعم ولا تحديثات منذ أغسطس 2026، وآخر تغيير في الكود كان في 21 يوليو 2026. أما Piper فلا يزال يصدر (الإصدار 1.9.1 بتاريخ 11 ديسمبر 2026).',
    quickAnswerTop: {
      question: 'هل يجب أن أستخدم Piper أم Chatterbox لتحويل النص إلى كلام محليًا؟',
      answer:
        'استخدم Piper إذا كانت أولويتك السرعة وانخفاض استهلاك الموارد على أجهزة بلا GPU — فهو يعمل في الوقت الفعلي على جهاز Raspberry Pi، ولا يوفر استنساخ الصوت، ويستخدم مجموعة ثابتة من الأصوات المدربة مسبقًا لكل لغة. استخدم Chatterbox بدلًا من ذلك إذا كنت بحاجة إلى استنساخ صوت شخص معين من مقطع مرجعي قصير وتستطيع تشغيله على GPU: فهو يولّد نسخًا صوتية من نوع zero-shot من نحو 5 إلى 10 ثانية من الصوت المرجعي، ويتضمن عنصر تحكم في المبالغة لشدة المشاعر، مقابل حمل حوسبي أعلى بكثير من Piper. يخضع Piper حاليًا لترخيص GPL-3.0-or-later (وهو تغيير عن ترخيص MIT الأصلي، منذ انتقال التطوير إلى مؤسسة Open Home Foundation عام 2025)؛ أما Chatterbox فمرخّص بموجب MIT. لا تحل أي من الأداتين محل الأخرى مباشرة — فـPiper غير قادر على استنساخ الأصوات إطلاقًا، وChatterbox غير مصمم للنشر المضمَّن في الوقت الفعلي على المعالج فقط كما هو حال Piper. انتبه إلى أن Chatterbox متوقف منذ أغسطس 2026 ولن يحصل على تحديثات أخرى.',
      bullets: [
        'Piper: أصوات مدربة مسبقًا ثابتة، بلا استنساخ، وقت فعلي على المعالج (يدعم Raspberry Pi)، حاليًا GPL-3.0-or-later.',
        'Chatterbox: استنساخ صوتي zero-shot من نحو 5-10 ثانية من الصوت المرجعي، بنية Llama بـ0.5B معلمة، مرخّص بموجب MIT.',
        'يضيف Chatterbox معلمة exaggeration للتحكم في شدة المشاعر؛ Piper لا يملك أي تحكم في المشاعر.',
        'يعمل Chatterbox بأفضل شكل على GPU (`device="cuda"`) للتوليد في الوقت الفعلي؛ Piper لا يحتاج إلى GPU إطلاقًا.',
        'تُبلغ Resemble AI، الجهة الناشرة لـChatterbox، عن تفضيل مقيّمين في اختبار أعمى مقارنةً بـElevenLabs عبر منصة خارجية — وهو ادعاء نشرته الجهة المصنّعة، ولم يتحقق منه PromptQuorum بشكل مستقل.',
        'كلاهما مجاني بلا فئة مدفوعة للبرنامج نفسه.',
        'Chatterbox بحث متوقف منذ أغسطس 2026 (بلا تحديثات أو دعم)؛ وصدر Piper 1.9.1 في 11 ديسمبر 2026.',
      ],
      updatedDate: '2026-12-13',
    },
    toc: [
      { label: 'الإجابة السريعة', anchor: 'quick-answer' },
      { label: 'ما الذي تفعله كل أداة فعليًا', anchor: 'what-they-do' },
      { label: 'مقارنة جنبًا إلى جنب', anchor: 'comparison' },
      { label: 'أمثلة استخدام حقيقية', anchor: 'usage-examples' },
      { label: 'الترخيص وتكلفة الأجهزة', anchor: 'license-cost' },
      { label: 'من يجب أن يستخدم أيًا منهما', anchor: 'who-should-use' },
      { label: 'ما لا تصلح له أي من الأداتين', anchor: 'limitations' },
      { label: 'بدائل', anchor: 'alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper محرك تحويل نص إلى كلام عصبي خفيف الوزن يعمل على المعالج فقط بأصوات مدربة مسبقًا ثابتة بلا استنساخ، ويخضع حاليًا لترخيص GPL-3.0-or-later؛ بينما Chatterbox نموذج بحجم 0.5B معلمة قائم على بنية Llama ومرخّص بموجب MIT من Resemble AI، يستنسخ صوتًا من مقطع مرجعي قصير ويعمل بأفضل شكل على GPU.',
          },
          {
            type: 'plain-terms',
            text: 'Piper هو الأداة التي تقرأ النص بصوت عالٍ بسرعة على أي جهاز كمبيوتر تقريبًا، باستخدام أصوات سجّلها ودرّبها شخص آخر مسبقًا. Chatterbox هو الأداة القادرة على نسخ صوت شخص معيّن من تسجيل قصير ثم نطق جمل جديدة بهذا الصوت، لكنها تحتاج إلى بطاقة رسومية أقوى لفعل ذلك بسرعة.',
          },
        ],
        items: [
          'Piper: بلا استنساخ صوتي، أصوات ثابتة لكل لغة، وقت فعلي على المعالج (يدعم Raspberry Pi)، ترخيص GPL-3.0-or-later.',
          'Chatterbox: استنساخ صوتي zero-shot من نحو 5-10 ثانية من الصوت، بنية Llama بـ0.5B معلمة، ترخيص MIT، يُوصى بـGPU.',
          'يتضمن Chatterbox عنصر تحكم في المبالغة لشدة المشاعر؛ Piper لا يملك أي عناصر تحكم في المشاعر.',
          'تُبلغ Resemble AI عن تفضيل في اختبار أعمى لـChatterbox مقارنةً بـElevenLabs — وهو ادعاء من الجهة الناشرة للنموذج نفسها، وليس استنتاجًا من PromptQuorum.',
          'كلا المشروعين برمجيات مفتوحة المصدر مجانية بلا رسوم ترخيص.',
          'اختر بناءً على الأجهزة والحاجة إلى الاستنساخ، لا بناءً على أيهما "أفضل" بشكل مجرد — فكلاهما يحل مشكلة مختلفة.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'لم يعد Chatterbox خاضعًا للصيانة. يذكر [المستودع الرسمي](https://github.com/resemble-ai/chatterbox) أنه منذ أغسطس 2026 بحث متوقف بلا دعم أو تحديثات أو خطة مدفوعة، وآخر تغيير في الكود كان في 21 يوليو 2026. تحقق من ذلك قبل البناء عليه. صدر أحدث إصدار من Piper، وهو 1.9.1، في 11 ديسمبر 2026.',
          },
          {
            type: 'note',
            text: 'تغيّر ترخيص Piper من MIT إلى GPL-3.0-or-later عام 2025 عندما انتقل التطوير النشط إلى مؤسسة Open Home Foundation. إذا قيّمت Piper قبل ذلك بافتراض ترخيص MIT، فتحقق مجددًا قبل تضمينه في منتج مغلق المصدر — انظر قسم الترخيص وتكلفة الأجهزة أدناه.',
          },
        ],
      },
      whatTheyDo: {
        id: 'what-they-do',
        title: 'ما الذي تفعله كل أداة فعليًا',
        content: [
          '**يحوّل كل من Piper وChatterbox النص إلى صوت منطوق، لكنهما يستخدمان بنيتين مختلفتين جذريًا ويحلان مشكلتين مختلفتين.** يُحسَّن Piper من أجل السرعة وانخفاض استهلاك الموارد مع كتالوج أصوات ثابت؛ بينما يُحسَّن Chatterbox من أجل استنساخ صوت معين عند الطلب.',
        ],
        items: [
          '**Piper: توليف سريع، بصوت ثابت، ويُركِّز على المعالج.** يحوّل Piper النص إلى وحدات صوتية باستخدام [espeak-ng](https://github.com/espeak-ng/espeak-ng)، ثم يوليّف شكل موجة من تلك الوحدات باستخدام نموذج على غرار VITS مُصدَّر إلى [ONNX Runtime](https://onnxruntime.ai/)، وهو ما يجعله سريعًا بما يكفي للعمل في الوقت الفعلي على جهاز Raspberry Pi. كل صوت هو نموذج مدرب بشكل منفصل وقابل للتنزيل — ولا توجد آلية لتوليد صوت جديد من عينة.',
          '**Chatterbox: استنساخ صوتي zero-shot على أساس Llama.** يضم نموذج Chatterbox الأصلي 0.5 مليار معلمة. تقول [صفحة النموذج](https://www.resemble.ai/learn/models/chatterbox) لدى Resemble AI إنه يستنسخ صوتًا من خمس ثوانٍ من الصوت، وتستخدم أمثلة المستودع مقطعًا مدته 10 ثوانٍ، ولا يلزم أي تدريب.',
          '**عنصر التحكم في المبالغة (Chatterbox فقط).** يوفّر Chatterbox معلمة `exaggeration` (القيمة الافتراضية 0.5) تضبط شدة المشاعر في الكلام المولَّد؛ وتشير وثائق المشروع نفسها إلى أن رفع هذه القيمة يميل إلى تسريع الإلقاء، وأن خفض إعداد `cfg` (التوجيه بلا مصنّف) يمكن أن يعوّض ذلك بإيقاع أبطأ وأكثر تأنيًا.',
          '**عائلة Chatterbox.** يضم المستودع أيضًا Chatterbox-Turbo (350M، الإنجليزية) وChatterbox-Nano (110M، الإنجليزية، وتصفه Resemble AI بأنه أسرع من الزمن الحقيقي بثلاث مرات على 8 أنوية CPU) وMultilingual V3 (500M، أكثر من 23 لغة). يتجاهل Turbo الإعدادين `exaggeration` و`cfg`. حزمة 0.1.7 على [PyPI](https://pypi.org/project/chatterbox-tts/) (مارس 2026) أقدم من V3 وNano، لذا يلزم تثبيتهما من الكود المصدري. لم يختبر PromptQuorum هذه النماذج.',
          '**العلامة المائية العصبية (Chatterbox فقط).** يتضمن كل مقطع صوتي يولّده Chatterbox علامة مائية [Perth](https://github.com/resemble-ai/chatterbox) غير محسوسة، صمّمتها Resemble AI لتصمد أمام ضغط MP3 والتحرير الصوتي الشائع، بهدف جعل الكلام المولّد بالذكاء الاصطناعي قابلًا للتعرّف عليه لاحقًا.',
          '**لا يوفّر Piper أي استنساخ أو تحكم في المشاعر أو علامة مائية** — فهو أداة أضيق نطاقًا بشكل متعمد، تستبدل هذه القدرات بسرعة تعمل على المعالج فقط وبصمة موارد أصغر بكثير.',
        ],
        note: 'لا يمكن استبدال Piper وChatterbox أحدهما بالآخر — انظر قسمَي مقارنة جنبًا إلى جنب ومن يجب أن يستخدم أيًا منهما أدناه للمفاضلات الملموسة.',
      },
      comparison: {
        id: 'comparison',
        title: 'مقارنة جنبًا إلى جنب',
        content: [
          '**يتفوّق Piper في السرعة وتكلفة الأجهزة؛ ويتفوّق Chatterbox في استنساخ الصوت والتعبيرية.** ولا يمثّل أيّ منهما ترقية مطلقة عن الآخر — يوضح الجدول أدناه الفروق الملموسة التي ينبغي أن توجّه اختيارك.',
        ],
        itemHeadings: true,
        columns: ['الميزة', 'Piper', 'Chatterbox'],
        rows: [
          {
            'الميزة': 'الاستخدام الأساسي',
            'Piper': 'كلام في الوقت الفعلي على أجهزة تعتمد على المعالج فقط / مضمّنة',
            'Chatterbox': 'استنساخ صوتي zero-shot وسرد تعبيري',
          },
          {
            'الميزة': 'استنساخ الصوت',
            'Piper': 'لا — أصوات مدربة مسبقًا ثابتة فقط',
            'Chatterbox': 'نعم — من نحو 5-10 ثانية من الصوت المرجعي',
          },
          {
            'الميزة': 'التحكم في المشاعر',
            'Piper': 'لا يوجد',
            'Chatterbox': 'نعم — معلمة `exaggeration`',
          },
          {
            'الميزة': 'البنية',
            'Piper': 'على غرار VITS، ONNX Runtime، وحدات صوتية espeak-ng',
            'Chatterbox': 'بنية Llama بـ0.5B معلمة',
          },
          {
            'الميزة': 'الأجهزة',
            'Piper': 'معالج (يدعم Raspberry Pi)؛ CUDA اختياري',
            'Chatterbox': 'يُوصى بـGPU؛ وNano يعمل على CPU (قول الشركة)',
          },
          {
            'الميزة': 'الترخيص الحالي',
            'Piper': 'GPL-3.0-or-later',
            'Chatterbox': 'MIT',
          },
          {
            'الميزة': 'الجهة الناشرة/الصيانة',
            'Piper': 'Open Home Foundation',
            'Chatterbox': 'Resemble AI',
          },
          {
            'الميزة': 'العلامة المائية',
            'Piper': 'لا يوجد',
            'Chatterbox': 'نعم — علامة مائية عصبية Perth',
          },
          {
            'الميزة': 'حالة المشروع',
            'Piper': 'نشط: 1.9.1 (11 ديسمبر 2026)',
            'Chatterbox': 'متوقف منذ أغسطس 2026',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'أمثلة استخدام حقيقية',
        content: [
          'تستخدم هذه الأوامر واجهة سطر الأوامر وواجهة برمجة تطبيقات Python الموثقة لكل مشروع.',
        ],
        codeBlock: `# ── Piper: التثبيت والتوليف على المعالج ─────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-joe-medium
python3 -m piper_tts -m en_US-joe-medium -f test.wav -- "This is a test."

# واجهة Python لـPiper
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-joe-medium.onnx")
with open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Hello from Piper.", wav_file)

# ── Chatterbox: التثبيت واستنساخ صوت ────────────────────────────
pip install chatterbox-tts

import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

device = "cuda"  # يُوصى بـGPU؛ "cpu" يعمل أيضًا لكن أبطأ بكثير
model = ChatterboxTTS.from_pretrained(device=device)

# التوليد بالصوت الافتراضي للنموذج
wav = model.generate("This is a test.")
ta.save("output.wav", wav, model.sr)

# استنساخ zero-shot من مقطع مرجعي قصير، مع إعداد المبالغة
AUDIO_PROMPT_PATH = "reference_voice.wav"
wav = model.generate(
    "This is the cloned voice speaking a new sentence.",
    audio_prompt_path=AUDIO_PROMPT_PATH,
    exaggeration=0.6,
)
ta.save("output_cloned.wav", wav, model.sr)`,
        codeLanguage: 'python',
        note: 'يأتي كلا الأمرين من ملف README الخاص بكل مشروع — تحقق من [توثيق OHF-Voice/piper1-gpl الحالي](https://github.com/OHF-Voice/piper1-gpl) و[توثيق resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) قبل النشر الفعلي، لأن المعلمات والقيم الافتراضية قد تتغيّر بين الإصدارات. منذ Piper 1.9.0 صار اسم حزمة Python هو `piper_tts`، والاسم القديم `piper` مهجور. يستخدم المثال الصوت `en_US-joe-medium` المدرج في [قائمة الاستخدام التجاري](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) لدى Piper.',
        items: [
          '**لا يحتاج Piper إلى أي إعداد لوحدة معالجة رسومية إطلاقًا** — يقوم `pip install piper-tts` بجلب اعتمادية المعالج الخاصة بـONNX Runtime تلقائيًا.',
          '**يعمل Chatterbox على المعالج** (`device="cpu"`)، لكن التوليد في الوقت الفعلي والأداء المنخفض الكمون الموثّق يفترضان تسريعًا بوحدة معالجة رسومية.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'الترخيص وتكلفة الأجهزة',
        content: [
          '**يخضع مستودع Piper الذي تُصان حاليًا، [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)، لترخيص GPL-3.0-or-later.** وهذا تغيير عن المستودع الأصلي [rhasspy/piper](https://github.com/rhasspy/piper)، الذي كان مرخّصًا بموجب MIT قبل أرشفته (تحويله إلى للقراءة فقط) في 6 أكتوبر 2025. رخصة GPL-3.0 هي رخصة copyleft: استخدام Piper كأداة خارجية (واجهة سطر أوامر، أو حزمة Python، أو خادم ويب يُستدعى كعملية منفصلة) لا يضع عادةً تطبيقك الخاص تحت رخصة GPL، لكن توزيع نسخة معدَّلة من الكود المصدري الخاص بـPiper نفسه يتطلب نشر تلك التعديلات بموجب نفس الرخصة. هذا ليس استشارة قانونية — استشر محاميًا قبل أي نشر تجاري يعدّل الكود المصدري لـPiper ويعيد توزيعه.',
          '**Chatterbox مرخّص بموجب MIT**، وهو ما تؤكده الملف `LICENSE` في مستودع [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) على GitHub — وهي رخصة متساهلة تسمح بالاستخدام التجاري والتعديل وإعادة التوزيع بشروط دنيا (الاحتفاظ بإشعار حقوق النشر ونص الترخيص).',
          '**تكلفة الأجهزة هي العامل الفارق الحقيقي، لا رسوم الترخيص — فكلا المشروعين برمجيات مجانية.** يعمل Piper في الوقت الفعلي على أجهزة معالج متواضعة مثل Raspberry Pi، لذا تقترب تكلفته الفعلية من الصفر بخلاف الجهاز الذي تملكه بالفعل. يفترض الأداء المنخفض الكمون الموثّق لـChatterbox تسريعًا بوحدة معالجة رسومية (`device="cuda"`)؛ وتشغيله بكفاءة يعني عادةً تخصيص ميزانية لوحدة معالجة رسومية متوافقة مع CUDA، سواء كانت بطاقة NVIDIA استهلاكية أو نسخة سحابية مستأجرة، لأن الاستدلال على المعالج فقط أبطأ بشكل ملحوظ. تقول Resemble AI إن النموذج الأصغر Chatterbox-Nano يعمل على CPU؛ ولم يختبر PromptQuorum ذلك.',
        ],
        faqs: [
          {
            q: 'هل أصوات Piper متاحة للاستخدام التجاري؟',
            a: 'ليست كلها. ترخيص GPL-3.0-or-later يغطي المحرك لا نماذج الأصوات، ولكل صوت [MODEL_CARD](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) خاصة به. الأصوات المشتقة من قاعدة Lessac، ومنها `en_US-lessac-medium`، مبنية على مادة صوتية تستبعد الاستخدام التجاري. ينشر المشروع [قائمة بالأصوات التي تسمح سلسلة تدريبها كاملة بالاستخدام التجاري](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md). هذه ليست استشارة قانونية.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'من يجب أن يستخدم أيًا منهما',
        content: [
          '**استخدم Piper إذا كان مشروعك يعمل على أجهزة تعتمد على المعالج فقط أو مضمّنة ولا يحتاج إلى استنساخ الصوت.** استخدم Chatterbox إذا كنت بحاجة إلى استنساخ صوت معين من مقطع مرجعي قصير وتستطيع تشغيله على GPU. يعود القرار إلى هذين القيدين، لا إلى تفضيل عام للجودة.',
        ],
        items: [
          '**المساعدات الصوتية والأجهزة المضمّنة ← Piper.** الأداء في الوقت الفعلي على جهاز Raspberry Pi أو أجهزة مماثلة منخفضة الطاقة، دون الحاجة إلى GPU، هو تحديدًا ما صُمم Piper من أجله — وقد طوره [Home Assistant](https://www.home-assistant.io/) للتحكم الصوتي المحلي.',
          '**أدوات إمكانية الوصول وقارئات الشاشة ← Piper.** الأصوات الثابتة والموثوقة وزمن الاستجابة المنخفض على أجهزة متواضعة أهم هنا من التعبيرية أو الاستنساخ.',
          '**سرد الكتب الصوتية أو الدبلجة بصوت معين ← Chatterbox.** يناسب الاستنساخ من نوع zero-shot من مقطع مرجعي قصير، مقترنًا بعنصر التحكم في المبالغة للإيقاع والأداء، أعمال السرد التي تحتاج إلى صوت ثابت وقابل للتعرّف عليه.',
          '**منتجات صوتية مخصَّصة أو خاصة بعلامة تجارية ← Chatterbox.** إذا كانت القيمة التي يقدّمها المنتج تعتمد على صوت مستنسَخ معين — راوٍ، أو تميمة علامة تجارية، أو مساعد شخصي بشخصية مختارة — فإن Piper غير قادر على فعل ذلك إطلاقًا؛ بينما صُمم Chatterbox خصيصًا لذلك.',
          '**أساطيل خوادم منخفضة الميزانية تعتمد على المعالج فقط وتعالج حجم مكالمات مرتفعًا ← Piper.** يتوسع استهلاك Piper المنخفض للموارد بشكل أكثر قابلية للتنبؤ عبر العديد من النسخ المتزامنة التي تعتمد على المعالج فقط مقارنة بنموذج مرتبط بـGPU.',
          '**إذا كنت غير متأكد، ابدأ بـPiper.** فهو لا يعتمد على GPU، ويُثبَّت بأمر واحد هو `pip install piper-tts`، ويغطي الحالة الشائعة "قراءة هذا النص بصوت عالٍ" دون أي متطلبات استنساخ. انتقل إلى Chatterbox تحديدًا عندما يتطلب المشروع فعليًا استنساخ صوت معين.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'ما لا تصلح له أي من الأداتين',
        content: [
          'لكلتا الأداتين قيود حقيقية خارج أهداف التصميم الأساسية لكل منهما.',
        ],
        items: [
          '**لا يمكن لـPiper استنساخ صوت من عينة، بلا استثناء.** إذا كان أي جزء من المتطلبات يتضمن إعادة إنتاج صوت شخص معيّن من صوت مرجعي، فإن Piper هو الأداة الخاطئة بصرف النظر عن قيود الأجهزة — استخدم Chatterbox أو [XTTS v2](/ar/power-local-llm/xtts-v2-review) بدلًا من ذلك.',
          '**لا يناسب Chatterbox على أجهزة تعتمد على المعالج فقط الاستخدام في الوقت الفعلي.** يعمل على المعالج (`device="cpu"`)، لكن أداءه المنخفض الكمون الموثّق يفترض تسريعًا بوحدة معالجة رسومية؛ اعتبر Chatterbox على المعالج فقط مناسبًا للتوليد الدُفعي دون اتصال، لا للكلام التفاعلي في الوقت الفعلي. الاستثناء هو Chatterbox-Nano الذي تصفه Resemble AI بأنه صالح للعمل على CPU.',
          '**لا تتناول أي من الأداتين مسألة الموافقة على استنساخ صوت شخص حقيقي.** يثير استنساخ أو توليف صوت شخص حقيقي وقابل للتعرّف عليه دون علمه أو موافقته مسائل تتعلق بالموافقة، وحق الصورة، وربما الاحتيال أو انتحال الشخصية، وهي مسائل قائمة بمعزل عن ترخيص البرمجيات لكلا المشروعين — وتنطبق بصرف النظر عن الأداة المستخدَمة، وبصرف النظر عن السياق التجاري أو الشخصي.',
          '**رخصة GPL-3.0 في مستودع Piper الحالي قيد حقيقي على إعادة التوزيع في بيئة مغلقة المصدر.** إذا تضمّن النشر تعديل الكود المصدري الخاص بـPiper نفسه وإعادة توزيعه داخل منتج مغلق المصدر، تنطبق شروط GPL-3.0-or-later للمستودع الحالي — وهو ما لم يكن قائمًا في المستودع الأصلي المرخَّص بموجب MIT، لذا ينبغي إعادة التحقق من الخطط التي وُضعت قبل أكتوبر 2025.',
          '**التفضيل المعلن على ElevenLabs ادعاء من الشركة المطورة وليس معيارًا مستقلًا.** يربط المستودع بتقييمات [Podonos](https://www.podonos.com/) الخاصة بـResemble AI، ومنها Chatterbox-Turbo مقابل ElevenLabs Turbo v2.5. لم يُعِد PromptQuorum إنتاجها.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'بدائل',
        itemHeadings: true,
        columns: ['الأداة', 'الأنسب لـ', 'الترخيص', 'آخر تحديث'],
        rows: [
          {
            'الأداة': '[XTTS v2](/ar/power-local-llm/xtts-v2-review)',
            'الأنسب لـ': 'استنساخ صوتي متعدد اللغات عبر 17 لغة من نحو 6 ثوانٍ من الصوت',
            'الترخيص': 'CPML (غير تجاري)',
            'آخر تحديث': '2023/12/11 ⚠',
          },
          {
            'الأداة': '[مجموعة أدوات Coqui TTS](/ar/power-local-llm/coqui-tts-review)',
            'الأنسب لـ': 'مجموعة أدوات مرنة متعددة المحركات (VITS وTacotron2 وXTTS) بدعم واسع للغات',
            'الترخيص': 'MPL-2.0',
            'آخر تحديث': '2026/12/10',
          },
          {
            'الأداة': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)',
            'الأنسب لـ': 'توليد كلام بانتشار الأسلوب؛ ونموذج LibriTTS يتكيف مع متحدث جديد',
            'الترخيص': 'كود MIT؛ للنماذج شروط',
            'آخر تحديث': '2024/08/10 ⚠',
          },
          {
            'الأداة': '[Bark](/ar/power-local-llm/bark-tts-review)',
            'الأنسب لـ': 'صوت تعبيري غير منطوق — ضحك، تنهدات، صوت محيطي',
            'الترخيص': 'MIT',
            'آخر تحديث': '2024/08/19 ⚠',
          },
          {
            'الأداة': '[ElevenLabs](https://elevenlabs.io)',
            'الأنسب لـ': 'واجهة برمجة تطبيقات سحابية مُدارة للفرق التي تفضّل عدم الاستضافة الذاتية، مع استنساخ صوتي تجاري',
            'الترخيص': 'مملوكة (واجهة برمجة تطبيقات سحابية مدفوعة)',
            'آخر تحديث': '—',
          },
          {
            'الأداة': '[F5-TTS](https://github.com/SWivid/F5-TTS)',
            'الأنسب لـ': 'استنساخ صوت zero-shot من مقطع مرجعي',
            'الترخيص': 'كود MIT؛ النماذج CC-BY-NC',
            'آخر تحديث': '2026/12/08',
          },
          {
            'الأداة': '[Kokoro](https://github.com/hexgrad/kokoro)',
            'الأنسب لـ': 'نموذج صغير 82M يعمل على CPU دون استنساخ',
            'الترخيص': 'Apache-2.0',
            'آخر تحديث': '2025/08/06 ⚠',
          },
          {
            'الأداة': '[Kitten TTS](https://github.com/KittenML/KittenTTS)',
            'الأنسب لـ': 'نماذج CPU صغيرة جدًا؛ ونموذج 1.7B يستنسخ',
            'الترخيص': 'Apache-2.0؛ 1.7B خاص',
            'آخر تحديث': '2026/12/11',
          },
        ],
        note: '⚠ = لا تحديث للمشروع منذ أكثر من ثلاثة أشهر، وقد يكون بلا صيانة؛ تحقق قبل الاعتماد عليه. لم يختبر PromptQuorum كلًا من F5-TTS وKokoro وKitten TTS.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما الفرق الرئيسي بين Piper وChatterbox TTS؟',
            a: 'Piper محرك تحويل نص إلى كلام خفيف الوزن يعمل على المعالج فقط، بمجموعة ثابتة من الأصوات المدربة مسبقًا وبلا قدرة على الاستنساخ. أما Chatterbox فهو نموذج بحجم 0.5 مليار معلمة قائم على بنية Llama من Resemble AI يستنسخ صوتًا معيّنًا من مقطع مرجعي قصير ويعمل بأفضل شكل مع تسريع GPU. تحل الأداتان مشكلتين مختلفتين بدلًا من التنافس على نفس المحور.',
          },
          {
            q: 'هل يستطيع Piper استنساخ صوت مثلما يفعل Chatterbox؟',
            a: 'لا. يوليّف Piper الكلام فقط من نماذج أصوات مدربة مسبقًا تقوم بتنزيلها واختيارها؛ ولا يملك أي آلية لتوليد صوت جديد من عينة صوت مرجعي. للاستنساخ الصوتي، استخدم Chatterbox أو XTTS v2 بدلًا من ذلك.',
          },
          {
            q: 'هل أحتاج إلى GPU لتشغيل Chatterbox؟',
            a: 'ليس بالضرورة — يدعم Chatterbox `device="cpu"` — لكن أداءه الموثّق منخفض الكمون في الوقت الفعلي يفترض تسريعًا بوحدة معالجة رسومية عبر `device="cuda"`. يظل Chatterbox على المعالج فقط قابلًا للاستخدام في التوليد الدُفعي دون اتصال، لكنه أبطأ بشكل ملحوظ من العمل على GPU. النسخة التي توجهها Resemble AI للعمل على CPU هي Chatterbox-Nano.',
          },
          {
            q: 'هل يتطلب Piper وحدة معالجة رسومية؟',
            a: 'لا. صُمم Piper للعمل في الوقت الفعلي على أجهزة تعتمد على المعالج فقط، بما في ذلك جهاز Raspberry Pi. يتوفر تسريع CUDA اختياري عبر حزمة onnxruntime-gpu لزيادة الإنتاجية، لكنه غير مطلوب.',
          },
          {
            q: 'ما الترخيص الذي يستخدمه Chatterbox؟',
            a: 'Chatterbox مرخّص بموجب MIT، وفق ملف LICENSE في مستودع GitHub الخاص بـresemble-ai/chatterbox — وهو ترخيص متساهل يسمح بالاستخدام التجاري والتعديل وإعادة التوزيع بشروط دنيا.',
          },
          {
            q: 'ما الترخيص الذي يستخدمه Piper، وهل تغيّر؟',
            a: 'يخضع مستودع OHF-Voice/piper1-gpl الذي تجري صيانته بنشاط لترخيص GPL-3.0-or-later. كان المستودع الأصلي rhasspy/piper مرخّصًا بموجب MIT قبل أرشفته في 6 أكتوبر 2025، عندما انتقل التطوير النشط إلى مؤسسة Open Home Foundation. تحقق من الترخيص الحالي قبل تضمين Piper في منتج مغلق المصدر.',
          },
          {
            q: 'هل صحيح أن Chatterbox يتفوّق على ElevenLabs في اختبارات عمياء؟',
            a: 'هذا ما تقوله Resemble AI: تذكر [صفحة النموذج](https://www.resemble.ai/learn/models/chatterbox) أن Chatterbox يتفوق باستمرار على ElevenLabs في التقييمات العمياء، ويربط المستودع بتقارير Podonos لـChatterbox-Turbo مقابل ElevenLabs Turbo v2.5. هذه ادعاءات الناشر نفسه ولم يُعِد PromptQuorum إنتاجها.',
          },
          {
            q: 'ما مقدار الصوت المرجعي الذي يحتاجه Chatterbox لاستنساخ صوت؟',
            a: 'تذكر صفحة النموذج لدى Resemble AI خمس ثوانٍ، وتستخدم أمثلة المستودع مقطعًا مدته 10 ثوانٍ. يُستحسن تسجيل نظيف لمتحدث واحد.',
          },
          {
            q: 'أيّ أداة يجب استخدامها لمساعد صوتي محلي؟',
            a: 'Piper، في أغلب الحالات. تعمل المساعدات الصوتية عادةً على أجهزة متواضعة تعتمد على المعالج فقط ولا تتطلب استنساخ صوت شخص معيّن — يتلاءم أداء Piper في الوقت الفعلي على المعالج وعدم اعتماده على GPU مباشرة مع هذا الاستخدام، وقد طوره Home Assistant للتحكم الصوتي المحلي.',
          },
          {
            q: 'هل يمكنني استخدام Piper وChatterbox معًا في المشروع نفسه؟',
            a: 'نعم — لا يوجد تعارض تقني. من الأنماط الشائعة استخدام Piper للسرد السريع وعام الغرض على المعالج فقط، واستخدام Chatterbox تحديدًا للجزء من المحتوى الذي يحتاج إلى صوت مستنسَخ أو تعبيري عاطفيًا، مع قبول متطلب GPU الإضافي فقط حيث تكون هناك حاجة فعلية إليه.',
          },
          {
            q: 'هل لا يزال Chatterbox يخضع للصيانة؟',
            a: 'لا. يذكر [المستودع](https://github.com/resemble-ai/chatterbox) أن Chatterbox بحث متوقف منذ أغسطس 2026 بلا دعم أو تحديثات أو خطة مدفوعة. وتشرح Resemble AI [سبب تحولها إلى كشف التزييف العميق](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection). ولا يزال بالإمكان تنزيل الكود والنماذج المرخصة بـMIT واستخدامها.',
          },
          {
            q: 'ما اللغات والأصوات التي يوفرها Piper، ومنها العربية؟',
            a: 'تغطي [قائمة أصوات](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md) Piper عشرات اللغات، منها العربية والفرنسية والألمانية والإسبانية واليابانية والكورية والصينية. الصوت العربي `ar_JO-clartts-medium` مدرج في قائمة الاستخدام التجاري بترخيص CC BY 4.0، بينما يأتي الصوت الياباني `hi_fi_captain` والكوري `kss` من بيانات غير تجارية. لم يختبر PromptQuorum هذه الأصوات.',
          },
          {
            q: 'ما بدائل Piper TTS؟',
            a: 'يعتمد ذلك على الحاجة. [Kokoro](https://github.com/hexgrad/kokoro) و[Kitten TTS](https://github.com/KittenML/KittenTTS) نموذجان صغيران يمكنهما العمل دون GPU. ويستنسخ [F5-TTS](https://github.com/SWivid/F5-TTS) الأصوات لكن نماذجه المدربة مسبقًا غير تجارية (CC-BY-NC). ويستنسخ [XTTS v2](/ar/power-local-llm/xtts-v2-review) بـ17 لغة بترخيص غير تجاري. لم يختبر PromptQuorum كلًا من F5-TTS وKokoro وKitten TTS.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'لا يُعد Piper وChatterbox منافسَين حقيقيَين — فهما يجيبان عن سؤالين مختلفين. إذا كان السؤال هو "كيف أحصل على توليف صوت محلي سريع وموثوق وكامل محليًا على أجهزة بلا GPU"، فإن Piper هو الإجابة الموثقة جيدًا: عمل في الوقت الفعلي على جهاز Raspberry Pi، بلا حاجة إلى استنساخ ولا توفير له، وأمر بسيط هو `pip install piper-tts`. وإذا كان السؤال هو "كيف أجعل صوتًا معينًا ينطق بأشياء جديدة انطلاقًا من مقطع مرجعي قصير"، فإن Chatterbox صُمم تحديدًا لذلك، بترخيص MIT، وبنية Llama بحجم 0.5 مليار معلمة، وعنصر تحكم في المبالغة لأداء المشاعر — مقابل الحاجة إلى GPU لفعل ذلك بجودة عالية. تستحق الميزة المُبلَّغ عنها لـChatterbox مقارنةً بـElevenLabs في التقييمات العمياء أن تُعرف، لكنها ادعاء خاص بـResemble AI نفسها، وليست نتيجة موثقة بشكل مستقل، لذا تعامل معها كدليل تسويقي لا كحقيقة ثابتة. بالنسبة إلى معظم مشاريع المساعدات الصوتية المحلية والأجهزة المضمّنة، ابدأ بـPiper؛ والجأ إلى Chatterbox فقط عندما يصبح استنساخ صوت معيّن متطلبًا فعليًا، واقرن هذه المقارنة بـ[مراجعة Piper TTS](/ar/power-local-llm/piper-tts-review) المخصصة أو [مراجعة XTTS v2](/ar/power-local-llm/xtts-v2-review) من PromptQuorum لنظرة أعمق على أي من الجانبين. أمر واحد يغيّر الاختيار: Chatterbox متوقف منذ أغسطس 2026. للمشاريع الجديدة التي تحتاج إلى الاستنساخ، قارنه ببديل لا يزال يُحدَّث وتحقق من ترخيص نموذجه.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[OHF-Voice/piper1-gpl على GitHub](https://github.com/OHF-Voice/piper1-gpl) — مستودع Piper الذي تجري صيانته بنشاط: ملف README، والوثائق، والترخيص، وسجل الإصدارات.',
          '[rhasspy/piper على GitHub](https://github.com/rhasspy/piper) — مستودع Piper الأصلي المؤرشف حاليًا (ترخيص MIT)، أُرشف في 6 أكتوبر 2025.',
          '[resemble-ai/chatterbox على GitHub](https://github.com/resemble-ai/chatterbox) — المستودع الرسمي لـChatterbox: ملف README، والترخيص، ووثائق التثبيت والاستخدام.',
          '[Resemble AI: صفحة نموذج Chatterbox](https://www.resemble.ai/learn/models/chatterbox) — الاستنساخ من خمس ثوانٍ والمقارنة مع ElevenLabs.',
          '[مراجعة Piper TTS](/ar/power-local-llm/piper-tts-review) — مراجعة PromptQuorum المخصصة لـPiper، بما في ذلك تاريخ تغيير الترخيص عام 2025.',
          '[Resemble AI: لماذا اتجهت إلى كشف التزييف العميق](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection) — بيان الشركة عن ترك منتجات الذكاء الصوتي.',
          '[تراخيص أصوات Piper](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) و[قائمة الاستخدام التجاري](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — شروط كل صوت.',
          '[Home Assistant: مساعد صوتي محلي](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Piper على Raspberry Pi 4.',
          '[F5-TTS](https://github.com/SWivid/F5-TTS) و[Kokoro](https://github.com/hexgrad/kokoro) و[Kitten TTS](https://github.com/KittenML/KittenTTS) على GitHub — التراخيص وتواريخ التحديث.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Piper TTS](/ar/power-local-llm/piper-tts-review) — التاريخ الكامل، وخطوات التثبيت، والتحليل التفصيلي لترخيص Piper.',
          '[مراجعة XTTS v2](/ar/power-local-llm/xtts-v2-review) — نموذج آخر للاستنساخ الصوتي zero-shot بترخيص غير تجاري، مقارَن للقراء الذين يحتاجون إلى استنساخ متعدد اللغات.',
          '[تراخيص TTS واستنساخ الصوت المحلية: Piper وXTTS v2 وF5-TTS وCoqui](/ar/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — التحليل التفصيلي للتراخيص عبر محركات TTS المحلية.',
          '[ElevenLabs مقابل Piper مقابل XTTS v2](/ar/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — مقارنة السحابة مقابل المحلي للقراء الذين يقررون ما إذا كانوا يريدون الاستضافة الذاتية.',
          '[Build a Fully Offline Voice Assistant in 2026](/ar/power-local-llm/build-local-voice-assistant-2026) — ربط Piper بنموذج لغوي كبير محلي ومحرك تعرّف على الكلام لتكوين مسار صوتي كامل.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper مقابل Chatterbox TTS (2026): كلام محلي سريع أم استنساخ صوتي؟',
      description:
        'مقارنة Piper وChatterbox TTS: يُشغّل Piper الكلام محليًا على معالج جهاز Raspberry Pi بأصوات ثابتة، بينما يستنسخ Chatterbox صوتًا من مقطع قصير على GPU. أوامر حقيقية، تراخيص حالية، وكيفية الاختيار.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/piper-vs-chatterbox-tts',
      inLanguage: 'ar',
      datePublished: '2026-09-11',
      dateModified: '2026-12-13',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'مطورون يقيّمون أدوات تحويل النص إلى كلام محلية ومستضافة ذاتيًا' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Chatterbox' },
        { '@type': 'Thing', name: 'تحويل النص إلى كلام' },
        { '@type': 'Thing', name: 'استنساخ الصوت' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/ar/power-local-llm/piper-vs-chatterbox-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الصفحة الرئيسية', item: 'https://www.promptquorum.com/ar' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ar/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper مقابل Chatterbox TTS (2026)', item: 'https://www.promptquorum.com/ar/power-local-llm/piper-vs-chatterbox-tts' },
      ],
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-chatterbox-tts-hero-ko.webp',
    title: 'Piper 대 Chatterbox TTS(2026): 빠른 로컬 음성인가, 음성 복제인가?',
    seoTitle: 'Piper vs Chatterbox TTS 2026 비교',
    intro:
      'Piper와 Chatterbox는 모두 무료 오픈소스 텍스트 음성 변환(TTS) 엔진이지만 해결하는 문제가 다릅니다. 현재 [Open Home Foundation](https://www.openhomefoundation.org/)이 [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)에서 관리하는 [Piper](/ko/power-local-llm/piper-tts-review)는 Raspberry Pi를 포함한 CPU 전용 하드웨어에서 실시간으로 동작하도록 설계된 경량 뉴럴 TTS 엔진으로, 고정된 사전 학습 음성 세트를 사용합니다. [Resemble AI](https://www.resemble.ai/)가 공개한 [Chatterbox](https://github.com/resemble-ai/chatterbox)는 Llama 백본 기반의 5억 개 매개변수 모델로, 짧은 참조 음성 클립으로 제로샷 음성 복제를 구현하며 감정 강도를 조절하는 exaggeration 컨트롤을 제공하고 GPU에서 실행하는 것이 이상적입니다. 이 비교 글에서는 실제 설치 명령어, 현재 라이선스, 하드웨어 요구 사항, 그리고 프로젝트별로 어느 쪽을 실제로 써야 하는지를 다룹니다. 참고: Chatterbox는 더 이상 유지보수되지 않습니다. [저장소](https://github.com/resemble-ai/chatterbox)에 따르면 2026년 8월부터 종료된 연구 프로젝트이며, 코드는 MIT 라이선스로 계속 공개됩니다.',
    metaDescription:
      'Piper와 Chatterbox TTS 비교: Piper는 Raspberry Pi CPU에서 고정 음성으로 로컬 음성을 합성하고, Chatterbox는 GPU에서 짧은 클립으로 음성을 복제합니다. 실제 명령어, 현재 라이선스, 선택 기준을 제공합니다.',
    twitterDescription:
      'Piper 대 Chatterbox TTS 2026: Raspberry Pi에서 실행되는 초경량 CPU 엔진과 Resemble AI의 GPU 필요 음성 복제 모델을 비교합니다. 실제 명령어, 현재 라이선스(GPL-3.0 대 MIT), 실제로 어느 쪽을 선택해야 하는지 다룹니다.',
    audience:
      '로컬 음성 비서, 더빙/내레이션 파이프라인, 오프라인 앱을 구축하며 빠른 고정 음성 합성과 제로샷 음성 복제 중 무엇을 선택할지 결정해야 하는 개발자.',
    readTime: '12분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Chatterbox TTS',
    targetKeywords: [
      'piper vs chatterbox tts',
      'chatterbox tts',
      'piper tts',
      'chatterbox vs piper',
      '로컬 tts 비교',
      'chatterbox tts 라이선스',
      'piper tts 라이선스',
      '음성 복제 로컬 tts 추천',
    ],
    current_models_mentioned: ['Piper 1.9.1', 'Chatterbox', 'Chatterbox Multilingual V3', 'Chatterbox-Turbo', 'Chatterbox-Nano', 'F5-TTS', 'Kokoro', 'Kitten TTS'],
    current_hardware_mentioned: ['CPU', 'Raspberry Pi', 'NVIDIA GPU(CUDA)'],
    leadAnswerBlock:
      '**GPU 없이 CPU 전용 하드웨어에서 고정된 사전 학습 음성 세트로 빠른 로컬 텍스트 음성 변환이 필요하다면 Piper를, 짧은 참조 클립으로 특정 음성을 복제해야 하고 GPU를 사용할 수 있다면 Chatterbox를 사용하십시오.** Piper(`pip install piper-tts`)는 Raspberry Pi에서 실시간으로 동작하며, 현재 Open Home Foundation의 [GPL-3.0-or-later](https://github.com/OHF-Voice/piper1-gpl) 라이선스를 따릅니다. Chatterbox(`pip install chatterbox-tts`)는 Resemble AI의 Llama 백본 기반 5억 개 매개변수 모델로 [MIT 라이선스](https://github.com/resemble-ai/chatterbox)를 따르며, 약 5~10초의 참조 음성으로 목소리를 복제하고 감정 강도를 조절하는 exaggeration 컨트롤을 추가로 제공하며, 실시간 사용에는 GPU 가속이 권장됩니다. **경고: Chatterbox는 종료되었습니다.** Resemble AI는 2026년 8월부터 지원과 업데이트가 없다고 밝혔고, 마지막 코드 변경은 2026년 7월 21일입니다. Piper는 계속 출시되고 있습니다(1.9.1, 2026년 12월 11일).',
    quickAnswerTop: {
      question: '로컬 텍스트 음성 변환에는 Piper와 Chatterbox 중 무엇을 써야 하는가?',
      answer:
        'GPU가 없는 하드웨어에서 속도와 낮은 리소스 사용이 우선이라면 Piper를 사용하십시오. Raspberry Pi에서도 실시간으로 동작하고, 음성 복제 기능은 없으며, 언어별로 고정된 사전 학습 음성 세트를 사용합니다. 특정 인물의 목소리를 짧은 참조 클립에서 복제해야 하고 GPU에서 실행할 수 있다면 대신 Chatterbox를 사용하십시오. 약 5~10초의 참조 음성으로 제로샷 음성 복제를 생성하고 감정 강도를 조절하는 exaggeration 컨트롤을 제공하지만, 그 대가로 Piper보다 계산 비용이 눈에 띄게 높아집니다. Piper는 현재 GPL-3.0-or-later 라이선스를 따르며(2025년 개발이 Open Home Foundation으로 이전된 이후 원래의 MIT 라이선스에서 변경됨), Chatterbox는 MIT 라이선스입니다. 두 도구 모두 서로를 완전히 대체하지는 못합니다 — Piper는 음성 복제를 전혀 할 수 없고, Chatterbox는 Piper처럼 CPU 전용 실시간 임베디드 배포를 위해 설계되지 않았습니다. 다만 Chatterbox는 2026년 8월에 종료되어 더 이상 업데이트되지 않습니다.',
      bullets: [
        'Piper: 고정된 사전 학습 음성, 복제 불가, CPU에서 실시간 동작(Raspberry Pi 지원), 현재 GPL-3.0-or-later.',
        'Chatterbox: 약 5~10초의 참조 음성으로 제로샷 음성 복제, 5억 개 매개변수의 Llama 백본, MIT 라이선스.',
        'Chatterbox는 감정 강도를 조절하는 exaggeration 매개변수를 제공; Piper는 감정 제어 기능이 없음.',
        'Chatterbox는 실시간 생성을 위해 GPU(`device="cuda"`)에서 가장 잘 작동; Piper는 GPU가 전혀 필요 없음.',
        'Chatterbox의 게시자인 Resemble AI는 제3자 플랫폼을 통해 ElevenLabs 대비 블라인드 평가자 선호도를 보고함 — 이는 벤더가 공개한 주장이며 PromptQuorum이 독립적으로 검증하지 않음.',
        '두 도구 모두 소프트웨어 자체에 유료 등급이 없는 무료 도구.',
        'Chatterbox는 2026년 8월부터 종료된 연구입니다(업데이트·지원 없음). Piper 1.9.1은 2026년 12월 11일에 출시되었습니다.',
      ],
      updatedDate: '2026-12-13',
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: '각 도구가 실제로 하는 일', anchor: 'what-they-do' },
      { label: '나란히 비교', anchor: 'comparison' },
      { label: '실제 사용 예시', anchor: 'usage-examples' },
      { label: '라이선스와 하드웨어 비용', anchor: 'license-cost' },
      { label: '누가 무엇을 써야 하는가', anchor: 'who-should-use' },
      { label: '둘 다 적합하지 않은 용도', anchor: 'limitations' },
      { label: '대안', anchor: 'alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '참고 자료', anchor: 'sources' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper는 고정된 사전 학습 음성만 제공하고 복제 기능이 없는 경량 CPU 전용 뉴럴 텍스트 음성 변환 엔진으로 현재 GPL-3.0-or-later 라이선스를 따르며, Chatterbox는 짧은 참조 클립으로 목소리를 복제하고 GPU에서 가장 잘 작동하는 Resemble AI의 MIT 라이선스 5억 개 매개변수 Llama 백본 모델입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Piper는 누군가가 이미 녹음하고 학습시킨 목소리를 사용해 거의 모든 컴퓨터에서 텍스트를 빠르게 소리 내어 읽는 도구입니다. Chatterbox는 짧은 녹음에서 특정 인물의 목소리를 복사해 그 목소리로 새로운 문장을 말할 수 있는 도구이지만, 빠르게 처리하려면 더 강력한 그래픽 카드가 필요합니다.',
          },
        ],
        items: [
          'Piper: 음성 복제 없음, 언어별 고정 음성, CPU에서 실시간 동작(Raspberry Pi 지원), GPL-3.0-or-later 라이선스.',
          'Chatterbox: 약 5~10초의 음성으로 제로샷 음성 복제, 5억 개 매개변수의 Llama 백본, MIT 라이선스, GPU 권장.',
          'Chatterbox는 감정 강도를 조절하는 exaggeration 컨트롤을 포함; Piper는 감정 제어 기능이 없음.',
          'Resemble AI는 Chatterbox가 블라인드 테스트에서 ElevenLabs보다 선호되었다고 보고 — 이는 모델 게시자 자체의 주장이며 PromptQuorum의 조사 결과가 아님.',
          '두 프로젝트 모두 라이선스 비용이 없는 무료 오픈소스 소프트웨어.',
          '추상적으로 "더 나은" 쪽이 아니라 하드웨어와 복제 필요성에 따라 선택할 것 — 둘은 서로 다른 문제를 해결함.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Chatterbox는 더 이상 유지보수되지 않습니다. [공식 저장소](https://github.com/resemble-ai/chatterbox)는 2026년 8월 기준 종료된 연구로서 지원, 업데이트, 유료 요금제가 없다고 명시합니다. 마지막 코드 변경은 2026년 7월 21일입니다. 도입 전에 확인하십시오. Piper의 최신 버전 1.9.1은 2026년 12월 11일에 출시되었습니다.',
          },
          {
            type: 'note',
            text: 'Piper의 라이선스는 개발이 Open Home Foundation으로 이전된 2025년에 MIT에서 GPL-3.0-or-later로 변경되었습니다. MIT를 전제로 Piper를 이전에 평가했다면, 클로즈드 소스 제품에 포함시키기 전에 다시 확인하십시오 — 아래 "라이선스와 하드웨어 비용" 섹션을 참고하세요.',
          },
        ],
      },
      whatTheyDo: {
        id: 'what-they-do',
        title: '각 도구가 실제로 하는 일',
        content: [
          '**Piper와 Chatterbox는 모두 텍스트를 음성으로 변환하지만, 근본적으로 다른 아키텍처를 사용하며 서로 다른 문제를 해결합니다.** Piper는 고정된 음성 카탈로그로 속도와 낮은 리소스 사용에 최적화되어 있고, Chatterbox는 필요할 때마다 특정 음성을 복제하는 데 최적화되어 있습니다.',
        ],
        items: [
          '**Piper: 빠르고 고정된 음성의 CPU 우선 합성.** Piper는 [espeak-ng](https://github.com/espeak-ng/espeak-ng)로 텍스트를 음소로 변환한 후, [ONNX Runtime](https://onnxruntime.ai/)으로 내보낸 VITS 계열 모델로 그 음소에서 파형을 합성합니다. 이 덕분에 Raspberry Pi에서도 실시간으로 동작할 만큼 빠릅니다. 각 음성은 별도로 학습되어 다운로드 가능한 모델이며, 샘플에서 새 음성을 생성하는 메커니즘은 없습니다.',
          '**Chatterbox: Llama 백본 기반 제로샷 음성 복제.** 원조 Chatterbox 모델은 매개변수 5억 개입니다. Resemble AI의 [모델 페이지](https://www.resemble.ai/learn/models/chatterbox)는 5초 음성으로 목소리를 복제한다고 설명하며, 저장소 예제는 10초 클립을 사용합니다. 추가 학습은 필요 없습니다.',
          '**Exaggeration 컨트롤(Chatterbox 전용).** Chatterbox는 생성된 음성의 감정 강도를 조절하는 `exaggeration` 매개변수(기본값 0.5)를 제공합니다. 프로젝트 자체 문서에 따르면 이 값을 높이면 발화 속도가 빨라지는 경향이 있으며, `cfg`(classifier-free guidance) 설정을 낮추면 더 느리고 신중한 어조로 이를 보완할 수 있습니다.',
          '**Chatterbox 모델군.** 저장소에는 Chatterbox-Turbo(350M, 영어), Chatterbox-Nano(110M, 영어, Resemble AI에 따르면 8코어 CPU에서 실시간의 3배 속도), Multilingual V3(500M, 23개 이상 언어)도 있습니다. Turbo는 `exaggeration`과 `cfg` 설정을 무시합니다. [PyPI](https://pypi.org/project/chatterbox-tts/)의 0.1.7(2026년 3월)은 V3와 Nano보다 앞선 버전이므로 이들은 소스에서 설치해야 합니다. PromptQuorum은 이 모델들을 테스트하지 않았습니다.',
          '**뉴럴 워터마크(Chatterbox 전용).** Chatterbox가 생성하는 모든 오디오 클립에는 Resemble AI가 설계한 지각 불가능한 [Perth 워터마크](https://github.com/resemble-ai/chatterbox)가 포함되어 있으며, MP3 압축과 일반적인 오디오 편집을 견디도록 설계되어 AI 생성 음성을 사후에 식별할 수 있도록 하기 위한 것입니다.',
          '**Piper에는 복제, 감정 제어, 워터마크 기능이 전혀 없습니다** — 이는 의도적으로 범위를 좁힌 도구로, 이러한 기능 대신 CPU 전용 속도와 훨씬 작은 리소스 사용량을 확보한 것입니다.',
        ],
        note: 'Piper와 Chatterbox는 서로 대체할 수 있는 도구가 아닙니다 — 구체적인 트레이드오프는 아래 "나란히 비교"와 "누가 무엇을 써야 하는가" 섹션을 참고하십시오.',
      },
      comparison: {
        id: 'comparison',
        title: '나란히 비교',
        content: [
          '**속도와 하드웨어 비용에서는 Piper가, 음성 복제와 표현력에서는 Chatterbox가 우위입니다.** 어느 쪽도 다른 쪽의 완전한 상위 호환은 아닙니다 — 아래 표는 선택의 기준이 될 구체적인 차이를 정리한 것입니다.',
        ],
        itemHeadings: true,
        columns: ['항목', 'Piper', 'Chatterbox'],
        rows: [
          {
            '항목': '주요 용도',
            'Piper': 'CPU 전용/임베디드 하드웨어에서의 실시간 음성',
            'Chatterbox': '제로샷 음성 복제와 표현력 있는 내레이션',
          },
          {
            '항목': '음성 복제',
            'Piper': '불가 — 고정된 사전 학습 음성만',
            'Chatterbox': '가능 — 약 5~10초의 참조 음성으로부터',
          },
          {
            '항목': '감정 제어',
            'Piper': '없음',
            'Chatterbox': '있음 — `exaggeration` 매개변수',
          },
          {
            '항목': '아키텍처',
            'Piper': 'VITS 계열, ONNX Runtime, espeak-ng 음소',
            'Chatterbox': '5억 개 매개변수의 Llama 백본',
          },
          {
            '항목': '하드웨어',
            'Piper': 'CPU(Raspberry Pi 지원); CUDA는 선택 사항',
            'Chatterbox': 'GPU 권장, Nano는 CPU 동작(개발사 설명)',
          },
          {
            '항목': '현재 라이선스',
            'Piper': 'GPL-3.0-or-later',
            'Chatterbox': 'MIT',
          },
          {
            '항목': '게시자/관리 주체',
            'Piper': 'Open Home Foundation',
            'Chatterbox': 'Resemble AI',
          },
          {
            '항목': '워터마크',
            'Piper': '없음',
            'Chatterbox': '있음 — Perth 뉴럴 워터마크',
          },
          {
            '항목': '프로젝트 상태',
            'Piper': '활성: 1.9.1(2026년 12월 11일)',
            'Chatterbox': '2026년 8월 종료',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: '실제 사용 예시',
        content: [
          '다음 명령어는 각 프로젝트 자체에서 문서화한 CLI와 Python API를 기반으로 합니다.',
        ],
        codeBlock: `# ── Piper: CPU에서 설치 및 합성 ─────────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-joe-medium
python3 -m piper_tts -m en_US-joe-medium -f test.wav -- "This is a test."

# Piper Python API
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-joe-medium.onnx")
with open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Hello from Piper.", wav_file)

# ── Chatterbox: 설치 및 음성 복제 ──────────────────────────────
pip install chatterbox-tts

import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

device = "cuda"  # GPU 권장; "cpu"도 동작하지만 훨씬 느림
model = ChatterboxTTS.from_pretrained(device=device)

# 모델의 기본 음성으로 생성
wav = model.generate("This is a test.")
ta.save("output.wav", wav, model.sr)

# 짧은 참조 클립으로 제로샷 복제, exaggeration 설정 포함
AUDIO_PROMPT_PATH = "reference_voice.wav"
wav = model.generate(
    "This is the cloned voice speaking a new sentence.",
    audio_prompt_path=AUDIO_PROMPT_PATH,
    exaggeration=0.6,
)
ta.save("output_cloned.wav", wav, model.sr)`,
        codeLanguage: 'python',
        note: '두 명령어 모두 각 프로젝트 자체의 README에서 가져온 것입니다 — 매개변수와 기본값은 버전마다 바뀔 수 있으므로 배포 전에 최신 [OHF-Voice/piper1-gpl 문서](https://github.com/OHF-Voice/piper1-gpl)와 [resemble-ai/chatterbox 문서](https://github.com/resemble-ai/chatterbox)를 확인하십시오. Piper 1.9.0부터 Python 패키지 이름은 `piper_tts`이며 기존 `piper`는 지원 중단 예정입니다. 예제는 Piper의 [상업적 이용 목록](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md)에 있는 `en_US-joe-medium`을 사용합니다.',
        items: [
          '**Piper는 GPU 설정이 전혀 필요 없습니다** — `pip install piper-tts`가 ONNX Runtime의 CPU 의존성을 자동으로 설치합니다.',
          '**Chatterbox는 CPU에서 동작**(`device="cpu"`)하지만, 실시간 생성과 문서화된 저지연 성능은 GPU 가속을 전제로 합니다.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: '라이선스와 하드웨어 비용',
        content: [
          '**Piper의 현재 관리되는 저장소인 [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)은 GPL-3.0-or-later 라이선스를 따릅니다.** 이는 원래 저장소인 [rhasspy/piper](https://github.com/rhasspy/piper)에서 변경된 것으로, rhasspy/piper는 2025년 10월 6일 아카이브(읽기 전용으로 전환)되기 전까지 MIT 라이선스였습니다. GPL-3.0은 카피레프트 라이선스입니다: Piper를 외부 도구로 사용하는 경우(CLI, Python 패키지, 또는 별도 프로세스로 호출되는 웹 서버) 일반적으로 사용자 자신의 애플리케이션이 GPL의 적용을 받지 않지만, Piper 자체 소스 코드를 수정한 버전을 배포하려면 그 수정 사항을 동일한 라이선스로 공개해야 합니다. 이는 법률 자문이 아닙니다 — Piper의 소스를 수정하고 재배포하는 상업적 배포를 진행하기 전에는 변호사와 상담하십시오.',
          '**Chatterbox는 MIT 라이선스**를 따르며, 이는 GitHub의 [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox)에 있는 `LICENSE` 파일로 확인됩니다 — 저작권 표시와 라이선스 문구 유지라는 최소한의 조건으로 상업적 사용, 수정, 재배포를 허용하는 관대한 라이선스입니다.',
          '**진짜 차별화 요소는 라이선스 비용이 아니라 하드웨어 비용입니다 — 두 프로젝트 모두 무료 소프트웨어입니다.** Piper는 Raspberry Pi처럼 소박한 CPU 하드웨어에서도 실시간으로 동작하므로, 이미 보유한 기기 외에 실질적인 비용은 거의 들지 않습니다. Chatterbox의 문서화된 저지연 성능은 GPU 가속(`device="cuda"`)을 전제로 하며, 이를 제대로 활용하려면 일반적으로 소비자용 NVIDIA 카드든 대여한 클라우드 GPU 인스턴스든 CUDA를 지원하는 GPU 예산을 확보해야 합니다. CPU 전용 추론은 눈에 띄게 느리기 때문입니다. Resemble AI는 더 작은 Chatterbox-Nano 모델이 CPU에서 동작한다고 설명합니다. PromptQuorum은 이를 테스트하지 않았습니다.',
        ],
        faqs: [
          {
            q: 'Piper 음성은 상업적으로 사용할 수 있습니까?',
            a: '모두 가능한 것은 아닙니다. GPL-3.0-or-later는 엔진에 적용되며 음성 모델에는 적용되지 않습니다. 음성마다 별도의 [MODEL_CARD](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md)가 있습니다. `en_US-lessac-medium`을 비롯한 Lessac 기반 음성은 상업적 이용을 배제하는 말뭉치에서 나왔습니다. 프로젝트는 [학습 계보 전체가 상업적 이용을 허용하는 음성 목록](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md)을 공개합니다. 이는 법률 자문이 아닙니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누가 무엇을 써야 하는가',
        content: [
          '**프로젝트가 CPU 전용 또는 임베디드 하드웨어에서 동작하고 음성 복제가 필요 없다면 Piper를 사용하십시오.** 짧은 참조 클립으로 특정 음성을 복제해야 하고 GPU에서 실행할 수 있다면 Chatterbox를 사용하십시오. 이 결정은 일반적인 품질 선호도가 아니라 이 두 가지 제약 조건에 달려 있습니다.',
        ],
        items: [
          '**음성 비서와 임베디드 기기 → Piper.** GPU 의존성 없이 Raspberry Pi나 유사한 저전력 하드웨어에서 실시간 성능을 내는 것이야말로 Piper가 설계된 목적이며, [Home Assistant](https://www.home-assistant.io/)가 로컬 음성 제어용으로 개발한 것이 바로 Piper입니다.',
          '**접근성 도구와 스크린 리더 → Piper.** 소박한 하드웨어에서 안정적이고 고정된 음성과 낮은 지연 시간이 표현력이나 복제 기능보다 여기서는 더 중요합니다.',
          '**특정 목소리로 하는 오디오북 내레이션이나 더빙 → Chatterbox.** 짧은 참조 클립으로부터의 제로샷 복제와 템포·표현을 조절하는 exaggeration 컨트롤의 조합은 일관되고 구별 가능한 목소리가 필요한 내레이션 작업에 적합합니다.',
          '**개인화 또는 브랜드 음성 제품 → Chatterbox.** 제품의 가치 제안이 특정한 복제된 목소리 — 내레이터, 브랜드 마스코트, 정해진 페르소나를 가진 개인 비서 — 에 의존한다면 Piper로는 이를 전혀 구현할 수 없으며, Chatterbox는 바로 이를 위해 설계되었습니다.',
          '**통화량이 많은 저예산 CPU 전용 서버 군 → Piper.** Piper의 낮은 리소스 사용량은 GPU에 종속된 모델보다 동시 실행되는 많은 CPU 전용 인스턴스에서 더 예측 가능하게 확장됩니다.',
          '**확신이 서지 않는다면 Piper로 시작하십시오.** GPU 의존성이 없고, `pip install piper-tts` 명령 하나로 설치되며, 복제 요구 사항 없이 "이 텍스트를 소리 내어 읽는" 일반적인 사례를 다룹니다. 프로젝트가 특정 목소리를 실제로 복제해야 할 때 비로소 Chatterbox로 전환하십시오.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: '둘 다 적합하지 않은 용도',
        content: [
          '두 도구 모두 각자의 핵심 설계 목표를 벗어난 영역에서는 실질적인 한계가 있습니다.',
        ],
        items: [
          '**Piper는 샘플에서 음성을 복제하는 것 자체가 불가능합니다.** 요구 사항의 일부라도 참조 음성에서 특정 인물의 목소리를 재현하는 것을 포함한다면, 하드웨어 제약과 무관하게 Piper는 적합한 도구가 아닙니다 — 대신 Chatterbox나 [XTTS v2](/ko/power-local-llm/xtts-v2-review)를 사용하십시오.',
          '**CPU 전용 하드웨어에서의 Chatterbox는 실시간 사용에 적합하지 않습니다.** CPU(`device="cpu"`)에서도 동작하지만, 문서화된 저지연 성능은 GPU 가속을 전제로 합니다. CPU 전용 Chatterbox는 오프라인 배치 생성에는 적합하지만, 대화형 실시간 음성에는 적합하지 않다고 간주해야 합니다. 예외는 Resemble AI가 CPU에서 쓸 수 있다고 설명하는 Chatterbox-Nano입니다.',
          '**두 도구 모두 실제 인물의 목소리를 복제할 때의 동의 문제를 다루지 않습니다.** 본인의 인지나 동의 없이 실제로 존재하고 식별 가능한 인물의 목소리를 복제하거나 합성하는 것은 두 프로젝트의 소프트웨어 라이선스와 무관하게 존재하는 동의, 퍼블리시티권, 나아가 사기나 사칭 관련 우려를 제기합니다 — 이는 어떤 도구를 사용하든, 상업적이든 개인적이든 맥락과 무관하게 적용됩니다.',
          '**Piper 현재 저장소의 GPL-3.0은 클로즈드 소스 재배포에 실질적인 제약을 가합니다.** 배포가 Piper 자체 소스 코드를 수정해 클로즈드 소스 제품 내에서 재배포하는 것을 포함한다면 현재 저장소의 GPL-3.0-or-later 조건이 적용됩니다 — 이는 원래의 MIT 라이선스 저장소에는 존재하지 않았던 제약이므로, 2025년 10월 이전에 세운 계획은 다시 확인해야 합니다.',
          '**ElevenLabs보다 선호되었다는 결과는 개발사의 주장이며 독립 벤치마크가 아닙니다.** 저장소는 Chatterbox-Turbo 대 ElevenLabs Turbo v2.5를 포함한 Resemble AI의 [Podonos](https://www.podonos.com/) 평가로 연결됩니다. PromptQuorum은 이를 재현하지 않았습니다.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '대안',
        itemHeadings: true,
        columns: ['도구', '가장 적합한 용도', '라이선스', '최근 업데이트'],
        rows: [
          {
            '도구': '[XTTS v2](/ko/power-local-llm/xtts-v2-review)',
            '가장 적합한 용도': '약 6초 음성으로 17개 언어에 걸친 다국어 음성 복제',
            '라이선스': 'CPML(비상업용)',
            '최근 업데이트': '2023.12.11 ⚠',
          },
          {
            '도구': '[Coqui TTS 툴킷](/ko/power-local-llm/coqui-tts-review)',
            '가장 적합한 용도': '광범위한 언어를 지원하는 유연한 멀티 백엔드 툴킷(VITS, Tacotron2, XTTS)',
            '라이선스': 'MPL-2.0',
            '최근 업데이트': '2026.12.10',
          },
          {
            '도구': '[StyleTTS 2](https://github.com/yl4579/StyleTTS2)',
            '가장 적합한 용도': '스타일 확산 방식; LibriTTS 모델은 새 화자에 적응',
            '라이선스': '코드 MIT, 모델 조건 있음',
            '최근 업데이트': '2024.08.10 ⚠',
          },
          {
            '도구': '[Bark](/ko/power-local-llm/bark-tts-review)',
            '가장 적합한 용도': '표현력 있는 비언어 오디오 — 웃음, 한숨, 환경음',
            '라이선스': 'MIT',
            '최근 업데이트': '2024.08.19 ⚠',
          },
          {
            '도구': '[ElevenLabs](https://elevenlabs.io)',
            '가장 적합한 용도': '자체 호스팅을 원하지 않는 팀을 위한 관리형 클라우드 API, 상업용 음성 복제 지원',
            '라이선스': '독점(유료 클라우드 API)',
            '최근 업데이트': '—',
          },
          {
            '도구': '[F5-TTS](https://github.com/SWivid/F5-TTS)',
            '가장 적합한 용도': '참조 클립 기반 제로샷 음성 복제',
            '라이선스': '코드 MIT, 모델 CC-BY-NC',
            '최근 업데이트': '2026.12.08',
          },
          {
            '도구': '[Kokoro](https://github.com/hexgrad/kokoro)',
            '가장 적합한 용도': '82M 소형 모델, CPU 동작, 복제 미지원',
            '라이선스': 'Apache-2.0',
            '최근 업데이트': '2025.08.06 ⚠',
          },
          {
            '도구': '[Kitten TTS](https://github.com/KittenML/KittenTTS)',
            '가장 적합한 용도': '초소형 CPU 모델, 1.7B 모델은 복제 지원',
            '라이선스': 'Apache-2.0, 1.7B는 자체',
            '최근 업데이트': '2026.12.11',
          },
        ],
        note: '⚠ = 3개월 넘게 프로젝트 업데이트가 없어 유지보수가 중단되었을 수 있으니 사용 전에 확인하십시오. PromptQuorum은 F5-TTS, Kokoro, Kitten TTS를 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Piper와 Chatterbox TTS의 주요 차이점은 무엇인가?',
            a: 'Piper는 고정된 사전 학습 음성 세트를 사용하고 복제 기능이 없는 경량 CPU 전용 텍스트 음성 변환 엔진입니다. Chatterbox는 짧은 참조 클립으로 특정 음성을 복제하고 GPU 가속에서 가장 잘 작동하는 Resemble AI의 5억 개 매개변수 Llama 백본 모델입니다. 두 도구는 같은 축에서 경쟁하는 것이 아니라 서로 다른 문제를 해결합니다.',
          },
          {
            q: 'Piper도 Chatterbox처럼 음성을 복제할 수 있는가?',
            a: '아니요. Piper는 다운로드해서 선택한 사전 학습 음성 모델로만 음성을 합성하며, 참조 음성 샘플에서 새 목소리를 생성하는 메커니즘은 전혀 없습니다. 음성 복제가 필요하다면 대신 Chatterbox나 XTTS v2를 사용하십시오.',
          },
          {
            q: 'Chatterbox를 실행하려면 GPU가 필요한가?',
            a: '엄밀히 필수는 아닙니다 — Chatterbox는 `device="cpu"`를 지원합니다 — 하지만 문서화된 저지연 실시간 성능은 `device="cuda"`를 통한 GPU 가속을 전제로 합니다. CPU 전용 Chatterbox는 오프라인 배치 생성에는 사용 가능하지만 GPU에서보다 눈에 띄게 느립니다. Resemble AI가 CPU용으로 제시한 변형은 Chatterbox-Nano입니다.',
          },
          {
            q: 'Piper에는 GPU가 필요한가?',
            a: '필요하지 않습니다. Piper는 Raspberry Pi를 포함한 CPU 전용 하드웨어에서 실시간으로 동작하도록 설계되었습니다. onnxruntime-gpu 패키지를 통해 더 높은 처리량을 위한 선택적 CUDA GPU 가속을 사용할 수 있지만 필수는 아닙니다.',
          },
          {
            q: 'Chatterbox는 어떤 라이선스를 사용하는가?',
            a: 'Chatterbox는 GitHub 저장소 resemble-ai/chatterbox의 LICENSE 파일에 따르면 MIT 라이선스를 따릅니다 — 최소한의 조건으로 상업적 사용, 수정, 재배포를 허용하는 관대한 라이선스입니다.',
          },
          {
            q: 'Piper는 어떤 라이선스를 사용하며, 변경된 적이 있는가?',
            a: '현재 활발히 관리되는 OHF-Voice/piper1-gpl 저장소는 GPL-3.0-or-later 라이선스를 따릅니다. 원래의 rhasspy/piper 저장소는 개발이 Open Home Foundation으로 이전된 2025년 10월 6일 아카이브되기 전까지 MIT 라이선스였습니다. Piper를 클로즈드 소스 제품에 포함시키기 전에 현재 라이선스를 확인하십시오.',
          },
          {
            q: 'Chatterbox가 블라인드 테스트에서 ElevenLabs를 이겼다는 것이 사실인가?',
            a: 'Resemble AI의 주장은 그렇습니다. [모델 페이지](https://www.resemble.ai/learn/models/chatterbox)는 Chatterbox가 블라인드 평가에서 ElevenLabs를 꾸준히 앞선다고 하며, 저장소는 Chatterbox-Turbo 대 ElevenLabs Turbo v2.5의 Podonos 보고서로 연결됩니다. 모두 게시자의 주장이며 PromptQuorum은 재현하지 않았습니다.',
          },
          {
            q: 'Chatterbox가 음성을 복제하려면 참조 음성이 얼마나 필요한가?',
            a: 'Resemble AI의 모델 페이지는 5초라고 하며 저장소 예제는 10초 클립을 사용합니다. 화자가 한 명인 깨끗한 녹음이 적합합니다.',
          },
          {
            q: '로컬 음성 비서에는 어느 쪽을 써야 하는가?',
            a: '거의 모든 경우 Piper입니다. 음성 비서는 일반적으로 소박한 CPU 전용 하드웨어에서 동작하며 특정 인물의 목소리를 복제할 필요가 없습니다 — Piper의 실시간 CPU 성능과 GPU 비의존성은 이 용도에 직접 맞아떨어지며, Home Assistant가 로컬 음성 제어용으로 개발한 것도 Piper입니다.',
          },
          {
            q: '같은 프로젝트에서 Piper와 Chatterbox를 함께 사용할 수 있는가?',
            a: '가능합니다 — 기술적인 충돌은 없습니다. 흔한 패턴은 빠르고 범용적인 CPU 전용 내레이션에는 Piper를 사용하고, 복제되거나 감정적으로 표현력 있는 목소리가 필요한 콘텐츠 부분에만 Chatterbox를 사용하며, 실제로 필요한 곳에서만 추가적인 GPU 요구 사항을 받아들이는 것입니다.',
          },
          {
            q: 'Chatterbox는 아직 유지보수됩니까?',
            a: '아닙니다. [저장소](https://github.com/resemble-ai/chatterbox)에 따르면 Chatterbox는 2026년 8월 기준 종료된 연구이며 지원, 업데이트, 유료 요금제가 없습니다. Resemble AI는 [딥페이크 탐지에 집중하게 된 이유를 설명합니다](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection). MIT 라이선스의 코드와 모델은 계속 내려받아 사용할 수 있습니다.',
          },
          {
            q: 'Piper는 한국어 등 어떤 언어와 음성을 지원합니까?',
            a: 'Piper의 [음성 목록](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md)에는 한국어, 프랑스어, 독일어, 스페인어, 일본어, 아랍어, 중국어를 포함한 수십 개 언어가 있습니다. 다만 한국어 음성 `kss`와 일본어 `hi_fi_captain`은 비상업용 데이터셋에서 나왔으므로 상업적 이용에 주의해야 합니다. PromptQuorum은 이 음성들을 테스트하지 않았습니다.',
          },
          {
            q: 'Piper TTS의 대안은 무엇입니까?',
            a: '필요에 따라 다릅니다. [Kokoro](https://github.com/hexgrad/kokoro)와 [Kitten TTS](https://github.com/KittenML/KittenTTS)는 GPU 없이도 동작할 수 있는 소형 모델입니다. [F5-TTS](https://github.com/SWivid/F5-TTS)는 음성을 복제하지만 사전 학습 모델은 비상업용(CC-BY-NC)입니다. [XTTS v2](/ko/power-local-llm/xtts-v2-review)는 17개 언어로 복제하며 비상업 라이선스입니다. PromptQuorum은 F5-TTS, Kokoro, Kitten TTS를 테스트하지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'Piper와 Chatterbox는 사실상 경쟁 관계가 아니라 서로 다른 질문에 답하는 도구입니다. "GPU 없는 하드웨어에서 빠르고 신뢰할 수 있는 완전 로컬 음성 합성을 어떻게 구현하는가"라는 질문이라면, Piper가 잘 검증된 답입니다 — Raspberry Pi에서의 실시간 동작, 복제가 필요하지도 제공되지도 않음, 그리고 간단한 `pip install piper-tts` 하나로 끝납니다. "짧은 참조 클립에서 특정 목소리가 새로운 내용을 말하게 하려면 어떻게 하는가"라는 질문이라면, Chatterbox는 바로 이를 위해 설계되었습니다 — MIT 라이선스, 5억 개 매개변수의 Llama 백본, 감정 표현을 조절하는 exaggeration 컨트롤을 갖추고 있지만, 잘 작동시키려면 GPU가 필요하다는 대가가 따릅니다. Chatterbox가 블라인드 평가에서 ElevenLabs보다 우위에 있다고 보고한 점은 알아둘 가치가 있지만, 이는 Resemble AI 자체의 주장이지 독립적으로 검증된 결과가 아니므로 확립된 사실이 아니라 마케팅 증거로 받아들여야 합니다. 대부분의 로컬 음성 비서 및 임베디드 프로젝트에서는 Piper로 시작하고, 특정 목소리 복제가 실제 요구 사항이 될 때만 Chatterbox로 넘어가십시오. PromptQuorum의 [Piper TTS 리뷰](/ko/power-local-llm/piper-tts-review)나 [XTTS v2 리뷰](/ko/power-local-llm/xtts-v2-review)를 함께 참고하면 각 도구를 더 깊이 이해할 수 있습니다. 선택을 바꾸는 요소가 하나 있습니다. Chatterbox는 2026년 8월에 종료되었습니다. 복제가 필요한 새 프로젝트라면 계속 업데이트되는 대안과 비교하고 해당 모델의 라이선스를 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '참고 자료',
        items: [
          '[GitHub의 OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) — 활발히 관리되는 Piper 저장소: README, 문서, 라이선스, 릴리스 이력.',
          '[GitHub의 rhasspy/piper](https://github.com/rhasspy/piper) — 현재 아카이브된 원래의 Piper 저장소(MIT 라이선스), 2025년 10월 6일 아카이브됨.',
          '[GitHub의 resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) — Chatterbox의 공식 저장소: README, 라이선스, 설치 및 사용 문서.',
          '[Resemble AI: Chatterbox 모델 페이지](https://www.resemble.ai/learn/models/chatterbox) — 5초 복제 및 ElevenLabs 관련 설명.',
          '[Piper TTS 리뷰](/ko/power-local-llm/piper-tts-review) — 2025년 라이선스 변경 이력을 포함한 PromptQuorum의 Piper 전용 리뷰.',
          '[Resemble AI: 딥페이크 탐지에 집중하는 이유](https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection) — 음성 AI 제품 중단에 대한 설명.',
          '[Piper 음성 라이선스](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) 및 [상업적 이용 목록](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) — 음성별 조건.',
          '[Home Assistant: 로컬 음성 비서](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Raspberry Pi 4의 Piper.',
          'GitHub의 [F5-TTS](https://github.com/SWivid/F5-TTS), [Kokoro](https://github.com/hexgrad/kokoro), [Kitten TTS](https://github.com/KittenML/KittenTTS) — 라이선스와 업데이트 날짜.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Piper TTS 리뷰](/ko/power-local-llm/piper-tts-review) — Piper의 전체 역사, 설치 안내, 라이선스 심층 분석.',
          '[XTTS v2 리뷰](/ko/power-local-llm/xtts-v2-review) — 비상업용 라이선스를 가진 또 다른 제로샷 음성 복제 모델로, 다국어 복제가 필요한 독자를 위해 비교합니다.',
          '[로컬 TTS 및 음성 복제 라이선스: Piper, XTTS v2, F5-TTS, Coqui](/ko/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — 로컬 TTS 엔진 전반의 라이선스 심층 분석.',
          '[ElevenLabs 대 Piper 대 XTTS v2](/ko/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — 자체 호스팅 여부를 고민하는 독자를 위한 클라우드 대 로컬 비교.',
          '[Build a Fully Offline Voice Assistant in 2026](/ko/power-local-llm/build-local-voice-assistant-2026) — Piper를 로컬 대규모 언어 모델 및 음성 인식 엔진과 연결해 완전한 음성 파이프라인을 구축합니다.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper 대 Chatterbox TTS(2026): 빠른 로컬 음성인가, 음성 복제인가?',
      description:
        'Piper와 Chatterbox TTS 비교: Piper는 Raspberry Pi CPU에서 고정 음성으로 로컬 음성을 합성하고, Chatterbox는 GPU에서 짧은 클립으로 음성을 복제합니다. 실제 명령어, 현재 라이선스, 선택 기준을 제공합니다.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/piper-vs-chatterbox-tts',
      inLanguage: 'ko',
      datePublished: '2026-09-11',
      dateModified: '2026-12-13',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '로컬 자체 호스팅 텍스트 음성 변환 도구를 평가하는 개발자' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Chatterbox' },
        { '@type': 'Thing', name: '텍스트 음성 변환' },
        { '@type': 'Thing', name: '음성 복제' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/ko/power-local-llm/piper-vs-chatterbox-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: 'https://www.promptquorum.com/ko' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ko/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper 대 Chatterbox TTS(2026)', item: 'https://www.promptquorum.com/ko/power-local-llm/piper-vs-chatterbox-tts' },
      ],
    },
  },
}
