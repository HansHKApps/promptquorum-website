// Piper vs Kokoro TTS: Which Local Voice Engine Should You Use?
// Slug: piper-vs-kokoro-tts
// Companion to: piper-tts-review.ts, xtts-v2-review.ts, local-tts-voice-cloning-piper-coqui-xtts.ts,
// elevenlabs-vs-local-tts-piper-xtts.ts, bark-tts-review.ts, styletts-2-review.ts

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-kokoro-tts-hero-en.webp',
    title: 'Piper vs Kokoro TTS (2026): Which Local Voice Engine Should You Use?',
    seoTitle: 'Piper vs Kokoro TTS (2026): Which to Use?',
    intro:
      'Piper and Kokoro are two open-weight, fully local text-to-speech engines that solve different problems: Piper, originally built inside the [Rhasspy](https://github.com/rhasspy) voice-assistant project and now maintained by the [Open Home Foundation](https://www.openhomefoundation.org/) at [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), is the faster, lower-resource option of the two and runs comfortably on a Raspberry Pi with no GPU. [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), an 82-million-parameter model released by the pseudonymous developer hexgrad, trades some of that raw efficiency for noticeably more natural-sounding audio from a model that is still small enough to run on CPU. Neither engine clones voices from a short audio sample — both ship a fixed set of pretrained voices. This comparison covers real install commands, current licenses, hardware requirements, and which one to pick for which job.',
    metaDescription:
      'Piper vs Kokoro TTS compared: Piper is faster and lighter (runs on a Raspberry Pi, no GPU); Kokoro (82M params) sounds more natural. License, install commands, and which to pick.',
    twitterDescription:
      'Piper vs Kokoro TTS 2026: Piper wins on speed and resource use, running on a Raspberry Pi with no GPU. Kokoro, an 82M-parameter model, sounds noticeably more natural. Real commands, current licenses, and an honest pick for each use case.',
    audience:
      'Developers building offline voice assistants, accessibility tools, or audiobook/narration pipelines who need to choose a local, self-hosted TTS engine and understand the real trade-off between speed and voice quality.',
    readTime: '11 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Kokoro TTS',
    targetKeywords: [
      'piper vs kokoro tts',
      'piper tts vs kokoro',
      'kokoro tts',
      'piper tts',
      'best local tts engine',
      'kokoro 82m',
      'local text to speech comparison',
      'offline tts raspberry pi',
    ],
    current_models_mentioned: ['Piper', 'Kokoro-82M'],
    current_hardware_mentioned: ['Raspberry Pi', 'CPU', 'NVIDIA GPU'],
    leadAnswerBlock:
      '**Use Piper if you need the faster, lower-resource local text-to-speech engine of the two — it runs in real time on a Raspberry Pi with no GPU. Use Kokoro if voice quality matters more than raw speed — its 82-million-parameter model produces noticeably more natural-sounding audio while still running on CPU.** Piper is licensed GPL-3.0-or-later (its original archived repository was MIT); Kokoro is licensed Apache-2.0. Neither clones voices from a sample clip — both offer a fixed set of pretrained voices. For voice cloning, see PromptQuorum\'s [XTTS v2 review](/power-local-llm/xtts-v2-review) instead. Each Piper voice also has its own licence, and some voices exclude commercial use.',
    quickAnswerTop: {
      en: {
        question: 'Piper vs Kokoro TTS: which local voice engine should I use?',
        answer:
          'Pick Piper if your priority is speed and minimal resource use: it is a lightweight, fully local neural TTS engine, originally built inside the Rhasspy voice-assistant project and now maintained by the Open Home Foundation, that runs in real time on CPU-only hardware including a Raspberry Pi. Pick Kokoro if your priority is voice quality: it is an 82-million-parameter open-weight model by the developer hexgrad that is widely reported as more natural-sounding than Piper in community listening comparisons, while still being small enough to run on a modest CPU or GPU. Both ship a fixed set of pretrained voices — neither performs real-time zero-shot voice cloning from a short audio sample. Piper is licensed GPL-3.0-or-later (the original, now-archived rhasspy/piper repository was MIT); Kokoro is licensed Apache-2.0, a permissive license with no copyleft obligations. If you need voice cloning instead of a pretrained voice, neither tool does that — see XTTS v2. Each Piper voice also has its own licence, and some voices exclude commercial use.',
        bullets: [
          'Piper: originally from the Rhasspy/Home Assistant voice-assistant ecosystem, now maintained by the Open Home Foundation; ONNX Runtime-based; runs on a Raspberry Pi with no GPU.',
          'Kokoro: an 82-million-parameter open-weight model by hexgrad, StyleTTS2-and-ISTFTNet-derived architecture, Apache-2.0 licensed.',
          'Quality: community listening comparisons widely describe Kokoro as more natural-sounding than Piper; Piper is widely described as faster and more robotic-adjacent at its size.',
          'Speed and resource use: Piper is the lighter, faster option, designed for CPU-only real-time synthesis on constrained hardware.',
          'Voice cloning: neither engine clones a voice from a short reference clip — both use fixed pretrained voice sets.',
          'License: Piper is GPL-3.0-or-later (current repo); Kokoro is Apache-2.0 (permissive, no copyleft). Each Piper voice also has its own licence, and some voices exclude commercial use.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Each Engine Actually Is', anchor: 'what-each-is' },
      { label: 'Piper vs Kokoro: Side-by-Side', anchor: 'comparison' },
      { label: 'Real Usage Examples', anchor: 'usage-examples' },
      { label: 'License and Cost', anchor: 'license-cost' },
      { label: 'Who Should Use Which', anchor: 'who-should-use' },
      { label: 'What Neither Is Good For', anchor: 'limitations' },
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
            text: 'Piper is the faster, lighter local text-to-speech engine that runs on a Raspberry Pi with no GPU (GPL-3.0-or-later license), while Kokoro is an 82-million-parameter open-weight model (Apache-2.0) that trades some speed for noticeably more natural-sounding audio; neither clones voices from a sample.',
          },
          {
            type: 'plain-terms',
            text: 'Both turn text into spoken audio entirely on your own computer, with no cloud API call. Piper is smaller and quicker, so it works on cheap hardware like a Raspberry Pi, but sounds a bit more robotic. Kokoro is a slightly bigger model that sounds noticeably more human, at the cost of needing a bit more computing power.',
          },
        ],
        items: [
          'Piper: originally from the Rhasspy/Home Assistant ecosystem, now maintained by the Open Home Foundation; ONNX Runtime-based; runs comfortably on a Raspberry Pi with no GPU.',
          'Kokoro: an 82-million-parameter model by hexgrad, StyleTTS2-and-ISTFTNet-derived, Apache-2.0 licensed; runs well on CPU or a modest GPU.',
          'Neither engine performs zero-shot voice cloning; both ship fixed sets of pretrained voices.',
          'Piper license: GPL-3.0-or-later (current repo); original archived repo was MIT. Kokoro license: Apache-2.0. Each Piper voice also has its own licence, and some voices exclude commercial use.',
          'Piper wins on raw speed and minimal resource use; Kokoro is widely reported as more natural-sounding in community listening comparisons.',
          'Use Piper for embedded/edge devices and voice assistants; use Kokoro when audio quality matters more than squeezing onto the smallest possible hardware.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Kokoro maintenance: the last commit to the [hexgrad/kokoro repository](https://github.com/hexgrad/kokoro) is dated 6 August 2025 and the latest [PyPI package](https://pypi.org/project/kokoro/) is 0.9.4 from 5 April 2025. With no update for more than 3 months, the code may be unmaintained, so check that it installs and runs on your system before relying on it. Piper\'s latest release, 1.9.1, is dated 11 December 2026.',
          },
          {
            type: 'note',
            text: 'Neither Piper nor Kokoro clones a voice from a short reference clip. For that capability, see PromptQuorum\'s [XTTS v2 review](/power-local-llm/xtts-v2-review) and note that the XTTS v2 model licence is non-commercial.',
          },
        ],
      },
      whatEachIs: {
        id: 'what-each-is',
        title: 'What Each Engine Actually Is',
        content: [
          'Piper and Kokoro solve the same basic problem — turning text into spoken audio on local hardware, without sending your text to a cloud API — but they come from different lineages and make different size-versus-quality trade-offs.',
        ],
        items: [
          '**Piper** is a neural text-to-speech engine, originally created by Michael Hansen inside [Rhasspy](https://github.com/rhasspy), an open-source toolkit for offline voice assistants. It converts text to phonemes with [espeak-ng](https://github.com/espeak-ng/espeak-ng), then synthesizes a waveform from those phonemes using a VITS-style model exported to [ONNX Runtime](https://onnxruntime.ai/) for fast inference, including on CPU-only hardware. It became the default local TTS engine in [Home Assistant](https://www.home-assistant.io/)\'s voice pipeline and is now maintained by the [Open Home Foundation](https://www.openhomefoundation.org/) at [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl). PromptQuorum covers it in full in a [dedicated Piper review](/power-local-llm/piper-tts-review).',
          '**Kokoro** is an 82-million-parameter open-weight TTS model released on [Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) by the developer known as hexgrad. Its architecture is built on [StyleTTS 2](https://github.com/yl4579/StyleTTS2) with an ISTFTNet vocoder, using a decoder-only design without a diffusion step — a smaller, simpler pipeline than many higher-parameter-count TTS models. According to its Hugging Face model card, it was trained on a few hundred hours of permissively licensed or public-domain audio, and version 1.0 was released January 27, 2025.',
          '**Neither model clones a voice from a short reference clip.** Piper and Kokoro each ship a fixed, pretrained set of voices you select from — a fundamentally different capability from a voice-cloning model like [XTTS v2](/power-local-llm/xtts-v2-review), which synthesizes speech in a new voice from 6 seconds of sample audio, but under a non-commercial license.',
          '**Both synthesize speech on your own hardware.** Neither engine needs a cloud API to turn text into audio. The package and the model or voice files are downloaded from the internet at setup, and whatever else your application does with text is separate.',
        ],
        note: 'Kokoro\'s 54 built-in voices, per its Hugging Face model card, span 8 languages/accent groups including American and British English, Spanish, French, Hindi, Italian, Japanese, Brazilian Portuguese, and Mandarin Chinese. Piper\'s voice catalog is larger and more fragmented — dozens of languages and regional variants, contributed by different community members with varying quality, distributed via a shared [Hugging Face repository](https://huggingface.co/rhasspy/piper-voices/tree/main).',
      },
      comparison: {
        id: 'comparison',
        title: 'Piper vs Kokoro: Side-by-Side',
        content: [
          '**Piper wins on speed and minimal hardware footprint; Kokoro wins on perceived audio quality.** The table below summarizes the real trade-offs — treat the "Voice quality" row as a qualitative, widely reported community impression rather than a specific benchmark score, since PromptQuorum could not locate a single authoritative head-to-head numeric benchmark comparing the two directly.',
        ],
        itemHeadings: true,
        columns: ['Factor', 'Piper', 'Kokoro'],
        rows: [
          {
            'Factor': 'Origin / maintainer',
            'Piper': 'Rhasspy project → Open Home Foundation',
            'Kokoro': 'Independent developer (hexgrad)',
          },
          {
            'Factor': 'Parameter count',
            'Piper': 'Not published as a single headline figure (VITS-style, per-voice models)',
            'Kokoro': '82 million parameters',
          },
          {
            'Factor': 'Architecture',
            'Piper': 'VITS-style, ONNX Runtime',
            'Kokoro': 'StyleTTS 2 + ISTFTNet, decoder-only',
          },
          {
            'Factor': 'License',
            'Piper': 'GPL-3.0-or-later; voice licences vary',
            'Kokoro': 'Apache-2.0',
          },
          {
            'Factor': 'Hardware needs',
            'Piper': 'CPU-only, real time on a Raspberry Pi',
            'Kokoro': 'CPU or modest GPU',
          },
          {
            'Factor': 'Voice quality (community reports)',
            'Piper': 'Fast, decent for its size, more robotic-adjacent',
            'Kokoro': 'Widely reported as more natural / expressive',
          },
          {
            'Factor': 'Voice cloning',
            'Piper': 'No — fixed pretrained voices',
            'Kokoro': 'No — fixed pretrained voices',
          },
          {
            'Factor': 'Install',
            'Piper': '`pip install piper-tts`',
            'Kokoro': '`pip install kokoro`',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Real Usage Examples',
        content: [
          'These commands use each project\'s own documented install and API pattern. Check each project\'s current GitHub/Hugging Face documentation before deploying, since CLI flags and package names can change between releases.',
        ],
        codeBlock: `# ── Piper: install and synthesize ─────────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-lessac-medium
python3 -m piper_tts -m en_US-lessac-medium -f test.wav -- "This is a test."

# Piper Python API
import wave
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-lessac-medium.onnx")
with wave.open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Fast, local speech synthesis.", wav_file)

# ── Kokoro: install and synthesize ────────────────────────────
pip install kokoro soundfile

# Kokoro Python API (per hexgrad/Kokoro-82M on Hugging Face)
from kokoro import KPipeline
import soundfile as sf

pipeline = KPipeline(lang_code="a")  # "a" = American English
generator = pipeline(
    "Kokoro produces noticeably natural-sounding speech from a small model.",
    voice="af_heart",
)
for i, (gs, ps, audio) in enumerate(generator):
    sf.write(f"output_{i}.wav", audio, 24000)`,
        codeLanguage: 'python',
        note: 'Piper\'s CLI and Python API are documented in the project\'s docs/CLI.md and docs/API_PYTHON.md on GitHub. Kokoro\'s pipeline API, voice names, and language codes are documented on its [Hugging Face model card](https://huggingface.co/hexgrad/Kokoro-82M) — check the current version before deploying, since the API has changed across Kokoro releases. Since Piper 1.9.0 the Python package is named `piper_tts`; `import piper` and `python3 -m piper` still work but are deprecated and will be removed in 2.0. Kokoro 0.9.4 requires Python 3.10 to 3.12.',
        items: [
          '**Piper is the faster startup.** Its per-voice ONNX models load quickly and synthesis is near-instant on CPU, which is why it is the common choice for interactive voice assistants on constrained hardware.',
          '**Kokoro\'s pipeline groups synthesis into chunks** (the `gs`/`ps`/`audio` tuple above), which is worth knowing before assuming a single call returns one continuous audio buffer for long text.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'License and Cost',
        content: [
          '**Piper\'s actively maintained repository, [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), is licensed under GPL-3.0-or-later.** This is a change from the original [rhasspy/piper](https://github.com/rhasspy/piper) repository, which was MIT-licensed before it was archived (made read-only) on October 6, 2025 and remains available under that MIT license, unmaintained. GPL-3.0 is a copyleft license: you can use Piper for free, including commercially, to generate speech, but if you distribute a modified version of Piper\'s own source code, you must release that modification under the same GPL-3.0 terms. Using Piper as an unmodified external tool (its CLI, Python package, or web server called as a separate process) generally does not place the rest of your application under GPL, but the exact boundary depends on how tightly your code is linked to Piper\'s — this is not legal advice, consult a lawyer for your specific deployment.',
          '**The GPL-3.0 licence covers the Piper software, not every voice.** Each voice in the [piper-voices repository](https://huggingface.co/rhasspy/piper-voices/tree/main) has a MODEL_CARD that names its dataset licence. Examples: `de_DE-thorsten` lists CC0 and `fr_FR-siwis` CC BY 4.0, while `en_US-ryan`, `ko_KR-kss` and `ja_JP-hi_fi_captain` list CC BY-NC-SA 4.0 (non-commercial), and `en_GB-alan` states it is not licensed for commercial use. The `en_US-lessac` voice used in the commands above points to a research licence for its dataset. The [project documentation](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md) says some voices may have restrictive licences and asks you to review them. This is not legal advice.',
          '**Kokoro is licensed Apache-2.0**, confirmed on its [Hugging Face model card](https://huggingface.co/hexgrad/Kokoro-82M). Apache-2.0 is a permissive license with no copyleft obligations — you can use, modify, and redistribute Kokoro, including in closed-source commercial products, without being required to release your own source code, subject to the license\'s standard attribution and patent-grant terms.',
          '**Neither engine has a paid tier, subscription, or license fee.** The only costs are the hardware you run them on and your own development time. If you instead want a managed, paid cloud TTS API with commercial voice cloning, see PromptQuorum\'s [ElevenLabs vs local TTS comparison](/power-local-llm/elevenlabs-vs-local-tts-piper-xtts).',
        ],
        faqs: [
          {
            q: 'Is Kokoro TTS free for commercial use?',
            a: 'Yes. Kokoro is licensed Apache-2.0, a permissive license with no copyleft obligations, so it can be used in closed-source commercial products without releasing your own source code, subject to the license\'s standard attribution and patent-grant terms. This is not legal advice — read the Apache-2.0 license yourself before a commercial deployment.',
          },
          {
            q: 'Is Piper free for commercial use?',
            a: 'The software can be used commercially under GPL-3.0-or-later, which mainly sets conditions when you distribute Piper itself or a modified version of it. The voice is a separate question: some voices, for example `en_US-ryan` or `ko_KR-kss`, list a non-commercial licence in their MODEL_CARD. Read the card of the voice you plan to use. This is not legal advice.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use Which',
        content: [
          '**Pick Piper for embedded devices, voice assistants, and any deployment where CPU cycles or memory are tightly constrained.** Pick Kokoro when audio quality is the priority and you have at least a modest CPU or GPU budget to spend on it.',
        ],
        items: [
          '**Choose Piper if:** you are running on a Raspberry Pi or similarly constrained device, need the lowest possible latency-to-first-audio, or are integrating with [Home Assistant](https://www.home-assistant.io/)\'s voice pipeline, where Piper is the default local TTS engine.',
          '**Choose Kokoro if:** you are producing audiobooks, narration, or any content where listeners will notice robotic-sounding speech, and you have CPU or GPU headroom beyond the absolute minimum.',
          '**Choose neither, and see XTTS v2 instead, if:** you need to clone a specific person\'s voice from a short reference clip — both Piper and Kokoro use fixed pretrained voices only, and neither performs voice cloning. See PromptQuorum\'s [XTTS v2 review](/power-local-llm/xtts-v2-review) (non-commercial license) or the [local TTS licensing guide](/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) for cloning-capable alternatives and their licenses.',
          '**Choose neither, and see the ElevenLabs comparison instead, if:** you need commercial-grade voice cloning with a clear paid license and do not want to self-host. See PromptQuorum\'s [ElevenLabs vs local TTS](/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) comparison.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'What Neither Is Good For',
        content: [
          'Piper and Kokoro are both fixed-voice, non-cloning TTS engines. Neither is the right tool for the following situations:',
        ],
        items: [
          '**Cloning a specific person\'s voice from a sample clip.** Both engines ship pretrained voices only — there is no mechanism in either to generate speech in a new, previously unheard voice from a short reference recording. See [XTTS v2](/power-local-llm/xtts-v2-review) instead, noting its non-commercial license.',
          '**Emotionally expressive, non-speech audio (laughter, sighs, ambient sound).** Both engines synthesize speech, not the broader expressive audio range that a model like [Bark](/power-local-llm/bark-tts-review) targets.',
          '**Zero-shot style transfer from a reference clip.** Piper and Kokoro do not offer it. PromptQuorum\'s [StyleTTS 2 review](/power-local-llm/styletts-2-review) covers a model with a related architecture to Kokoro that does, with its LibriTTS checkpoint.',
          '**A GPL-3.0 codebase inside a closed-source product that modifies Piper\'s own source.** If your deployment plan involves forking or statically linking modified Piper source code into a closed-source binary, Piper\'s current GPL-3.0-or-later license is a real constraint — Kokoro\'s Apache-2.0 license does not have this restriction.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternatives',
        itemHeadings: true,
        columns: ['Tool', 'Best fit', 'License'],
        rows: [
          {
            'Tool': '[XTTS v2](/power-local-llm/xtts-v2-review)',
            'Best fit': 'Voice cloning from 6 seconds of reference audio',
            'License': 'CPML (non-commercial)',
          },
          {
            'Tool': '[Coqui TTS toolkit](/power-local-llm/coqui-tts-review)',
            'Best fit': 'The software that runs XTTS v2 and other models',
            'License': 'MPL-2.0 (toolkit only)',
          },
          {
            'Tool': '[Bark](/power-local-llm/bark-tts-review)',
            'Best fit': 'Expressive, non-speech audio — laughter, sighs, ambient sound',
            'License': 'MIT',
          },
          {
            'Tool': '[StyleTTS 2](/power-local-llm/styletts-2-review)',
            'Best fit': 'English narration; zero-shot style transfer from a reference clip',
            'License': 'MIT',
          },
          {
            'Tool': '[ElevenLabs](https://elevenlabs.io)',
            'Best fit': 'Managed cloud API with commercial voice cloning',
            'License': 'Proprietary (paid cloud API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is the main difference between Piper and Kokoro TTS?',
            a: 'Piper is a lightweight, fully local neural TTS engine optimized for speed and minimal resource use — it runs in real time on CPU-only hardware including a Raspberry Pi. Kokoro is an 82-million-parameter open-weight model that produces noticeably more natural-sounding audio, at the cost of needing somewhat more computing power, though it still runs on CPU or a modest GPU.',
          },
          {
            q: 'Which sounds more natural, Piper or Kokoro?',
            a: 'Kokoro is widely reported as more natural-sounding than Piper in community listening comparisons. PromptQuorum could not locate a single authoritative, independently verified numeric benchmark comparing the two engines head-to-head, so treat this as a qualitative, widely reported community impression rather than a measured score.',
          },
          {
            q: 'Does Piper or Kokoro support voice cloning?',
            a: 'No. Both engines ship a fixed set of pretrained voices you select from — neither clones a new voice from a short reference audio sample. For voice cloning, see PromptQuorum\'s XTTS v2 review, noting its non-commercial license.',
          },
          {
            q: 'Can I run Kokoro without a GPU?',
            a: 'Yes. Kokoro, at 82 million parameters, runs on CPU, though a modest GPU speeds up synthesis. It does not require GPU hardware the way larger TTS or voice-cloning models often do.',
          },
          {
            q: 'Can Piper run on a Raspberry Pi?',
            a: 'Yes — real-time, CPU-only synthesis on a Raspberry Pi is one of Piper\'s primary design goals, and it is the default local text-to-speech engine in Home Assistant\'s voice pipeline, which frequently runs on Raspberry Pi hardware.',
          },
          {
            q: 'What license does Kokoro use?',
            a: 'Kokoro is licensed under Apache-2.0, a permissive license with no copyleft obligations, confirmed on its Hugging Face model card. It can be used in closed-source commercial products without releasing your own source code, subject to the license\'s standard attribution and patent-grant terms.',
          },
          {
            q: 'What license does Piper use?',
            a: 'Piper\'s actively maintained repository (OHF-Voice/piper1-gpl) is licensed under GPL-3.0-or-later. The original, now-archived rhasspy/piper repository was MIT-licensed. GPL-3.0 sets conditions when you distribute Piper itself, modified or not, for example making the source code available; running it for your own use does not trigger them. How far this reaches into your own application depends on how it is linked, so take legal advice before you ship it.',
          },
          {
            q: 'Who maintains Piper and Kokoro?',
            a: 'Piper was originally created by Michael Hansen inside the Rhasspy voice-assistant project; active development is now maintained by the Open Home Foundation, the nonprofit organization behind Home Assistant. Kokoro was released by the developer known as hexgrad and is distributed via Hugging Face.',
          },
          {
            q: 'How many languages do Piper and Kokoro support?',
            a: 'Kokoro\'s 54 built-in voices, per its Hugging Face model card, span 8 languages and accent groups including American and British English, Spanish, French, Hindi, Italian, Japanese, Brazilian Portuguese, and Mandarin Chinese. Piper\'s voice catalog is larger and more fragmented — dozens of languages and regional variants contributed by different community members, with quality varying by voice.',
          },
          { q: "What is the latest version of Piper?", a: "The latest release on GitHub is [Piper 1.9.1](https://github.com/OHF-Voice/piper1-gpl/releases/tag/v1.9.1), published on 11 December 2026. The 1.9 series renamed the Python package to piper_tts. PromptQuorum has not tested this version." },
          { q: "How do I use Kokoro for text-to-speech in Python?", a: "Install it with pip install kokoro soundfile on Python 3.10 to 3.12, and install espeak-ng, which Kokoro uses as a fallback for English and for some other languages. Create a KPipeline with a language code, pass it your text and a voice name, and save each returned chunk as 24 kHz audio. The [Kokoro README](https://github.com/hexgrad/kokoro) also shows a speed setting, a split pattern for long text, the extra packages misaki[ja] and misaki[zh], and a fallback variable for Apple Silicon GPUs." },
          { q: "Do Piper and Kokoro support German, French or Korean?", a: "Kokoro's [voice list](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) covers American and British English, Japanese, Mandarin Chinese, Spanish, French (one voice), Hindi, Italian and Brazilian Portuguese. It has no German or Korean voice. Piper's [voice catalogue](https://huggingface.co/rhasspy/piper-voices/tree/main) includes German, French and Korean, so it is the one of the two to use for German or Korean." },
          { q: "What are alternatives to Piper and Kokoro?", a: "For voice cloning from a short sample, XTTS v2 (non-commercial model licence). For laughter and other non-speech sounds, Bark. For style transfer from a reference clip in English, StyleTTS 2. For a paid cloud API instead of local AI, ElevenLabs. The alternatives table above links to each." },
          { q: "Is Kokoro an LLM?", a: "No. Kokoro is a text-to-speech model: it turns text into audio and does not generate answers. To build a voice assistant, you pair it with a local LLM that writes the reply and a speech-to-text model that reads the microphone." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Piper and Kokoro are not competing for the exact same job. Piper is the right choice when the constraint is hardware — a Raspberry Pi, an embedded device, a voice assistant that must respond instantly on CPU alone — and its GPL-3.0-or-later license permits commercial use, with conditions when you distribute Piper itself. Kokoro is the right choice when the constraint is audio quality: at 82 million parameters it is still small and CPU-friendly, but community listening comparisons consistently describe it as more natural-sounding than Piper, and its Apache-2.0 license has no copyleft restrictions at all. Neither tool clones a voice from a sample clip — if that is the actual requirement, this comparison is not the answer; see PromptQuorum\'s [XTTS v2 review](/power-local-llm/xtts-v2-review) instead, or the [ElevenLabs comparison](/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) for a managed commercial option. If unsure, start with Piper for the lowest-friction install and fastest results, and move to Kokoro if the output quality does not meet your bar. Each Piper voice also has its own licence, and some voices exclude commercial use.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Kokoro-82M on Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) — the model card: parameters, architecture, license, voices, and release date.',
          '[hexgrad/kokoro on GitHub](https://github.com/hexgrad/kokoro) — the Kokoro pipeline source and API documentation.',
          '[OHF-Voice/piper1-gpl on GitHub](https://github.com/OHF-Voice/piper1-gpl) — the actively maintained Piper repository, its license, and documentation.',
          '[rhasspy/piper on GitHub](https://github.com/rhasspy/piper) — the original, now-archived MIT-licensed repository.',
          '[Piper TTS Review](/power-local-llm/piper-tts-review) — PromptQuorum\'s dedicated review of Piper, including its 2025 relicensing history.',
          '[piper-voices on Hugging Face](https://huggingface.co/rhasspy/piper-voices/tree/main): the voice files and the MODEL_CARD licence of each voice.',
          '[Kokoro VOICES.md](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md): voices per language.',
          '[kokoro on PyPI](https://pypi.org/project/kokoro/): package version and supported Python versions.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Piper TTS Review](/power-local-llm/piper-tts-review) — the full Piper review, including its history and relicensing.',
          '[XTTS v2 Review](/power-local-llm/xtts-v2-review) — for readers who actually need voice cloning, which neither Piper nor Kokoro does.',
          '[Local TTS & Voice Cloning Licenses: Piper, XTTS v2, F5-TTS and Coqui](/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — the licensing deep dive across all major local TTS engines.',
          '[ElevenLabs vs Piper vs XTTS v2](/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — the cloud-vs-local comparison for readers deciding whether to self-host.',
          '[StyleTTS 2 Review](/power-local-llm/styletts-2-review) — a related high-quality, TTS model with a comparable underlying architecture to Kokoro.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper vs Kokoro TTS (2026): Which Local Voice Engine Should You Use?',
      description:
        'Piper vs Kokoro TTS compared: Piper is faster and lighter (runs on a Raspberry Pi, no GPU); Kokoro (82M params) sounds more natural. License, install commands, and which to pick.',
      url: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts',
      inLanguage: 'en',
      datePublished: '2026-09-11',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Developers evaluating local, self-hosted text-to-speech engines' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Kokoro' },
        { '@type': 'Thing', name: 'Text-to-speech' },
        { '@type': 'Thing', name: 'Local TTS' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper vs Kokoro TTS (2026)', item: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
      ],
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-kokoro-tts-hero-de.webp',
    title: 'Piper vs Kokoro TTS (2026): Welche lokale Sprach-Engine sollten Sie nutzen?',
    seoTitle: 'Piper vs Kokoro TTS (2026): Welche nutzen?',
    intro:
      'Piper und Kokoro sind zwei quelloffene, vollständig lokale Text-zu-Sprache-Engines, die unterschiedliche Probleme lösen: Piper, ursprünglich innerhalb des [Rhasspy](https://github.com/rhasspy)-Sprachassistenten-Projekts entwickelt und heute von der [Open Home Foundation](https://www.openhomefoundation.org/) unter [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) gepflegt, ist von beiden die schnellere, ressourcenschonendere Option und läuft problemlos auf einem Raspberry Pi ohne GPU. [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), ein Modell mit 82 Millionen Parametern, veröffentlicht vom pseudonymen Entwickler hexgrad, tauscht einen Teil dieser reinen Effizienz gegen spürbar natürlicher klingendes Audio ein, bei einem Modell, das immer noch klein genug ist, um auf der CPU zu laufen. Keine der beiden Engines klont Stimmen aus einem kurzen Audiosample — beide liefern einen festen Satz vortrainierter Stimmen aus. Dieser Vergleich behandelt echte Installationsbefehle, aktuelle Lizenzen, Hardwareanforderungen und welche Engine für welche Aufgabe die richtige ist.',
    metaDescription:
      'Piper vs Kokoro TTS im Vergleich: Piper ist schneller und leichter (läuft auf einem Raspberry Pi, ohne GPU); Kokoro (82M Parameter) klingt natürlicher. Lizenz, Installationsbefehle und welche Sie wählen sollten.',
    twitterDescription:
      'Piper vs Kokoro TTS 2026: Piper gewinnt bei Geschwindigkeit und Ressourcenverbrauch und läuft auf einem Raspberry Pi ohne GPU. Kokoro, ein Modell mit 82 Millionen Parametern, klingt spürbar natürlicher. Echte Befehle, aktuelle Lizenzen und eine ehrliche Empfehlung für jeden Anwendungsfall.',
    audience:
      'Entwickler, die offline Sprachassistenten, Barrierefreiheits-Tools oder Hörbuch-/Narrations-Pipelines bauen und eine lokale, selbst gehostete TTS-Engine wählen müssen — mit einem klaren Verständnis des echten Trade-offs zwischen Geschwindigkeit und Sprachqualität.',
    readTime: '11 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Kokoro TTS',
    targetKeywords: [
      'piper vs kokoro tts',
      'piper tts vs kokoro',
      'kokoro tts',
      'piper tts',
      'beste lokale tts engine',
      'kokoro 82m',
      'lokaler text zu sprache vergleich',
      'offline tts raspberry pi',
    ],
    current_models_mentioned: ['Piper', 'Kokoro-82M'],
    current_hardware_mentioned: ['Raspberry Pi', 'CPU', 'NVIDIA GPU'],
    leadAnswerBlock:
      '**Nutzen Sie Piper, wenn Sie von beiden die schnellere, ressourcenschonendere lokale Text-zu-Sprache-Engine benötigen — sie läuft in Echtzeit auf einem Raspberry Pi ohne GPU. Nutzen Sie Kokoro, wenn Sprachqualität wichtiger ist als reine Geschwindigkeit — ihr Modell mit 82 Millionen Parametern erzeugt spürbar natürlicher klingendes Audio und läuft dabei weiterhin auf der CPU.** Piper ist unter GPL-3.0-or-later lizenziert (das ursprüngliche, archivierte Repository war MIT-lizenziert); Kokoro ist unter Apache-2.0 lizenziert. Keine der beiden Engines klont Stimmen aus einem Sample-Clip — beide bieten einen festen Satz vortrainierter Stimmen. Für Voice-Cloning siehe stattdessen PromptQuorums [XTTS-v2-Test](/de/power-local-llm/xtts-v2-review). Jede Piper-Stimme hat zudem eine eigene Lizenz, und einige Stimmen schließen die kommerzielle Nutzung aus.',
    quickAnswerTop: {
      de: {
        question: 'Piper vs Kokoro TTS: Welche lokale Sprach-Engine sollte ich nutzen?',
        answer:
          'Wählen Sie Piper, wenn Geschwindigkeit und minimaler Ressourcenverbrauch Priorität haben: Es ist eine leichtgewichtige, vollständig lokale neuronale TTS-Engine, ursprünglich innerhalb des Rhasspy-Sprachassistenten-Projekts entwickelt und heute von der Open Home Foundation gepflegt, die in Echtzeit auf reiner CPU-Hardware läuft, einschließlich eines Raspberry Pi. Wählen Sie Kokoro, wenn Sprachqualität Priorität hat: Es ist ein quelloffenes Modell mit 82 Millionen Parametern des Entwicklers hexgrad, das in Community-Hörvergleichen weithin als natürlicher klingend als Piper beschrieben wird, während es dennoch klein genug ist, um auf einer bescheidenen CPU oder GPU zu laufen. Beide liefern einen festen Satz vortrainierter Stimmen aus — keine der beiden führt Echtzeit-Zero-Shot-Voice-Cloning aus einem kurzen Audiosample durch. Piper ist unter GPL-3.0-or-later lizenziert (das ursprüngliche, inzwischen archivierte Repository rhasspy/piper war MIT-lizenziert); Kokoro ist unter Apache-2.0 lizenziert, einer freizügigen Lizenz ohne Copyleft-Pflichten. Wenn Sie Voice-Cloning statt einer vortrainierten Stimme benötigen, kann das keines der beiden Werkzeuge — siehe XTTS v2. Jede Piper-Stimme hat zudem eine eigene Lizenz, und einige Stimmen schließen die kommerzielle Nutzung aus.',
        bullets: [
          'Piper: ursprünglich aus dem Rhasspy/Home-Assistant-Sprachassistenten-Ökosystem, heute von der Open Home Foundation gepflegt; basiert auf ONNX Runtime; läuft auf einem Raspberry Pi ohne GPU.',
          'Kokoro: ein quelloffenes Modell mit 82 Millionen Parametern von hexgrad, eine von StyleTTS2 und ISTFTNet abgeleitete Architektur, unter Apache-2.0 lizenziert.',
          'Qualität: Community-Hörvergleiche beschreiben Kokoro weithin als natürlicher klingend als Piper; Piper wird weithin als schneller und für seine Größe eher roboterhaft beschrieben.',
          'Geschwindigkeit und Ressourcenverbrauch: Piper ist die leichtere, schnellere Option, konzipiert für reine CPU-Echtzeitsynthese auf eingeschränkter Hardware.',
          'Voice-Cloning: Keine der beiden Engines klont eine Stimme aus einem kurzen Referenzclip — beide nutzen feste vortrainierte Stimmensätze.',
          'Lizenz: Piper ist GPL-3.0-or-later (aktuelles Repository); Kokoro ist Apache-2.0 (freizügig, ohne Copyleft). Jede Piper-Stimme hat zudem eine eigene Lizenz, und einige Stimmen schließen die kommerzielle Nutzung aus.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was jede Engine tatsächlich ist', anchor: 'what-each-is' },
      { label: 'Piper vs Kokoro: Im direkten Vergleich', anchor: 'comparison' },
      { label: 'Echte Nutzungsbeispiele', anchor: 'usage-examples' },
      { label: 'Lizenz und Kosten', anchor: 'license-cost' },
      { label: 'Wer welche Engine nutzen sollte', anchor: 'who-should-use' },
      { label: 'Wofür keine der beiden geeignet ist', anchor: 'limitations' },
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
            text: 'Piper ist die schnellere, leichtere lokale Text-zu-Sprache-Engine, die auf einem Raspberry Pi ohne GPU läuft (Lizenz GPL-3.0-or-later), während Kokoro ein quelloffenes Modell mit 82 Millionen Parametern (Apache-2.0) ist, das etwas Geschwindigkeit gegen spürbar natürlicher klingendes Audio eintauscht; keine der beiden klont Stimmen aus einem Sample.',
          },
          {
            type: 'plain-terms',
            text: 'Beide wandeln Text vollständig auf Ihrem eigenen Computer in gesprochenes Audio um, ohne Cloud-API-Aufruf. Piper ist kleiner und schneller, funktioniert daher auf günstiger Hardware wie einem Raspberry Pi, klingt aber etwas roboterhafter. Kokoro ist ein etwas größeres Modell, das spürbar menschlicher klingt, auf Kosten von etwas mehr benötigter Rechenleistung.',
          },
        ],
        items: [
          'Piper: ursprünglich aus dem Rhasspy/Home-Assistant-Ökosystem, heute von der Open Home Foundation gepflegt; basiert auf ONNX Runtime; läuft problemlos auf einem Raspberry Pi ohne GPU.',
          'Kokoro: ein Modell mit 82 Millionen Parametern von hexgrad, von StyleTTS2 und ISTFTNet abgeleitet, unter Apache-2.0 lizenziert; läuft gut auf CPU oder einer bescheidenen GPU.',
          'Keine der beiden Engines führt Zero-Shot-Voice-Cloning durch; beide liefern feste Sätze vortrainierter Stimmen aus.',
          'Piper-Lizenz: GPL-3.0-or-later (aktuelles Repository); das ursprüngliche, archivierte Repository war MIT-lizenziert. Kokoro-Lizenz: Apache-2.0. Jede Piper-Stimme hat zudem eine eigene Lizenz, und einige Stimmen schließen die kommerzielle Nutzung aus.',
          'Piper gewinnt bei reiner Geschwindigkeit und minimalem Ressourcenverbrauch; Kokoro wird in Community-Hörvergleichen weithin als natürlicher klingend beschrieben.',
          'Nutzen Sie Piper für eingebettete/Edge-Geräte und Sprachassistenten; nutzen Sie Kokoro, wenn Audioqualität wichtiger ist als das Zusammenquetschen auf die kleinstmögliche Hardware.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Pflegestand von Kokoro: Der letzte Commit im [Repository hexgrad/kokoro](https://github.com/hexgrad/kokoro) ist vom 6. August 2025, das neueste [PyPI-Paket](https://pypi.org/project/kokoro/) ist 0.9.4 vom 5. April 2025. Seit mehr als 3 Monaten gab es kein Update, der Code wird also möglicherweise nicht mehr gepflegt. Prüfen Sie vor dem Einsatz, ob er sich auf Ihrem System installieren und ausführen lässt. Die neueste Piper-Version 1.9.1 ist vom 11. Dezember 2026.',
          },
          {
            type: 'note',
            text: 'Weder Piper noch Kokoro klont eine Stimme aus einem kurzen Referenzclip. Dafür siehe PromptQuorums [XTTS-v2-Test](/de/power-local-llm/xtts-v2-review) und beachten Sie, dass die Modelllizenz von XTTS v2 nicht-kommerziell ist.',
          },
        ],
      },
      whatEachIs: {
        id: 'what-each-is',
        title: 'Was jede Engine tatsächlich ist',
        content: [
          'Piper und Kokoro lösen dasselbe grundlegende Problem — Text auf lokaler Hardware in gesprochenes Audio umzuwandeln, ohne Ihren Text an eine Cloud-API zu senden —, stammen aber aus unterschiedlichen Traditionen und treffen unterschiedliche Größe-gegen-Qualität-Kompromisse.',
        ],
        items: [
          '**Piper** ist eine neuronale Text-zu-Sprache-Engine, ursprünglich von Michael Hansen innerhalb von [Rhasspy](https://github.com/rhasspy) entwickelt, einem quelloffenen Toolkit für Offline-Sprachassistenten. Es wandelt Text mit [espeak-ng](https://github.com/espeak-ng/espeak-ng) in Phoneme um und synthetisiert daraus eine Wellenform mithilfe eines VITS-artigen Modells, exportiert nach [ONNX Runtime](https://onnxruntime.ai/) für schnelle Inferenz, auch auf reiner CPU-Hardware. Es wurde zur Standard-lokalen-TTS-Engine in der Sprachpipeline von [Home Assistant](https://www.home-assistant.io/) und wird heute von der [Open Home Foundation](https://www.openhomefoundation.org/) unter [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) gepflegt. PromptQuorum behandelt es ausführlich in einem [dedizierten Piper-Test](/de/power-local-llm/piper-tts-review).',
          '**Kokoro** ist ein quelloffenes TTS-Modell mit 82 Millionen Parametern, veröffentlicht auf [Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) vom als hexgrad bekannten Entwickler. Seine Architektur basiert auf [StyleTTS 2](https://github.com/yl4579/StyleTTS2) mit einem ISTFTNet-Vocoder, in einem reinen Decoder-Design ohne Diffusionsschritt — eine kleinere, einfachere Pipeline als bei vielen TTS-Modellen mit höherer Parameterzahl. Laut seiner Hugging-Face-Model-Card wurde es mit einigen hundert Stunden freizügig lizenzierten oder gemeinfreien Audiomaterials trainiert, Version 1.0 wurde am 27. Januar 2025 veröffentlicht.',
          '**Keines der beiden Modelle klont eine Stimme aus einem kurzen Referenzclip.** Piper und Kokoro liefern jeweils einen festen, vortrainierten Satz von Stimmen aus, aus dem Sie wählen — eine grundlegend andere Fähigkeit als ein Voice-Cloning-Modell wie [XTTS v2](/de/power-local-llm/xtts-v2-review), das aus 6 Sekunden Sample-Audio Sprache in einer neuen Stimme synthetisiert, allerdings unter einer nicht-kommerziellen Lizenz.',
          '**Beide erzeugen die Sprache auf Ihrer eigenen Hardware.** Keine der Engines braucht eine Cloud-API, um Text in Audio umzuwandeln. Paket sowie Modell- oder Stimmdateien werden bei der Einrichtung aus dem Internet geladen, und was Ihre Anwendung sonst mit Text tut, ist davon unabhängig.',
        ],
        note: 'Kokoros 54 eingebaute Stimmen umfassen laut seiner Hugging-Face-Model-Card 8 Sprach-/Akzentgruppen, darunter amerikanisches und britisches Englisch, Spanisch, Französisch, Hindi, Italienisch, Japanisch, brasilianisches Portugiesisch und Mandarin-Chinesisch. Pipers Stimmenkatalog ist größer und stärker fragmentiert — Dutzende Sprachen und regionale Varianten, beigetragen von verschiedenen Community-Mitgliedern mit unterschiedlicher Qualität, verteilt über ein gemeinsames [Hugging-Face-Repository](https://huggingface.co/rhasspy/piper-voices/tree/main).',
      },
      comparison: {
        id: 'comparison',
        title: 'Piper vs Kokoro: Im direkten Vergleich',
        content: [
          '**Piper gewinnt bei Geschwindigkeit und minimalem Hardware-Fußabdruck; Kokoro gewinnt bei der wahrgenommenen Audioqualität.** Die folgende Tabelle fasst die echten Trade-offs zusammen — behandeln Sie die Zeile „Sprachqualität" als qualitativen, weit verbreiteten Community-Eindruck und nicht als spezifischen Benchmark-Wert, da PromptQuorum keinen einzigen maßgeblichen direkten numerischen Benchmark-Vergleich zwischen beiden finden konnte.',
        ],
        itemHeadings: true,
        columns: ['Faktor', 'Piper', 'Kokoro'],
        rows: [
          {
            'Faktor': 'Ursprung / Maintainer',
            'Piper': 'Rhasspy-Projekt → Open Home Foundation',
            'Kokoro': 'Unabhängiger Entwickler (hexgrad)',
          },
          {
            'Faktor': 'Parameteranzahl',
            'Piper': 'Keine einzelne Headline-Zahl veröffentlicht (VITS-artig, Modelle pro Stimme)',
            'Kokoro': '82 Millionen Parameter',
          },
          {
            'Faktor': 'Architektur',
            'Piper': 'VITS-artig, ONNX Runtime',
            'Kokoro': 'StyleTTS 2 + ISTFTNet, reiner Decoder',
          },
          {
            'Faktor': 'Lizenz',
            'Piper': 'GPL-3.0-or-later; Stimmenlizenzen variieren',
            'Kokoro': 'Apache-2.0',
          },
          {
            'Faktor': 'Hardwareanforderungen',
            'Piper': 'Nur CPU, Echtzeit auf einem Raspberry Pi',
            'Kokoro': 'CPU oder bescheidene GPU',
          },
          {
            'Faktor': 'Sprachqualität (Community-Berichte)',
            'Piper': 'Schnell, gut für seine Größe, eher roboterhaft',
            'Kokoro': 'Weithin als natürlicher / ausdrucksstärker beschrieben',
          },
          {
            'Faktor': 'Voice-Cloning',
            'Piper': 'Nein — feste vortrainierte Stimmen',
            'Kokoro': 'Nein — feste vortrainierte Stimmen',
          },
          {
            'Faktor': 'Installation',
            'Piper': '`pip install piper-tts`',
            'Kokoro': '`pip install kokoro`',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Echte Nutzungsbeispiele',
        content: [
          'Diese Befehle folgen dem dokumentierten Installations- und API-Muster des jeweiligen Projekts. Prüfen Sie vor dem Einsatz die aktuelle GitHub-/Hugging-Face-Dokumentation jedes Projekts, da sich CLI-Flags und Paketnamen zwischen Releases ändern können.',
        ],
        codeBlock: `# ── Piper: Installation und Sprachausgabe ─────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-lessac-medium
python3 -m piper_tts -m en_US-lessac-medium -f test.wav -- "This is a test."

# Piper-Python-API
import wave
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-lessac-medium.onnx")
with wave.open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Fast, local speech synthesis.", wav_file)

# ── Kokoro: Installation und Sprachausgabe ────────────────────
pip install kokoro soundfile

# Kokoro-Python-API (laut hexgrad/Kokoro-82M auf Hugging Face)
from kokoro import KPipeline
import soundfile as sf

pipeline = KPipeline(lang_code="a")  # "a" = amerikanisches Englisch
generator = pipeline(
    "Kokoro produces noticeably natural-sounding speech from a small model.",
    voice="af_heart",
)
for i, (gs, ps, audio) in enumerate(generator):
    sf.write(f"output_{i}.wav", audio, 24000)`,
        codeLanguage: 'python',
        note: 'Pipers CLI und Python-API sind in den Projektdokumenten docs/CLI.md und docs/API_PYTHON.md auf GitHub dokumentiert. Kokoros Pipeline-API, Stimmennamen und Sprachcodes sind auf seiner [Hugging-Face-Model-Card](https://huggingface.co/hexgrad/Kokoro-82M) dokumentiert — prüfen Sie vor dem Einsatz die aktuelle Version, da sich die API zwischen Kokoro-Releases geändert hat. Seit Piper 1.9.0 heißt das Python-Paket `piper_tts`; `import piper` und `python3 -m piper` funktionieren noch, sind aber veraltet und entfallen in Version 2.0. Kokoro 0.9.4 benötigt Python 3.10 bis 3.12.',
        items: [
          '**Piper startet schneller.** Seine Pro-Stimme-ONNX-Modelle laden schnell, und die Synthese ist auf der CPU nahezu sofort verfügbar — deshalb ist es die verbreitete Wahl für interaktive Sprachassistenten auf eingeschränkter Hardware.',
          '**Kokoros Pipeline gruppiert die Synthese in Chunks** (das `gs`/`ps`/`audio`-Tupel oben) — gut zu wissen, bevor man annimmt, dass ein einzelner Aufruf für langen Text einen durchgehenden Audiopuffer zurückgibt.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'Lizenz und Kosten',
        content: [
          '**Pipers aktiv gepflegtes Repository, [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), ist unter GPL-3.0-or-later lizenziert.** Dies ist eine Änderung gegenüber dem ursprünglichen [rhasspy/piper](https://github.com/rhasspy/piper)-Repository, das MIT-lizenziert war, bevor es am 6. Oktober 2025 archiviert (schreibgeschützt gemacht) wurde und unter dieser MIT-Lizenz weiterhin verfügbar, aber unmaintained bleibt. GPL-3.0 ist eine Copyleft-Lizenz: Sie können Piper kostenlos nutzen, auch kommerziell, um Sprache zu erzeugen, doch wenn Sie eine modifizierte Version von Pipers eigenem Quellcode verbreiten, müssen Sie diese Modifikation unter denselben GPL-3.0-Bedingungen freigeben. Die Nutzung von Piper als unverändertes externes Werkzeug (seine CLI, sein Python-Paket oder ein als separater Prozess aufgerufener Webserver) stellt den Rest Ihrer Anwendung im Allgemeinen nicht unter GPL, doch die genaue Grenze hängt davon ab, wie eng Ihr Code mit Pipers Code verknüpft ist — dies ist keine Rechtsberatung, konsultieren Sie einen Anwalt für Ihre konkrete Bereitstellung.',
          '**Die GPL-3.0 gilt für die Piper-Software, nicht für jede Stimme.** Jede Stimme im [Repository piper-voices](https://huggingface.co/rhasspy/piper-voices/tree/main) hat eine MODEL_CARD, die die Lizenz des Datensatzes nennt. Beispiele: `de_DE-thorsten` nennt CC0 und `fr_FR-siwis` CC BY 4.0, während `en_US-ryan`, `ko_KR-kss` und `ja_JP-hi_fi_captain` CC BY-NC-SA 4.0 (nicht-kommerziell) nennen und `en_GB-alan` angibt, nicht für die kommerzielle Nutzung lizenziert zu sein. Die in den Befehlen oben verwendete Stimme `en_US-lessac` verweist für ihren Datensatz auf eine Forschungslizenz. Die [Projektdokumentation](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md) weist darauf hin, dass manche Stimmen restriktive Lizenzen haben können, und bittet um Prüfung. Dies ist keine Rechtsberatung.',
          '**Kokoro ist unter Apache-2.0 lizenziert**, bestätigt auf seiner [Hugging-Face-Model-Card](https://huggingface.co/hexgrad/Kokoro-82M). Apache-2.0 ist eine freizügige Lizenz ohne Copyleft-Pflichten — Sie können Kokoro nutzen, modifizieren und weiterverbreiten, auch in Closed-Source-Kommerzprodukten, ohne dazu verpflichtet zu sein, Ihren eigenen Quellcode freizugeben, vorbehaltlich der üblichen Attributions- und Patent-Grant-Bedingungen der Lizenz.',
          '**Keine der beiden Engines hat eine kostenpflichtige Stufe, ein Abonnement oder eine Lizenzgebühr.** Die einzigen Kosten sind die Hardware, auf der Sie sie betreiben, und Ihre eigene Entwicklungszeit. Wenn Sie stattdessen eine verwaltete, kostenpflichtige Cloud-TTS-API mit kommerziellem Voice-Cloning möchten, siehe PromptQuorums [Vergleich ElevenLabs vs lokales TTS](/de/power-local-llm/elevenlabs-vs-local-tts-piper-xtts).',
        ],
        faqs: [
          {
            q: 'Ist Kokoro TTS kostenlos für kommerzielle Nutzung?',
            a: 'Ja. Kokoro ist unter Apache-2.0 lizenziert, einer freizügigen Lizenz ohne Copyleft-Pflichten, sodass es in Closed-Source-Kommerzprodukten genutzt werden kann, ohne dass Sie Ihren eigenen Quellcode freigeben müssen, vorbehaltlich der üblichen Attributions- und Patent-Grant-Bedingungen der Lizenz. Dies ist keine Rechtsberatung — lesen Sie die Apache-2.0-Lizenz selbst, bevor Sie eine kommerzielle Bereitstellung vornehmen.',
          },
          {
            q: 'Ist Piper kostenlos für kommerzielle Nutzung?',
            a: 'Die Software darf unter GPL-3.0-or-later kommerziell genutzt werden; die Lizenz stellt vor allem Bedingungen, wenn Sie Piper selbst oder eine veränderte Version weitergeben. Die Stimme ist eine eigene Frage: Einige Stimmen, zum Beispiel `en_US-ryan` oder `ko_KR-kss`, nennen in ihrer MODEL_CARD eine nicht-kommerzielle Lizenz. Lesen Sie die Karte der Stimme, die Sie verwenden möchten. Dies ist keine Rechtsberatung.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Wer welche Engine nutzen sollte',
        content: [
          '**Wählen Sie Piper für eingebettete Geräte, Sprachassistenten und jede Bereitstellung, bei der CPU-Zyklen oder Speicher stark eingeschränkt sind.** Wählen Sie Kokoro, wenn Audioqualität Priorität hat und Sie zumindest ein bescheidenes CPU- oder GPU-Budget dafür haben.',
        ],
        items: [
          '**Wählen Sie Piper, wenn:** Sie auf einem Raspberry Pi oder einem ähnlich eingeschränkten Gerät laufen, die niedrigstmögliche Latenz bis zum ersten Audio benötigen oder sich in die Sprachpipeline von [Home Assistant](https://www.home-assistant.io/) integrieren, wo Piper die Standard-lokale-TTS-Engine ist.',
          '**Wählen Sie Kokoro, wenn:** Sie Hörbücher, Narrationen oder Inhalte produzieren, bei denen Zuhörer roboterhaft klingende Sprache bemerken würden, und Sie über CPU- oder GPU-Spielraum jenseits des absoluten Minimums verfügen.',
          '**Wählen Sie keines von beiden und sehen Sie sich stattdessen XTTS v2 an, wenn:** Sie die Stimme einer bestimmten Person aus einem kurzen Referenzclip klonen müssen — sowohl Piper als auch Kokoro nutzen ausschließlich feste vortrainierte Stimmen, und keine der beiden führt Voice-Cloning durch. Siehe PromptQuorums [XTTS-v2-Test](/de/power-local-llm/xtts-v2-review) (nicht-kommerzielle Lizenz) oder den [Leitfaden zu lokalen TTS-Lizenzen](/de/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) für cloning-fähige Alternativen und deren Lizenzen.',
          '**Wählen Sie keines von beiden und sehen Sie sich stattdessen den ElevenLabs-Vergleich an, wenn:** Sie kommerzielles Voice-Cloning mit klarer kostenpflichtiger Lizenz benötigen und nicht selbst hosten möchten. Siehe PromptQuorums Vergleich [ElevenLabs vs lokales TTS](/de/power-local-llm/elevenlabs-vs-local-tts-piper-xtts).',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Wofür keine der beiden geeignet ist',
        content: [
          'Piper und Kokoro sind beide TTS-Engines mit fester Stimme, ohne Cloning-Funktion. Keine von beiden ist das richtige Werkzeug für die folgenden Situationen:',
        ],
        items: [
          '**Das Klonen der Stimme einer bestimmten Person aus einem Sample-Clip.** Beide Engines liefern ausschließlich vortrainierte Stimmen — es gibt in keiner von beiden einen Mechanismus, um Sprache in einer neuen, zuvor ungehörten Stimme aus einer kurzen Referenzaufnahme zu erzeugen. Siehe stattdessen [XTTS v2](/de/power-local-llm/xtts-v2-review), unter Beachtung der nicht-kommerziellen Lizenz.',
          '**Emotional ausdrucksstarkes, nicht-sprachliches Audio (Lachen, Seufzer, Umgebungsgeräusche).** Beide Engines synthetisieren Sprache, nicht das breitere ausdrucksstarke Audiospektrum, auf das ein Modell wie [Bark](/de/power-local-llm/bark-tts-review) abzielt.',
          '**Zero-Shot-Stilübertragung aus einem Referenzclip.** Piper und Kokoro bieten sie nicht. PromptQuorums [StyleTTS-2-Test](/de/power-local-llm/styletts-2-review) behandelt ein Modell mit zu Kokoro verwandter Architektur, das sie mit seinem LibriTTS-Checkpoint bietet.',
          '**Eine GPL-3.0-Codebasis in einem Closed-Source-Produkt, das Pipers eigenen Quellcode modifiziert.** Wenn Ihr Bereitstellungsplan das Forken oder statische Verlinken von modifiziertem Piper-Quellcode in ein Closed-Source-Binary vorsieht, ist Pipers aktuelle GPL-3.0-or-later-Lizenz eine echte Einschränkung — Kokoros Apache-2.0-Lizenz hat diese Einschränkung nicht.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativen',
        itemHeadings: true,
        columns: ['Werkzeug', 'Am besten für', 'Lizenz'],
        rows: [
          {
            'Werkzeug': '[XTTS v2](/de/power-local-llm/xtts-v2-review)',
            'Am besten für': 'Voice-Cloning aus 6 Sekunden Referenzaudio',
            'Lizenz': 'CPML (nicht-kommerziell)',
          },
          {
            'Werkzeug': '[Coqui-TTS-Toolkit](/de/power-local-llm/coqui-tts-review)',
            'Am besten für': 'Die Software, die XTTS v2 und andere Modelle ausführt',
            'Lizenz': 'MPL-2.0 (nur Toolkit)',
          },
          {
            'Werkzeug': '[Bark](/de/power-local-llm/bark-tts-review)',
            'Am besten für': 'Ausdrucksstarkes, nicht-sprachliches Audio — Lachen, Seufzer, Umgebungsgeräusche',
            'Lizenz': 'MIT',
          },
          {
            'Werkzeug': '[StyleTTS 2](/de/power-local-llm/styletts-2-review)',
            'Am besten für': 'Englische Narration; Zero-Shot-Stilübertragung aus einem Referenzclip',
            'Lizenz': 'MIT',
          },
          {
            'Werkzeug': '[ElevenLabs](https://elevenlabs.io)',
            'Am besten für': 'Verwaltete Cloud-API mit kommerziellem Voice-Cloning',
            'Lizenz': 'Proprietär (kostenpflichtige Cloud-API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist der Hauptunterschied zwischen Piper und Kokoro TTS?',
            a: 'Piper ist eine leichtgewichtige, vollständig lokale neuronale TTS-Engine, optimiert für Geschwindigkeit und minimalen Ressourcenverbrauch — sie läuft in Echtzeit auf reiner CPU-Hardware, einschließlich eines Raspberry Pi. Kokoro ist ein quelloffenes Modell mit 82 Millionen Parametern, das spürbar natürlicher klingendes Audio erzeugt, auf Kosten etwas mehr benötigter Rechenleistung, läuft aber weiterhin auf CPU oder einer bescheidenen GPU.',
          },
          {
            q: 'Was klingt natürlicher, Piper oder Kokoro?',
            a: 'Kokoro wird in Community-Hörvergleichen weithin als natürlicher klingend als Piper beschrieben. PromptQuorum konnte keinen einzigen maßgeblichen, unabhängig verifizierten numerischen Benchmark finden, der beide Engines direkt vergleicht — behandeln Sie dies daher als qualitativen, weit verbreiteten Community-Eindruck und nicht als gemessenen Wert.',
          },
          {
            q: 'Unterstützen Piper oder Kokoro Voice-Cloning?',
            a: 'Nein. Beide Engines liefern einen festen Satz vortrainierter Stimmen aus, aus dem Sie wählen — keine der beiden klont eine neue Stimme aus einem kurzen Referenz-Audiosample. Für Voice-Cloning siehe PromptQuorums XTTS-v2-Test, unter Beachtung der nicht-kommerziellen Lizenz.',
          },
          {
            q: 'Kann ich Kokoro ohne GPU betreiben?',
            a: 'Ja. Kokoro läuft mit 82 Millionen Parametern auf der CPU, wobei eine bescheidene GPU die Synthese beschleunigt. Es benötigt keine GPU-Hardware, wie es bei größeren TTS- oder Voice-Cloning-Modellen oft der Fall ist.',
          },
          {
            q: 'Kann Piper auf einem Raspberry Pi laufen?',
            a: 'Ja — Echtzeit-Synthese nur auf CPU auf einem Raspberry Pi ist eines von Pipers primären Designzielen, und es ist die Standard-lokale-Text-zu-Sprache-Engine in der Sprachpipeline von Home Assistant, die häufig auf Raspberry-Pi-Hardware läuft.',
          },
          {
            q: 'Welche Lizenz nutzt Kokoro?',
            a: 'Kokoro ist unter Apache-2.0 lizenziert, einer freizügigen Lizenz ohne Copyleft-Pflichten, bestätigt auf seiner Hugging-Face-Model-Card. Es kann in Closed-Source-Kommerzprodukten genutzt werden, ohne dass Sie Ihren eigenen Quellcode freigeben müssen, vorbehaltlich der üblichen Attributions- und Patent-Grant-Bedingungen der Lizenz.',
          },
          {
            q: 'Welche Lizenz nutzt Piper?',
            a: 'Pipers aktiv gepflegtes Repository (OHF-Voice/piper1-gpl) ist unter GPL-3.0-or-later lizenziert. Das ursprüngliche, inzwischen archivierte Repository rhasspy/piper war MIT-lizenziert. Die GPL-3.0 stellt Bedingungen, wenn Sie Piper selbst weitergeben, ob verändert oder nicht, etwa die Bereitstellung des Quellcodes; die eigene Nutzung löst sie nicht aus. Wie weit dies Ihre eigene Anwendung erfasst, hängt von der Art der Verknüpfung ab. Holen Sie vor der Auslieferung Rechtsrat ein.',
          },
          {
            q: 'Wer pflegt Piper und Kokoro?',
            a: 'Piper wurde ursprünglich von Michael Hansen innerhalb des Rhasspy-Sprachassistenten-Projekts erstellt; die aktive Entwicklung wird heute von der Open Home Foundation gepflegt, der gemeinnützigen Organisation hinter Home Assistant. Kokoro wurde vom als hexgrad bekannten Entwickler veröffentlicht und wird über Hugging Face verteilt.',
          },
          {
            q: 'Wie viele Sprachen unterstützen Piper und Kokoro?',
            a: 'Kokoros 54 eingebaute Stimmen umfassen laut seiner Hugging-Face-Model-Card 8 Sprach- und Akzentgruppen, darunter amerikanisches und britisches Englisch, Spanisch, Französisch, Hindi, Italienisch, Japanisch, brasilianisches Portugiesisch und Mandarin-Chinesisch. Pipers Stimmenkatalog ist größer und stärker fragmentiert — Dutzende Sprachen und regionale Varianten, beigetragen von verschiedenen Community-Mitgliedern, mit je nach Stimme unterschiedlicher Qualität.',
          },
          { q: "Was ist die neueste Version von Piper?", a: "Die neueste Version auf GitHub ist [Piper 1.9.1](https://github.com/OHF-Voice/piper1-gpl/releases/tag/v1.9.1), veröffentlicht am 11. Dezember 2026. Mit der Reihe 1.9 wurde das Python-Paket in piper_tts umbenannt. PromptQuorum hat diese Version nicht getestet." },
          { q: "Wie nutze ich Kokoro für Text-zu-Sprache in Python?", a: "Installieren Sie es mit pip install kokoro soundfile unter Python 3.10 bis 3.12 und installieren Sie espeak-ng, das Kokoro als Rückfalloption für Englisch und für einige andere Sprachen nutzt. Erstellen Sie eine KPipeline mit einem Sprachcode, übergeben Sie Text und Stimmennamen und speichern Sie jeden zurückgegebenen Abschnitt als 24-kHz-Audio. Die [README von Kokoro](https://github.com/hexgrad/kokoro) zeigt außerdem eine Geschwindigkeitseinstellung, ein Trennmuster für lange Texte, die Zusatzpakete misaki[ja] und misaki[zh] sowie eine Fallback-Variable für GPUs auf Apple Silicon." },
          { q: "Unterstützen Piper und Kokoro Deutsch, Französisch oder Koreanisch?", a: "Kokoros [Stimmenliste](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) umfasst amerikanisches und britisches Englisch, Japanisch, Mandarin, Spanisch, Französisch (eine Stimme), Hindi, Italienisch und brasilianisches Portugiesisch. Eine deutsche oder koreanische Stimme gibt es nicht. Pipers [Stimmenkatalog](https://huggingface.co/rhasspy/piper-voices/tree/main) enthält Deutsch, Französisch und Koreanisch; für deutsche Sprachausgabe ist von beiden also Piper die Wahl, zum Beispiel mit den Thorsten-Stimmen." },
          { q: "Welche Alternativen zu Piper und Kokoro gibt es?", a: "Für Voice-Cloning aus einem kurzen Sample XTTS v2 (nicht-kommerzielle Modelllizenz). Für Lachen und andere nicht-sprachliche Laute Bark. Für die Stilübertragung aus einem Referenzclip auf Englisch StyleTTS 2. Für eine kostenpflichtige Cloud-API statt lokaler KI ElevenLabs. Die Alternativentabelle oben verlinkt alle." },
          { q: "Ist Kokoro ein LLM?", a: "Nein. Kokoro ist ein Text-zu-Sprache-Modell: Es wandelt Text in Audio um und erzeugt keine Antworten. Für einen Sprachassistenten kombinieren Sie es mit einem lokalen LLM, das die Antwort schreibt, und einem Spracherkennungsmodell für das Mikrofon." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Piper und Kokoro konkurrieren nicht um genau dieselbe Aufgabe. Piper ist die richtige Wahl, wenn die Einschränkung die Hardware ist — ein Raspberry Pi, ein eingebettetes Gerät, ein Sprachassistent, der auf reiner CPU sofort reagieren muss —, und seine GPL-3.0-or-later-Lizenz erlaubt die kommerzielle Nutzung, mit Auflagen, wenn Sie Piper selbst weitergeben. Kokoro ist die richtige Wahl, wenn die Einschränkung die Audioqualität ist: Mit 82 Millionen Parametern ist es weiterhin klein und CPU-freundlich, doch Community-Hörvergleiche beschreiben es durchgängig als natürlicher klingend als Piper, und seine Apache-2.0-Lizenz hat überhaupt keine Copyleft-Einschränkungen. Keines der beiden Werkzeuge klont eine Stimme aus einem Sample-Clip — wenn das die tatsächliche Anforderung ist, ist dieser Vergleich nicht die Antwort; siehe stattdessen PromptQuorums [XTTS-v2-Test](/de/power-local-llm/xtts-v2-review) oder den [ElevenLabs-Vergleich](/de/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) für eine verwaltete kommerzielle Option. Im Zweifel beginnen Sie mit Piper für die reibungsloseste Installation und die schnellsten Ergebnisse und wechseln Sie zu Kokoro, wenn die Ausgabequalität Ihren Ansprüchen nicht genügt. Jede Piper-Stimme hat zudem eine eigene Lizenz, und einige Stimmen schließen die kommerzielle Nutzung aus.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Kokoro-82M auf Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) — die Model-Card: Parameter, Architektur, Lizenz, Stimmen und Veröffentlichungsdatum.',
          '[hexgrad/kokoro auf GitHub](https://github.com/hexgrad/kokoro) — der Quellcode der Kokoro-Pipeline und die API-Dokumentation.',
          '[OHF-Voice/piper1-gpl auf GitHub](https://github.com/OHF-Voice/piper1-gpl) — das aktiv gepflegte Piper-Repository, seine Lizenz und Dokumentation.',
          '[rhasspy/piper auf GitHub](https://github.com/rhasspy/piper) — das ursprüngliche, inzwischen archivierte MIT-lizenzierte Repository.',
          '[Piper-TTS-Test](/de/power-local-llm/piper-tts-review) — PromptQuorums dedizierter Test von Piper, einschließlich seiner Relizenzierungsgeschichte 2025.',
          '[piper-voices auf Hugging Face](https://huggingface.co/rhasspy/piper-voices/tree/main): die Stimmdateien und die Lizenz jeder Stimme in der MODEL_CARD.',
          '[Kokoro VOICES.md](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md): Stimmen je Sprache.',
          '[kokoro auf PyPI](https://pypi.org/project/kokoro/): Paketversion und unterstützte Python-Versionen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Piper-TTS-Test](/de/power-local-llm/piper-tts-review) — der vollständige Piper-Test, einschließlich seiner Geschichte und Relizenzierung.',
          '[XTTS-v2-Test](/de/power-local-llm/xtts-v2-review) — für Leser, die tatsächlich Voice-Cloning benötigen, das weder Piper noch Kokoro bieten.',
          '[Lokale TTS- & Voice-Cloning-Lizenzen: Piper, XTTS v2, F5-TTS und Coqui](/de/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — der Lizenz-Deep-Dive über alle wichtigen lokalen TTS-Engines.',
          '[ElevenLabs vs Piper vs XTTS v2](/de/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — der Cloud-vs-lokal-Vergleich für Leser, die entscheiden, ob sie selbst hosten sollen.',
          '[StyleTTS-2-Test](/de/power-local-llm/styletts-2-review) — ein verwandtes, hochwertiges, TTS-Modell mit einer zu Kokoro vergleichbaren zugrunde liegenden Architektur.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper vs Kokoro TTS (2026): Welche lokale Sprach-Engine sollten Sie nutzen?',
      description:
        'Piper vs Kokoro TTS im Vergleich: Piper ist schneller und leichter (läuft auf einem Raspberry Pi, ohne GPU); Kokoro (82M Parameter) klingt natürlicher. Lizenz, Installationsbefehle und welche Sie wählen sollten.',
      url: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts',
      inLanguage: 'de',
      datePublished: '2026-09-11',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Entwickler, die lokale, selbst gehostete Text-zu-Sprache-Engines evaluieren' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Kokoro' },
        { '@type': 'Thing', name: 'Text-zu-Sprache' },
        { '@type': 'Thing', name: 'Lokales TTS' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper vs Kokoro TTS (2026)', item: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
      ],
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-kokoro-tts-hero-fr.webp',
    title: 'Piper vs Kokoro TTS (2026) : quel moteur vocal local choisir ?',
    seoTitle: 'Piper vs Kokoro TTS (2026) : lequel choisir ?',
    intro:
      'Piper et Kokoro sont deux moteurs de synthèse vocale (TTS) à poids ouverts, entièrement locaux, qui résolvent des problèmes différents : Piper, développé à l\'origine au sein du projet d\'assistant vocal [Rhasspy](https://github.com/rhasspy) et désormais maintenu par l\'[Open Home Foundation](https://www.openhomefoundation.org/) sous [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), est l\'option la plus rapide et la plus légère en ressources des deux, fonctionnant confortablement sur un Raspberry Pi sans GPU. [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), un modèle de 82 millions de paramètres publié par le développeur pseudonyme hexgrad, sacrifie une partie de cette efficacité brute pour un rendu audio nettement plus naturel, tout en restant assez petit pour tourner sur CPU. Aucun des deux moteurs ne clone de voix à partir d\'un court échantillon audio — tous deux proposent un ensemble fixe de voix préentraînées. Ce comparatif couvre les commandes d\'installation réelles, les licences actuelles, les besoins matériels, et lequel choisir selon l\'usage.',
    metaDescription:
      'Piper vs Kokoro TTS comparés : Piper est plus rapide et plus léger (tourne sur Raspberry Pi, sans GPU) ; Kokoro (82M paramètres) sonne plus naturel. Licence, commandes d\'installation, et lequel choisir.',
    twitterDescription:
      'Piper vs Kokoro TTS 2026 : Piper l\'emporte en vitesse et en légèreté, tournant sur Raspberry Pi sans GPU. Kokoro, un modèle de 82M paramètres, sonne nettement plus naturel. Commandes réelles, licences actuelles et un choix honnête pour chaque cas d\'usage.',
    audience:
      'Développeurs qui créent des assistants vocaux hors ligne, des outils d\'accessibilité ou des pipelines de narration/livre audio, et qui doivent choisir un moteur TTS local et auto-hébergé en comprenant le véritable compromis entre vitesse et qualité vocale.',
    readTime: '11 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Kokoro TTS',
    targetKeywords: [
      'piper vs kokoro tts',
      'piper tts vs kokoro',
      'kokoro tts',
      'piper tts',
      'meilleur moteur tts local',
      'kokoro 82m',
      'comparatif synthèse vocale locale',
      'tts hors ligne raspberry pi',
    ],
    current_models_mentioned: ['Piper', 'Kokoro-82M'],
    current_hardware_mentioned: ['Raspberry Pi', 'CPU', 'NVIDIA GPU'],
    leadAnswerBlock:
      '**Utilisez Piper si vous avez besoin, des deux, du moteur de synthèse vocale local le plus rapide et le plus léger — il tourne en temps réel sur un Raspberry Pi sans GPU. Utilisez Kokoro si la qualité vocale compte plus que la vitesse brute — son modèle de 82 millions de paramètres produit un audio nettement plus naturel tout en tournant encore sur CPU.** Piper est sous licence GPL-3.0-or-later (son dépôt d\'origine, archivé, était sous licence MIT) ; Kokoro est sous licence Apache-2.0. Aucun des deux ne clone de voix à partir d\'un échantillon — tous deux proposent un ensemble fixe de voix préentraînées. Pour le clonage vocal, consultez plutôt le [test XTTS v2](/fr/power-local-llm/xtts-v2-review) de PromptQuorum. Chaque voix Piper a aussi sa propre licence, et certaines excluent l\'usage commercial.',
    quickAnswerTop: {
      fr: {
        question: 'Piper vs Kokoro TTS : quel moteur vocal local utiliser ?',
        answer:
          'Choisissez Piper si votre priorité est la vitesse et une consommation de ressources minimale : c\'est un moteur TTS neuronal léger et entièrement local, développé à l\'origine au sein du projet d\'assistant vocal Rhasspy et désormais maintenu par l\'Open Home Foundation, qui tourne en temps réel sur du matériel CPU uniquement, y compris un Raspberry Pi. Choisissez Kokoro si votre priorité est la qualité vocale : c\'est un modèle à poids ouverts de 82 millions de paramètres du développeur hexgrad, largement décrit comme sonnant plus naturel que Piper dans les comparatifs d\'écoute communautaires, tout en restant assez petit pour tourner sur un CPU ou un GPU modeste. Les deux proposent un ensemble fixe de voix préentraînées — aucun des deux n\'effectue de clonage vocal zero-shot en temps réel à partir d\'un court échantillon audio. Piper est sous licence GPL-3.0-or-later (le dépôt d\'origine rhasspy/piper, aujourd\'hui archivé, était sous licence MIT) ; Kokoro est sous licence Apache-2.0, une licence permissive sans obligation de copyleft. Si vous avez besoin de clonage vocal plutôt que d\'une voix préentraînée, aucun de ces outils ne le fait — voir XTTS v2. Chaque voix Piper a aussi sa propre licence, et certaines excluent l\'usage commercial.',
        bullets: [
          'Piper : issu à l\'origine de l\'écosystème d\'assistant vocal Rhasspy/Home Assistant, désormais maintenu par l\'Open Home Foundation ; basé sur ONNX Runtime ; tourne sur un Raspberry Pi sans GPU.',
          'Kokoro : un modèle à poids ouverts de 82 millions de paramètres par hexgrad, architecture dérivée de StyleTTS2 et ISTFTNet, sous licence Apache-2.0.',
          'Qualité : les comparatifs d\'écoute communautaires décrivent largement Kokoro comme sonnant plus naturel que Piper ; Piper est largement décrit comme plus rapide et un peu plus robotique pour sa taille.',
          'Vitesse et ressources : Piper est l\'option la plus légère et la plus rapide, conçue pour la synthèse en temps réel sur CPU seul, sur du matériel contraint.',
          'Clonage vocal : aucun des deux moteurs ne clone une voix à partir d\'un court extrait de référence — tous deux utilisent des ensembles de voix préentraînées fixes.',
          'Licence : Piper est GPL-3.0-or-later (dépôt actuel) ; Kokoro est Apache-2.0 (permissive, sans copyleft). Chaque voix Piper a aussi sa propre licence, et certaines excluent l\'usage commercial.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Ce qu\'est vraiment chaque moteur', anchor: 'what-each-is' },
      { label: 'Piper vs Kokoro : comparatif côte à côte', anchor: 'comparison' },
      { label: 'Exemples d\'utilisation réels', anchor: 'usage-examples' },
      { label: 'Licence et coût', anchor: 'license-cost' },
      { label: 'Qui devrait utiliser lequel', anchor: 'who-should-use' },
      { label: 'Ce pour quoi aucun des deux n\'est adapté', anchor: 'limitations' },
      { label: 'Alternatives', anchor: 'alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper est le moteur de synthèse vocale local le plus rapide et le plus léger, tournant sur un Raspberry Pi sans GPU (licence GPL-3.0-or-later), tandis que Kokoro est un modèle à poids ouverts de 82 millions de paramètres (Apache-2.0) qui sacrifie un peu de vitesse pour un audio nettement plus naturel ; aucun des deux ne clone de voix à partir d\'un échantillon.',
          },
          {
            type: 'plain-terms',
            text: 'Les deux transforment du texte en audio parlé entièrement sur votre propre ordinateur, sans appel à une API cloud. Piper est plus petit et plus rapide, il fonctionne donc sur du matériel bon marché comme un Raspberry Pi, mais sonne un peu plus robotique. Kokoro est un modèle légèrement plus grand qui sonne nettement plus humain, au prix d\'un peu plus de puissance de calcul nécessaire.',
          },
        ],
        items: [
          'Piper : issu à l\'origine de l\'écosystème Rhasspy/Home Assistant, désormais maintenu par l\'Open Home Foundation ; basé sur ONNX Runtime ; tourne confortablement sur un Raspberry Pi sans GPU.',
          'Kokoro : un modèle de 82 millions de paramètres par hexgrad, dérivé de StyleTTS2 et ISTFTNet, sous licence Apache-2.0 ; tourne bien sur CPU ou un GPU modeste.',
          'Aucun des deux moteurs n\'effectue de clonage vocal zero-shot ; tous deux proposent des ensembles fixes de voix préentraînées.',
          'Licence Piper : GPL-3.0-or-later (dépôt actuel) ; le dépôt d\'origine, archivé, était sous licence MIT. Licence Kokoro : Apache-2.0. Chaque voix Piper a aussi sa propre licence, et certaines excluent l\'usage commercial.',
          'Piper l\'emporte en vitesse brute et en légèreté ; Kokoro est largement décrit comme sonnant plus naturel dans les comparatifs d\'écoute communautaires.',
          'Utilisez Piper pour les appareils embarqués/edge et les assistants vocaux ; utilisez Kokoro quand la qualité audio compte plus que le fait de tenir sur le matériel le plus petit possible.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Maintenance de Kokoro : le dernier commit du [dépôt hexgrad/kokoro](https://github.com/hexgrad/kokoro) date du 6 août 2025 et le dernier [paquet PyPI](https://pypi.org/project/kokoro/) est la version 0.9.4 du 5 avril 2025. Sans mise à jour depuis plus de 3 mois, le code n\'est peut-être plus maintenu : vérifiez qu\'il s\'installe et fonctionne sur votre système avant de vous y fier. La dernière version de Piper, la 1.9.1, date du 11 décembre 2026.',
          },
          {
            type: 'note',
            text: 'Ni Piper ni Kokoro ne clone une voix à partir d\'un court extrait. Pour cela, consultez le [test XTTS v2](/fr/power-local-llm/xtts-v2-review) de PromptQuorum et notez que la licence du modèle XTTS v2 est non commerciale.',
          },
        ],
      },
      whatEachIs: {
        id: 'what-each-is',
        title: 'Ce qu\'est vraiment chaque moteur',
        content: [
          'Piper et Kokoro résolvent le même problème de base — transformer du texte en audio parlé sur du matériel local, sans envoyer votre texte à une API cloud — mais ils viennent de lignées différentes et font des compromis taille/qualité différents.',
        ],
        items: [
          '**Piper** est un moteur de synthèse vocale neuronale, créé à l\'origine par Michael Hansen au sein de [Rhasspy](https://github.com/rhasspy), une boîte à outils open source pour assistants vocaux hors ligne. Il convertit le texte en phonèmes avec [espeak-ng](https://github.com/espeak-ng/espeak-ng), puis synthétise une forme d\'onde à partir de ces phonèmes à l\'aide d\'un modèle de type VITS exporté vers [ONNX Runtime](https://onnxruntime.ai/) pour une inférence rapide, y compris sur du matériel CPU uniquement. Il est devenu le moteur TTS local par défaut du pipeline vocal de [Home Assistant](https://www.home-assistant.io/) et est aujourd\'hui maintenu par l\'[Open Home Foundation](https://www.openhomefoundation.org/) sous [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl). PromptQuorum le couvre en détail dans un [test dédié à Piper](/fr/power-local-llm/piper-tts-review).',
          '**Kokoro** est un modèle TTS à poids ouverts de 82 millions de paramètres, publié sur [Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) par le développeur connu sous le nom de hexgrad. Son architecture repose sur [StyleTTS 2](https://github.com/yl4579/StyleTTS2) avec un vocodeur ISTFTNet, dans une conception decoder-only sans étape de diffusion — un pipeline plus petit et plus simple que de nombreux modèles TTS avec un plus grand nombre de paramètres. Selon sa fiche modèle Hugging Face, il a été entraîné sur quelques centaines d\'heures d\'audio sous licence permissive ou du domaine public, et la version 1.0 a été publiée le 27 janvier 2025.',
          '**Aucun des deux modèles ne clone de voix à partir d\'un court extrait de référence.** Piper et Kokoro proposent chacun un ensemble fixe de voix préentraînées parmi lesquelles choisir — une capacité fondamentalement différente d\'un modèle de clonage vocal comme [XTTS v2](/fr/power-local-llm/xtts-v2-review), qui synthétise la parole dans une nouvelle voix à partir de 6 secondes d\'audio d\'échantillon, mais sous licence non commerciale.',
          '**Les deux synthétisent la voix sur votre propre matériel.** Aucun moteur n\'a besoin d\'une API cloud pour transformer le texte en audio. Le paquet et les fichiers de modèle ou de voix sont téléchargés depuis Internet à l\'installation, et ce que votre application fait d\'autre avec le texte est une question distincte.',
        ],
        note: 'Les 54 voix intégrées de Kokoro, selon sa fiche modèle Hugging Face, couvrent 8 groupes de langues/accents, dont l\'anglais américain et britannique, l\'espagnol, le français, l\'hindi, l\'italien, le japonais, le portugais brésilien et le chinois mandarin. Le catalogue de voix de Piper est plus vaste et plus fragmenté — des dizaines de langues et de variantes régionales, contribuées par différents membres de la communauté avec une qualité variable, distribuées via un [dépôt Hugging Face](https://huggingface.co/rhasspy/piper-voices/tree/main) partagé.',
      },
      comparison: {
        id: 'comparison',
        title: 'Piper vs Kokoro : comparatif côte à côte',
        content: [
          '**Piper l\'emporte en vitesse et en légèreté matérielle ; Kokoro l\'emporte sur la qualité audio perçue.** Le tableau ci-dessous résume les vrais compromis — considérez la ligne « Qualité vocale » comme une impression communautaire qualitative et largement partagée plutôt qu\'un score de benchmark précis, car PromptQuorum n\'a pas pu localiser un seul benchmark chiffré, faisant autorité, comparant directement les deux.',
        ],
        itemHeadings: true,
        columns: ['Facteur', 'Piper', 'Kokoro'],
        rows: [
          {
            'Facteur': 'Origine / mainteneur',
            'Piper': 'Projet Rhasspy → Open Home Foundation',
            'Kokoro': 'Développeur indépendant (hexgrad)',
          },
          {
            'Facteur': 'Nombre de paramètres',
            'Piper': 'Aucun chiffre unique publié (type VITS, modèles par voix)',
            'Kokoro': '82 millions de paramètres',
          },
          {
            'Facteur': 'Architecture',
            'Piper': 'Type VITS, ONNX Runtime',
            'Kokoro': 'StyleTTS 2 + ISTFTNet, decoder-only',
          },
          {
            'Facteur': 'Licence',
            'Piper': 'GPL-3.0-or-later; licences des voix variables',
            'Kokoro': 'Apache-2.0',
          },
          {
            'Facteur': 'Besoins matériels',
            'Piper': 'CPU uniquement, temps réel sur un Raspberry Pi',
            'Kokoro': 'CPU ou GPU modeste',
          },
          {
            'Facteur': 'Qualité vocale (retours communautaires)',
            'Piper': 'Rapide, correct pour sa taille, plutôt robotique',
            'Kokoro': 'Largement décrit comme plus naturel / expressif',
          },
          {
            'Facteur': 'Clonage vocal',
            'Piper': 'Non — voix préentraînées fixes',
            'Kokoro': 'Non — voix préentraînées fixes',
          },
          {
            'Facteur': 'Installation',
            'Piper': '`pip install piper-tts`',
            'Kokoro': '`pip install kokoro`',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Exemples d\'utilisation réels',
        content: [
          'Ces commandes suivent le modèle d\'installation et d\'API documenté par chaque projet. Vérifiez la documentation GitHub/Hugging Face actuelle de chaque projet avant tout déploiement, car les options CLI et les noms de paquets peuvent changer d\'une version à l\'autre.',
        ],
        codeBlock: `# ── Piper : installation et synthèse ───────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-lessac-medium
python3 -m piper_tts -m en_US-lessac-medium -f test.wav -- "This is a test."

# API Python de Piper
import wave
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-lessac-medium.onnx")
with wave.open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Fast, local speech synthesis.", wav_file)

# ── Kokoro : installation et synthèse ──────────────────────────
pip install kokoro soundfile

# API Python de Kokoro (selon hexgrad/Kokoro-82M sur Hugging Face)
from kokoro import KPipeline
import soundfile as sf

pipeline = KPipeline(lang_code="a")  # "a" = anglais américain
generator = pipeline(
    "Kokoro produces noticeably natural-sounding speech from a small model.",
    voice="af_heart",
)
for i, (gs, ps, audio) in enumerate(generator):
    sf.write(f"output_{i}.wav", audio, 24000)`,
        codeLanguage: 'python',
        note: 'La CLI et l\'API Python de Piper sont documentées dans docs/CLI.md et docs/API_PYTHON.md du dépôt GitHub du projet. L\'API pipeline de Kokoro, les noms de voix et les codes de langue sont documentés sur sa [fiche modèle Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) — vérifiez la version actuelle avant tout déploiement, car l\'API a changé entre les versions de Kokoro. Depuis Piper 1.9.0, le paquet Python s\'appelle `piper_tts` ; `import piper` et `python3 -m piper` fonctionnent encore mais sont dépréciés et seront supprimés en 2.0. Kokoro 0.9.4 exige Python 3.10 à 3.12.',
        items: [
          '**Piper démarre plus vite.** Ses modèles ONNX par voix se chargent rapidement et la synthèse est quasi instantanée sur CPU, ce qui en fait le choix courant pour les assistants vocaux interactifs sur du matériel contraint.',
          '**Le pipeline de Kokoro regroupe la synthèse en segments** (le tuple `gs`/`ps`/`audio` ci-dessus) — bon à savoir avant de supposer qu\'un seul appel renvoie un tampon audio continu pour un texte long.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'Licence et coût',
        content: [
          '**Le dépôt activement maintenu de Piper, [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), est sous licence GPL-3.0-or-later.** C\'est un changement par rapport au dépôt d\'origine [rhasspy/piper](https://github.com/rhasspy/piper), qui était sous licence MIT avant d\'être archivé (rendu en lecture seule) le 6 octobre 2025, et reste disponible sous cette licence MIT, mais non maintenu. La GPL-3.0 est une licence copyleft : vous pouvez utiliser Piper gratuitement, y compris commercialement, pour générer de la parole, mais si vous distribuez une version modifiée du code source propre de Piper, vous devez publier cette modification sous les mêmes termes GPL-3.0. Utiliser Piper comme outil externe non modifié (sa CLI, son paquet Python, ou un serveur web appelé comme processus séparé) ne place généralement pas le reste de votre application sous GPL, mais la limite exacte dépend de l\'étroitesse du lien entre votre code et celui de Piper — ceci n\'est pas un conseil juridique, consultez un avocat pour votre déploiement spécifique.',
          '**La licence GPL-3.0 couvre le logiciel Piper, pas toutes les voix.** Chaque voix du [dépôt piper-voices](https://huggingface.co/rhasspy/piper-voices/tree/main) a une MODEL_CARD qui indique la licence de son jeu de données. Exemples : `de_DE-thorsten` indique CC0 et `fr_FR-siwis` CC BY 4.0, tandis que `en_US-ryan`, `ko_KR-kss` et `ja_JP-hi_fi_captain` indiquent CC BY-NC-SA 4.0 (non commerciale), et `en_GB-alan` précise ne pas être autorisée pour un usage commercial. La voix `en_US-lessac` utilisée dans les commandes ci-dessus renvoie à une licence de recherche pour son jeu de données. La [documentation du projet](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md) signale que certaines voix peuvent avoir des licences restrictives et demande de les vérifier. Ceci n\'est pas un conseil juridique.',
          '**Kokoro est sous licence Apache-2.0**, confirmée sur sa [fiche modèle Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M). Apache-2.0 est une licence permissive sans obligation de copyleft — vous pouvez utiliser, modifier et redistribuer Kokoro, y compris dans des produits commerciaux à code source fermé, sans être tenu de publier votre propre code source, sous réserve des conditions standard d\'attribution et de concession de brevet de la licence.',
          '**Aucun des deux moteurs n\'a de palier payant, d\'abonnement ou de frais de licence.** Les seuls coûts sont le matériel sur lequel vous les exécutez et votre propre temps de développement. Si vous voulez plutôt une API TTS cloud gérée et payante avec clonage vocal commercial, voir le [comparatif ElevenLabs vs TTS local](/fr/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) de PromptQuorum.',
        ],
        faqs: [
          {
            q: 'Kokoro TTS est-il gratuit pour un usage commercial ?',
            a: 'Oui. Kokoro est sous licence Apache-2.0, une licence permissive sans obligation de copyleft, il peut donc être utilisé dans des produits commerciaux à code source fermé sans obligation de publier votre propre code source, sous réserve des conditions standard d\'attribution et de concession de brevet de la licence. Ceci n\'est pas un conseil juridique — lisez vous-même la licence Apache-2.0 avant tout déploiement commercial.',
          },
          {
            q: 'Piper est-il gratuit pour un usage commercial ?',
            a: 'Le logiciel peut être utilisé commercialement sous GPL-3.0-or-later, qui pose surtout des conditions quand vous distribuez Piper lui-même ou une version modifiée. La voix est une question distincte : certaines, par exemple `en_US-ryan` ou `ko_KR-kss`, indiquent une licence non commerciale dans leur MODEL_CARD. Lisez la fiche de la voix que vous comptez utiliser. Ceci n\'est pas un conseil juridique.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Qui devrait utiliser lequel',
        content: [
          '**Choisissez Piper pour les appareils embarqués, les assistants vocaux et tout déploiement où les cycles CPU ou la mémoire sont fortement contraints.** Choisissez Kokoro quand la qualité audio est la priorité et que vous disposez d\'au moins un budget CPU ou GPU modeste à y consacrer.',
        ],
        items: [
          '**Choisissez Piper si :** vous tournez sur un Raspberry Pi ou un appareil similairement contraint, avez besoin de la latence la plus faible possible jusqu\'au premier audio, ou vous intégrez au pipeline vocal de [Home Assistant](https://www.home-assistant.io/), où Piper est le moteur TTS local par défaut.',
          '**Choisissez Kokoro si :** vous produisez des livres audio, des narrations, ou tout contenu où les auditeurs remarqueraient une parole robotique, et que vous disposez d\'une marge CPU ou GPU au-delà du strict minimum.',
          '**Ne choisissez ni l\'un ni l\'autre, et voyez plutôt XTTS v2, si :** vous devez cloner la voix d\'une personne précise à partir d\'un court extrait de référence — Piper comme Kokoro n\'utilisent que des voix préentraînées fixes, et aucun des deux n\'effectue de clonage vocal. Voir le [test XTTS v2](/fr/power-local-llm/xtts-v2-review) de PromptQuorum (licence non commerciale) ou le [guide des licences TTS locales](/fr/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) pour des alternatives capables de clonage et leurs licences.',
          '**Ne choisissez ni l\'un ni l\'autre, et voyez plutôt le comparatif ElevenLabs, si :** vous avez besoin d\'un clonage vocal de qualité commerciale avec une licence payante claire et ne voulez pas auto-héberger. Voir le comparatif [ElevenLabs vs TTS local](/fr/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) de PromptQuorum.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Ce pour quoi aucun des deux n\'est adapté',
        content: [
          'Piper et Kokoro sont tous deux des moteurs TTS à voix fixe, sans clonage. Aucun des deux n\'est le bon outil pour les situations suivantes :',
        ],
        items: [
          '**Cloner la voix d\'une personne précise à partir d\'un extrait échantillon.** Les deux moteurs ne proposent que des voix préentraînées — aucun mécanisme dans l\'un ou l\'autre ne permet de générer de la parole dans une nouvelle voix, jamais entendue auparavant, à partir d\'un court enregistrement de référence. Voir plutôt [XTTS v2](/fr/power-local-llm/xtts-v2-review), en notant sa licence non commerciale.',
          '**Audio expressif, non vocal (rires, soupirs, sons ambiants).** Les deux moteurs synthétisent de la parole, pas l\'éventail audio expressif plus large que cible un modèle comme [Bark](/fr/power-local-llm/bark-tts-review).',
          '**Le transfert de style zero-shot à partir d\'un extrait de référence.** Piper et Kokoro ne le proposent pas. Le [test StyleTTS 2](/fr/power-local-llm/styletts-2-review) de PromptQuorum présente un modèle d\'architecture proche de Kokoro qui le permet avec son checkpoint LibriTTS.',
          '**Une base de code GPL-3.0 au sein d\'un produit à code source fermé qui modifie le code source propre de Piper.** Si votre plan de déploiement implique de forker ou de lier statiquement du code source Piper modifié dans un binaire à code source fermé, la licence GPL-3.0-or-later actuelle de Piper est une contrainte réelle — la licence Apache-2.0 de Kokoro n\'a pas cette restriction.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternatives',
        itemHeadings: true,
        columns: ['Outil', 'Idéal pour', 'Licence'],
        rows: [
          {
            'Outil': '[XTTS v2](/fr/power-local-llm/xtts-v2-review)',
            'Idéal pour': 'Clonage vocal à partir de 6 secondes d\'audio de référence',
            'Licence': 'CPML (non commerciale)',
          },
          {
            'Outil': '[Boîte à outils Coqui TTS](/fr/power-local-llm/coqui-tts-review)',
            'Idéal pour': 'Le logiciel qui exécute XTTS v2 et d\'autres modèles',
            'Licence': 'MPL-2.0 (boîte à outils uniquement)',
          },
          {
            'Outil': '[Bark](/fr/power-local-llm/bark-tts-review)',
            'Idéal pour': 'Audio expressif, non vocal — rires, soupirs, sons ambiants',
            'Licence': 'MIT',
          },
          {
            'Outil': '[StyleTTS 2](/fr/power-local-llm/styletts-2-review)',
            'Idéal pour': 'Narration en anglais ; transfert de style zero-shot depuis un extrait',
            'Licence': 'MIT',
          },
          {
            'Outil': '[ElevenLabs](https://elevenlabs.io)',
            'Idéal pour': 'API cloud gérée avec clonage vocal commercial',
            'Licence': 'Propriétaire (API cloud payante)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quelle est la principale différence entre Piper et Kokoro TTS ?',
            a: 'Piper est un moteur TTS neuronal léger et entièrement local, optimisé pour la vitesse et une consommation de ressources minimale — il tourne en temps réel sur du matériel CPU uniquement, y compris un Raspberry Pi. Kokoro est un modèle à poids ouverts de 82 millions de paramètres qui produit un audio nettement plus naturel, au prix d\'un peu plus de puissance de calcul nécessaire, tout en tournant encore sur CPU ou un GPU modeste.',
          },
          {
            q: 'Lequel sonne le plus naturel, Piper ou Kokoro ?',
            a: 'Kokoro est largement décrit comme sonnant plus naturel que Piper dans les comparatifs d\'écoute communautaires. PromptQuorum n\'a pas pu localiser un seul benchmark chiffré, faisant autorité et vérifié indépendamment, comparant directement les deux moteurs — traitez donc cela comme une impression communautaire qualitative et largement partagée, plutôt qu\'un score mesuré.',
          },
          {
            q: 'Piper ou Kokoro prennent-ils en charge le clonage vocal ?',
            a: 'Non. Les deux moteurs proposent un ensemble fixe de voix préentraînées parmi lesquelles choisir — aucun des deux ne clone une nouvelle voix à partir d\'un court échantillon audio de référence. Pour le clonage vocal, voir le test XTTS v2 de PromptQuorum, en notant sa licence non commerciale.',
          },
          {
            q: 'Puis-je faire tourner Kokoro sans GPU ?',
            a: 'Oui. Avec ses 82 millions de paramètres, Kokoro tourne sur CPU, bien qu\'un GPU modeste accélère la synthèse. Il ne nécessite pas de matériel GPU, contrairement à ce qu\'exigent souvent les modèles TTS ou de clonage vocal plus volumineux.',
          },
          {
            q: 'Piper peut-il tourner sur un Raspberry Pi ?',
            a: 'Oui — la synthèse en temps réel, uniquement sur CPU, sur un Raspberry Pi est l\'un des principaux objectifs de conception de Piper, et c\'est le moteur de synthèse vocale local par défaut du pipeline vocal de Home Assistant, qui tourne fréquemment sur du matériel Raspberry Pi.',
          },
          {
            q: 'Quelle licence utilise Kokoro ?',
            a: 'Kokoro est sous licence Apache-2.0, une licence permissive sans obligation de copyleft, confirmée sur sa fiche modèle Hugging Face. Il peut être utilisé dans des produits commerciaux à code source fermé sans obligation de publier votre propre code source, sous réserve des conditions standard d\'attribution et de concession de brevet de la licence.',
          },
          {
            q: 'Quelle licence utilise Piper ?',
            a: 'Le dépôt activement maintenu de Piper (OHF-Voice/piper1-gpl) est sous licence GPL-3.0-or-later. Le dépôt d\'origine, rhasspy/piper, aujourd\'hui archivé, était sous licence MIT. La GPL-3.0 pose des conditions quand vous distribuez Piper lui-même, modifié ou non, par exemple mettre le code source à disposition ; l\'usage personnel ne les déclenche pas. La portée sur votre propre application dépend de la façon dont elle est liée à Piper : demandez un avis juridique avant de la distribuer.',
          },
          {
            q: 'Qui maintient Piper et Kokoro ?',
            a: 'Piper a été créé à l\'origine par Michael Hansen au sein du projet d\'assistant vocal Rhasspy ; le développement actif est aujourd\'hui maintenu par l\'Open Home Foundation, l\'organisation à but non lucratif derrière Home Assistant. Kokoro a été publié par le développeur connu sous le nom de hexgrad et est distribué via Hugging Face.',
          },
          {
            q: 'Combien de langues Piper et Kokoro prennent-ils en charge ?',
            a: 'Les 54 voix intégrées de Kokoro, selon sa fiche modèle Hugging Face, couvrent 8 groupes de langues et d\'accents, dont l\'anglais américain et britannique, l\'espagnol, le français, l\'hindi, l\'italien, le japonais, le portugais brésilien et le chinois mandarin. Le catalogue de voix de Piper est plus vaste et plus fragmenté — des dizaines de langues et de variantes régionales, contribuées par différents membres de la communauté, avec une qualité variable selon la voix.',
          },
          { q: "Quelle est la dernière version de Piper ?", a: "La dernière version sur GitHub est [Piper 1.9.1](https://github.com/OHF-Voice/piper1-gpl/releases/tag/v1.9.1), publiée le 11 décembre 2026. La série 1.9 a renommé le paquet Python en piper_tts. PromptQuorum n'a pas testé cette version." },
          { q: "Comment utiliser Kokoro pour la synthèse vocale en Python ?", a: "Installez-le avec pip install kokoro soundfile sous Python 3.10 à 3.12, ainsi qu'espeak-ng, que Kokoro utilise en solution de repli pour l'anglais et pour d'autres langues. Créez un KPipeline avec un code de langue, donnez-lui votre texte et un nom de voix, puis enregistrez chaque segment renvoyé en audio 24 kHz. Le [README de Kokoro](https://github.com/hexgrad/kokoro) montre aussi un réglage de vitesse, un motif de découpage pour les textes longs, les paquets misaki[ja] et misaki[zh] et une variable de repli pour les GPU Apple Silicon." },
          { q: "Piper et Kokoro prennent-ils en charge le français, l'allemand ou le coréen ?", a: "La [liste des voix de Kokoro](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) couvre l'anglais américain et britannique, le japonais, le mandarin, l'espagnol, le français (une seule voix), l'hindi, l'italien et le portugais du Brésil. Elle ne contient ni allemand ni coréen. Le [catalogue de Piper](https://huggingface.co/rhasspy/piper-voices/tree/main) propose le français, l'allemand et le coréen, avec plusieurs voix françaises." },
          { q: "Quelles sont les alternatives à Piper et Kokoro ?", a: "Pour cloner une voix à partir d'un court extrait, XTTS v2 (licence de modèle non commerciale). Pour les rires et autres sons non verbaux, Bark. Pour le transfert de style depuis un extrait en anglais, StyleTTS 2. Pour une API cloud payante au lieu de l'IA locale, ElevenLabs. Le tableau des alternatives ci-dessus renvoie à chacun." },
          { q: "Kokoro est-il un LLM ?", a: "Non. Kokoro est un modèle de synthèse vocale : il transforme un texte en audio et ne rédige pas de réponses. Pour un assistant vocal, associez-le à un LLM local qui écrit la réponse et à un modèle de reconnaissance vocale pour le micro." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Piper et Kokoro ne se disputent pas exactement la même tâche. Piper est le bon choix quand la contrainte est matérielle — un Raspberry Pi, un appareil embarqué, un assistant vocal qui doit répondre instantanément sur CPU seul — et sa licence GPL-3.0-or-later autorise l\'usage commercial, avec des conditions si vous distribuez Piper lui-même. Kokoro est le bon choix quand la contrainte est la qualité audio : avec 82 millions de paramètres, il reste petit et adapté au CPU, mais les comparatifs d\'écoute communautaires le décrivent systématiquement comme sonnant plus naturel que Piper, et sa licence Apache-2.0 n\'a aucune restriction de copyleft. Aucun des deux outils ne clone de voix à partir d\'un extrait échantillon — si c\'est le véritable besoin, ce comparatif n\'est pas la réponse ; voir plutôt le [test XTTS v2](/fr/power-local-llm/xtts-v2-review) de PromptQuorum, ou le [comparatif ElevenLabs](/fr/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) pour une option commerciale gérée. En cas de doute, commencez par Piper pour l\'installation la plus simple et les résultats les plus rapides, et passez à Kokoro si la qualité de sortie ne répond pas à vos attentes. Chaque voix Piper a aussi sa propre licence, et certaines excluent l\'usage commercial.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Kokoro-82M sur Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) — la fiche modèle : paramètres, architecture, licence, voix et date de publication.',
          '[hexgrad/kokoro sur GitHub](https://github.com/hexgrad/kokoro) — le code source du pipeline Kokoro et la documentation de l\'API.',
          '[OHF-Voice/piper1-gpl sur GitHub](https://github.com/OHF-Voice/piper1-gpl) — le dépôt Piper activement maintenu, sa licence et sa documentation.',
          '[rhasspy/piper sur GitHub](https://github.com/rhasspy/piper) — le dépôt d\'origine, aujourd\'hui archivé, sous licence MIT.',
          '[Test Piper TTS](/fr/power-local-llm/piper-tts-review) — le test dédié de PromptQuorum consacré à Piper, y compris son historique de relicenciement en 2025.',
          '[piper-voices sur Hugging Face](https://huggingface.co/rhasspy/piper-voices/tree/main) : les fichiers de voix et la licence MODEL_CARD de chacune.',
          '[Kokoro VOICES.md](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) : les voix par langue.',
          '[kokoro sur PyPI](https://pypi.org/project/kokoro/) : version du paquet et versions de Python prises en charge.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Test Piper TTS](/fr/power-local-llm/piper-tts-review) — le test complet de Piper, y compris son histoire et son relicenciement.',
          '[Test XTTS v2](/fr/power-local-llm/xtts-v2-review) — pour les lecteurs qui ont réellement besoin de clonage vocal, que ni Piper ni Kokoro ne proposent.',
          '[Licences TTS locales et clonage vocal : Piper, XTTS v2, F5-TTS et Coqui](/fr/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — l\'analyse approfondie des licences pour tous les principaux moteurs TTS locaux.',
          '[ElevenLabs vs Piper vs XTTS v2](/fr/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — le comparatif cloud vs local pour les lecteurs qui hésitent à s\'auto-héberger.',
          '[Test StyleTTS 2](/fr/power-local-llm/styletts-2-review) — un modèle TTS haute qualité, à l\'architecture sous-jacente comparable à Kokoro.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper vs Kokoro TTS (2026) : quel moteur vocal local choisir ?',
      description:
        'Piper vs Kokoro TTS comparés : Piper est plus rapide et plus léger (tourne sur Raspberry Pi, sans GPU) ; Kokoro (82M paramètres) sonne plus naturel. Licence, commandes d\'installation, et lequel choisir.',
      url: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts',
      inLanguage: 'fr',
      datePublished: '2026-09-11',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Développeurs qui évaluent des moteurs de synthèse vocale locaux et auto-hébergés' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Kokoro' },
        { '@type': 'Thing', name: 'Synthèse vocale' },
        { '@type': 'Thing', name: 'TTS local' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper vs Kokoro TTS (2026)', item: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
      ],
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-kokoro-tts-hero-es.webp',
    title: 'Piper vs Kokoro TTS (2026): ¿Qué motor de voz local deberías usar?',
    seoTitle: 'Piper vs Kokoro TTS (2026): ¿cuál usar?',
    intro:
      'Piper y Kokoro son dos motores de texto a voz de peso abierto, totalmente locales, que resuelven problemas distintos: Piper, creado originalmente dentro del proyecto de asistente de voz [Rhasspy](https://github.com/rhasspy) y mantenido hoy por la [Open Home Foundation](https://www.openhomefoundation.org/) en [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), es la opción más rápida y con menor uso de recursos de las dos, y funciona sin problemas en una Raspberry Pi sin GPU. [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), un modelo de 82 millones de parámetros publicado por el desarrollador pseudónimo hexgrad, sacrifica parte de esa eficiencia bruta a cambio de un audio notablemente más natural, en un modelo que sigue siendo lo bastante pequeño para funcionar en CPU. Ninguno de los dos clona voces a partir de una muestra de audio corta — ambos ofrecen un conjunto fijo de voces preentrenadas. Esta comparativa cubre comandos de instalación reales, licencias actuales, requisitos de hardware y cuál elegir según el caso de uso.',
    metaDescription:
      'Piper vs Kokoro TTS comparados: Piper es más rápido y ligero (funciona en Raspberry Pi, sin GPU); Kokoro (82M parámetros) suena más natural. Licencia, comandos de instalación y cuál elegir.',
    twitterDescription:
      'Piper vs Kokoro TTS 2026: Piper gana en velocidad y uso de recursos, funcionando en una Raspberry Pi sin GPU. Kokoro, un modelo de 82M parámetros, suena notablemente más natural. Comandos reales, licencias actuales y una elección honesta para cada caso de uso.',
    audience:
      'Desarrolladores que crean asistentes de voz sin conexión, herramientas de accesibilidad o flujos de narración/audiolibros, y que necesitan elegir un motor TTS local y autoalojado entendiendo el verdadero equilibrio entre velocidad y calidad de voz.',
    readTime: '11 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Kokoro TTS',
    targetKeywords: [
      'piper vs kokoro tts',
      'piper tts vs kokoro',
      'kokoro tts',
      'piper tts',
      'mejor motor tts local',
      'kokoro 82m',
      'comparativa texto a voz local',
      'tts sin conexión raspberry pi',
    ],
    current_models_mentioned: ['Piper', 'Kokoro-82M'],
    current_hardware_mentioned: ['Raspberry Pi', 'CPU', 'NVIDIA GPU'],
    leadAnswerBlock:
      '**Usa Piper si necesitas, de los dos, el motor de texto a voz local más rápido y con menor uso de recursos — funciona en tiempo real en una Raspberry Pi sin GPU. Usa Kokoro si la calidad de voz importa más que la velocidad pura — su modelo de 82 millones de parámetros produce audio notablemente más natural mientras sigue funcionando en CPU.** Piper está bajo licencia GPL-3.0-or-later (su repositorio original archivado era MIT); Kokoro está bajo licencia Apache-2.0. Ninguno de los dos clona voces a partir de un clip de muestra — ambos ofrecen un conjunto fijo de voces preentrenadas. Para clonación de voz, consulta la [reseña de XTTS v2](/es/power-local-llm/xtts-v2-review) de PromptQuorum. Cada voz de Piper tiene además su propia licencia, y algunas excluyen el uso comercial.',
    quickAnswerTop: {
      es: {
        question: 'Piper vs Kokoro TTS: ¿qué motor de voz local debería usar?',
        answer:
          'Elige Piper si tu prioridad es la velocidad y un uso mínimo de recursos: es un motor TTS neuronal ligero y totalmente local, creado originalmente dentro del proyecto de asistente de voz Rhasspy y mantenido hoy por la Open Home Foundation, que funciona en tiempo real en hardware de solo CPU, incluida una Raspberry Pi. Elige Kokoro si tu prioridad es la calidad de voz: es un modelo de peso abierto de 82 millones de parámetros del desarrollador hexgrad, ampliamente descrito como más natural que Piper en comparativas de escucha de la comunidad, mientras sigue siendo lo bastante pequeño para funcionar en una CPU o GPU modesta. Ambos ofrecen un conjunto fijo de voces preentrenadas — ninguno realiza clonación de voz zero-shot en tiempo real a partir de una muestra de audio corta. Piper está bajo licencia GPL-3.0-or-later (el repositorio original rhasspy/piper, hoy archivado, era MIT); Kokoro está bajo licencia Apache-2.0, una licencia permisiva sin obligaciones de copyleft. Si necesitas clonación de voz en lugar de una voz preentrenada, ninguna de las dos herramientas lo hace — consulta XTTS v2. Cada voz de Piper tiene además su propia licencia, y algunas excluyen el uso comercial.',
        bullets: [
          'Piper: originado en el ecosistema de asistentes de voz Rhasspy/Home Assistant, hoy mantenido por la Open Home Foundation; basado en ONNX Runtime; funciona en una Raspberry Pi sin GPU.',
          'Kokoro: un modelo de peso abierto de 82 millones de parámetros de hexgrad, arquitectura derivada de StyleTTS2 e ISTFTNet, bajo licencia Apache-2.0.',
          'Calidad: las comparativas de escucha de la comunidad describen ampliamente a Kokoro como más natural que Piper; Piper se describe ampliamente como más rápido y algo más robótico para su tamaño.',
          'Velocidad y uso de recursos: Piper es la opción más ligera y rápida, diseñada para síntesis en tiempo real solo en CPU en hardware limitado.',
          'Clonación de voz: ninguno de los dos motores clona una voz a partir de un clip de referencia corto — ambos usan conjuntos fijos de voces preentrenadas.',
          'Licencia: Piper es GPL-3.0-or-later (repositorio actual); Kokoro es Apache-2.0 (permisiva, sin copyleft). Cada voz de Piper tiene además su propia licencia, y algunas excluyen el uso comercial.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Qué es realmente cada motor', anchor: 'what-each-is' },
      { label: 'Piper vs Kokoro: comparación directa', anchor: 'comparison' },
      { label: 'Ejemplos de uso reales', anchor: 'usage-examples' },
      { label: 'Licencia y coste', anchor: 'license-cost' },
      { label: 'Quién debería usar cuál', anchor: 'who-should-use' },
      { label: 'Para qué no sirve ninguno de los dos', anchor: 'limitations' },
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
            text: 'Piper es el motor de texto a voz local más rápido y ligero, que funciona en una Raspberry Pi sin GPU (licencia GPL-3.0-or-later), mientras que Kokoro es un modelo de peso abierto de 82 millones de parámetros (Apache-2.0) que sacrifica algo de velocidad por audio notablemente más natural; ninguno clona voces a partir de una muestra.',
          },
          {
            type: 'plain-terms',
            text: 'Ambos convierten texto en audio hablado por completo en tu propio equipo, sin llamadas a una API en la nube. Piper es más pequeño y rápido, así que funciona en hardware barato como una Raspberry Pi, pero suena algo más robótico. Kokoro es un modelo ligeramente más grande que suena notablemente más humano, a costa de necesitar algo más de potencia de cómputo.',
          },
        ],
        items: [
          'Piper: originado en el ecosistema Rhasspy/Home Assistant, hoy mantenido por la Open Home Foundation; basado en ONNX Runtime; funciona sin problemas en una Raspberry Pi sin GPU.',
          'Kokoro: un modelo de 82 millones de parámetros de hexgrad, derivado de StyleTTS2 e ISTFTNet, bajo licencia Apache-2.0; funciona bien en CPU o una GPU modesta.',
          'Ninguno de los dos motores realiza clonación de voz zero-shot; ambos ofrecen conjuntos fijos de voces preentrenadas.',
          'Licencia de Piper: GPL-3.0-or-later (repositorio actual); el repositorio original archivado era MIT. Licencia de Kokoro: Apache-2.0. Cada voz de Piper tiene además su propia licencia, y algunas excluyen el uso comercial.',
          'Piper gana en velocidad pura y uso mínimo de recursos; Kokoro se describe ampliamente como más natural en comparativas de escucha de la comunidad.',
          'Usa Piper para dispositivos embebidos/edge y asistentes de voz; usa Kokoro cuando la calidad de audio importa más que reducirse al hardware más pequeño posible.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Mantenimiento de Kokoro: el último commit del [repositorio hexgrad/kokoro](https://github.com/hexgrad/kokoro) es del 6 de agosto de 2025 y el último [paquete en PyPI](https://pypi.org/project/kokoro/) es la versión 0.9.4, del 5 de abril de 2025. Sin actualizaciones desde hace más de 3 meses, puede que el código ya no se mantenga: comprueba que se instale y funcione en tu sistema antes de depender de él. La última versión de Piper, la 1.9.1, es del 11 de diciembre de 2026.',
          },
          {
            type: 'note',
            text: 'Ni Piper ni Kokoro clonan una voz a partir de un fragmento corto. Para eso, consulta la [reseña de XTTS v2](/es/power-local-llm/xtts-v2-review) de PromptQuorum y ten en cuenta que la licencia del modelo XTTS v2 es no comercial.',
          },
        ],
      },
      whatEachIs: {
        id: 'what-each-is',
        title: 'Qué es realmente cada motor',
        content: [
          'Piper y Kokoro resuelven el mismo problema básico — convertir texto en audio hablado en hardware local, sin enviar tu texto a una API en la nube — pero provienen de linajes distintos y hacen compromisos diferentes entre tamaño y calidad.',
        ],
        items: [
          '**Piper** es un motor de texto a voz neuronal, creado originalmente por Michael Hansen dentro de [Rhasspy](https://github.com/rhasspy), un kit de herramientas de código abierto para asistentes de voz sin conexión. Convierte texto en fonemas con [espeak-ng](https://github.com/espeak-ng/espeak-ng) y luego sintetiza una forma de onda a partir de esos fonemas usando un modelo de tipo VITS exportado a [ONNX Runtime](https://onnxruntime.ai/) para inferencia rápida, incluso en hardware de solo CPU. Se convirtió en el motor TTS local predeterminado en el pipeline de voz de [Home Assistant](https://www.home-assistant.io/) y hoy lo mantiene la [Open Home Foundation](https://www.openhomefoundation.org/) en [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl). PromptQuorum lo cubre en detalle en una [reseña dedicada a Piper](/es/power-local-llm/piper-tts-review).',
          '**Kokoro** es un modelo TTS de peso abierto de 82 millones de parámetros publicado en [Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) por el desarrollador conocido como hexgrad. Su arquitectura se basa en [StyleTTS 2](https://github.com/yl4579/StyleTTS2) con un vocoder ISTFTNet, en un diseño solo-decodificador sin paso de difusión — un pipeline más pequeño y simple que muchos modelos TTS con mayor cantidad de parámetros. Según su ficha de modelo en Hugging Face, se entrenó con unos cientos de horas de audio con licencia permisiva o de dominio público, y la versión 1.0 se publicó el 27 de enero de 2025.',
          '**Ninguno de los dos modelos clona una voz a partir de un clip de referencia corto.** Piper y Kokoro ofrecen cada uno un conjunto fijo de voces preentrenadas entre las que elegir — una capacidad fundamentalmente distinta de un modelo de clonación de voz como [XTTS v2](/es/power-local-llm/xtts-v2-review), que sintetiza habla en una voz nueva a partir de 6 segundos de audio de muestra, aunque bajo licencia no comercial.',
          '**Ambos sintetizan la voz en tu propio hardware.** Ninguno necesita una API en la nube para convertir texto en audio. El paquete y los archivos de modelo o de voz se descargan de internet durante la instalación, y lo que tu aplicación haga además con el texto es una cuestión aparte.',
        ],
        note: 'Las 54 voces integradas de Kokoro, según su ficha de modelo en Hugging Face, abarcan 8 grupos de idiomas/acentos, incluidos inglés americano y británico, español, francés, hindi, italiano, japonés, portugués brasileño y chino mandarín. El catálogo de voces de Piper es más grande y más fragmentado — decenas de idiomas y variantes regionales, aportados por distintos miembros de la comunidad con calidad variable, distribuidos a través de un [repositorio compartido en Hugging Face](https://huggingface.co/rhasspy/piper-voices/tree/main).',
      },
      comparison: {
        id: 'comparison',
        title: 'Piper vs Kokoro: comparación directa',
        content: [
          '**Piper gana en velocidad y huella mínima de hardware; Kokoro gana en calidad de audio percibida.** La tabla siguiente resume los compromisos reales — trata la fila "Calidad de voz" como una impresión cualitativa y ampliamente compartida por la comunidad, no como una puntuación de benchmark específica, ya que PromptQuorum no pudo localizar un único benchmark numérico autorizado que compare directamente ambos motores.',
        ],
        itemHeadings: true,
        columns: ['Factor', 'Piper', 'Kokoro'],
        rows: [
          { 'Factor': 'Origen / mantenedor', 'Piper': 'Proyecto Rhasspy → Open Home Foundation', 'Kokoro': 'Desarrollador independiente (hexgrad)' },
          { 'Factor': 'Cantidad de parámetros', 'Piper': 'Sin una cifra única publicada (tipo VITS, modelos por voz)', 'Kokoro': '82 millones de parámetros' },
          { 'Factor': 'Arquitectura', 'Piper': 'Tipo VITS, ONNX Runtime', 'Kokoro': 'StyleTTS 2 + ISTFTNet, solo decodificador' },
          { 'Factor': 'Licencia', 'Piper': 'GPL-3.0-or-later; licencias de voz variables', 'Kokoro': 'Apache-2.0' },
          { 'Factor': 'Requisitos de hardware', 'Piper': 'Solo CPU, tiempo real en una Raspberry Pi', 'Kokoro': 'CPU o GPU modesta' },
          { 'Factor': 'Calidad de voz (reportes de la comunidad)', 'Piper': 'Rápido, decente para su tamaño, algo más robótico', 'Kokoro': 'Ampliamente descrito como más natural / expresivo' },
          { 'Factor': 'Clonación de voz', 'Piper': 'No — voces preentrenadas fijas', 'Kokoro': 'No — voces preentrenadas fijas' },
          { 'Factor': 'Instalación', 'Piper': '`pip install piper-tts`', 'Kokoro': '`pip install kokoro`' },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Ejemplos de uso reales',
        content: [
          'Estos comandos usan el patrón de instalación y API documentado por cada proyecto. Revisa la documentación actual en GitHub/Hugging Face de cada proyecto antes de desplegar, ya que las opciones de CLI y los nombres de paquetes pueden cambiar entre versiones.',
        ],
        codeBlock: `# ── Piper: instalación y síntesis ─────────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-lessac-medium
python3 -m piper_tts -m en_US-lessac-medium -f test.wav -- "This is a test."

# API de Python de Piper
import wave
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-lessac-medium.onnx")
with wave.open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Fast, local speech synthesis.", wav_file)

# ── Kokoro: instalación y síntesis ────────────────────────────
pip install kokoro soundfile

# API de Python de Kokoro (según hexgrad/Kokoro-82M en Hugging Face)
from kokoro import KPipeline
import soundfile as sf

pipeline = KPipeline(lang_code="a")  # "a" = inglés americano
generator = pipeline(
    "Kokoro produces noticeably natural-sounding speech from a small model.",
    voice="af_heart",
)
for i, (gs, ps, audio) in enumerate(generator):
    sf.write(f"output_{i}.wav", audio, 24000)`,
        codeLanguage: 'python',
        note: 'La CLI y la API de Python de Piper están documentadas en docs/CLI.md y docs/API_PYTHON.md del proyecto en GitHub. La API del pipeline de Kokoro, los nombres de voces y los códigos de idioma están documentados en su [ficha de modelo en Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) — comprueba la versión actual antes de desplegar, ya que la API ha cambiado entre versiones de Kokoro. Desde Piper 1.9.0 el paquete de Python se llama `piper_tts`; `import piper` y `python3 -m piper` siguen funcionando, pero están obsoletos y se eliminarán en la 2.0. Kokoro 0.9.4 requiere Python 3.10 a 3.12.',
        items: [
          '**Piper arranca más rápido.** Sus modelos ONNX por voz cargan rápido y la síntesis es casi instantánea en CPU, por lo que es la opción habitual para asistentes de voz interactivos en hardware limitado.',
          '**El pipeline de Kokoro agrupa la síntesis en fragmentos** (la tupla `gs`/`ps`/`audio` de arriba), algo que conviene saber antes de asumir que una sola llamada devuelve un búfer de audio continuo para texto largo.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'Licencia y coste',
        content: [
          '**El repositorio activamente mantenido de Piper, [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), está bajo licencia GPL-3.0-or-later.** Esto supone un cambio respecto al repositorio original [rhasspy/piper](https://github.com/rhasspy/piper), que era MIT antes de ser archivado (marcado como solo lectura) el 6 de octubre de 2025, y sigue disponible bajo esa licencia MIT, sin mantenimiento. GPL-3.0 es una licencia copyleft: puedes usar Piper gratis, incluso comercialmente, para generar voz, pero si distribuyes una versión modificada del propio código fuente de Piper, debes publicar esa modificación bajo los mismos términos GPL-3.0. Usar Piper como herramienta externa sin modificar (su CLI, su paquete de Python o un servidor web invocado como proceso separado) generalmente no pone el resto de tu aplicación bajo GPL, pero el límite exacto depende de cuán estrechamente esté vinculado tu código con el de Piper — esto no es asesoría legal, consulta a un abogado para tu implementación específica.',
          '**La licencia GPL-3.0 cubre el software Piper, no todas las voces.** Cada voz del [repositorio piper-voices](https://huggingface.co/rhasspy/piper-voices/tree/main) tiene una MODEL_CARD que indica la licencia de sus datos. Ejemplos: `de_DE-thorsten` indica CC0 y `fr_FR-siwis` CC BY 4.0, mientras que `en_US-ryan`, `ko_KR-kss` y `ja_JP-hi_fi_captain` indican CC BY-NC-SA 4.0 (no comercial), y `en_GB-alan` señala que no está licenciada para uso comercial. La voz `en_US-lessac` usada en los comandos anteriores remite a una licencia de investigación para sus datos. La [documentación del proyecto](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md) advierte de que algunas voces pueden tener licencias restrictivas y pide revisarlas. Esto no es asesoramiento legal.',
          '**Kokoro está bajo licencia Apache-2.0**, confirmada en su [ficha de modelo en Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M). Apache-2.0 es una licencia permisiva sin obligaciones de copyleft — puedes usar, modificar y redistribuir Kokoro, incluso en productos comerciales de código cerrado, sin estar obligado a publicar tu propio código fuente, sujeto a los términos estándar de atribución y concesión de patente de la licencia.',
          '**Ninguno de los dos motores tiene un nivel de pago, suscripción o cuota de licencia.** Los únicos costes son el hardware en el que los ejecutas y tu propio tiempo de desarrollo. Si en cambio buscas una API TTS en la nube gestionada y de pago con clonación de voz comercial, consulta la [comparativa ElevenLabs vs TTS local](/es/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) de PromptQuorum.',
        ],
        faqs: [
          { q: '¿Kokoro TTS es gratuito para uso comercial?', a: 'Sí. Kokoro está bajo licencia Apache-2.0, una licencia permisiva sin obligaciones de copyleft, por lo que puede usarse en productos comerciales de código cerrado sin necesidad de publicar tu propio código fuente, sujeto a los términos estándar de atribución y concesión de patente de la licencia. Esto no es asesoría legal — lee tú mismo la licencia Apache-2.0 antes de un despliegue comercial.' },
          { q: '¿Piper es gratuito para uso comercial?', a: 'El software puede usarse comercialmente bajo GPL-3.0-or-later, que impone condiciones sobre todo cuando distribuyes el propio Piper o una versión modificada. La voz es otra cuestión: algunas, por ejemplo `en_US-ryan` o `ko_KR-kss`, indican una licencia no comercial en su MODEL_CARD. Lee la ficha de la voz que vayas a usar. Esto no es asesoramiento legal.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quién debería usar cuál',
        content: [
          '**Elige Piper para dispositivos embebidos, asistentes de voz y cualquier despliegue donde los ciclos de CPU o la memoria estén muy limitados.** Elige Kokoro cuando la calidad de audio sea la prioridad y dispongas al menos de un presupuesto modesto de CPU o GPU para invertir en ella.',
        ],
        items: [
          '**Elige Piper si:** funcionas en una Raspberry Pi o un dispositivo similarmente limitado, necesitas la menor latencia posible hasta el primer audio, o te integras con el pipeline de voz de [Home Assistant](https://www.home-assistant.io/), donde Piper es el motor TTS local predeterminado.',
          '**Elige Kokoro si:** produces audiolibros, narraciones, o cualquier contenido donde los oyentes notarían un habla robótica, y dispones de margen de CPU o GPU más allá del mínimo absoluto.',
          '**No elijas ninguno de los dos, y consulta XTTS v2 en su lugar, si:** necesitas clonar la voz de una persona específica a partir de un clip de referencia corto — tanto Piper como Kokoro usan solo voces preentrenadas fijas, y ninguno realiza clonación de voz. Consulta la [reseña de XTTS v2](/es/power-local-llm/xtts-v2-review) de PromptQuorum (licencia no comercial) o la [guía de licencias TTS locales](/es/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) para alternativas capaces de clonar y sus licencias.',
          '**No elijas ninguno de los dos, y consulta la comparativa de ElevenLabs en su lugar, si:** necesitas clonación de voz de nivel comercial con una licencia de pago clara y no quieres autoalojarla. Consulta la comparativa [ElevenLabs vs TTS local](/es/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) de PromptQuorum.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Para qué no sirve ninguno de los dos',
        content: [
          'Piper y Kokoro son ambos motores TTS de voz fija, sin clonación. Ninguno es la herramienta adecuada para las siguientes situaciones:',
        ],
        items: [
          '**Clonar la voz de una persona específica a partir de un clip de muestra.** Ambos motores ofrecen solo voces preentrenadas — no hay ningún mecanismo en ninguno de los dos para generar habla en una voz nueva, nunca antes escuchada, a partir de una grabación de referencia corta. Consulta en su lugar [XTTS v2](/es/power-local-llm/xtts-v2-review), teniendo en cuenta su licencia no comercial.',
          '**Audio expresivo no vocal (risas, suspiros, sonido ambiental).** Ambos motores sintetizan habla, no el rango de audio expresivo más amplio al que apunta un modelo como [Bark](/es/power-local-llm/bark-tts-review).',
          '**Transferencia de estilo zero-shot desde un fragmento de referencia.** Piper y Kokoro no la ofrecen. La [reseña de StyleTTS 2](/es/power-local-llm/styletts-2-review) de PromptQuorum trata un modelo de arquitectura afín a Kokoro que sí la ofrece con su checkpoint LibriTTS.',
          '**Una base de código GPL-3.0 dentro de un producto de código cerrado que modifica el propio código fuente de Piper.** Si tu plan de despliegue implica bifurcar o enlazar estáticamente código fuente de Piper modificado en un binario de código cerrado, la licencia GPL-3.0-or-later actual de Piper es una restricción real — la licencia Apache-2.0 de Kokoro no tiene esta restricción.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativas',
        itemHeadings: true,
        columns: ['Herramienta', 'Mejor para', 'Licencia'],
        rows: [
          { 'Herramienta': '[XTTS v2](/es/power-local-llm/xtts-v2-review)', 'Mejor para': 'Clonación de voz a partir de 6 segundos de audio de referencia', 'Licencia': 'CPML (no comercial)' },
          { 'Herramienta': '[Kit de herramientas Coqui TTS](/es/power-local-llm/coqui-tts-review)', 'Mejor para': 'El software que ejecuta XTTS v2 y otros modelos', 'Licencia': 'MPL-2.0 (solo el kit)' },
          { 'Herramienta': '[Bark](/es/power-local-llm/bark-tts-review)', 'Mejor para': 'Audio expresivo no vocal — risas, suspiros, sonido ambiental', 'Licencia': 'MIT' },
          { 'Herramienta': '[StyleTTS 2](/es/power-local-llm/styletts-2-review)', 'Mejor para': 'Narración en inglés; transferencia de estilo zero-shot desde un fragmento', 'Licencia': 'MIT' },
          { 'Herramienta': '[ElevenLabs](https://elevenlabs.io)', 'Mejor para': 'API en la nube gestionada con clonación de voz comercial', 'Licencia': 'Propietaria (API en la nube de pago)' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Cuál es la principal diferencia entre Piper y Kokoro TTS?', a: 'Piper es un motor TTS neuronal ligero y totalmente local, optimizado para velocidad y uso mínimo de recursos — funciona en tiempo real en hardware de solo CPU, incluida una Raspberry Pi. Kokoro es un modelo de peso abierto de 82 millones de parámetros que produce audio notablemente más natural, a costa de necesitar algo más de potencia de cómputo, aunque sigue funcionando en CPU o una GPU modesta.' },
          { q: '¿Qué suena más natural, Piper o Kokoro?', a: 'Kokoro se describe ampliamente como más natural que Piper en comparativas de escucha de la comunidad. PromptQuorum no pudo localizar un único benchmark numérico autorizado y verificado independientemente que compare ambos motores directamente — trata esto, por tanto, como una impresión cualitativa y ampliamente compartida por la comunidad, no como una puntuación medida.' },
          { q: '¿Piper o Kokoro admiten clonación de voz?', a: 'No. Ambos motores ofrecen un conjunto fijo de voces preentrenadas entre las que elegir — ninguno clona una voz nueva a partir de una muestra de audio de referencia corta. Para clonación de voz, consulta la reseña de XTTS v2 de PromptQuorum, teniendo en cuenta su licencia no comercial.' },
          { q: '¿Puedo ejecutar Kokoro sin GPU?', a: 'Sí. Con 82 millones de parámetros, Kokoro funciona en CPU, aunque una GPU modesta acelera la síntesis. No requiere hardware GPU como suelen exigir modelos TTS o de clonación de voz más grandes.' },
          { q: '¿Puede Piper funcionar en una Raspberry Pi?', a: 'Sí — la síntesis en tiempo real, solo en CPU, en una Raspberry Pi es uno de los principales objetivos de diseño de Piper, y es el motor de texto a voz local predeterminado en el pipeline de voz de Home Assistant, que a menudo funciona en hardware Raspberry Pi.' },
          { q: '¿Qué licencia usa Kokoro?', a: 'Kokoro está bajo licencia Apache-2.0, una licencia permisiva sin obligaciones de copyleft, confirmada en su ficha de modelo en Hugging Face. Puede usarse en productos comerciales de código cerrado sin necesidad de publicar tu propio código fuente, sujeto a los términos estándar de atribución y concesión de patente de la licencia.' },
          { q: '¿Qué licencia usa Piper?', a: 'El repositorio activamente mantenido de Piper (OHF-Voice/piper1-gpl) está bajo licencia GPL-3.0-or-later. El repositorio original rhasspy/piper, hoy archivado, era MIT. La GPL-3.0 impone condiciones cuando distribuyes el propio Piper, modificado o no, por ejemplo ofrecer el código fuente; el uso propio no las activa. Hasta dónde alcanza a tu aplicación depende de cómo esté enlazada con Piper, así que consulta a un abogado antes de distribuirla.' },
          { q: '¿Quién mantiene Piper y Kokoro?', a: 'Piper fue creado originalmente por Michael Hansen dentro del proyecto de asistente de voz Rhasspy; el desarrollo activo lo mantiene hoy la Open Home Foundation, la organización sin ánimo de lucro detrás de Home Assistant. Kokoro fue publicado por el desarrollador conocido como hexgrad y se distribuye a través de Hugging Face.' },
          { q: '¿Cuántos idiomas admiten Piper y Kokoro?', a: 'Las 54 voces integradas de Kokoro, según su ficha de modelo en Hugging Face, abarcan 8 grupos de idiomas y acentos, incluidos inglés americano y británico, español, francés, hindi, italiano, japonés, portugués brasileño y chino mandarín. El catálogo de voces de Piper es más grande y más fragmentado — decenas de idiomas y variantes regionales, aportados por distintos miembros de la comunidad, con calidad variable según la voz.' },
          { q: "¿Cuál es la última versión de Piper?", a: "La última versión en GitHub es [Piper 1.9.1](https://github.com/OHF-Voice/piper1-gpl/releases/tag/v1.9.1), publicada el 11 de diciembre de 2026. La serie 1.9 renombró el paquete de Python a piper_tts. PromptQuorum no ha probado esta versión." },
          { q: "¿Cómo se usa Kokoro para texto a voz en Python?", a: "Instálalo con pip install kokoro soundfile en Python 3.10 a 3.12 e instala espeak-ng, que Kokoro usa como respaldo para el inglés y para otros idiomas. Crea un KPipeline con un código de idioma, pásale el texto y el nombre de una voz y guarda cada fragmento devuelto como audio a 24 kHz. El [README de Kokoro](https://github.com/hexgrad/kokoro) muestra además un ajuste de velocidad, un patrón para dividir textos largos, los paquetes misaki[ja] y misaki[zh] y una variable de respaldo para las GPU de Apple Silicon." },
          { q: "¿Piper y Kokoro admiten español, alemán o coreano?", a: "La [lista de voces de Kokoro](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) incluye inglés estadounidense y británico, japonés, chino mandarín, español, francés (una voz), hindi, italiano y portugués de Brasil. No tiene voces en alemán ni coreano. El [catálogo de Piper](https://huggingface.co/rhasspy/piper-voices/tree/main) ofrece español de España, México y Argentina, además de alemán y coreano." },
          { q: "¿Qué alternativas hay a Piper y Kokoro?", a: "Para clonar una voz desde una muestra corta, XTTS v2 (licencia de modelo no comercial). Para risas y otros sonidos no hablados, Bark. Para transferir el estilo de un fragmento en inglés, StyleTTS 2. Para una API en la nube de pago en lugar de IA local, ElevenLabs. La tabla de alternativas de arriba enlaza a cada una." },
          { q: "¿Kokoro es un LLM?", a: "No. Kokoro es un modelo de texto a voz: convierte texto en audio y no genera respuestas. Para un asistente de voz, combínalo con un LLM local que redacte la respuesta y un modelo de voz a texto para el micrófono." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Piper y Kokoro no compiten exactamente por la misma tarea. Piper es la elección correcta cuando la restricción es el hardware — una Raspberry Pi, un dispositivo embebido, un asistente de voz que debe responder al instante solo con CPU — y su licencia GPL-3.0-or-later permite el uso comercial, con condiciones si distribuyes el propio Piper. Kokoro es la elección correcta cuando la restricción es la calidad de audio: con 82 millones de parámetros sigue siendo pequeño y adecuado para CPU, pero las comparativas de escucha de la comunidad lo describen sistemáticamente como más natural que Piper, y su licencia Apache-2.0 no tiene ninguna restricción de copyleft. Ninguna de las dos herramientas clona una voz a partir de un clip de muestra — si esa es la necesidad real, esta comparativa no es la respuesta; consulta en su lugar la [reseña de XTTS v2](/es/power-local-llm/xtts-v2-review) de PromptQuorum, o la [comparativa de ElevenLabs](/es/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) para una opción comercial gestionada. En caso de duda, empieza con Piper por la instalación más sencilla y los resultados más rápidos, y pasa a Kokoro si la calidad de salida no cumple tus expectativas. Cada voz de Piper tiene además su propia licencia, y algunas excluyen el uso comercial.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Kokoro-82M en Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) — la ficha de modelo: parámetros, arquitectura, licencia, voces y fecha de publicación.',
          '[hexgrad/kokoro en GitHub](https://github.com/hexgrad/kokoro) — el código fuente del pipeline de Kokoro y la documentación de la API.',
          '[OHF-Voice/piper1-gpl en GitHub](https://github.com/OHF-Voice/piper1-gpl) — el repositorio de Piper activamente mantenido, su licencia y documentación.',
          '[rhasspy/piper en GitHub](https://github.com/rhasspy/piper) — el repositorio original, hoy archivado, con licencia MIT.',
          '[Reseña de Piper TTS](/es/power-local-llm/piper-tts-review) — la reseña dedicada de PromptQuorum sobre Piper, incluyendo su historial de relicenciamiento de 2025.',
          '[piper-voices en Hugging Face](https://huggingface.co/rhasspy/piper-voices/tree/main): los archivos de voz y la licencia de cada una en su MODEL_CARD.',
          '[Kokoro VOICES.md](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md): voces por idioma.',
          '[kokoro en PyPI](https://pypi.org/project/kokoro/): versión del paquete y versiones de Python admitidas.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Piper TTS](/es/power-local-llm/piper-tts-review) — la reseña completa de Piper, incluyendo su historia y relicenciamiento.',
          '[Reseña de XTTS v2](/es/power-local-llm/xtts-v2-review) — para lectores que realmente necesitan clonación de voz, algo que ni Piper ni Kokoro ofrecen.',
          '[Licencias de TTS local y clonación de voz: Piper, XTTS v2, F5-TTS y Coqui](/es/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — el análisis profundo de licencias entre todos los principales motores TTS locales.',
          '[ElevenLabs vs Piper vs XTTS v2](/es/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — la comparativa nube vs local para lectores que deciden si autoalojar.',
          '[Reseña de StyleTTS 2](/es/power-local-llm/styletts-2-review) — un modelo TTS relacionado, de alta calidad, con una arquitectura subyacente comparable a Kokoro.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper vs Kokoro TTS (2026): ¿Qué motor de voz local deberías usar?',
      description:
        'Piper vs Kokoro TTS comparados: Piper es más rápido y ligero (funciona en Raspberry Pi, sin GPU); Kokoro (82M parámetros) suena más natural. Licencia, comandos de instalación y cuál elegir.',
      url: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts',
      inLanguage: 'es',
      datePublished: '2026-09-11',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Desarrolladores que evalúan motores de texto a voz locales y autoalojados' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Kokoro' },
        { '@type': 'Thing', name: 'Texto a voz' },
        { '@type': 'Thing', name: 'TTS local' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper vs Kokoro TTS (2026)', item: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
      ],
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-kokoro-tts-hero-ja.webp',
    title: 'Piper vs Kokoro TTS(2026):どちらのローカル音声エンジンを使うべきか',
    seoTitle: 'Piper vs Kokoro TTS(2026):どちらを使う?',
    intro:
      'Piperと Kokoroは、異なる課題を解決する2つのオープンウェイトで完全ローカルなテキスト読み上げ(TTS)エンジンです。Piperはもともと[Rhasspy](https://github.com/rhasspy)音声アシスタントプロジェクト内で開発され、現在は[Open Home Foundation](https://www.openhomefoundation.org/)が[OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)で保守しており、両者のうち最も速く最も省リソースな選択肢で、GPUなしでもRaspberry Piで快適に動作します。[Kokoro](https://huggingface.co/hexgrad/Kokoro-82M)は、匿名開発者hexgradが公開した8,200万パラメータのモデルで、その純粋な効率性の一部を犠牲にして目立って自然な音声を実現しつつ、CPUでも動作するほど小型です。どちらのエンジンも短い音声サンプルからボイスクローニングを行うことはできません——両者とも固定の事前学習済み音声セットを提供します。この比較記事では、実際のインストールコマンド、現行ライセンス、ハードウェア要件、そしてどちらをどの用途に選ぶべきかを扱います。',
    metaDescription:
      'Piper vs Kokoro TTSを比較:Piperはより高速で軽量(Raspberry Piで動作、GPU不要)。Kokoro(8,200万パラメータ)はより自然に聞こえる。ライセンス、インストールコマンド、選び方。',
    twitterDescription:
      'Piper vs Kokoro TTS 2026:Piperは速度とリソース使用量で勝り、GPUなしのRaspberry Piで動作します。8,200万パラメータのKokoroは目立って自然な音声を実現します。実際のコマンド、現行ライセンス、用途ごとの正直な選び方。',
    audience:
      'オフライン音声アシスタント、アクセシビリティツール、オーディオブック/ナレーションパイプラインを構築する開発者で、ローカルかつセルフホストのTTSエンジンを選ぶ必要があり、速度と音声品質の実際のトレードオフを理解したい人。',
    readTime: '11分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Kokoro TTS',
    targetKeywords: [
      'piper vs kokoro tts',
      'piper tts vs kokoro',
      'kokoro tts',
      'piper tts',
      '最適なローカルtts エンジン',
      'kokoro 82m',
      'ローカル テキスト読み上げ 比較',
      'オフライン tts raspberry pi',
    ],
    current_models_mentioned: ['Piper', 'Kokoro-82M'],
    current_hardware_mentioned: ['Raspberry Pi', 'CPU', 'NVIDIA GPU'],
    leadAnswerBlock:
      '**両者のうち最速かつ最も省リソースなローカルテキスト読み上げエンジンが必要ならPiperを使ってください——GPUなしのRaspberry Piでリアルタイムに動作します。速度よりも音声品質が重要ならKokoroを使ってください——8,200万パラメータのモデルがCPUでも動作しながら目立って自然な音声を生成します。** Piperは GPL-3.0-or-laterライセンス(元のアーカイブ済みリポジトリはMIT)。Kokoroは Apache-2.0ライセンスです。どちらのエンジンもサンプルクリップからのボイスクローニングは行いません——両者とも固定の事前学習済み音声セットを提供します。ボイスクローニングについては、PromptQuorumの[XTTS v2レビュー](/ja/power-local-llm/xtts-v2-review)を参照してください。なお、Piperの音声にはそれぞれ独自のライセンスがあり、商用利用を認めないものもあります。',
    quickAnswerTop: {
      ja: {
        question: 'Piper vs Kokoro TTS:どちらのローカル音声エンジンを使うべきか?',
        answer:
          '速度と最小限のリソース使用を優先するならPiperを選んでください。これは軽量で完全にローカルなニューラルTTSエンジンで、もともとRhasspy音声アシスタントプロジェクト内で開発され、現在はOpen Home Foundationが保守しており、Raspberry Piを含むCPUのみのハードウェアでリアルタイムに動作します。音声品質を優先するならKokoroを選んでください。これは開発者hexgradによる8,200万パラメータのオープンウェイトモデルで、コミュニティの聴取比較では Piperよりも自然に聞こえるとの評価が広く報告されている一方、控えめなCPUやGPUでも動作するほど小型です。両者とも固定の事前学習済み音声セットを提供します——どちらも短い音声サンプルからのリアルタイム・ゼロショット・ボイスクローニングは行いません。Piperは GPL-3.0-or-laterライセンス(元の、現在アーカイブされているrhasspy/piperリポジトリはMITでした)。Kokoroは Apache-2.0ライセンスで、コピーレフト義務のない寛容なライセンスです。事前学習済み音声ではなくボイスクローニングが必要な場合、どちらのツールもそれには対応していません——XTTS v2を参照してください。なお、Piperの音声にはそれぞれ独自のライセンスがあり、商用利用を認めないものもあります。',
        bullets: [
          'Piper:もともとRhasspy/Home Assistant音声アシスタントエコシステム発、現在はOpen Home Foundationが保守。ONNX Runtimeベース。GPUなしのRaspberry Piで動作。',
          'Kokoro:hexgradによる8,200万パラメータのオープンウェイトモデル。StyleTTS2とISTFTNet由来のアーキテクチャ。Apache-2.0ライセンス。',
          '品質:コミュニティの聴取比較では、Kokoroの方がPiperより自然に聞こえるとの評価が広く見られる。Piperはそのサイズの割に高速でやや機械的と広く評されている。',
          '速度とリソース使用量:Piperはより軽量で高速な選択肢で、制約のあるハードウェアでのCPUのみのリアルタイム合成向けに設計されている。',
          'ボイスクローニング:どちらのエンジンも短い参照クリップから音声をクローンしない——両者とも固定の事前学習済み音声セットを使用。',
          'ライセンス:Piperは GPL-3.0-or-later(現行リポジトリ)。Kokoroは Apache-2.0(寛容、コピーレフトなし)。なお、Piperの音声にはそれぞれ独自のライセンスがあり、商用利用を認めないものもあります。',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: '各エンジンの実態', anchor: 'what-each-is' },
      { label: 'Piper vs Kokoro:徹底比較', anchor: 'comparison' },
      { label: '実際の使用例', anchor: 'usage-examples' },
      { label: 'ライセンスと費用', anchor: 'license-cost' },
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
            text: 'PiperはGPUなしのRaspberry Piで動作する、より高速で軽量なローカルテキスト読み上げエンジン(GPL-3.0-or-laterライセンス)。一方Kokoroは8,200万パラメータのオープンウェイトモデル(Apache-2.0)で、若干の速度と引き換えに目立って自然な音声を実現する。どちらもサンプルからのボイスクローニングは行わない。',
          },
          {
            type: 'plain-terms',
            text: 'どちらもクラウドAPIを呼び出すことなく、テキストを完全に自分のコンピュータ上で話し言葉の音声に変換します。Piperはより小さく高速なため、Raspberry Piのような安価なハードウェアでも動作しますが、やや機械的に聞こえます。Kokoroはやや大きめのモデルで、目立って人間らしく聞こえますが、その分やや多くの計算能力を必要とします。',
          },
        ],
        items: [
          'Piper:もともとRhasspy/Home Assistantエコシステム発、現在はOpen Home Foundationが保守。ONNX Runtimeベース。GPUなしのRaspberry Piで快適に動作。',
          'Kokoro:hexgradによる8,200万パラメータのモデル。StyleTTS2とISTFTNet由来。Apache-2.0ライセンス。CPUまたは控えめなGPUでよく動作。',
          'どちらのエンジンもゼロショット・ボイスクローニングは行わない。両者とも固定の事前学習済み音声セットを提供。',
          'Piperライセンス:GPL-3.0-or-later(現行リポジトリ)。元のアーカイブ済みリポジトリはMIT。Kokoroライセンス:Apache-2.0。なお、Piperの音声にはそれぞれ独自のライセンスがあり、商用利用を認めないものもあります。',
          'Piperは純粋な速度と最小限のリソース使用量で優位。Kokoroはコミュニティの聴取比較でより自然に聞こえると広く報告されている。',
          '組み込み/エッジデバイスや音声アシスタントにはPiperを、可能な限り最小のハードウェアに収めるよりも音声品質が重要な場合はKokoroを使用。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Kokoroのメンテナンス状況：[hexgrad/kokoroリポジトリ](https://github.com/hexgrad/kokoro)の最終コミットは2025年8月6日、[PyPIの最新パッケージ](https://pypi.org/project/kokoro/)は2025年4月5日公開の0.9.4です。3か月以上更新がないため、コードは保守されていない可能性があります。利用前に、お使いの環境でインストールと実行ができるかを確認してください。Piperの最新版1.9.1は2026年12月11日公開です。',
          },
          {
            type: 'note',
            text: 'PiperもKokoroも、短い参照音声から声をクローンすることはできません。その機能が必要な場合はPromptQuorumの[XTTS v2レビュー](/ja/power-local-llm/xtts-v2-review)をご覧ください。XTTS v2のモデルライセンスは非商用です。',
          },
        ],
      },
      whatEachIs: {
        id: 'what-each-is',
        title: '各エンジンの実態',
        content: [
          'PiperとKokoroは、テキストをクラウドAPIに送ることなくローカルハードウェア上でテキストを話し言葉の音声に変換するという同じ基本課題を解決しますが、それぞれ異なる系譜を持ち、サイズと品質のトレードオフの取り方も異なります。',
        ],
        items: [
          '**Piper**は、オフライン音声アシスタント向けのオープンソースツールキットである[Rhasspy](https://github.com/rhasspy)内でMichael Hansenがもともと作成したニューラルテキスト読み上げエンジンです。[espeak-ng](https://github.com/espeak-ng/espeak-ng)でテキストを音素に変換し、その音素からVITS系モデルを使って波形を合成し、[ONNX Runtime](https://onnxruntime.ai/)にエクスポートしてCPUのみのハードウェアでも高速に推論します。[Home Assistant](https://www.home-assistant.io/)の音声パイプラインの既定のローカルTTSエンジンとなり、現在は[Open Home Foundation](https://www.openhomefoundation.org/)が[OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)で保守しています。PromptQuorumは[Piper専用レビュー](/ja/power-local-llm/piper-tts-review)で詳しく取り上げています。',
          '**Kokoro**は、hexgradとして知られる開発者が[Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M)で公開した8,200万パラメータのオープンウェイトTTSモデルです。そのアーキテクチャは[StyleTTS 2](https://github.com/yl4579/StyleTTS2)をベースにISTFTNetボコーダーを組み合わせ、拡散ステップを持たないデコーダーのみの設計で、多くの高パラメータ数TTSモデルより小型でシンプルなパイプラインです。Hugging Faceのモデルカードによれば、許容ライセンスまたはパブリックドメインの音声数百時間で学習され、バージョン1.0は2025年1月27日に公開されました。',
          '**どちらのモデルも短い参照クリップから音声をクローンしません。** PiperとKokoroはそれぞれ選択可能な固定の事前学習済み音声セットを提供します——これは、6秒のサンプル音声から新しい声で音声を合成する[XTTS v2](/ja/power-local-llm/xtts-v2-review)のようなボイスクローニングモデルとは根本的に異なる機能です(ただし非商用ライセンス)。',
          '**どちらも自分のハードウェア上で音声を合成します。** テキストを音声にするのにクラウドAPIは必要ありません。パッケージとモデルや音声のファイルはセットアップ時にインターネットから取得します。また、アプリケーションがテキストをほかにどう扱うかは別の問題です。',
        ],
        note: 'Hugging Faceのモデルカードによれば、Kokoroの内蔵54音声は、アメリカ英語とイギリス英語、スペイン語、フランス語、ヒンディー語、イタリア語、日本語、ブラジルポルトガル語、標準中国語を含む8つの言語/アクセントグループにまたがります。Piperの音声カタログはより大規模で断片的です——さまざまなコミュニティメンバーによって品質にばらつきのある数十の言語と地域バリアントが、共有の[Hugging Faceリポジトリ](https://huggingface.co/rhasspy/piper-voices/tree/main)経由で配布されています。',
      },
      comparison: {
        id: 'comparison',
        title: 'Piper vs Kokoro:徹底比較',
        content: [
          '**Piperは速度と最小限のハードウェア要求で優位、Kokoroは体感の音声品質で優位です。** 以下の表は実際のトレードオフをまとめたものです——「音声品質」の行は、特定のベンチマークスコアではなく、定性的で広く報告されているコミュニティの印象として扱ってください。PromptQuorumは両者を直接比較する単一の権威ある数値ベンチマークを見つけられませんでした。',
        ],
        itemHeadings: true,
        columns: ['要素', 'Piper', 'Kokoro'],
        rows: [
          { '要素': '起源/保守元', 'Piper': 'Rhasspyプロジェクト → Open Home Foundation', 'Kokoro': '独立開発者(hexgrad)' },
          { '要素': 'パラメータ数', 'Piper': '単一の代表数値は非公開(VITS系、音声ごとのモデル)', 'Kokoro': '8,200万パラメータ' },
          { '要素': 'アーキテクチャ', 'Piper': 'VITS系、ONNX Runtime', 'Kokoro': 'StyleTTS 2 + ISTFTNet、デコーダーのみ' },
          { '要素': 'ライセンス', 'Piper': 'GPL-3.0-or-later; 音声ごとに別ライセンス', 'Kokoro': 'Apache-2.0' },
          { '要素': 'ハードウェア要件', 'Piper': 'CPUのみ、Raspberry Piでリアルタイム', 'Kokoro': 'CPUまたは控えめなGPU' },
          { '要素': '音声品質(コミュニティ報告)', 'Piper': '高速、サイズの割に良好、やや機械的', 'Kokoro': 'より自然/表現豊かと広く評価' },
          { '要素': 'ボイスクローニング', 'Piper': 'なし——固定の事前学習済み音声', 'Kokoro': 'なし——固定の事前学習済み音声' },
          { '要素': 'インストール', 'Piper': '`pip install piper-tts`', 'Kokoro': '`pip install kokoro`' },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: '実際の使用例',
        content: [
          'これらのコマンドは、それぞれのプロジェクトが公式に文書化したインストールおよびAPIパターンに従っています。CLIフラグやパッケージ名はリリースごとに変わる可能性があるため、デプロイ前に各プロジェクトの最新のGitHub/Hugging Faceドキュメントを確認してください。',
        ],
        codeBlock: `# ── Piper: インストールと音声合成 ─────────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-lessac-medium
python3 -m piper_tts -m en_US-lessac-medium -f test.wav -- "This is a test."

# Piper Python API
import wave
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-lessac-medium.onnx")
with wave.open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Fast, local speech synthesis.", wav_file)

# ── Kokoro: インストールと音声合成 ────────────────────────────
pip install kokoro soundfile

# Kokoro Python API(Hugging Faceのhexgrad/Kokoro-82Mより)
from kokoro import KPipeline
import soundfile as sf

pipeline = KPipeline(lang_code="a")  # "a" = アメリカ英語
generator = pipeline(
    "Kokoro produces noticeably natural-sounding speech from a small model.",
    voice="af_heart",
)
for i, (gs, ps, audio) in enumerate(generator):
    sf.write(f"output_{i}.wav", audio, 24000)`,
        codeLanguage: 'python',
        note: 'PiperのCLIとPython APIは、GitHub上のプロジェクトのdocs/CLI.mdおよびdocs/API_PYTHON.mdに文書化されています。Kokoroのパイプライン API、音声名、言語コードは[Hugging Faceのモデルカード](https://huggingface.co/hexgrad/Kokoro-82M)に文書化されています——APIはKokoroのリリース間で変更されているため、デプロイ前に最新バージョンを確認してください。Piper 1.9.0以降、Pythonパッケージ名は`piper_tts`です。`import piper`と`python3 -m piper`はまだ動作しますが非推奨で、2.0で削除されます。Kokoro 0.9.4にはPython 3.10〜3.12が必要です。',
        items: [
          '**Piperの方が起動が高速です。** 音声ごとのONNXモデルの読み込みが速く、CPU上での合成もほぼ即座に行われるため、制約のあるハードウェア上でのインタラクティブな音声アシスタントによく選ばれます。',
          '**Kokoroのパイプラインは合成をチャンクにまとめます**(上記の`gs`/`ps`/`audio`タプル)。長いテキストに対して1回の呼び出しが連続した1つの音声バッファを返すと想定する前に、知っておく価値があります。',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'ライセンスと費用',
        content: [
          '**Piperの現在活発に保守されているリポジトリ[OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)は、GPL-3.0-or-laterライセンスです。** これは元の[rhasspy/piper](https://github.com/rhasspy/piper)リポジトリからの変更で、こちらは2025年10月6日にアーカイブ(読み取り専用化)される前はMITライセンスであり、現在もそのMITライセンスのもとで入手可能ですが保守はされていません。GPL-3.0はコピーレフトライセンスです。音声生成のためにPiperを無料で、商用でも利用できますが、Piper自体のソースコードの改変版を配布する場合、その改変版を同じGPL-3.0の条件で公開する必要があります。Piperを改変せずに外部ツールとして使用する場合(CLI、Pythonパッケージ、または別プロセスとして呼び出すWebサーバー)、一般にアプリケーションの他の部分がGPLの対象になることはありませんが、正確な境界はコードがPiperのコードとどれだけ密接に結びついているかによります——これは法的助言ではありません。具体的な導入については弁護士にご相談ください。',
          '**GPL-3.0はPiperのソフトウェアに適用されるもので、すべての音声に適用されるわけではありません。** [piper-voicesリポジトリ](https://huggingface.co/rhasspy/piper-voices/tree/main)の各音声には、データセットのライセンスを記したMODEL_CARDがあります。例として、`de_DE-thorsten`はCC0、`fr_FR-siwis`はCC BY 4.0ですが、`en_US-ryan`、`ko_KR-kss`、`ja_JP-hi_fi_captain`はCC BY-NC-SA 4.0（非商用）で、`en_GB-alan`は商用利用が許諾されていないと明記しています。上のコマンドで使う`en_US-lessac`は、データセットについて研究用ライセンスを参照しています。[プロジェクトのドキュメント](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md)も、制限の強いライセンスの音声があるため確認するよう求めています。これは法的助言ではありません。',
          '**Kokoroは Apache-2.0ライセンスです**。これは[Hugging Faceのモデルカード](https://huggingface.co/hexgrad/Kokoro-82M)で確認できます。Apache-2.0は、コピーレフト義務のない寛容なライセンスです——ライセンスの標準的な表示義務と特許許諾条件に従う限り、クローズドソースの商用製品を含め、独自のソースコードを公開する必要なくKokoroを使用、改変、再配布できます。',
          '**どちらのエンジンにも有料ティア、サブスクリプション、ライセンス料はありません。** 唯一のコストは、実行するハードウェアと自身の開発時間です。代わりに、商用ボイスクローニングを備えたマネージドの有料クラウドTTS APIが必要な場合は、PromptQuorumの[ElevenLabs vs ローカルTTS比較](/ja/power-local-llm/elevenlabs-vs-local-tts-piper-xtts)を参照してください。',
        ],
        faqs: [
          { q: 'Kokoro TTSは商用利用に無料ですか?', a: 'はい。Kokoroは Apache-2.0ライセンスで、コピーレフト義務のない寛容なライセンスです。ライセンスの標準的な表示義務と特許許諾条件に従う限り、独自のソースコードを公開することなくクローズドソースの商用製品で使用できます。これは法的助言ではありません——商用導入前にApache-2.0ライセンス自体をお読みください。' },
          { q: 'Piperは商用利用に無料ですか?', a: 'ソフトウェアはGPL-3.0-or-laterの下で商用利用できます。このライセンスが条件を課すのは、主にPiper本体や改変版を配布する場合です。音声は別の問題で、`en_US-ryan`や`ko_KR-kss`のようにMODEL_CARDで非商用ライセンスを示すものがあります。使う予定の音声のカードを確認してください。これは法的助言ではありません。' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'どちらを使うべきか',
        content: [
          '**CPUサイクルやメモリが厳しく制約されている組み込みデバイス、音声アシスタント、あらゆる導入にはPiperを選んでください。** 音声品質が最優先で、少なくとも控えめなCPUまたはGPU予算を割ける場合はKokoroを選んでください。',
        ],
        items: [
          '**Piperを選ぶべき場合:** Raspberry Piや同様に制約のあるデバイスで動作させている、最初の音声までの遅延を可能な限り最小にする必要がある、または[Home Assistant](https://www.home-assistant.io/)の音声パイプラインに統合している場合(Piperは既定のローカルTTSエンジンです)。',
          '**Kokoroを選ぶべき場合:** オーディオブックやナレーションなど、リスナーが機械的な音声に気づくようなコンテンツを制作しており、最低限を超えるCPUまたはGPUの余裕がある場合。',
          '**どちらも選ばず、代わりにXTTS v2を検討すべき場合:** 短い参照クリップから特定の人物の声をクローンする必要がある場合——PiperとKokoroはどちらも固定の事前学習済み音声のみを使用し、どちらもボイスクローニングは行いません。クローニング対応の代替手段とそのライセンスについては、PromptQuorumの[XTTS v2レビュー](/ja/power-local-llm/xtts-v2-review)(非商用ライセンス)または[ローカルTTSライセンスガイド](/ja/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts)を参照してください。',
          '**どちらも選ばず、代わりにElevenLabs比較を検討すべき場合:** 明確な有料ライセンスを持つ商用グレードのボイスクローニングが必要で、セルフホストを望まない場合。PromptQuorumの[ElevenLabs vs ローカルTTS](/ja/power-local-llm/elevenlabs-vs-local-tts-piper-xtts)比較を参照してください。',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'どちらにも向かない用途',
        content: [
          'PiperとKokoroはどちらも固定音声、クローニング非対応のTTSエンジンです。以下の状況にはどちらも適していません。',
        ],
        items: [
          '**サンプルクリップから特定の人物の声をクローンすること。** どちらのエンジンも事前学習済み音声のみを提供します——短い参照録音から、これまで聞いたことのない新しい声で音声を生成する仕組みはどちらにもありません。代わりに、非商用ライセンスに注意しつつ[XTTS v2](/ja/power-local-llm/xtts-v2-review)を参照してください。',
          '**感情表現豊かな非音声オーディオ(笑い声、ため息、環境音)。** どちらのエンジンも音声を合成しますが、[Bark](/ja/power-local-llm/bark-tts-review)のようなモデルが対象とするより広い表現豊かなオーディオ範囲は扱いません。',
          '**参照音声からのゼロショットのスタイル転写。** PiperとKokoroにはこの機能がありません。PromptQuorumの[StyleTTS 2レビュー](/ja/power-local-llm/styletts-2-review)では、Kokoroと関連するアーキテクチャを持ち、LibriTTSチェックポイントでこれに対応するモデルを紹介しています。',
          '**Piper自身のソースコードを改変するクローズドソース製品内のGPL-3.0コードベース。** 改変したPipterソースコードをフォークまたは静的リンクしてクローズドソースのバイナリに組み込む計画がある場合、Piperの現在のGPL-3.0-or-laterライセンスは実質的な制約となります——KokoroのApache-2.0ライセンスにはこの制約はありません。',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '代替ツール',
        itemHeadings: true,
        columns: ['ツール', '最適な用途', 'ライセンス'],
        rows: [
          { 'ツール': '[XTTS v2](/ja/power-local-llm/xtts-v2-review)', '最適な用途': '6秒の参照音声からのボイスクローニング', 'ライセンス': 'CPML(非商用)' },
          { 'ツール': '[Coqui TTSツールキット](/ja/power-local-llm/coqui-tts-review)', '最適な用途': 'XTTS v2や他のモデルを実行するソフトウェア', 'ライセンス': 'MPL-2.0(ツールキットのみ)' },
          { 'ツール': '[Bark](/ja/power-local-llm/bark-tts-review)', '最適な用途': '表現豊かな非音声オーディオ——笑い声、ため息、環境音', 'ライセンス': 'MIT' },
          { 'ツール': '[StyleTTS 2](/ja/power-local-llm/styletts-2-review)', '最適な用途': '英語ナレーション、参照音声からのゼロショットスタイル転写', 'ライセンス': 'MIT' },
          { 'ツール': '[ElevenLabs](https://elevenlabs.io)', '最適な用途': '商用ボイスクローニングを備えたマネージドクラウドAPI', 'ライセンス': 'プロプライエタリ(有料クラウドAPI)' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'PiperとKokoro TTSの主な違いは何ですか?', a: 'Piperは速度と最小限のリソース使用に最適化された、軽量で完全にローカルなニューラルTTSエンジンです——Raspberry Piを含むCPUのみのハードウェアでリアルタイムに動作します。Kokoroは8,200万パラメータのオープンウェイトモデルで、目立って自然な音声を生成しますが、その分やや多くの計算能力を必要とします。それでもCPUまたは控えめなGPUで動作します。' },
          { q: 'PiperとKokoro、どちらがより自然に聞こえますか?', a: 'コミュニティの聴取比較では、Kokoroの方がPiperより自然に聞こえるとの評価が広く報告されています。PromptQuorumは両エンジンを直接比較する、独立検証済みの権威ある単一の数値ベンチマークを見つけられませんでした。そのため、これを測定されたスコアではなく、定性的で広く報告されているコミュニティの印象として扱ってください。' },
          { q: 'PiperまたはKokoroはボイスクローニングに対応していますか?', a: 'いいえ。どちらのエンジンも選択可能な固定の事前学習済み音声セットを提供します——どちらも短い参照音声サンプルから新しい声をクローンすることはありません。ボイスクローニングについては、非商用ライセンスに注意しつつPromptQuorumのXTTS v2レビューを参照してください。' },
          { q: 'GPUなしでKokoroを実行できますか?', a: 'はい。8,200万パラメータのKokoroはCPUで動作しますが、控えめなGPUがあれば合成が高速化されます。より大規模なTTSやボイスクローニングモデルがしばしば必要とするようなGPUハードウェアは必要ありません。' },
          { q: 'PiperはRaspberry Piで動作しますか?', a: 'はい——Raspberry PiでのCPUのみによるリアルタイム合成はPiperの主要な設計目標の一つであり、Raspberry Piハードウェアで頻繁に動作するHome Assistantの音声パイプラインにおける既定のローカルテキスト読み上げエンジンです。' },
          { q: 'Kokoroはどのライセンスを使用していますか?', a: 'Kokoroは Apache-2.0ライセンスで、コピーレフト義務のない寛容なライセンスです。これはHugging Faceのモデルカードで確認できます。ライセンスの標準的な表示義務と特許許諾条件に従う限り、独自のソースコードを公開することなくクローズドソースの商用製品で使用できます。' },
          { q: 'Piperはどのライセンスを使用していますか?', a: 'Piperの現在活発に保守されているリポジトリ(OHF-Voice/piper1-gpl)は GPL-3.0-or-laterライセンスです。元の、現在はアーカイブされているrhasspy/piperリポジトリはMITライセンスでした。GPL-3.0は、改変の有無にかかわらずPiper本体を配布する場合に、ソースコードの提供などの条件を課します。自分で使うだけならこれらの条件は生じません。自身のアプリケーションにどこまで及ぶかはリンクの仕方によるため、配布前に専門家に相談してください。' },
          { q: 'PiperとKokoroは誰が保守していますか?', a: 'Piperはもともと、Rhasspy音声アシスタントプロジェクト内でMichael Hansenによって作成されました。現在の活発な開発は、Home Assistantを支える非営利組織であるOpen Home Foundationが保守しています。Kokoroはhexgradとして知られる開発者によって公開され、Hugging Face経由で配布されています。' },
          { q: 'PiperとKokoroはいくつの言語に対応していますか?', a: 'Hugging Faceのモデルカードによれば、Kokoroの内蔵54音声は、アメリカ英語とイギリス英語、スペイン語、フランス語、ヒンディー語、イタリア語、日本語、ブラジルポルトガル語、標準中国語を含む8つの言語・アクセントグループにまたがります。Piperの音声カタログはより大規模で断片的です——さまざまなコミュニティメンバーが貢献した数十の言語と地域バリアントがあり、音声ごとに品質が異なります。' },
          { q: "Piperの最新バージョンは何ですか？", a: "GitHub上の最新リリースは2026年12月11日公開の[Piper 1.9.1](https://github.com/OHF-Voice/piper1-gpl/releases/tag/v1.9.1)です。1.9系でPythonパッケージ名がpiper_ttsに変わりました。PromptQuorumはこのバージョンをテストしていません。" },
          { q: "PythonでKokoroを使って音声合成するには？", a: "Python 3.10〜3.12でpip install kokoro soundfileを実行し、英語の予備処理や一部の言語で使われるespeak-ngもインストールします。言語コードを指定してKPipelineを作成し、テキストと音声名を渡して、返される各区間を24 kHzの音声として保存します。[KokoroのREADME](https://github.com/hexgrad/kokoro)には、速度の設定、長文の分割パターン、追加パッケージのmisaki[ja]とmisaki[zh]、Apple SiliconのGPU向けのフォールバック変数も載っています。" },
          { q: "PiperとKokoroは日本語に対応していますか？", a: "Kokoroの[音声一覧](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md)には日本語の音声が5つあります（利用には misaki[ja] が必要です）。Piperの[音声カタログ](https://huggingface.co/rhasspy/piper-voices/tree/main)の日本語音声ja_JP-hi_fi_captainはPiper 1.7.0以降が必要で、MODEL_CARDのライセンスはCC BY-NC-SA 4.0（非商用）です。ドイツ語と韓国語はPiperにはありますが、Kokoroにはありません。" },
          { q: "PiperやKokoroの代わりになるものはありますか？", a: "短いサンプルからの声のクローンならXTTS v2（モデルライセンスは非商用）、笑い声などの非言語音ならBark、英語の参照音声からのスタイル転写ならStyleTTS 2、ローカルAIではなく有料のクラウドAPIならElevenLabsです。上の代替ツール表から各ページに移動できます。" },
          { q: "KokoroはLLMですか？", a: "いいえ。Kokoroはテキストを音声に変える音声合成モデルで、回答は生成しません。音声アシスタントを作るには、返答を書くローカルLLMと、マイク入力を文字にする音声認識モデルを組み合わせます。" },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'PiperとKokoroは、まったく同じ用途を争っているわけではありません。Piperは、制約がハードウェアである場合——Raspberry Pi、組み込みデバイス、CPUのみで即座に応答する必要がある音声アシスタント——に正しい選択であり、そのGPL-3.0-or-laterライセンスは商用利用を認めていますが、Piper本体を配布する場合は条件があります。Kokoroは、制約が音声品質である場合に正しい選択です。8,200万パラメータでも依然として小型でCPUに優しいですが、コミュニティの聴取比較では一貫してPiperより自然に聞こえると評されており、そのApache-2.0ライセンスにはコピーレフトの制約が一切ありません。どちらのツールもサンプルクリップから音声をクローンしません——それが実際の要件であれば、この比較記事は答えではありません。代わりにPromptQuorumの[XTTS v2レビュー](/ja/power-local-llm/xtts-v2-review)、またはマネージドの商用オプションについては[ElevenLabs比較](/ja/power-local-llm/elevenlabs-vs-local-tts-piper-xtts)を参照してください。迷ったら、最も摩擦の少ないインストールと最速の結果が得られるPiperから始め、出力品質が基準を満たさない場合はKokoroに移行してください。なお、Piperの音声にはそれぞれ独自のライセンスがあり、商用利用を認めないものもあります。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Hugging FaceのKokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) — モデルカード:パラメータ、アーキテクチャ、ライセンス、音声、公開日。',
          '[GitHubのhexgrad/kokoro](https://github.com/hexgrad/kokoro) — Kokoroパイプラインのソースとドキュメント。',
          '[GitHubのOHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) — 現在活発に保守されているPiperリポジトリ、そのライセンスとドキュメント。',
          '[GitHubのrhasspy/piper](https://github.com/rhasspy/piper) — 元の、現在はアーカイブされているMITライセンスのリポジトリ。',
          '[Piper TTSレビュー](/ja/power-local-llm/piper-tts-review) — 2025年のライセンス変更の経緯を含む、PromptQuorumによるPiperの専用レビュー。',
          '[Hugging Faceのpiper-voices](https://huggingface.co/rhasspy/piper-voices/tree/main)：音声ファイルと各音声のMODEL_CARDのライセンス。',
          '[Kokoro VOICES.md](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md)：言語ごとの音声。',
          '[PyPIのkokoro](https://pypi.org/project/kokoro/)：パッケージのバージョンと対応Pythonバージョン。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Piper TTSレビュー](/ja/power-local-llm/piper-tts-review) — 履歴とライセンス変更を含むPiperの完全なレビュー。',
          '[XTTS v2レビュー](/ja/power-local-llm/xtts-v2-review) — PiperにもKokoroにもない、真にボイスクローニングが必要な読者向け。',
          '[ローカルTTSとボイスクローニングのライセンス:Piper、XTTS v2、F5-TTS、Coqui](/ja/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — 主要なローカルTTSエンジン全体にわたるライセンスの詳細解説。',
          '[ElevenLabs vs Piper vs XTTS v2](/ja/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — セルフホストするかどうか検討する読者向けのクラウド対ローカル比較。',
          '[StyleTTS 2レビュー](/ja/power-local-llm/styletts-2-review) — Kokoroと同等の基盤アーキテクチャを持つ、関連する高品質のTTSモデル。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper vs Kokoro TTS(2026):どちらのローカル音声エンジンを使うべきか',
      description:
        'Piper vs Kokoro TTSを比較:Piperはより高速で軽量(Raspberry Piで動作、GPU不要)。Kokoro(8,200万パラメータ)はより自然に聞こえる。ライセンス、インストールコマンド、選び方。',
      url: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts',
      inLanguage: 'ja',
      datePublished: '2026-09-11',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'ローカルかつセルフホストのテキスト読み上げエンジンを評価する開発者' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Kokoro' },
        { '@type': 'Thing', name: 'テキスト読み上げ' },
        { '@type': 'Thing', name: 'ローカルTTS' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper vs Kokoro TTS(2026)', item: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
      ],
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-kokoro-tts-hero-zh.webp',
    title: 'Piper vs Kokoro TTS(2026):该用哪个本地语音引擎?',
    seoTitle: 'Piper vs Kokoro TTS(2026):该用哪个?',
    intro:
      'Piper 和 Kokoro 是两款开放权重、完全本地运行的文本转语音引擎,解决的是不同的问题:Piper 最初在 [Rhasspy](https://github.com/rhasspy) 语音助手项目中开发,现由 [Open Home Foundation](https://www.openhomefoundation.org/) 在 [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) 维护,是两者中速度更快、资源占用更低的选项,在没有 GPU 的树莓派上也能流畅运行。[Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) 是化名开发者 hexgrad 发布的一款 8200 万参数模型,以牺牲部分纯效率为代价换取明显更自然的音质,同时体量仍小到可以在 CPU 上运行。两款引擎都不能从简短音频样本中克隆声音——都只提供固定的预训练声音集合。本文比较真实的安装命令、现行许可证、硬件要求,以及各自适合的使用场景。',
    metaDescription:
      'Piper 与 Kokoro TTS 对比:Piper 更快更轻量(可在树莓派上运行,无需 GPU);Kokoro(8200 万参数)听起来更自然。许可证、安装命令,以及如何选择。',
    twitterDescription:
      'Piper vs Kokoro TTS 2026:Piper 在速度和资源占用上占优,可在无 GPU 的树莓派上运行。拥有 8200 万参数的 Kokoro 听起来明显更自然。真实命令、现行许可证,以及针对每种使用场景的诚实建议。',
    audience:
      '正在构建离线语音助手、无障碍工具或有声书/配音流程的开发者,需要在真正理解速度与音质权衡的前提下选择一款本地、自托管的 TTS 引擎。',
    readTime: '阅读约11分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Kokoro TTS',
    targetKeywords: [
      'piper vs kokoro tts',
      'piper tts vs kokoro',
      'kokoro tts',
      'piper tts',
      '最佳本地tts引擎',
      'kokoro 82m',
      '本地文本转语音对比',
      '离线tts 树莓派',
    ],
    current_models_mentioned: ['Piper', 'Kokoro-82M'],
    current_hardware_mentioned: ['Raspberry Pi', 'CPU', 'NVIDIA GPU'],
    leadAnswerBlock:
      '**如果需要两者中速度更快、资源占用更低的本地文本转语音引擎,用 Piper——它可以在没有 GPU 的树莓派上实时运行。如果音质比纯速度更重要,用 Kokoro——其 8200 万参数模型在 CPU 上运行的同时能生成明显更自然的音频。** Piper 采用 GPL-3.0-or-later 许可证(其原始的已归档仓库为 MIT 许可);Kokoro 采用 Apache-2.0 许可证。两款引擎都不能从样本片段克隆声音——都提供固定的预训练声音集合。如需声音克隆,请改为参考 PromptQuorum 的 [XTTS v2 评测](/zh/power-local-llm/xtts-v2-review)。另外,每个 Piper 语音都有自己的许可证,部分语音不允许商业使用。',
    quickAnswerTop: {
      zh: {
        question: 'Piper vs Kokoro TTS:该用哪个本地语音引擎?',
        answer:
          '如果你的优先级是速度和最小资源占用,选 Piper:它是一款轻量、完全本地的神经网络 TTS 引擎,最初在 Rhasspy 语音助手项目中开发,现由 Open Home Foundation 维护,可在纯 CPU 硬件(包括树莓派)上实时运行。如果你的优先级是音质,选 Kokoro:这是开发者 hexgrad 发布的一款 8200 万参数开放权重模型,在社区听感对比中被广泛认为比 Piper 更自然,同时体量仍小到可以在一般的 CPU 或 GPU 上运行。两者都提供固定的预训练声音集合——都不支持从简短音频样本进行实时零样本声音克隆。Piper 采用 GPL-3.0-or-later 许可证(原始的、现已归档的 rhasspy/piper 仓库为 MIT 许可);Kokoro 采用 Apache-2.0 许可证,这是一种没有 copyleft 义务的宽松许可证。如果你需要的是声音克隆而非预训练声音,这两款工具都做不到——请参考 XTTS v2。另外,每个 Piper 语音都有自己的许可证,部分语音不允许商业使用。',
        bullets: [
          'Piper:最初源自 Rhasspy/Home Assistant 语音助手生态系统,现由 Open Home Foundation 维护;基于 ONNX Runtime;可在无 GPU 的树莓派上运行。',
          'Kokoro:hexgrad 发布的 8200 万参数开放权重模型,架构源自 StyleTTS2 和 ISTFTNet,采用 Apache-2.0 许可证。',
          '音质:社区听感对比普遍认为 Kokoro 比 Piper 更自然;Piper 则普遍被认为速度更快,但就其体量而言更偏机械感。',
          '速度与资源占用:Piper 更轻量、更快,专为受限硬件上的纯 CPU 实时合成而设计。',
          '声音克隆:两款引擎都不能从简短参考片段克隆声音——都使用固定的预训练声音集合。',
          '许可证:Piper 为 GPL-3.0-or-later(现行仓库);Kokoro 为 Apache-2.0(宽松,无 copyleft)。另外,每个 Piper 语音都有自己的许可证,部分语音不允许商业使用。',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: '两款引擎究竟是什么', anchor: 'what-each-is' },
      { label: 'Piper vs Kokoro:并排对比', anchor: 'comparison' },
      { label: '真实使用示例', anchor: 'usage-examples' },
      { label: '许可证与成本', anchor: 'license-cost' },
      { label: '谁该用哪个', anchor: 'who-should-use' },
      { label: '两者都不适合的场景', anchor: 'limitations' },
      { label: '替代方案', anchor: 'alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '信息来源', anchor: 'sources' },
      { label: '延伸阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper 是更快、更轻量的本地文本转语音引擎,可在无 GPU 的树莓派上运行(GPL-3.0-or-later 许可证);Kokoro 是一款 8200 万参数的开放权重模型(Apache-2.0),以少量速度换取明显更自然的音频;两者都不能从样本克隆声音。',
          },
          {
            type: 'plain-terms',
            text: '两者都完全在你自己的电脑上把文本变成语音,不调用云端 API。Piper 更小更快,因此可以在树莓派这类廉价硬件上运行,但听起来稍显机械。Kokoro 是稍大一些的模型,听起来明显更接近人声,代价是需要多一点计算能力。',
          },
        ],
        items: [
          'Piper:最初源自 Rhasspy/Home Assistant 生态系统,现由 Open Home Foundation 维护;基于 ONNX Runtime;在无 GPU 的树莓派上运行流畅。',
          'Kokoro:hexgrad 发布的 8200 万参数模型,源自 StyleTTS2 与 ISTFTNet,采用 Apache-2.0 许可证;在 CPU 或一般 GPU 上表现良好。',
          '两款引擎都不支持零样本声音克隆;都提供固定的预训练声音集合。',
          'Piper 许可证:GPL-3.0-or-later(现行仓库);原始的已归档仓库为 MIT 许可。Kokoro 许可证:Apache-2.0。另外,每个 Piper 语音都有自己的许可证,部分语音不允许商业使用。',
          'Piper 在纯速度和最低资源占用上占优;Kokoro 在社区听感对比中被广泛认为更自然。',
          '嵌入式/边缘设备和语音助手用 Piper;当音质比压缩到最小硬件更重要时用 Kokoro。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Kokoro 的维护情况:[hexgrad/kokoro 仓库](https://github.com/hexgrad/kokoro)最后一次提交是 2025 年 8 月 6 日,最新的 [PyPI 软件包](https://pypi.org/project/kokoro/)是 2025 年 4 月 5 日发布的 0.9.4。超过 3 个月没有更新,代码可能已无人维护,依赖它之前请先确认它能在您的系统上安装和运行。Piper 的最新版本 1.9.1 发布于 2026 年 12 月 11 日。',
          },
          {
            type: 'note',
            text: 'Piper 和 Kokoro 都不能根据一小段参考音频克隆声音。如需该功能,请参阅 PromptQuorum 的 [XTTS v2 评测](/zh/power-local-llm/xtts-v2-review),并注意 XTTS v2 的模型许可证为非商业用途。',
          },
        ],
      },
      whatEachIs: {
        id: 'what-each-is',
        title: '两款引擎究竟是什么',
        content: [
          'Piper 和 Kokoro 解决的是同一个基本问题——在本地硬件上把文本转换为语音,且无需把文本发送到云端 API——但两者的技术脉络不同,在体量与音质之间的取舍也不同。',
        ],
        items: [
          '**Piper** 是一款神经网络文本转语音引擎,最初由 Michael Hansen 在 [Rhasspy](https://github.com/rhasspy)(一个面向离线语音助手的开源工具包)中创建。它使用 [espeak-ng](https://github.com/espeak-ng/espeak-ng) 将文本转换为音素,再用一个 VITS 风格的模型从这些音素合成波形,该模型被导出为 [ONNX Runtime](https://onnxruntime.ai/) 格式以实现快速推理,包括在纯 CPU 硬件上。它已成为 [Home Assistant](https://www.home-assistant.io/) 语音管线中默认的本地 TTS 引擎,目前由 [Open Home Foundation](https://www.openhomefoundation.org/) 在 [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) 维护。PromptQuorum 在一篇[专门的 Piper 评测](/zh/power-local-llm/piper-tts-review)中作了完整介绍。',
          '**Kokoro** 是一款开放权重的 TTS 模型,拥有 8200 万参数,由化名 hexgrad 的开发者发布在 [Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M)。其架构基于 [StyleTTS 2](https://github.com/yl4579/StyleTTS2),搭配 ISTFTNet 声码器,采用纯解码器设计,没有扩散步骤——比许多参数量更高的 TTS 模型的管线更小、更简单。根据其 Hugging Face 模型卡,它使用数百小时具有宽松许可或属于公共领域的音频训练,1.0 版本于 2025 年 1 月 27 日发布。',
          '**两款模型都不能从简短参考片段克隆声音。** Piper 和 Kokoro 各自提供一组固定的、可供选择的预训练声音——这与像 [XTTS v2](/zh/power-local-llm/xtts-v2-review) 这样的声音克隆模型(能从 6 秒样本音频合成一个全新声音,但许可证为非商业性质)是根本不同的能力。',
          '**两者都在你自己的硬件上合成语音。** 把文本变成音频不需要云端 API。软件包以及模型或语音文件需要在安装时从互联网下载;你的应用对文本的其他处理则是另一回事。',
        ],
        note: '根据其 Hugging Face 模型卡,Kokoro 内置的 54 种声音涵盖 8 个语言/口音组,包括美式和英式英语、西班牙语、法语、印地语、意大利语、日语、巴西葡萄牙语和普通话。Piper 的声音库更大、也更分散——数十种语言和地区变体,由不同社区成员贡献,质量参差不齐,通过共享的 [Hugging Face 仓库](https://huggingface.co/rhasspy/piper-voices/tree/main) 分发。',
      },
      comparison: {
        id: 'comparison',
        title: 'Piper vs Kokoro:并排对比',
        content: [
          '**Piper 在速度和最小硬件占用上占优;Kokoro 在感知音质上占优。** 下表总结了两者真实的权衡——请把"语音质量"一行当作一种定性的、被广泛报告的社区印象,而非具体的基准分数,因为 PromptQuorum 未能找到一份权威的、直接对比两者的单一数值基准测试。',
        ],
        itemHeadings: true,
        columns: ['因素', 'Piper', 'Kokoro'],
        rows: [
          { '因素': '起源/维护方', 'Piper': 'Rhasspy 项目 → Open Home Foundation', 'Kokoro': '独立开发者(hexgrad)' },
          { '因素': '参数量', 'Piper': '未公布单一代表数字(VITS 风格,按声音分别建模)', 'Kokoro': '8200 万参数' },
          { '因素': '架构', 'Piper': 'VITS 风格,ONNX Runtime', 'Kokoro': 'StyleTTS 2 + ISTFTNet,纯解码器' },
          { '因素': '许可证', 'Piper': 'GPL-3.0-or-later; 各语音许可证不同', 'Kokoro': 'Apache-2.0' },
          { '因素': '硬件需求', 'Piper': '仅 CPU,在树莓派上实时运行', 'Kokoro': 'CPU 或一般 GPU' },
          { '因素': '语音质量(社区反馈)', 'Piper': '速度快,就其体量而言表现不错,偏机械感', 'Kokoro': '被广泛认为更自然/更富表现力' },
          { '因素': '声音克隆', 'Piper': '不支持——固定的预训练声音', 'Kokoro': '不支持——固定的预训练声音' },
          { '因素': '安装', 'Piper': '`pip install piper-tts`', 'Kokoro': '`pip install kokoro`' },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: '真实使用示例',
        content: [
          '以下命令遵循各项目自己文档记录的安装和 API 模式。部署前请查阅各项目当前的 GitHub/Hugging Face 文档,因为 CLI 参数和包名可能在不同版本间发生变化。',
        ],
        codeBlock: `# ── Piper:安装与合成 ─────────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-lessac-medium
python3 -m piper_tts -m en_US-lessac-medium -f test.wav -- "This is a test."

# Piper Python API
import wave
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-lessac-medium.onnx")
with wave.open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Fast, local speech synthesis.", wav_file)

# ── Kokoro:安装与合成 ────────────────────────────
pip install kokoro soundfile

# Kokoro Python API(参考 Hugging Face 上的 hexgrad/Kokoro-82M)
from kokoro import KPipeline
import soundfile as sf

pipeline = KPipeline(lang_code="a")  # "a" = 美式英语
generator = pipeline(
    "Kokoro produces noticeably natural-sounding speech from a small model.",
    voice="af_heart",
)
for i, (gs, ps, audio) in enumerate(generator):
    sf.write(f"output_{i}.wav", audio, 24000)`,
        codeLanguage: 'python',
        note: 'Piper 的 CLI 和 Python API 记录在其 GitHub 项目的 docs/CLI.md 和 docs/API_PYTHON.md 中。Kokoro 的管线 API、声音名称和语言代码记录在其 [Hugging Face 模型卡](https://huggingface.co/hexgrad/Kokoro-82M) 中——由于该 API 在 Kokoro 各版本间发生过变化,部署前请核实当前版本。从 Piper 1.9.0 起,Python 包名为 `piper_tts`;`import piper` 和 `python3 -m piper` 仍可使用,但已弃用,将在 2.0 中移除。Kokoro 0.9.4 需要 Python 3.10 至 3.12。',
        items: [
          '**Piper 启动更快。** 其按声音划分的 ONNX 模型加载迅速,在 CPU 上合成几乎瞬时完成,因此常被用于受限硬件上的交互式语音助手。',
          '**Kokoro 的管线将合成结果按块分组**(上文的 `gs`/`ps`/`audio` 三元组),这一点值得了解,以免误以为对长文本单次调用会返回一个连续的音频缓冲区。',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: '许可证与成本',
        content: [
          '**Piper 目前积极维护的仓库 [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) 采用 GPL-3.0-or-later 许可证。** 这相较于原始的 [rhasspy/piper](https://github.com/rhasspy/piper) 仓库是一个变化——后者在 2025 年 10 月 6 日被归档(设为只读)前采用 MIT 许可证,归档后仍可在该 MIT 许可证下获取,但已不再维护。GPL-3.0 是一种 copyleft 许可证:你可以免费使用 Piper 来生成语音,包括商业用途,但如果你分发经过修改的 Piper 自身源代码版本,就必须以相同的 GPL-3.0 条款公开该修改。将 Piper 作为未修改的外部工具使用(其 CLI、Python 包,或作为独立进程调用的 Web 服务器)一般不会使你应用的其余部分落入 GPL 范畴,但确切边界取决于你的代码与 Piper 代码的耦合程度——这不是法律建议,具体部署请咨询律师。',
          '**GPL-3.0 许可证针对的是 Piper 软件,并不涵盖所有语音。** [piper-voices 仓库](https://huggingface.co/rhasspy/piper-voices/tree/main)中的每个语音都有一份 MODEL_CARD,写明其数据集许可证。例如,`de_DE-thorsten` 标注 CC0,`fr_FR-siwis` 标注 CC BY 4.0,而 `en_US-ryan`、`ko_KR-kss` 和 `ja_JP-hi_fi_captain` 标注 CC BY-NC-SA 4.0(非商业),`en_GB-alan` 则注明未获商业使用许可。上述命令中使用的 `en_US-lessac` 语音,其数据集指向一份研究用许可证。[项目文档](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md)也提示部分语音可能有限制性许可证,请自行核查。本文不构成法律意见。',
          '**Kokoro 采用 Apache-2.0 许可证**,这在其 [Hugging Face 模型卡](https://huggingface.co/hexgrad/Kokoro-82M) 中得到确认。Apache-2.0 是一种没有 copyleft 义务的宽松许可证——你可以使用、修改和再分发 Kokoro,包括用于闭源商业产品,而无需公开自己的源代码,但须遵守该许可证标准的署名和专利授权条款。',
          '**两款引擎都没有付费层级、订阅或许可费用。** 唯一的成本是你运行它们所用的硬件和自己的开发时间。如果你想要的是一个带商业声音克隆的托管付费云端 TTS API,请参考 PromptQuorum 的 [ElevenLabs 与本地 TTS 对比](/zh/power-local-llm/elevenlabs-vs-local-tts-piper-xtts)。',
        ],
        faqs: [
          { q: 'Kokoro TTS 可以免费商用吗?', a: '可以。Kokoro 采用 Apache-2.0 许可证,这是一种没有 copyleft 义务的宽松许可证,因此可以在闭源商业产品中使用,而无需公开你自己的源代码,但须遵守该许可证标准的署名和专利授权条款。这不是法律建议——商业部署前请自行阅读 Apache-2.0 许可证。' },
          { q: 'Piper 可以免费商用吗?', a: '该软件可在 GPL-3.0-or-later 下用于商业用途,该许可证主要在您分发 Piper 本身或其修改版时设定条件。语音是另一个问题:有些语音(如 `en_US-ryan` 或 `ko_KR-kss`)在 MODEL_CARD 中标注为非商业许可证。请阅读您打算使用的语音的说明卡。本文不构成法律意见。' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '谁该用哪个',
        content: [
          '**在 CPU 周期或内存高度受限的嵌入式设备、语音助手及任何部署场景中,选 Piper。** 当音质是首要考虑,且你至少有一般水平的 CPU 或 GPU 预算可投入时,选 Kokoro。',
        ],
        items: [
          '**以下情况选 Piper:** 你在树莓派或类似受限设备上运行、需要到第一段音频的延迟尽可能低,或正在与 [Home Assistant](https://www.home-assistant.io/) 的语音管线集成(Piper 是其默认的本地 TTS 引擎)。',
          '**以下情况选 Kokoro:** 你在制作有声书、配音,或任何听众会察觉到机械感语音的内容,且拥有超出绝对最低限度的 CPU 或 GPU 余量。',
          '**以下情况两者都不选,改为参考 XTTS v2:** 你需要从简短参考片段克隆特定人物的声音——Piper 和 Kokoro 都只使用固定的预训练声音,都不支持声音克隆。支持克隆的替代方案及其许可证,请参考 PromptQuorum 的 [XTTS v2 评测](/zh/power-local-llm/xtts-v2-review)(非商业许可证)或 [本地 TTS 许可证指南](/zh/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts)。',
          '**以下情况两者都不选,改为参考 ElevenLabs 对比:** 你需要许可证明确的商业级声音克隆,且不想自行托管。请参考 PromptQuorum 的 [ElevenLabs 与本地 TTS](/zh/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) 对比。',
        ],
      },
      limitations: {
        id: 'limitations',
        title: '两者都不适合的场景',
        content: [
          'Piper 和 Kokoro 都是固定声音、不支持克隆的 TTS 引擎。对以下场景,两者都不是合适的工具:',
        ],
        items: [
          '**从样本片段克隆特定人物的声音。** 两款引擎都只提供预训练声音——两者都没有从简短参考录音生成一个从未听过的新声音的机制。请改为参考 [XTTS v2](/zh/power-local-llm/xtts-v2-review),并注意其非商业许可证。',
          '**富有情感表现力的非语音音频(笑声、叹息、环境音)。** 两款引擎都只合成语音,并不涉及像 [Bark](/zh/power-local-llm/bark-tts-review) 这类模型所面向的更广泛的表现性音频范围。',
          '**根据参考音频进行零样本风格迁移。** Piper 和 Kokoro 不提供该功能。PromptQuorum 的 [StyleTTS 2 评测](/zh/power-local-llm/styletts-2-review)介绍了一款架构与 Kokoro 相关、可通过 LibriTTS 检查点实现该功能的模型。',
          '**在修改 Piper 自身源代码的闭源产品中使用 GPL-3.0 代码库。** 如果你的部署计划涉及分叉或静态链接修改过的 Piper 源代码到闭源二进制文件中,Piper 现行的 GPL-3.0-or-later 许可证会构成实质性限制——Kokoro 的 Apache-2.0 许可证没有这一限制。',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '替代方案',
        itemHeadings: true,
        columns: ['工具', '最适合', '许可证'],
        rows: [
          { '工具': '[XTTS v2](/zh/power-local-llm/xtts-v2-review)', '最适合': '从 6 秒参考音频克隆声音', '许可证': 'CPML(非商业)' },
          { '工具': '[Coqui TTS 工具包](/zh/power-local-llm/coqui-tts-review)', '最适合': '运行 XTTS v2 及其他模型的软件', '许可证': 'MPL-2.0(仅工具包)' },
          { '工具': '[Bark](/zh/power-local-llm/bark-tts-review)', '最适合': '富有表现力的非语音音频——笑声、叹息、环境音', '许可证': 'MIT' },
          { '工具': '[StyleTTS 2](/zh/power-local-llm/styletts-2-review)', '最适合': '英语旁白;基于参考音频的零样本风格迁移', '许可证': 'MIT' },
          { '工具': '[ElevenLabs](https://elevenlabs.io)', '最适合': '带商业声音克隆的托管云端 API', '许可证': '专有(付费云端 API)' },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: 'Piper 和 Kokoro TTS 的主要区别是什么?', a: 'Piper 是一款轻量、完全本地的神经网络 TTS 引擎,针对速度和最低资源占用做了优化——可在包括树莓派在内的纯 CPU 硬件上实时运行。Kokoro 是一款 8200 万参数的开放权重模型,能生成明显更自然的音频,代价是需要多一点计算能力,但仍可在 CPU 或一般 GPU 上运行。' },
          { q: 'Piper 和 Kokoro,哪个听起来更自然?', a: '在社区听感对比中,Kokoro 被广泛认为比 Piper 更自然。PromptQuorum 未能找到一份权威、经独立验证、直接对比两款引擎的单一数值基准测试——因此请把这视为一种定性的、被广泛报告的社区印象,而非经过测量的分数。' },
          { q: 'Piper 或 Kokoro 支持声音克隆吗?', a: '不支持。两款引擎都只提供一组固定的预训练声音供你选择——都不能从简短的参考音频样本克隆出新声音。如需声音克隆,请参考 PromptQuorum 的 XTTS v2 评测,并注意其非商业许可证。' },
          { q: '我可以在没有 GPU 的情况下运行 Kokoro 吗?', a: '可以。拥有 8200 万参数的 Kokoro 可在 CPU 上运行,不过一般水平的 GPU 能加快合成速度。它不像许多更大的 TTS 或声音克隆模型那样需要 GPU 硬件。' },
          { q: 'Piper 可以在树莓派上运行吗?', a: '可以——在树莓派上进行纯 CPU 实时合成是 Piper 的主要设计目标之一,它也是 Home Assistant 语音管线中默认的本地文本转语音引擎,而该管线经常运行在树莓派硬件上。' },
          { q: 'Kokoro 使用什么许可证?', a: 'Kokoro 采用 Apache-2.0 许可证,这是一种没有 copyleft 义务的宽松许可证,已在其 Hugging Face 模型卡中确认。它可以用于闭源商业产品,而无需公开你自己的源代码,但须遵守该许可证标准的署名和专利授权条款。' },
          { q: 'Piper 使用什么许可证?', a: 'Piper 目前积极维护的仓库(OHF-Voice/piper1-gpl)采用 GPL-3.0-or-later 许可证。原始的、现已归档的 rhasspy/piper 仓库采用 MIT 许可证。当你分发 Piper 本身(无论是否修改)时,GPL-3.0 会附加条件,例如提供源代码;仅供自己使用不会触发这些条件。它对你自己应用的影响范围取决于链接方式,发布前请咨询法律意见。' },
          { q: 'Piper 和 Kokoro 由谁维护?', a: 'Piper 最初由 Michael Hansen 在 Rhasspy 语音助手项目中创建;目前的积极开发由 Home Assistant 背后的非营利组织 Open Home Foundation 维护。Kokoro 由化名 hexgrad 的开发者发布,并通过 Hugging Face 分发。' },
          { q: 'Piper 和 Kokoro 支持多少种语言?', a: '根据其 Hugging Face 模型卡,Kokoro 内置的 54 种声音涵盖 8 个语言/口音组,包括美式和英式英语、西班牙语、法语、印地语、意大利语、日语、巴西葡萄牙语和普通话。Piper 的声音库更大、也更分散——数十种语言和地区变体由不同社区成员贡献,各声音质量参差不齐。' },
          { q: "Piper的最新版本是什么？", a: "GitHub 上的最新版本是 2026 年 12 月 11 日发布的 [Piper 1.9.1](https://github.com/OHF-Voice/piper1-gpl/releases/tag/v1.9.1)。1.9 系列将 Python 包更名为 piper_tts。PromptQuorum 未测试此版本。" },
          { q: "如何在 Python 中用 Kokoro 做文本转语音？", a: "在 Python 3.10 至 3.12 中执行 pip install kokoro soundfile,并安装 espeak-ng(Kokoro 在英语的兜底处理和部分其他语言中会用到)。用语言代码创建 KPipeline,传入文本和语音名称,再把返回的每一段保存为 24 kHz 音频。[Kokoro README](https://github.com/hexgrad/kokoro)还介绍了语速设置、长文本的分割模式、附加包 misaki[ja] 和 misaki[zh],以及用于 Apple Silicon GPU 的回退变量。" },
          { q: "Piper 和 Kokoro 支持中文、德语或韩语吗？", a: "Kokoro 的[语音列表](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md)包含美式和英式英语、日语、普通话(需安装 misaki[zh])、西班牙语、法语(1 个语音)、印地语、意大利语和巴西葡萄牙语,没有德语和韩语。Piper 的[语音目录](https://huggingface.co/rhasspy/piper-voices/tree/main)包含普通话、德语和韩语。各语音许可证不同,商用前请查看 MODEL_CARD。" },
          { q: "Piper 和 Kokoro 有哪些替代方案？", a: "需要用短样本克隆声音可选 XTTS v2(模型许可证为非商业);需要笑声等非语言声音可选 Bark;需要用英语参考音频做风格迁移可选 StyleTTS 2;如果想用付费云端 API 而不是本地 AI,可选 ElevenLabs。上方的替代方案表附有链接。" },
          { q: "Kokoro 是 LLM 吗？", a: "不是。Kokoro 是文本转语音模型,只把文字变成音频,不生成回答。要搭建语音助手,需要搭配负责撰写回复的本地 LLM 和负责识别麦克风输入的语音转文字模型。" },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'Piper 和 Kokoro 争夺的并不是完全相同的用途。当约束条件是硬件时——树莓派、嵌入式设备,或必须仅凭 CPU 就能即时响应的语音助手——Piper 是正确选择,而且只要你不再分发修改过的 Piper 源代码,其 GPL-3.0-or-later 许可证允许商业使用,但分发 Piper 本身时有相应条件。当约束条件是音质时,Kokoro 是正确选择:以 8200 万参数而言它依然体量小、对 CPU 友好,但社区听感对比一致认为它比 Piper 更自然,而且其 Apache-2.0 许可证完全没有 copyleft 限制。两款工具都不能从样本片段克隆声音——如果这才是你的真实需求,那么这篇对比文章给不了答案;请改为参考 PromptQuorum 的 [XTTS v2 评测](/zh/power-local-llm/xtts-v2-review),或参考托管商业方案的 [ElevenLabs 对比](/zh/power-local-llm/elevenlabs-vs-local-tts-piper-xtts)。如果拿不准,先从 Piper 开始,它安装最顺畅、结果最快,若输出质量达不到你的标准,再转向 Kokoro。另外,每个 Piper 语音都有自己的许可证,部分语音不允许商业使用。',
      },
      sources: {
        id: 'sources',
        title: '信息来源',
        items: [
          '[Hugging Face 上的 Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) —— 模型卡:参数、架构、许可证、声音和发布日期。',
          '[GitHub 上的 hexgrad/kokoro](https://github.com/hexgrad/kokoro) —— Kokoro 管线源代码及 API 文档。',
          '[GitHub 上的 OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) —— 目前积极维护的 Piper 仓库,及其许可证和文档。',
          '[GitHub 上的 rhasspy/piper](https://github.com/rhasspy/piper) —— 原始的、现已归档的 MIT 许可仓库。',
          '[Piper TTS 评测](/zh/power-local-llm/piper-tts-review) —— PromptQuorum 对 Piper 的专门评测,包括其 2025 年重新授权许可证的历史。',
          '[Hugging Face 上的 piper-voices](https://huggingface.co/rhasspy/piper-voices/tree/main):语音文件及每个语音 MODEL_CARD 中的许可证。',
          '[Kokoro VOICES.md](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md):按语言列出的语音。',
          '[PyPI 上的 kokoro](https://pypi.org/project/kokoro/):软件包版本和支持的 Python 版本。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Piper TTS 评测](/zh/power-local-llm/piper-tts-review) —— Piper 的完整评测,包括其历史与许可证变更。',
          '[XTTS v2 评测](/zh/power-local-llm/xtts-v2-review) —— 面向真正需要声音克隆的读者,Piper 和 Kokoro 都不支持这一点。',
          '[本地 TTS 与声音克隆许可证:Piper、XTTS v2、F5-TTS 和 Coqui](/zh/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) —— 覆盖所有主流本地 TTS 引擎的许可证深度解析。',
          '[ElevenLabs vs Piper vs XTTS v2](/zh/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) —— 面向正在权衡是否自行托管的读者的云端对比本地方案。',
          '[StyleTTS 2 评测](/zh/power-local-llm/styletts-2-review) —— 一款相关的高质量的 TTS 模型,底层架构与 Kokoro 相当。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper vs Kokoro TTS(2026):该用哪个本地语音引擎?',
      description:
        'Piper 与 Kokoro TTS 对比:Piper 更快更轻量(可在树莓派上运行,无需 GPU);Kokoro(8200 万参数)听起来更自然。许可证、安装命令,以及如何选择。',
      url: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts',
      inLanguage: 'zh',
      datePublished: '2026-09-11',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '正在评估本地、自托管文本转语音引擎的开发者' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Kokoro' },
        { '@type': 'Thing', name: '文本转语音' },
        { '@type': 'Thing', name: '本地TTS' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper vs Kokoro TTS(2026)', item: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
      ],
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-kokoro-tts-hero-pt.webp',
    title: 'Piper vs Kokoro TTS (2026): Qual Mecanismo de Voz Local Usar?',
    seoTitle: 'Piper vs Kokoro TTS (2026): Qual Usar?',
    intro:
      'Piper e Kokoro são dois mecanismos de texto para voz (TTS) de peso aberto e totalmente locais que resolvem problemas diferentes: o Piper, criado originalmente dentro do projeto de assistente de voz [Rhasspy](https://github.com/rhasspy) e hoje mantido pela [Open Home Foundation](https://www.openhomefoundation.org/) em [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), é a opção mais rápida e mais leve em recursos das duas, rodando tranquilamente em um Raspberry Pi sem GPU. O [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), um modelo de 82 milhões de parâmetros lançado pelo desenvolvedor pseudônimo hexgrad, troca parte dessa eficiência bruta por um áudio perceptivelmente mais natural, em um modelo que ainda é pequeno o suficiente para rodar em CPU. Nenhum dos dois clona vozes a partir de uma amostra de áudio curta — ambos oferecem um conjunto fixo de vozes pré-treinadas. Esta comparação cobre comandos de instalação reais, licenças atuais, requisitos de hardware e qual escolher para cada uso.',
    metaDescription:
      'Piper vs Kokoro TTS comparados: o Piper é mais rápido e leve (roda em Raspberry Pi, sem GPU); o Kokoro (82M parâmetros) soa mais natural. Licença, comandos de instalação e qual escolher.',
    twitterDescription:
      'Piper vs Kokoro TTS 2026: o Piper vence em velocidade e uso de recursos, rodando em um Raspberry Pi sem GPU. O Kokoro, um modelo de 82M parâmetros, soa perceptivelmente mais natural. Comandos reais, licenças atuais e uma escolha honesta para cada caso de uso.',
    audience:
      'Desenvolvedores que constroem assistentes de voz offline, ferramentas de acessibilidade ou fluxos de narração/audiolivro e que precisam escolher um mecanismo TTS local e autogerenciado entendendo a real relação entre velocidade e qualidade de voz.',
    readTime: '11 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Kokoro TTS',
    targetKeywords: [
      'piper vs kokoro tts',
      'piper tts vs kokoro',
      'kokoro tts',
      'piper tts',
      'melhor mecanismo tts local',
      'kokoro 82m',
      'comparação texto para voz local',
      'tts offline raspberry pi',
    ],
    current_models_mentioned: ['Piper', 'Kokoro-82M'],
    current_hardware_mentioned: ['Raspberry Pi', 'CPU', 'NVIDIA GPU'],
    leadAnswerBlock:
      '**Use o Piper se precisar, das duas opções, do mecanismo de texto para voz local mais rápido e mais leve em recursos — ele roda em tempo real em um Raspberry Pi sem GPU. Use o Kokoro se a qualidade de voz importar mais do que a velocidade pura — seu modelo de 82 milhões de parâmetros produz áudio perceptivelmente mais natural mesmo rodando em CPU.** O Piper tem licença GPL-3.0-or-later (seu repositório original arquivado era MIT); o Kokoro tem licença Apache-2.0. Nenhum dos dois clona vozes a partir de um clipe de amostra — ambos oferecem um conjunto fixo de vozes pré-treinadas. Para clonagem de voz, consulte a [análise do XTTS v2](/pt/power-local-llm/xtts-v2-review) da PromptQuorum. Cada voz do Piper também tem sua própria licença, e algumas excluem o uso comercial.',
    quickAnswerTop: {
      pt: {
        question: 'Piper vs Kokoro TTS: qual mecanismo de voz local usar?',
        answer:
          'Escolha o Piper se sua prioridade é velocidade e uso mínimo de recursos: é um mecanismo TTS neural leve e totalmente local, criado originalmente dentro do projeto de assistente de voz Rhasspy e hoje mantido pela Open Home Foundation, que roda em tempo real em hardware somente CPU, incluindo um Raspberry Pi. Escolha o Kokoro se sua prioridade é a qualidade de voz: é um modelo de peso aberto com 82 milhões de parâmetros do desenvolvedor hexgrad, amplamente relatado como mais natural do que o Piper em comparações de escuta da comunidade, mesmo sendo pequeno o suficiente para rodar em uma CPU ou GPU modesta. Ambos oferecem um conjunto fixo de vozes pré-treinadas — nenhum dos dois realiza clonagem de voz zero-shot em tempo real a partir de uma amostra de áudio curta. O Piper tem licença GPL-3.0-or-later (o repositório original rhasspy/piper, hoje arquivado, era MIT); o Kokoro tem licença Apache-2.0, uma licença permissiva sem obrigações de copyleft. Se você precisa de clonagem de voz em vez de uma voz pré-treinada, nenhuma das duas ferramentas faz isso — veja o XTTS v2. Cada voz do Piper também tem sua própria licença, e algumas excluem o uso comercial.',
        bullets: [
          'Piper: originado no ecossistema de assistentes de voz Rhasspy/Home Assistant, hoje mantido pela Open Home Foundation; baseado em ONNX Runtime; roda em um Raspberry Pi sem GPU.',
          'Kokoro: um modelo de peso aberto com 82 milhões de parâmetros por hexgrad, arquitetura derivada de StyleTTS2 e ISTFTNet, licença Apache-2.0.',
          'Qualidade: comparações de escuta da comunidade descrevem amplamente o Kokoro como mais natural do que o Piper; o Piper é amplamente descrito como mais rápido e um pouco mais robótico para seu tamanho.',
          'Velocidade e uso de recursos: o Piper é a opção mais leve e rápida, projetada para síntese em tempo real somente em CPU em hardware limitado.',
          'Clonagem de voz: nenhum dos dois mecanismos clona uma voz a partir de um clipe de referência curto — ambos usam conjuntos fixos de vozes pré-treinadas.',
          'Licença: o Piper é GPL-3.0-or-later (repositório atual); o Kokoro é Apache-2.0 (permissiva, sem copyleft). Cada voz do Piper também tem sua própria licença, e algumas excluem o uso comercial.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que cada mecanismo realmente é', anchor: 'what-each-is' },
      { label: 'Piper vs Kokoro: comparação lado a lado', anchor: 'comparison' },
      { label: 'Exemplos reais de uso', anchor: 'usage-examples' },
      { label: 'Licença e custo', anchor: 'license-cost' },
      { label: 'Quem deve usar qual', anchor: 'who-should-use' },
      { label: 'Para o que nenhum dos dois serve', anchor: 'limitations' },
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
            text: 'O Piper é o mecanismo de texto para voz local mais rápido e leve, que roda em um Raspberry Pi sem GPU (licença GPL-3.0-or-later), enquanto o Kokoro é um modelo de peso aberto com 82 milhões de parâmetros (Apache-2.0) que troca um pouco de velocidade por áudio perceptivelmente mais natural; nenhum dos dois clona vozes a partir de uma amostra.',
          },
          {
            type: 'plain-terms',
            text: 'Ambos transformam texto em áudio falado inteiramente no seu próprio computador, sem chamada a uma API na nuvem. O Piper é menor e mais rápido, por isso funciona em hardware barato como um Raspberry Pi, mas soa um pouco mais robótico. O Kokoro é um modelo um pouco maior que soa perceptivelmente mais humano, ao custo de precisar de um pouco mais de poder de processamento.',
          },
        ],
        items: [
          'Piper: originado no ecossistema Rhasspy/Home Assistant, hoje mantido pela Open Home Foundation; baseado em ONNX Runtime; roda tranquilamente em um Raspberry Pi sem GPU.',
          'Kokoro: um modelo de 82 milhões de parâmetros por hexgrad, derivado de StyleTTS2 e ISTFTNet, licença Apache-2.0; roda bem em CPU ou GPU modesta.',
          'Nenhum dos dois mecanismos realiza clonagem de voz zero-shot; ambos oferecem conjuntos fixos de vozes pré-treinadas.',
          'Licença do Piper: GPL-3.0-or-later (repositório atual); o repositório original arquivado era MIT. Licença do Kokoro: Apache-2.0. Cada voz do Piper também tem sua própria licença, e algumas excluem o uso comercial.',
          'O Piper vence em velocidade pura e uso mínimo de recursos; o Kokoro é amplamente descrito como mais natural em comparações de escuta da comunidade.',
          'Use o Piper para dispositivos embarcados/de borda e assistentes de voz; use o Kokoro quando a qualidade de áudio importar mais do que caber no menor hardware possível.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Manutenção do Kokoro: o último commit do [repositório hexgrad/kokoro](https://github.com/hexgrad/kokoro) é de 6 de agosto de 2025 e o último [pacote no PyPI](https://pypi.org/project/kokoro/) é a versão 0.9.4, de 5 de abril de 2025. Sem atualização há mais de 3 meses, o código pode não estar mais sendo mantido: verifique se ele instala e roda no seu sistema antes de depender dele. A versão mais recente do Piper, 1.9.1, é de 11 de dezembro de 2026.',
          },
          {
            type: 'note',
            text: 'Nem o Piper nem o Kokoro clonam uma voz a partir de um trecho curto. Para isso, veja a [análise do XTTS v2](/pt/power-local-llm/xtts-v2-review) da PromptQuorum e observe que a licença do modelo XTTS v2 é não comercial.',
          },
        ],
      },
      whatEachIs: {
        id: 'what-each-is',
        title: 'O que cada mecanismo realmente é',
        content: [
          'Piper e Kokoro resolvem o mesmo problema básico — transformar texto em áudio falado em hardware local, sem enviar seu texto a uma API na nuvem —, mas vêm de linhagens diferentes e fazem trocas diferentes entre tamanho e qualidade.',
        ],
        items: [
          '**O Piper** é um mecanismo de texto para voz neural, criado originalmente por Michael Hansen dentro do [Rhasspy](https://github.com/rhasspy), um kit de ferramentas open source para assistentes de voz offline. Ele converte texto em fonemas com o [espeak-ng](https://github.com/espeak-ng/espeak-ng) e depois sintetiza uma forma de onda a partir desses fonemas usando um modelo no estilo VITS exportado para o [ONNX Runtime](https://onnxruntime.ai/) para inferência rápida, inclusive em hardware somente CPU. Tornou-se o mecanismo TTS local padrão no pipeline de voz do [Home Assistant](https://www.home-assistant.io/) e hoje é mantido pela [Open Home Foundation](https://www.openhomefoundation.org/) em [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl). A PromptQuorum cobre o assunto em detalhes em uma [análise dedicada ao Piper](/pt/power-local-llm/piper-tts-review).',
          '**O Kokoro** é um modelo TTS de peso aberto com 82 milhões de parâmetros, lançado no [Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) pelo desenvolvedor conhecido como hexgrad. Sua arquitetura é baseada no [StyleTTS 2](https://github.com/yl4579/StyleTTS2) com um vocoder ISTFTNet, em um design apenas de decodificador sem etapa de difusão — um pipeline menor e mais simples do que muitos modelos TTS com maior número de parâmetros. Segundo seu model card no Hugging Face, foi treinado com algumas centenas de horas de áudio de licença permissiva ou de domínio público, e a versão 1.0 foi lançada em 27 de janeiro de 2025.',
          '**Nenhum dos dois modelos clona uma voz a partir de um clipe de referência curto.** Piper e Kokoro oferecem cada um um conjunto fixo de vozes pré-treinadas entre as quais você escolhe — uma capacidade fundamentalmente diferente de um modelo de clonagem de voz como o [XTTS v2](/pt/power-local-llm/xtts-v2-review), que sintetiza fala em uma nova voz a partir de 6 segundos de áudio de amostra, ainda que sob licença não comercial.',
          '**Os dois sintetizam a fala no seu próprio hardware.** Nenhum precisa de uma API na nuvem para transformar texto em áudio. O pacote e os arquivos de modelo ou de voz são baixados da internet na instalação, e o que mais sua aplicação fizer com o texto é outra questão.',
        ],
        note: 'As 54 vozes integradas do Kokoro, segundo seu model card no Hugging Face, abrangem 8 grupos de idiomas/sotaques, incluindo inglês americano e britânico, espanhol, francês, hindi, italiano, japonês, português brasileiro e chinês mandarim. O catálogo de vozes do Piper é maior e mais fragmentado — dezenas de idiomas e variantes regionais, contribuídas por diferentes membros da comunidade com qualidade variável, distribuídas por meio de um [repositório compartilhado no Hugging Face](https://huggingface.co/rhasspy/piper-voices/tree/main).',
      },
      comparison: {
        id: 'comparison',
        title: 'Piper vs Kokoro: comparação lado a lado',
        content: [
          '**O Piper vence em velocidade e mínimo uso de hardware; o Kokoro vence em qualidade de áudio percebida.** A tabela abaixo resume as trocas reais — trate a linha "Qualidade de voz" como uma impressão qualitativa e amplamente relatada pela comunidade, não como uma pontuação de benchmark específica, já que a PromptQuorum não conseguiu localizar um único benchmark numérico e confiável que compare os dois diretamente.',
        ],
        itemHeadings: true,
        columns: ['Fator', 'Piper', 'Kokoro'],
        rows: [
          { 'Fator': 'Origem / mantenedor', 'Piper': 'Projeto Rhasspy → Open Home Foundation', 'Kokoro': 'Desenvolvedor independente (hexgrad)' },
          { 'Fator': 'Número de parâmetros', 'Piper': 'Nenhum número único divulgado (estilo VITS, modelos por voz)', 'Kokoro': '82 milhões de parâmetros' },
          { 'Fator': 'Arquitetura', 'Piper': 'Estilo VITS, ONNX Runtime', 'Kokoro': 'StyleTTS 2 + ISTFTNet, apenas decodificador' },
          { 'Fator': 'Licença', 'Piper': 'GPL-3.0-or-later; licenças de voz variam', 'Kokoro': 'Apache-2.0' },
          { 'Fator': 'Requisitos de hardware', 'Piper': 'Somente CPU, tempo real em um Raspberry Pi', 'Kokoro': 'CPU ou GPU modesta' },
          { 'Fator': 'Qualidade de voz (relatos da comunidade)', 'Piper': 'Rápido, bom para seu tamanho, mais robótico', 'Kokoro': 'Amplamente descrito como mais natural / expressivo' },
          { 'Fator': 'Clonagem de voz', 'Piper': 'Não — vozes pré-treinadas fixas', 'Kokoro': 'Não — vozes pré-treinadas fixas' },
          { 'Fator': 'Instalação', 'Piper': '`pip install piper-tts`', 'Kokoro': '`pip install kokoro`' },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Exemplos reais de uso',
        content: [
          'Esses comandos usam o padrão de instalação e API documentado por cada projeto. Verifique a documentação atual no GitHub/Hugging Face de cada projeto antes de implantar, já que flags de CLI e nomes de pacotes podem mudar entre versões.',
        ],
        codeBlock: `# ── Piper: instalação e síntese ────────────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-lessac-medium
python3 -m piper_tts -m en_US-lessac-medium -f test.wav -- "This is a test."

# API Python do Piper
import wave
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-lessac-medium.onnx")
with wave.open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Fast, local speech synthesis.", wav_file)

# ── Kokoro: instalação e síntese ───────────────────────────────
pip install kokoro soundfile

# API Python do Kokoro (conforme hexgrad/Kokoro-82M no Hugging Face)
from kokoro import KPipeline
import soundfile as sf

pipeline = KPipeline(lang_code="a")  # "a" = inglês americano
generator = pipeline(
    "Kokoro produces noticeably natural-sounding speech from a small model.",
    voice="af_heart",
)
for i, (gs, ps, audio) in enumerate(generator):
    sf.write(f"output_{i}.wav", audio, 24000)`,
        codeLanguage: 'python',
        note: 'A CLI e a API Python do Piper estão documentadas em docs/CLI.md e docs/API_PYTHON.md no repositório do projeto no GitHub. A API do pipeline do Kokoro, os nomes das vozes e os códigos de idioma estão documentados em seu [model card no Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) — verifique a versão atual antes de implantar, já que a API mudou entre versões do Kokoro. Desde o Piper 1.9.0, o pacote Python se chama `piper_tts`; `import piper` e `python3 -m piper` ainda funcionam, mas estão obsoletos e serão removidos na 2.0. O Kokoro 0.9.4 exige Python 3.10 a 3.12.',
        items: [
          '**O Piper inicia mais rápido.** Seus modelos ONNX por voz carregam rapidamente e a síntese é quase instantânea em CPU, motivo pelo qual é a escolha comum para assistentes de voz interativos em hardware limitado.',
          '**O pipeline do Kokoro agrupa a síntese em blocos** (a tupla `gs`/`ps`/`audio` acima), algo bom de saber antes de presumir que uma única chamada retorna um buffer de áudio contínuo para textos longos.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'Licença e custo',
        content: [
          '**O repositório ativamente mantido do Piper, [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), tem licença GPL-3.0-or-later.** Essa é uma mudança em relação ao repositório original [rhasspy/piper](https://github.com/rhasspy/piper), que era licenciado sob MIT antes de ser arquivado (tornado somente leitura) em 6 de outubro de 2025, e continua disponível sob essa licença MIT, mas sem manutenção. A GPL-3.0 é uma licença copyleft: você pode usar o Piper gratuitamente, inclusive comercialmente, para gerar fala, mas se distribuir uma versão modificada do próprio código-fonte do Piper, deve publicar essa modificação sob os mesmos termos da GPL-3.0. Usar o Piper como ferramenta externa não modificada (sua CLI, seu pacote Python, ou um servidor web chamado como processo separado) geralmente não coloca o restante da sua aplicação sob a GPL, mas o limite exato depende de quão estreitamente seu código está vinculado ao código do Piper — isso não é aconselhamento jurídico; consulte um advogado para sua implantação específica.',
          '**A licença GPL-3.0 cobre o software Piper, não todas as vozes.** Cada voz do [repositório piper-voices](https://huggingface.co/rhasspy/piper-voices/tree/main) tem um MODEL_CARD que informa a licença do conjunto de dados. Exemplos: `de_DE-thorsten` indica CC0 e `fr_FR-siwis` CC BY 4.0, enquanto `en_US-ryan`, `ko_KR-kss` e `ja_JP-hi_fi_captain` indicam CC BY-NC-SA 4.0 (não comercial), e `en_GB-alan` informa que não está licenciada para uso comercial. A voz `en_US-lessac`, usada nos comandos acima, aponta para uma licença de pesquisa do seu conjunto de dados. A [documentação do projeto](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md) avisa que algumas vozes podem ter licenças restritivas e pede que você as revise. Isto não é aconselhamento jurídico.',
          '**O Kokoro tem licença Apache-2.0**, confirmada em seu [model card no Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M). A Apache-2.0 é uma licença permissiva sem obrigações de copyleft — você pode usar, modificar e redistribuir o Kokoro, inclusive em produtos comerciais de código fechado, sem ser obrigado a publicar seu próprio código-fonte, sujeito aos termos padrão de atribuição e concessão de patente da licença.',
          '**Nenhum dos dois mecanismos tem camada paga, assinatura ou taxa de licença.** Os únicos custos são o hardware em que você os executa e seu próprio tempo de desenvolvimento. Se você quer, em vez disso, uma API TTS em nuvem gerenciada e paga com clonagem de voz comercial, veja a [comparação ElevenLabs vs TTS local](/pt/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) da PromptQuorum.',
        ],
        faqs: [
          { q: 'O Kokoro TTS é gratuito para uso comercial?', a: 'Sim. O Kokoro tem licença Apache-2.0, uma licença permissiva sem obrigações de copyleft, então pode ser usado em produtos comerciais de código fechado sem a necessidade de publicar seu próprio código-fonte, sujeito aos termos padrão de atribuição e concessão de patente da licença. Isso não é aconselhamento jurídico — leia a licença Apache-2.0 você mesmo antes de uma implantação comercial.' },
          { q: 'O Piper é gratuito para uso comercial?', a: 'O software pode ser usado comercialmente sob a GPL-3.0-or-later, que impõe condições principalmente quando você distribui o próprio Piper ou uma versão modificada. A voz é outra questão: algumas, por exemplo `en_US-ryan` ou `ko_KR-kss`, indicam licença não comercial no MODEL_CARD. Leia a ficha da voz que pretende usar. Isto não é aconselhamento jurídico.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quem deve usar qual',
        content: [
          '**Escolha o Piper para dispositivos embarcados, assistentes de voz e qualquer implantação em que os ciclos de CPU ou a memória sejam fortemente limitados.** Escolha o Kokoro quando a qualidade de áudio for a prioridade e você tiver pelo menos um orçamento modesto de CPU ou GPU para investir nisso.',
        ],
        items: [
          '**Escolha o Piper se:** você está rodando em um Raspberry Pi ou dispositivo similarmente limitado, precisa da menor latência possível até o primeiro áudio, ou está integrando com o pipeline de voz do [Home Assistant](https://www.home-assistant.io/), onde o Piper é o mecanismo TTS local padrão.',
          '**Escolha o Kokoro se:** você está produzindo audiolivros, narrações, ou qualquer conteúdo em que os ouvintes notariam fala robótica, e você tem margem de CPU ou GPU além do mínimo absoluto.',
          '**Não escolha nenhum dos dois, e veja o XTTS v2 em vez disso, se:** você precisa clonar a voz de uma pessoa específica a partir de um clipe de referência curto — tanto o Piper quanto o Kokoro usam apenas vozes pré-treinadas fixas, e nenhum dos dois realiza clonagem de voz. Veja a [análise do XTTS v2](/pt/power-local-llm/xtts-v2-review) da PromptQuorum (licença não comercial) ou o [guia de licenças de TTS local](/pt/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) para alternativas com clonagem e suas licenças.',
          '**Não escolha nenhum dos dois, e veja a comparação com o ElevenLabs em vez disso, se:** você precisa de clonagem de voz de nível comercial com licença paga clara e não quer autogerenciar a hospedagem. Veja a comparação [ElevenLabs vs TTS local](/pt/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) da PromptQuorum.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Para o que nenhum dos dois serve',
        content: [
          'Piper e Kokoro são ambos mecanismos TTS de voz fixa, sem clonagem. Nenhum dos dois é a ferramenta certa para as seguintes situações:',
        ],
        items: [
          '**Clonar a voz de uma pessoa específica a partir de um clipe de amostra.** Ambos os mecanismos oferecem apenas vozes pré-treinadas — não há mecanismo em nenhum dos dois para gerar fala em uma voz nova, nunca ouvida antes, a partir de uma gravação de referência curta. Veja o [XTTS v2](/pt/power-local-llm/xtts-v2-review) em vez disso, observando sua licença não comercial.',
          '**Áudio expressivo e emocional, não vocal (risadas, suspiros, som ambiente).** Ambos os mecanismos sintetizam fala, não a gama mais ampla de áudio expressivo que um modelo como o [Bark](/pt/power-local-llm/bark-tts-review) visa.',
          '**Transferência de estilo zero-shot a partir de um trecho de referência.** O Piper e o Kokoro não oferecem isso. A [análise do StyleTTS 2](/pt/power-local-llm/styletts-2-review) da PromptQuorum trata de um modelo de arquitetura relacionada ao Kokoro que oferece esse recurso com o checkpoint LibriTTS.',
          '**Uma base de código GPL-3.0 dentro de um produto de código fechado que modifica o próprio código-fonte do Piper.** Se seu plano de implantação envolve fazer fork ou vincular estaticamente código-fonte modificado do Piper em um binário de código fechado, a licença GPL-3.0-or-later atual do Piper é uma restrição real — a licença Apache-2.0 do Kokoro não tem essa restrição.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativas',
        itemHeadings: true,
        columns: ['Ferramenta', 'Melhor para', 'Licença'],
        rows: [
          { 'Ferramenta': '[XTTS v2](/pt/power-local-llm/xtts-v2-review)', 'Melhor para': 'Clonagem de voz a partir de 6 segundos de áudio de referência', 'Licença': 'CPML (não comercial)' },
          { 'Ferramenta': '[Kit de ferramentas Coqui TTS](/pt/power-local-llm/coqui-tts-review)', 'Melhor para': 'O software que executa o XTTS v2 e outros modelos', 'Licença': 'MPL-2.0 (somente o kit)' },
          { 'Ferramenta': '[Bark](/pt/power-local-llm/bark-tts-review)', 'Melhor para': 'Áudio expressivo, não vocal — risadas, suspiros, som ambiente', 'Licença': 'MIT' },
          { 'Ferramenta': '[StyleTTS 2](/pt/power-local-llm/styletts-2-review)', 'Melhor para': 'Narração em inglês; transferência de estilo zero-shot de um trecho', 'Licença': 'MIT' },
          { 'Ferramenta': '[ElevenLabs](https://elevenlabs.io)', 'Melhor para': 'API em nuvem gerenciada com clonagem de voz comercial', 'Licença': 'Proprietária (API em nuvem paga)' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Qual é a principal diferença entre o Piper e o Kokoro TTS?', a: 'O Piper é um mecanismo TTS neural leve e totalmente local, otimizado para velocidade e uso mínimo de recursos — roda em tempo real em hardware somente CPU, incluindo um Raspberry Pi. O Kokoro é um modelo de peso aberto com 82 milhões de parâmetros que produz áudio perceptivelmente mais natural, ao custo de precisar de um pouco mais de poder de processamento, embora ainda rode em CPU ou GPU modesta.' },
          { q: 'Qual soa mais natural, o Piper ou o Kokoro?', a: 'O Kokoro é amplamente relatado como mais natural do que o Piper em comparações de escuta da comunidade. A PromptQuorum não conseguiu localizar um único benchmark numérico confiável e verificado de forma independente comparando os dois mecanismos diretamente — trate isso, portanto, como uma impressão qualitativa e amplamente relatada pela comunidade, não como uma pontuação medida.' },
          { q: 'O Piper ou o Kokoro suportam clonagem de voz?', a: 'Não. Ambos os mecanismos oferecem um conjunto fixo de vozes pré-treinadas entre as quais você escolhe — nenhum dos dois clona uma nova voz a partir de uma amostra de áudio de referência curta. Para clonagem de voz, veja a análise do XTTS v2 da PromptQuorum, observando sua licença não comercial.' },
          { q: 'Posso rodar o Kokoro sem GPU?', a: 'Sim. Com 82 milhões de parâmetros, o Kokoro roda em CPU, embora uma GPU modesta acelere a síntese. Ele não exige hardware GPU como frequentemente exigem modelos TTS ou de clonagem de voz maiores.' },
          { q: 'O Piper pode rodar em um Raspberry Pi?', a: 'Sim — a síntese em tempo real, somente em CPU, em um Raspberry Pi é um dos principais objetivos de design do Piper, e ele é o mecanismo de texto para voz local padrão no pipeline de voz do Home Assistant, que frequentemente roda em hardware Raspberry Pi.' },
          { q: 'Qual licença o Kokoro usa?', a: 'O Kokoro tem licença Apache-2.0, uma licença permissiva sem obrigações de copyleft, confirmada em seu model card no Hugging Face. Pode ser usado em produtos comerciais de código fechado sem a necessidade de publicar seu próprio código-fonte, sujeito aos termos padrão de atribuição e concessão de patente da licença.' },
          { q: 'Qual licença o Piper usa?', a: 'O repositório ativamente mantido do Piper (OHF-Voice/piper1-gpl) tem licença GPL-3.0-or-later. O repositório original, rhasspy/piper, hoje arquivado, era licenciado sob MIT. A GPL-3.0 impõe condições quando você distribui o próprio Piper, modificado ou não, por exemplo disponibilizar o código-fonte; o uso próprio não as aciona. O quanto isso alcança sua aplicação depende de como ela se liga ao Piper, então consulte um advogado antes de distribuí-la.' },
          { q: 'Quem mantém o Piper e o Kokoro?', a: 'O Piper foi criado originalmente por Michael Hansen dentro do projeto de assistente de voz Rhasspy; o desenvolvimento ativo hoje é mantido pela Open Home Foundation, a organização sem fins lucrativos por trás do Home Assistant. O Kokoro foi lançado pelo desenvolvedor conhecido como hexgrad e é distribuído via Hugging Face.' },
          { q: 'Quantos idiomas o Piper e o Kokoro suportam?', a: 'As 54 vozes integradas do Kokoro, segundo seu model card no Hugging Face, abrangem 8 grupos de idiomas e sotaques, incluindo inglês americano e britânico, espanhol, francês, hindi, italiano, japonês, português brasileiro e chinês mandarim. O catálogo de vozes do Piper é maior e mais fragmentado — dezenas de idiomas e variantes regionais, contribuídas por diferentes membros da comunidade, com qualidade variável por voz.' },
          { q: "Qual é a versão mais recente do Piper?", a: "A versão mais recente no GitHub é o [Piper 1.9.1](https://github.com/OHF-Voice/piper1-gpl/releases/tag/v1.9.1), publicado em 11 de dezembro de 2026. A série 1.9 renomeou o pacote Python para piper_tts. A PromptQuorum não testou esta versão." },
          { q: "Como usar o Kokoro para texto para voz em Python?", a: "Instale com pip install kokoro soundfile em Python 3.10 a 3.12 e instale o espeak-ng, que o Kokoro usa como alternativa para o inglês e para outros idiomas. Crie um KPipeline com um código de idioma, passe o texto e o nome de uma voz e salve cada trecho retornado como áudio de 24 kHz. O [README do Kokoro](https://github.com/hexgrad/kokoro) também mostra um ajuste de velocidade, um padrão para dividir textos longos, os pacotes misaki[ja] e misaki[zh] e uma variável de fallback para GPUs Apple Silicon." },
          { q: "O Piper e o Kokoro têm vozes em português, alemão ou coreano?", a: "A [lista de vozes do Kokoro](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) inclui inglês americano e britânico, japonês, mandarim, espanhol, francês (uma voz), hindi, italiano e português do Brasil. Não há voz em alemão nem em coreano. O [catálogo do Piper](https://huggingface.co/rhasspy/piper-voices/tree/main) tem português do Brasil e de Portugal, além de alemão e coreano." },
          { q: "Quais são as alternativas ao Piper e ao Kokoro?", a: "Para clonar uma voz a partir de uma amostra curta, XTTS v2 (licença de modelo não comercial). Para risadas e outros sons não falados, Bark. Para transferir o estilo de um trecho em inglês, StyleTTS 2. Para uma API paga na nuvem em vez de IA local, ElevenLabs. A tabela de alternativas acima tem os links." },
          { q: "O Kokoro é um LLM?", a: "Não. O Kokoro é um modelo de texto para voz: transforma texto em áudio e não gera respostas. Para um assistente de voz, combine-o com um LLM local que escreve a resposta e um modelo de voz para texto para o microfone." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'Piper e Kokoro não competem exatamente pela mesma tarefa. O Piper é a escolha certa quando a restrição é o hardware — um Raspberry Pi, um dispositivo embarcado, um assistente de voz que precisa responder instantaneamente apenas com CPU — e sua licença GPL-3.0-or-later permite uso comercial, com condições se você distribuir o próprio Piper. O Kokoro é a escolha certa quando a restrição é a qualidade de áudio: com 82 milhões de parâmetros, ele continua pequeno e amigável à CPU, mas as comparações de escuta da comunidade o descrevem consistentemente como mais natural do que o Piper, e sua licença Apache-2.0 não tem nenhuma restrição de copyleft. Nenhuma das duas ferramentas clona uma voz a partir de um clipe de amostra — se essa for a necessidade real, esta comparação não é a resposta; veja a [análise do XTTS v2](/pt/power-local-llm/xtts-v2-review) da PromptQuorum, ou a [comparação com o ElevenLabs](/pt/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) para uma opção comercial gerenciada. Em caso de dúvida, comece com o Piper pela instalação mais simples e resultados mais rápidos, e mude para o Kokoro se a qualidade de saída não atender ao seu padrão. Cada voz do Piper também tem sua própria licença, e algumas excluem o uso comercial.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Kokoro-82M no Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) — o model card: parâmetros, arquitetura, licença, vozes e data de lançamento.',
          '[hexgrad/kokoro no GitHub](https://github.com/hexgrad/kokoro) — o código-fonte do pipeline do Kokoro e a documentação da API.',
          '[OHF-Voice/piper1-gpl no GitHub](https://github.com/OHF-Voice/piper1-gpl) — o repositório ativamente mantido do Piper, sua licença e documentação.',
          '[rhasspy/piper no GitHub](https://github.com/rhasspy/piper) — o repositório original, hoje arquivado, sob licença MIT.',
          '[Análise do Piper TTS](/pt/power-local-llm/piper-tts-review) — a análise dedicada da PromptQuorum sobre o Piper, incluindo seu histórico de relicenciamento em 2025.',
          '[piper-voices no Hugging Face](https://huggingface.co/rhasspy/piper-voices/tree/main): os arquivos de voz e a licença de cada uma no MODEL_CARD.',
          '[Kokoro VOICES.md](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md): vozes por idioma.',
          '[kokoro no PyPI](https://pypi.org/project/kokoro/): versão do pacote e versões de Python compatíveis.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Piper TTS](/pt/power-local-llm/piper-tts-review) — a análise completa do Piper, incluindo sua história e relicenciamento.',
          '[Análise do XTTS v2](/pt/power-local-llm/xtts-v2-review) — para leitores que realmente precisam de clonagem de voz, algo que nem o Piper nem o Kokoro fazem.',
          '[Licenças de TTS local e clonagem de voz: Piper, XTTS v2, F5-TTS e Coqui](/pt/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — a análise aprofundada de licenças entre todos os principais mecanismos TTS locais.',
          '[ElevenLabs vs Piper vs XTTS v2](/pt/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — a comparação entre nuvem e local para leitores decidindo se devem autogerenciar a hospedagem.',
          '[Análise do StyleTTS 2](/pt/power-local-llm/styletts-2-review) — um modelo TTS relacionado, de alta qualidade, com arquitetura subjacente comparável ao Kokoro.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper vs Kokoro TTS (2026): Qual Mecanismo de Voz Local Usar?',
      description:
        'Piper vs Kokoro TTS comparados: o Piper é mais rápido e leve (roda em Raspberry Pi, sem GPU); o Kokoro (82M parâmetros) soa mais natural. Licença, comandos de instalação e qual escolher.',
      url: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts',
      inLanguage: 'pt-BR',
      datePublished: '2026-09-11',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Desenvolvedores avaliando mecanismos de texto para voz locais e autogerenciados' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Kokoro' },
        { '@type': 'Thing', name: 'Texto para voz' },
        { '@type': 'Thing', name: 'TTS local' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper vs Kokoro TTS (2026)', item: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
      ],
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-kokoro-tts-hero-ar.webp',
    title: 'Piper مقابل Kokoro TTS (2026): أي محرك صوت محلي يجب أن تستخدم؟',
    seoTitle: 'Piper مقابل Kokoro TTS (2026): أيهما تستخدم؟',
    intro:
      'يُعد Piper و Kokoro محركَي تحويل نص إلى كلام (TTS) مفتوحَي الأوزان ويعملان محليًا بالكامل، ويحلّان مشكلتين مختلفتين: طُوِّر Piper في الأصل ضمن مشروع المساعد الصوتي [Rhasspy](https://github.com/rhasspy)، وتتولى صيانته حاليًا مؤسسة [Open Home Foundation](https://www.openhomefoundation.org/) عبر [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)، وهو الخيار الأسرع والأقل استهلاكًا للموارد من بين الاثنين، ويعمل بسلاسة على جهاز Raspberry Pi دون الحاجة إلى وحدة معالجة رسومات (GPU). أما [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M)، وهو نموذج بـ82 مليون معلمة أصدره المطوّر المجهول الهوية hexgrad، فيضحّي ببعض هذه الكفاءة الخام مقابل صوت أكثر طبيعية بشكل ملحوظ، مع الحفاظ على حجم صغير بما يكفي للعمل على المعالج (CPU) فقط. لا يستنسخ أي من المحركين الأصوات من عيّنة صوتية قصيرة — يقدّم كلاهما مجموعة ثابتة من الأصوات المدرَّبة مسبقًا. تتناول هذه المقارنة أوامر التثبيت الفعلية والتراخيص الحالية ومتطلبات الأجهزة وأيهما يناسب كل استخدام.',
    metaDescription:
      'مقارنة Piper و Kokoro TTS: Piper أسرع وأخف (يعمل على Raspberry Pi دون GPU)؛ يبدو Kokoro (82 مليون معلمة) أكثر طبيعية. الترخيص وأوامر التثبيت وأيهما تختار.',
    twitterDescription:
      'Piper مقابل Kokoro TTS 2026: يتفوق Piper في السرعة واستهلاك الموارد، ويعمل على Raspberry Pi دون GPU. يبدو Kokoro، النموذج بـ82 مليون معلمة، أكثر طبيعية بشكل ملحوظ. أوامر فعلية وتراخيص حالية واختيار صادق لكل حالة استخدام.',
    audience:
      'المطورون الذين يبنون مساعدات صوتية تعمل دون اتصال بالإنترنت، أو أدوات إتاحة الوصول، أو مسارات إنتاج الكتب الصوتية/السرد، ويحتاجون إلى اختيار محرك TTS محلي ومستضاف ذاتيًا مع فهم المفاضلة الفعلية بين السرعة وجودة الصوت.',
    readTime: '11 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper مقابل Kokoro TTS',
    targetKeywords: [
      'piper vs kokoro tts',
      'piper tts vs kokoro',
      'kokoro tts',
      'piper tts',
      'أفضل محرك tts محلي',
      'kokoro 82m',
      'مقارنة تحويل النص إلى كلام محليًا',
      'tts دون اتصال raspberry pi',
    ],
    current_models_mentioned: ['Piper', 'Kokoro-82M'],
    current_hardware_mentioned: ['Raspberry Pi', 'CPU', 'NVIDIA GPU'],
    leadAnswerBlock:
      '**استخدم Piper إذا كنت بحاجة إلى المحرك الأسرع والأقل استهلاكًا للموارد من بين الاثنين لتحويل النص إلى كلام محليًا — فهو يعمل في الوقت الفعلي على جهاز Raspberry Pi دون GPU. استخدم Kokoro إذا كانت جودة الصوت أهم من السرعة الخام — إذ ينتج نموذجه البالغ 82 مليون معلمة صوتًا أكثر طبيعية بشكل ملحوظ، مع استمرار عمله على المعالج (CPU) فقط.** يخضع Piper لترخيص GPL-3.0-or-later (كان المستودع الأصلي المؤرشَف مرخّصًا بموجب MIT)؛ ويخضع Kokoro لترخيص Apache-2.0. لا يستنسخ أي من المحركين الأصوات من مقطع عيّنة — يقدّم كلاهما مجموعة ثابتة من الأصوات المدرَّبة مسبقًا. لاستنساخ الصوت، راجع بدلًا من ذلك [مراجعة XTTS v2](/ar/power-local-llm/xtts-v2-review) من PromptQuorum. ولكل صوت في Piper ترخيصه الخاص أيضًا، وبعض الأصوات تستبعد الاستخدام التجاري.',
    quickAnswerTop: {
      ar: {
        question: 'Piper مقابل Kokoro TTS: أي محرك صوت محلي يجب أن أستخدم؟',
        answer:
          'اختر Piper إذا كانت أولويتك السرعة والحد الأدنى من استهلاك الموارد: إنه محرك TTS عصبي خفيف الوزن ويعمل محليًا بالكامل، طُوِّر في الأصل ضمن مشروع المساعد الصوتي Rhasspy وتتولى صيانته حاليًا مؤسسة Open Home Foundation، ويعمل في الوقت الفعلي على أجهزة تعتمد على المعالج (CPU) فقط، بما في ذلك Raspberry Pi. اختر Kokoro إذا كانت أولويتك جودة الصوت: إنه نموذج مفتوح الأوزان بـ82 مليون معلمة من المطوّر hexgrad، يُوصف على نطاق واسع في مقارنات الاستماع المجتمعية بأنه أكثر طبيعية من Piper، مع بقائه صغيرًا بما يكفي للعمل على معالج أو وحدة معالجة رسومات متواضعة. يقدّم كلاهما مجموعة ثابتة من الأصوات المدرَّبة مسبقًا — لا يقوم أي منهما باستنساخ صوت فوري (zero-shot) في الوقت الفعلي من عيّنة صوتية قصيرة. يخضع Piper لترخيص GPL-3.0-or-later (كان المستودع الأصلي rhasspy/piper، المؤرشَف حاليًا، مرخّصًا بموجب MIT)؛ ويخضع Kokoro لترخيص Apache-2.0، وهو ترخيص متساهل دون التزامات copyleft. إذا كنت بحاجة إلى استنساخ الصوت بدلًا من صوت مدرَّب مسبقًا، فلا تقوم أي من الأداتين بذلك — راجع XTTS v2. ولكل صوت في Piper ترخيصه الخاص أيضًا، وبعض الأصوات تستبعد الاستخدام التجاري.',
        bullets: [
          'Piper: نشأ في الأصل من منظومة المساعد الصوتي Rhasspy/Home Assistant، وتتولى صيانته حاليًا مؤسسة Open Home Foundation؛ يعتمد على ONNX Runtime؛ يعمل على Raspberry Pi دون GPU.',
          'Kokoro: نموذج مفتوح الأوزان بـ82 مليون معلمة من hexgrad، بمعمارية مشتقة من StyleTTS2 وISTFTNet، مرخّص بموجب Apache-2.0.',
          'الجودة: تصف مقارنات الاستماع المجتمعية Kokoro على نطاق واسع بأنه أكثر طبيعية من Piper؛ ويوصف Piper على نطاق واسع بأنه أسرع وأقرب إلى الطابع الآلي نسبيًا لحجمه.',
          'السرعة واستهلاك الموارد: Piper هو الخيار الأخف والأسرع، مصمَّم للتوليف في الوقت الفعلي على المعالج فقط على أجهزة محدودة الموارد.',
          'استنساخ الصوت: لا يستنسخ أي من المحركين صوتًا من مقطع مرجعي قصير — يستخدم كلاهما مجموعات ثابتة من الأصوات المدرَّبة مسبقًا.',
          'الترخيص: Piper مرخّص بموجب GPL-3.0-or-later (المستودع الحالي)؛ وKokoro مرخّص بموجب Apache-2.0 (متساهل، دون copyleft). ولكل صوت في Piper ترخيصه الخاص أيضًا، وبعض الأصوات تستبعد الاستخدام التجاري.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو كل محرك فعليًا', anchor: 'what-each-is' },
      { label: 'Piper مقابل Kokoro: مقارنة جنبًا إلى جنب', anchor: 'comparison' },
      { label: 'أمثلة استخدام فعلية', anchor: 'usage-examples' },
      { label: 'الترخيص والتكلفة', anchor: 'license-cost' },
      { label: 'من يجب أن يستخدم أيهما', anchor: 'who-should-use' },
      { label: 'ما لا يصلح له أي منهما', anchor: 'limitations' },
      { label: 'البدائل', anchor: 'alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'أهم النقاط',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper هو محرك تحويل نص إلى كلام محلي أسرع وأخف يعمل على Raspberry Pi دون GPU (ترخيص GPL-3.0-or-later)، بينما Kokoro نموذج مفتوح الأوزان بـ82 مليون معلمة (Apache-2.0) يضحّي ببعض السرعة مقابل صوت أكثر طبيعية بشكل ملحوظ؛ لا يستنسخ أي منهما الأصوات من عيّنة.',
          },
          {
            type: 'plain-terms',
            text: 'يحوّل كلاهما النص إلى صوت منطوق بالكامل على جهاز الحاسوب الخاص بك، دون استدعاء أي واجهة برمجية سحابية. Piper أصغر وأسرع، لذا يعمل على أجهزة رخيصة مثل Raspberry Pi، لكنه يبدو أقرب إلى الطابع الآلي قليلًا. أما Kokoro فهو نموذج أكبر قليلًا يبدو أقرب إلى الصوت البشري بشكل ملحوظ، مقابل الحاجة إلى قدرة حوسبة أكبر قليلًا.',
          },
        ],
        items: [
          'Piper: نشأ في الأصل من منظومة Rhasspy/Home Assistant، وتتولى صيانته حاليًا مؤسسة Open Home Foundation؛ يعتمد على ONNX Runtime؛ يعمل بسلاسة على Raspberry Pi دون GPU.',
          'Kokoro: نموذج بـ82 مليون معلمة من hexgrad، مشتق من StyleTTS2 وISTFTNet، مرخّص بموجب Apache-2.0؛ يعمل جيدًا على المعالج أو وحدة معالجة رسومات متواضعة.',
          'لا يقوم أي من المحركين باستنساخ صوت فوري (zero-shot)؛ يقدّم كلاهما مجموعات ثابتة من الأصوات المدرَّبة مسبقًا.',
          'ترخيص Piper: GPL-3.0-or-later (المستودع الحالي)؛ كان المستودع الأصلي المؤرشَف مرخّصًا بموجب MIT. ترخيص Kokoro: Apache-2.0. ولكل صوت في Piper ترخيصه الخاص أيضًا، وبعض الأصوات تستبعد الاستخدام التجاري.',
          'يتفوق Piper في السرعة الخام والحد الأدنى من استهلاك الموارد؛ ويوصف Kokoro على نطاق واسع بأنه أكثر طبيعية في مقارنات الاستماع المجتمعية.',
          'استخدم Piper للأجهزة المدمجة/الطرفية والمساعدات الصوتية؛ واستخدم Kokoro عندما تكون جودة الصوت أهم من الاقتصار على أصغر جهاز ممكن.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'حالة صيانة Kokoro: آخر commit في [مستودع hexgrad/kokoro](https://github.com/hexgrad/kokoro) بتاريخ 6 أغسطس 2025، وأحدث [حزمة على PyPI](https://pypi.org/project/kokoro/) هي 0.9.4 بتاريخ 5 أبريل 2025. لم يصدر أي تحديث منذ أكثر من 3 أشهر، لذا قد تكون الشيفرة بلا صيانة؛ تأكد من أنها تُثبَّت وتعمل على نظامك قبل الاعتماد عليها. أحدث إصدار من Piper هو 1.9.1 بتاريخ 11 ديسمبر 2026.',
          },
          {
            type: 'note',
            text: 'لا يستطيع Piper ولا Kokoro استنساخ صوت من مقطع مرجعي قصير. لهذه القدرة راجع [مراجعة XTTS v2](/ar/power-local-llm/xtts-v2-review) من PromptQuorum، مع ملاحظة أن ترخيص نموذج XTTS v2 غير تجاري.',
          },
        ],
      },
      whatEachIs: {
        id: 'what-each-is',
        title: 'ما هو كل محرك فعليًا',
        content: [
          'يحلّ Piper وKokoro نفس المشكلة الأساسية — تحويل النص إلى صوت منطوق على الأجهزة المحلية، دون إرسال نصك إلى واجهة برمجية سحابية — لكنهما ينحدران من سلالتين مختلفتين ويقدّمان مفاضلات مختلفة بين الحجم والجودة.',
        ],
        items: [
          '**Piper** محرك تحويل نص إلى كلام عصبي، أنشأه في الأصل Michael Hansen ضمن [Rhasspy](https://github.com/rhasspy)، وهي مجموعة أدوات مفتوحة المصدر للمساعدات الصوتية التي تعمل دون اتصال بالإنترنت. يحوّل النص إلى وحدات صوتية (phonemes) باستخدام [espeak-ng](https://github.com/espeak-ng/espeak-ng)، ثم يوليّف موجة صوتية من هذه الوحدات باستخدام نموذج بأسلوب VITS تم تصديره إلى [ONNX Runtime](https://onnxruntime.ai/) لاستدلال سريع، بما في ذلك على أجهزة تعتمد على المعالج (CPU) فقط. أصبح محرك TTS المحلي الافتراضي في مسار الصوت الخاص بـ[Home Assistant](https://www.home-assistant.io/)، وتتولى صيانته حاليًا مؤسسة [Open Home Foundation](https://www.openhomefoundation.org/) عبر [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl). تغطيه PromptQuorum بالتفصيل في [مراجعة مخصصة لـ Piper](/ar/power-local-llm/piper-tts-review).',
          '**Kokoro** نموذج TTS مفتوح الأوزان بـ82 مليون معلمة، صدر على [Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) من المطوّر المعروف باسم hexgrad. تستند معماريته إلى [StyleTTS 2](https://github.com/yl4579/StyleTTS2) مع مُرمِّز صوتي (vocoder) من نوع ISTFTNet، في تصميم يعتمد على وحدة فك التشفير فقط دون خطوة انتشار (diffusion) — وهو مسار أصغر وأبسط من العديد من نماذج TTS ذات عدد المعلمات الأكبر. وفقًا لبطاقة النموذج الخاصة به على Hugging Face، تم تدريبه على بضع مئات من الساعات من الصوت المرخَّص بشكل متساهل أو الملكية العامة، وصدرت النسخة 1.0 في 27 يناير 2025.',
          '**لا يستنسخ أي من النموذجين صوتًا من مقطع مرجعي قصير.** يقدّم كل من Piper وKokoro مجموعة ثابتة من الأصوات المدرَّبة مسبقًا للاختيار من بينها — وهي قدرة مختلفة جوهريًا عن نموذج استنساخ الصوت مثل [XTTS v2](/ar/power-local-llm/xtts-v2-review)، الذي يوليّف كلامًا بصوت جديد من 6 ثوانٍ من صوت العيّنة، وإن كان بموجب ترخيص غير تجاري.',
          '**يولّد كلاهما الكلام على جهازك الخاص.** لا يحتاج أي منهما إلى واجهة برمجية سحابية لتحويل النص إلى صوت. تُنزَّل الحزمة وملفات النموذج أو الأصوات من الإنترنت عند الإعداد، وما يفعله تطبيقك بالنص خلاف ذلك مسألة منفصلة.',
        ],
        note: 'تشمل أصوات Kokoro الـ54 المدمجة، وفقًا لبطاقة النموذج الخاصة به على Hugging Face، 8 مجموعات لغوية/لهجية، بما في ذلك الإنجليزية الأمريكية والبريطانية والإسبانية والفرنسية والهندية والإيطالية واليابانية والبرتغالية البرازيلية والصينية الماندرين. كتالوج أصوات Piper أكبر وأكثر تشتتًا — عشرات اللغات والمتغيرات الإقليمية، ساهم بها أعضاء مجتمعيون مختلفون بجودة متفاوتة، وتُوزَّع عبر [مستودع مشترك على Hugging Face](https://huggingface.co/rhasspy/piper-voices/tree/main).',
      },
      comparison: {
        id: 'comparison',
        title: 'Piper مقابل Kokoro: مقارنة جنبًا إلى جنب',
        content: [
          '**يتفوق Piper في السرعة والحد الأدنى من متطلبات الأجهزة؛ ويتفوق Kokoro في جودة الصوت المُدرَكة.** يلخّص الجدول أدناه المفاضلات الفعلية — تعامل مع صف "جودة الصوت" باعتباره انطباعًا نوعيًا وشائعًا في المجتمع وليس درجة قياس مرجعي محددة، إذ لم تتمكن PromptQuorum من العثور على مقياس مرجعي رقمي موثوق واحد يقارن مباشرة بين الاثنين.',
        ],
        itemHeadings: true,
        columns: ['العامل', 'Piper', 'Kokoro'],
        rows: [
          { 'العامل': 'المصدر / الجهة القائمة على الصيانة', 'Piper': 'مشروع Rhasspy ← Open Home Foundation', 'Kokoro': 'مطوّر مستقل (hexgrad)' },
          { 'العامل': 'عدد المعلمات', 'Piper': 'لا رقم رئيسي واحد منشور (بأسلوب VITS، نماذج لكل صوت)', 'Kokoro': '82 مليون معلمة' },
          { 'العامل': 'المعمارية', 'Piper': 'بأسلوب VITS، ONNX Runtime', 'Kokoro': 'StyleTTS 2 + ISTFTNet، فك تشفير فقط' },
          { 'العامل': 'الترخيص', 'Piper': 'GPL-3.0-or-later; تراخيص الأصوات تختلف', 'Kokoro': 'Apache-2.0' },
          { 'العامل': 'متطلبات الأجهزة', 'Piper': 'معالج (CPU) فقط، وقت فعلي على Raspberry Pi', 'Kokoro': 'معالج أو وحدة معالجة رسومات متواضعة' },
          { 'العامل': 'جودة الصوت (تقارير المجتمع)', 'Piper': 'سريع، جيد نسبيًا لحجمه، أقرب إلى الطابع الآلي', 'Kokoro': 'يوصف على نطاق واسع بأنه أكثر طبيعية / تعبيرًا' },
          { 'العامل': 'استنساخ الصوت', 'Piper': 'لا — أصوات ثابتة مدرَّبة مسبقًا', 'Kokoro': 'لا — أصوات ثابتة مدرَّبة مسبقًا' },
          { 'العامل': 'التثبيت', 'Piper': '`pip install piper-tts`', 'Kokoro': '`pip install kokoro`' },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'أمثلة استخدام فعلية',
        content: [
          'تتّبع هذه الأوامر نمط التثبيت وواجهة البرمجة الموثَّق لكل مشروع. راجع وثائق GitHub/Hugging Face الحالية لكل مشروع قبل النشر، إذ قد تتغير خيارات سطر الأوامر وأسماء الحزم بين الإصدارات.',
        ],
        codeBlock: `# ── Piper: التثبيت والتوليف ─────────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-lessac-medium
python3 -m piper_tts -m en_US-lessac-medium -f test.wav -- "This is a test."

# واجهة برمجة Piper بلغة Python
import wave
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-lessac-medium.onnx")
with wave.open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Fast, local speech synthesis.", wav_file)

# ── Kokoro: التثبيت والتوليف ────────────────────────────
pip install kokoro soundfile

# واجهة برمجة Kokoro بلغة Python (حسب hexgrad/Kokoro-82M على Hugging Face)
from kokoro import KPipeline
import soundfile as sf

pipeline = KPipeline(lang_code="a")  # "a" = الإنجليزية الأمريكية
generator = pipeline(
    "Kokoro produces noticeably natural-sounding speech from a small model.",
    voice="af_heart",
)
for i, (gs, ps, audio) in enumerate(generator):
    sf.write(f"output_{i}.wav", audio, 24000)`,
        codeLanguage: 'python',
        note: 'واجهة سطر الأوامر وواجهة برمجة Python الخاصتان بـ Piper موثَّقتان في docs/CLI.md وdocs/API_PYTHON.md ضمن مستودع المشروع على GitHub. واجهة برمجة مسار Kokoro وأسماء الأصوات ورموز اللغات موثَّقة على [بطاقة النموذج الخاصة به على Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) — تحقق من الإصدار الحالي قبل النشر، إذ تغيّرت الواجهة بين إصدارات Kokoro. منذ Piper 1.9.0 أصبح اسم حزمة Python هو `piper_tts`؛ ما زال `import piper` و`python3 -m piper` يعملان لكنهما مهملان وسيُزالان في 2.0. يتطلب Kokoro 0.9.4 إصدار Python من 3.10 إلى 3.12.',
        items: [
          '**Piper يبدأ التشغيل بشكل أسرع.** تُحمَّل نماذج ONNX الخاصة به بحسب كل صوت بسرعة، ويكون التوليف شبه فوري على المعالج (CPU)، وهو سبب كونه الخيار الشائع للمساعدات الصوتية التفاعلية على الأجهزة المحدودة.',
          '**يُجمِّع مسار Kokoro التوليف في أجزاء (chunks)** (رباعية `gs`/`ps`/`audio` أعلاه) — أمر يستحق معرفته قبل افتراض أن استدعاءً واحدًا يُعيد مخزنًا صوتيًا متواصلًا للنص الطويل.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'الترخيص والتكلفة',
        content: [
          '**مستودع Piper الذي تتم صيانته بنشاط، [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)، مرخّص بموجب GPL-3.0-or-later.** هذا تغيير عن المستودع الأصلي [rhasspy/piper](https://github.com/rhasspy/piper)، الذي كان مرخّصًا بموجب MIT قبل أن تتم أرشفته (جعله للقراءة فقط) في 6 أكتوبر 2025، ويبقى متاحًا بموجب ترخيص MIT ذاك، لكن دون صيانة. رخصة GPL-3.0 هي ترخيص copyleft: يمكنك استخدام Piper مجانًا، بما في ذلك تجاريًا، لتوليد الكلام، لكن إذا وزّعت نسخة معدَّلة من الشيفرة المصدرية الخاصة بـ Piper نفسه، فيجب عليك نشر ذلك التعديل بموجب شروط GPL-3.0 نفسها. استخدام Piper كأداة خارجية دون تعديل (واجهة سطر الأوامر، أو حزمة Python، أو خادم ويب يُستدعى كعملية منفصلة) لا يضع عمومًا بقية تطبيقك تحت GPL، لكن الحد الفاصل الدقيق يعتمد على مدى الترابط الوثيق بين شيفرتك وشيفرة Piper — هذا ليس استشارة قانونية، فاستشر محاميًا بخصوص نشرك المحدد.',
          '**ترخيص GPL-3.0 يخص برنامج Piper، لا كل صوت.** لكل صوت في [مستودع piper-voices](https://huggingface.co/rhasspy/piper-voices/tree/main) ملف MODEL_CARD يذكر ترخيص مجموعة بياناته. أمثلة: `de_DE-thorsten` يذكر CC0 و`fr_FR-siwis` يذكر CC BY 4.0، بينما تذكر `en_US-ryan` و`ko_KR-kss` و`ja_JP-hi_fi_captain` ترخيص CC BY-NC-SA 4.0 (غير تجاري)، وينص `en_GB-alan` على أنه غير مرخّص للاستخدام التجاري. أما صوت `en_US-lessac` المستخدم في الأوامر أعلاه فيحيل إلى ترخيص بحثي لمجموعة بياناته. وتشير [وثائق المشروع](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md) إلى أن بعض الأصوات قد تحمل تراخيص مقيِّدة وتطلب مراجعتها. هذا ليس استشارة قانونية.',
          '**Kokoro مرخّص بموجب Apache-2.0**، وهو أمر مؤكَّد على [بطاقة النموذج الخاصة به على Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M). ترخيص Apache-2.0 هو ترخيص متساهل دون التزامات copyleft — يمكنك استخدام Kokoro وتعديله وإعادة توزيعه، بما في ذلك في منتجات تجارية مغلقة المصدر، دون إلزامك بنشر الشيفرة المصدرية الخاصة بك، مع مراعاة شروط الترخيص القياسية للإسناد ومنح براءة الاختراع.',
          '**لا يوجد لأيٍّ من المحركين مستوى مدفوع أو اشتراك أو رسوم ترخيص.** التكاليف الوحيدة هي الأجهزة التي تشغّلهما عليها ووقت التطوير الخاص بك. إذا كنت تريد بدلًا من ذلك واجهة برمجية سحابية مُدارة ومدفوعة لـ TTS مع استنساخ صوت تجاري، راجع [مقارنة ElevenLabs مقابل TTS المحلي](/ar/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) من PromptQuorum.',
        ],
        faqs: [
          { q: 'هل Kokoro TTS مجاني للاستخدام التجاري؟', a: 'نعم. Kokoro مرخّص بموجب Apache-2.0، وهو ترخيص متساهل دون التزامات copyleft، لذا يمكن استخدامه في منتجات تجارية مغلقة المصدر دون الحاجة إلى نشر الشيفرة المصدرية الخاصة بك، مع مراعاة شروط الترخيص القياسية للإسناد ومنح براءة الاختراع. هذا ليس استشارة قانونية — اقرأ ترخيص Apache-2.0 بنفسك قبل أي نشر تجاري.' },
          { q: 'هل Piper مجاني للاستخدام التجاري؟', a: 'يمكن استخدام البرنامج تجاريًا بموجب GPL-3.0-or-later، الذي يضع شروطًا أساسًا عند توزيعك Piper نفسه أو نسخة معدّلة منه. أما الصوت فمسألة مستقلة: بعض الأصوات، مثل `en_US-ryan` أو `ko_KR-kss`، تذكر ترخيصًا غير تجاري في MODEL_CARD. اقرأ بطاقة الصوت الذي تنوي استخدامه. هذا ليس استشارة قانونية.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'من يجب أن يستخدم أيهما',
        content: [
          '**اختر Piper للأجهزة المدمجة والمساعدات الصوتية وأي نشر تكون فيه دورات المعالج أو الذاكرة محدودة بشدة.** اختر Kokoro عندما تكون جودة الصوت هي الأولوية ولديك على الأقل ميزانية متواضعة من المعالج أو وحدة معالجة الرسومات لإنفاقها على ذلك.',
        ],
        items: [
          '**اختر Piper إذا كنت:** تعمل على Raspberry Pi أو جهاز محدود بشكل مماثل، أو تحتاج إلى أقل زمن استجابة ممكن حتى أول صوت، أو تدمج مع مسار الصوت الخاص بـ[Home Assistant](https://www.home-assistant.io/)، حيث يُعد Piper محرك TTS المحلي الافتراضي.',
          '**اختر Kokoro إذا كنت:** تنتج كتبًا صوتية أو سردًا أو أي محتوى سيلاحظ فيه المستمعون كلامًا يشبه الآلة، ولديك هامش من المعالج أو وحدة معالجة الرسومات يتجاوز الحد الأدنى المطلق.',
          '**لا تختر أيًا منهما، وراجع XTTS v2 بدلًا من ذلك، إذا كنت:** بحاجة إلى استنساخ صوت شخص معين من مقطع مرجعي قصير — يستخدم كل من Piper وKokoro أصواتًا ثابتة مدرَّبة مسبقًا فقط، ولا يقوم أي منهما باستنساخ الصوت. راجع [مراجعة XTTS v2](/ar/power-local-llm/xtts-v2-review) من PromptQuorum (ترخيص غير تجاري) أو [دليل تراخيص TTS المحلي](/ar/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) للبدائل القادرة على الاستنساخ وتراخيصها.',
          '**لا تختر أيًا منهما، وراجع مقارنة ElevenLabs بدلًا من ذلك، إذا كنت:** بحاجة إلى استنساخ صوت بمستوى تجاري بترخيص مدفوع واضح ولا تريد الاستضافة الذاتية. راجع مقارنة [ElevenLabs مقابل TTS المحلي](/ar/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) من PromptQuorum.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'ما لا يصلح له أي منهما',
        content: [
          'كلٌّ من Piper وKokoro محركا TTS بصوت ثابت دون استنساخ. لا يُعد أيٌّ منهما الأداة المناسبة للمواقف التالية:',
        ],
        items: [
          '**استنساخ صوت شخص معين من مقطع عيّنة.** يقدّم كلا المحركين أصواتًا مدرَّبة مسبقًا فقط — لا توجد في أيٍّ منهما آلية لتوليد كلام بصوت جديد لم يُسمع من قبل انطلاقًا من تسجيل مرجعي قصير. راجع [XTTS v2](/ar/power-local-llm/xtts-v2-review) بدلًا من ذلك، مع مراعاة ترخيصه غير التجاري.',
          '**الصوت التعبيري غير الكلامي (الضحك، التنهدات، الأصوات المحيطة).** يوليّف كلا المحركين الكلام فقط، وليس النطاق التعبيري الصوتي الأوسع الذي يستهدفه نموذج مثل [Bark](/ar/power-local-llm/bark-tts-review).',
          '**نقل الأسلوب من مقطع مرجعي دون تدريب (zero-shot).** لا يوفّره Piper ولا Kokoro. تتناول [مراجعة StyleTTS 2](/ar/power-local-llm/styletts-2-review) من PromptQuorum نموذجًا ذا بنية قريبة من Kokoro يوفّر ذلك عبر نقطة التحقق LibriTTS.',
          '**قاعدة شيفرة GPL-3.0 داخل منتج مغلق المصدر يُعدِّل الشيفرة المصدرية الخاصة بـ Piper نفسه.** إذا كانت خطة النشر لديك تتضمن تفريع (fork) شيفرة Piper المصدرية المعدَّلة أو ربطها بشكل ثابت (static linking) داخل ملف ثنائي مغلق المصدر، فإن ترخيص Piper الحالي GPL-3.0-or-later يمثّل قيدًا حقيقيًا — لا يحمل ترخيص Apache-2.0 الخاص بـ Kokoro هذا القيد.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'البدائل',
        itemHeadings: true,
        columns: ['الأداة', 'الأنسب لـ', 'الترخيص'],
        rows: [
          { 'الأداة': '[XTTS v2](/ar/power-local-llm/xtts-v2-review)', 'الأنسب لـ': 'استنساخ الصوت من 6 ثوانٍ من الصوت المرجعي', 'الترخيص': 'CPML (غير تجاري)' },
          { 'الأداة': '[مجموعة أدوات Coqui TTS](/ar/power-local-llm/coqui-tts-review)', 'الأنسب لـ': 'البرنامج الذي يشغّل XTTS v2 ونماذج أخرى', 'الترخيص': 'MPL-2.0 (مجموعة الأدوات فقط)' },
          { 'الأداة': '[Bark](/ar/power-local-llm/bark-tts-review)', 'الأنسب لـ': 'صوت تعبيري غير كلامي — الضحك، التنهدات، الأصوات المحيطة', 'الترخيص': 'MIT' },
          { 'الأداة': '[StyleTTS 2](/ar/power-local-llm/styletts-2-review)', 'الأنسب لـ': 'سرد بالإنجليزية؛ نقل الأسلوب من مقطع مرجعي دون تدريب', 'الترخيص': 'MIT' },
          { 'الأداة': '[ElevenLabs](https://elevenlabs.io)', 'الأنسب لـ': 'واجهة برمجية سحابية مُدارة مع استنساخ صوت تجاري', 'الترخيص': 'مملوكة (واجهة برمجية سحابية مدفوعة)' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'ما الفرق الرئيسي بين Piper وKokoro TTS؟', a: 'Piper محرك TTS عصبي خفيف الوزن ويعمل محليًا بالكامل، مُحسَّن للسرعة والحد الأدنى من استهلاك الموارد — يعمل في الوقت الفعلي على أجهزة تعتمد على المعالج (CPU) فقط، بما في ذلك Raspberry Pi. Kokoro نموذج مفتوح الأوزان بـ82 مليون معلمة ينتج صوتًا أكثر طبيعية بشكل ملحوظ، مقابل الحاجة إلى قدرة حوسبة أكبر قليلًا، مع أنه لا يزال يعمل على المعالج أو وحدة معالجة رسومات متواضعة.' },
          { q: 'أيهما يبدو أكثر طبيعية، Piper أم Kokoro؟', a: 'يوصف Kokoro على نطاق واسع بأنه أكثر طبيعية من Piper في مقارنات الاستماع المجتمعية. لم تتمكن PromptQuorum من العثور على مقياس مرجعي رقمي موثوق واحد تم التحقق منه بشكل مستقل يقارن المحركين مباشرة — لذا تعامل مع هذا باعتباره انطباعًا نوعيًا وشائعًا في المجتمع، لا درجة مقيسة.' },
          { q: 'هل يدعم Piper أو Kokoro استنساخ الصوت؟', a: 'لا. يقدّم كلا المحركين مجموعة ثابتة من الأصوات المدرَّبة مسبقًا للاختيار من بينها — لا يستنسخ أي منهما صوتًا جديدًا من عيّنة صوتية مرجعية قصيرة. لاستنساخ الصوت، راجع مراجعة XTTS v2 من PromptQuorum، مع مراعاة ترخيصه غير التجاري.' },
          { q: 'هل يمكنني تشغيل Kokoro دون GPU؟', a: 'نعم. يعمل Kokoro، بـ82 مليون معلمة، على المعالج (CPU)، وإن كانت وحدة معالجة رسومات متواضعة تسرّع التوليف. لا يتطلب أجهزة GPU كما تتطلبه غالبًا نماذج TTS أو استنساخ الصوت الأكبر.' },
          { q: 'هل يمكن تشغيل Piper على Raspberry Pi؟', a: 'نعم — يُعد التوليف في الوقت الفعلي على المعالج (CPU) فقط على Raspberry Pi أحد أهداف تصميم Piper الرئيسية، وهو محرك تحويل النص إلى كلام المحلي الافتراضي في مسار الصوت الخاص بـ Home Assistant، الذي يعمل غالبًا على أجهزة Raspberry Pi.' },
          { q: 'ما الترخيص الذي يستخدمه Kokoro؟', a: 'Kokoro مرخّص بموجب Apache-2.0، وهو ترخيص متساهل دون التزامات copyleft، وهو أمر مؤكَّد على بطاقة النموذج الخاصة به على Hugging Face. يمكن استخدامه في منتجات تجارية مغلقة المصدر دون الحاجة إلى نشر الشيفرة المصدرية الخاصة بك، مع مراعاة شروط الترخيص القياسية للإسناد ومنح براءة الاختراع.' },
          { q: 'ما الترخيص الذي يستخدمه Piper؟', a: 'مستودع Piper الذي تتم صيانته بنشاط (OHF-Voice/piper1-gpl) مرخّص بموجب GPL-3.0-or-later. كان المستودع الأصلي rhasspy/piper، المؤرشَف حاليًا، مرخّصًا بموجب MIT. تفرض GPL-3.0 شروطًا عند توزيعك Piper نفسه، معدَّلًا أو غير معدَّل، مثل إتاحة الشيفرة المصدرية؛ أما استخدامك الخاص فلا يستدعيها. ومدى امتدادها إلى تطبيقك يعتمد على طريقة ربطه بـ Piper، فاطلب مشورة قانونية قبل توزيعه.' },
          { q: 'من يتولى صيانة Piper وKokoro؟', a: 'أنشأ Michael Hansen في الأصل Piper ضمن مشروع المساعد الصوتي Rhasspy؛ ويتولى التطوير النشط حاليًا مؤسسة Open Home Foundation، المنظمة غير الربحية التي تقف وراء Home Assistant. أصدر المطوّر المعروف باسم hexgrad نموذج Kokoro، ويُوزَّع عبر Hugging Face.' },
          { q: 'كم عدد اللغات التي يدعمها Piper وKokoro؟', a: 'تشمل أصوات Kokoro الـ54 المدمجة، وفقًا لبطاقة النموذج الخاصة به على Hugging Face، 8 مجموعات لغوية ولهجية، بما في ذلك الإنجليزية الأمريكية والبريطانية والإسبانية والفرنسية والهندية والإيطالية واليابانية والبرتغالية البرازيلية والصينية الماندرين. كتالوج أصوات Piper أكبر وأكثر تشتتًا — عشرات اللغات والمتغيرات الإقليمية، ساهم بها أعضاء مجتمعيون مختلفون، بجودة متفاوتة حسب الصوت.' },
          { q: "ما أحدث إصدار من Piper؟", a: "أحدث إصدار على GitHub هو [Piper 1.9.1](https://github.com/OHF-Voice/piper1-gpl/releases/tag/v1.9.1)، المنشور في 11 ديسمبر 2026. وقد غيّرت سلسلة 1.9 اسم حزمة Python إلى piper_tts. لم تختبر PromptQuorum هذا الإصدار." },
          { q: "كيف أستخدم Kokoro لتحويل النص إلى كلام في Python؟", a: "ثبّته بالأمر pip install kokoro soundfile على Python من 3.10 إلى 3.12، وثبّت espeak-ng الذي يستخدمه Kokoro كبديل احتياطي للإنجليزية ولبعض اللغات الأخرى. أنشئ KPipeline برمز لغة، ومرّر إليه النص واسم الصوت، ثم احفظ كل جزء مُعاد بصوت 24 kHz. يعرض [ملف README الخاص بـ Kokoro](https://github.com/hexgrad/kokoro) أيضًا إعداد السرعة، ونمط تقسيم النصوص الطويلة، والحزمتين misaki[ja] وmisaki[zh]، ومتغيرًا احتياطيًا لمعالجات Apple Silicon الرسومية." },
          { q: "هل يدعم Piper وKokoro العربية أو الألمانية أو الكورية؟", a: "تشمل [قائمة أصوات Kokoro](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) الإنجليزية الأمريكية والبريطانية واليابانية والماندرين والإسبانية والفرنسية (صوت واحد) والهندية والإيطالية والبرتغالية البرازيلية، ولا تضم العربية أو الألمانية أو الكورية. أما [كتالوج أصوات Piper](https://huggingface.co/rhasspy/piper-voices/tree/main) فيضم العربية (الأردن) والألمانية والكورية." },
          { q: "ما بدائل Piper وKokoro؟", a: "لاستنساخ صوت من عينة قصيرة: XTTS v2 (ترخيص النموذج غير تجاري). للضحك والأصوات غير الكلامية: Bark. لنقل الأسلوب من مقطع مرجعي بالإنجليزية: StyleTTS 2. لواجهة سحابية مدفوعة بدل الذكاء الاصطناعي المحلي: ElevenLabs. جدول البدائل أعلاه يربط بكل منها." },
          { q: "هل Kokoro نموذج LLM؟", a: "لا. Kokoro نموذج لتحويل النص إلى كلام: يحوّل النص إلى صوت ولا يولّد إجابات. لبناء مساعد صوتي، اقرنه بنموذج LLM محلي يكتب الرد وبنموذج تحويل الكلام إلى نص للميكروفون." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'لا يتنافس Piper وKokoro تمامًا على نفس المهمة. Piper هو الخيار الصحيح عندما يكون القيد هو الأجهزة — Raspberry Pi، أو جهاز مدمج، أو مساعد صوتي يجب أن يستجيب فورًا على المعالج وحده — وترخيصه GPL-3.0-or-later يسمح بالاستخدام التجاري، مع شروط عند توزيع Piper نفسه. Kokoro هو الخيار الصحيح عندما يكون القيد هو جودة الصوت: فهو، بـ82 مليون معلمة، لا يزال صغيرًا وودودًا مع المعالج، لكن مقارنات الاستماع المجتمعية تصفه باستمرار بأنه أكثر طبيعية من Piper، وترخيصه Apache-2.0 لا يحمل أي قيود copyleft على الإطلاق. لا تستنسخ أي من الأداتين صوتًا من مقطع عيّنة — إذا كانت هذه هي الحاجة الفعلية، فهذه المقارنة ليست الإجابة؛ راجع بدلًا من ذلك [مراجعة XTTS v2](/ar/power-local-llm/xtts-v2-review) من PromptQuorum، أو [مقارنة ElevenLabs](/ar/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) لخيار تجاري مُدار. إذا لم تكن متأكدًا، ابدأ بـ Piper للحصول على أسهل تثبيت وأسرع نتائج، وانتقل إلى Kokoro إذا لم تكن جودة الإخراج بالمستوى الذي تريده. ولكل صوت في Piper ترخيصه الخاص أيضًا، وبعض الأصوات تستبعد الاستخدام التجاري.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Kokoro-82M على Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M) — بطاقة النموذج: المعلمات، المعمارية، الترخيص، الأصوات، وتاريخ الإصدار.',
          '[hexgrad/kokoro على GitHub](https://github.com/hexgrad/kokoro) — الشيفرة المصدرية لمسار Kokoro ووثائق واجهة البرمجة.',
          '[OHF-Voice/piper1-gpl على GitHub](https://github.com/OHF-Voice/piper1-gpl) — مستودع Piper الذي تتم صيانته بنشاط، وترخيصه ووثائقه.',
          '[rhasspy/piper على GitHub](https://github.com/rhasspy/piper) — المستودع الأصلي، المؤرشَف حاليًا، المرخّص بموجب MIT.',
          '[مراجعة Piper TTS](/ar/power-local-llm/piper-tts-review) — مراجعة PromptQuorum المخصصة لـ Piper، بما في ذلك تاريخ إعادة الترخيص في 2025.',
          '[piper-voices على Hugging Face](https://huggingface.co/rhasspy/piper-voices/tree/main): ملفات الأصوات وترخيص كل صوت في MODEL_CARD.',
          '[Kokoro VOICES.md](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md): الأصوات حسب اللغة.',
          '[kokoro على PyPI](https://pypi.org/project/kokoro/): إصدار الحزمة وإصدارات Python المدعومة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Piper TTS](/ar/power-local-llm/piper-tts-review) — المراجعة الكاملة لـ Piper، بما في ذلك تاريخه وإعادة ترخيصه.',
          '[مراجعة XTTS v2](/ar/power-local-llm/xtts-v2-review) — للقراء الذين يحتاجون فعليًا إلى استنساخ الصوت، وهو ما لا يقدّمه Piper ولا Kokoro.',
          '[تراخيص TTS المحلي واستنساخ الصوت: Piper وXTTS v2 وF5-TTS وCoqui](/ar/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — التحليل المتعمق للتراخيص عبر جميع محركات TTS المحلية الرئيسية.',
          '[ElevenLabs مقابل Piper مقابل XTTS v2](/ar/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — مقارنة السحابة مقابل المحلي للقراء الذين يقررون ما إذا كانوا سيستضيفون ذاتيًا.',
          '[مراجعة StyleTTS 2](/ar/power-local-llm/styletts-2-review) — نموذج TTS ذو صلة، عالي الجودة، بمعمارية أساسية مماثلة لـ Kokoro.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper مقابل Kokoro TTS (2026): أي محرك صوت محلي يجب أن تستخدم؟',
      description:
        'مقارنة Piper و Kokoro TTS: Piper أسرع وأخف (يعمل على Raspberry Pi دون GPU)؛ يبدو Kokoro (82 مليون معلمة) أكثر طبيعية. الترخيص وأوامر التثبيت وأيهما تختار.',
      url: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts',
      inLanguage: 'ar',
      datePublished: '2026-09-11',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'مطورون يقيّمون محركات تحويل نص إلى كلام محلية ومستضافة ذاتيًا' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Kokoro' },
        { '@type': 'Thing', name: 'تحويل النص إلى كلام' },
        { '@type': 'Thing', name: 'TTS محلي' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper مقابل Kokoro TTS (2026)', item: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
      ],
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/piper-vs-kokoro-tts-hero-ko.webp',
    title: 'Piper vs Kokoro TTS(2026): 어떤 로컬 음성 엔진을 사용해야 합니까?',
    seoTitle: 'Piper vs Kokoro TTS(2026): 무엇을 사용?',
    intro:
      'Piper와 Kokoro는 서로 다른 문제를 해결하는 두 가지 오픈 웨이트, 완전 로컬 텍스트 음성 변환(TTS) 엔진입니다. Piper는 원래 [Rhasspy](https://github.com/rhasspy) 음성 비서 프로젝트 내에서 개발되었으며, 현재는 [Open Home Foundation](https://www.openhomefoundation.org/)이 [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)에서 관리하고 있습니다. 둘 중 더 빠르고 리소스 소모가 더 적은 옵션으로, GPU 없이도 Raspberry Pi에서 편안하게 실행됩니다. [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M)는 익명 개발자 hexgrad가 공개한 8,200만 파라미터 모델로, 그 순수한 효율성의 일부를 희생하는 대신 눈에 띄게 더 자연스러운 오디오를 제공하며, 여전히 CPU에서 실행될 만큼 작습니다. 두 엔진 모두 짧은 오디오 샘플로 음성을 복제하지 않습니다——둘 다 고정된 사전 학습 음성 세트를 제공합니다. 이 비교는 실제 설치 명령어, 현재 라이선스, 하드웨어 요구 사항, 그리고 각 용도에 어떤 것을 선택해야 하는지를 다룹니다.',
    metaDescription:
      'Piper와 Kokoro TTS 비교: Piper는 더 빠르고 가볍습니다(Raspberry Pi에서 GPU 없이 실행). Kokoro(8,200만 파라미터)는 더 자연스럽게 들립니다. 라이선스, 설치 명령어, 선택 방법.',
    twitterDescription:
      'Piper vs Kokoro TTS 2026: Piper는 속도와 리소스 사용에서 우위를 점하며 GPU 없는 Raspberry Pi에서 실행됩니다. 8,200만 파라미터의 Kokoro는 눈에 띄게 더 자연스럽게 들립니다. 실제 명령어, 현재 라이선스, 그리고 각 사용 사례에 대한 솔직한 선택.',
    audience:
      '오프라인 음성 비서, 접근성 도구, 오디오북/내레이션 파이프라인을 구축하는 개발자로, 속도와 음성 품질 간의 실제 트레이드오프를 이해하면서 로컬 셀프 호스팅 TTS 엔진을 선택해야 하는 사람.',
    readTime: '11분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Piper vs Kokoro TTS',
    targetKeywords: [
      'piper vs kokoro tts',
      'piper tts vs kokoro',
      'kokoro tts',
      'piper tts',
      '최고의 로컬 tts 엔진',
      'kokoro 82m',
      '로컬 텍스트 음성 변환 비교',
      '오프라인 tts raspberry pi',
    ],
    current_models_mentioned: ['Piper', 'Kokoro-82M'],
    current_hardware_mentioned: ['Raspberry Pi', 'CPU', 'NVIDIA GPU'],
    leadAnswerBlock:
      '**둘 중 더 빠르고 리소스 소모가 더 적은 로컬 텍스트 음성 변환 엔진이 필요하다면 Piper를 사용하십시오——GPU 없는 Raspberry Pi에서 실시간으로 실행됩니다. 순수한 속도보다 음성 품질이 더 중요하다면 Kokoro를 사용하십시오——8,200만 파라미터 모델이 CPU에서 계속 실행되면서도 눈에 띄게 더 자연스러운 오디오를 생성합니다.** Piper는 GPL-3.0-or-later 라이선스입니다(원래 아카이브된 저장소는 MIT였습니다). Kokoro는 Apache-2.0 라이선스입니다. 두 엔진 모두 샘플 클립에서 음성을 복제하지 않습니다——둘 다 고정된 사전 학습 음성 세트를 제공합니다. 음성 복제가 필요하다면 대신 PromptQuorum의 [XTTS v2 리뷰](/ko/power-local-llm/xtts-v2-review)를 참조하십시오. 또한 Piper의 각 음성에는 별도의 라이선스가 있으며, 일부 음성은 상업적 이용을 허용하지 않습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Piper vs Kokoro TTS: 어떤 로컬 음성 엔진을 사용해야 합니까?',
        answer:
          '속도와 최소한의 리소스 사용이 우선순위라면 Piper를 선택하십시오. 이는 원래 Rhasspy 음성 비서 프로젝트 내에서 개발되었으며 현재는 Open Home Foundation이 관리하는 경량의 완전 로컬 신경망 TTS 엔진으로, Raspberry Pi를 포함한 CPU 전용 하드웨어에서 실시간으로 실행됩니다. 음성 품질이 우선순위라면 Kokoro를 선택하십시오. 이는 개발자 hexgrad가 공개한 8,200만 파라미터 오픈 웨이트 모델로, 커뮤니티 청취 비교에서 Piper보다 더 자연스럽게 들린다는 평가가 널리 보고되고 있으며, 여전히 적당한 CPU나 GPU에서 실행될 만큼 작습니다. 둘 다 고정된 사전 학습 음성 세트를 제공합니다——둘 다 짧은 오디오 샘플로 실시간 제로샷 음성 복제를 수행하지 않습니다. Piper는 GPL-3.0-or-later 라이선스입니다(원래의, 현재는 아카이브된 rhasspy/piper 저장소는 MIT였습니다). Kokoro는 카피레프트 의무가 없는 관대한 라이선스인 Apache-2.0입니다. 사전 학습된 음성이 아닌 음성 복제가 필요하다면, 두 도구 모두 이를 지원하지 않습니다——XTTS v2를 참조하십시오. 또한 Piper의 각 음성에는 별도의 라이선스가 있으며, 일부 음성은 상업적 이용을 허용하지 않습니다.',
        bullets: [
          'Piper: 원래 Rhasspy/Home Assistant 음성 비서 생태계에서 시작되었으며, 현재는 Open Home Foundation이 관리; ONNX Runtime 기반; GPU 없는 Raspberry Pi에서 실행.',
          'Kokoro: hexgrad가 만든 8,200만 파라미터 오픈 웨이트 모델로, StyleTTS2와 ISTFTNet에서 파생된 아키텍처, Apache-2.0 라이선스.',
          '품질: 커뮤니티 청취 비교에서는 Kokoro가 Piper보다 더 자연스럽게 들린다는 평가가 널리 나타남; Piper는 그 크기에 비해 더 빠르고 다소 기계적이라는 평가가 널리 알려져 있음.',
          '속도와 리소스 사용: Piper는 더 가볍고 빠른 옵션으로, 제한된 하드웨어에서 CPU 전용 실시간 합성을 위해 설계됨.',
          '음성 복제: 두 엔진 모두 짧은 참조 클립에서 음성을 복제하지 않음——둘 다 고정된 사전 학습 음성 세트를 사용.',
          '라이선스: Piper는 GPL-3.0-or-later(현재 저장소); Kokoro는 Apache-2.0(관대함, 카피레프트 없음). 또한 Piper의 각 음성에는 별도의 라이선스가 있으며, 일부 음성은 상업적 이용을 허용하지 않습니다.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: '각 엔진의 실제 정체', anchor: 'what-each-is' },
      { label: 'Piper vs Kokoro: 나란히 비교', anchor: 'comparison' },
      { label: '실제 사용 예시', anchor: 'usage-examples' },
      { label: '라이선스와 비용', anchor: 'license-cost' },
      { label: '누가 어떤 것을 사용해야 하는가', anchor: 'who-should-use' },
      { label: '둘 다 적합하지 않은 용도', anchor: 'limitations' },
      { label: '대안', anchor: 'alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 자료', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Piper는 GPU 없는 Raspberry Pi에서 실행되는 더 빠르고 가벼운 로컬 텍스트 음성 변환 엔진(GPL-3.0-or-later 라이선스)이며, Kokoro는 약간의 속도를 희생하고 눈에 띄게 더 자연스러운 오디오를 얻는 8,200만 파라미터 오픈 웨이트 모델(Apache-2.0)입니다. 둘 다 샘플로 음성을 복제하지 않습니다.',
          },
          {
            type: 'plain-terms',
            text: '둘 다 클라우드 API를 호출하지 않고 자신의 컴퓨터에서 완전히 텍스트를 음성 오디오로 변환합니다. Piper는 더 작고 빠르기 때문에 Raspberry Pi 같은 저렴한 하드웨어에서도 동작하지만 다소 기계적으로 들립니다. Kokoro는 약간 더 큰 모델로 눈에 띄게 더 사람처럼 들리지만, 그 대가로 약간 더 많은 컴퓨팅 성능이 필요합니다.',
          },
        ],
        items: [
          'Piper: 원래 Rhasspy/Home Assistant 생태계에서 시작되었으며, 현재는 Open Home Foundation이 관리; ONNX Runtime 기반; GPU 없는 Raspberry Pi에서 편안하게 실행.',
          'Kokoro: hexgrad가 만든 8,200만 파라미터 모델로, StyleTTS2와 ISTFTNet에서 파생; Apache-2.0 라이선스; CPU나 적당한 GPU에서 잘 작동.',
          '두 엔진 모두 제로샷 음성 복제를 수행하지 않음; 둘 다 고정된 사전 학습 음성 세트를 제공.',
          'Piper 라이선스: GPL-3.0-or-later(현재 저장소); 원래 아카이브된 저장소는 MIT였음. Kokoro 라이선스: Apache-2.0. 또한 Piper의 각 음성에는 별도의 라이선스가 있으며, 일부 음성은 상업적 이용을 허용하지 않습니다.',
          'Piper는 순수한 속도와 최소한의 리소스 사용에서 우위; Kokoro는 커뮤니티 청취 비교에서 더 자연스럽다는 평가가 널리 보고됨.',
          '임베디드/엣지 기기와 음성 비서에는 Piper를 사용하고, 최소 가능한 하드웨어에 맞추는 것보다 오디오 품질이 중요할 때는 Kokoro를 사용.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Kokoro 유지보수 현황: [hexgrad/kokoro 저장소](https://github.com/hexgrad/kokoro)의 마지막 커밋은 2025년 8월 6일이며, 최신 [PyPI 패키지](https://pypi.org/project/kokoro/)는 2025년 4월 5일의 0.9.4입니다. 3개월 넘게 업데이트가 없어 코드가 더 이상 관리되지 않을 수 있으므로, 의존하기 전에 사용 중인 시스템에서 설치와 실행이 되는지 확인하십시오. Piper의 최신 버전 1.9.1은 2026년 12월 11일에 공개되었습니다.',
          },
          {
            type: 'note',
            text: 'Piper와 Kokoro 모두 짧은 참조 음성으로 목소리를 복제하지 못합니다. 이 기능이 필요하면 PromptQuorum의 [XTTS v2 리뷰](/ko/power-local-llm/xtts-v2-review)를 참고하십시오. XTTS v2의 모델 라이선스는 비상업용입니다.',
          },
        ],
      },
      whatEachIs: {
        id: 'what-each-is',
        title: '각 엔진의 실제 정체',
        content: [
          'Piper와 Kokoro는 텍스트를 클라우드 API로 보내지 않고 로컬 하드웨어에서 텍스트를 음성 오디오로 변환한다는 동일한 기본 문제를 해결하지만, 서로 다른 계보에서 나왔으며 크기와 품질 사이의 트레이드오프도 다릅니다.',
        ],
        items: [
          '**Piper**는 오프라인 음성 비서를 위한 오픈 소스 툴킷인 [Rhasspy](https://github.com/rhasspy) 내에서 Michael Hansen이 원래 만든 신경망 텍스트 음성 변환 엔진입니다. [espeak-ng](https://github.com/espeak-ng/espeak-ng)로 텍스트를 음소로 변환한 다음, VITS 방식 모델을 사용해 이 음소로부터 파형을 합성하며, 이 모델은 CPU 전용 하드웨어에서도 빠른 추론을 위해 [ONNX Runtime](https://onnxruntime.ai/)으로 내보내집니다. [Home Assistant](https://www.home-assistant.io/)의 음성 파이프라인에서 기본 로컬 TTS 엔진이 되었으며, 현재는 [Open Home Foundation](https://www.openhomefoundation.org/)이 [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)에서 관리합니다. PromptQuorum은 [전용 Piper 리뷰](/ko/power-local-llm/piper-tts-review)에서 이를 상세히 다룹니다.',
          '**Kokoro**는 hexgrad로 알려진 개발자가 [Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M)에 공개한 8,200만 파라미터 오픈 웨이트 TTS 모델입니다. 그 아키텍처는 [StyleTTS 2](https://github.com/yl4579/StyleTTS2)를 기반으로 ISTFTNet 보코더를 사용하며, 확산(diffusion) 단계가 없는 디코더 전용 설계로, 파라미터 수가 더 많은 많은 TTS 모델보다 더 작고 간단한 파이프라인입니다. Hugging Face 모델 카드에 따르면 관대한 라이선스 또는 퍼블릭 도메인 오디오 수백 시간으로 학습되었으며, 버전 1.0은 2025년 1월 27일에 공개되었습니다.',
          '**두 모델 모두 짧은 참조 클립에서 음성을 복제하지 않습니다.** Piper와 Kokoro는 각각 선택 가능한 고정된 사전 학습 음성 세트를 제공합니다——이는 6초의 샘플 오디오로부터 새로운 음성으로 발화를 합성하는 [XTTS v2](/ko/power-local-llm/xtts-v2-review)와 같은 음성 복제 모델과는 근본적으로 다른 기능입니다(다만 비상업적 라이선스입니다).',
          '**둘 다 사용자의 하드웨어에서 음성을 합성합니다.** 텍스트를 오디오로 바꾸는 데 클라우드 API가 필요하지 않습니다. 패키지와 모델 또는 음성 파일은 설치 시 인터넷에서 내려받으며, 애플리케이션이 텍스트로 그 밖에 무엇을 하는지는 별개의 문제입니다.',
        ],
        note: 'Hugging Face 모델 카드에 따르면 Kokoro의 내장 54개 음성은 미국 및 영국 영어, 스페인어, 프랑스어, 힌디어, 이탈리아어, 일본어, 브라질 포르투갈어, 중국어 표준어를 포함한 8개 언어/억양 그룹에 걸쳐 있습니다. Piper의 음성 카탈로그는 더 크고 더 파편화되어 있습니다——다양한 커뮤니티 구성원이 기여한 수십 개의 언어와 지역 변형이 품질이 제각각인 채로 공유된 [Hugging Face 저장소](https://huggingface.co/rhasspy/piper-voices/tree/main)를 통해 배포됩니다.',
      },
      comparison: {
        id: 'comparison',
        title: 'Piper vs Kokoro: 나란히 비교',
        content: [
          '**Piper는 속도와 최소한의 하드웨어 요구 사항에서 우위이고, Kokoro는 체감 오디오 품질에서 우위입니다.** 아래 표는 실제 트레이드오프를 요약한 것입니다——"음성 품질" 행은 구체적인 벤치마크 점수가 아니라 정성적이고 널리 보고된 커뮤니티의 인상으로 취급하십시오. PromptQuorum은 둘을 직접 비교하는 단일한 권위 있는 수치 벤치마크를 찾을 수 없었습니다.',
        ],
        itemHeadings: true,
        columns: ['요소', 'Piper', 'Kokoro'],
        rows: [
          { '요소': '출처 / 관리 주체', 'Piper': 'Rhasspy 프로젝트 → Open Home Foundation', 'Kokoro': '독립 개발자(hexgrad)' },
          { '요소': '파라미터 수', 'Piper': '단일 대표 수치 미공개(VITS 방식, 음성별 모델)', 'Kokoro': '8,200만 파라미터' },
          { '요소': '아키텍처', 'Piper': 'VITS 방식, ONNX Runtime', 'Kokoro': 'StyleTTS 2 + ISTFTNet, 디코더 전용' },
          { '요소': '라이선스', 'Piper': 'GPL-3.0-or-later; 음성별 라이선스 상이', 'Kokoro': 'Apache-2.0' },
          { '요소': '하드웨어 요구 사항', 'Piper': 'CPU 전용, Raspberry Pi에서 실시간', 'Kokoro': 'CPU 또는 적당한 GPU' },
          { '요소': '음성 품질(커뮤니티 보고)', 'Piper': '빠르고 크기 대비 준수, 다소 기계적', 'Kokoro': '더 자연스럽고/표현력 있다는 평가가 널리 알려짐' },
          { '요소': '음성 복제', 'Piper': '없음——고정된 사전 학습 음성', 'Kokoro': '없음——고정된 사전 학습 음성' },
          { '요소': '설치', 'Piper': '`pip install piper-tts`', 'Kokoro': '`pip install kokoro`' },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: '실제 사용 예시',
        content: [
          '이 명령어들은 각 프로젝트가 공식 문서화한 설치 및 API 패턴을 따릅니다. CLI 플래그와 패키지 이름은 릴리스마다 변경될 수 있으므로, 배포 전에 각 프로젝트의 최신 GitHub/Hugging Face 문서를 확인하십시오.',
        ],
        codeBlock: `# ── Piper: 설치 및 합성 ─────────────────────────────
pip install piper-tts
python3 -m piper_tts.download_voices en_US-lessac-medium
python3 -m piper_tts -m en_US-lessac-medium -f test.wav -- "This is a test."

# Piper Python API
import wave
from piper_tts import PiperVoice
voice = PiperVoice.load("en_US-lessac-medium.onnx")
with wave.open("test.wav", "wb") as wav_file:
    voice.synthesize_wav("Fast, local speech synthesis.", wav_file)

# ── Kokoro: 설치 및 합성 ────────────────────────────
pip install kokoro soundfile

# Kokoro Python API (Hugging Face의 hexgrad/Kokoro-82M 기준)
from kokoro import KPipeline
import soundfile as sf

pipeline = KPipeline(lang_code="a")  # "a" = 미국 영어
generator = pipeline(
    "Kokoro produces noticeably natural-sounding speech from a small model.",
    voice="af_heart",
)
for i, (gs, ps, audio) in enumerate(generator):
    sf.write(f"output_{i}.wav", audio, 24000)`,
        codeLanguage: 'python',
        note: 'Piper의 CLI와 Python API는 GitHub 프로젝트의 docs/CLI.md와 docs/API_PYTHON.md에 문서화되어 있습니다. Kokoro의 파이프라인 API, 음성 이름, 언어 코드는 [Hugging Face 모델 카드](https://huggingface.co/hexgrad/Kokoro-82M)에 문서화되어 있습니다——Kokoro 릴리스마다 API가 변경되었으므로 배포 전에 현재 버전을 확인하십시오. Piper 1.9.0부터 Python 패키지 이름은 `piper_tts`입니다. `import piper`와 `python3 -m piper`는 아직 작동하지만 지원 중단 예정이며 2.0에서 제거됩니다. Kokoro 0.9.4에는 Python 3.10~3.12가 필요합니다.',
        items: [
          '**Piper는 시작이 더 빠릅니다.** 음성별 ONNX 모델이 빠르게 로드되고 CPU에서 합성이 거의 즉각적이므로, 제한된 하드웨어에서 대화형 음성 비서로 흔히 선택됩니다.',
          '**Kokoro의 파이프라인은 합성을 청크로 묶습니다**(위의 `gs`/`ps`/`audio` 튜플). 긴 텍스트에 대해 단일 호출이 연속된 하나의 오디오 버퍼를 반환한다고 가정하기 전에 알아둘 가치가 있습니다.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: '라이선스와 비용',
        content: [
          '**Piper의 현재 활발히 관리되는 저장소인 [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)은 GPL-3.0-or-later 라이선스입니다.** 이는 원래의 [rhasspy/piper](https://github.com/rhasspy/piper) 저장소에서 변경된 것으로, 이 저장소는 2025년 10월 6일에 아카이브(읽기 전용으로 전환)되기 전까지는 MIT 라이선스였으며, 현재도 그 MIT 라이선스 하에 계속 이용할 수 있지만 더 이상 관리되지 않습니다. GPL-3.0은 카피레프트 라이선스입니다. 음성을 생성하기 위해 Piper를 상업적으로도 무료로 사용할 수 있지만, Piper 자체 소스 코드의 수정 버전을 배포하는 경우 해당 수정본을 동일한 GPL-3.0 조건으로 공개해야 합니다. Piper를 수정하지 않은 외부 도구로 사용하는 경우(CLI, Python 패키지, 또는 별도 프로세스로 호출되는 웹 서버) 일반적으로 애플리케이션의 나머지 부분이 GPL 대상이 되지는 않지만, 정확한 경계는 코드가 Piper의 코드와 얼마나 밀접하게 결합되어 있는지에 달려 있습니다——이는 법률 자문이 아니므로, 구체적인 배포에 대해서는 변호사와 상담하십시오.',
          '**GPL-3.0 라이선스는 Piper 소프트웨어에 적용되며, 모든 음성에 적용되는 것은 아닙니다.** [piper-voices 저장소](https://huggingface.co/rhasspy/piper-voices/tree/main)의 각 음성에는 데이터세트 라이선스를 명시한 MODEL_CARD가 있습니다. 예를 들어 `de_DE-thorsten`은 CC0, `fr_FR-siwis`는 CC BY 4.0이지만, `en_US-ryan`, `ko_KR-kss`, `ja_JP-hi_fi_captain`은 CC BY-NC-SA 4.0(비상업용)이며, `en_GB-alan`은 상업적 이용이 허가되지 않았다고 명시합니다. 위 명령어에서 사용한 `en_US-lessac` 음성은 데이터세트에 대해 연구용 라이선스를 안내합니다. [프로젝트 문서](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md)도 일부 음성의 라이선스가 제한적일 수 있으니 확인하라고 안내합니다. 이는 법률 자문이 아닙니다.',
          '**Kokoro는 Apache-2.0 라이선스입니다**. 이는 [Hugging Face 모델 카드](https://huggingface.co/hexgrad/Kokoro-82M)에서 확인됩니다. Apache-2.0은 카피레프트 의무가 없는 관대한 라이선스입니다——라이선스의 표준 저작자 표시 및 특허 허여 조건을 따르는 한, 자신의 소스 코드를 공개할 필요 없이 클로즈드 소스 상업 제품을 포함하여 Kokoro를 사용, 수정, 재배포할 수 있습니다.',
          '**두 엔진 모두 유료 등급, 구독, 또는 라이선스 요금이 없습니다.** 유일한 비용은 실행에 사용하는 하드웨어와 자신의 개발 시간입니다. 대신 상업적 음성 복제를 갖춘 관리형 유료 클라우드 TTS API를 원한다면, PromptQuorum의 [ElevenLabs와 로컬 TTS 비교](/ko/power-local-llm/elevenlabs-vs-local-tts-piper-xtts)를 참조하십시오.',
        ],
        faqs: [
          { q: 'Kokoro TTS는 상업적 이용이 무료입니까?', a: '예. Kokoro는 카피레프트 의무가 없는 관대한 라이선스인 Apache-2.0이므로, 라이선스의 표준 저작자 표시 및 특허 허여 조건을 따르는 한 자신의 소스 코드를 공개할 필요 없이 클로즈드 소스 상업 제품에 사용할 수 있습니다. 이는 법률 자문이 아닙니다——상업적 배포 전에 Apache-2.0 라이선스를 직접 읽어보십시오.' },
          { q: 'Piper는 상업적 이용이 무료입니까?', a: '소프트웨어는 GPL-3.0-or-later에 따라 상업적으로 사용할 수 있으며, 이 라이선스는 주로 Piper 자체나 수정 버전을 배포할 때 조건을 부과합니다. 음성은 별개의 문제입니다. `en_US-ryan`이나 `ko_KR-kss`처럼 MODEL_CARD에 비상업용 라이선스를 명시한 음성이 있습니다. 사용하려는 음성의 카드를 확인하십시오. 이는 법률 자문이 아닙니다.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누가 어떤 것을 사용해야 하는가',
        content: [
          '**CPU 사이클이나 메모리가 심하게 제한된 임베디드 기기, 음성 비서, 모든 배포에는 Piper를 선택하십시오.** 오디오 품질이 우선순위이고 최소한 적당한 CPU 또는 GPU 예산을 투입할 수 있다면 Kokoro를 선택하십시오.',
        ],
        items: [
          '**다음의 경우 Piper를 선택하십시오:** Raspberry Pi나 그와 유사하게 제한된 기기에서 실행 중이거나, 첫 오디오까지의 지연 시간을 가능한 한 최소화해야 하거나, Piper가 기본 로컬 TTS 엔진인 [Home Assistant](https://www.home-assistant.io/)의 음성 파이프라인과 통합하는 경우.',
          '**다음의 경우 Kokoro를 선택하십시오:** 오디오북, 내레이션, 또는 청취자가 기계적인 음성을 알아차릴 만한 콘텐츠를 제작 중이며, 절대적인 최소치를 넘어서는 CPU 또는 GPU 여유가 있는 경우.',
          '**다음의 경우 둘 다 선택하지 말고 대신 XTTS v2를 참조하십시오:** 짧은 참조 클립에서 특정 인물의 목소리를 복제해야 하는 경우——Piper와 Kokoro 모두 고정된 사전 학습 음성만 사용하며, 둘 다 음성 복제를 수행하지 않습니다. 복제 가능한 대안과 해당 라이선스에 대해서는 PromptQuorum의 [XTTS v2 리뷰](/ko/power-local-llm/xtts-v2-review)(비상업적 라이선스) 또는 [로컬 TTS 라이선스 가이드](/ko/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts)를 참조하십시오.',
          '**다음의 경우 둘 다 선택하지 말고 대신 ElevenLabs 비교를 참조하십시오:** 명확한 유료 라이선스를 갖춘 상업 등급 음성 복제가 필요하고 셀프 호스팅을 원하지 않는 경우. PromptQuorum의 [ElevenLabs와 로컬 TTS](/ko/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) 비교를 참조하십시오.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: '둘 다 적합하지 않은 용도',
        content: [
          'Piper와 Kokoro는 둘 다 고정 음성, 복제 불가능한 TTS 엔진입니다. 다음 상황에는 둘 다 적합한 도구가 아닙니다.',
        ],
        items: [
          '**샘플 클립에서 특정 인물의 목소리를 복제하는 것.** 두 엔진 모두 사전 학습된 음성만 제공합니다——짧은 참조 녹음으로부터 이전에 들어본 적 없는 새로운 목소리로 음성을 생성하는 메커니즘은 어느 쪽에도 없습니다. 대신 비상업적 라이선스에 유의하여 [XTTS v2](/ko/power-local-llm/xtts-v2-review)를 참조하십시오.',
          '**감정 표현이 풍부한 비음성 오디오(웃음소리, 한숨, 주변음).** 두 엔진 모두 음성을 합성할 뿐, [Bark](/ko/power-local-llm/bark-tts-review)와 같은 모델이 대상으로 하는 더 넓은 표현적 오디오 범위는 다루지 않습니다.',
          '**참조 음성을 이용한 제로샷 스타일 전이.** Piper와 Kokoro는 이 기능을 제공하지 않습니다. PromptQuorum의 [StyleTTS 2 리뷰](/ko/power-local-llm/styletts-2-review)는 Kokoro와 관련된 아키텍처를 가지며 LibriTTS 체크포인트로 이를 지원하는 모델을 다룹니다.',
          '**Piper 자체 소스 코드를 수정하는 클로즈드 소스 제품 내부의 GPL-3.0 코드베이스.** 배포 계획에 수정된 Piper 소스 코드를 포크하거나 정적으로 링크하여 클로즈드 소스 바이너리에 포함시키는 것이 포함된다면, Piper의 현재 GPL-3.0-or-later 라이선스는 실질적인 제약이 됩니다——Kokoro의 Apache-2.0 라이선스에는 이러한 제약이 없습니다.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '대안',
        itemHeadings: true,
        columns: ['도구', '최적 용도', '라이선스'],
        rows: [
          { '도구': '[XTTS v2](/ko/power-local-llm/xtts-v2-review)', '최적 용도': '6초 참조 오디오로부터의 음성 복제', '라이선스': 'CPML(비상업적)' },
          { '도구': '[Coqui TTS 툴킷](/ko/power-local-llm/coqui-tts-review)', '최적 용도': 'XTTS v2 및 기타 모델을 실행하는 소프트웨어', '라이선스': 'MPL-2.0(툴킷만)' },
          { '도구': '[Bark](/ko/power-local-llm/bark-tts-review)', '최적 용도': '표현력 있는 비음성 오디오——웃음소리, 한숨, 주변음', '라이선스': 'MIT' },
          { '도구': '[StyleTTS 2](/ko/power-local-llm/styletts-2-review)', '최적 용도': '영어 내레이션, 참조 음성 기반 제로샷 스타일 전이', '라이선스': 'MIT' },
          { '도구': '[ElevenLabs](https://elevenlabs.io)', '최적 용도': '상업적 음성 복제를 갖춘 관리형 클라우드 API', '라이선스': '독점(유료 클라우드 API)' },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: 'Piper와 Kokoro TTS의 주요 차이점은 무엇입니까?', a: 'Piper는 속도와 최소한의 리소스 사용에 최적화된 경량의 완전 로컬 신경망 TTS 엔진으로, Raspberry Pi를 포함한 CPU 전용 하드웨어에서 실시간으로 실행됩니다. Kokoro는 눈에 띄게 더 자연스러운 오디오를 생성하는 8,200만 파라미터 오픈 웨이트 모델로, 약간 더 많은 컴퓨팅 성능이 필요하지만 여전히 CPU나 적당한 GPU에서 실행됩니다.' },
          { q: 'Piper와 Kokoro 중 어느 쪽이 더 자연스럽게 들립니까?', a: '커뮤니티 청취 비교에서는 Kokoro가 Piper보다 더 자연스럽게 들린다는 평가가 널리 보고됩니다. PromptQuorum은 두 엔진을 직접 비교하는, 독립적으로 검증된 권위 있는 단일 수치 벤치마크를 찾을 수 없었습니다——따라서 이를 측정된 점수가 아니라 정성적이고 널리 보고된 커뮤니티의 인상으로 취급하십시오.' },
          { q: 'Piper나 Kokoro는 음성 복제를 지원합니까?', a: '아니요. 두 엔진 모두 선택 가능한 고정된 사전 학습 음성 세트를 제공합니다——둘 다 짧은 참조 오디오 샘플로부터 새로운 음성을 복제하지 않습니다. 음성 복제가 필요하다면 비상업적 라이선스에 유의하여 PromptQuorum의 XTTS v2 리뷰를 참조하십시오.' },
          { q: 'GPU 없이 Kokoro를 실행할 수 있습니까?', a: '예. 8,200만 파라미터의 Kokoro는 CPU에서 실행되며, 적당한 GPU가 있으면 합성 속도가 빨라집니다. 더 큰 TTS나 음성 복제 모델이 흔히 요구하는 것과 같은 GPU 하드웨어는 필요하지 않습니다.' },
          { q: 'Piper는 Raspberry Pi에서 실행할 수 있습니까?', a: '예——Raspberry Pi에서 CPU 전용 실시간 합성은 Piper의 주요 설계 목표 중 하나이며, Raspberry Pi 하드웨어에서 자주 실행되는 Home Assistant의 음성 파이프라인에서 기본 로컬 텍스트 음성 변환 엔진입니다.' },
          { q: 'Kokoro는 어떤 라이선스를 사용합니까?', a: 'Kokoro는 카피레프트 의무가 없는 관대한 라이선스인 Apache-2.0이며, 이는 Hugging Face 모델 카드에서 확인됩니다. 라이선스의 표준 저작자 표시 및 특허 허여 조건을 따르는 한, 자신의 소스 코드를 공개할 필요 없이 클로즈드 소스 상업 제품에 사용할 수 있습니다.' },
          { q: 'Piper는 어떤 라이선스를 사용합니까?', a: 'Piper의 현재 활발히 관리되는 저장소(OHF-Voice/piper1-gpl)는 GPL-3.0-or-later 라이선스입니다. 원래의, 현재는 아카이브된 rhasspy/piper 저장소는 MIT 라이선스였습니다. GPL-3.0은 수정 여부와 관계없이 Piper 자체를 배포할 때 소스 코드 제공 같은 조건을 부과합니다. 본인이 사용하는 것만으로는 조건이 발생하지 않습니다. 자신의 애플리케이션에 어디까지 미치는지는 연결 방식에 따라 다르므로, 배포 전에 법률 자문을 받으십시오.' },
          { q: 'Piper와 Kokoro는 누가 관리합니까?', a: 'Piper는 원래 Rhasspy 음성 비서 프로젝트 내에서 Michael Hansen이 만들었습니다. 현재의 활발한 개발은 Home Assistant를 뒷받침하는 비영리 단체인 Open Home Foundation이 관리합니다. Kokoro는 hexgrad로 알려진 개발자가 공개했으며 Hugging Face를 통해 배포됩니다.' },
          { q: 'Piper와 Kokoro는 몇 개 언어를 지원합니까?', a: 'Hugging Face 모델 카드에 따르면 Kokoro의 내장 54개 음성은 미국 및 영국 영어, 스페인어, 프랑스어, 힌디어, 이탈리아어, 일본어, 브라질 포르투갈어, 중국어 표준어를 포함한 8개 언어 및 억양 그룹에 걸쳐 있습니다. Piper의 음성 카탈로그는 더 크고 더 파편화되어 있습니다——다양한 커뮤니티 구성원이 기여한 수십 개의 언어와 지역 변형이 있으며 음성마다 품질이 다릅니다.' },
          { q: "Piper의 최신 버전은 무엇인가요?", a: "GitHub의 최신 릴리스는 2026년 12월 11일에 공개된 [Piper 1.9.1](https://github.com/OHF-Voice/piper1-gpl/releases/tag/v1.9.1)입니다. 1.9 시리즈에서 Python 패키지 이름이 piper_tts로 바뀌었습니다. PromptQuorum은 이 버전을 테스트하지 않았습니다." },
          { q: "Python에서 Kokoro로 음성 합성을 하려면 어떻게 합니까?", a: "Python 3.10~3.12에서 pip install kokoro soundfile로 설치하고, 영어의 예비 처리와 일부 언어에 쓰이는 espeak-ng도 설치합니다. 언어 코드로 KPipeline을 만들고 텍스트와 음성 이름을 전달한 뒤, 반환되는 각 구간을 24 kHz 오디오로 저장합니다. [Kokoro README](https://github.com/hexgrad/kokoro)에는 속도 설정, 긴 텍스트 분할 패턴, 추가 패키지 misaki[ja]와 misaki[zh], Apple Silicon GPU용 대체 변수도 나와 있습니다." },
          { q: "Piper와 Kokoro는 한국어를 지원합니까?", a: "Kokoro의 [음성 목록](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md)에는 한국어가 없습니다(독일어도 없음). Piper의 [음성 카탈로그](https://huggingface.co/rhasspy/piper-voices/tree/main)에는 한국어 음성 ko_KR-kss가 있으며 Piper 1.5 이상이 필요합니다. 이 음성의 MODEL_CARD 라이선스는 CC BY-NC-SA 4.0(비상업용)이므로 상업적 이용에는 적합하지 않습니다." },
          { q: "Piper와 Kokoro의 대안은 무엇입니까?", a: "짧은 샘플로 목소리를 복제하려면 XTTS v2(모델 라이선스 비상업용), 웃음 같은 비언어 소리는 Bark, 영어 참조 음성의 스타일 전이는 StyleTTS 2, 로컬 AI 대신 유료 클라우드 API를 원하면 ElevenLabs입니다. 위의 대안 표에 링크가 있습니다." },
          { q: "Kokoro는 LLM입니까?", a: "아닙니다. Kokoro는 텍스트를 음성으로 바꾸는 음성 합성 모델이며 답변을 생성하지 않습니다. 음성 비서를 만들려면 답변을 작성하는 로컬 LLM과 마이크 입력을 받아쓰는 음성 인식 모델을 함께 사용합니다." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'Piper와 Kokoro는 정확히 같은 용도를 두고 경쟁하지 않습니다. 제약이 하드웨어일 때——Raspberry Pi, 임베디드 기기, CPU만으로 즉각 응답해야 하는 음성 비서——Piper가 올바른 선택이며, 수정된 Piper 소스 코드를 재배포하지 않는 한 그 GPL-3.0-or-later 라이선스는 상업적 이용을 허용하며, Piper 자체를 배포할 때는 조건이 있습니다. 제약이 오디오 품질일 때는 Kokoro가 올바른 선택입니다. 8,200만 파라미터임에도 여전히 작고 CPU 친화적이지만, 커뮤니티 청취 비교에서는 일관되게 Piper보다 더 자연스럽다고 평가되며, Apache-2.0 라이선스에는 카피레프트 제약이 전혀 없습니다. 두 도구 모두 샘플 클립에서 음성을 복제하지 않습니다——그것이 실제로 필요한 것이라면 이 비교는 답이 아닙니다. 대신 PromptQuorum의 [XTTS v2 리뷰](/ko/power-local-llm/xtts-v2-review)나, 관리형 상업 옵션을 위한 [ElevenLabs 비교](/ko/power-local-llm/elevenlabs-vs-local-tts-piper-xtts)를 참조하십시오. 확신이 서지 않는다면 가장 마찰이 적은 설치와 가장 빠른 결과를 위해 Piper로 시작하고, 출력 품질이 기준에 미치지 못하면 Kokoro로 전환하십시오. 또한 Piper의 각 음성에는 별도의 라이선스가 있으며, 일부 음성은 상업적 이용을 허용하지 않습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Hugging Face의 Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) — 모델 카드: 파라미터, 아키텍처, 라이선스, 음성, 공개일.',
          '[GitHub의 hexgrad/kokoro](https://github.com/hexgrad/kokoro) — Kokoro 파이프라인 소스 및 API 문서.',
          '[GitHub의 OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) — 현재 활발히 관리되는 Piper 저장소, 그 라이선스 및 문서.',
          '[GitHub의 rhasspy/piper](https://github.com/rhasspy/piper) — 원래의, 현재는 아카이브된 MIT 라이선스 저장소.',
          '[Piper TTS 리뷰](/ko/power-local-llm/piper-tts-review) — 2025년 재라이선스 이력을 포함한, PromptQuorum의 Piper 전용 리뷰.',
          '[Hugging Face의 piper-voices](https://huggingface.co/rhasspy/piper-voices/tree/main): 음성 파일과 각 음성의 MODEL_CARD 라이선스.',
          '[Kokoro VOICES.md](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md): 언어별 음성.',
          '[PyPI의 kokoro](https://pypi.org/project/kokoro/): 패키지 버전과 지원 Python 버전.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[Piper TTS 리뷰](/ko/power-local-llm/piper-tts-review) — 역사와 재라이선스를 포함한 Piper의 전체 리뷰.',
          '[XTTS v2 리뷰](/ko/power-local-llm/xtts-v2-review) — Piper도 Kokoro도 제공하지 않는 음성 복제가 실제로 필요한 독자를 위한 것.',
          '[로컬 TTS 및 음성 복제 라이선스: Piper, XTTS v2, F5-TTS, Coqui](/ko/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — 주요 로컬 TTS 엔진 전반의 라이선스 심층 분석.',
          '[ElevenLabs vs Piper vs XTTS v2](/ko/power-local-llm/elevenlabs-vs-local-tts-piper-xtts) — 셀프 호스팅 여부를 결정하려는 독자를 위한 클라우드 대 로컬 비교.',
          '[StyleTTS 2 리뷰](/ko/power-local-llm/styletts-2-review) — Kokoro와 유사한 기본 아키텍처를 가진, 관련된 고품질의 TTS 모델.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Piper vs Kokoro TTS(2026): 어떤 로컬 음성 엔진을 사용해야 합니까?',
      description:
        'Piper와 Kokoro TTS 비교: Piper는 더 빠르고 가볍습니다(Raspberry Pi에서 GPU 없이 실행). Kokoro(8,200만 파라미터)는 더 자연스럽게 들립니다. 라이선스, 설치 명령어, 선택 방법.',
      url: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts',
      inLanguage: 'ko',
      datePublished: '2026-09-11',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '로컬 셀프 호스팅 텍스트 음성 변환 엔진을 평가하는 개발자' },
      about: [
        { '@type': 'Thing', name: 'Piper' },
        { '@type': 'Thing', name: 'Kokoro' },
        { '@type': 'Thing', name: '텍스트 음성 변환' },
        { '@type': 'Thing', name: '로컬 TTS' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Piper vs Kokoro TTS(2026)', item: 'https://www.promptquorum.com/power-local-llm/piper-vs-kokoro-tts' },
      ],
    },
  },
}
