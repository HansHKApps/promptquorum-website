import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-en.webp',
    title: 'Whisper on Apple Silicon 2026: Metal Benchmarks, Core ML Setup, M1–M5 Speed Guide',
    seoTitle: 'Whisper STT on Apple Silicon 2026: Metal Benchmarks M1–M5',
    intro: 'Whisper speech-to-text on Apple Silicon: Metal and Core ML benchmarks for M1 through M5 Max. Setup guide, model selection, real-time transcription.',
    metaDescription: 'Whisper on Mac: Metal GPU benchmarks M1–M5, setup, real-time transcription. Large-v3 runs 10× real-time on M5 Pro. Core ML guide.',
    twitterDescription: 'Whisper on M5 Pro: large-v3 at 10× real-time via Metal. Benchmarks, Core ML setup, real-time STT guide.',
    publishDate: '2026-05-15',
    dateModified: '2026-11-19',
    last_full_refresh: '2026-11-19',
    next_seo_review_due: '2027-02-19',
    last_seo_review: '2026-11-19',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3'],
    current_hardware_mentioned: ['M1', 'M4', 'M5 Pro', 'M5 Max', 'M6', 'M5 Ultra'],
    audience: 'Mac users implementing speech-to-text locally.',
    readTime: '14 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', 'speech to text local', 'real-time transcription', 'Apple Silicon benchmarks'],
    leadAnswerBlock: '**Whisper large-v3 on M5 Pro: 10–12× real-time. Metal GPU automatic. Large-v3-turbo balances speed + accuracy at 14–18×. Zero cost, fully offline.**',
    quickAnswerTop: {
      en: {
        question: 'How fast is Whisper on Mac?',
        answer: 'Whisper tiny: 48–60× real-time. Small: 22–34× real-time. Large-v3: 5–14× real-time (M1→M5 Pro). Large-v3-turbo: 14–18× real-time on M5 base.',
        bullets: ['Tiny: 48–60× real-time (fast, lower accuracy)', 'Small: 22–34× real-time (balanced)', 'Large-v3-turbo: 14–18× real-time (best speed/quality)', 'Large-v3: 5–14× real-time (best accuracy)', 'Metal GPU acceleration automatic', 'Zero cost, fully offline'],
        updatedDate: '2026-05-15',
      },
      de: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      fr: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      ja: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      zh: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Full Benchmark Table (M1–M5)', anchor: '#table' },
      { label: 'Whisper Model Sizes', anchor: '#model-sizes' },
      { label: 'Metal vs Core ML vs ANE', anchor: '#metal-vs-coreml' },
      { label: 'Setup: whisper.cpp', anchor: '#setup' },
      { label: 'Real-Time Streaming', anchor: '#realtime' },
      { label: 'Voice Assistant Pipeline', anchor: '#integration' },
      { label: 'Best Config by Mac', anchor: '#model-choice' },
      { label: 'Local vs Cloud STT', anchor: '#cloud-comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Articles', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'On Apple Silicon, Metal-accelerated whisper.cpp transcribes Whisper large-v3 at roughly 2–3x real-time on the original M1 and at a community-reported 10–14x real-time on M5 Pro/M5 Max, with large-v3-turbo and distil-large-v3 cutting latency further for a small accuracy trade-off.' },
          { type: 'plain-terms', text: "Whisper is OpenAI's open speech-to-text model. On a Mac it runs fully on-device through whisper.cpp's Metal GPU support, so audio turns into text faster than it plays back, with no upload, no subscription, and no per-minute fee. The speed numbers below are compiled from whisper.cpp's own benchmark suite and community-reported runs, not from PromptQuorum's own lab testing." },
        ],
        items: [
          'Large-v3 (best accuracy, 2.5% English WER): 2–3x real-time on M1, 10–12x on M5 Pro, 12–14x on M5 Max.',
          "Large-v3-turbo and distil-large-v3 reach about 95% of large-v3's accuracy at 4–6x the speed — the default pick for real-time use.",
          'Metal acceleration (via whisper.cpp) is the easiest setup for every M-series chip; Core ML adds 15–20% speed on some workloads but needs a model-conversion step.',
          'Running Whisper locally carries no per-minute or subscription fee, unlike metered cloud speech-to-text APIs, and audio never leaves the machine.',
          'The M6 Mac mini and M5 Ultra Mac Studio (announced August 25, 2026) have no independent Whisper/Metal benchmarks yet — see the caveat in the table below.',
        ],
      },
      table: {
        id: 'table',
        title: 'Full Benchmark Table: Whisper Performance on Apple Silicon (M1–M5)',
        tableFormat: true,
        columns: ['Chip', 'Tiny', 'Base', 'Small', 'Medium', 'Large-v3'],
        rows: [
          { chip: 'M1', tiny: '32×', base: '20×', small: '12×', medium: '5×', 'large-v3': '2–3×' },
          { chip: 'M1 Pro', tiny: '38×', base: '24×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { chip: 'M1 Max', tiny: '45×', base: '30×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { chip: 'M1 Ultra', tiny: '55×', base: '38×', small: '28×', medium: '14×', 'large-v3': '7–9×' },
          { chip: 'M2', tiny: '36×', base: '23×', small: '14×', medium: '6×', 'large-v3': '3–4×' },
          { chip: 'M2 Pro', tiny: '42×', base: '28×', small: '20×', medium: '9×', 'large-v3': '4–5×' },
          { chip: 'M2 Max', tiny: '50×', base: '35×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { chip: 'M2 Ultra', tiny: '60×', base: '42×', small: '32×', medium: '17×', 'large-v3': '9–11×' },
          { chip: 'M3', tiny: '40×', base: '26×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { chip: 'M3 Pro', tiny: '46×', base: '32×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { chip: 'M3 Max', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '7–9×' },
          { chip: 'M4', tiny: '44×', base: '30×', small: '18×', medium: '8×', 'large-v3': '4–5×' },
          { chip: 'M4 Pro', tiny: '50×', base: '36×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { chip: 'M4 Max', tiny: '60×', base: '44×', small: '34×', medium: '16×', 'large-v3': '8–10×' },
          { chip: 'M5 (base)', tiny: '48×', base: '34×', small: '22×', medium: '10×', 'large-v3': '5–7×' },
          { chip: 'M5 Pro', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '10–12×' },
          { chip: 'M5 Max', tiny: '65×', base: '48×', small: '38×', medium: '18×', 'large-v3': '12–14×' },
        ],
        note: '×N real-time = N seconds of audio transcribed in 1 second. Benchmarks via whisper.cpp with Metal acceleration. All M1 Pro+ can run large-v3 in real-time or faster. M4-generation figures above are historical, previous-generation reference points. Apple refreshed the Mac mini (M6, from $899, 32GB unified memory, 170GB/s bandwidth; M5 Pro, from $1,699, 64GB, 307GB/s) and Mac Studio (M5 Max, from $2,499, 128GB; M5 Ultra, from $5,499, up to 512GB, shipping late October 2026) lineup on August 25, 2026, both shipping September 22, 2026. The M6 and M5 Ultra chips have no independent Whisper/Metal benchmarks yet. All figures in this table are compiled from the whisper.cpp project\'s own benchmark suite and community-reported runs, not from PromptQuorum\'s own lab testing; PromptQuorum has not independently tested the new Mac mini/Studio retail units and will update this table once verified third-party numbers exist.',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'Whisper large-v3 real-time speed by Apple Silicon chip: M1 runs 2–3×, M5 Pro 10–12×, M5 Max 12–14× real-time via Metal GPU acceleration in whisper.cpp.',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Whisper Model Sizes — Which One Should You Use?',
        tableFormat: true,
        columns: ['Model', 'Parameters', 'Disk Size', 'RAM Usage', 'English WER', 'Best For'],
        rows: [
          { model: 'tiny', parameters: '39M', 'disk size': '75 MB', 'ram usage': '~1 GB', 'english wer': '7.6%', 'best for': 'Real-time, lowest accuracy' },
          { model: 'base', parameters: '74M', 'disk size': '142 MB', 'ram usage': '~1 GB', 'english wer': '5.0%', 'best for': 'Real-time on older Macs' },
          { model: 'small', parameters: '244M', 'disk size': '466 MB', 'ram usage': '~2 GB', 'english wer': '3.4%', 'best for': 'Balanced speed/quality' },
          { model: 'medium', parameters: '769M', 'disk size': '1.5 GB', 'ram usage': '~5 GB', 'english wer': '2.9%', 'best for': 'High quality, slower' },
          { model: 'large-v3', parameters: '1.55B', 'disk size': '3.0 GB', 'ram usage': '~10 GB', 'english wer': '2.5%', 'best for': 'Best accuracy' },
          { model: 'large-v3-turbo', parameters: '809M', 'disk size': '1.6 GB', 'ram usage': '~6 GB', 'english wer': '2.7%', 'best for': 'Best speed/quality balance' },
          { model: 'distil-large-v3', parameters: '756M', 'disk size': '1.5 GB', 'ram usage': '~5 GB', 'english wer': '2.6%', 'best for': '6× faster than large-v3' },
        ],
        note: 'WER (Word Error Rate) on English LibriSpeech test set. Large-v3-turbo and distil-large-v3 are the sweet spot for real-time on most Macs — near-large-v3 quality at 4–6× the speed.'
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine: Which Backend?',
        content: [
          'Apple Silicon offers three acceleration paths for Whisper. Each has tradeoffs.',
          '',
          'Metal (via whisper.cpp) — Recommended: Uses Apple Metal GPU framework, compatible with all M-series chips, 10–12× real-time on large-v3 (M5 Pro), setup via make WHISPER_METAL=1. Best for: most users, easiest setup, proven performance.',
          '',
          'Core ML (via Apple Core ML format) — Advanced: Uses Apple machine learning framework, can target Neural Engine (ANE) for some operations, 15–20% faster on some workloads, requires model conversion (10–15 min setup). Best for: power users wanting maximum speed.',
          '',
          'Apple Neural Engine (ANE) — Limited Use: Dedicated AI accelerator on all M-series chips, not directly accessible (must go through Core ML), Whisper doesn\'t fully utilize ANE due to architecture mismatch, works best at small models (tiny, base). Best for: tiny/base Whisper on battery-constrained laptops.',
          '',
          'Decision Matrix: First-time setup → Metal (whisper.cpp). Maximum speed on large-v3 → Metal (whisper.cpp). Battery-powered laptop, base model → Core ML with ANE. Production server → Metal (proven, reliable). Real-time transcription → Metal with streaming mode. Cloud deployment to Mac instances → Metal (containerizable).'
        ],
        items: [
          'Metal (whisper.cpp): Faster, widely compatible, simplest setup',
          'Core ML: Neural Engine optimization, 15–20% speed gain on some workloads (requires conversion)',
          'Apple Neural Engine: Limited benefit for large models, best for tiny/base on laptops'
        ]
      },
      setup: {
        id: 'setup',
        title: 'Setup: whisper.cpp with Metal Acceleration',
        numberedItems: [
          { title: 'Install dependencies', whyItMatters: 'xcode-select --install (Xcode tools)\nbrew install ffmpeg (audio conversion)' },
          { title: 'Clone and build whisper.cpp with Metal', whyItMatters: 'git clone https://github.com/ggerganov/whisper.cpp\ncd whisper.cpp\nmake WHISPER_METAL=1\n./main -h | grep -i metal' },
          { title: 'Download a model', whyItMatters: 'bash ./models/download-ggml-model.sh small (466 MB, real-time)\nbash ./models/download-ggml-model.sh large-v3 (3 GB, best quality)\nbash ./models/download-ggml-model.sh large-v3-turbo (1.6 GB, balanced)' },
          { title: 'Transcribe an audio file', whyItMatters: './main -m models/ggml-large-v3.bin -f /path/to/audio.wav\n./main -m models/ggml-large-v3.bin -f audio.wav -oj (JSON)\n./main -m models/ggml-large-v3.bin -f audio.wav -l en (specify language)' },
          { title: 'Convert non-WAV audio first', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./main -m models/ggml-large-v3.bin -f output.wav' }
        ]
      },
      realtime: {
        id: 'realtime',
        title: 'Real-Time Streaming Transcription (Live Microphone)',
        content: [
          'For live transcription from microphone — voice assistants, meeting transcription, accessibility tools.',
          '',
          'Option 1: whisper.cpp stream mode',
          './stream -m models/ggml-small.bin --step 500 --length 5000',
          '# --step 500: process every 500ms',
          '# --length 5000: keep last 5 seconds context',
          '',
          'Option 2: Python with faster-whisper (see code block below)',
          '',
          'Latency on M5 Pro: small model ~200ms, large-v3-turbo ~400–600ms, large-v3 ~800ms–1.2s behind real-time.'
        ],
        codeBlock: `import sounddevice as sd
import numpy as np
from faster_whisper import WhisperModel

model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
buffer = []
chunk_duration = 3
sample_rate = 16000

def callback(indata, frames, time, status):
    buffer.append(indata.copy())
    if len(buffer) * 1024 / sample_rate >= chunk_duration:
        audio = np.concatenate(buffer).flatten().astype(np.float32)
        segments, _ = model.transcribe(audio, beam_size=5)
        for segment in segments:
            print(segment.text)
        buffer.clear()

with sd.InputStream(callback=callback, channels=1, samplerate=sample_rate):
    print("Listening... (Ctrl+C to stop)")
    while True:
        sd.sleep(1000)`,
        codeLanguage: 'python'
      },
      integration: {
        id: 'integration',
        title: 'Voice Assistant Pipeline: Whisper + Ollama + Piper TTS',
        content: 'Complete code for a local voice assistant running entirely on Apple Silicon.',
        codeBlock: `import sounddevice as sd
import numpy as np
import requests
import subprocess
from faster_whisper import WhisperModel

WHISPER_MODEL = "large-v3-turbo"
OLLAMA_URL = "http://localhost:11434/api/chat"
LLM_MODEL = "llama3.1:8b"
SAMPLE_RATE = 16000

whisper = WhisperModel(WHISPER_MODEL, device="cpu", compute_type="int8")

def record_audio(duration=5):
    print("Listening...")
    audio = sd.rec(int(duration * SAMPLE_RATE),
                   samplerate=SAMPLE_RATE,
                   channels=1,
                   dtype=np.float32)
    sd.wait()
    return audio.flatten()

def transcribe(audio):
    segments, _ = whisper.transcribe(audio, beam_size=5)
    return " ".join([seg.text for seg in segments])

def llm_respond(user_text):
    response = requests.post(OLLAMA_URL, json={
        "model": LLM_MODEL,
        "messages": [{"role": "user", "content": user_text}],
        "stream": False
    })
    return response.json()["message"]["content"]

def speak(text):
    subprocess.run(
        ["piper", "--model", "en_US-amy-medium.onnx"],
        input=text.encode(),
        check=True
    )

while True:
    audio = record_audio(duration=5)
    user_text = transcribe(audio)
    print(f"You: {user_text}")
    if not user_text.strip():
        continue
    response = llm_respond(user_text)
    print(f"AI: {response}")
    speak(response)`,
        codeLanguage: 'python',
        note: 'Performance on M5 Pro: STT 300ms, LLM 700ms, TTS 200ms. Total end-to-end: ~1.2 seconds.'
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Best Whisper Configuration by Mac Model',
        tableFormat: true,
        columns: ['Mac Config', 'Recommended Model', 'Real-time Multiple', 'Use Case'],
        rows: [
          { 'mac config': 'M1/M2 base 8GB', 'recommended model': 'small', 'real-time multiple': '12–14×', 'use case': 'Light transcription' },
          { 'mac config': 'M1/M2 base 16GB', 'recommended model': 'small or distil-large-v3', 'real-time multiple': '8–15×', 'use case': 'General use' },
          { 'mac config': 'M3/M4 base', 'recommended model': 'distil-large-v3', 'real-time multiple': '12–15×', 'use case': 'Better quality, still fast' },
          { 'mac config': 'M5 base 32GB', 'recommended model': 'large-v3-turbo', 'real-time multiple': '14–18×', 'use case': 'Speed + quality' },
          { 'mac config': 'M5 Pro 36–64GB', 'recommended model': 'large-v3', 'real-time multiple': '10–12×', 'use case': 'Maximum accuracy' },
          { 'mac config': 'M5 Pro + concurrent LLM', 'recommended model': 'large-v3 + Llama 3.1 8B', 'real-time multiple': '10×', 'use case': 'Voice assistant' },
          { 'mac config': 'M5 Max 128GB', 'recommended model': 'large-v3 + LLM + TTS', 'real-time multiple': '12–14×', 'use case': 'Full multimodal stack' },
        ],
        note: 'For real-time voice assistant: use small or large-v3-turbo for lowest latency. For meeting/podcast transcription: use large-v3 for maximum accuracy (1–2 second delay acceptable).'
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: 'Local Whisper vs Cloud Speech-to-Text Services',
        tableFormat: true,
        columns: ['Metric', 'Whisper Local (M5 Pro)', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { metric: 'Cost per hour audio', 'whisper local (m5 pro)': '$0', 'google speech-to-text': '$1.44', 'openai whisper api': '$0.36', assemblyai: '$0.65' },
          { metric: 'Accuracy (English WER)', 'whisper local (m5 pro)': '2.5%', 'google speech-to-text': '4.9%', 'openai whisper api': '2.5%', assemblyai: '3.0%' },
          { metric: 'Latency', 'whisper local (m5 pro)': '100–300ms', 'google speech-to-text': '300–800ms', 'openai whisper api': '500–2000ms', assemblyai: '400–1500ms' },
          { metric: 'Privacy', 'whisper local (m5 pro)': '100% local', 'google speech-to-text': 'Sent to Google', 'openai whisper api': 'Sent to OpenAI', assemblyai: 'Sent to AssemblyAI' },
          { metric: 'Offline capable', 'whisper local (m5 pro)': 'Yes', 'google speech-to-text': 'No', 'openai whisper api': 'No', assemblyai: 'No' },
          { metric: 'Languages', 'whisper local (m5 pro)': '99', 'google speech-to-text': '125+', 'openai whisper api': '99', assemblyai: '50+' },
          { metric: 'Setup', 'whisper local (m5 pro)': '5 minutes', 'google speech-to-text': 'API key', 'openai whisper api': 'API key', assemblyai: 'API key' },
        ],
        note: 'Monthly cost (8 hours/day): Whisper local $3, Google $345, OpenAI $86, AssemblyAI $156 (vendor list pricing, not independently verified by PromptQuorum). For privacy-sensitive work (medical, legal, journalism), local Whisper keeps audio on the machine instead of a third-party server — something a cloud API cannot offer; this is not legal or compliance advice, and full regulatory compliance depends on more than where transcription runs. For high-volume transcription ($100+/month cloud), a local Mac can pay for itself in around 12 months.',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'Local Whisper on M5 Pro vs cloud speech-to-text APIs: $0 vs $0.36–$1.44 per hour, 100–300ms vs 300–2000ms latency, and 100% local privacy vs cloud data transfer.',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'Is Whisper faster than cloud APIs?', a: 'Local on M5 Pro: 10× real-time (100ms latency). Cloud APIs: 100–500ms latency due to network. Local is faster and free.' },
          { q: 'Can Whisper handle multiple speakers?', a: 'Yes, timestamps separate speakers. Use post-processing or diarization tools to identify speaker identity.' },
          { q: 'What language support?', a: '99 languages with auto-detect. Accuracy varies by language — English is 2.5% WER, other languages 5–15% WER.' },
          { q: 'Which Whisper model has the best speed-to-quality ratio?', a: 'Large-v3-turbo or distil-large-v3. Both achieve ~95% of large-v3 accuracy at 4–6× the speed. Recommended for most real-time use cases.' },
          { q: 'Can Whisper handle accented English or non-native speakers?', a: 'Yes, but WER increases. Native English: ~2.5%. Strong accent/non-native: 5–12%. Large-v3 handles accents better than smaller models.' },
          { q: 'Does Whisper work for podcasts and music transcription?', a: 'Podcasts: yes, excellent for spoken-word. Music with lyrics: poor — Whisper is trained for speech. Use specialized models for music.' },
          { q: 'How accurate is Whisper for technical terminology?', a: 'Variable. Common technical terms: good. Highly specialized terms: may transcribe incorrectly. Use --prompt flag with expected vocabulary to improve accuracy.' },
          { q: 'Can I run multiple Whisper instances on one Mac?', a: 'Yes, memory-bound. M5 Pro 36GB: 2 simultaneous large-v3 instances. M5 Max 128GB: 4–6 instances or one instance plus LLM/TTS.' },
        ]
      },
      related: {
        id: 'related',
        title: 'Related Articles',
        items: [
          '[Apple Silicon for Local LLMs: Complete Guide](/local-llms/apple-silicon-local-llm-guide-2026)',
          '[M5 Pro vs M5 Max Benchmarks 2026](/local-llms/m5-pro-max-llm-benchmarks-2026)',
          '[Local Whisper STT Comparison (whisper.cpp vs faster-whisper)](/power-local-llm/local-whisper-stt-comparison)',
          '[Build a Local Voice Assistant](/power-local-llm/build-local-voice-assistant-2026)',
          '[Local TTS and Voice Cloning](/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts)',
          '[Mac Mini M5 as Local AI Server](/local-llms/mac-mini-m5-local-ai-server)',
          '[How Much Unified Memory for Local LLMs?](/local-llms/how-much-unified-memory-for-local-llm)',
          '[Local Multimodal Pipeline](/power-local-llm/local-multimodal-pipeline-voice-vision-text)',
        ]
      }
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-es.webp',
    title: 'Whisper en Apple Silicon 2026: Benchmarks Metal, Configuración Core ML, Guía M1–M5',
    seoTitle: 'Whisper STT en Apple Silicon 2026: Benchmarks Metal M1–M5',
    intro: 'Whisper de reconocimiento de voz en Apple Silicon: benchmarks de Metal y Core ML para M1 hasta M5 Max. Guía de configuración, selección de modelo y transcripción en tiempo real.',
    metaDescription: 'Whisper en Mac: benchmarks GPU Metal M1–M5, configuración, transcripción en tiempo real. Large-v3 corre a 10× tiempo real en M5 Pro. Guía Core ML.',
    twitterDescription: 'Whisper en M5 Pro: large-v3 a 10× tiempo real vía Metal. Benchmarks, configuración Core ML, guía STT en tiempo real.',
    publishDate: '2026-05-15',
    dateModified: '2026-11-19',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3'],
    current_hardware_mentioned: ['M1', 'M5 Pro', 'M5 Max'],
    audience: 'Usuarios de Mac que implementan reconocimiento de voz de forma local.',
    readTime: '14 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', 'reconocimiento de voz local', 'transcripción en tiempo real', 'benchmarks Apple Silicon'],
    leadAnswerBlock: '**Whisper large-v3 en M5 Pro: 10–12× tiempo real. GPU Metal automático. Large-v3-turbo equilibra velocidad + precisión a 14–18×. Sin costo, completamente offline.**',
    quickAnswerTop: {
      es: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      de: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      fr: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      ja: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      zh: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
    },
    toc: [
      { label: 'Resumen clave', anchor: '#key-takeaways' },
      { label: 'Tabla de benchmarks completa (M1–M5)', anchor: '#table' },
      { label: 'Tamaños de modelos Whisper', anchor: '#model-sizes' },
      { label: 'Metal vs Core ML vs ANE', anchor: '#metal-vs-coreml' },
      { label: 'Configuración: whisper.cpp', anchor: '#setup' },
      { label: 'Streaming en tiempo real', anchor: '#realtime' },
      { label: 'Pipeline de asistente de voz', anchor: '#integration' },
      { label: 'Mejor configuración por Mac', anchor: '#model-choice' },
      { label: 'STT local vs cloud', anchor: '#cloud-comparison' },
      { label: 'Puntos clave', anchor: '#faq' },
      { label: 'Artículos relacionados', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'En Apple Silicon, whisper.cpp acelerado por Metal transcribe Whisper large-v3 a unas 2–3x tiempo real en el M1 original y, según mediciones de la comunidad, a 10–14x tiempo real en el M5 Pro/M5 Max; large-v3-turbo y distil-large-v3 reducen aún más la latencia a cambio de una pequeña pérdida de precisión.' },
          { type: 'plain-terms', text: 'Whisper es el modelo abierto de reconocimiento de voz de OpenAI. En una Mac funciona completamente en el dispositivo gracias al soporte de GPU Metal de whisper.cpp, por lo que el audio se convierte en texto más rápido de lo que se reproduce, sin subirlo a ningún servidor, sin suscripción y sin costo por minuto. Las cifras de velocidad de abajo provienen del propio conjunto de benchmarks de whisper.cpp y de mediciones reportadas por la comunidad, no de pruebas de laboratorio propias de PromptQuorum.' },
        ],
        items: [
          'Large-v3 (mejor precisión, 2.5% WER en inglés): 2–3x tiempo real en M1, 10–12x en M5 Pro, 12–14x en M5 Max.',
          'Large-v3-turbo y distil-large-v3 alcanzan cerca del 95% de la precisión de large-v3 a 4–6x la velocidad — la opción por defecto para uso en tiempo real.',
          'La aceleración Metal (vía whisper.cpp) es la configuración más sencilla para cualquier chip de la serie M; Core ML añade un 15–20% de velocidad en algunas cargas, pero exige convertir el modelo.',
          'Ejecutar Whisper localmente no tiene costo por minuto ni suscripción, a diferencia de las API de voz en la nube con tarifas medidas, y el audio nunca sale del equipo.',
          'El Mac mini M6 y el Mac Studio M5 Ultra (anunciados el 25 de agosto de 2026) todavía no tienen benchmarks independientes de Whisper/Metal — ver la advertencia en la tabla siguiente.',
        ],
      },
      table: {
        id: 'table',
        title: 'Tabla de benchmarks completa: rendimiento de Whisper en Apple Silicon (M1–M5)',
        tableFormat: true,
        columns: ['Chip', 'Tiny', 'Base', 'Small', 'Medium', 'Large-v3'],
        rows: [
          { chip: 'M1', tiny: '32×', base: '20×', small: '12×', medium: '5×', 'large-v3': '2–3×' },
          { chip: 'M1 Pro', tiny: '38×', base: '24×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { chip: 'M1 Max', tiny: '45×', base: '30×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { chip: 'M1 Ultra', tiny: '55×', base: '38×', small: '28×', medium: '14×', 'large-v3': '7–9×' },
          { chip: 'M2', tiny: '36×', base: '23×', small: '14×', medium: '6×', 'large-v3': '3–4×' },
          { chip: 'M2 Pro', tiny: '42×', base: '28×', small: '20×', medium: '9×', 'large-v3': '4–5×' },
          { chip: 'M2 Max', tiny: '50×', base: '35×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { chip: 'M2 Ultra', tiny: '60×', base: '42×', small: '32×', medium: '17×', 'large-v3': '9–11×' },
          { chip: 'M3', tiny: '40×', base: '26×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { chip: 'M3 Pro', tiny: '46×', base: '32×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { chip: 'M3 Max', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '7–9×' },
          { chip: 'M4', tiny: '44×', base: '30×', small: '18×', medium: '8×', 'large-v3': '4–5×' },
          { chip: 'M4 Pro', tiny: '50×', base: '36×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { chip: 'M4 Max', tiny: '60×', base: '44×', small: '34×', medium: '16×', 'large-v3': '8–10×' },
          { chip: 'M5 (base)', tiny: '48×', base: '34×', small: '22×', medium: '10×', 'large-v3': '5–7×' },
          { chip: 'M5 Pro', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '10–12×' },
          { chip: 'M5 Max', tiny: '65×', base: '48×', small: '38×', medium: '18×', 'large-v3': '12–14×' },
        ],
        note: '×N tiempo real = N segundos de audio transcritos en 1 segundo. Benchmarks vía whisper.cpp con aceleración Metal. Todos los M1 Pro+ pueden ejecutar large-v3 en tiempo real o más rápido. Las cifras de generación M4 anteriores son puntos de referencia históricos de la generación previa. Apple renovó la línea Mac mini (M6, desde $899, 32 GB de memoria unificada, 170 GB/s; M5 Pro, desde $1.699, 64 GB, 307 GB/s) y Mac Studio (M5 Max, desde $2.499, 128 GB; M5 Ultra, desde $5.499, hasta 512 GB, disponible a finales de octubre de 2026) el 25 de agosto de 2026, ambos Mac mini disponibles desde el 22 de septiembre de 2026. Los chips M6 y M5 Ultra aún no cuentan con benchmarks independientes de Whisper/Metal. Todas las cifras de esta tabla provienen del propio conjunto de benchmarks de whisper.cpp y de mediciones reportadas por la comunidad, no de pruebas de laboratorio propias de PromptQuorum; PromptQuorum no ha probado de forma independiente las nuevas unidades Mac mini/Studio y actualizará esta tabla cuando existan cifras de terceros verificadas.',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'Velocidad de Whisper large-v3 en tiempo real según el chip Apple Silicon: M1 alcanza 2–3×, M5 Pro 10–12×, M5 Max 12–14× tiempo real mediante aceleración GPU Metal en whisper.cpp.',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Tamaños de modelos Whisper: ¿cuál deberías usar?',
        tableFormat: true,
        columns: ['Modelo', 'Parámetros', 'Tamaño en disco', 'Uso de RAM', 'WER en inglés', 'Ideal para'],
        rows: [
          { modelo: 'tiny', 'parámetros': '39M', 'tamaño en disco': '75 MB', 'uso de ram': '~1 GB', 'wer en inglés': '7,6%', 'ideal para': 'Tiempo real, menor precisión' },
          { modelo: 'base', 'parámetros': '74M', 'tamaño en disco': '142 MB', 'uso de ram': '~1 GB', 'wer en inglés': '5,0%', 'ideal para': 'Tiempo real en Macs más antiguos' },
          { modelo: 'small', 'parámetros': '244M', 'tamaño en disco': '466 MB', 'uso de ram': '~2 GB', 'wer en inglés': '3,4%', 'ideal para': 'Equilibrio velocidad/calidad' },
          { modelo: 'medium', 'parámetros': '769M', 'tamaño en disco': '1,5 GB', 'uso de ram': '~5 GB', 'wer en inglés': '2,9%', 'ideal para': 'Alta calidad, más lento' },
          { modelo: 'large-v3', 'parámetros': '1,55B', 'tamaño en disco': '3,0 GB', 'uso de ram': '~10 GB', 'wer en inglés': '2,5%', 'ideal para': 'Máxima precisión' },
          { modelo: 'large-v3-turbo', 'parámetros': '809M', 'tamaño en disco': '1,6 GB', 'uso de ram': '~6 GB', 'wer en inglés': '2,7%', 'ideal para': 'Mejor equilibrio velocidad/calidad' },
          { modelo: 'distil-large-v3', 'parámetros': '756M', 'tamaño en disco': '1,5 GB', 'uso de ram': '~5 GB', 'wer en inglés': '2,6%', 'ideal para': '6× más rápido que large-v3' },
        ],
        note: 'WER (tasa de error de palabras) en el conjunto de prueba inglés de LibriSpeech. Large-v3-turbo y distil-large-v3 son el punto óptimo para tiempo real en la mayoría de los Macs: calidad cercana a large-v3 a 4–6× la velocidad.'
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine: ¿qué backend elegir?',
        content: [
          'Apple Silicon ofrece tres rutas de aceleración para Whisper. Cada una tiene sus ventajas y desventajas.',
          '',
          'Metal (vía whisper.cpp) — Recomendado: Usa el framework GPU Apple Metal, compatible con todos los chips de la serie M, 10–12× tiempo real en large-v3 (M5 Pro), configuración vía make WHISPER_METAL=1. Ideal para: la mayoría de usuarios, la configuración más sencilla, rendimiento probado.',
          '',
          'Core ML (vía formato Apple Core ML) — Avanzado: Usa el framework de aprendizaje automático de Apple, puede apuntar al Neural Engine (ANE) para algunas operaciones, 15–20% más rápido en algunas cargas de trabajo, requiere conversión del modelo (10–15 min de configuración). Ideal para: usuarios avanzados que buscan la máxima velocidad.',
          '',
          'Apple Neural Engine (ANE) — Uso limitado: Acelerador de IA dedicado en todos los chips de la serie M, no accesible directamente (debe ir a través de Core ML), Whisper no aprovecha completamente el ANE por incompatibilidad de arquitectura, funciona mejor con modelos pequeños (tiny, base). Ideal para: Whisper tiny/base en laptops con batería.',
          '',
          'Matriz de decisión: Primera configuración → Metal (whisper.cpp). Máxima velocidad en large-v3 → Metal (whisper.cpp). Laptop con batería, modelo base → Core ML con ANE. Servidor de producción → Metal (probado, confiable). Transcripción en tiempo real → Metal con modo streaming. Despliegue cloud en instancias Mac → Metal (contenedorizable).'
        ],
        items: [
          'Metal (whisper.cpp): Más rápido, amplia compatibilidad, configuración más sencilla',
          'Core ML: Optimización con Neural Engine, ganancia de velocidad del 15–20% en algunas cargas (requiere conversión)',
          'Apple Neural Engine: Beneficio limitado para modelos grandes, ideal para tiny/base en laptops'
        ]
      },
      setup: {
        id: 'setup',
        title: 'Configuración: whisper.cpp con aceleración Metal',
        numberedItems: [
          { title: 'Instalar dependencias', whyItMatters: 'xcode-select --install (herramientas Xcode)\nbrew install ffmpeg (conversión de audio)' },
          { title: 'Clonar y compilar whisper.cpp con Metal', whyItMatters: 'git clone https://github.com/ggerganov/whisper.cpp\ncd whisper.cpp\nmake WHISPER_METAL=1\n./main -h | grep -i metal' },
          { title: 'Descargar un modelo', whyItMatters: 'bash ./models/download-ggml-model.sh small (466 MB, tiempo real)\nbash ./models/download-ggml-model.sh large-v3 (3 GB, mejor calidad)\nbash ./models/download-ggml-model.sh large-v3-turbo (1,6 GB, equilibrado)' },
          { title: 'Transcribir un archivo de audio', whyItMatters: './main -m models/ggml-large-v3.bin -f /ruta/al/audio.wav\n./main -m models/ggml-large-v3.bin -f audio.wav -oj (JSON)\n./main -m models/ggml-large-v3.bin -f audio.wav -l en (especificar idioma)' },
          { title: 'Convertir audio no-WAV primero', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./main -m models/ggml-large-v3.bin -f output.wav' }
        ]
      },
      realtime: {
        id: 'realtime',
        title: 'Transcripción en streaming en tiempo real (micrófono en vivo)',
        content: [
          'Para transcripción en vivo desde el micrófono: asistentes de voz, transcripción de reuniones, herramientas de accesibilidad.',
          '',
          'Opción 1: modo stream de whisper.cpp',
          './stream -m models/ggml-small.bin --step 500 --length 5000',
          '# --step 500: procesar cada 500ms',
          '# --length 5000: mantener los últimos 5 segundos de contexto',
          '',
          'Opción 2: Python con faster-whisper (ver bloque de código a continuación)',
          '',
          'Latencia en M5 Pro: modelo small ~200ms, large-v3-turbo ~400–600ms, large-v3 ~800ms–1,2s de retraso respecto al tiempo real.'
        ],
        codeBlock: `import sounddevice as sd
import numpy as np
from faster_whisper import WhisperModel

model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
buffer = []
chunk_duration = 3
sample_rate = 16000

def callback(indata, frames, time, status):
    buffer.append(indata.copy())
    if len(buffer) * 1024 / sample_rate >= chunk_duration:
        audio = np.concatenate(buffer).flatten().astype(np.float32)
        segments, _ = model.transcribe(audio, beam_size=5)
        for segment in segments:
            print(segment.text)
        buffer.clear()

with sd.InputStream(callback=callback, channels=1, samplerate=sample_rate):
    print("Listening... (Ctrl+C to stop)")
    while True:
        sd.sleep(1000)`,
        codeLanguage: 'python'
      },
      integration: {
        id: 'integration',
        title: 'Pipeline de asistente de voz: Whisper + Ollama + Piper TTS',
        content: 'Código completo para un asistente de voz local que funciona íntegramente en Apple Silicon.',
        codeBlock: `import sounddevice as sd
import numpy as np
import requests
import subprocess
from faster_whisper import WhisperModel

WHISPER_MODEL = "large-v3-turbo"
OLLAMA_URL = "http://localhost:11434/api/chat"
LLM_MODEL = "llama3.1:8b"
SAMPLE_RATE = 16000

whisper = WhisperModel(WHISPER_MODEL, device="cpu", compute_type="int8")

def record_audio(duration=5):
    print("Listening...")
    audio = sd.rec(int(duration * SAMPLE_RATE),
                   samplerate=SAMPLE_RATE,
                   channels=1,
                   dtype=np.float32)
    sd.wait()
    return audio.flatten()

def transcribe(audio):
    segments, _ = whisper.transcribe(audio, beam_size=5)
    return " ".join([seg.text for seg in segments])

def llm_respond(user_text):
    response = requests.post(OLLAMA_URL, json={
        "model": LLM_MODEL,
        "messages": [{"role": "user", "content": user_text}],
        "stream": False
    })
    return response.json()["message"]["content"]

def speak(text):
    subprocess.run(
        ["piper", "--model", "en_US-amy-medium.onnx"],
        input=text.encode(),
        check=True
    )

while True:
    audio = record_audio(duration=5)
    user_text = transcribe(audio)
    print(f"You: {user_text}")
    if not user_text.strip():
        continue
    response = llm_respond(user_text)
    print(f"AI: {response}")
    speak(response)`,
        codeLanguage: 'python',
        note: 'Rendimiento en M5 Pro: STT 300ms, LLM 700ms, TTS 200ms. Total de extremo a extremo: ~1,2 segundos.'
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Mejor configuración de Whisper según el modelo de Mac',
        tableFormat: true,
        columns: ['Configuración Mac', 'Modelo recomendado', 'Múltiplo de tiempo real', 'Caso de uso'],
        rows: [
          { 'configuración mac': 'M1/M2 base 8GB', 'modelo recomendado': 'small', 'múltiplo de tiempo real': '12–14×', 'caso de uso': 'Transcripción ligera' },
          { 'configuración mac': 'M1/M2 base 16GB', 'modelo recomendado': 'small o distil-large-v3', 'múltiplo de tiempo real': '8–15×', 'caso de uso': 'Uso general' },
          { 'configuración mac': 'M3/M4 base', 'modelo recomendado': 'distil-large-v3', 'múltiplo de tiempo real': '12–15×', 'caso de uso': 'Mejor calidad, aún rápido' },
          { 'configuración mac': 'M5 base 32GB', 'modelo recomendado': 'large-v3-turbo', 'múltiplo de tiempo real': '14–18×', 'caso de uso': 'Velocidad + calidad' },
          { 'configuración mac': 'M5 Pro 36–64GB', 'modelo recomendado': 'large-v3', 'múltiplo de tiempo real': '10–12×', 'caso de uso': 'Máxima precisión' },
          { 'configuración mac': 'M5 Pro + LLM simultáneo', 'modelo recomendado': 'large-v3 + Llama 3.1 8B', 'múltiplo de tiempo real': '10×', 'caso de uso': 'Asistente de voz' },
          { 'configuración mac': 'M5 Max 128GB', 'modelo recomendado': 'large-v3 + LLM + TTS', 'múltiplo de tiempo real': '12–14×', 'caso de uso': 'Stack multimodal completo' },
        ],
        note: 'Para asistente de voz en tiempo real: usa small o large-v3-turbo para la menor latencia. Para transcripción de reuniones/podcasts: usa large-v3 para máxima precisión (retraso de 1–2 segundos aceptable). Los precios pueden variar según tu país.'
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: 'Whisper local vs servicios de transcripción en la nube',
        tableFormat: true,
        columns: ['Métrica', 'Whisper local (M5 Pro)', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { 'métrica': 'Costo por hora de audio', 'whisper local (m5 pro)': '$0', 'google speech-to-text': '$1.44', 'openai whisper api': '$0.36', assemblyai: '$0.65' },
          { 'métrica': 'Precisión (WER en inglés)', 'whisper local (m5 pro)': '2,5%', 'google speech-to-text': '4,9%', 'openai whisper api': '2,5%', assemblyai: '3,0%' },
          { 'métrica': 'Latencia', 'whisper local (m5 pro)': '100–300ms', 'google speech-to-text': '300–800ms', 'openai whisper api': '500–2000ms', assemblyai: '400–1500ms' },
          { 'métrica': 'Privacidad', 'whisper local (m5 pro)': '100% local', 'google speech-to-text': 'Enviado a Google', 'openai whisper api': 'Enviado a OpenAI', assemblyai: 'Enviado a AssemblyAI' },
          { 'métrica': 'Funciona sin conexión', 'whisper local (m5 pro)': 'Sí', 'google speech-to-text': 'No', 'openai whisper api': 'No', assemblyai: 'No' },
          { 'métrica': 'Idiomas', 'whisper local (m5 pro)': '99', 'google speech-to-text': '125+', 'openai whisper api': '99', assemblyai: '50+' },
          { 'métrica': 'Configuración', 'whisper local (m5 pro)': '5 minutos', 'google speech-to-text': 'Clave API', 'openai whisper api': 'Clave API', assemblyai: 'Clave API' },
        ],
        note: 'Costo mensual (8 horas/día): Whisper local $0, Google $345, OpenAI $86, AssemblyAI $156 (precios de lista de cada proveedor, no verificados de forma independiente por PromptQuorum). Los precios pueden variar según tu país. Para trabajo sensible a la privacidad (médico, legal, periodismo), Whisper local mantiene el audio en el propio equipo en lugar de enviarlo a un servidor externo, algo que las API en la nube no ofrecen; esto no es asesoramiento legal ni de cumplimiento, y la conformidad regulatoria completa depende de más factores que el lugar donde se ejecuta la transcripción. Para transcripción de alto volumen (más de $100/mes en la nube), un Mac local puede amortizarse en unos 12 meses.',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'Whisper local en M5 Pro frente a las API de voz en la nube: $0 frente a $0.36–$1.44 por hora, 100–300 ms frente a 300–2000 ms de latencia, y privacidad 100% local frente al envío de datos a la nube.',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: '¿Whisper es más rápido que las APIs en la nube?', a: 'Local en M5 Pro: 10× tiempo real (latencia 100ms). APIs en la nube: 100–500ms de latencia por la red. El local es más rápido y gratuito.' },
          { q: '¿Puede Whisper manejar múltiples hablantes?', a: 'Sí, las marcas de tiempo separan a los hablantes. Usa herramientas de post-procesamiento o diarización para identificar la identidad de cada hablante.' },
          { q: '¿Qué idiomas admite?', a: '99 idiomas con detección automática. La precisión varía según el idioma: inglés al 2,5% WER, otros idiomas al 5–15% WER.' },
          { q: '¿Qué modelo Whisper tiene la mejor relación velocidad/calidad?', a: 'Large-v3-turbo o distil-large-v3. Ambos logran ~95% de la precisión de large-v3 a 4–6× la velocidad. Recomendados para la mayoría de los casos de uso en tiempo real.' },
          { q: '¿Puede Whisper manejar inglés con acento o hablantes no nativos?', a: 'Sí, pero el WER aumenta. Inglés nativo: ~2,5%. Acento fuerte/no nativo: 5–12%. Large-v3 maneja mejor los acentos que los modelos más pequeños.' },
          { q: '¿Funciona Whisper para podcasts y transcripción de música?', a: 'Podcasts: sí, excelente para contenido hablado. Música con letra: deficiente — Whisper está entrenado para voz. Usa modelos especializados para música.' },
          { q: '¿Qué tan preciso es Whisper con terminología técnica?', a: 'Variable. Términos técnicos comunes: bueno. Términos muy especializados: puede transcribir incorrectamente. Usa la opción --prompt con el vocabulario esperado para mejorar la precisión.' },
          { q: '¿Puedo ejecutar múltiples instancias de Whisper en un Mac?', a: 'Sí, limitado por la memoria. M5 Pro 36GB: 2 instancias de large-v3 simultáneas. M5 Max 128GB: 4–6 instancias o una instancia más LLM/TTS.' },
        ]
      },
      related: {
        id: 'related',
        title: 'Artículos relacionados',
        items: [
          '[Apple Silicon para LLMs locales: Guía completa](/es/local-llms/apple-silicon-local-llm-guide-2026)',
          '[Benchmarks M5 Pro vs M5 Max 2026](/es/local-llms/m5-pro-max-llm-benchmarks-2026)',
          '[Comparativa Whisper STT local (whisper.cpp vs faster-whisper)](/es/power-local-llm/local-whisper-stt-comparison)',
          '[Construir un asistente de voz local](/es/power-local-llm/build-local-voice-assistant-2026)',
          '[TTS local y clonación de voz](/es/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts)',
          '[Mac Mini M5 como servidor de IA local](/es/local-llms/mac-mini-m5-local-ai-server)',
          '[¿Cuánta memoria unificada necesitas para LLMs locales?](/es/local-llms/how-much-unified-memory-for-local-llm)',
          '[Pipeline multimodal local](/es/power-local-llm/local-multimodal-pipeline-voice-vision-text)',
        ]
      }
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Whisper en Apple Silicon 2026: Benchmarks Metal, Configuración Core ML',
      description: 'Whisper en Mac: benchmarks GPU Metal M1–M5, configuración, transcripción rápida sin GPU externa.',
      url: 'https://www.promptquorum.com/es/local-llms/apple-silicon-whisper-metal-benchmark',
      inLanguage: 'es',
      datePublished: '2026-05-15',
      dateModified: '2026-11-19',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-ar.webp',
    title: '⁨Whisper⁩ على ⁨Apple Silicon 2026⁩: اختبارات ⁨Metal⁩ المرجعية، إعداد ⁨Core ML⁩، دليل ⁨M1⁩–⁨M5⁩',
    seoTitle: '⁨Whisper⁩ على ⁨Apple Silicon 2026⁩: ⁨Metal M1⁩–⁨M5⁩ و⁨Core ML⁩',
    intro: 'تعرّف Whisper على الكلام على Apple Silicon: اختبارات Metal وCore ML المرجعية من M1 حتى M5 Max. دليل الإعداد، واختيار النموذج، والنسخ في الوقت الفعلي.',
    metaDescription: '⁨Whisper Large-v3⁩ يعمل بسرعة ⁨10⁩× الوقت الفعلي على ⁨M5 Pro⁩ عبر ⁨Metal⁩. اختبارات ⁨M1⁩–⁨M5 Max⁩، إعداد ⁨Core ML⁩، ودليل النسخ الفوري على ⁨Mac⁩.',
    twitterDescription: '⁨Whisper⁩ على ⁨M5 Pro⁩: ⁨large-v3⁩ بسرعة ⁨10⁩× الوقت الفعلي عبر ⁨Metal⁩. اختبارات مرجعية، إعداد ⁨Core ML⁩، دليل ⁨STT⁩ في الوقت الفعلي.',
    publishDate: '2026-05-15',
    dateModified: '2026-11-19',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3'],
    current_hardware_mentioned: ['M1', 'M5 Pro', 'M5 Max'],
    audience: 'مستخدمو Mac الذين ينفّذون التعرّف على الكلام محليًا.',
    readTime: '14 دقيقة للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', 'reconocimiento de voz local', 'transcripción en tiempo real', 'benchmarks Apple Silicon'],
    leadAnswerBlock: '**Whisper large-v3 على M5 Pro: 10–12× الوقت الفعلي. GPU Metal تلقائي. يوازن Large-v3-turbo بين السرعة والدقة عند 14–18×. دون تكلفة، دون اتصال بالكامل.**',
    quickAnswerTop: {
      question: 'ما أفضل تهيئة لـ Whisper للتعرّف على الكلام محليًا على Apple Silicon؟',
      answer: 'استخدم large-v3-turbo أو distil-large-v3 لأفضل توازن بين السرعة والدقة على معظم أجهزة Mac (نحو 95% من دقة large-v3 بسرعة 4–6×). للنسخ بأقصى دقة على M5 Pro، استخدم large-v3 بسرعة 10–12× الوقت الفعلي عبر تسريع Metal.',
      bullets: [
        'Whisper large-v3 على M5 Pro: 10–12× الوقت الفعلي عبر Metal',
        'large-v3-turbo: 14–18×، أفضل توازن بين السرعة والجودة',
        'تسريع GPU Metal تلقائي عبر whisper.cpp — دون تهيئة',
        'محلي بالكامل: تكلفة صفرية، دون اتصال، خصوصية كاملة',
        'WER بالإنجليزية: 2.5% لـ large-v3 — يضاهي واجهات السحابة',
      ],
      updatedDate: '2026-05-15',
    },
    toc: [
      { label: 'ملخص سريع', anchor: '#key-takeaways' },
      { label: 'جدول الاختبارات المرجعية الكامل (M1–M5)', anchor: '#table' },
      { label: 'أحجام نماذج Whisper', anchor: '#model-sizes' },
      { label: 'Metal مقابل Core ML مقابل ANE', anchor: '#metal-vs-coreml' },
      { label: 'الإعداد: whisper.cpp', anchor: '#setup' },
      { label: 'البث في الوقت الفعلي', anchor: '#realtime' },
      { label: 'خط أنابيب مساعد صوتي', anchor: '#integration' },
      { label: 'أفضل تهيئة حسب جهاز Mac', anchor: '#model-choice' },
      { label: 'STT المحلي مقابل السحابة', anchor: '#cloud-comparison' },
      { label: 'النقاط الرئيسية', anchor: '#faq' },
      { label: 'مقالات ذات صلة', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'على Apple Silicon، ينسخ whisper.cpp المعزَّز بـ Metal نموذج Whisper large-v3 بسرعة تقارب 2-3× الوقت الفعلي على M1 الأصلي، وبسرعة تصل، حسب قياسات المجتمع، إلى 10-14× الوقت الفعلي على M5 Pro/M5 Max؛ ويخفّض كل من large-v3-turbo وdistil-large-v3 زمن الاستجابة أكثر مقابل تراجع طفيف في الدقة.' },
          { type: 'plain-terms', text: 'Whisper هو نموذج OpenAI المفتوح للتعرّف على الكلام. على جهاز Mac يعمل بالكامل محليًا عبر دعم GPU Metal في whisper.cpp، فيتحوّل الصوت إلى نص أسرع من تشغيله، دون رفعه إلى أي خادم، ودون اشتراك أو تكلفة لكل دقيقة. أرقام السرعة أدناه مُجمَّعة من مجموعة اختبارات whisper.cpp نفسها ومن قياسات أفراد المجتمع، لا من اختبارات معملية أجرتها PromptQuorum.' },
        ],
        items: [
          'large-v3 (أفضل دقة، WER بالإنجليزية 2.5%): 2-3× الوقت الفعلي على M1، 10-12× على M5 Pro، 12-14× على M5 Max.',
          'يحقق large-v3-turbo وdistil-large-v3 نحو 95% من دقة large-v3 بسرعة 4-6× — وهما الخيار الافتراضي للاستخدام في الوقت الفعلي.',
          'تسريع Metal (عبر whisper.cpp) هو أسهل إعداد لأي شريحة من سلسلة M؛ أما Core ML فيضيف 15-20% سرعة في بعض الأحمال لكنه يتطلب تحويل النموذج.',
          'تشغيل Whisper محليًا لا يكلّف شيئًا لكل دقيقة ولا يتطلب اشتراكًا، بخلاف واجهات الصوت السحابية ذات التسعير المقنَّن، ولا يغادر الصوت الجهاز أبدًا.',
          'لا تتوفر بعد اختبارات Whisper/Metal مستقلة لجهازي Mac mini M6 وMac Studio M5 Ultra (المعلن عنهما في 25 أغسطس 2026) — انظر التنبيه في الجدول أدناه.',
        ],
      },
      table: {
        id: 'table',
        title: 'جدول الاختبارات المرجعية الكامل: أداء Whisper على Apple Silicon (M1–M5)',
        tableFormat: true,
        columns: ['الشريحة', 'Tiny', 'Base', 'Small', 'Medium', 'Large-v3'],
        rows: [
          { 'الشريحة': 'M1', tiny: '32×', base: '20×', small: '12×', medium: '5×', 'large-v3': '2–3×' },
          { 'الشريحة': 'M1 Pro', tiny: '38×', base: '24×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { 'الشريحة': 'M1 Max', tiny: '45×', base: '30×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { 'الشريحة': 'M1 Ultra', tiny: '55×', base: '38×', small: '28×', medium: '14×', 'large-v3': '7–9×' },
          { 'الشريحة': 'M2', tiny: '36×', base: '23×', small: '14×', medium: '6×', 'large-v3': '3–4×' },
          { 'الشريحة': 'M2 Pro', tiny: '42×', base: '28×', small: '20×', medium: '9×', 'large-v3': '4–5×' },
          { 'الشريحة': 'M2 Max', tiny: '50×', base: '35×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { 'الشريحة': 'M2 Ultra', tiny: '60×', base: '42×', small: '32×', medium: '17×', 'large-v3': '9–11×' },
          { 'الشريحة': 'M3', tiny: '40×', base: '26×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { 'الشريحة': 'M3 Pro', tiny: '46×', base: '32×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { 'الشريحة': 'M3 Max', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '7–9×' },
          { 'الشريحة': 'M4', tiny: '44×', base: '30×', small: '18×', medium: '8×', 'large-v3': '4–5×' },
          { 'الشريحة': 'M4 Pro', tiny: '50×', base: '36×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { 'الشريحة': 'M4 Max', tiny: '60×', base: '44×', small: '34×', medium: '16×', 'large-v3': '8–10×' },
          { 'الشريحة': 'M5 (base)', tiny: '48×', base: '34×', small: '22×', medium: '10×', 'large-v3': '5–7×' },
          { 'الشريحة': 'M5 Pro', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '10–12×' },
          { 'الشريحة': 'M5 Max', tiny: '65×', base: '48×', small: '38×', medium: '18×', 'large-v3': '12–14×' },
        ],
        note: '×N الوقت الفعلي = N ثانية من الصوت تُنسَخ في ثانية واحدة. اختبارات مرجعية عبر whisper.cpp بتسريع Metal. كل أجهزة M1 Pro فأحدث قادرة على تشغيل large-v3 في الوقت الفعلي أو أسرع. الأرقام الخاصة بجيل M4 أعلاه هي نقاط مرجعية تاريخية من الجيل السابق. حدّثت Apple تشكيلة Mac mini (M6، بدءًا من $899، 32GB ذاكرة موحدة، 170GB/s؛ M5 Pro، بدءًا من $1,699، 64GB، 307GB/s) وMac Studio (M5 Max، بدءًا من $2,499، 128GB؛ M5 Ultra، بدءًا من $5,499، حتى 512GB، يُشحن أواخر أكتوبر 2026) في 25 أغسطس 2026، مع شحن كلا طرازي Mac mini في 22 سبتمبر 2026. لا تتوفر بعد اختبارات Whisper/Metal مستقلة لشريحتي M6 وM5 Ultra. جميع الأرقام في هذا الجدول مُجمَّعة من مجموعة اختبارات whisper.cpp نفسها ومن قياسات أفراد المجتمع التقني، لا من اختبارات معملية أجرتها PromptQuorum؛ لم تختبر PromptQuorum الوحدات الجديدة من Mac mini/Studio بشكل مستقل، وستُحدَّث هذه الجدول عند توفر أرقام موثوقة من جهات مستقلة.',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'سرعة Whisper large-v3 في الوقت الفعلي حسب شريحة Apple Silicon: يصل M1 إلى 2–3×، وM5 Pro إلى 10–12×، وM5 Max إلى 12–14× في الوقت الفعلي بفضل تسريع GPU من Metal في whisper.cpp.',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'أحجام نماذج Whisper: أيها يجب أن تستخدم؟',
        tableFormat: true,
        columns: ['النموذج', 'المعاملات', 'الحجم على القرص', 'استخدام RAM', 'WER بالإنجليزية', 'مثالي لـ'],
        rows: [
          { 'النموذج': 'tiny', 'المعاملات': '39M', 'الحجم على القرص': '75 MB', 'استخدام ram': 'نحو 1 GB', 'wer بالإنجليزية': '7.6%', 'مثالي لـ': 'الوقت الفعلي، دقة أقل' },
          { 'النموذج': 'base', 'المعاملات': '74M', 'الحجم على القرص': '142 MB', 'استخدام ram': 'نحو 1 GB', 'wer بالإنجليزية': '5.0%', 'مثالي لـ': 'الوقت الفعلي على أجهزة Mac الأقدم' },
          { 'النموذج': 'small', 'المعاملات': '244M', 'الحجم على القرص': '466 MB', 'استخدام ram': 'نحو 2 GB', 'wer بالإنجليزية': '3.4%', 'مثالي لـ': 'توازن السرعة/الجودة' },
          { 'النموذج': 'medium', 'المعاملات': '769M', 'الحجم على القرص': '1.5 GB', 'استخدام ram': 'نحو 5 GB', 'wer بالإنجليزية': '2.9%', 'مثالي لـ': 'جودة عالية، أبطأ' },
          { 'النموذج': 'large-v3', 'المعاملات': '1.55B', 'الحجم على القرص': '3.0 GB', 'استخدام ram': 'نحو 10 GB', 'wer بالإنجليزية': '2.5%', 'مثالي لـ': 'أقصى دقة' },
          { 'النموذج': 'large-v3-turbo', 'المعاملات': '809M', 'الحجم على القرص': '1.6 GB', 'استخدام ram': 'نحو 6 GB', 'wer بالإنجليزية': '2.7%', 'مثالي لـ': 'أفضل توازن سرعة/جودة' },
          { 'النموذج': 'distil-large-v3', 'المعاملات': '756M', 'الحجم على القرص': '1.5 GB', 'استخدام ram': 'نحو 5 GB', 'wer بالإنجليزية': '2.6%', 'مثالي لـ': 'أسرع بمقدار 6× من large-v3' },
        ],
        note: 'WER (معدل خطأ الكلمات) على مجموعة اختبار LibriSpeech الإنجليزية. Large-v3-turbo وdistil-large-v3 هما النقطة المثلى للوقت الفعلي على معظم أجهزة Mac: جودة قريبة من large-v3 بسرعة 4–6×.'
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal مقابل Core ML مقابل Apple Neural Engine: أي خلفية تختار؟',
        content: [
          'يقدّم Apple Silicon ثلاثة مسارات تسريع لـ Whisper. لكل منها مزاياه وعيوبه.',
          '',
          'Metal (عبر whisper.cpp) — موصى به: يستخدم إطار Apple Metal GPU، متوافق مع كل شرائح سلسلة M، 10–12× الوقت الفعلي على large-v3 (M5 Pro)، الإعداد عبر make WHISPER_METAL=1. مثالي لـ: معظم المستخدمين، أبسط إعداد، أداء مُختبَر.',
          '',
          'Core ML (عبر صيغة Apple Core ML) — متقدم: يستخدم إطار تعلّم الآلة من Apple، يمكن أن يستهدف Neural Engine (ANE) لبعض العمليات، أسرع بنسبة 15–20% في بعض الأحمال، يتطلب تحويل النموذج (10–15 دقيقة إعداد). مثالي لـ: المستخدمون المتقدمون الباحثون عن أقصى سرعة.',
          '',
          'Apple Neural Engine (ANE) — استخدام محدود: مسرّع ذكاء اصطناعي مخصص في كل شرائح سلسلة M، غير متاح مباشرةً (يجب المرور عبر Core ML)، لا يستفيد Whisper كاملًا من ANE بسبب عدم توافق البنية، يعمل أفضل مع النماذج الصغيرة (tiny، base). مثالي لـ: Whisper tiny/base على أجهزة لابتوب تعمل بالبطارية.',
          '',
          'مصفوفة القرار: أول إعداد ← Metal (whisper.cpp). أقصى سرعة على large-v3 ← Metal (whisper.cpp). لابتوب بالبطارية، نموذج base ← Core ML مع ANE. خادم إنتاج ← Metal (مُختبَر، موثوق). نسخ في الوقت الفعلي ← Metal بوضع البث. نشر سحابي على نسخ Mac ← Metal (قابل للحاويات).'
        ],
        items: [
          'Metal (whisper.cpp): الأسرع، توافق واسع، أبسط إعداد',
          'Core ML: تحسين مع Neural Engine، مكسب سرعة 15–20% في بعض الأحمال (يتطلب تحويلًا)',
          'Apple Neural Engine: فائدة محدودة للنماذج الكبيرة، مثالي لـ tiny/base على أجهزة اللابتوب'
        ]
      },
      setup: {
        id: 'setup',
        title: 'الإعداد: whisper.cpp بتسريع Metal',
        numberedItems: [
          { title: 'ثبّت التبعيات', whyItMatters: 'xcode-select --install (أدوات Xcode)\nbrew install ffmpeg (تحويل الصوت)' },
          { title: 'استنسخ وجمّع whisper.cpp مع Metal', whyItMatters: 'git clone https://github.com/ggerganov/whisper.cpp\ncd whisper.cpp\nmake WHISPER_METAL=1\n./main -h | grep -i metal' },
          { title: 'نزّل نموذجًا', whyItMatters: 'bash ./models/download-ggml-model.sh small (466 MB، الوقت الفعلي)\nbash ./models/download-ggml-model.sh large-v3 (3 GB، أفضل جودة)\nbash ./models/download-ggml-model.sh large-v3-turbo (1.6 GB، متوازن)' },
          { title: 'انسخ ملف صوتي', whyItMatters: './main -m models/ggml-large-v3.bin -f /ruta/al/audio.wav\n./main -m models/ggml-large-v3.bin -f audio.wav -oj (JSON)\n./main -m models/ggml-large-v3.bin -f audio.wav -l en (تحديد اللغة)' },
          { title: 'حوّل الصوت غير WAV أولًا', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./main -m models/ggml-large-v3.bin -f output.wav' }
        ]
      },
      realtime: {
        id: 'realtime',
        title: 'النسخ بالبث في الوقت الفعلي (ميكروفون مباشر)',
        content: [
          'للنسخ المباشر من الميكروفون: مساعدون صوتيون، نسخ الاجتماعات، أدوات الوصولية.',
          '',
          'الخيار 1: وضع stream في whisper.cpp',
          './stream -m models/ggml-small.bin --step 500 --length 5000',
          '# --step 500: المعالجة كل 500ms',
          '# --length 5000: الاحتفاظ بآخر 5 ثوانٍ من السياق',
          '',
          'الخيار 2: Python مع faster-whisper (انظر كتلة الكود أدناه)',
          '',
          'زمن الاستجابة على M5 Pro: نموذج small نحو 200ms، large-v3-turbo نحو 400–600ms، large-v3 نحو 800ms–1.2 ثانية تأخر عن الوقت الفعلي.'
        ],
        codeBlock: `import sounddevice as sd
import numpy as np
from faster_whisper import WhisperModel

model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
buffer = []
chunk_duration = 3
sample_rate = 16000

def callback(indata, frames, time, status):
    buffer.append(indata.copy())
    if len(buffer) * 1024 / sample_rate >= chunk_duration:
        audio = np.concatenate(buffer).flatten().astype(np.float32)
        segments, _ = model.transcribe(audio, beam_size=5)
        for segment in segments:
            print(segment.text)
        buffer.clear()

with sd.InputStream(callback=callback, channels=1, samplerate=sample_rate):
    print("Listening... (Ctrl+C to stop)")
    while True:
        sd.sleep(1000)`,
        codeLanguage: 'python'
      },
      integration: {
        id: 'integration',
        title: 'خط أنابيب مساعد صوتي: Whisper + Ollama + Piper TTS',
        content: 'كود كامل لمساعد صوتي محلي يعمل بالكامل على Apple Silicon.',
        codeBlock: `import sounddevice as sd
import numpy as np
import requests
import subprocess
from faster_whisper import WhisperModel

WHISPER_MODEL = "large-v3-turbo"
OLLAMA_URL = "http://localhost:11434/api/chat"
LLM_MODEL = "llama3.1:8b"
SAMPLE_RATE = 16000

whisper = WhisperModel(WHISPER_MODEL, device="cpu", compute_type="int8")

def record_audio(duration=5):
    print("Listening...")
    audio = sd.rec(int(duration * SAMPLE_RATE),
                   samplerate=SAMPLE_RATE,
                   channels=1,
                   dtype=np.float32)
    sd.wait()
    return audio.flatten()

def transcribe(audio):
    segments, _ = whisper.transcribe(audio, beam_size=5)
    return " ".join([seg.text for seg in segments])

def llm_respond(user_text):
    response = requests.post(OLLAMA_URL, json={
        "model": LLM_MODEL,
        "messages": [{"role": "user", "content": user_text}],
        "stream": False
    })
    return response.json()["message"]["content"]

def speak(text):
    subprocess.run(
        ["piper", "--model", "en_US-amy-medium.onnx"],
        input=text.encode(),
        check=True
    )

while True:
    audio = record_audio(duration=5)
    user_text = transcribe(audio)
    print(f"You: {user_text}")
    if not user_text.strip():
        continue
    response = llm_respond(user_text)
    print(f"AI: {response}")
    speak(response)`,
        codeLanguage: 'python',
        note: 'الأداء على M5 Pro: STT 300ms، LLM 700ms، TTS 200ms. الإجمالي من طرف إلى طرف: نحو 1.2 ثانية.'
      },
      modelChoice: {
        id: 'model-choice',
        title: 'أفضل تهيئة لـ Whisper حسب طراز Mac',
        tableFormat: true,
        columns: ['تهيئة Mac', 'النموذج الموصى به', 'مضاعف الوقت الفعلي', 'حالة الاستخدام'],
        rows: [
          { 'تهيئة mac': 'M1/M2 أساسي 8GB', 'النموذج الموصى به': 'small', 'مضاعف الوقت الفعلي': '12–14×', 'حالة الاستخدام': 'نسخ خفيف' },
          { 'تهيئة mac': 'M1/M2 أساسي 16GB', 'النموذج الموصى به': 'small أو distil-large-v3', 'مضاعف الوقت الفعلي': '8–15×', 'حالة الاستخدام': 'استخدام عام' },
          { 'تهيئة mac': 'M3/M4 أساسي', 'النموذج الموصى به': 'distil-large-v3', 'مضاعف الوقت الفعلي': '12–15×', 'حالة الاستخدام': 'جودة أفضل، لا يزال سريعًا' },
          { 'تهيئة mac': 'M5 أساسي 32GB', 'النموذج الموصى به': 'large-v3-turbo', 'مضاعف الوقت الفعلي': '14–18×', 'حالة الاستخدام': 'سرعة + جودة' },
          { 'تهيئة mac': 'M5 Pro 36–64GB', 'النموذج الموصى به': 'large-v3', 'مضاعف الوقت الفعلي': '10–12×', 'حالة الاستخدام': 'أقصى دقة' },
          { 'تهيئة mac': 'M5 Pro + LLM متزامن', 'النموذج الموصى به': 'large-v3 + Llama 3.1 8B', 'مضاعف الوقت الفعلي': '10×', 'حالة الاستخدام': 'مساعد صوتي' },
          { 'تهيئة mac': 'M5 Max 128GB', 'النموذج الموصى به': 'large-v3 + LLM + TTS', 'مضاعف الوقت الفعلي': '12–14×', 'حالة الاستخدام': 'حزمة متعددة الوسائط كاملة' },
        ],
        note: 'لمساعد صوتي في الوقت الفعلي: استخدم small أو large-v3-turbo لأقل زمن استجابة. لنسخ الاجتماعات/البودكاست: استخدم large-v3 لأقصى دقة (تأخر 1–2 ثانية مقبول). قد تتفاوت الأسعار حسب بلدك.'
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: 'Whisper المحلي مقابل خدمات النسخ السحابية',
        tableFormat: true,
        columns: ['المقياس', 'Whisper المحلي (M5 Pro)', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { 'المقياس': 'التكلفة لكل ساعة صوت', 'whisper المحلي (m5 pro)': '0 دولار', 'google speech-to-text': '1.44 دولار', 'openai whisper api': '0.36 دولار', assemblyai: '0.65 دولار' },
          { 'المقياس': 'الدقة (WER بالإنجليزية)', 'whisper المحلي (m5 pro)': '2.5%', 'google speech-to-text': '4.9%', 'openai whisper api': '2.5%', assemblyai: '3.0%' },
          { 'المقياس': 'زمن الاستجابة', 'whisper المحلي (m5 pro)': '100–300ms', 'google speech-to-text': '300–800ms', 'openai whisper api': '500–2000ms', assemblyai: '400–1500ms' },
          { 'المقياس': 'الخصوصية', 'whisper المحلي (m5 pro)': 'محلي 100%', 'google speech-to-text': 'يُرسَل إلى Google', 'openai whisper api': 'يُرسَل إلى OpenAI', assemblyai: 'يُرسَل إلى AssemblyAI' },
          { 'المقياس': 'يعمل دون اتصال', 'whisper المحلي (m5 pro)': 'نعم', 'google speech-to-text': 'لا', 'openai whisper api': 'لا', assemblyai: 'لا' },
          { 'المقياس': 'اللغات', 'whisper المحلي (m5 pro)': '99', 'google speech-to-text': '125+', 'openai whisper api': '99', assemblyai: '50+' },
          { 'المقياس': 'الإعداد', 'whisper المحلي (m5 pro)': '5 دقائق', 'google speech-to-text': 'مفتاح API', 'openai whisper api': 'مفتاح API', assemblyai: 'مفتاح API' },
        ],
        note: 'التكلفة الشهرية (8 ساعات/يوم): Whisper المحلي 0 دولار، Google 345 دولارًا، OpenAI 86 دولارًا، AssemblyAI 156 دولارًا (أسعار قوائم كل مزوّد، لم تتحقق PromptQuorum منها بشكل مستقل). قد تتفاوت الأسعار حسب بلدك. للعمل الحساس للخصوصية (طبي، قانوني، صحافة)، يحتفظ Whisper المحلي بالصوت على الجهاز نفسه بدل إرساله إلى خادم خارجي، وهو ما لا توفره واجهات السحابة؛ هذا ليس استشارة قانونية أو امتثالية، والامتثال التنظيمي الكامل يعتمد على أكثر من مكان تشغيل النسخ. للنسخ عالي الحجم (أكثر من 100 دولار/شهر في السحابة)، قد يسدّد جهاز Mac محلي تكلفته خلال نحو 12 شهرًا.',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'Whisper المحلي على M5 Pro مقابل واجهات برمجة تطبيقات تحويل الكلام السحابية: 0 دولار مقابل 0.36–1.44 دولار في الساعة، وزمن استجابة 100–300 مللي ثانية مقابل 300–2000 مللي ثانية، وخصوصية محلية بنسبة 100% مقابل إرسال البيانات إلى السحابة.',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'هل Whisper أسرع من واجهات السحابة؟', a: 'محليًا على M5 Pro: 10× الوقت الفعلي (زمن استجابة 100ms). واجهات السحابة: 100–500ms زمن استجابة بسبب الشبكة. المحلي أسرع ومجاني.' },
          { q: 'هل يستطيع Whisper التعامل مع عدة متحدثين؟', a: 'نعم، تفصل الطوابع الزمنية بين المتحدثين. استخدم أدوات معالجة لاحقة أو diarization لتحديد هوية كل متحدث.' },
          { q: 'أي لغات يدعم؟', a: '99 لغة باكتشاف تلقائي. تتفاوت الدقة حسب اللغة: الإنجليزية بـ 2.5% WER، ولغات أخرى بـ 5–15% WER.' },
          { q: 'أي نموذج Whisper يملك أفضل توازن سرعة/جودة؟', a: 'Large-v3-turbo أو distil-large-v3. كلاهما يحقق نحو 95% من دقة large-v3 بسرعة 4–6×. موصى بهما لمعظم حالات الاستخدام في الوقت الفعلي.' },
          { q: 'هل يتعامل Whisper مع الإنجليزية ذات اللكنة أو المتحدثين غير الأصليين؟', a: 'نعم، لكن WER يرتفع. الإنجليزية الأصلية: نحو 2.5%. لكنة قوية/غير أصلية: 5–12%. يتعامل large-v3 مع اللكنات أفضل من النماذج الأصغر.' },
          { q: 'هل يعمل Whisper للبودكاست ونسخ الموسيقى؟', a: 'البودكاست: نعم، ممتاز للمحتوى المنطوق. الموسيقى بكلمات: ضعيف — إذ دُرّب Whisper على الكلام. استخدم نماذج متخصصة للموسيقى.' },
          { q: 'ما مدى دقة Whisper مع المصطلحات التقنية؟', a: 'متفاوتة. المصطلحات التقنية الشائعة: جيدة. المصطلحات شديدة التخصص: قد تُنسَخ خطأً. استخدم خيار --prompt بالمفردات المتوقعة لتحسين الدقة.' },
          { q: 'هل يمكنني تشغيل عدة نسخ من Whisper على جهاز Mac؟', a: 'نعم، محدود بالذاكرة. M5 Pro 36GB: نسختان من large-v3 متزامنتان. M5 Max 128GB: 4–6 نسخ أو نسخة واحدة إضافةً إلى LLM/TTS.' },
        ]
      },
      related: {
        id: 'related',
        title: 'مقالات ذات صلة',
        items: [
          '[Apple Silicon لنماذج LLM المحلية: دليل كامل](/ar/local-llms/apple-silicon-local-llm-guide-2026)',
          '[اختبارات M5 Pro مقابل M5 Max المرجعية 2026](/ar/local-llms/m5-pro-max-llm-benchmarks-2026)',
          '[مقارنة Whisper STT المحلي (whisper.cpp مقابل faster-whisper)](/ar/power-local-llm/local-whisper-stt-comparison)',
          '[بناء مساعد صوتي محلي](/ar/power-local-llm/build-local-voice-assistant-2026)',
          '[TTS المحلي واستنساخ الصوت](/ar/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts)',
          '[Mac Mini M5 كخادم ذكاء اصطناعي محلي](/ar/local-llms/mac-mini-m5-local-ai-server)',
          '[كم من الذاكرة الموحدة تحتاج لنماذج LLM المحلية؟](/ar/local-llms/how-much-unified-memory-for-local-llm)',
          '[خط أنابيب متعدد الوسائط محلي](/ar/power-local-llm/local-multimodal-pipeline-voice-vision-text)',
        ]
      }
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Whisper على Apple Silicon 2026: اختبارات Metal المرجعية، إعداد Core ML',
      description: 'Whisper على Mac: اختبارات GPU Metal المرجعية M1–M5، الإعداد، نسخ سريع دون GPU خارجي.',
      url: 'https://www.promptquorum.com/ar/local-llms/apple-silicon-whisper-metal-benchmark',
      inLanguage: 'ar',
      datePublished: '2026-05-15',
      dateModified: '2026-11-19',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-pt.webp',
    title: 'Whisper no Apple Silicon 2026: benchmarks Metal, configuração Core ML, guia M1-M5',
    seoTitle: 'Whisper STT no Apple Silicon 2026: benchmarks Metal M1-M5',
    intro: 'Whisper de reconhecimento de voz no Apple Silicon: benchmarks de Metal e Core ML para M1 até M5 Max. Guia de configuração, seleção de modelo e transcrição em tempo real.',
    metaDescription: 'Whisper no Mac: benchmarks GPU Metal M1-M5, configuração, transcrição em tempo real. Large-v3 roda a 10× tempo real no M5 Pro. Guia Core ML.',
    twitterDescription: 'Whisper no M5 Pro: large-v3 a 10× tempo real via Metal. Benchmarks, configuração Core ML, guia STT em tempo real.',
    publishDate: '2026-05-15',
    dateModified: '2026-11-19',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3'],
    current_hardware_mentioned: ['M1', 'M5 Pro', 'M5 Max'],
    audience: 'Usuários de Mac que implementam reconhecimento de voz de forma local.',
    readTime: '14 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', 'reconhecimento de voz local', 'transcrição em tempo real', 'benchmarks Apple Silicon'],
    leadAnswerBlock: '**Whisper large-v3 no M5 Pro: 10-12× tempo real. GPU Metal automático. Large-v3-turbo equilibra velocidade + precisão a 14-18×. Sem custo, totalmente offline.**',
    quickAnswerTop: {
      en: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      pt: {
        question: 'Qual é a velocidade do Whisper no Mac?', // VERIFY
        answer: 'Whisper tiny: 48–60× tempo real. Small: 22–34× tempo real. Large-v3: 5–14× tempo real (M1→M5 Pro). Large-v3-turbo: 14–18× tempo real no M5 base.', // VERIFY
        bullets: ['Tiny: 48–60× tempo real (rápido, menor precisão)', 'Small: 22–34× tempo real (equilibrado)', 'Large-v3-turbo: 14–18× tempo real (melhor velocidade/qualidade)', 'Large-v3: 5–14× tempo real (melhor precisão)', 'Aceleração por GPU Metal automática', 'Custo zero, totalmente offline'], // VERIFY
        updatedDate: '2026-05-15',
      },
      de: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      fr: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      ja: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      zh: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways' },
      { label: 'Tabela de benchmarks completa (M1-M5)', anchor: '#table' },
      { label: 'Tamanhos de modelos Whisper', anchor: '#model-sizes' },
      { label: 'Metal vs Core ML vs ANE', anchor: '#metal-vs-coreml' },
      { label: 'Configuração: whisper.cpp', anchor: '#setup' },
      { label: 'Melhor configuração por Mac', anchor: '#model-choice' },
      { label: 'STT local vs nuvem', anchor: '#cloud-comparison' },
      { label: 'Pontos-chave', anchor: '#faq' },
      { label: 'Artigos relacionados', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'No Apple Silicon, o whisper.cpp acelerado por Metal transcreve o Whisper large-v3 a cerca de 2-3x tempo real no M1 original e, segundo medições da comunidade, a 10-14x tempo real no M5 Pro/M5 Max; o large-v3-turbo e o distil-large-v3 reduzem ainda mais a latência em troca de uma pequena perda de precisão.' },
          { type: 'plain-terms', text: 'O Whisper é o modelo aberto de reconhecimento de voz da OpenAI. Em um Mac, ele roda totalmente no dispositivo graças ao suporte de GPU Metal do whisper.cpp, então o áudio se transforma em texto mais rápido do que é reproduzido, sem upload, sem assinatura e sem custo por minuto. Os números de velocidade abaixo vêm do próprio conjunto de benchmarks do whisper.cpp e de medições reportadas pela comunidade, não de testes de laboratório da própria PromptQuorum.' },
        ],
        items: [
          'Large-v3 (melhor precisão, WER de 2,5% em inglês): 2-3x tempo real no M1, 10-12x no M5 Pro, 12-14x no M5 Max.',
          'Large-v3-turbo e distil-large-v3 atingem cerca de 95% da precisão do large-v3 a 4-6x a velocidade — a opção padrão para uso em tempo real.',
          'A aceleração Metal (via whisper.cpp) é a configuração mais simples para qualquer chip da série M; o Core ML acrescenta 15-20% de velocidade em algumas cargas, mas exige converter o modelo.',
          'Rodar o Whisper localmente não tem custo por minuto nem assinatura, diferente das APIs de voz em nuvem com cobrança medida, e o áudio nunca sai da máquina.',
          'O Mac mini M6 e o Mac Studio M5 Ultra (anunciados em 25 de agosto de 2026) ainda não têm benchmarks independentes de Whisper/Metal — veja o aviso na tabela abaixo.',
        ],
      },
      table: {
        id: 'table',
        title: 'Tabela de benchmarks completa: desempenho do Whisper no Apple Silicon (M1-M5)',
        tableFormat: true,
        columns: ['Chip', 'Tiny', 'Base', 'Small', 'Medium', 'Large-v3'],
        rows: [
          { chip: 'M1', tiny: '32×', base: '20×', small: '12×', medium: '5×', 'large-v3': '2-3×' },
          { chip: 'M1 Pro', tiny: '38×', base: '24×', small: '16×', medium: '7×', 'large-v3': '3-4×' },
          { chip: 'M1 Max', tiny: '45×', base: '30×', small: '22×', medium: '10×', 'large-v3': '5-6×' },
          { chip: 'M2', tiny: '36×', base: '23×', small: '14×', medium: '6×', 'large-v3': '3-4×' },
          { chip: 'M3', tiny: '40×', base: '26×', small: '16×', medium: '7×', 'large-v3': '3-4×' },
          { chip: 'M4', tiny: '44×', base: '30×', small: '18×', medium: '8×', 'large-v3': '4-5×' },
          { chip: 'M5 Pro', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '10-12×' },
          { chip: 'M5 Max', tiny: '65×', base: '48×', small: '38×', medium: '18×', 'large-v3': '12-14×' },
        ],
        note: '×N tempo real = N segundos de áudio transcritos em 1 segundo. Benchmarks via whisper.cpp com aceleração Metal. Os números da geração M4 acima são referências históricas da geração anterior. A Apple renovou a linha Mac mini (M6, a partir de US$ 899, 32 GB de memória unificada, 170 GB/s; M5 Pro, a partir de US$ 1.699, 64 GB, 307 GB/s) e a linha Mac Studio (M5 Max, a partir de US$ 2.499, 128 GB; M5 Ultra, a partir de US$ 5.499, até 512 GB, com envio no final de outubro de 2026) em 25 de agosto de 2026, com os dois Mac mini sendo enviados a partir de 22 de setembro de 2026. Os chips M6 e M5 Ultra ainda não têm benchmarks independentes de Whisper/Metal. Todos os números desta tabela vêm do próprio conjunto de benchmarks do whisper.cpp e de medições reportadas pela comunidade, não de testes de laboratório da própria PromptQuorum; a PromptQuorum não testou de forma independente as novas unidades Mac mini/Studio e atualizará esta tabela quando houver números verificados de terceiros.',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'Velocidade do Whisper large-v3 em tempo real por chip Apple Silicon: o M1 atinge 2–3×, o M5 Pro 10–12× e o M5 Max 12–14× em tempo real graças à aceleração de GPU Metal no whisper.cpp.',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Tamanhos de modelos Whisper: qual você deve usar?',
        tableFormat: true,
        columns: ['Modelo', 'Parâmetros', 'Tamanho em disco', 'Uso de RAM', 'WER em inglês', 'Ideal para'],
        rows: [
          { modelo: 'tiny', 'parâmetros': '39M', 'tamanho em disco': '75 MB', 'uso de ram': '~1 GB', 'wer em inglês': '7,6%', 'ideal para': 'Tempo real, menor precisão' },
          { modelo: 'base', 'parâmetros': '74M', 'tamanho em disco': '142 MB', 'uso de ram': '~1 GB', 'wer em inglês': '5,0%', 'ideal para': 'Tempo real em Macs mais antigos' },
          { modelo: 'small', 'parâmetros': '244M', 'tamanho em disco': '466 MB', 'uso de ram': '~2 GB', 'wer em inglês': '3,4%', 'ideal para': 'Equilíbrio velocidade/qualidade' },
          { modelo: 'medium', 'parâmetros': '769M', 'tamanho em disco': '1,5 GB', 'uso de ram': '~5 GB', 'wer em inglês': '2,9%', 'ideal para': 'Alta qualidade, mais lento' },
          { modelo: 'large-v3', 'parâmetros': '1,55B', 'tamanho em disco': '3,0 GB', 'uso de ram': '~10 GB', 'wer em inglês': '2,5%', 'ideal para': 'Precisão máxima' },
          { modelo: 'large-v3-turbo', 'parâmetros': '809M', 'tamanho em disco': '1,6 GB', 'uso de ram': '~6 GB', 'wer em inglês': '2,7%', 'ideal para': 'Melhor equilíbrio velocidade/qualidade' },
        ],
        note: 'O português brasileiro (pt-BR) é suportado com WER de aproximadamente 3-6%. Large-v3-turbo recomendado para maioria dos casos de uso em tempo real.',
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine: qual backend escolher?',
        items: [
          'Metal (whisper.cpp): Mais rápido, ampla compatibilidade, configuração mais simples. Recomendado para a maioria dos usuários.',
          'Core ML: Otimização com Neural Engine, ganho de velocidade de 15-20% em algumas cargas (requer conversão do modelo).',
          'Apple Neural Engine: Benefício limitado para modelos grandes, ideal para tiny/base em laptops com bateria.',
        ],
      },
      setup: {
        id: 'setup',
        title: 'Configuração: whisper.cpp com aceleração Metal',
        numberedItems: [
          { title: 'Instalar dependências', whyItMatters: 'xcode-select --install\nbrew install ffmpeg' },
          { title: 'Clonar e compilar whisper.cpp com Metal', whyItMatters: 'git clone https://github.com/ggerganov/whisper.cpp\ncd whisper.cpp\nmake WHISPER_METAL=1' },
          { title: 'Baixar um modelo', whyItMatters: 'bash ./models/download-ggml-model.sh large-v3-turbo' },
          { title: 'Transcrever um arquivo de áudio', whyItMatters: './main -m models/ggml-large-v3-turbo.bin -f audio.wav -l pt' },
        ],
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Melhor configuração do Whisper por modelo de Mac',
        tableFormat: true,
        columns: ['Configuração Mac', 'Modelo recomendado', 'Múltiplo de tempo real', 'Caso de uso'],
        rows: [
          { 'configuração mac': 'M1/M2 base', 'modelo recomendado': 'small', 'múltiplo de tempo real': '12-14×', 'caso de uso': 'Transcrição leve em português' },
          { 'configuração mac': 'M3/M4 base', 'modelo recomendado': 'distil-large-v3', 'múltiplo de tempo real': '12-15×', 'caso de uso': 'Melhor qualidade, ainda rápido' },
          { 'configuração mac': 'M5 Pro 36-64 GB', 'modelo recomendado': 'large-v3', 'múltiplo de tempo real': '10-12×', 'caso de uso': 'Precisão máxima em português' },
          { 'configuração mac': 'M5 Max 128 GB', 'modelo recomendado': 'large-v3 + LLM + TTS', 'múltiplo de tempo real': '12-14×', 'caso de uso': 'Stack multimodal completo' },
        ],
        note: 'A transcrição local mantém os dados de áudio no próprio equipamento em vez de enviá-los a um servidor externo, o que pode ajudar a reduzir riscos relacionados à LGPD. Isso não é aconselhamento jurídico: a conformidade completa com a LGPD depende de base legal, medidas de segurança e demais obrigações do controlador, não apenas da ferramenta de transcrição usada.',
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: 'Whisper local vs serviços de transcrição na nuvem',
        tableFormat: true,
        columns: ['Métrica', 'Whisper local (M5 Pro)', 'Google Speech-to-Text', 'OpenAI Whisper API'],
        rows: [
          { 'métrica': 'Custo por hora de áudio', 'whisper local (m5 pro)': 'R$ 0', 'google speech-to-text': '~R$ 7,20', 'openai whisper api': '~R$ 1,80' },
          { 'métrica': 'Precisão (WER em português)', 'whisper local (m5 pro)': '3-6%', 'google speech-to-text': '5-8%', 'openai whisper api': '3-6%' },
          { 'métrica': 'Privacidade / LGPD', 'whisper local (m5 pro)': '100% local', 'google speech-to-text': 'Enviado ao Google', 'openai whisper api': 'Enviado à OpenAI' },
          { 'métrica': 'Funciona offline', 'whisper local (m5 pro)': 'Sim', 'google speech-to-text': 'Não', 'openai whisper api': 'Não' },
          { 'métrica': 'Idiomas', 'whisper local (m5 pro)': '99', 'google speech-to-text': '125+', 'openai whisper api': '99' },
        ],
        note: 'Para trabalho sensível à privacidade (médico, jurídico, financeiro), o Whisper local mantém o áudio no próprio equipamento em vez de enviá-lo a um servidor externo, o que pode ajudar a reduzir riscos relacionados à LGPD. Isso não é aconselhamento jurídico: a conformidade completa com a LGPD depende de base legal, medidas de segurança e demais obrigações do controlador, não apenas da ferramenta usada.',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'Whisper local no M5 Pro comparado a APIs de voz em nuvem: US$ 0 vs. US$ 0,36–US$ 1,44 por hora, latência de 100–300 ms vs. 300–2000 ms, e privacidade 100% local vs. envio de dados para a nuvem.',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'O Whisper funciona bem em português?', a: 'Sim. O português (Brasil e Portugal) é um dos idiomas com melhor suporte. WER típico: 3-5% para português padrão, 5-10% para sotaques regionais. Especifique o idioma com -l pt para melhor desempenho.' },
          { q: 'O Whisper local é mais rápido que as APIs na nuvem?', a: 'Local no M5 Pro: 10× tempo real (latência 100ms). APIs na nuvem: 100-500ms de latência pela rede. O local é mais rápido e gratuito.' },
          { q: 'Qual modelo Whisper tem o melhor equilíbrio velocidade/qualidade?', a: 'Large-v3-turbo. Atinge ~95% da precisão do large-v3 a 4-6× a velocidade. Recomendado para a maioria dos casos de uso em tempo real.' },
          { q: 'O Whisper local ajuda na conformidade com a LGPD?', a: 'O Whisper rodando localmente mantém o áudio no próprio equipamento, sem enviá-lo a servidores externos — o que pode ajudar a reduzir riscos de dados pessoais sob a LGPD (Lei nº 13.709/2018) em casos como prontuários médicos, processos jurídicos e dados financeiros. Isso não é aconselhamento jurídico: a conformidade completa com a LGPD depende de base legal, medidas de segurança e das demais obrigações do controlador, não apenas da ferramenta de transcrição usada.' },
        ],
      },
      related: {
        id: 'related',
        title: 'Artigos relacionados',
        items: [
          '[Apple Silicon para LLMs locais: guia completo](/pt/local-llms/apple-silicon-local-llm-guide-2026)',
          '[Construir um assistente de voz local](/pt/power-local-llm/build-local-voice-assistant-2026)',
          '[Mac Mini M5 como servidor de IA local](/pt/local-llms/mac-mini-m5-local-ai-server)',
          '[Quanta memória unificada você precisa para LLMs locais?](/pt/local-llms/how-much-unified-memory-for-local-llm)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Whisper no Apple Silicon 2026: benchmarks Metal, configuração Core ML',
      description: 'Whisper no Mac: benchmarks GPU Metal M1-M5, configuração, transcrição rápida sem GPU externa.',
      url: 'https://www.promptquorum.com/pt/local-llms/apple-silicon-whisper-metal-benchmark',
      inLanguage: 'pt-BR',
      datePublished: '2026-05-15',
      dateModified: '2026-11-19',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-de.webp',
    title: 'Whisper auf Apple Silicon 2026: Metal-Benchmarks, Core-ML-Setup, M1–M5-Geschwindigkeitsleitfaden',
    seoTitle: 'Whisper STT auf Apple Silicon 2026: Metal Benchmarks M1–M5',
    intro: 'Whisper Spracherkennung auf Apple Silicon: Metal- und Core-ML-Benchmarks für M1 bis M5 Max. Setup-Anleitung, Modellauswahl, Echtzeit-Transkription.',
    metaDescription: 'Whisper auf Mac: Metal GPU Benchmarks M1–M5, Setup, Echtzeit-Transkription. Large-v3 läuft 10× Realzeit auf M5 Pro. Core ML Anleitung.',
    twitterDescription: 'Whisper auf M5 Pro: large-v3 mit 10× Realzeit via Metal. Benchmarks, Core-ML-Setup, Echtzeit-STT-Anleitung.',
    publishDate: '2026-05-15',
    dateModified: '2026-11-19',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3'],
    current_hardware_mentioned: ['M1', 'M5 Pro', 'M5 Max'],
    audience: 'Mac-Benutzer, die Spracherkennung lokal implementieren.',
    readTime: '14 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', 'Spracherkennung lokal', 'Echtzeit-Transkription', 'Apple-Silicon-Benchmarks'],
    leadAnswerBlock: '**Whisper large-v3 auf M5 Pro: 10–12× Realzeit. Metal GPU automatisch. Large-v3-turbo balanciert Geschwindigkeit + Genauigkeit mit 14–18×. Kostenlos, vollständig offline.**',
    quickAnswerTop: {
      en: {
        question: 'How fast is Whisper on Mac?',
        answer: 'Whisper tiny: 48–60× real-time. Small: 22–34× real-time. Large-v3: 5–14× real-time (M1→M5 Pro). Large-v3-turbo: 14–18× real-time on M5 base.',
        bullets: ['Tiny: 48–60× real-time (fast, lower accuracy)', 'Small: 22–34× real-time (balanced)', 'Large-v3-turbo: 14–18× real-time (best speed/quality)', 'Large-v3: 5–14× real-time (best accuracy)', 'Metal GPU acceleration automatic', 'Zero cost, fully offline'],
        updatedDate: '2026-05-15',
      },
      de: {
        question: 'Wie schnell ist Whisper auf dem Mac?',
        answer: 'Whisper tiny: 48–60× Realzeit. Small: 22–34× Realzeit. Large-v3: 5–14× Realzeit (M1→M5 Pro). Large-v3-turbo: 14–18× Realzeit auf M5 Basis.',
        bullets: ['Tiny: 48–60× Realzeit (schnell, niedrigere Genauigkeit)', 'Small: 22–34× Realzeit (ausgeglichen)', 'Large-v3-turbo: 14–18× Realzeit (beste Geschwindigkeit/Qualität)', 'Large-v3: 5–14× Realzeit (beste Genauigkeit)', 'Metal-GPU-Beschleunigung automatisch', 'Kostenlos, vollständig offline'],
        updatedDate: '2026-05-15',
      },
      fr: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      ja: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      zh: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: '#key-takeaways' },
      { label: 'Vollständige Benchmark-Tabelle (M1–M5)', anchor: '#table' },
      { label: 'Whisper-Modellgrößen', anchor: '#model-sizes' },
      { label: 'Metal vs Core ML vs ANE', anchor: '#metal-vs-coreml' },
      { label: 'Setup: whisper.cpp', anchor: '#setup' },
      { label: 'Echtzeit-Streaming', anchor: '#realtime' },
      { label: 'Voice-Assistant-Pipeline', anchor: '#integration' },
      { label: 'Beste Konfiguration nach Mac', anchor: '#model-choice' },
      { label: 'Lokal vs Cloud STT', anchor: '#cloud-comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Verwandte Artikel', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Auf Apple Silicon transkribiert das Metal-beschleunigte whisper.cpp Whisper large-v3 auf dem ursprünglichen M1 mit etwa 2–3× Echtzeit und laut Community-Messungen auf dem M5 Pro/M5 Max mit 10–14× Echtzeit; large-v3-turbo und distil-large-v3 verkürzen die Latenz weiter, bei leicht geringerer Genauigkeit.' },
          { type: 'plain-terms', text: "Whisper ist OpenAIs offenes Spracherkennungsmodell. Auf einem Mac läuft es vollständig lokal über die Metal-GPU-Unterstützung von whisper.cpp, sodass Audio schneller in Text umgewandelt wird, als es abgespielt wird – ohne Upload, ohne Abonnement und ohne Minutenpreis. Die Geschwindigkeitswerte unten stammen aus der eigenen Benchmark-Suite von whisper.cpp und aus Community-Messungen, nicht aus eigenen Labortests von PromptQuorum." },
        ],
        items: [
          'Large-v3 (beste Genauigkeit, 2,5 % WER Englisch): 2–3× Echtzeit auf dem M1, 10–12× auf dem M5 Pro, 12–14× auf dem M5 Max.',
          'Large-v3-turbo und distil-large-v3 erreichen rund 95 % der Genauigkeit von large-v3 bei 4–6× der Geschwindigkeit – die Standardwahl für Echtzeitanwendungen.',
          'Metal-Beschleunigung (über whisper.cpp) ist die einfachste Einrichtung für jeden M-Chip; Core ML bringt bei manchen Workloads 15–20 % mehr Tempo, erfordert aber eine Modellkonvertierung.',
          'Whisper lokal auszuführen hat keinen Minutenpreis und kein Abonnement, anders als abgerechnete Cloud-STT-APIs, und das Audio verlässt den Rechner nie.',
          'Für das Mac mini M6 und das Mac Studio M5 Ultra (vorgestellt am 25. August 2026) liegen noch keine unabhängigen Whisper/Metal-Benchmarks vor – siehe Hinweis in der Tabelle unten.',
        ],
      },
      table: {
        id: 'table',
        title: 'Vollständige Benchmark-Tabelle: Whisper-Performance auf Apple Silicon (M1–M5)',
        tableFormat: true,
        columns: ['Chip', 'Tiny', 'Base', 'Small', 'Medium', 'Large-v3'],
        rows: [
          { chip: 'M1', tiny: '32×', base: '20×', small: '12×', medium: '5×', 'large-v3': '2–3×' },
          { chip: 'M1 Pro', tiny: '38×', base: '24×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { chip: 'M1 Max', tiny: '45×', base: '30×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { chip: 'M1 Ultra', tiny: '55×', base: '38×', small: '28×', medium: '14×', 'large-v3': '7–9×' },
          { chip: 'M2', tiny: '36×', base: '23×', small: '14×', medium: '6×', 'large-v3': '3–4×' },
          { chip: 'M2 Pro', tiny: '42×', base: '28×', small: '20×', medium: '9×', 'large-v3': '4–5×' },
          { chip: 'M2 Max', tiny: '50×', base: '35×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { chip: 'M2 Ultra', tiny: '60×', base: '42×', small: '32×', medium: '17×', 'large-v3': '9–11×' },
          { chip: 'M3', tiny: '40×', base: '26×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { chip: 'M3 Pro', tiny: '46×', base: '32×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { chip: 'M3 Max', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '7–9×' },
          { chip: 'M4', tiny: '44×', base: '30×', small: '18×', medium: '8×', 'large-v3': '4–5×' },
          { chip: 'M4 Pro', tiny: '50×', base: '36×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { chip: 'M4 Max', tiny: '60×', base: '44×', small: '34×', medium: '16×', 'large-v3': '8–10×' },
          { chip: 'M5 (base)', tiny: '48×', base: '34×', small: '22×', medium: '10×', 'large-v3': '5–7×' },
          { chip: 'M5 Pro', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '10–12×' },
          { chip: 'M5 Max', tiny: '65×', base: '48×', small: '38×', medium: '18×', 'large-v3': '12–14×' },
        ],
        note: '×N Realzeit = N Sekunden Audio in 1 Sekunde transkribiert. Benchmarks via whisper.cpp mit Metal-Beschleunigung. Alle M1 Pro+ können large-v3 in Realzeit oder schneller ausführen. Die M4-Generation-Werte oben sind historische Referenzwerte der Vorgängergeneration. Apple hat die Mac mini-Reihe (M6, ab 899 $, 32 GB Unified Memory, 170 GB/s; M5 Pro, ab 1.699 $, 64 GB, 307 GB/s) und die Mac Studio-Reihe (M5 Max, ab 2.499 $, 128 GB; M5 Ultra, ab 5.499 $, bis zu 512 GB, Auslieferung Ende Oktober 2026) am 25. August 2026 aktualisiert; beide Mac mini-Modelle werden ab 22. September 2026 ausgeliefert. Für die Chips M6 und M5 Ultra liegen noch keine unabhängigen Whisper/Metal-Benchmarks vor. Alle Werte in dieser Tabelle stammen aus der eigenen Benchmark-Suite von whisper.cpp und aus von der Community gemeldeten Messungen, nicht aus eigenen Labortests von PromptQuorum; PromptQuorum hat die neuen Mac mini/Studio-Geräte nicht unabhängig getestet und aktualisiert diese Tabelle, sobald verifizierte Werte von Dritten vorliegen.',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'Whisper-large-v3-Geschwindigkeit nach Apple-Silicon-Chip in Echtzeit: M1 erreicht 2–3×, M5 Pro 10–12×, M5 Max 12–14× Echtzeit dank Metal-GPU-Beschleunigung in whisper.cpp.',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Whisper-Modellgrößen – Welches sollten Sie wählen?',
        tableFormat: true,
        columns: ['Modell', 'Parameter', 'Festplattengröße', 'RAM-Verwendung', 'Englisch WER', 'Am besten für'],
        rows: [
          { modell: 'tiny', parameter: '39M', 'festplattengröße': '75 MB', 'ram-verwendung': '~1 GB', 'englisch wer': '7,6%', 'am besten für': 'Echtzeit, niedrigere Genauigkeit' },
          { modell: 'base', parameter: '74M', 'festplattengröße': '142 MB', 'ram-verwendung': '~1 GB', 'englisch wer': '5,0%', 'am besten für': 'Echtzeit auf älteren Macs' },
          { modell: 'small', parameter: '244M', 'festplattengröße': '466 MB', 'ram-verwendung': '~2 GB', 'englisch wer': '3,4%', 'am besten für': 'Ausgeglichene Geschwindigkeit/Qualität' },
          { modell: 'medium', parameter: '769M', 'festplattengröße': '1,5 GB', 'ram-verwendung': '~5 GB', 'englisch wer': '2,9%', 'am besten für': 'Hohe Qualität, langsamer' },
          { modell: 'large-v3', parameter: '1,55B', 'festplattengröße': '3,0 GB', 'ram-verwendung': '~10 GB', 'englisch wer': '2,5%', 'am besten für': 'Beste Genauigkeit' },
          { modell: 'large-v3-turbo', parameter: '809M', 'festplattengröße': '1,6 GB', 'ram-verwendung': '~6 GB', 'englisch wer': '2,7%', 'am besten für': 'Beste Geschwindigkeit/Qualität-Balance' },
          { modell: 'distil-large-v3', parameter: '756M', 'festplattengröße': '1,5 GB', 'ram-verwendung': '~5 GB', 'englisch wer': '2,6%', 'am besten für': '6× schneller als large-v3' },
        ],
        note: 'WER (Word Error Rate) im LibriSpeech-Testsatz auf Englisch. Large-v3-turbo und distil-large-v3 sind das ideale Gleichgewicht für Echtzeit auf den meisten Macs — nahezu large-v3-Qualität mit 4–6× Geschwindigkeit.'
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine: Welches Backend?',
        content: [
          'Apple Silicon bietet drei Beschleunigungswege für Whisper. Jedes hat Nachteile.',
          '',
          'Metal (via whisper.cpp) – Empfohlen: Nutzt Apple Metal GPU Framework, kompatibel mit allen M-Series-Chips, 10–12× Realzeit auf large-v3 (M5 Pro), Setup via make WHISPER_METAL=1. Am besten für: die meisten Benutzer, einfachstes Setup, bewährte Performance.',
          '',
          'Core ML (via Apple Core ML Format) – Fortgeschritten: Nutzt Apple Machine-Learning-Framework, kann Neural Engine (ANE) für einige Operationen ansprechen, 15–20% schneller bei einigen Workloads, erfordert Modellkonvertierung (10–15 Min. Setup). Am besten für: Power-Benutzer, die maximale Geschwindigkeit wollen.',
          '',
          'Apple Neural Engine (ANE) – Begrenzte Verwendung: Dedizierter KI-Beschleuniger auf allen M-Series-Chips, nicht direkt zugänglich (muss über Core ML laufen), Whisper nutzt ANE nicht vollständig aufgrund von Architektur-Inkompatibilität, funktioniert am besten bei kleinen Modellen (tiny, base). Am besten für: tiny/base Whisper auf batteriegestützten Laptops.',
          '',
          'Entscheidungsmatrix: Erstes Setup → Metal (whisper.cpp). Maximale Geschwindigkeit auf large-v3 → Metal (whisper.cpp). Akku-Laptop, Base-Modell → Core ML mit ANE. Produktionsserver → Metal (bewährt, zuverlässig). Echtzeit-Transkription → Metal mit Streaming-Modus. Cloud-Deployment auf Mac-Instanzen → Metal (containerisierbar).'
        ],
        items: [
          'Metal (whisper.cpp): Schneller, weit verbreitet kompatibel, einfachstes Setup',
          'Core ML: Neural Engine Optimierung, 15–20% Geschwindigkeitszugewinn bei einigen Workloads (erfordert Konvertierung)',
          'Apple Neural Engine: Begrenzte Vorteile für große Modelle, am besten für tiny/base auf Laptops'
        ]
      },
      setup: {
        id: 'setup',
        title: 'Setup: whisper.cpp mit Metal-Beschleunigung',
        numberedItems: [
          { title: 'Abhängigkeiten installieren', whyItMatters: 'xcode-select --install (Xcode-Tools)\nbrew install ffmpeg (Audio-Konvertierung)' },
          { title: 'whisper.cpp mit Metal klonen und bauen', whyItMatters: 'git clone https://github.com/ggerganov/whisper.cpp\ncd whisper.cpp\nmake WHISPER_METAL=1\n./main -h | grep -i metal' },
          { title: 'Ein Modell herunterladen', whyItMatters: 'bash ./models/download-ggml-model.sh small (466 MB, Echtzeit)\nbash ./models/download-ggml-model.sh large-v3 (3 GB, beste Qualität)\nbash ./models/download-ggml-model.sh large-v3-turbo (1,6 GB, ausgeglichen)' },
          { title: 'Eine Audiodatei transkribieren', whyItMatters: './main -m models/ggml-large-v3.bin -f /path/to/audio.wav\n./main -m models/ggml-large-v3.bin -f audio.wav -oj (JSON)\n./main -m models/ggml-large-v3.bin -f audio.wav -l en (Sprache angeben)' },
          { title: 'Nicht-WAV-Audio zuerst konvertieren', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./main -m models/ggml-large-v3.bin -f output.wav' }
        ]
      },
      realtime: {
        id: 'realtime',
        title: 'Echtzeit-Streaming-Transkription (Live-Mikrofon)',
        content: [
          'Für Live-Transkription vom Mikrofon – Sprachassistenten, Meeting-Transkription, Barrierefreiheits-Tools.',
          '',
          'Option 1: whisper.cpp Stream-Modus',
          './stream -m models/ggml-small.bin --step 500 --length 5000',
          '# --step 500: verarbeite alle 500ms',
          '# --length 5000: behalte letzte 5 Sekunden Kontext',
          '',
          'Option 2: Python mit faster-whisper (siehe Code-Block unten)',
          '',
          'Latenz auf M5 Pro: small-Modell ~200ms, large-v3-turbo ~400–600ms, large-v3 ~800ms–1,2s hinter Realzeit.'
        ],
        codeBlock: `import sounddevice as sd
import numpy as np
from faster_whisper import WhisperModel

model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
buffer = []
chunk_duration = 3
sample_rate = 16000

def callback(indata, frames, time, status):
    buffer.append(indata.copy())
    if len(buffer) * 1024 / sample_rate >= chunk_duration:
        audio = np.concatenate(buffer).flatten().astype(np.float32)
        segments, _ = model.transcribe(audio, beam_size=5)
        for segment in segments:
            print(segment.text)
        buffer.clear()

with sd.InputStream(callback=callback, channels=1, samplerate=sample_rate):
    print("Listening... (Ctrl+C to stop)")
    while True:
        sd.sleep(1000)`,
        codeLanguage: 'python'
      },
      integration: {
        id: 'integration',
        title: 'Voice-Assistant-Pipeline: Whisper + Ollama + Piper TTS',
        content: 'Vollständiger Code für einen lokalen Sprachassistenten, der vollständig auf Apple Silicon läuft.',
        codeBlock: `import sounddevice as sd
import numpy as np
import requests
import subprocess
from faster_whisper import WhisperModel

WHISPER_MODEL = "large-v3-turbo"
OLLAMA_URL = "http://localhost:11434/api/chat"
LLM_MODEL = "llama3.1:8b"
SAMPLE_RATE = 16000

whisper = WhisperModel(WHISPER_MODEL, device="cpu", compute_type="int8")

def record_audio(duration=5):
    print("Listening...")
    audio = sd.rec(int(duration * SAMPLE_RATE),
                   samplerate=SAMPLE_RATE,
                   channels=1,
                   dtype=np.float32)
    sd.wait()
    return audio.flatten()

def transcribe(audio):
    segments, _ = whisper.transcribe(audio, beam_size=5)
    return " ".join([seg.text for seg in segments])

def llm_respond(user_text):
    response = requests.post(OLLAMA_URL, json={
        "model": LLM_MODEL,
        "messages": [{"role": "user", "content": user_text}],
        "stream": False
    })
    return response.json()["message"]["content"]

def speak(text):
    subprocess.run(
        ["piper", "--model", "en_US-amy-medium.onnx"],
        input=text.encode(),
        check=True
    )

while True:
    audio = record_audio(duration=5)
    user_text = transcribe(audio)
    print(f"You: {user_text}")
    if not user_text.strip():
        continue
    response = llm_respond(user_text)
    print(f"AI: {response}")
    speak(response)`,
        codeLanguage: 'python',
        note: 'Performance auf M5 Pro: STT 300ms, LLM 700ms, TTS 200ms. Gesamtes Ende-zu-Ende: ~1,2 Sekunden.'
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Beste Whisper-Konfiguration nach Mac-Modell',
        tableFormat: true,
        columns: ['Mac-Konfiguration', 'Empfohlenes Modell', 'Realzeit-Mehrfach', 'Use Case'],
        rows: [
          { 'mac-konfiguration': 'M1/M2 Basis 8GB', 'empfohlenes modell': 'small', 'realzeit-mehrfach': '12–14×', 'use case': 'Leichte Transkription' },
          { 'mac-konfiguration': 'M1/M2 Basis 16GB', 'empfohlenes modell': 'small oder distil-large-v3', 'realzeit-mehrfach': '8–15×', 'use case': 'Allgemeine Verwendung' },
          { 'mac-konfiguration': 'M3/M4 Basis', 'empfohlenes modell': 'distil-large-v3', 'realzeit-mehrfach': '12–15×', 'use case': 'Bessere Qualität, immer noch schnell' },
          { 'mac-konfiguration': 'M5 Basis 32GB', 'empfohlenes modell': 'large-v3-turbo', 'realzeit-mehrfach': '14–18×', 'use case': 'Geschwindigkeit + Qualität' },
          { 'mac-konfiguration': 'M5 Pro 36–64GB', 'empfohlenes modell': 'large-v3', 'realzeit-mehrfach': '10–12×', 'use case': 'Maximale Genauigkeit' },
          { 'mac-konfiguration': 'M5 Pro + gleichzeitiges LLM', 'empfohlenes modell': 'large-v3 + Llama 3.1 8B', 'realzeit-mehrfach': '10×', 'use case': 'Sprachassistent' },
          { 'mac-konfiguration': 'M5 Max 128GB', 'empfohlenes modell': 'large-v3 + LLM + TTS', 'realzeit-mehrfach': '12–14×', 'use case': 'Vollständiger Multi-Modal-Stack' },
        ],
        note: 'Für Echtzeit-Sprachassistenten: Verwenden Sie small oder large-v3-turbo für niedrigste Latenz. Für Meeting-/Podcast-Transkription: Verwenden Sie large-v3 für maximale Genauigkeit (1–2 Sekunden Verzögerung akzeptabel).'
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: 'Lokal Whisper vs Cloud Speech-to-Text Services',
        tableFormat: true,
        columns: ['Metrik', 'Whisper Lokal (M5 Pro)', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { metrik: 'Kosten pro Stunde Audio', 'whisper lokal (m5 pro)': '0 €', 'google speech-to-text': '1,44 €', 'openai whisper api': '0,36 €', assemblyai: '0,65 €' },
          { metrik: 'Genauigkeit (Englisch WER)', 'whisper lokal (m5 pro)': '2,5%', 'google speech-to-text': '4,9%', 'openai whisper api': '2,5%', assemblyai: '3,0%' },
          { metrik: 'Latenz', 'whisper lokal (m5 pro)': '100–300ms', 'google speech-to-text': '300–800ms', 'openai whisper api': '500–2000ms', assemblyai: '400–1500ms' },
          { metrik: 'Datenschutz', 'whisper lokal (m5 pro)': '100% lokal', 'google speech-to-text': 'An Google gesendet', 'openai whisper api': 'An OpenAI gesendet', assemblyai: 'An AssemblyAI gesendet' },
          { metrik: 'Offline möglich', 'whisper lokal (m5 pro)': 'Ja', 'google speech-to-text': 'Nein', 'openai whisper api': 'Nein', assemblyai: 'Nein' },
          { metrik: 'Sprachen', 'whisper lokal (m5 pro)': '99', 'google speech-to-text': '125+', 'openai whisper api': '99', assemblyai: '50+' },
          { metrik: 'Setup', 'whisper lokal (m5 pro)': '5 Minuten', 'google speech-to-text': 'API-Schlüssel', 'openai whisper api': 'API-Schlüssel', assemblyai: 'API-Schlüssel' },
        ],
        note: 'Monatliche Kosten (8 Stunden/Tag): Whisper lokal 0 €, Google 259 €, OpenAI 65 €, AssemblyAI 117 € (Listenpreise der jeweiligen Anbieter, von PromptQuorum nicht unabhängig verifiziert). Für datenschutzsensible Arbeit (medizinisch, legal, Journalismus) bleibt das Audio bei lokalem Whisper auf dem eigenen Gerät statt auf einem fremden Server — das kann keine Cloud-API bieten; dies ist keine Rechts- oder Compliance-Beratung, und vollständige Rechtskonformität hängt von mehr ab als davon, wo die Transkription läuft. Für hochvolumige Transkription (>75 €/Monat Cloud) kann sich ein lokaler Mac in etwa 12 Monaten amortisieren.',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'Lokales Whisper auf dem M5 Pro im Vergleich zu Cloud-Spracherkennungs-APIs: 0 $ gegenüber 0,36–1,44 $ pro Stunde, 100–300 ms gegenüber 300–2000 ms Latenz und 100% lokale Privatsphäre statt Cloud-Datenübertragung.',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'Ist Whisper schneller als Cloud-APIs?', a: 'Lokal auf M5 Pro: 10× Realzeit (100ms Latenz). Cloud-APIs: 100–500ms Latenz aufgrund von Netzwerk. Lokal ist schneller und kostenlos.' },
          { q: 'Kann Whisper mehrere Sprecher verarbeiten?', a: 'Ja, Zeitstempel trennen Sprecher. Verwenden Sie Post-Processing oder Diarisierungs-Tools, um Sprecheridentität zu identifizieren.' },
          { q: 'Welche Sprachunterstützung gibt es?', a: '99 Sprachen mit Auto-Erkennung. Genauigkeit variiert je nach Sprache – Englisch ist 2,5% WER, andere Sprachen 5–15% WER.' },
          { q: 'Welches Whisper-Modell hat das beste Verhältnis zwischen Geschwindigkeit und Qualität?', a: 'Large-v3-turbo oder distil-large-v3. Beide erreichen ~95% der large-v3 Genauigkeit mit 4–6× Geschwindigkeit. Für die meisten Echtzeit-Use Cases empfohlen.' },
          { q: 'Kann Whisper akzentuiertes Englisch oder Nicht-Muttersprachler handhaben?', a: 'Ja, aber WER steigt. Englisch ohne Akzent: ~2,5%. Starker Akzent/nicht muttersprachlich: 5–12%. Large-v3 handhabe Akzente besser als kleinere Modelle.' },
          { q: 'Funktioniert Whisper für Podcasts und Musiktranskription?', a: 'Podcasts: Ja, hervorragend für gesprochenes Wort. Musik mit Text: schlecht – Whisper wird für Sprache trainiert. Verwenden Sie spezialisierte Modelle für Musik.' },
          { q: 'Wie präzise ist Whisper bei technischer Terminologie?', a: 'Variable. Häufige technische Begriffe: gut. Hochspezialisierte Begriffe: könnten falsch transkribiert werden. Verwenden Sie --prompt-Flag mit erwarteter Vokabeln, um Genauigkeit zu verbessern.' },
          { q: 'Kann ich mehrere Whisper-Instanzen auf einem Mac ausführen?', a: 'Ja, speichergebunden. M5 Pro 36GB: 2 gleichzeitige large-v3 Instanzen. M5 Max 128GB: 4–6 Instanzen oder eine Instanz plus LLM/TTS.' },
        ]
      },
      related: {
        id: 'related',
        title: 'Verwandte Artikel',
        items: [
          '[Apple Silicon für lokale LLMs: Vollständiger Leitfaden](/de/local-llms/apple-silicon-local-llm-guide-2026)',
          '[M5 Pro vs M5 Max Benchmarks 2026](/de/local-llms/m5-pro-max-llm-benchmarks-2026)',
          '[Lokale Whisper STT Vergleich (whisper.cpp vs faster-whisper)](/de/power-local-llm/local-whisper-stt-comparison)',
          '[Bauen Sie einen lokalen Voice Assistant](/de/power-local-llm/build-local-voice-assistant-2026)',
          '[Lokale TTS und Voice Cloning](/de/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts)',
          '[Mac Mini M5 als lokaler KI-Server](/de/local-llms/mac-mini-m5-local-ai-server)',
          '[Wie viel vereinigte RAM für lokale LLMs?](/de/local-llms/how-much-unified-memory-for-local-llm)',
          '[Lokale Multi-Modal-Pipeline](/de/power-local-llm/local-multimodal-pipeline-voice-vision-text)',
        ]
      }
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-fr.webp',
    title: 'Whisper sur Apple Silicon 2026 : Benchmarks Metal, Configuration Core ML, Guide M1–M5',
    seoTitle: 'Whisper STT Apple Silicon 2026 : Benchmarks Metal M1–M5',
    intro: 'Whisper sur Apple Silicon : benchmarks Metal et Core ML de M1 à M5 Max. Guide d\'installation, sélection de modèle, transcription en temps réel.',
    metaDescription: 'Whisper sur Mac : benchmarks GPU Metal M1–M5, configuration, transcription temps réel. Large-v3 10× temps réel sur M5 Pro. Guide Core ML.',
    twitterDescription: 'Whisper sur M5 Pro : large-v3 à 10× temps réel via Metal. Benchmarks, Core ML, guide STT temps réel.',
    publishDate: '2026-05-15',
    dateModified: '2026-11-19',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3'],
    current_hardware_mentioned: ['M1', 'M5 Pro', 'M5 Max'],
    audience: 'Utilisateurs Mac mettant en œuvre la reconnaissance vocale locale.',
    readTime: '14 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', 'reconnaissance vocale locale', 'transcription temps réel', 'benchmarks Apple Silicon'],
    leadAnswerBlock: '**Whisper large-v3 sur M5 Pro : 10–12× temps réel. GPU Metal automatique. Large-v3-turbo équilibre vitesse + précision à 14–18×. Gratuit, entièrement hors ligne.**',
    quickAnswerTop: {
      en: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      de: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      fr: {
        question: 'Quelle est la vitesse de Whisper sur Mac ?',
        answer: 'Whisper tiny : 48–60× temps réel. Small : 22–34× temps réel. Large-v3 : 5–14× temps réel (M1→M5 Pro). Large-v3-turbo : 14–18× temps réel sur M5 base.',
        bullets: ['Tiny : 48–60× temps réel (rapide, précision réduite)', 'Small : 22–34× temps réel (équilibré)', 'Large-v3-turbo : 14–18× temps réel (meilleur rapport vitesse/qualité)', 'Large-v3 : 5–14× temps réel (meilleure précision)', 'Accélération GPU Metal automatique', 'Coût zéro, entièrement hors ligne'],
        updatedDate: '2026-05-15',
      },
      ja: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      zh: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Tableau de benchmarks complet (M1–M5)', anchor: '#table' },
      { label: 'Tailles des modèles Whisper', anchor: '#model-sizes' },
      { label: 'Metal vs Core ML vs ANE', anchor: '#metal-vs-coreml' },
      { label: 'Installation : whisper.cpp', anchor: '#setup' },
      { label: 'Streaming en temps réel', anchor: '#realtime' },
      { label: 'Pipeline assistant vocal', anchor: '#integration' },
      { label: 'Meilleure configuration par Mac', anchor: '#model-choice' },
      { label: 'STT local vs cloud', anchor: '#cloud-comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Articles connexes', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: "Sur Apple Silicon, whisper.cpp accéléré par Metal transcrit Whisper large-v3 à environ 2–3x temps réel sur le M1 d'origine et, selon des mesures de la communauté, à 10–14x temps réel sur M5 Pro/M5 Max ; large-v3-turbo et distil-large-v3 réduisent encore la latence au prix d'une légère perte de précision." },
          { type: 'plain-terms', text: "Whisper est le modèle ouvert de reconnaissance vocale d'OpenAI. Sur un Mac, il s'exécute entièrement en local grâce au support GPU Metal de whisper.cpp : l'audio devient du texte plus vite qu'il ne se lit, sans envoi vers un serveur, sans abonnement et sans coût à la minute. Les chiffres de vitesse ci-dessous proviennent de la suite de benchmarks propre à whisper.cpp et de mesures rapportées par la communauté, et non de tests en laboratoire réalisés par PromptQuorum." },
        ],
        items: [
          'Large-v3 (meilleure précision, WER anglais de 2,5 %) : 2–3x temps réel sur M1, 10–12x sur M5 Pro, 12–14x sur M5 Max.',
          'Large-v3-turbo et distil-large-v3 atteignent environ 95 % de la précision de large-v3 à 4–6x la vitesse — le choix par défaut pour le temps réel.',
          "L'accélération Metal (via whisper.cpp) est la configuration la plus simple pour toute puce de la série M ; Core ML ajoute 15–20 % de vitesse sur certaines charges mais exige de convertir le modèle.",
          "Exécuter Whisper en local n'entraîne aucun coût à la minute ni abonnement, à la différence des API de reconnaissance vocale cloud facturées à l'usage, et l'audio ne quitte jamais la machine.",
          "Le Mac mini M6 et le Mac Studio M5 Ultra (annoncés le 25 août 2026) n'ont pas encore de benchmarks Whisper/Metal indépendants — voir la réserve dans le tableau ci-dessous.",
        ],
      },
      table: {
        id: 'table',
        title: 'Tableau de benchmarks complet : Performance de Whisper sur Apple Silicon (M1–M5)',
        tableFormat: true,
        columns: ['Chip', 'Tiny', 'Base', 'Small', 'Medium', 'Large-v3'],
        rows: [
          { chip: 'M1', tiny: '32×', base: '20×', small: '12×', medium: '5×', 'large-v3': '2–3×' },
          { chip: 'M1 Pro', tiny: '38×', base: '24×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { chip: 'M1 Max', tiny: '45×', base: '30×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { chip: 'M1 Ultra', tiny: '55×', base: '38×', small: '28×', medium: '14×', 'large-v3': '7–9×' },
          { chip: 'M2', tiny: '36×', base: '23×', small: '14×', medium: '6×', 'large-v3': '3–4×' },
          { chip: 'M2 Pro', tiny: '42×', base: '28×', small: '20×', medium: '9×', 'large-v3': '4–5×' },
          { chip: 'M2 Max', tiny: '50×', base: '35×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { chip: 'M2 Ultra', tiny: '60×', base: '42×', small: '32×', medium: '17×', 'large-v3': '9–11×' },
          { chip: 'M3', tiny: '40×', base: '26×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { chip: 'M3 Pro', tiny: '46×', base: '32×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { chip: 'M3 Max', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '7–9×' },
          { chip: 'M4', tiny: '44×', base: '30×', small: '18×', medium: '8×', 'large-v3': '4–5×' },
          { chip: 'M4 Pro', tiny: '50×', base: '36×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { chip: 'M4 Max', tiny: '60×', base: '44×', small: '34×', medium: '16×', 'large-v3': '8–10×' },
          { chip: 'M5 (base)', tiny: '48×', base: '34×', small: '22×', medium: '10×', 'large-v3': '5–7×' },
          { chip: 'M5 Pro', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '10–12×' },
          { chip: 'M5 Max', tiny: '65×', base: '48×', small: '38×', medium: '18×', 'large-v3': '12–14×' },
        ],
        note: '×N temps réel = N secondes d\'audio transcrites en 1 seconde. Benchmarks via whisper.cpp avec accélération Metal. Tous les M1 Pro+ peuvent exécuter large-v3 en temps réel ou plus vite. Les chiffres de génération M4 ci-dessus sont des repères historiques de la génération précédente. Apple a renouvelé la gamme Mac mini (M6, à partir de 899 $, 32 Go de mémoire unifiée, 170 Go/s ; M5 Pro, à partir de 1 699 $, 64 Go, 307 Go/s) et la gamme Mac Studio (M5 Max, à partir de 2 499 $, 128 Go ; M5 Ultra, à partir de 5 499 $, jusqu\'à 512 Go, disponible fin octobre 2026) le 25 août 2026, les deux Mac mini étant disponibles à partir du 22 septembre 2026. Les puces M6 et M5 Ultra ne disposent pas encore de benchmarks Whisper/Metal indépendants. Tous les chiffres de ce tableau proviennent de la suite de benchmarks propre à whisper.cpp et de mesures rapportées par la communauté, et non de tests en laboratoire réalisés par PromptQuorum ; PromptQuorum n\'a pas testé indépendamment les nouvelles unités Mac mini/Studio et mettra à jour ce tableau dès que des chiffres tiers vérifiés seront disponibles.',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'Vitesse de Whisper large-v3 en temps réel selon la puce Apple Silicon : M1 atteint 2–3×, M5 Pro 10–12×, M5 Max 12–14× temps réel grâce à l\'accélération GPU Metal dans whisper.cpp.',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Tailles des modèles Whisper — Lequel choisir ?',
        tableFormat: true,
        columns: ['Modèle', 'Paramètres', 'Taille disque', 'RAM utilisée', 'WER anglais', 'Idéal pour'],
        rows: [
          { 'modèle': 'tiny', 'paramètres': '39M', 'taille disque': '75 MB', 'ram utilisée': '~1 Go', 'wer anglais': '7,6%', 'idéal pour': 'Temps réel, précision réduite' },
          { 'modèle': 'base', 'paramètres': '74M', 'taille disque': '142 MB', 'ram utilisée': '~1 Go', 'wer anglais': '5,0%', 'idéal pour': 'Temps réel sur anciens Mac' },
          { 'modèle': 'small', 'paramètres': '244M', 'taille disque': '466 MB', 'ram utilisée': '~2 Go', 'wer anglais': '3,4%', 'idéal pour': 'Équilibre vitesse/qualité' },
          { 'modèle': 'medium', 'paramètres': '769M', 'taille disque': '1,5 Go', 'ram utilisée': '~5 Go', 'wer anglais': '2,9%', 'idéal pour': 'Haute qualité, plus lent' },
          { 'modèle': 'large-v3', 'paramètres': '1,55B', 'taille disque': '3,0 Go', 'ram utilisée': '~10 Go', 'wer anglais': '2,5%', 'idéal pour': 'Meilleure précision' },
          { 'modèle': 'large-v3-turbo', 'paramètres': '809M', 'taille disque': '1,6 Go', 'ram utilisée': '~6 Go', 'wer anglais': '2,7%', 'idéal pour': 'Meilleur équilibre vitesse/qualité' },
          { 'modèle': 'distil-large-v3', 'paramètres': '756M', 'taille disque': '1,5 Go', 'ram utilisée': '~5 Go', 'wer anglais': '2,6%', 'idéal pour': '6× plus rapide que large-v3' },
        ],
        note: 'WER (taux d\'erreur de mots) sur le jeu de test LibriSpeech anglais. Large-v3-turbo et distil-large-v3 sont le meilleur compromis pour le temps réel — qualité proche de large-v3 à 4–6× la vitesse.'
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine : Quel backend ?',
        content: [
          'Apple Silicon offre trois chemins d\'accélération pour Whisper. Chacun présente des compromis.',
          '',
          'Metal (via whisper.cpp) — Recommandé : Utilise le framework GPU Apple Metal, compatible avec toutes les puces M, 10–12× temps réel sur large-v3 (M5 Pro), configuration via make WHISPER_METAL=1. Idéal pour : la plupart des utilisateurs, configuration la plus simple, performances éprouvées.',
          '',
          'Core ML (via format Apple Core ML) — Avancé : Utilise le framework d\'apprentissage automatique Apple, peut cibler le Neural Engine (ANE) pour certaines opérations, 15–20% plus rapide sur certaines charges de travail, nécessite une conversion de modèle (10–15 min de configuration). Idéal pour : les utilisateurs avancés recherchant la vitesse maximale.',
          '',
          'Apple Neural Engine (ANE) — Utilisation limitée : Accélérateur IA dédié sur toutes les puces M, non accessible directement (doit passer par Core ML), Whisper n\'exploite pas pleinement l\'ANE en raison d\'incompatibilités architecturales, fonctionne mieux avec les petits modèles (tiny, base). Idéal pour : Whisper tiny/base sur MacBooks sur batterie.',
          '',
          'Matrice de décision : Première configuration → Metal (whisper.cpp). Vitesse maximale sur large-v3 → Metal (whisper.cpp). Laptop sur batterie, modèle base → Core ML avec ANE. Serveur de production → Metal (éprouvé, fiable). Transcription temps réel → Metal avec mode streaming. Déploiement cloud sur instances Mac → Metal (conteneurisable).'
        ],
        items: [
          'Metal (whisper.cpp) : Plus rapide, compatible universellement, configuration la plus simple',
          'Core ML : Optimisation Neural Engine, gain de vitesse de 15–20% sur certaines charges (nécessite conversion)',
          'Apple Neural Engine : Bénéfice limité pour les grands modèles, meilleur pour tiny/base sur laptops'
        ]
      },
      setup: {
        id: 'setup',
        title: 'Installation : whisper.cpp avec accélération Metal',
        numberedItems: [
          { title: 'Installer les dépendances', whyItMatters: 'xcode-select --install (outils Xcode)\nbrew install ffmpeg (conversion audio)' },
          { title: 'Cloner et compiler whisper.cpp avec Metal', whyItMatters: 'git clone https://github.com/ggerganov/whisper.cpp\ncd whisper.cpp\nmake WHISPER_METAL=1\n./main -h | grep -i metal' },
          { title: 'Télécharger un modèle', whyItMatters: 'bash ./models/download-ggml-model.sh small (466 Mo, temps réel)\nbash ./models/download-ggml-model.sh large-v3 (3 Go, meilleure qualité)\nbash ./models/download-ggml-model.sh large-v3-turbo (1,6 Go, équilibré)' },
          { title: 'Transcrire un fichier audio', whyItMatters: './main -m models/ggml-large-v3.bin -f /chemin/vers/audio.wav\n./main -m models/ggml-large-v3.bin -f audio.wav -oj (JSON)\n./main -m models/ggml-large-v3.bin -f audio.wav -l en (spécifier la langue)' },
          { title: 'Convertir d\'abord l\'audio non-WAV', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./main -m models/ggml-large-v3.bin -f output.wav' }
        ]
      },
      realtime: {
        id: 'realtime',
        title: 'Transcription en streaming temps réel (microphone en direct)',
        content: [
          'Pour la transcription en direct depuis le microphone — assistants vocaux, transcription de réunions, outils d\'accessibilité.',
          '',
          'Option 1 : mode stream de whisper.cpp',
          './stream -m models/ggml-small.bin --step 500 --length 5000',
          '# --step 500: traitement toutes les 500ms',
          '# --length 5000: conserver les 5 dernières secondes de contexte',
          '',
          'Option 2 : Python avec faster-whisper (voir bloc de code ci-dessous)',
          '',
          'Latence sur M5 Pro : modèle small ~200ms, large-v3-turbo ~400–600ms, large-v3 ~800ms–1,2s derrière le temps réel.'
        ],
        codeBlock: `import sounddevice as sd
import numpy as np
from faster_whisper import WhisperModel

model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
buffer = []
chunk_duration = 3
sample_rate = 16000

def callback(indata, frames, time, status):
    buffer.append(indata.copy())
    if len(buffer) * 1024 / sample_rate >= chunk_duration:
        audio = np.concatenate(buffer).flatten().astype(np.float32)
        segments, _ = model.transcribe(audio, beam_size=5)
        for segment in segments:
            print(segment.text)
        buffer.clear()

with sd.InputStream(callback=callback, channels=1, samplerate=sample_rate):
    print("Listening... (Ctrl+C to stop)")
    while True:
        sd.sleep(1000)`,
        codeLanguage: 'python'
      },
      integration: {
        id: 'integration',
        title: 'Pipeline assistant vocal : Whisper + Ollama + Piper TTS',
        content: 'Code complet pour un assistant vocal local fonctionnant entièrement sur Apple Silicon.',
        codeBlock: `import sounddevice as sd
import numpy as np
import requests
import subprocess
from faster_whisper import WhisperModel

WHISPER_MODEL = "large-v3-turbo"
OLLAMA_URL = "http://localhost:11434/api/chat"
LLM_MODEL = "llama3.1:8b"
SAMPLE_RATE = 16000

whisper = WhisperModel(WHISPER_MODEL, device="cpu", compute_type="int8")

def record_audio(duration=5):
    print("Listening...")
    audio = sd.rec(int(duration * SAMPLE_RATE),
                   samplerate=SAMPLE_RATE,
                   channels=1,
                   dtype=np.float32)
    sd.wait()
    return audio.flatten()

def transcribe(audio):
    segments, _ = whisper.transcribe(audio, beam_size=5)
    return " ".join([seg.text for seg in segments])

def llm_respond(user_text):
    response = requests.post(OLLAMA_URL, json={
        "model": LLM_MODEL,
        "messages": [{"role": "user", "content": user_text}],
        "stream": False
    })
    return response.json()["message"]["content"]

def speak(text):
    subprocess.run(
        ["piper", "--model", "en_US-amy-medium.onnx"],
        input=text.encode(),
        check=True
    )

while True:
    audio = record_audio(duration=5)
    user_text = transcribe(audio)
    print(f"You: {user_text}")
    if not user_text.strip():
        continue
    response = llm_respond(user_text)
    print(f"AI: {response}")
    speak(response)`,
        codeLanguage: 'python',
        note: 'Performance sur M5 Pro : STT 300ms, LLM 700ms, TTS 200ms. Durée totale de bout en bout : ~1,2 seconde.'
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Meilleure configuration Whisper par modèle de Mac',
        tableFormat: true,
        columns: ['Configuration Mac', 'Modèle recommandé', 'Multiplicateur temps réel', 'Cas d\'usage'],
        rows: [
          { 'configuration mac': 'M1/M2 base 8 Go', 'modèle recommandé': 'small', 'multiplicateur temps réel': '12–14×', 'cas d\'usage': 'Transcription légère' },
          { 'configuration mac': 'M1/M2 base 16 Go', 'modèle recommandé': 'small ou distil-large-v3', 'multiplicateur temps réel': '8–15×', 'cas d\'usage': 'Usage général' },
          { 'configuration mac': 'M3/M4 base', 'modèle recommandé': 'distil-large-v3', 'multiplicateur temps réel': '12–15×', 'cas d\'usage': 'Meilleure qualité, toujours rapide' },
          { 'configuration mac': 'M5 base 32 Go', 'modèle recommandé': 'large-v3-turbo', 'multiplicateur temps réel': '14–18×', 'cas d\'usage': 'Vitesse + qualité' },
          { 'configuration mac': 'M5 Pro 36–64 Go', 'modèle recommandé': 'large-v3', 'multiplicateur temps réel': '10–12×', 'cas d\'usage': 'Précision maximale' },
          { 'configuration mac': 'M5 Pro + LLM simultané', 'modèle recommandé': 'large-v3 + Llama 3.1 8B', 'multiplicateur temps réel': '10×', 'cas d\'usage': 'Assistant vocal' },
          { 'configuration mac': 'M5 Max 128 Go', 'modèle recommandé': 'large-v3 + LLM + TTS', 'multiplicateur temps réel': '12–14×', 'cas d\'usage': 'Stack multimodal complet' },
        ],
        note: 'Pour un assistant vocal temps réel : utilisez small ou large-v3-turbo pour la latence la plus faible. Pour la transcription de réunions/podcasts : utilisez large-v3 pour une précision maximale (délai de 1–2 secondes acceptable).'
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: 'Whisper local vs services cloud de transcription',
        tableFormat: true,
        columns: ['Métrique', 'Whisper local (M5 Pro)', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { 'métrique': 'Coût par heure audio', 'whisper local (m5 pro)': '0 €', 'google speech-to-text': 'env. 1,35 €', 'openai whisper api': 'env. 0,34 €', assemblyai: 'env. 0,61 €' },
          { 'métrique': 'Précision (WER anglais)', 'whisper local (m5 pro)': '2,5%', 'google speech-to-text': '4,9%', 'openai whisper api': '2,5%', assemblyai: '3,0%' },
          { 'métrique': 'Latence', 'whisper local (m5 pro)': '100–300ms', 'google speech-to-text': '300–800ms', 'openai whisper api': '500–2000ms', assemblyai: '400–1500ms' },
          { 'métrique': 'Confidentialité', 'whisper local (m5 pro)': '100% local', 'google speech-to-text': 'Envoyé à Google', 'openai whisper api': 'Envoyé à OpenAI', assemblyai: 'Envoyé à AssemblyAI' },
          { 'métrique': 'Hors ligne possible', 'whisper local (m5 pro)': 'Oui', 'google speech-to-text': 'Non', 'openai whisper api': 'Non', assemblyai: 'Non' },
          { 'métrique': 'Langues', 'whisper local (m5 pro)': '99', 'google speech-to-text': '125+', 'openai whisper api': '99', assemblyai: '50+' },
          { 'métrique': 'Configuration', 'whisper local (m5 pro)': '5 minutes', 'google speech-to-text': 'Clé API', 'openai whisper api': 'Clé API', assemblyai: 'Clé API' },
        ],
        note: "Coût mensuel (8 heures/jour) : Whisper local 0 €, Google env. 325 €, OpenAI env. 82 €, AssemblyAI env. 147 € (tarifs catalogue de chaque fournisseur, non vérifiés indépendamment par PromptQuorum). Pour les travaux sensibles (médical, juridique, journalisme), Whisper local conserve l'audio sur la machine plutôt que de l'envoyer vers un serveur tiers, ce qu'aucune API cloud ne peut offrir ; ceci n'est pas un conseil juridique ou de conformité, et la conformité réglementaire complète dépend de bien plus que du lieu d'exécution de la transcription. Pour une transcription à fort volume (plus de 80 €/mois en cloud), un Mac local peut être rentabilisé en environ 12 mois.",
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'Whisper local sur M5 Pro face aux API de reconnaissance vocale cloud : 0 $ contre 0,36–1,44 $ par heure, 100–300 ms contre 300–2000 ms de latence, et confidentialité 100% locale contre transfert de données vers le cloud.',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'Whisper est-il plus rapide que les API cloud ?', a: 'Whisper local sur M5 Pro : 10× temps réel (latence 100ms). API cloud : latence 100–500ms due au réseau. Le local est plus rapide et gratuit.' },
          { q: 'Whisper peut-il gérer plusieurs locuteurs ?', a: 'Oui, les horodatages séparent les locuteurs. Utilisez des outils de post-traitement ou de diarisation pour identifier les identités des locuteurs.' },
          { q: 'Quelles langues sont supportées ?', a: '99 langues avec détection automatique. La précision varie selon la langue — anglais à 2,5% WER, autres langues à 5–15% WER.' },
          { q: 'Quel modèle Whisper offre le meilleur rapport vitesse/qualité ?', a: 'Large-v3-turbo ou distil-large-v3. Les deux atteignent ~95% de la précision de large-v3 à 4–6× la vitesse. Recommandés pour la plupart des cas d\'usage temps réel.' },
          { q: 'Whisper gère-t-il l\'anglais accentué ou les locuteurs non natifs ?', a: 'Oui, mais le WER augmente. Anglais natif : ~2,5%. Fort accent/non natif : 5–12%. Large-v3 gère mieux les accents que les petits modèles.' },
          { q: 'Whisper fonctionne-t-il pour les podcasts et la transcription musicale ?', a: 'Podcasts : oui, excellent pour la parole. Musique avec paroles : médiocre — Whisper est entraîné pour la parole. Utilisez des modèles spécialisés pour la musique.' },
          { q: 'Quelle est la précision de Whisper pour la terminologie technique ?', a: 'Variable. Termes techniques courants : bonne. Termes très spécialisés : risque de transcription incorrecte. Utilisez --prompt avec le vocabulaire attendu pour améliorer la précision.' },
          { q: 'Puis-je exécuter plusieurs instances Whisper sur un Mac ?', a: 'Oui, limité par la mémoire. M5 Pro 36 Go : 2 instances large-v3 simultanées. M5 Max 128 Go : 4–6 instances ou une instance plus LLM/TTS.' },
        ]
      },
      related: {
        id: 'related',
        title: 'Articles connexes',
        items: [
          '[Apple Silicon pour les LLM locaux : Guide complet](/fr/local-llms/apple-silicon-local-llm-guide-2026)',
          '[Benchmarks M5 Pro vs M5 Max 2026](/fr/local-llms/m5-pro-max-llm-benchmarks-2026)',
          '[Comparaison STT Whisper local (whisper.cpp vs faster-whisper)](/fr/power-local-llm/local-whisper-stt-comparison)',
          '[Créer un assistant vocal local](/fr/power-local-llm/build-local-voice-assistant-2026)',
          '[TTS local et clonage vocal](/fr/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts)',
          '[Mac Mini M5 comme serveur IA local](/fr/local-llms/mac-mini-m5-local-ai-server)',
          '[Quelle quantité de mémoire unifiée pour les LLM locaux ?](/fr/local-llms/how-much-unified-memory-for-local-llm)',
          '[Pipeline multimodal local](/fr/power-local-llm/local-multimodal-pipeline-voice-vision-text)',
        ]
      }
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-ja.webp',
    title: 'Apple Silicon上のWhisper 2026：MetalベンチマークとCore ML設定、M1–M5速度ガイド',
    seoTitle: 'Apple Silicon Whisper 2026：Metal ベンチマーク',
    intro: 'Apple Silicon上のWhisper音声認識：M1からM5 MaxのMetalおよびCore MLベンチマーク。セットアップガイド、モデル選択、リアルタイム文字起こし。',
    metaDescription: 'Whisper on Mac：Metal GPU ベンチマーク M1–M5、セットアップ、リアルタイム文字起こし。Large-v3は M5 Pro で10×リアルタイム実行。Core MLガイド、モデル選択、実装手順。',
    twitterDescription: 'M5 Pro上のWhisper：Metalで large-v3 が10×リアルタイム。ベンチマーク、Core ML設定、リアルタイムSTTガイド。',
    publishDate: '2026-05-15',
    dateModified: '2026-11-19',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3'],
    current_hardware_mentioned: ['M1', 'M5 Pro', 'M5 Max'],
    audience: '音声認識をローカルで実装するMacユーザー。',
    readTime: '14分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', '音声認識 ローカル', 'リアルタイム文字起こし', 'Apple Siliconベンチマーク'],
    leadAnswerBlock: '**M5 Pro上のWhisper large-v3：10–12×リアルタイム。Metal GPU自動。Large-v3-turboは14–18×で速度＋精度を両立。無料、完全オフライン。**',
    quickAnswerTop: {
      en: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      de: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      fr: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      ja: {
        question: 'MacでWhisperはどれくらい速いですか？',
        answer: 'Whisper tiny：48–60×リアルタイム。Small：22–34×。Large-v3：5–14×（M1→M5 Pro）。Large-v3-turbo：M5 baseで14–18×リアルタイム。',
        bullets: ['Tiny：48–60×リアルタイム（高速、精度低め）', 'Small：22–34×リアルタイム（バランス型）', 'Large-v3-turbo：14–18×リアルタイム（最高の速度/品質比）', 'Large-v3：5–14×リアルタイム（最高精度）', 'Metal GPU加速は自動', 'コスト0円、完全オフライン'],
        updatedDate: '2026-05-15',
      },
      zh: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
    },
    toc: [
      { label: '重要ポイント', anchor: '#key-takeaways' },
      { label: '完全ベンチマーク表（M1–M5）', anchor: '#table' },
      { label: 'Whisperモデルサイズ', anchor: '#model-sizes' },
      { label: 'Metal vs Core ML vs ANE', anchor: '#metal-vs-coreml' },
      { label: 'セットアップ：whisper.cpp', anchor: '#setup' },
      { label: 'リアルタイムストリーミング', anchor: '#realtime' },
      { label: '音声アシスタントパイプライン', anchor: '#integration' },
      { label: 'Macモデル別最適設定', anchor: '#model-choice' },
      { label: 'ローカルvsクラウドSTT', anchor: '#cloud-comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Apple SiliconではMetal対応のwhisper.cppがWhisper large-v3を、初代M1で約2〜3倍速、コミュニティ報告によるとM5 Pro/M5 Maxでは10〜14倍速でリアルタイムより速く文字起こしでき、large-v3-turboとdistil-large-v3は精度をわずかに落としてさらに遅延を短縮します。' },
          { type: 'plain-terms', text: 'WhisperはOpenAIが公開している音声認識モデルです。Macではwhisper.cppのMetal GPU対応により完全にローカルで動作するため、音声は再生する速度より速くテキスト化され、サーバーへのアップロードもサブスクリプションも分単位の課金もありません。以下の速度の数値は、whisper.cpp自体のベンチマークスイートとコミュニティが報告した実測値から集計したもので、PromptQuorum自身の実機テストによるものではありません。' },
        ],
        items: [
          'large-v3（最高精度、英語WER 2.5%）：M1で2〜3倍速、M5 Proで10〜12倍速、M5 Maxで12〜14倍速。',
          'large-v3-turboとdistil-large-v3はlarge-v3の精度の約95%を4〜6倍の速度で実現し、リアルタイム用途の既定の選択肢です。',
          'Metal加速（whisper.cpp経由）はどのMシリーズチップでも最も簡単な構成です。Core MLは一部の処理で15〜20%高速化しますが、モデル変換の手順が必要です。',
          'Whisperをローカルで実行すれば分単位の課金もサブスクリプションも発生せず、クラウド音声認識APIの従量課金とは異なり、音声は端末の外に出ません。',
          'Mac mini M6とMac Studio M5 Ultra（2026年8月25日発表）には、独立したWhisper/Metalベンチマークがまだ存在しません。下の表の注記を参照してください。',
        ],
      },
      table: {
        id: 'table',
        title: '完全ベンチマーク表：Apple Silicon（M1–M5）上のWhisperパフォーマンス',
        tableFormat: true,
        columns: ['Chip', 'Tiny', 'Base', 'Small', 'Medium', 'Large-v3'],
        rows: [
          { chip: 'M1', tiny: '32×', base: '20×', small: '12×', medium: '5×', 'large-v3': '2–3×' },
          { chip: 'M1 Pro', tiny: '38×', base: '24×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { chip: 'M1 Max', tiny: '45×', base: '30×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { chip: 'M1 Ultra', tiny: '55×', base: '38×', small: '28×', medium: '14×', 'large-v3': '7–9×' },
          { chip: 'M2', tiny: '36×', base: '23×', small: '14×', medium: '6×', 'large-v3': '3–4×' },
          { chip: 'M2 Pro', tiny: '42×', base: '28×', small: '20×', medium: '9×', 'large-v3': '4–5×' },
          { chip: 'M2 Max', tiny: '50×', base: '35×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { chip: 'M2 Ultra', tiny: '60×', base: '42×', small: '32×', medium: '17×', 'large-v3': '9–11×' },
          { chip: 'M3', tiny: '40×', base: '26×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { chip: 'M3 Pro', tiny: '46×', base: '32×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { chip: 'M3 Max', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '7–9×' },
          { chip: 'M4', tiny: '44×', base: '30×', small: '18×', medium: '8×', 'large-v3': '4–5×' },
          { chip: 'M4 Pro', tiny: '50×', base: '36×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { chip: 'M4 Max', tiny: '60×', base: '44×', small: '34×', medium: '16×', 'large-v3': '8–10×' },
          { chip: 'M5 (base)', tiny: '48×', base: '34×', small: '22×', medium: '10×', 'large-v3': '5–7×' },
          { chip: 'M5 Pro', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '10–12×' },
          { chip: 'M5 Max', tiny: '65×', base: '48×', small: '38×', medium: '18×', 'large-v3': '12–14×' },
        ],
        note: '×Nリアルタイム = 1秒でN秒分の音声を文字起こし。Metal加速付きwhisper.cppによるベンチマーク。M1 Pro以降のすべてのモデルでlarge-v3をリアルタイム以上で実行可能。上記のM4世代の数値は旧世代の参考データです。Appleは2026年8月25日にMac miniシリーズ（M6、899ドルから、32GB統合メモリ、170GB/s帯域幅、M5 Pro、1,699ドルから、64GB、307GB/s）とMac Studioシリーズ（M5 Max、2,499ドルから、128GB、M5 Ultra、5,499ドルから、最大512GB、2026年10月下旬出荷）を刷新し、両Mac miniは2026年9月22日に出荷開始予定です。M6およびM5 Ultraチップについては、独立したWhisper/Metalベンチマークはまだ存在しません。このテーブルの数値はすべて、whisper.cpp自体のベンチマークスイートとコミュニティが報告した実測値から集計したものであり、PromptQuorum自身の実機テストによるものではありません。PromptQuorumは新しいMac mini/Studio実機を独自にテストしておらず、検証済みの第三者データが得られ次第このテーブルを更新します。',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'Apple SiliconチップごとのWhisper large-v3のリアルタイム速度: M1は2〜3倍、M5 Proは10〜12倍、M5 Maxはwhisper.cppでのMetal GPUアクセラレーションにより12〜14倍のリアルタイム速度を実現。',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Whisperモデルサイズ — どれを選ぶべきか？',
        tableFormat: true,
        columns: ['モデル', 'パラメータ数', 'ディスク容量', 'RAM使用量', '英語WER', '最適用途'],
        rows: [
          { 'モデル': 'tiny', 'パラメータ数': '39M', 'ディスク容量': '75 MB', 'ram使用量': '~1 GB', '英語wer': '7.6%', '最適用途': 'リアルタイム、精度低め' },
          { 'モデル': 'base', 'パラメータ数': '74M', 'ディスク容量': '142 MB', 'ram使用量': '~1 GB', '英語wer': '5.0%', '最適用途': '旧MacでのリアルタイムSTT' },
          { 'モデル': 'small', 'パラメータ数': '244M', 'ディスク容量': '466 MB', 'ram使用量': '~2 GB', '英語wer': '3.4%', '最適用途': '速度/品質バランス型' },
          { 'モデル': 'medium', 'パラメータ数': '769M', 'ディスク容量': '1.5 GB', 'ram使用量': '~5 GB', '英語wer': '2.9%', '最適用途': '高品質、処理が遅め' },
          { 'モデル': 'large-v3', 'パラメータ数': '1.55B', 'ディスク容量': '3.0 GB', 'ram使用量': '~10 GB', '英語wer': '2.5%', '最適用途': '最高精度' },
          { 'モデル': 'large-v3-turbo', 'パラメータ数': '809M', 'ディスク容量': '1.6 GB', 'ram使用量': '~6 GB', '英語wer': '2.7%', '最適用途': '最高の速度/品質バランス' },
          { 'モデル': 'distil-large-v3', 'パラメータ数': '756M', 'ディスク容量': '1.5 GB', 'ram使用量': '~5 GB', '英語wer': '2.6%', '最適用途': 'large-v3より6×高速' },
        ],
        note: 'WER（単語誤り率）は英語LibriSpeechテストセットによる。Large-v3-turboとdistil-large-v3はほとんどのMacでリアルタイム処理の最適バランス — large-v3品質の4–6×の速度。'
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine：どのバックエンドを使うか？',
        content: [
          'Apple SiliconはWhisperに3つの加速経路を提供します。それぞれトレードオフがあります。',
          '',
          'Metal（whisper.cpp経由）— 推奨：Apple Metal GPUフレームワークを使用、すべてのMシリーズチップに対応、large-v3でM5 Proにて10–12×リアルタイム、make WHISPER_METAL=1でセットアップ。最適用途：ほとんどのユーザー、最も簡単なセットアップ、実績のあるパフォーマンス。',
          '',
          'Core ML（Apple Core MLフォーマット経由）— 上級者向け：Apple機械学習フレームワークを使用、一部の処理でNeural Engine（ANE）を活用可能、一部のワークロードで15–20%高速化、モデル変換が必要（10–15分のセットアップ）。最適用途：最高速度を求める上級ユーザー。',
          '',
          'Apple Neural Engine（ANE）— 限定的な用途：すべてのMシリーズチップ搭載の専用AIアクセラレータ、直接アクセス不可（Core ML経由のみ）、アーキテクチャの不一致によりWhisperはANEを十分活用できず、小さいモデル（tiny、base）での使用に限る。最適用途：バッテリー駆動のラップトップでのWhisper tiny/base。',
          '',
          '選択マトリックス：初回セットアップ → Metal（whisper.cpp）。large-v3で最高速度 → Metal。バッテリー駆動ラップトップ、baseモデル → ANE付きCore ML。本番サーバー → Metal（実績あり、信頼性高）。リアルタイム文字起こし → ストリーミングモード付きMetal。MacインスタンスへのCloudデプロイ → Metal（コンテナ化可能）。'
        ],
        items: [
          'Metal（whisper.cpp）：高速、広い互換性、最も簡単なセットアップ',
          'Core ML：Neural Engine最適化、一部のワークロードで15–20%の速度向上（変換が必要）',
          'Apple Neural Engine：大型モデルへの恩恵は限定的、tiny/baseのラップトップ使用に最適'
        ]
      },
      setup: {
        id: 'setup',
        title: 'セットアップ：Metal加速付きwhisper.cpp',
        numberedItems: [
          { title: '依存関係のインストール', whyItMatters: 'xcode-select --install (Xcodeツール)\nbrew install ffmpeg (音声変換)' },
          { title: 'Metal付きwhisper.cppのクローンとビルド', whyItMatters: 'git clone https://github.com/ggerganov/whisper.cpp\ncd whisper.cpp\nmake WHISPER_METAL=1\n./main -h | grep -i metal' },
          { title: 'モデルのダウンロード', whyItMatters: 'bash ./models/download-ggml-model.sh small (466 MB、リアルタイム)\nbash ./models/download-ggml-model.sh large-v3 (3 GB、最高品質)\nbash ./models/download-ggml-model.sh large-v3-turbo (1.6 GB、バランス型)' },
          { title: '音声ファイルの文字起こし', whyItMatters: './main -m models/ggml-large-v3.bin -f /path/to/audio.wav\n./main -m models/ggml-large-v3.bin -f audio.wav -oj (JSON)\n./main -m models/ggml-large-v3.bin -f audio.wav -l en (言語指定)' },
          { title: '非WAV音声を先に変換', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./main -m models/ggml-large-v3.bin -f output.wav' }
        ]
      },
      realtime: {
        id: 'realtime',
        title: 'リアルタイムストリーミング文字起こし（ライブマイク）',
        content: [
          'マイクからのライブ文字起こし — 音声アシスタント、会議文字起こし、アクセシビリティツール向け。',
          '',
          'オプション1：whisper.cppのストリームモード',
          './stream -m models/ggml-small.bin --step 500 --length 5000',
          '# --step 500: 500msごとに処理',
          '# --length 5000: 直近5秒のコンテキストを保持',
          '',
          'オプション2：faster-whisperを使ったPython（以下のコードブロックを参照）',
          '',
          'M5 Proでの遅延：smallモデル ~200ms、large-v3-turbo ~400–600ms、large-v3 ~800ms–1.2sのリアルタイム遅延。'
        ],
        codeBlock: `import sounddevice as sd
import numpy as np
from faster_whisper import WhisperModel

model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
buffer = []
chunk_duration = 3
sample_rate = 16000

def callback(indata, frames, time, status):
    buffer.append(indata.copy())
    if len(buffer) * 1024 / sample_rate >= chunk_duration:
        audio = np.concatenate(buffer).flatten().astype(np.float32)
        segments, _ = model.transcribe(audio, beam_size=5)
        for segment in segments:
            print(segment.text)
        buffer.clear()

with sd.InputStream(callback=callback, channels=1, samplerate=sample_rate):
    print("Listening... (Ctrl+C to stop)")
    while True:
        sd.sleep(1000)`,
        codeLanguage: 'python'
      },
      integration: {
        id: 'integration',
        title: '音声アシスタントパイプライン：Whisper + Ollama + Piper TTS',
        content: 'Apple Silicon上で完全にローカル動作する音声アシスタントの完全コード。',
        codeBlock: `import sounddevice as sd
import numpy as np
import requests
import subprocess
from faster_whisper import WhisperModel

WHISPER_MODEL = "large-v3-turbo"
OLLAMA_URL = "http://localhost:11434/api/chat"
LLM_MODEL = "llama3.1:8b"
SAMPLE_RATE = 16000

whisper = WhisperModel(WHISPER_MODEL, device="cpu", compute_type="int8")

def record_audio(duration=5):
    print("Listening...")
    audio = sd.rec(int(duration * SAMPLE_RATE),
                   samplerate=SAMPLE_RATE,
                   channels=1,
                   dtype=np.float32)
    sd.wait()
    return audio.flatten()

def transcribe(audio):
    segments, _ = whisper.transcribe(audio, beam_size=5)
    return " ".join([seg.text for seg in segments])

def llm_respond(user_text):
    response = requests.post(OLLAMA_URL, json={
        "model": LLM_MODEL,
        "messages": [{"role": "user", "content": user_text}],
        "stream": False
    })
    return response.json()["message"]["content"]

def speak(text):
    subprocess.run(
        ["piper", "--model", "en_US-amy-medium.onnx"],
        input=text.encode(),
        check=True
    )

while True:
    audio = record_audio(duration=5)
    user_text = transcribe(audio)
    print(f"You: {user_text}")
    if not user_text.strip():
        continue
    response = llm_respond(user_text)
    print(f"AI: {response}")
    speak(response)`,
        codeLanguage: 'python',
        note: 'M5 Proでのパフォーマンス：STT 300ms、LLM 700ms、TTS 200ms。エンドツーエンド合計：約1.2秒。'
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Macモデル別の最適Whisper設定',
        tableFormat: true,
        columns: ['Mac設定', '推奨モデル', 'リアルタイム倍率', 'ユースケース'],
        rows: [
          { 'mac設定': 'M1/M2 base 8GB', '推奨モデル': 'small', 'リアルタイム倍率': '12–14×', 'ユースケース': '軽量な文字起こし' },
          { 'mac設定': 'M1/M2 base 16GB', '推奨モデル': 'smallまたはdistil-large-v3', 'リアルタイム倍率': '8–15×', 'ユースケース': '一般用途' },
          { 'mac設定': 'M3/M4 base', '推奨モデル': 'distil-large-v3', 'リアルタイム倍率': '12–15×', 'ユースケース': '高品質、高速' },
          { 'mac設定': 'M5 base 32GB', '推奨モデル': 'large-v3-turbo', 'リアルタイム倍率': '14–18×', 'ユースケース': '速度＋品質' },
          { 'mac設定': 'M5 Pro 36–64GB', '推奨モデル': 'large-v3', 'リアルタイム倍率': '10–12×', 'ユースケース': '最高精度' },
          { 'mac設定': 'M5 Pro + LLM同時実行', '推奨モデル': 'large-v3 + Llama 3.1 8B', 'リアルタイム倍率': '10×', 'ユースケース': '音声アシスタント' },
          { 'mac設定': 'M5 Max 128GB', '推奨モデル': 'large-v3 + LLM + TTS', 'リアルタイム倍率': '12–14×', 'ユースケース': 'フルマルチモーダルスタック' },
        ],
        note: 'リアルタイム音声アシスタント向け：最低遅延のためsmallまたはlarge-v3-turboを使用。会議/ポッドキャスト文字起こし向け：最高精度のためlarge-v3を使用（1–2秒の遅延は許容範囲）。'
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: 'ローカルWhisper vs クラウド音声認識サービス',
        tableFormat: true,
        columns: ['指標', 'Whisperローカル（M5 Pro）', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { '指標': '1時間あたりのコスト', 'whisperローカル（m5 pro）': '0円', 'google speech-to-text': '約220円', 'openai whisper api': '約55円', assemblyai: '約100円' },
          { '指標': '精度（英語WER）', 'whisperローカル（m5 pro）': '2.5%', 'google speech-to-text': '4.9%', 'openai whisper api': '2.5%', assemblyai: '3.0%' },
          { '指標': '遅延', 'whisperローカル（m5 pro）': '100–300ms', 'google speech-to-text': '300–800ms', 'openai whisper api': '500–2000ms', assemblyai: '400–1500ms' },
          { '指標': 'プライバシー', 'whisperローカル（m5 pro）': '100%ローカル', 'google speech-to-text': 'Googleに送信', 'openai whisper api': 'OpenAIに送信', assemblyai: 'AssemblyAIに送信' },
          { '指標': 'オフライン対応', 'whisperローカル（m5 pro）': 'あり', 'google speech-to-text': 'なし', 'openai whisper api': 'なし', assemblyai: 'なし' },
          { '指標': '対応言語数', 'whisperローカル（m5 pro）': '99', 'google speech-to-text': '125+', 'openai whisper api': '99', assemblyai: '50+' },
          { '指標': 'セットアップ', 'whisperローカル（m5 pro）': '5分', 'google speech-to-text': 'APIキー', 'openai whisper api': 'APIキー', assemblyai: 'APIキー' },
        ],
        note: '月額コスト（1日8時間）：Whisperローカル 0円、Google 約52,000円、OpenAI 約13,000円、AssemblyAI 約23,000円（各社の公表価格であり、PromptQuorumが独自に検証した数値ではありません）。機密性の高い作業（医療、法律、ジャーナリズム）では、ローカルWhisperは音声をサーバーに送らず端末内に保持できます。これはクラウドAPIにはできない点ですが、法律・コンプライアンスに関する助言ではなく、完全な法令順守は文字起こしの実行場所だけで決まるものではありません。高ボリュームの文字起こし（クラウドで月10,000円以上）の場合、ローカルMacはおおよそ12ヶ月で元が取れる可能性があります。',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'M5 ProでのローカルWhisperとクラウド音声認識APIの比較: 1時間あたり0ドル対0.36〜1.44ドル、レイテンシ100〜300ミリ秒対300〜2000ミリ秒、そして100%ローカルのプライバシー対クラウドへのデータ送信。',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'WhisperはクラウドAPIより高速ですか？', a: 'M5 Proでローカル動作：10×リアルタイム（遅延100ms）。クラウドAPI：ネットワークによる100–500msの遅延。ローカルの方が高速かつ無料。' },
          { q: 'Whisperは複数の話者に対応できますか？', a: 'はい、タイムスタンプで話者を分離できます。話者のIDを特定するには後処理や話者識別（ダイアライゼーション）ツールを使用してください。' },
          { q: '対応言語はどれくらいですか？', a: '99言語に対応し自動検出。言語によって精度が異なります — 英語は2.5% WER、その他の言語は5–15% WER。' },
          { q: '速度と品質のバランスが最も良いWhisperモデルはどれですか？', a: 'Large-v3-turboまたはdistil-large-v3。どちらもlarge-v3の精度の約95%を4–6×の速度で達成。ほとんどのリアルタイムユースケースで推奨。' },
          { q: 'Whisperはアクセントのある英語や非ネイティブスピーカーに対応していますか？', a: 'はい、ただしWERは上昇します。ネイティブ英語：約2.5%。強いアクセント/非ネイティブ：5–12%。Large-v3は小さいモデルよりもアクセントをより良く処理します。' },
          { q: 'Whisperはポッドキャストや音楽の文字起こしに使えますか？', a: 'ポッドキャスト：はい、音声コンテンツに優れています。歌詞付きの音楽：不向き — Whisperは音声用に学習されています。音楽には専門のモデルを使用してください。' },
          { q: '技術用語に対するWhisperの精度はどのくらいですか？', a: '様々です。一般的な技術用語：良好。高度に専門的な用語：誤文字起こしの可能性があります。精度向上には--promptフラグで想定語彙を指定してください。' },
          { q: '1台のMacで複数のWhisperインスタンスを実行できますか？', a: 'はい、メモリ依存です。M5 Pro 36GB：large-v3インスタンス2つを同時実行可能。M5 Max 128GB：4–6インスタンス、またはLLM/TTSと組み合わせた1インスタンス。' },
        ]
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[ローカルLLM向けApple Silicon：完全ガイド](/ja/local-llms/apple-silicon-local-llm-guide-2026)',
          '[M5 Pro vs M5 Maxベンチマーク 2026](/ja/local-llms/m5-pro-max-llm-benchmarks-2026)',
          '[ローカルWhisper STT比較（whisper.cpp vs faster-whisper）](/ja/power-local-llm/local-whisper-stt-comparison)',
          '[ローカル音声アシスタントを構築する](/ja/power-local-llm/build-local-voice-assistant-2026)',
          '[ローカルTTSと音声クローニング](/ja/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts)',
          '[ローカルAIサーバーとしてのMac Mini M5](/ja/local-llms/mac-mini-m5-local-ai-server)',
          '[ローカルLLMに必要なユニファイドメモリ量](/ja/local-llms/how-much-unified-memory-for-local-llm)',
          '[ローカルマルチモーダルパイプライン](/ja/power-local-llm/local-multimodal-pipeline-voice-vision-text)',
        ]
      }
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-zh.webp',
    title: 'Apple Silicon上的Whisper 2026：Metal基准测试、Core ML设置、M1–M5速度指南',
    seoTitle: 'Apple Silicon Whisper 2026：Metal 基准',
    intro: 'Apple Silicon上的Whisper语音识别：M1到M5 Max的Metal和Core ML基准测试。安装指南、模型选择、实时转录。',
    metaDescription: 'Whisper on Mac：Metal GPU 基准测试 M1–M5、安装、实时转录。Large-v3 在 M5 Pro 上实现10倍实时速度。Core ML 配置指南、模型选择、实现步骤。',
    twitterDescription: 'M5 Pro上的Whisper：large-v3通过Metal实现10×实时速度。基准测试、Core ML设置、实时STT指南。',
    publishDate: '2026-05-15',
    dateModified: '2026-11-19',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3'],
    current_hardware_mentioned: ['M1', 'M5 Pro', 'M5 Max'],
    audience: '在Mac上本地实现语音识别的用户。',
    readTime: '阅读约14分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', '本地语音识别', '实时转录', 'Apple Silicon基准测试'],
    leadAnswerBlock: '**M5 Pro上的Whisper large-v3：10–12×实时速度。Metal GPU自动启用。Large-v3-turbo以14–18×平衡速度和精度。零成本，完全离线。**',
    quickAnswerTop: {
      en: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      de: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      fr: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      ja: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      zh: {
        question: 'Whisper在Mac上有多快？',
        answer: 'Whisper tiny：48–60×实时。Small：22–34×实时。Large-v3：5–14×实时（M1→M5 Pro）。Large-v3-turbo：M5 base上14–18×实时。',
        bullets: ['Tiny：48–60×实时（快速，精度较低）', 'Small：22–34×实时（平衡型）', 'Large-v3-turbo：14–18×实时（最佳速度/质量比）', 'Large-v3：5–14×实时（最高精度）', 'Metal GPU加速自动启用', '零成本，完全离线'],
        updatedDate: '2026-05-15',
      },
    },
    toc: [
      { label: '核心要点', anchor: '#key-takeaways' },
      { label: '完整基准测试表（M1–M5）', anchor: '#table' },
      { label: 'Whisper模型大小', anchor: '#model-sizes' },
      { label: 'Metal vs Core ML vs ANE', anchor: '#metal-vs-coreml' },
      { label: '安装：whisper.cpp', anchor: '#setup' },
      { label: '实时流式传输', anchor: '#realtime' },
      { label: '语音助手流水线', anchor: '#integration' },
      { label: '按Mac型号的最佳配置', anchor: '#model-choice' },
      { label: '本地STT vs 云端服务', anchor: '#cloud-comparison' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关文章', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: '在Apple Silicon上，经Metal加速的whisper.cpp转录Whisper large-v3时，原版M1约为2-3倍实时速度，而据社区实测，M5 Pro/M5 Max可达10-14倍实时速度；large-v3-turbo和distil-large-v3以略微降低的精度进一步缩短延迟。' },
          { type: 'plain-terms', text: 'Whisper是OpenAI的开源语音识别模型。在Mac上，它借助whisper.cpp的Metal GPU支持完全在本机运行，因此转录文字的速度比播放音频本身还快，无需上传、无需订阅、也不按分钟计费。以下速度数据均来自whisper.cpp项目自身的基准测试套件及社区实测结果，并非PromptQuorum自己的实验室测试。' },
        ],
        items: [
          'large-v3（精度最高，英语WER 2.5%）：M1上2-3倍实时，M5 Pro上10-12倍实时，M5 Max上12-14倍实时。',
          'large-v3-turbo和distil-large-v3可达到large-v3约95%的精度，速度却快4-6倍——是实时场景的默认选择。',
          'Metal加速（通过whisper.cpp）是所有M系列芯片中最简单的配置方式；Core ML在部分负载下可提速15%-20%，但需要额外的模型转换步骤。',
          '本地运行Whisper不按分钟计费、无需订阅，这与按量计费的云端语音识别API不同，且音频始终不离开本机。',
          'Mac mini M6和Mac Studio M5 Ultra（2026年8月25日发布）尚无独立的Whisper/Metal基准测试数据——详见下表中的说明。',
        ],
      },
      table: {
        id: 'table',
        title: '完整基准测试表：Apple Silicon（M1–M5）上的Whisper性能',
        tableFormat: true,
        columns: ['Chip', 'Tiny', 'Base', 'Small', 'Medium', 'Large-v3'],
        rows: [
          { chip: 'M1', tiny: '32×', base: '20×', small: '12×', medium: '5×', 'large-v3': '2–3×' },
          { chip: 'M1 Pro', tiny: '38×', base: '24×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { chip: 'M1 Max', tiny: '45×', base: '30×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { chip: 'M1 Ultra', tiny: '55×', base: '38×', small: '28×', medium: '14×', 'large-v3': '7–9×' },
          { chip: 'M2', tiny: '36×', base: '23×', small: '14×', medium: '6×', 'large-v3': '3–4×' },
          { chip: 'M2 Pro', tiny: '42×', base: '28×', small: '20×', medium: '9×', 'large-v3': '4–5×' },
          { chip: 'M2 Max', tiny: '50×', base: '35×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { chip: 'M2 Ultra', tiny: '60×', base: '42×', small: '32×', medium: '17×', 'large-v3': '9–11×' },
          { chip: 'M3', tiny: '40×', base: '26×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { chip: 'M3 Pro', tiny: '46×', base: '32×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { chip: 'M3 Max', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '7–9×' },
          { chip: 'M4', tiny: '44×', base: '30×', small: '18×', medium: '8×', 'large-v3': '4–5×' },
          { chip: 'M4 Pro', tiny: '50×', base: '36×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { chip: 'M4 Max', tiny: '60×', base: '44×', small: '34×', medium: '16×', 'large-v3': '8–10×' },
          { chip: 'M5 (base)', tiny: '48×', base: '34×', small: '22×', medium: '10×', 'large-v3': '5–7×' },
          { chip: 'M5 Pro', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '10–12×' },
          { chip: 'M5 Max', tiny: '65×', base: '48×', small: '38×', medium: '18×', 'large-v3': '12–14×' },
        ],
        note: '×N实时 = 1秒内转录N秒音频。通过Metal加速的whisper.cpp基准测试。所有M1 Pro+均可实时或更快运行large-v3。以上M4世代数据为历史参考，代表上一代芯片。苹果于2026年8月25日更新了Mac mini系列（M6，起售价$899，32GB统一内存，170GB/s带宽；M5 Pro，起售价$1,699，64GB，307GB/s）和Mac Studio系列（M5 Max，起售价$2,499，128GB；M5 Ultra，起售价$5,499，最高512GB，2026年10月下旬发货），两款Mac mini均于2026年9月22日发货。M6和M5 Ultra芯片目前尚无独立的Whisper/Metal基准测试数据。本表所有数据均来自whisper.cpp项目自身的基准测试套件及社区实测结果，并非PromptQuorum自己的实验室测试；PromptQuorum尚未独立测试新款Mac mini/Studio实机，待第三方验证数据公布后将更新此表。',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: '不同Apple Silicon芯片上Whisper large-v3的实时速度：M1为2–3倍，M5 Pro为10–12倍，M5 Max通过whisper.cpp中的Metal GPU加速达到12–14倍实时速度。',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Whisper模型大小 — 应该选哪个？',
        tableFormat: true,
        columns: ['模型', '参数量', '磁盘大小', 'RAM占用', '英语WER', '最适合'],
        rows: [
          { '模型': 'tiny', '参数量': '39M', '磁盘大小': '75 MB', 'ram占用': '~1 GB', '英语wer': '7.6%', '最适合': '实时转录，精度较低' },
          { '模型': 'base', '参数量': '74M', '磁盘大小': '142 MB', 'ram占用': '~1 GB', '英语wer': '5.0%', '最适合': '旧Mac上的实时转录' },
          { '模型': 'small', '参数量': '244M', '磁盘大小': '466 MB', 'ram占用': '~2 GB', '英语wer': '3.4%', '最适合': '速度/质量平衡' },
          { '模型': 'medium', '参数量': '769M', '磁盘大小': '1.5 GB', 'ram占用': '~5 GB', '英语wer': '2.9%', '最适合': '高质量，速度较慢' },
          { '模型': 'large-v3', '参数量': '1.55B', '磁盘大小': '3.0 GB', 'ram占用': '~10 GB', '英语wer': '2.5%', '最适合': '最高精度' },
          { '模型': 'large-v3-turbo', '参数量': '809M', '磁盘大小': '1.6 GB', 'ram占用': '~6 GB', '英语wer': '2.7%', '最适合': '最佳速度/质量平衡' },
          { '模型': 'distil-large-v3', '参数量': '756M', '磁盘大小': '1.5 GB', 'ram占用': '~5 GB', '英语wer': '2.6%', '最适合': '比large-v3快6×' },
        ],
        note: 'WER（词错误率）基于英语LibriSpeech测试集。Large-v3-turbo和distil-large-v3是大多数Mac实时使用的最佳选择 — 以4–6×的速度实现接近large-v3的质量。'
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine：选择哪个后端？',
        content: [
          'Apple Silicon为Whisper提供三种加速路径，各有权衡。',
          '',
          'Metal（通过whisper.cpp）— 推荐：使用Apple Metal GPU框架，兼容所有M系列芯片，在M5 Pro上large-v3达到10–12×实时，通过make WHISPER_METAL=1设置。最适合：大多数用户，设置最简单，性能经过验证。',
          '',
          'Core ML（通过Apple Core ML格式）— 进阶：使用Apple机器学习框架，某些操作可以利用Neural Engine（ANE），某些工作负载快15–20%，需要模型转换（10–15分钟设置）。最适合：追求最高速度的高级用户。',
          '',
          'Apple Neural Engine（ANE）— 有限使用：所有M系列芯片上的专用AI加速器，无法直接访问（必须通过Core ML），由于架构不匹配Whisper无法充分利用ANE，小模型（tiny、base）效果最好。最适合：电池供电笔记本上的Whisper tiny/base。',
          '',
          '决策矩阵：首次设置 → Metal（whisper.cpp）。large-v3最高速度 → Metal。电池供电笔记本，base模型 → Core ML配合ANE。生产服务器 → Metal（可靠稳定）。实时转录 → 流式模式的Metal。Mac实例的云部署 → Metal（可容器化）。'
        ],
        items: [
          'Metal（whisper.cpp）：更快，兼容性广，设置最简单',
          'Core ML：Neural Engine优化，某些工作负载提速15–20%（需要转换）',
          'Apple Neural Engine：对大型模型收益有限，最适合笔记本上的tiny/base'
        ]
      },
      setup: {
        id: 'setup',
        title: '安装：Metal加速版whisper.cpp',
        numberedItems: [
          { title: '安装依赖', whyItMatters: 'xcode-select --install（Xcode工具）\nbrew install ffmpeg（音频转换）' },
          { title: '克隆并编译Metal版whisper.cpp', whyItMatters: 'git clone https://github.com/ggerganov/whisper.cpp\ncd whisper.cpp\nmake WHISPER_METAL=1\n./main -h | grep -i metal' },
          { title: '下载模型', whyItMatters: 'bash ./models/download-ggml-model.sh small（466 MB，实时）\nbash ./models/download-ggml-model.sh large-v3（3 GB，最高质量）\nbash ./models/download-ggml-model.sh large-v3-turbo（1.6 GB，平衡型）' },
          { title: '转录音频文件', whyItMatters: './main -m models/ggml-large-v3.bin -f /path/to/audio.wav\n./main -m models/ggml-large-v3.bin -f audio.wav -oj（JSON格式）\n./main -m models/ggml-large-v3.bin -f audio.wav -l en（指定语言）' },
          { title: '先转换非WAV音频', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./main -m models/ggml-large-v3.bin -f output.wav' }
        ]
      },
      realtime: {
        id: 'realtime',
        title: '实时流式转录（麦克风直播）',
        content: [
          '从麦克风实时转录 — 语音助手、会议转录、无障碍工具。',
          '',
          '选项1：whisper.cpp流式模式',
          './stream -m models/ggml-small.bin --step 500 --length 5000',
          '# --step 500: 每500ms处理一次',
          '# --length 5000: 保留最近5秒上下文',
          '',
          '选项2：使用faster-whisper的Python（见下方代码块）',
          '',
          'M5 Pro上的延迟：small模型约200ms，large-v3-turbo约400–600ms，large-v3约800ms–1.2s的实时延迟。'
        ],
        codeBlock: `import sounddevice as sd
import numpy as np
from faster_whisper import WhisperModel

model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
buffer = []
chunk_duration = 3
sample_rate = 16000

def callback(indata, frames, time, status):
    buffer.append(indata.copy())
    if len(buffer) * 1024 / sample_rate >= chunk_duration:
        audio = np.concatenate(buffer).flatten().astype(np.float32)
        segments, _ = model.transcribe(audio, beam_size=5)
        for segment in segments:
            print(segment.text)
        buffer.clear()

with sd.InputStream(callback=callback, channels=1, samplerate=sample_rate):
    print("Listening... (Ctrl+C to stop)")
    while True:
        sd.sleep(1000)`,
        codeLanguage: 'python'
      },
      integration: {
        id: 'integration',
        title: '语音助手流水线：Whisper + Ollama + Piper TTS',
        content: '完整代码，构建一个完全在Apple Silicon上本地运行的语音助手。',
        codeBlock: `import sounddevice as sd
import numpy as np
import requests
import subprocess
from faster_whisper import WhisperModel

WHISPER_MODEL = "large-v3-turbo"
OLLAMA_URL = "http://localhost:11434/api/chat"
LLM_MODEL = "llama3.1:8b"
SAMPLE_RATE = 16000

whisper = WhisperModel(WHISPER_MODEL, device="cpu", compute_type="int8")

def record_audio(duration=5):
    print("Listening...")
    audio = sd.rec(int(duration * SAMPLE_RATE),
                   samplerate=SAMPLE_RATE,
                   channels=1,
                   dtype=np.float32)
    sd.wait()
    return audio.flatten()

def transcribe(audio):
    segments, _ = whisper.transcribe(audio, beam_size=5)
    return " ".join([seg.text for seg in segments])

def llm_respond(user_text):
    response = requests.post(OLLAMA_URL, json={
        "model": LLM_MODEL,
        "messages": [{"role": "user", "content": user_text}],
        "stream": False
    })
    return response.json()["message"]["content"]

def speak(text):
    subprocess.run(
        ["piper", "--model", "en_US-amy-medium.onnx"],
        input=text.encode(),
        check=True
    )

while True:
    audio = record_audio(duration=5)
    user_text = transcribe(audio)
    print(f"You: {user_text}")
    if not user_text.strip():
        continue
    response = llm_respond(user_text)
    print(f"AI: {response}")
    speak(response)`,
        codeLanguage: 'python',
        note: 'M5 Pro上的性能：STT 300ms，LLM 700ms，TTS 200ms。端到端总计：约1.2秒。'
      },
      modelChoice: {
        id: 'model-choice',
        title: '按Mac型号的最佳Whisper配置',
        tableFormat: true,
        columns: ['Mac配置', '推荐模型', '实时倍率', '使用场景'],
        rows: [
          { 'mac配置': 'M1/M2 base 8GB', '推荐模型': 'small', '实时倍率': '12–14×', '使用场景': '轻量转录' },
          { 'mac配置': 'M1/M2 base 16GB', '推荐模型': 'small或distil-large-v3', '实时倍率': '8–15×', '使用场景': '通用场景' },
          { 'mac配置': 'M3/M4 base', '推荐模型': 'distil-large-v3', '实时倍率': '12–15×', '使用场景': '更高质量，仍然快速' },
          { 'mac配置': 'M5 base 32GB', '推荐模型': 'large-v3-turbo', '实时倍率': '14–18×', '使用场景': '速度+质量' },
          { 'mac配置': 'M5 Pro 36–64GB', '推荐模型': 'large-v3', '实时倍率': '10–12×', '使用场景': '最高精度' },
          { 'mac配置': 'M5 Pro + 同时运行LLM', '推荐模型': 'large-v3 + Llama 3.1 8B', '实时倍率': '10×', '使用场景': '语音助手' },
          { 'mac配置': 'M5 Max 128GB', '推荐模型': 'large-v3 + LLM + TTS', '实时倍率': '12–14×', '使用场景': '完整多模态栈' },
        ],
        note: '实时语音助手：使用small或large-v3-turbo以获得最低延迟。会议/播客转录：使用large-v3以获得最高精度（1–2秒延迟可接受）。'
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: '本地Whisper vs 云端语音识别服务',
        tableFormat: true,
        columns: ['指标', 'Whisper本地（M5 Pro）', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { '指标': '每小时音频成本', 'whisper本地（m5 pro）': '$0', 'google speech-to-text': '$1.44', 'openai whisper api': '$0.36', assemblyai: '$0.65' },
          { '指标': '精度（英语WER）', 'whisper本地（m5 pro）': '2.5%', 'google speech-to-text': '4.9%', 'openai whisper api': '2.5%', assemblyai: '3.0%' },
          { '指标': '延迟', 'whisper本地（m5 pro）': '100–300ms', 'google speech-to-text': '300–800ms', 'openai whisper api': '500–2000ms', assemblyai: '400–1500ms' },
          { '指标': '隐私', 'whisper本地（m5 pro）': '100%本地', 'google speech-to-text': '发送至Google', 'openai whisper api': '发送至OpenAI', assemblyai: '发送至AssemblyAI' },
          { '指标': '离线可用', 'whisper本地（m5 pro）': '是', 'google speech-to-text': '否', 'openai whisper api': '否', assemblyai: '否' },
          { '指标': '语言数量', 'whisper本地（m5 pro）': '99', 'google speech-to-text': '125+', 'openai whisper api': '99', assemblyai: '50+' },
          { '指标': '设置', 'whisper本地（m5 pro）': '5分钟', 'google speech-to-text': 'API密钥', 'openai whisper api': 'API密钥', assemblyai: 'API密钥' },
        ],
        note: '月度成本（每天8小时）：Whisper本地$0，Google $345，OpenAI $86，AssemblyAI $156（各厂商公开报价，PromptQuorum未独立核实）。对于隐私敏感工作（医疗、法律、新闻），本地Whisper将音频保留在本机而不发送到第三方服务器——这是云端API做不到的；这不构成法律或合规建议，完整的合规性取决于转录在何处运行之外的更多因素。对于高容量转录（云端每月$100+），本地Mac大约可在12个月内收回成本。',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'M5 Pro上的本地Whisper与云端语音转文字API对比：每小时成本0美元对比0.36–1.44美元，延迟100–300毫秒对比300–2000毫秒，以及100%本地隐私对比云端数据传输。',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'Whisper比云端API更快吗？', a: 'M5 Pro本地运行：10×实时（延迟100ms）。云端API：因网络导致100–500ms延迟。本地更快且免费。' },
          { q: 'Whisper能处理多个说话者吗？', a: '是的，时间戳可以分离说话者。使用后处理或说话者识别工具来区分说话者身份。' },
          { q: '支持哪些语言？', a: '99种语言，自动检测。精度因语言而异 — 英语2.5% WER，其他语言5–15% WER。' },
          { q: '哪个Whisper模型的速度/质量比最好？', a: 'Large-v3-turbo或distil-large-v3。两者都以4–6×的速度达到large-v3约95%的精度。推荐用于大多数实时场景。' },
          { q: 'Whisper能处理带口音的英语或非母语说话者吗？', a: '是的，但WER会上升。母语英语：约2.5%。强口音/非母语：5–12%。Large-v3比小模型更好地处理口音。' },
          { q: 'Whisper适用于播客和音乐转录吗？', a: '播客：是的，非常适合语音内容。有歌词的音乐：效果差 — Whisper是为语音训练的。音乐请使用专用模型。' },
          { q: 'Whisper对专业术语的识别精度如何？', a: '因情况而异。常见技术术语：良好。高度专业化术语：可能转录错误。使用--prompt标志指定预期词汇来提高精度。' },
          { q: '我可以在一台Mac上运行多个Whisper实例吗？', a: '是的，受内存限制。M5 Pro 36GB：2个large-v3实例同时运行。M5 Max 128GB：4–6个实例，或一个实例加LLM/TTS。' },
        ]
      },
      related: {
        id: 'related',
        title: '相关文章',
        items: [
          '[本地LLM的Apple Silicon：完整指南](/zh/local-llms/apple-silicon-local-llm-guide-2026)',
          '[M5 Pro vs M5 Max基准测试2026](/zh/local-llms/m5-pro-max-llm-benchmarks-2026)',
          '[本地Whisper STT比较（whisper.cpp vs faster-whisper）](/zh/power-local-llm/local-whisper-stt-comparison)',
          '[构建本地语音助手](/zh/power-local-llm/build-local-voice-assistant-2026)',
          '[本地TTS和声音克隆](/zh/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts)',
          '[Mac Mini M5作为本地AI服务器](/zh/local-llms/mac-mini-m5-local-ai-server)',
          '[本地LLM需要多少统一内存？](/zh/local-llms/how-much-unified-memory-for-local-llm)',
          '[本地多模态流水线](/zh/power-local-llm/local-multimodal-pipeline-voice-vision-text)',
        ]
      }
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: '하드웨어 & 성능',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-ko.webp',
    title: 'Apple Silicon의 Whisper 2026: Metal 벤치마크, Core ML 설정, M1–M5 속도 가이드',
    seoTitle: 'Apple Silicon Whisper STT 2026: Metal 벤치마크 M1–M5',
    intro: 'Apple Silicon에서의 Whisper 음성 인식: M1부터 M5 Max까지의 Metal 및 Core ML 벤치마크. 설정 가이드, 모델 선택, 실시간 전사.',
    metaDescription: 'Mac에서의 Whisper: Metal GPU 벤치마크 M1–M5, 설정, 실시간 전사. Large-v3는 M5 Pro에서 10× 실시간 속도로 실행됩니다. Core ML 가이드.',
    twitterDescription: 'M5 Pro의 Whisper: Metal을 통해 large-v3가 10× 실시간 속도 실현. 벤치마크, Core ML 설정, 실시간 STT 가이드.',
    publishDate: '2026-05-15',
    dateModified: '2026-11-19',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3'],
    current_hardware_mentioned: ['M1', 'M5 Pro', 'M5 Max'],
    audience: '로컬에서 음성 인식을 구현하는 Mac 사용자.',
    readTime: '14분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', '로컬 음성 인식', '실시간 전사', 'Apple Silicon 벤치마크'],
    leadAnswerBlock: '**M5 Pro의 Whisper large-v3: 10–12× 실시간 속도. Metal GPU 자동 활성화. Large-v3-turbo는 14–18×에서 속도와 정확도를 균형 있게 제공합니다. 무료, 완전 오프라인.**',
    quickAnswerTop: {
      ko: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      de: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      fr: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      ja: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      zh: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
    },
    toc: [
      { label: '핵심 내용', anchor: '#key-takeaways' },
      { label: '전체 벤치마크 표 (M1–M5)', anchor: '#table' },
      { label: 'Whisper 모델 크기', anchor: '#model-sizes' },
      { label: 'Metal vs Core ML vs ANE', anchor: '#metal-vs-coreml' },
      { label: '설정: whisper.cpp', anchor: '#setup' },
      { label: '실시간 스트리밍', anchor: '#realtime' },
      { label: '음성 어시스턴트 파이프라인', anchor: '#integration' },
      { label: 'Mac별 최적 설정', anchor: '#model-choice' },
      { label: '로컬 vs 클라우드 STT', anchor: '#cloud-comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 문서', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Apple Silicon에서 Metal로 가속된 whisper.cpp는 초기형 M1에서 Whisper large-v3를 실시간 대비 약 2–3배 속도로 전사하며, 커뮤니티 측정 결과에 따르면 M5 Pro/M5 Max에서는 10–14배 속도에 이릅니다. large-v3-turbo와 distil-large-v3는 정확도를 약간 낮추는 대신 지연 시간을 더 줄여줍니다.' },
          { type: 'plain-terms', text: 'Whisper는 OpenAI가 공개한 음성 인식 모델입니다. Mac에서는 whisper.cpp의 Metal GPU 지원을 통해 완전히 기기 내에서 동작하므로, 오디오가 재생되는 속도보다 더 빠르게 텍스트로 변환되며 서버 업로드, 구독료, 분당 요금이 전혀 없습니다. 아래의 속도 수치는 whisper.cpp 자체 벤치마크 모음과 커뮤니티가 보고한 측정값을 집계한 것으로, PromptQuorum이 직접 실시한 실험실 테스트가 아닙니다.' },
        ],
        items: [
          'large-v3(최고 정확도, 영어 WER 2.5%): M1에서 실시간 대비 2–3배, M5 Pro에서 10–12배, M5 Max에서 12–14배.',
          'large-v3-turbo와 distil-large-v3는 large-v3 정확도의 약 95%를 4–6배 빠른 속도로 제공하여, 실시간 용도의 기본 선택입니다.',
          'Metal 가속(whisper.cpp 경유)은 모든 M 시리즈 칩에서 가장 간단한 설정입니다. Core ML은 일부 작업에서 15–20% 더 빠르지만 모델 변환 단계가 필요합니다.',
          'Whisper를 로컬로 실행하면 분당 요금이나 구독료가 전혀 없으며, 사용량에 따라 과금되는 클라우드 음성 인식 API와 달리 오디오가 기기를 벗어나지 않습니다.',
          'Mac mini M6과 Mac Studio M5 Ultra(2026년 8월 25일 발표)는 아직 독립적인 Whisper/Metal 벤치마크가 없습니다 — 아래 표의 안내를 참고하세요.',
        ],
      },
      table: {
        id: 'table',
        title: '전체 벤치마크 표: Apple Silicon(M1–M5)에서의 Whisper 성능',
        tableFormat: true,
        columns: ['칩', 'Tiny', 'Base', 'Small', 'Medium', 'Large-v3'],
        rows: [
          { '칩': 'M1', tiny: '32×', base: '20×', small: '12×', medium: '5×', 'large-v3': '2–3×' },
          { '칩': 'M1 Pro', tiny: '38×', base: '24×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { '칩': 'M1 Max', tiny: '45×', base: '30×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { '칩': 'M1 Ultra', tiny: '55×', base: '38×', small: '28×', medium: '14×', 'large-v3': '7–9×' },
          { '칩': 'M2', tiny: '36×', base: '23×', small: '14×', medium: '6×', 'large-v3': '3–4×' },
          { '칩': 'M2 Pro', tiny: '42×', base: '28×', small: '20×', medium: '9×', 'large-v3': '4–5×' },
          { '칩': 'M2 Max', tiny: '50×', base: '35×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { '칩': 'M2 Ultra', tiny: '60×', base: '42×', small: '32×', medium: '17×', 'large-v3': '9–11×' },
          { '칩': 'M3', tiny: '40×', base: '26×', small: '16×', medium: '7×', 'large-v3': '3–4×' },
          { '칩': 'M3 Pro', tiny: '46×', base: '32×', small: '22×', medium: '10×', 'large-v3': '5–6×' },
          { '칩': 'M3 Max', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '7–9×' },
          { '칩': 'M4', tiny: '44×', base: '30×', small: '18×', medium: '8×', 'large-v3': '4–5×' },
          { '칩': 'M4 Pro', tiny: '50×', base: '36×', small: '26×', medium: '12×', 'large-v3': '6–8×' },
          { '칩': 'M4 Max', tiny: '60×', base: '44×', small: '34×', medium: '16×', 'large-v3': '8–10×' },
          { '칩': 'M5 (base)', tiny: '48×', base: '34×', small: '22×', medium: '10×', 'large-v3': '5–7×' },
          { '칩': 'M5 Pro', tiny: '55×', base: '40×', small: '30×', medium: '14×', 'large-v3': '10–12×' },
          { '칩': 'M5 Max', tiny: '65×', base: '48×', small: '38×', medium: '18×', 'large-v3': '12–14×' },
        ],
        note: '×N 실시간 = 1초 안에 N초 분량의 오디오를 전사함. Metal 가속을 사용한 whisper.cpp 벤치마크. M1 Pro 이상 모든 모델에서 large-v3를 실시간 이상의 속도로 실행할 수 있습니다. 위 M4 세대 수치는 이전 세대의 참고용 기록입니다. Apple은 2026년 8월 25일 Mac mini 라인업(M6, 899달러부터, 32GB 통합 메모리, 170GB/s 대역폭; M5 Pro, 1,699달러부터, 64GB, 307GB/s)과 Mac Studio 라인업(M5 Max, 2,499달러부터, 128GB; M5 Ultra, 5,499달러부터, 최대 512GB, 2026년 10월 말 출시)을 새로 발표했으며, 두 Mac mini 모두 2026년 9월 22일부터 출시됩니다. M6과 M5 Ultra 칩에 대한 독립적인 Whisper/Metal 벤치마크는 아직 존재하지 않습니다. 이 표의 모든 수치는 whisper.cpp 자체 벤치마크 모음과 커뮤니티가 보고한 측정값을 집계한 것으로, PromptQuorum이 직접 실시한 실험실 테스트가 아닙니다. PromptQuorum은 새로운 Mac mini/Studio 실기기를 독립적으로 테스트하지 않았으므로 검증된 제3자 수치가 나오는 대로 이 표를 업데이트할 예정입니다.',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'Apple Silicon 칩별 Whisper large-v3 실시간 속도: M1은 2–3배, M5 Pro는 10–12배, M5 Max는 whisper.cpp의 Metal GPU 가속을 통해 12–14배의 실시간 속도를 냅니다.',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Whisper 모델 크기 — 어떤 것을 선택해야 할까요?',
        tableFormat: true,
        columns: ['모델', '파라미터', '디스크 크기', 'RAM 사용량', '영어 WER', '최적 용도'],
        rows: [
          { '모델': 'tiny', '파라미터': '39M', '디스크 크기': '75 MB', 'ram 사용량': '~1 GB', '영어 wer': '7.6%', '최적 용도': '실시간, 낮은 정확도' },
          { '모델': 'base', '파라미터': '74M', '디스크 크기': '142 MB', 'ram 사용량': '~1 GB', '영어 wer': '5.0%', '최적 용도': '구형 Mac에서의 실시간 처리' },
          { '모델': 'small', '파라미터': '244M', '디스크 크기': '466 MB', 'ram 사용량': '~2 GB', '영어 wer': '3.4%', '최적 용도': '속도/품질 균형' },
          { '모델': 'medium', '파라미터': '769M', '디스크 크기': '1.5 GB', 'ram 사용량': '~5 GB', '영어 wer': '2.9%', '최적 용도': '높은 품질, 느린 속도' },
          { '모델': 'large-v3', '파라미터': '1.55B', '디스크 크기': '3.0 GB', 'ram 사용량': '~10 GB', '영어 wer': '2.5%', '최적 용도': '최고 정확도' },
          { '모델': 'large-v3-turbo', '파라미터': '809M', '디스크 크기': '1.6 GB', 'ram 사용량': '~6 GB', '영어 wer': '2.7%', '최적 용도': '최고의 속도/품질 균형' },
          { '모델': 'distil-large-v3', '파라미터': '756M', '디스크 크기': '1.5 GB', 'ram 사용량': '~5 GB', '영어 wer': '2.6%', '최적 용도': 'large-v3보다 6× 빠름' },
        ],
        note: 'WER(단어 오류율)은 영어 LibriSpeech 테스트 세트 기준입니다. Large-v3-turbo와 distil-large-v3는 대부분의 Mac에서 실시간 처리를 위한 최적의 균형을 제공합니다 — large-v3 품질의 4–6× 속도.'
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine: 어떤 백엔드를 선택할까요?',
        content: [
          'Apple Silicon은 Whisper에 세 가지 가속 경로를 제공합니다. 각각 장단점이 있습니다.',
          '',
          'Metal(whisper.cpp 경유) — 권장: Apple Metal GPU 프레임워크 사용, 모든 M 시리즈 칩과 호환, M5 Pro에서 large-v3 10–12× 실시간, make WHISPER_METAL=1로 설정. 최적 용도: 대부분의 사용자, 가장 간단한 설정, 검증된 성능.',
          '',
          'Core ML(Apple Core ML 형식 경유) — 고급: Apple 머신러닝 프레임워크 사용, 일부 연산에서 Neural Engine(ANE) 활용 가능, 일부 워크로드에서 15–20% 빠름, 모델 변환 필요(10–15분 설정). 최적 용도: 최대 속도를 원하는 고급 사용자.',
          '',
          'Apple Neural Engine(ANE) — 제한적 사용: 모든 M 시리즈 칩의 전용 AI 가속기, 직접 접근 불가(Core ML 경유 필요), 아키텍처 불일치로 Whisper가 ANE를 완전히 활용하지 못함, 소형 모델(tiny, base)에서 가장 효과적. 최적 용도: 배터리 구동 노트북에서의 Whisper tiny/base.',
          '',
          '선택 기준: 초기 설정 → Metal(whisper.cpp). large-v3 최대 속도 → Metal(whisper.cpp). 배터리 구동 노트북, base 모델 → ANE 포함 Core ML. 프로덕션 서버 → Metal(검증됨, 안정적). 실시간 전사 → 스트리밍 모드의 Metal. Mac 인스턴스 클라우드 배포 → Metal(컨테이너화 가능).'
        ],
        items: [
          'Metal(whisper.cpp): 더 빠름, 광범위한 호환성, 가장 간단한 설정',
          'Core ML: Neural Engine 최적화, 일부 워크로드에서 15–20% 속도 향상(변환 필요)',
          'Apple Neural Engine: 대형 모델에서는 이점 제한적, 노트북의 tiny/base에 최적'
        ]
      },
      setup: {
        id: 'setup',
        title: '설정: Metal 가속 whisper.cpp',
        numberedItems: [
          { title: '의존성 설치', whyItMatters: 'xcode-select --install (Xcode 도구)\nbrew install ffmpeg (오디오 변환)' },
          { title: 'Metal 포함 whisper.cpp 복제 및 빌드', whyItMatters: 'git clone https://github.com/ggerganov/whisper.cpp\ncd whisper.cpp\nmake WHISPER_METAL=1\n./main -h | grep -i metal' },
          { title: '모델 다운로드', whyItMatters: 'bash ./models/download-ggml-model.sh small (466 MB, 실시간)\nbash ./models/download-ggml-model.sh large-v3 (3 GB, 최고 품질)\nbash ./models/download-ggml-model.sh large-v3-turbo (1.6 GB, 균형)' },
          { title: '오디오 파일 전사', whyItMatters: './main -m models/ggml-large-v3.bin -f /path/to/audio.wav\n./main -m models/ggml-large-v3.bin -f audio.wav -oj (JSON)\n./main -m models/ggml-large-v3.bin -f audio.wav -l en (언어 지정)' },
          { title: '비WAV 오디오 먼저 변환', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./main -m models/ggml-large-v3.bin -f output.wav' }
        ]
      },
      realtime: {
        id: 'realtime',
        title: '실시간 스트리밍 전사(라이브 마이크)',
        content: [
          '마이크에서 실시간 전사 — 음성 어시스턴트, 회의 전사, 접근성 도구용.',
          '',
          '옵션 1: whisper.cpp 스트림 모드',
          './stream -m models/ggml-small.bin --step 500 --length 5000',
          '# --step 500: 500ms마다 처리',
          '# --length 5000: 최근 5초 컨텍스트 유지',
          '',
          '옵션 2: faster-whisper를 사용한 Python(아래 코드 블록 참조)',
          '',
          'M5 Pro에서의 지연: small 모델 ~200ms, large-v3-turbo ~400–600ms, large-v3 ~800ms–1.2s 실시간 지연.'
        ],
        codeBlock: `import sounddevice as sd
import numpy as np
from faster_whisper import WhisperModel

model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
buffer = []
chunk_duration = 3
sample_rate = 16000

def callback(indata, frames, time, status):
    buffer.append(indata.copy())
    if len(buffer) * 1024 / sample_rate >= chunk_duration:
        audio = np.concatenate(buffer).flatten().astype(np.float32)
        segments, _ = model.transcribe(audio, beam_size=5)
        for segment in segments:
            print(segment.text)
        buffer.clear()

with sd.InputStream(callback=callback, channels=1, samplerate=sample_rate):
    print("Listening... (Ctrl+C to stop)")
    while True:
        sd.sleep(1000)`,
        codeLanguage: 'python'
      },
      integration: {
        id: 'integration',
        title: '음성 어시스턴트 파이프라인: Whisper + Ollama + Piper TTS',
        content: 'Apple Silicon에서 완전히 로컬로 실행되는 음성 어시스턴트의 전체 코드입니다.',
        codeBlock: `import sounddevice as sd
import numpy as np
import requests
import subprocess
from faster_whisper import WhisperModel

WHISPER_MODEL = "large-v3-turbo"
OLLAMA_URL = "http://localhost:11434/api/chat"
LLM_MODEL = "llama3.1:8b"
SAMPLE_RATE = 16000

whisper = WhisperModel(WHISPER_MODEL, device="cpu", compute_type="int8")

def record_audio(duration=5):
    print("Listening...")
    audio = sd.rec(int(duration * SAMPLE_RATE),
                   samplerate=SAMPLE_RATE,
                   channels=1,
                   dtype=np.float32)
    sd.wait()
    return audio.flatten()

def transcribe(audio):
    segments, _ = whisper.transcribe(audio, beam_size=5)
    return " ".join([seg.text for seg in segments])

def llm_respond(user_text):
    response = requests.post(OLLAMA_URL, json={
        "model": LLM_MODEL,
        "messages": [{"role": "user", "content": user_text}],
        "stream": False
    })
    return response.json()["message"]["content"]

def speak(text):
    subprocess.run(
        ["piper", "--model", "en_US-amy-medium.onnx"],
        input=text.encode(),
        check=True
    )

while True:
    audio = record_audio(duration=5)
    user_text = transcribe(audio)
    print(f"You: {user_text}")
    if not user_text.strip():
        continue
    response = llm_respond(user_text)
    print(f"AI: {response}")
    speak(response)`,
        codeLanguage: 'python',
        note: 'M5 Pro에서의 성능: STT 300ms, LLM 700ms, TTS 200ms. 엔드투엔드 총 소요 시간: 약 1.2초.'
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Mac 모델별 최적 Whisper 설정',
        tableFormat: true,
        columns: ['Mac 구성', '권장 모델', '실시간 배율', '사용 사례'],
        rows: [
          { 'mac 구성': 'M1/M2 base 8GB', '권장 모델': 'small', '실시간 배율': '12–14×', '사용 사례': '가벼운 전사' },
          { 'mac 구성': 'M1/M2 base 16GB', '권장 모델': 'small 또는 distil-large-v3', '실시간 배율': '8–15×', '사용 사례': '일반 용도' },
          { 'mac 구성': 'M3/M4 base', '권장 모델': 'distil-large-v3', '실시간 배율': '12–15×', '사용 사례': '더 높은 품질, 여전히 빠름' },
          { 'mac 구성': 'M5 base 32GB', '권장 모델': 'large-v3-turbo', '실시간 배율': '14–18×', '사용 사례': '속도 + 품질' },
          { 'mac 구성': 'M5 Pro 36–64GB', '권장 모델': 'large-v3', '실시간 배율': '10–12×', '사용 사례': '최고 정확도' },
          { 'mac 구성': 'M5 Pro + 동시 LLM', '권장 모델': 'large-v3 + Llama 3.1 8B', '실시간 배율': '10×', '사용 사례': '음성 어시스턴트' },
          { 'mac 구성': 'M5 Max 128GB', '권장 모델': 'large-v3 + LLM + TTS', '실시간 배율': '12–14×', '사용 사례': '전체 멀티모달 스택' },
        ],
        note: '실시간 음성 어시스턴트용: 최저 지연을 위해 small 또는 large-v3-turbo를 사용하십시오. 회의/팟캐스트 전사용: 최고 정확도를 위해 large-v3를 사용하십시오(1–2초 지연 허용 가능).'
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: '로컬 Whisper vs 클라우드 음성 인식 서비스',
        tableFormat: true,
        columns: ['지표', 'Whisper 로컬(M5 Pro)', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { '지표': '오디오 1시간당 비용', 'whisper 로컬(m5 pro)': '$0', 'google speech-to-text': '$1.44', 'openai whisper api': '$0.36', assemblyai: '$0.65' },
          { '지표': '정확도(영어 WER)', 'whisper 로컬(m5 pro)': '2.5%', 'google speech-to-text': '4.9%', 'openai whisper api': '2.5%', assemblyai: '3.0%' },
          { '지표': '지연', 'whisper 로컬(m5 pro)': '100–300ms', 'google speech-to-text': '300–800ms', 'openai whisper api': '500–2000ms', assemblyai: '400–1500ms' },
          { '지표': '개인정보 보호', 'whisper 로컬(m5 pro)': '100% 로컬', 'google speech-to-text': 'Google에 전송', 'openai whisper api': 'OpenAI에 전송', assemblyai: 'AssemblyAI에 전송' },
          { '지표': '오프라인 사용 가능', 'whisper 로컬(m5 pro)': '예', 'google speech-to-text': '아니요', 'openai whisper api': '아니요', assemblyai: '아니요' },
          { '지표': '지원 언어', 'whisper 로컬(m5 pro)': '99개', 'google speech-to-text': '125개 이상', 'openai whisper api': '99개', assemblyai: '50개 이상' },
          { '지표': '설정', 'whisper 로컬(m5 pro)': '5분', 'google speech-to-text': 'API 키', 'openai whisper api': 'API 키', assemblyai: 'API 키' },
        ],
        note: '월 비용(하루 8시간): Whisper 로컬 $0, Google $345, OpenAI $86, AssemblyAI $156(각 업체의 공개 가격으로, PromptQuorum이 독자적으로 검증하지 않았습니다). 개인정보에 민감한 작업(의료, 법률, 저널리즘)의 경우 로컬 Whisper는 오디오를 제3자 서버로 보내지 않고 기기 안에 유지할 수 있습니다 — 이는 클라우드 API가 제공할 수 없는 부분이지만, 법률이나 컴플라이언스 자문은 아니며 완전한 규제 준수는 전사가 어디에서 실행되는지 외에도 더 많은 요소에 달려 있습니다. 대량 전사(클라우드 월 $100 이상)의 경우 로컬 Mac이 약 12개월 내에 비용을 회수할 수 있습니다.',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'M5 Pro의 로컬 Whisper와 클라우드 음성 인식 API 비교: 시간당 $0 대 $0.36–$1.44, 지연 시간 100–300ms 대 300–2000ms, 100% 로컬 개인정보 보호 대 클라우드 데이터 전송.',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'Whisper는 클라우드 API보다 빠릅니까?', a: 'M5 Pro에서 로컬 실행: 10× 실시간(지연 100ms). 클라우드 API: 네트워크로 인한 100–500ms 지연. 로컬이 더 빠르고 무료입니다.' },
          { q: 'Whisper는 여러 화자를 처리할 수 있습니까?', a: '예, 타임스탬프로 화자를 분리합니다. 화자 신원을 확인하려면 후처리 또는 화자 분리(diarization) 도구를 사용하십시오.' },
          { q: '언어 지원은 어떻게 됩니까?', a: '자동 감지를 포함한 99개 언어를 지원합니다. 언어마다 정확도가 다릅니다 — 영어는 2.5% WER, 기타 언어는 5–15% WER입니다.' },
          { q: '속도 대비 품질 비율이 가장 좋은 Whisper 모델은 무엇입니까?', a: 'Large-v3-turbo 또는 distil-large-v3입니다. 두 모델 모두 large-v3 정확도의 약 95%를 4–6× 속도로 달성합니다. 대부분의 실시간 사용 사례에 권장됩니다.' },
          { q: 'Whisper는 억양이 강한 영어나 비원어민 화자를 처리할 수 있습니까?', a: '예, 다만 WER이 상승합니다. 영어 원어민: 약 2.5%. 강한 억양/비원어민: 5–12%. Large-v3는 소형 모델보다 억양을 더 잘 처리합니다.' },
          { q: 'Whisper는 팟캐스트 및 음악 전사에 적합합니까?', a: '팟캐스트: 예, 음성 콘텐츠에 탁월합니다. 가사가 있는 음악: 부적합 — Whisper는 음성용으로 학습되었습니다. 음악에는 전문 모델을 사용하십시오.' },
          { q: '기술 용어에 대한 Whisper의 정확도는 어떻습니까?', a: '가변적입니다. 일반적인 기술 용어: 양호. 고도로 전문화된 용어: 잘못 전사될 수 있습니다. 정확도를 높이려면 --prompt 플래그에 예상 어휘를 지정하십시오.' },
          { q: '한 Mac에서 여러 Whisper 인스턴스를 실행할 수 있습니까?', a: '예, 메모리에 따라 제한됩니다. M5 Pro 36GB: large-v3 인스턴스 2개 동시 실행 가능. M5 Max 128GB: 4–6개의 인스턴스 또는 LLM/TTS와 함께 하나의 인스턴스.' },
        ]
      },
      related: {
        id: 'related',
        title: '관련 문서',
        items: [
          '[로컬 LLM용 Apple Silicon: 완전 가이드](/ko/local-llms/apple-silicon-local-llm-guide-2026)',
          '[M5 Pro vs M5 Max 벤치마크 2026](/ko/local-llms/m5-pro-max-llm-benchmarks-2026)',
          '[로컬 Whisper STT 비교(whisper.cpp vs faster-whisper)](/ko/power-local-llm/local-whisper-stt-comparison)',
          '[로컬 음성 어시스턴트 구축하기](/ko/power-local-llm/build-local-voice-assistant-2026)',
          '[로컬 TTS 및 음성 복제](/ko/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts)',
          '[로컬 AI 서버로서의 Mac Mini M5](/ko/local-llms/mac-mini-m5-local-ai-server)',
          '[로컬 LLM에 필요한 통합 메모리 용량](/ko/local-llms/how-much-unified-memory-for-local-llm)',
          '[로컬 멀티모달 파이프라인](/ko/power-local-llm/local-multimodal-pipeline-voice-vision-text)',
        ]
      }
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Apple Silicon의 Whisper 2026: Metal 벤치마크, Core ML 설정',
      description: 'Mac에서의 Whisper: Metal GPU 벤치마크 M1–M5, 설정, 외부 GPU 없이 빠른 전사.',
      url: 'https://www.promptquorum.com/ko/local-llms/apple-silicon-whisper-metal-benchmark',
      inLanguage: 'ko',
      datePublished: '2026-05-15',
      dateModified: '2026-11-19',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
}
