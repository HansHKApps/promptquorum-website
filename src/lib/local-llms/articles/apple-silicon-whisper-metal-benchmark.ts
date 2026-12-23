import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-en.webp',
    title: 'Whisper on Apple Silicon 2026: Metal Benchmarks, Core ML Setup, M1–M5 Speed Guide',
    seoTitle: 'Whisper STT on Apple Silicon 2026: Metal Benchmarks M1–M5',
    intro: 'Whisper speech-to-text on Apple Silicon: indicative Metal and Core ML speeds for M1 through M5 Max, other backends, setup guide, model selection and real-time transcription.',
    metaDescription: 'Whisper on Mac: indicative Metal GPU speeds for M1–M5, whether an M1 MacBook can run it, whisper.cpp setup, Core ML, MLX Whisper and real-time use.',
    twitterDescription: 'Whisper on Apple Silicon: indicative Metal speeds M1–M5, whisper.cpp setup, Core ML and MLX Whisper compared, real-time STT guide.',
    publishDate: '2026-05-15',
    dateModified: '2026-12-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-03-23',
    last_seo_review: '2026-12-23',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3', 'Whisper large-v3-turbo', 'distil-large-v3', 'MLX Whisper', 'WhisperKit', 'faster-whisper', 'Parakeet TDT 0.6B v3'],
    current_hardware_mentioned: ['M1', 'M4', 'M5 Pro', 'M5 Max', 'M6', 'M5 Ultra'],
    audience: 'Mac users implementing speech-to-text locally.',
    readTime: '14 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', 'speech to text local', 'real-time transcription', 'Apple Silicon benchmarks'],
    leadAnswerBlock: '**Whisper large-v3 runs at an indicative 10–12× real-time on an M5 Pro through whisper.cpp\'s Metal backend, and large-v3-turbo is faster still. These figures are unverified planning estimates, not PromptQuorum measurements. Transcription is offline with no per-minute fee.**',
    quickAnswerTop: {
      en: {
        question: 'How fast is Whisper on Mac?',
        answer: 'Indicative estimates, not PromptQuorum measurements: tiny 32–55× real-time, small 12–30×, large-v3 2–12× (base and Pro chips, M1 to M5 Pro).',
        bullets: ['Tiny: 32–55× real-time (fast, lower accuracy)', 'Small: 12–30× real-time (balanced)', 'Large-v3-turbo: faster than large-v3, no Mac figure given (speed/quality balance)', 'Large-v3: 2–12× real-time (best accuracy)', 'Metal GPU is the default in whisper.cpp', 'No per-minute fee, fully offline'],
        updatedDate: '2026-12-23',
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
      { label: 'Other Whisper Backends', anchor: '#backends' },
      { label: 'Local vs Cloud STT', anchor: '#cloud-comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Articles', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'On Apple Silicon, whisper.cpp runs Whisper on the GPU through Metal, and this page gives indicative large-v3 speeds of roughly 2–3× real-time on the original M1 and 10–14× on M5 Pro and M5 Max, while most independent runs read on 23 December 2026 land lower (one MLX run on an M5 Max reports 12–18×).' },
          { type: 'plain-terms', text: 'Whisper is OpenAI\'s open speech-to-text model (MIT licence). On a Mac, whisper.cpp runs it on the device: according to the whisper.cpp README (read on 23 December 2026), inference on Apple Silicon runs fully on the GPU via Metal. Audio is not uploaded and there is no per-minute fee. The speed table below holds indicative planning estimates, not PromptQuorum lab measurements. The M1 rows draw on community-reported runs; no published run sits behind the M2 to M5 rows, which are unverified planning estimates.' },
        ],
        items: [
          'Large-v3 (indicative): 2–3× real-time on M1, 10–12× on M5 Pro, 12–14× on M5 Max. Independent runs read on 23 December 2026 report 1.5× on an M1 Mac mini (whisper.cpp) and 3.4× on an M4 (MLX Whisper, 8-bit).',
          'Large-v3-turbo has 4 decoder layers instead of 32 and about 8× the relative speed of large-v3 on an A100 in OpenAI\'s README (read on 23 December 2026); distil-large-v3 is 6.3× faster than large-v3 according to its model card.',
          'Metal is the default in whisper.cpp on Apple Silicon and needs no build flag. Core ML is optional: the README states more than 3× faster than CPU-only, at the cost of a model-conversion step and a slow first run.',
          'Local Whisper has no per-minute fee, unlike metered cloud APIs (OpenAI whisper-1: $0.006 per minute, read on 23 December 2026), and audio stays on the machine.',
          'MLX Whisper, WhisperKit and faster-whisper are alternatives to whisper.cpp; one third-party test measured MLX Whisper 2.03× faster than whisper.cpp with large-v3-turbo (hardware not stated).',
          'Apple lists the Mac mini with M6 and the Mac Studio with M5 Ultra as available since 22 September 2026 (only the 512GB memory option follows in late October); no benchmark with a stated method was found for either chip.',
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
        note: '×N real-time = N seconds of audio transcribed in 1 second. The figures are indicative planning estimates, not PromptQuorum measurements. The M1 rows draw on community-reported runs; no published run sits behind the M2 to M5 rows, which are unverified planning estimates. The public whisper.cpp benchmark thread (issue #89, opened on 25 October 2022) lists M1-family results only, the newest dated 17 January 2026 (read on 23 December 2026). Independent runs read on 23 December 2026 come in lower or use another backend: a whisper.cpp v1.5.1 run on an M1 Mac mini 16GB measured 1.50× with Metal and 1.57× with Core ML plus Metal for large-v3 ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), author muo); a [DevelopersIO](https://dev.classmethod.jp/articles/20260506-macscribe-mlx-whisper/) run on an M4 32GB with mlx-whisper 0.4.3 (8-bit) measured 3.44× for large and 10.82× for medium on a 38-minute file (6 May 2026); [Contra Collective](https://contracollective.com/blog/local-speech-to-text-whisper-parakeet-mlx-m5-max-2026) reports approximately 12–18× for large-v3 and 20–30× for large-v3-turbo with MLX on an M5 Max; the post gives only a partial method (64GB M5 Max, MLX, single stream, clean English audio) and no audio length, quantization or run count. A Korean forum post on [PyTorchKR](https://discuss.pytorch.kr/t/gn-whisper-nvidia-4090-m1-m2-m3-mlx/3038) dated 14 December 2023 and summarising a GeekNews item lists timings for transcribing a 10-minute audio file with Whisper: 216 s on an M1 Pro with MLX, 95 s on an M2 Ultra, 100 s on an M3 Max and 186 s on an RTX 4090 (i7, 64GB); the model size is not stated. These are third-party figures and not directly comparable with the table. Apple\'s newsroom (read on 23 December 2026) lists the Mac mini with M6 (from $899, 16GB standard, up to 32GB, up to 170GB/s) and M5 Pro (from $1,699, up to 64GB, 307GB/s), and the Mac Studio with M5 Max (from $2,499) and M5 Ultra (from $5,499, up to 512GB, 1.2TB/s), all available from 22 September 2026; the 512GB option follows in late October. No benchmark with a stated method was found for the M6 or the M5 Ultra.',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'Indicative Whisper large-v3 real-time speed by Apple Silicon chip as estimated on this page: M1 about 2–3×, M5 Pro 10–12×, M5 Max 12–14× via Metal in whisper.cpp. PromptQuorum did not measure these figures; only the M1 values draw on community-reported runs.',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Whisper Model Sizes — Which One Should You Use?',
        tableFormat: true,
        columns: ['Model', 'Parameters', 'Disk Size', 'RAM Usage', 'Speed vs large-v3', 'Best For'],
        rows: [
          { model: 'tiny', parameters: '39M', 'disk size': '75 MiB', 'ram usage': '~273 MB', 'speed vs large-v3': '~10×', 'best for': 'Real-time, lowest accuracy' },
          { model: 'base', parameters: '74M', 'disk size': '142 MiB', 'ram usage': '~388 MB', 'speed vs large-v3': '~7×', 'best for': 'Real-time on older Macs' },
          { model: 'small', parameters: '244M', 'disk size': '466 MiB', 'ram usage': '~852 MB', 'speed vs large-v3': '~4×', 'best for': 'Balanced speed/quality' },
          { model: 'medium', parameters: '769M', 'disk size': '1.5 GiB', 'ram usage': '~2.1 GB', 'speed vs large-v3': '~2×', 'best for': 'High quality, slower' },
          { model: 'large-v3', parameters: '1.55B', 'disk size': '2.9 GiB', 'ram usage': '~3.9 GB', 'speed vs large-v3': '1×', 'best for': 'Best accuracy' },
          { model: 'large-v3-turbo', parameters: '809M', 'disk size': '1.5 GiB', 'ram usage': 'not listed', 'speed vs large-v3': '~8×', 'best for': 'Speed/quality balance' },
          { model: 'distil-large-v3', parameters: '756M', 'disk size': '1.4 GiB', 'ram usage': 'not listed', 'speed vs large-v3': '6.3× (model card)', 'best for': 'Faster than large-v3' },
        ],
        note: 'Disk sizes are the ggml file sizes listed on Hugging Face (ggerganov/whisper.cpp; distil-large-v3 from the distil-whisper repository), read on 23 December 2026. Memory is the whisper.cpp README figure per model (the README lists the large family, not large-v3-turbo or distil-large-v3). Relative speed is OpenAI\'s README figure measured on an A100 with the reference PyTorch code, and the distil-whisper model card for distil-large-v3; speeds on a Mac differ. The distil-whisper card reports short-form WER of 9.7% for distil-large-v3 against 8.4% for large-v3 on its test mix, so the speed gain costs some accuracy. OpenAI scores Korean, Japanese and Mandarin by character error rate instead of word error rate. PromptQuorum could not trace per-model English WER values for the ggml builds to a primary source, so none are printed.',
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine: Which Backend?',
        content: [
          'Whisper on Apple Silicon has three acceleration paths, each with trade-offs.',
          '',
          'Metal (via whisper.cpp) — default: according to the whisper.cpp README (read on 23 December 2026), inference on Apple Silicon runs fully on the GPU via Metal. It needs no build flag or conversion step and works on all M-series chips. Best for: most users and the simplest setup.',
          '',
          'Core ML (optional encoder) — advanced: the README states the Core ML encoder runs on the Apple Neural Engine and is more than 3× faster than CPU-only execution, with a slow first run while the ANE compiles the model. It needs a generated Core ML model (./models/generate-coreml-model.sh) and a build with -DWHISPER_COREML=1. A whisper.cpp v1.5.1 run on an M1 Mac mini 16GB measured the large-v3 encoder falling from 2,855 to 1,944 ms per run and whole-file time from 1,489 s (Metal) to 1,422 s (Core ML plus Metal), about 4.5% ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), author muo, read on 23 December 2026). Best for: encoder-heavy workloads where the setup time is acceptable.',
          '',
          'Apple Neural Engine (ANE) — reached through Core ML. The README also links ANEForge, which it describes as about 2× faster than the Core ML encoder from tiny to medium. Best for: users who want to test encoder offload; the README gives no battery figures.',
          '',
          'Decision matrix: first setup → Metal (whisper.cpp). Fastest large-v3 on a recent Mac → measure Metal, Core ML plus Metal and MLX Whisper on your own audio (setup step 6). Live microphone → whisper-stream with Metal.',
        ],
        items: [
          'Metal (whisper.cpp): default on Apple Silicon, no conversion step',
          'Core ML: optional encoder on the Neural Engine, README: more than 3× faster than CPU-only, conversion required',
          'Neural Engine: reached through Core ML; one M1 run measured about 4.5% over Metal alone',
        ],
      },
      setup: {
        id: 'setup',
        title: 'Setup: whisper.cpp with Metal Acceleration',
        numberedItems: [
          { title: 'Install dependencies', whyItMatters: 'xcode-select --install (Xcode tools)\nbrew install cmake ffmpeg (build and audio conversion)' },
          { title: 'Clone and build whisper.cpp (Metal is used by default)', whyItMatters: 'git clone https://github.com/ggml-org/whisper.cpp\ncd whisper.cpp\ncmake -B build\ncmake --build build -j --config Release\n./build/bin/whisper-cli -h' },
          { title: 'Download a model', whyItMatters: 'bash ./models/download-ggml-model.sh small (466 MiB, real-time)\nbash ./models/download-ggml-model.sh large-v3 (2.9 GiB, best accuracy)\nbash ./models/download-ggml-model.sh large-v3-turbo (1.5 GiB, faster)' },
          { title: 'Transcribe an audio file', whyItMatters: './build/bin/whisper-cli -m models/ggml-large-v3.bin -f /path/to/audio.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -oj (JSON)\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -l en (specify language)' },
          { title: 'Convert non-WAV audio first (whisper-cli reads 16-bit WAV)', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f output.wav' },
          { title: 'Measure your own Mac', whyItMatters: 'time ./build/bin/whisper-cli -m models/ggml-small.bin -f audio.wav\nReal-time multiple = audio length ÷ wall-clock seconds\n./build/bin/whisper-bench -m models/ggml-small.bin (encoder only)' },
        ],
      },
      realtime: {
        id: 'realtime',
        title: 'Real-Time Streaming Transcription (Live Microphone)',
        content: [
          'For live transcription from a microphone — voice assistants, meeting transcription, accessibility tools.',
          '',
          'Option 1: whisper.cpp stream example (build with -DWHISPER_SDL2=ON; needs SDL2, for example brew install sdl2)',
          './build/bin/whisper-stream -m models/ggml-small.bin -t 8 --step 500 --length 5000',
          '# --step 500: process every 500ms',
          '# --length 5000: keep last 5 seconds context',
          '',
          'Option 2: Python with faster-whisper (see code block below). On a Mac this runs on the CPU: the CTranslate2 README (read on 23 December 2026) lists Apple GPU support only as experimental (device="mps"), and device="auto" always selects the CPU.',
          '',
          'Latency on an M5 Pro of roughly 200 ms (small), 400–600 ms (large-v3-turbo) and 0.8–1.2 s (large-v3) behind real-time is an unsourced estimate, not a PromptQuorum measurement and not taken from a published run; the chunk length (--step, --length) adds to it.',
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
        note: 'Unsourced estimate on an M5 Pro, not measured by PromptQuorum and not taken from a published run: speech-to-text about 300 ms, language model about 700 ms, text-to-speech about 200 ms, around 1.2 seconds end to end. The code runs Whisper through faster-whisper on the CPU; whisper.cpp with Metal is the alternative.',
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Best Whisper Configuration by Mac Model',
        tableFormat: true,
        columns: ['Mac Config', 'Recommended Model', 'Real-time Multiple', 'Use Case'],
        rows: [
          { 'mac config': 'M1/M2 base 8GB', 'recommended model': 'small', 'real-time multiple': '12–14×', 'use case': 'Light transcription' },
          { 'mac config': 'M1/M2 base 16GB', 'recommended model': 'small or distil-large-v3', 'real-time multiple': '12–14× (small)', 'use case': 'General use' },
          { 'mac config': 'M3/M4 base', 'recommended model': 'distil-large-v3', 'real-time multiple': 'No Mac figure (see note)', 'use case': 'Better quality, still fast' },
          { 'mac config': 'M5 base 32GB', 'recommended model': 'large-v3-turbo', 'real-time multiple': 'No Mac figure (see note)', 'use case': 'Speed + quality' },
          { 'mac config': 'M5 Pro 36–64GB', 'recommended model': 'large-v3', 'real-time multiple': '10–12×', 'use case': 'Maximum accuracy' },
          { 'mac config': 'M5 Pro + concurrent LLM', 'recommended model': 'large-v3 + Llama 3.1 8B', 'real-time multiple': 'not measured', 'use case': 'Voice assistant' },
          { 'mac config': 'M5 Max 128GB', 'recommended model': 'large-v3 + LLM + TTS', 'real-time multiple': '12–14×', 'use case': 'Full multimodal stack' },
        ],
        note: 'The multiples are indicative estimates in line with the table above, not measurements. For distil-large-v3 and large-v3-turbo the table gives no Mac multiple: their published relative speeds (6.3× and about 8× versus large-v3) come from other hardware and do not translate into a Mac figure here. For a real-time voice assistant, small or large-v3-turbo give the lowest latency. For meeting or podcast transcription, large-v3 gives the highest accuracy at the cost of a delay of one to two seconds (unsourced estimate). The row with a concurrent LLM shows no multiple: PromptQuorum read no run with Whisper and an LLM at the same time.',
      },
      backends: {
        id: 'backends',
        title: 'Other Whisper Backends on Mac: MLX Whisper, WhisperKit, faster-whisper',
        content: 'whisper.cpp is one of several ways to run Whisper on a Mac. The table lists the main alternatives with their latest release dates, read on 23 December 2026 from each project\'s repository. mlx-whisper has had no release since 29 August 2025 and the last change to its folder in ml-explore/mlx-examples was on 15 December 2025, more than 12 months before this read, so check that it is maintained before relying on it. Speed results in the last column come from third parties and are attributed, not measured by PromptQuorum.',
        tableFormat: true,
        columns: ['Backend', 'Runs on', 'Latest release', 'Third-party result'],
        rows: [
          { backend: '[whisper.cpp](https://github.com/ggml-org/whisper.cpp)', 'runs on': 'GPU (Metal), optional Core ML', 'latest release': 'v1.9.6, 23 Nov 2026', 'third-party result': 'Baseline in the table above' },
          { backend: '[mlx-whisper](https://github.com/ml-explore/mlx-examples/tree/main/whisper)', 'runs on': 'GPU (MLX)', 'latest release': '0.4.3, 29 Aug 2025', 'third-party result': '2.03× vs whisper.cpp, one test' },
          { backend: '[WhisperKit](https://github.com/argmaxinc/argmax-oss-swift)', 'runs on': 'Core ML (Swift)', 'latest release': 'v1.2.0, 18 Dec 2026', 'third-party result': 'M4: 2.22 s, one clip' },
          { backend: '[faster-whisper](https://github.com/SYSTRAN/faster-whisper)', 'runs on': 'CPU (GPU experimental)', 'latest release': 'v1.2.1, 31 Oct 2025', 'third-party result': 'M4: 6.96 s (CPU, int8, beam 1), one clip' },
          { backend: '[parakeet-mlx](https://github.com/senstella/parakeet-mlx) (not Whisper)', 'runs on': 'GPU (MLX)', 'latest release': 'No GitHub release; push 15 Dec 2026', 'third-party result': 'M4: 0.50 s (v2 model), one clip' },
        ],
        note: 'The 2.03× figure comes from a blog post dated 9 January 2026 ([notes.billmill.org](https://notes.billmill.org/dev_blog/2026/01/updated_my_mlx_whisper_vs._whisper.cpp_benchmark.html)): large-v3-turbo, 13.135 s against 26.704 s over 10 runs with hyperfine, hardware not stated. The single-clip timings come from the README of [anvanvan/mac-whisper-speedtest](https://github.com/anvanvan/mac-whisper-speedtest) for a MacBook Pro M4 24GB (read on 23 December 2026): one clip (length not stated) and different models per row, so they show an ordering for that test, not a general ranking. The faster-whisper row ran large-v3-turbo on the CPU with int8 and beam size 1; the parakeet-mlx row ran parakeet-tdt-0.6b-v2, not v3. Parakeet TDT 0.6B v3 (NVIDIA, CC BY 4.0) covers 25 European languages against Whisper\'s 99.',
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: 'Local Whisper vs Cloud Speech-to-Text Services',
        tableFormat: true,
        columns: ['Metric', 'Whisper Local (M5 Pro)', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { metric: 'Cost per hour audio', 'whisper local (m5 pro)': '$0 per-minute fee', 'google speech-to-text': '$0.96–$1.44', 'openai whisper api': '$0.36 (whisper-1)', assemblyai: '$0.15–$0.21' },
          { metric: 'Price basis', 'whisper local (m5 pro)': 'No per-minute fee', 'google speech-to-text': 'V2 $0.016/min, V1 $0.024/min (no data logging)', 'openai whisper api': 'whisper-1 $0.006/min', assemblyai: 'Universal-2 $0.15/h, STT-3.7 $0.21/h' },
          { metric: 'Latency', 'whisper local (m5 pro)': '~0.2–1.2 s (unsourced estimate)', 'google speech-to-text': 'No figure read', 'openai whisper api': 'No figure read', assemblyai: 'No figure read' },
          { metric: 'Privacy', 'whisper local (m5 pro)': 'Audio stays on the Mac', 'google speech-to-text': 'Sent to Google', 'openai whisper api': 'Sent to OpenAI', assemblyai: 'Sent to AssemblyAI' },
          { metric: 'Offline capable', 'whisper local (m5 pro)': 'Yes', 'google speech-to-text': 'No', 'openai whisper api': 'No', assemblyai: 'No' },
          { metric: 'Languages', 'whisper local (m5 pro)': '99', 'google speech-to-text': '125', 'openai whisper api': '99', assemblyai: '32 (STT-3.7)' },
          { metric: 'Setup', 'whisper local (m5 pro)': 'Build and download a model', 'google speech-to-text': 'API key', 'openai whisper api': 'API key', assemblyai: 'API key' },
        ],
        note: 'Monthly cost at 8 hours of audio per day (240 hours): Google $230 (V2) to $346 (V1 without data logging), OpenAI whisper-1 $86 (gpt-4o-mini-transcribe $0.003 per minute: $43), AssemblyAI $36 to $50, local $0 in per-minute fees plus electricity. These are vendor list prices read on 23 December 2026 at [developers.openai.com/api/docs/pricing](https://developers.openai.com/api/docs/pricing), [cloud.google.com/speech-to-text/pricing](https://cloud.google.com/speech-to-text/pricing) and [assemblyai.com/pricing](https://www.assemblyai.com/pricing); AssemblyAI lists a $50 free credit. For privacy-sensitive work (medical, legal, journalism), local transcription keeps audio on the machine instead of a third-party server; this is not legal or compliance advice, and compliance depends on more than where transcription runs. Illustrative payback arithmetic for a Mac bought only for transcription: a Mac mini with M5 Pro at $1,699 against 240 hours a month takes about 5 months against Google V1, about 20 months against OpenAI whisper-1 and about 34 to 47 months against AssemblyAI, before electricity and ignoring the Mac\'s other uses.',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'Local Whisper on an M5 Pro against cloud speech-to-text list prices (read on 23 December 2026): no per-minute fee against $0.15–$1.44 per hour, with audio kept on the Mac.',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'Is Whisper faster than cloud APIs?', a: 'It depends on the audio length and the network. A local run needs no upload, and the indicative large-v3 speed on an M5 Pro is 10–12× real-time (see the table). Cloud APIs add upload and queue time, and no vendor latency figure was read for this page, so PromptQuorum makes no latency comparison. Local has no per-minute fee.' },
          { q: 'Can Whisper handle multiple speakers?', a: 'Whisper does not name speakers; it returns timestamped text. whisper.cpp has an experimental tinydiarize option (the small.en-tdrz model with the -tdrz flag) that marks speaker turns as [SPEAKER_TURN] in English. Naming who spoke needs a separate diarization tool.' },
          { q: 'What language support?', a: 'Whisper supports 99 languages with auto-detect according to OpenAI\'s README (read on 23 December 2026), and performance varies widely by language. OpenAI scores Korean, Japanese, Mandarin and Cantonese by character error rate. OpenAI\'s discussion #2363 says large-v3-turbo performs similarly to large-v2 but degrades more on some languages such as Thai and Cantonese, and that it was not trained for translation.' },
          { q: 'Which Whisper model has the best speed-to-quality ratio?', a: 'Large-v3-turbo or distil-large-v3 are the usual choices for real-time use. Large-v3-turbo has 4 decoder layers instead of 32 and about 8× the relative speed of large-v3 in OpenAI\'s A100 table; distil-large-v3 is 6.3× faster than large-v3 according to its model card, with short-form WER of 9.7% against 8.4% for large-v3.' },
          { q: 'Can Whisper handle accented English or non-native speakers?', a: 'Yes, but accuracy varies. OpenAI\'s model card (read on 23 December 2026) notes disparate performance across accents and dialects. Test the model on recordings of the actual speakers instead of relying on a general figure.' },
          { q: 'Does Whisper work for podcasts and music transcription?', a: 'Spoken-word podcasts are the typical use. Music with lyrics usually gives poor results because Whisper is trained for speech; test a sample first or use a specialised model.' },
          { q: 'How accurate is Whisper for technical terminology?', a: 'Specialised terms can be transcribed incorrectly. Add a vocabulary prompt where your tool supports one (check whisper-cli -h), and review the output for names and jargon.' },
          { q: 'Can I run multiple Whisper instances on one Mac?', a: 'Memory is the first limit. The whisper.cpp README lists about 3.9 GB for the large model (read on 23 December 2026), so a Mac with 36GB unified memory has room for several instances next to the system and other apps, but parallel runs share the same GPU and each one runs slower. PromptQuorum has not measured concurrent runs.' },
          { q: 'Can an M1 MacBook Pro run Whisper?', a: 'Yes. whisper.cpp runs on M1-family chips through Metal, and the table gives an indicative 3–4× real-time for large-v3 on an M1 Pro (2–3× on a base M1). An independent run on an M1 Mac mini 16GB measured 1.50× for large-v3 with whisper.cpp v1.5.1 ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), author muo, read on 23 December 2026); smaller models are several times faster. The large model needs about 3.9 GB of memory according to the README.' },
          { q: 'Is whisper.cpp or MLX Whisper faster on a Mac?', a: 'It depends on hardware, model and build. One third-party test (blog post dated 9 January 2026, hardware not stated) measured MLX Whisper 2.03× faster than whisper.cpp with large-v3-turbo (13.135 s against 26.704 s). A single-clip test on a MacBook Pro M4 24GB (clip length not stated) measured 1.02 s for mlx-whisper and 1.23 s for whisper.cpp with Core ML (large-v3-turbo-q5_0). Measure on your own audio (setup step 6).' },
          { q: 'Does faster-whisper use the Mac GPU?', a: 'Not by default. The CTranslate2 README (read on 23 December 2026) lists CPU support for ARM64 including Apple Accelerate and Apple GPU support only as experimental via device="mps"; device="auto" always selects the CPU. For GPU use on a Mac, whisper.cpp (Metal) and MLX Whisper are the usual choices.' },
        ],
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
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-es.webp',
    title: 'Whisper en Apple Silicon 2026: Benchmarks Metal, Configuración Core ML, Guía M1–M5',
    seoTitle: 'Whisper STT en Apple Silicon 2026: Benchmarks Metal M1–M5',
    intro: 'Reconocimiento de voz Whisper en Apple Silicon: velocidades orientativas de Metal y Core ML de M1 a M5 Max, otros motores, guía de configuración, elección de modelo y transcripción en tiempo real.',
    metaDescription: 'Whisper en Mac: velocidades orientativas con Metal de M1 a M5, si corre en un MacBook M1, configuración de whisper.cpp, Core ML, MLX Whisper y tiempo real.',
    twitterDescription: 'Whisper en Apple Silicon: velocidades orientativas con Metal M1–M5, configuración de whisper.cpp, Core ML y MLX Whisper comparados, guía STT en tiempo real.',
    publishDate: '2026-05-15',
    dateModified: '2026-12-23',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3', 'Whisper large-v3-turbo', 'distil-large-v3', 'MLX Whisper', 'WhisperKit', 'faster-whisper', 'Parakeet TDT 0.6B v3'],
    current_hardware_mentioned: ['M1', 'M4', 'M5 Pro', 'M5 Max', 'M6', 'M5 Ultra'],
    audience: 'Usuarios de Mac que implementan reconocimiento de voz de forma local.',
    readTime: '14 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', 'reconocimiento de voz local', 'transcripción en tiempo real', 'benchmarks Apple Silicon'],
    leadAnswerBlock: '**Whisper large-v3 funciona a unas 10–12× tiempo real en un M5 Pro mediante el motor Metal de whisper.cpp (cifra orientativa), y large-v3-turbo es más rápido. Son estimaciones de planificación sin verificar, no mediciones de PromptQuorum. La transcripción es sin conexión y sin tarifa por minuto.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué tan rápido es Whisper en Mac?',
        answer: 'Cifras orientativas, no mediciones de PromptQuorum: tiny 32–55× tiempo real, small 12–30×, large-v3 2–12× (chips base y Pro, M1 a M5 Pro).',
        bullets: ['Tiny: 32–55× tiempo real (rápido, menor precisión)', 'Small: 12–30× tiempo real (equilibrado)', 'Large-v3-turbo: más rápido que large-v3, sin cifra para Mac (equilibrio velocidad/calidad)', 'Large-v3: 2–12× tiempo real (mejor precisión)', 'La GPU Metal es el valor por defecto de whisper.cpp', 'Sin tarifa por minuto, totalmente sin conexión'],
        updatedDate: '2026-12-23',
      },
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
      { label: 'Otros motores de Whisper', anchor: '#backends' },
      { label: 'STT local vs cloud', anchor: '#cloud-comparison' },
      { label: 'Preguntas frecuentes', anchor: '#faq' },
      { label: 'Artículos relacionados', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'En Apple Silicon, whisper.cpp ejecuta Whisper en la GPU mediante Metal; esta página da como cifra orientativa para large-v3 unas 2–3× tiempo real en el M1 original y 10–14× en M5 Pro y M5 Max, mientras que la mayoría de las mediciones independientes (leídas el 23 de diciembre de 2026) quedan más abajo (una medición con MLX en un M5 Max indica 12–18×).' },
          { type: 'plain-terms', text: 'Whisper es el modelo abierto de reconocimiento de voz de OpenAI (licencia MIT). whisper.cpp lo ejecuta en local en el Mac: según el README de whisper.cpp (leído el 23 de diciembre de 2026), la inferencia en Apple Silicon se ejecuta por completo en la GPU mediante Metal. El audio no se sube y no hay tarifa por minuto. La tabla de velocidades contiene estimaciones orientativas de planificación, no pruebas de laboratorio de PromptQuorum. Las filas del M1 se apoyan en mediciones publicadas por la comunidad; detrás de las filas M2 a M5 no hay ninguna medición publicada, son estimaciones de planificación sin verificar.' },
        ],
        items: [
          'Large-v3 (orientativo): 2–3× tiempo real en M1, 10–12× en M5 Pro, 12–14× en M5 Max. Mediciones independientes (leídas el 23 de diciembre de 2026) dan 1,5× en un Mac mini M1 (whisper.cpp) y 3,4× en un M4 (MLX Whisper, 8 bits).',
          'Large-v3-turbo tiene 4 capas de decodificador en lugar de 32 y unas 8× la velocidad relativa de large-v3 en una A100 según el README de OpenAI (leído el 23 de diciembre de 2026); distil-large-v3 es 6,3× más rápido que large-v3 según su ficha de modelo.',
          'Metal es el valor por defecto de whisper.cpp en Apple Silicon y no necesita opción de compilación. Core ML es opcional: según el README, más de 3× más rápido que solo CPU, a cambio de convertir el modelo y de un primer arranque lento.',
          'Whisper en local no tiene tarifa por minuto, a diferencia de las API en la nube facturadas (OpenAI whisper-1: 0,006 $ por minuto, leído el 23 de diciembre de 2026), y el audio permanece en el equipo.',
          'MLX Whisper, WhisperKit y faster-whisper son alternativas a whisper.cpp; una prueba de terceros midió MLX Whisper 2,03× más rápido que whisper.cpp con large-v3-turbo (hardware no indicado).',
          'Apple indica el Mac mini con M6 y el Mac Studio con M5 Ultra como disponibles desde el 22 de septiembre de 2026 (solo la opción de 512 GB de memoria llega a finales de octubre); no se encontró ningún benchmark con método indicado para ninguno de los dos chips.',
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
        note: '×N tiempo real = N segundos de audio transcritos en 1 segundo. Las cifras son estimaciones orientativas de planificación, no mediciones de PromptQuorum. Las filas del M1 se apoyan en mediciones publicadas por la comunidad; detrás de las filas M2 a M5 no hay ninguna medición publicada, son estimaciones de planificación sin verificar. El hilo público de benchmarks de whisper.cpp (issue n.º 89, abierto el 25 de octubre de 2022) solo contiene resultados de la familia M1, el más reciente del 17 de enero de 2026 (leído el 23 de diciembre de 2026). Las mediciones independientes (leídas el 23 de diciembre de 2026) quedan más bajas o usan otro motor: una prueba con whisper.cpp v1.5.1 en un Mac mini M1 de 16 GB midió 1,50× con Metal y 1,57× con Core ML más Metal para large-v3 ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), autor muo); una prueba de [DevelopersIO](https://dev.classmethod.jp/articles/20260506-macscribe-mlx-whisper/) en un M4 de 32 GB con mlx-whisper 0.4.3 (8 bits) midió 3,44× para large y 10,82× para medium con un archivo de 38 minutos (6 de mayo de 2026); [Contra Collective](https://contracollective.com/blog/local-speech-to-text-whisper-parakeet-mlx-m5-max-2026) indica aproximadamente 12–18× para large-v3 y 20–30× para large-v3-turbo con MLX en un M5 Max; la entrada solo da un método parcial (M5 Max de 64 GB, MLX, un flujo, audio limpio en inglés) y no indica duración del audio, cuantización ni número de ejecuciones. Una publicación del foro coreano [PyTorchKR](https://discuss.pytorch.kr/t/gn-whisper-nvidia-4090-m1-m2-m3-mlx/3038) con fecha del 14 de diciembre de 2023 que resume una entrada de GeekNews indica tiempos para transcribir con Whisper un audio de 10 minutos: 216 s en un M1 Pro con MLX, 95 s en un M2 Ultra, 100 s en un M3 Max y 186 s en una RTX 4090 (i7, 64 GB); no indica el tamaño del modelo. Son cifras de terceros y no son directamente comparables con la tabla. Según la sala de prensa de Apple (leída el 23 de diciembre de 2026), el Mac mini con M6 parte de 1.069 € (educación 949 €; 16 GB de serie, hasta 32 GB, hasta 170 GB/s) y con M5 Pro de 2.019 € (1.899 €; hasta 64 GB, 307 GB/s). El Mac Studio con M5 Max parte de 2.499 $ y con M5 Ultra de 5.499 $ (precios de EE. UU., hasta 512 GB, 1,2 TB/s); los precios en tu país pueden variar. Los cuatro están disponibles desde el 22 de septiembre de 2026 y la opción de 512 GB llega a finales de octubre. No se encontró ningún benchmark con método indicado para el M6 ni el M5 Ultra.',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'Velocidad orientativa de Whisper large-v3 en tiempo real por chip de Apple Silicon, tal como se estima en esta página: M1 unas 2–3×, M5 Pro 10–12×, M5 Max 12–14× con Metal en whisper.cpp. PromptQuorum no midió estas cifras; solo los valores del M1 se apoyan en mediciones de la comunidad.',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Tamaños de modelos Whisper: ¿cuál deberías usar?',
        tableFormat: true,
        columns: ['Modelo', 'Parámetros', 'Tamaño en disco', 'Uso de RAM', 'Velocidad vs large-v3', 'Ideal para'],
        rows: [
          { modelo: 'tiny', 'parámetros': '39M', 'tamaño en disco': '75 MiB', 'uso de ram': '~273 MB', 'velocidad vs large-v3': '~10×', 'ideal para': 'Tiempo real, menor precisión' },
          { modelo: 'base', 'parámetros': '74M', 'tamaño en disco': '142 MiB', 'uso de ram': '~388 MB', 'velocidad vs large-v3': '~7×', 'ideal para': 'Tiempo real en Mac antiguos' },
          { modelo: 'small', 'parámetros': '244M', 'tamaño en disco': '466 MiB', 'uso de ram': '~852 MB', 'velocidad vs large-v3': '~4×', 'ideal para': 'Equilibrio velocidad/calidad' },
          { modelo: 'medium', 'parámetros': '769M', 'tamaño en disco': '1,5 GiB', 'uso de ram': '~2,1 GB', 'velocidad vs large-v3': '~2×', 'ideal para': 'Alta calidad, más lento' },
          { modelo: 'large-v3', 'parámetros': '1,55B', 'tamaño en disco': '2,9 GiB', 'uso de ram': '~3,9 GB', 'velocidad vs large-v3': '1×', 'ideal para': 'Mejor precisión' },
          { modelo: 'large-v3-turbo', 'parámetros': '809M', 'tamaño en disco': '1,5 GiB', 'uso de ram': 'no indicado', 'velocidad vs large-v3': '~8×', 'ideal para': 'Equilibrio velocidad/calidad' },
          { modelo: 'distil-large-v3', 'parámetros': '756M', 'tamaño en disco': '1,4 GiB', 'uso de ram': 'no indicado', 'velocidad vs large-v3': '6,3× (ficha modelo)', 'ideal para': 'Más rápido que large-v3' },
        ],
        note: 'Los tamaños en disco son los de los archivos ggml listados en Hugging Face (ggerganov/whisper.cpp; distil-large-v3 del repositorio distil-whisper), leídos el 23 de diciembre de 2026. La memoria es la cifra del README de whisper.cpp por modelo (lista la familia large, no large-v3-turbo ni distil-large-v3). La velocidad relativa es la cifra del README de OpenAI, medida en una A100 con el código PyTorch de referencia, y la ficha de modelo de distil-whisper para distil-large-v3; en un Mac las velocidades difieren. La ficha de distil-whisper indica un WER en formato corto de 9,7 % para distil-large-v3 frente a 8,4 % para large-v3 en su mezcla de pruebas, así que la ganancia de velocidad cuesta algo de precisión. OpenAI puntúa coreano, japonés y mandarín con la tasa de error de caracteres en lugar de la tasa de error de palabras. PromptQuorum no pudo rastrear a una fuente primaria valores de WER en inglés por modelo para las compilaciones ggml, así que no muestra ninguno.',
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine: ¿qué backend elegir?',
        content: [
          'Whisper en Apple Silicon tiene tres vías de aceleración, cada una con sus compromisos.',
          '',
          'Metal (mediante whisper.cpp) — por defecto: según el README de whisper.cpp (leído el 23 de diciembre de 2026), la inferencia en Apple Silicon se ejecuta por completo en la GPU mediante Metal. No necesita opción de compilación ni conversión y funciona en todos los chips M. Ideal para: la mayoría de usuarios y la configuración más sencilla.',
          '',
          'Core ML (codificador opcional) — avanzado: el README indica que el codificador Core ML se ejecuta en el Apple Neural Engine y es más de 3× más rápido que la ejecución solo en CPU, con un primer arranque lento mientras el ANE compila el modelo. Necesita un modelo Core ML generado (./models/generate-coreml-model.sh) y una compilación con -DWHISPER_COREML=1. Una prueba con whisper.cpp v1.5.1 en un Mac mini M1 de 16 GB midió el codificador de large-v3 bajando de 2.855 a 1.944 ms por ejecución y el archivo completo de 1.489 s (Metal) a 1.422 s (Core ML más Metal), alrededor de un 4,5 % ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), autor muo, leído el 23 de diciembre de 2026). Ideal para: cargas dominadas por el codificador cuando el tiempo de preparación es aceptable.',
          '',
          'Apple Neural Engine (ANE) — accesible mediante Core ML. El README enlaza además ANEForge, que describe como unas 2× más rápido que el codificador Core ML de tiny a medium. Ideal para: probar la descarga del codificador; el README no da cifras de batería.',
          '',
          'Guía de decisión: primera configuración → Metal (whisper.cpp). large-v3 más rápido en un Mac reciente → medir Metal, Core ML más Metal y MLX Whisper con tu propio audio (paso 6 de la configuración). Micrófono en directo → whisper-stream con Metal.',
        ],
        items: [
          'Metal (whisper.cpp): por defecto en Apple Silicon, sin conversión',
          'Core ML: codificador opcional en el Neural Engine, README: más de 3× más rápido que solo CPU, requiere conversión',
          'Neural Engine: accesible mediante Core ML; una prueba en M1 midió alrededor de un 4,5 % sobre Metal solo',
        ],
      },
      setup: {
        id: 'setup',
        title: 'Configuración: whisper.cpp con aceleración Metal',
        numberedItems: [
          { title: 'Instalar dependencias', whyItMatters: 'xcode-select --install (herramientas de Xcode)\nbrew install cmake ffmpeg (compilación y conversión de audio)' },
          { title: 'Clonar y compilar whisper.cpp (Metal por defecto)', whyItMatters: 'git clone https://github.com/ggml-org/whisper.cpp\ncd whisper.cpp\ncmake -B build\ncmake --build build -j --config Release\n./build/bin/whisper-cli -h' },
          { title: 'Descargar un modelo', whyItMatters: 'bash ./models/download-ggml-model.sh small (466 MiB, tiempo real)\nbash ./models/download-ggml-model.sh large-v3 (2,9 GiB, mejor precisión)\nbash ./models/download-ggml-model.sh large-v3-turbo (1,5 GiB, más rápido)' },
          { title: 'Transcribir un archivo de audio', whyItMatters: './build/bin/whisper-cli -m models/ggml-large-v3.bin -f /path/to/audio.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -oj (JSON)\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -l es (indicar idioma)' },
          { title: 'Convertir antes el audio que no sea WAV (whisper-cli lee WAV de 16 bits)', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f output.wav' },
          { title: 'Medir tu propio Mac', whyItMatters: 'time ./build/bin/whisper-cli -m models/ggml-small.bin -f audio.wav\nMúltiplo de tiempo real = duración del audio ÷ segundos transcurridos\n./build/bin/whisper-bench -m models/ggml-small.bin (solo codificador)' },
        ],
      },
      realtime: {
        id: 'realtime',
        title: 'Transcripción en streaming en tiempo real (micrófono en vivo)',
        content: [
          'Para transcripción en directo desde el micrófono — asistentes de voz, transcripción de reuniones, herramientas de accesibilidad.',
          '',
          'Opción 1: ejemplo stream de whisper.cpp (compilar con -DWHISPER_SDL2=ON; requiere SDL2, por ejemplo brew install sdl2)',
          './build/bin/whisper-stream -m models/ggml-small.bin -t 8 --step 500 --length 5000',
          '# --step 500: procesar cada 500 ms',
          '# --length 5000: conservar los últimos 5 segundos de contexto',
          '',
          'Opción 2: Python con faster-whisper (ver el bloque de código de abajo). En Mac se ejecuta en la CPU: el README de CTranslate2 (leído el 23 de diciembre de 2026) indica el soporte de GPU de Apple solo como experimental (device="mps"), y device="auto" elige siempre la CPU.',
          '',
          'Una latencia en un M5 Pro de unos 200 ms (small), 400–600 ms (large-v3-turbo) y 0,8–1,2 s (large-v3) por detrás del tiempo real es una estimación sin fuente, no una medición de PromptQuorum ni procede de una medición publicada; la longitud del fragmento (--step, --length) se suma.',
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
        note: 'Estimación sin fuente en un M5 Pro, no medida por PromptQuorum ni tomada de una medición publicada: reconocimiento de voz unos 300 ms, modelo de lenguaje unos 700 ms, síntesis de voz unos 200 ms, alrededor de 1,2 segundos de extremo a extremo. El código ejecuta Whisper con faster-whisper en la CPU; whisper.cpp con Metal es la alternativa.',
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Mejor configuración de Whisper según el modelo de Mac',
        tableFormat: true,
        columns: ['Configuración Mac', 'Modelo recomendado', 'Múltiplo de tiempo real', 'Caso de uso'],
        rows: [
          { 'configuración mac': 'M1/M2 base 8GB', 'modelo recomendado': 'small', 'múltiplo de tiempo real': '12–14×', 'caso de uso': 'Transcripción ligera' },
          { 'configuración mac': 'M1/M2 base 16GB', 'modelo recomendado': 'small o distil-large-v3', 'múltiplo de tiempo real': '12–14× (small)', 'caso de uso': 'Uso general' },
          { 'configuración mac': 'M3/M4 base', 'modelo recomendado': 'distil-large-v3', 'múltiplo de tiempo real': 'Sin cifra para Mac (ver nota)', 'caso de uso': 'Mejor calidad, aún rápido' },
          { 'configuración mac': 'M5 base 32GB', 'modelo recomendado': 'large-v3-turbo', 'múltiplo de tiempo real': 'Sin cifra para Mac (ver nota)', 'caso de uso': 'Velocidad + calidad' },
          { 'configuración mac': 'M5 Pro 36–64GB', 'modelo recomendado': 'large-v3', 'múltiplo de tiempo real': '10–12×', 'caso de uso': 'Máxima precisión' },
          { 'configuración mac': 'M5 Pro + LLM simultáneo', 'modelo recomendado': 'large-v3 + Llama 3.1 8B', 'múltiplo de tiempo real': 'no medido', 'caso de uso': 'Asistente de voz' },
          { 'configuración mac': 'M5 Max 128GB', 'modelo recomendado': 'large-v3 + LLM + TTS', 'múltiplo de tiempo real': '12–14×', 'caso de uso': 'Stack multimodal completo' },
        ],
        note: 'Los múltiplos son estimaciones orientativas acordes con la tabla anterior, no mediciones. Para distil-large-v3 y large-v3-turbo la tabla no da un múltiplo para Mac: sus velocidades relativas publicadas (6,3× y unas 8× frente a large-v3) proceden de otro hardware y no se traducen en una cifra para Mac. Para un asistente de voz en tiempo real, small o large-v3-turbo dan la latencia más baja. Para transcribir reuniones o podcasts, large-v3 da la mayor precisión, con un retraso de uno a dos segundos (estimación sin fuente). La fila con un LLM simultáneo no muestra múltiplo: PromptQuorum no leyó ninguna medición con Whisper y un LLM a la vez.',
      },
      backends: {
        id: 'backends',
        title: 'Otros motores de Whisper en Mac: MLX Whisper, WhisperKit, faster-whisper',
        content: 'whisper.cpp es solo una de varias formas de ejecutar Whisper en un Mac. La tabla lista las principales alternativas con la fecha de su última versión, leída el 23 de diciembre de 2026 en el repositorio de cada proyecto. mlx-whisper no tiene versión desde el 29 de agosto de 2025 y el último cambio en su carpeta de ml-explore/mlx-examples es del 15 de diciembre de 2025, más de 12 meses antes de esta lectura; comprueba que se mantiene antes de depender de él. Los resultados de velocidad de la última columna son de terceros, están atribuidos y no los midió PromptQuorum.',
        tableFormat: true,
        columns: ['Motor', 'Se ejecuta en', 'Última versión', 'Resultado de terceros'],
        rows: [
          { motor: '[whisper.cpp](https://github.com/ggml-org/whisper.cpp)', 'se ejecuta en': 'GPU (Metal), Core ML opcional', 'última versión': 'v1.9.6, 23 nov 2026', 'resultado de terceros': 'Base de la tabla anterior' },
          { motor: '[mlx-whisper](https://github.com/ml-explore/mlx-examples/tree/main/whisper)', 'se ejecuta en': 'GPU (MLX)', 'última versión': '0.4.3, 29 ago 2025', 'resultado de terceros': '2,03× vs whisper.cpp, una prueba' },
          { motor: '[WhisperKit](https://github.com/argmaxinc/argmax-oss-swift)', 'se ejecuta en': 'Core ML (Swift)', 'última versión': 'v1.2.0, 18 dic 2026', 'resultado de terceros': 'M4: 2,22 s, un clip' },
          { motor: '[faster-whisper](https://github.com/SYSTRAN/faster-whisper)', 'se ejecuta en': 'CPU (GPU experimental)', 'última versión': 'v1.2.1, 31 oct 2025', 'resultado de terceros': 'M4: 6,96 s (CPU, int8, beam 1), un clip' },
          { motor: '[parakeet-mlx](https://github.com/senstella/parakeet-mlx) (no es Whisper)', 'se ejecuta en': 'GPU (MLX)', 'última versión': 'Sin versión en GitHub; push 15 dic 2026', 'resultado de terceros': 'M4: 0,50 s (modelo v2), un clip' },
        ],
        note: 'La cifra de 2,03× procede de una entrada de blog del 9 de enero de 2026 ([notes.billmill.org](https://notes.billmill.org/dev_blog/2026/01/updated_my_mlx_whisper_vs._whisper.cpp_benchmark.html)): large-v3-turbo, 13,135 s frente a 26,704 s en 10 ejecuciones con hyperfine, hardware no indicado. Los tiempos de un solo clip proceden del README de [anvanvan/mac-whisper-speedtest](https://github.com/anvanvan/mac-whisper-speedtest) para un MacBook Pro M4 de 24 GB (leído el 23 de diciembre de 2026): un clip (duración no indicada) y modelos distintos por fila, por lo que muestran un orden para esa prueba, no una clasificación general. La fila de faster-whisper usó large-v3-turbo en la CPU con int8 y beam 1; la de parakeet-mlx usó parakeet-tdt-0.6b-v2, no v3. Parakeet TDT 0.6B v3 (NVIDIA, CC BY 4.0) cubre 25 idiomas europeos, frente a los 99 de Whisper.',
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: 'Whisper local vs servicios de transcripción en la nube',
        tableFormat: true,
        columns: ['Métrica', 'Whisper local (M5 Pro)', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { 'métrica': 'Coste por hora de audio', 'whisper local (m5 pro)': '0 $ por minuto', 'google speech-to-text': '0,96–1,44 $', 'openai whisper api': '0,36 $ (whisper-1)', assemblyai: '0,15–0,21 $' },
          { 'métrica': 'Base del precio', 'whisper local (m5 pro)': 'Sin tarifa por minuto', 'google speech-to-text': 'V2 0,016 $/min, V1 0,024 $/min (sin registro de datos)', 'openai whisper api': 'whisper-1 0,006 $/min', assemblyai: 'Universal-2 0,15 $/h, STT-3.7 0,21 $/h' },
          { 'métrica': 'Latencia', 'whisper local (m5 pro)': '~0,2–1,2 s (estimación sin fuente)', 'google speech-to-text': 'Sin cifra leída', 'openai whisper api': 'Sin cifra leída', assemblyai: 'Sin cifra leída' },
          { 'métrica': 'Privacidad', 'whisper local (m5 pro)': 'El audio queda en el Mac', 'google speech-to-text': 'Enviado a Google', 'openai whisper api': 'Enviado a OpenAI', assemblyai: 'Enviado a AssemblyAI' },
          { 'métrica': 'Funciona sin conexión', 'whisper local (m5 pro)': 'Sí', 'google speech-to-text': 'No', 'openai whisper api': 'No', assemblyai: 'No' },
          { 'métrica': 'Idiomas', 'whisper local (m5 pro)': '99', 'google speech-to-text': '125', 'openai whisper api': '99', assemblyai: '32 (STT-3.7)' },
          { 'métrica': 'Configuración', 'whisper local (m5 pro)': 'Compilar y descargar un modelo', 'google speech-to-text': 'Clave de API', 'openai whisper api': 'Clave de API', assemblyai: 'Clave de API' },
        ],
        note: 'Coste mensual con 8 horas de audio al día (240 horas): Google 230 $ (V2) a 346 $ (V1 sin registro de datos), OpenAI whisper-1 86 $ (gpt-4o-mini-transcribe 0,003 $ por minuto: 43 $), AssemblyAI 36 a 50 $, local 0 $ de tarifa por minuto más electricidad. Son precios de lista de los proveedores, facturados en dólares estadounidenses, leídos el 23 de diciembre de 2026 en [developers.openai.com/api/docs/pricing](https://developers.openai.com/api/docs/pricing), [cloud.google.com/speech-to-text/pricing](https://cloud.google.com/speech-to-text/pricing) y [assemblyai.com/pricing](https://www.assemblyai.com/pricing); AssemblyAI indica un crédito gratuito de 50 $. Para trabajo sensible (medicina, derecho, periodismo), la transcripción local mantiene el audio en el equipo en lugar de en el servidor de un tercero; no es asesoramiento legal ni de cumplimiento, y el cumplimiento depende de más que del lugar de transcripción. Cálculo de amortización de ejemplo para un Mac comprado solo para transcribir: un Mac mini con M5 Pro a 1.699 $ (precio en EE. UU., Apple, leído el 23 de diciembre de 2026) tardaría, con 240 horas al mes, unos 5 meses (Google V1) a 20 meses (OpenAI whisper-1) y de 34 a 47 meses con AssemblyAI, sin contar la electricidad ni los demás usos del Mac; es solo un cálculo ilustrativo y grueso.',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'Whisper local en un M5 Pro frente a precios de lista de reconocimiento de voz en la nube (leídos el 23 de diciembre de 2026): sin tarifa por minuto frente a 0,15–1,44 $ por hora, con el audio en el Mac.',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: '¿Es Whisper más rápido que las API en la nube?', a: 'Depende de la duración del audio y de la red. Una ejecución local no necesita subida, y la cifra orientativa de large-v3 en un M5 Pro es de 10–12× tiempo real (ver la tabla). Las API en la nube añaden tiempo de subida y de cola; no se leyó ninguna latencia de proveedor para esta página, así que PromptQuorum no compara la latencia. En local no hay tarifa por minuto.' },
          { q: '¿Puede Whisper manejar varios hablantes?', a: 'Whisper no nombra a los hablantes; devuelve texto con marcas de tiempo. whisper.cpp tiene una opción experimental tinydiarize (modelo small.en-tdrz con la opción -tdrz) que marca los cambios de hablante en inglés como [SPEAKER_TURN]. Saber quién habló requiere una herramienta de diarización aparte.' },
          { q: '¿Qué idiomas admite?', a: 'Según el README de OpenAI (leído el 23 de diciembre de 2026), Whisper admite 99 idiomas con detección automática, y el rendimiento varía mucho según el idioma. OpenAI puntúa coreano, japonés, mandarín y cantonés con la tasa de error de caracteres. La discusión n.º 2363 de OpenAI dice que large-v3-turbo rinde de forma similar a large-v2 pero se degrada más en algunos idiomas como el tailandés y el cantonés, y que no se entrenó para traducir.' },
          { q: '¿Qué modelo de Whisper tiene la mejor relación velocidad/calidad?', a: 'Para tiempo real, large-v3-turbo o distil-large-v3 son las opciones habituales. Large-v3-turbo tiene 4 capas de decodificador en lugar de 32 y unas 8× la velocidad relativa de large-v3 en la tabla A100 de OpenAI; distil-large-v3 es 6,3× más rápido que large-v3 según su ficha de modelo, con un WER en formato corto de 9,7 % frente a 8,4 % de large-v3.' },
          { q: '¿Whisper maneja acentos o hablantes no nativos?', a: 'Sí, pero la precisión varía. La ficha de modelo de OpenAI (leída el 23 de diciembre de 2026) indica un rendimiento desigual según acentos y dialectos. Prueba el modelo con grabaciones de los hablantes reales en lugar de fiarte de una cifra general.' },
          { q: '¿Sirve Whisper para podcasts y música?', a: 'Los podcasts hablados son el uso típico. La música con letra suele dar malos resultados porque Whisper está entrenado para voz; prueba primero un fragmento o usa un modelo especializado.' },
          { q: '¿Qué tan preciso es Whisper con terminología técnica?', a: 'Los términos muy especializados pueden transcribirse mal. Usa un prompt de vocabulario si tu herramienta lo ofrece (consulta whisper-cli -h) y revisa nombres y jerga en el resultado.' },
          { q: '¿Puedo ejecutar varias instancias de Whisper en un Mac?', a: 'La memoria es el primer límite. El README de whisper.cpp indica unos 3,9 GB para el modelo large (leído el 23 de diciembre de 2026); un Mac con 36 GB de memoria unificada tiene espacio para varias instancias junto al sistema y otras apps, pero las ejecuciones en paralelo comparten la misma GPU y cada una va más lenta. PromptQuorum no ha medido ejecuciones simultáneas.' },
          { q: '¿Puede un MacBook Pro M1 ejecutar Whisper?', a: 'Sí. whisper.cpp funciona en chips de la familia M1 mediante Metal, y la tabla da como cifra orientativa 3–4× tiempo real para large-v3 en un M1 Pro (2–3× en un M1). Una prueba independiente en un Mac mini M1 de 16 GB midió 1,50× para large-v3 con whisper.cpp v1.5.1 ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), autor muo, leído el 23 de diciembre de 2026); los modelos más pequeños son varias veces más rápidos. El modelo large necesita unos 3,9 GB de memoria según el README.' },
          { q: '¿Es más rápido whisper.cpp o MLX Whisper en Mac?', a: 'Depende del hardware, el modelo y la compilación. Una prueba de terceros (entrada de blog del 9 de enero de 2026, hardware no indicado) midió MLX Whisper 2,03× más rápido que whisper.cpp con large-v3-turbo (13,135 s frente a 26,704 s). Una prueba de un solo clip en un MacBook Pro M4 de 24 GB (duración del clip no indicada) midió 1,02 s para mlx-whisper y 1,23 s para whisper.cpp con Core ML (large-v3-turbo-q5_0). Mide con tu propio audio (paso 6 de la configuración).' },
          { q: '¿Usa faster-whisper la GPU del Mac?', a: 'No por defecto. El README de CTranslate2 (leído el 23 de diciembre de 2026) indica soporte de CPU ARM64 incluido Apple Accelerate y soporte de GPU de Apple solo como experimental mediante device="mps"; device="auto" elige siempre la CPU. Para usar la GPU en Mac, whisper.cpp (Metal) y MLX Whisper son las opciones habituales.' },
        ],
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
      description: 'Whisper en Mac: velocidades orientativas con Metal de M1 a M5, configuración de whisper.cpp, Core ML, MLX Whisper y transcripción en tiempo real.',
      url: 'https://www.promptquorum.com/es/local-llms/apple-silicon-whisper-metal-benchmark',
      inLanguage: 'es',
      datePublished: '2026-05-15',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-ar.webp',
    title: '⁨Whisper⁩ على ⁨Apple Silicon 2026⁩: اختبارات ⁨Metal⁩ المرجعية، إعداد ⁨Core ML⁩، دليل ⁨M1⁩–⁨M5⁩',
    seoTitle: '⁨Whisper⁩ على ⁨Apple Silicon⁩: أداء ⁨Metal⁩ ⁨M1⁩–⁨M5⁩',
    intro: 'التعرّف على الكلام بـ Whisper على Apple Silicon: سرعات Metal وCore ML الإرشادية من M1 حتى M5 Max، وخلفيات أخرى، ودليل الإعداد، واختيار النموذج، والنسخ في الوقت الفعلي.',
    metaDescription: 'Whisper على Mac: سرعات Metal الإرشادية من M1 إلى M5، وهل يعمل على MacBook M1، وإعداد whisper.cpp، وCore ML وMLX Whisper، والنسخ في الوقت الفعلي.',
    twitterDescription: 'Whisper على Apple Silicon: سرعات Metal الإرشادية M1–M5، وإعداد whisper.cpp، ومقارنة Core ML وMLX Whisper، ودليل STT في الوقت الفعلي.',
    publishDate: '2026-05-15',
    dateModified: '2026-12-23',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3', 'Whisper large-v3-turbo', 'distil-large-v3', 'MLX Whisper', 'WhisperKit', 'faster-whisper', 'Parakeet TDT 0.6B v3'],
    current_hardware_mentioned: ['M1', 'M4', 'M5 Pro', 'M5 Max', 'M6', 'M5 Ultra'],
    audience: 'مستخدمو Mac الذين ينفّذون التعرّف على الكلام محليًا.',
    readTime: '14 دقيقة للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper على Mac', 'التعرف على الكلام محليًا', 'النسخ في الوقت الفعلي', 'اختبارات Apple Silicon'],
    leadAnswerBlock: '**يعمل Whisper large-v3 بسرعة إرشادية تبلغ نحو 10–12× الوقت الفعلي على M5 Pro عبر خلفية Metal في whisper.cpp، ويكون large-v3-turbo أسرع. هذه الأرقام تقديرات تخطيطية غير مُتحقَّق منها وليست قياسات من PromptQuorum. النسخ بلا اتصال وبلا رسوم لكل دقيقة.**',
    quickAnswerTop: {
      question: 'ما سرعة Whisper على Mac؟',
      answer: 'تقديرات إرشادية وليست قياسات من PromptQuorum: tiny نحو 32–55× الوقت الفعلي، وsmall نحو 12–30×، وlarge-v3 نحو 2–12× (شرائح الطراز الأساسي وPro، من M1 إلى M5 Pro).',
      bullets: [
        'Tiny: 32–55× الوقت الفعلي (سريع، دقة أقل)',
        'Small: 12–30× الوقت الفعلي (متوازن)',
        'Large-v3-turbo: أسرع من large-v3 دون رقم لأجهزة Mac (توازن السرعة والجودة)',
        'Large-v3: 2–12× الوقت الفعلي (أعلى دقة)',
        'Metal GPU هو الافتراضي في whisper.cpp',
        'بلا رسوم للدقيقة وبلا اتصال بالكامل',
      ],
      updatedDate: '2026-12-23',
    },
    toc: [
      { label: 'أبرز النقاط', anchor: '#key-takeaways' },
      { label: 'جدول الأداء الكامل (M1–M5)', anchor: '#table' },
      { label: 'أحجام نماذج Whisper', anchor: '#model-sizes' },
      { label: 'Metal مقابل Core ML مقابل ANE', anchor: '#metal-vs-coreml' },
      { label: 'الإعداد: whisper.cpp', anchor: '#setup' },
      { label: 'البث في الوقت الفعلي', anchor: '#realtime' },
      { label: 'مسار المساعد الصوتي', anchor: '#integration' },
      { label: 'أفضل تهيئة لكل جهاز Mac', anchor: '#model-choice' },
      { label: 'خلفيات Whisper الأخرى', anchor: '#backends' },
      { label: 'STT المحلي مقابل السحابي', anchor: '#cloud-comparison' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'مقالات ذات صلة', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'على Apple Silicon يشغّل whisper.cpp نموذج Whisper على وحدة GPU عبر Metal، وتعطي هذه الصفحة سرعة إرشادية لـ large-v3 تبلغ نحو 2–3× الوقت الفعلي على M1 الأصلي و10–14× على M5 Pro وM5 Max، بينما تأتي معظم القياسات المستقلة (قُرئت في 23 ديسمبر 2026) أقل (ويورد قياس واحد بـ MLX على M5 Max نحو 12–18×).' },
          { type: 'plain-terms', text: 'Whisper نموذج مفتوح من OpenAI للتعرّف على الكلام (رخصة MIT). على Mac يشغّله whisper.cpp على الجهاز نفسه: وفق ملف README الخاص بـ whisper.cpp (قُرئ في 23 ديسمبر 2026) يعمل الاستدلال على Apple Silicon بالكامل على GPU عبر Metal. لا يُرفع الصوت ولا توجد رسوم لكل دقيقة. جدول السرعات يضم تقديرات إرشادية للتخطيط وليس اختبارات مخبرية من PromptQuorum. تستند صفوف M1 إلى قياسات نشرها المجتمع؛ ولا يقف وراء صفوف M2 إلى M5 أي قياس منشور، فهي تقديرات تخطيطية غير مُتحقَّق منها.' },
        ],
        items: [
          'large-v3 (إرشادي): 2–3× الوقت الفعلي على M1، و10–12× على M5 Pro، و12–14× على M5 Max. تشير قياسات مستقلة (قُرئت في 23 ديسمبر 2026) إلى 1.5× على M1 Mac mini (whisper.cpp) و3.4× على M4 (MLX Whisper، 8 بت).',
          'يملك large-v3-turbo أربع طبقات فك ترميز بدلًا من 32، وسرعته النسبية على A100 نحو 8 أضعاف large-v3 وفق README من OpenAI (قُرئ في 23 ديسمبر 2026)؛ أما distil-large-v3 فهو أسرع 6.3 مرة من large-v3 وفق بطاقة النموذج.',
          'Metal هو الخيار الافتراضي في whisper.cpp على Apple Silicon ولا يحتاج إلى خيار بناء. Core ML اختياري: وفق README أسرع بأكثر من 3 أضعاف من التنفيذ على CPU فقط، مقابل خطوة تحويل النموذج وبطء التشغيل الأول.',
          'لا توجد رسوم لكل دقيقة في Whisper المحلي، بخلاف واجهات السحابة المحاسَبة بالاستخدام (OpenAI whisper-1: 0.006 دولار للدقيقة، قُرئ في 23 ديسمبر 2026)، ويبقى الصوت على الجهاز.',
          'MLX Whisper وWhisperKit وfaster-whisper بدائل لـ whisper.cpp؛ وقد قاس اختبار من طرف ثالث أن MLX Whisper أسرع 2.03 مرة من whisper.cpp مع large-v3-turbo (العتاد غير مذكور).',
          'تذكر Apple أن Mac mini بشريحة M6 وMac Studio بشريحة M5 Ultra متاحان منذ 22 سبتمبر 2026 (خيار ذاكرة 512GB وحده يتأخر إلى أواخر أكتوبر)؛ ولم يُعثر على اختبار أداء بمنهج معلن لأي من الشريحتين.',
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
        note: '×N الوقت الفعلي = نسخ N ثانية من الصوت في ثانية واحدة. الأرقام تقديرات إرشادية للتخطيط وليست قياسات من PromptQuorum. تستند صفوف M1 إلى قياسات نشرها المجتمع؛ ولا يقف وراء صفوف M2 إلى M5 أي قياس منشور، فهي تقديرات تخطيطية غير مُتحقَّق منها. يضم سجل الأداء العام لـ whisper.cpp (القضية #89، فُتحت في 25 أكتوبر 2022) نتائج عائلة M1 فقط، وأحدثها بتاريخ 17 يناير 2026 (قُرئ في 23 ديسمبر 2026)، لذا فإن صفوف M2 إلى M5 تقديرات. القياسات المستقلة (قُرئت في 23 ديسمبر 2026) أقل أو تستخدم خلفية أخرى: قاس تشغيل بـ whisper.cpp v1.5.1 على M1 Mac mini بذاكرة 16GB نموذج large-v3 بسرعة 1.50× مع Metal و1.57× مع Core ML وMetal ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f)، المؤلف muo)؛ وقاس اختبار [DevelopersIO](https://dev.classmethod.jp/articles/20260506-macscribe-mlx-whisper/) على M4 بذاكرة 32GB مع mlx-whisper 0.4.3 (8 بت) سرعة 3.44× لـ large و10.82× لـ medium على ملف مدته 38 دقيقة (6 مايو 2026)؛ وتذكر [Contra Collective](https://contracollective.com/blog/local-speech-to-text-whisper-parakeet-mlx-m5-max-2026) نحو 12–18× لـ large-v3 ونحو 20–30× لـ large-v3-turbo مع MLX على M5 Max؛ وتعرض التدوينة منهجًا جزئيًا فقط (M5 Max بذاكرة 64GB، وMLX، وتدفق واحد، وصوت إنجليزي نظيف) دون ذكر مدة الصوت أو التكميم أو عدد مرات التشغيل. وتورد مشاركة بتاريخ 14 ديسمبر 2023 في منتدى [PyTorchKR](https://discuss.pytorch.kr/t/gn-whisper-nvidia-4090-m1-m2-m3-mlx/3038) الكوري تلخّص خبرًا من GeekNews أزمنة نسخ ملف صوتي مدته 10 دقائق بـ Whisper: 216 ثانية على M1 Pro مع MLX، و95 ثانية على M2 Ultra، و100 ثانية على M3 Max، و186 ثانية على RTX 4090 (معالج i7، ذاكرة 64GB)؛ ولا يذكر حجم النموذج. هذه أرقام أطراف ثالثة ولا تقارَن مباشرة بالجدول. وفق غرفة أخبار Apple (قُرئت في 23 ديسمبر 2026) يبدأ Mac mini بشريحة M6 من 899 دولارًا (16GB قياسية، حتى 32GB، حتى 170GB/s) وبشريحة M5 Pro من 1,699 دولارًا (حتى 64GB، 307GB/s)، ويبدأ Mac Studio بشريحة M5 Max من 2,499 دولارًا وبشريحة M5 Ultra من 5,499 دولارًا (حتى 512GB، 1.2TB/s). الأربعة متاحة منذ 22 سبتمبر 2026 وخيار 512GB يتأخر إلى أواخر أكتوبر. لم يُعثر على اختبار أداء بمنهج معلن لـ M6 أو M5 Ultra.',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'سرعة Whisper large-v3 الإرشادية في الوقت الفعلي لكل شريحة Apple Silicon كما قُدِّرت في هذه الصفحة: نحو 2–3× على M1، و10–12× على M5 Pro، و12–14× على M5 Max عبر Metal في whisper.cpp. لم تقس PromptQuorum هذه الأرقام؛ وتستند قيم M1 وحدها إلى قياسات المجتمع.',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'أحجام نماذج Whisper: أيها يجب أن تستخدم؟',
        tableFormat: true,
        columns: ['النموذج', 'المعاملات', 'الحجم على القرص', 'استخدام RAM', 'السرعة مقابل large-v3', 'مثالي لـ'],
        rows: [
          { 'النموذج': 'tiny', 'المعاملات': '39M', 'الحجم على القرص': '75 MiB', 'استخدام ram': 'نحو 273 MB', 'السرعة مقابل large-v3': 'نحو 10×', 'مثالي لـ': 'الوقت الفعلي، أدنى دقة' },
          { 'النموذج': 'base', 'المعاملات': '74M', 'الحجم على القرص': '142 MiB', 'استخدام ram': 'نحو 388 MB', 'السرعة مقابل large-v3': 'نحو 7×', 'مثالي لـ': 'الوقت الفعلي على أجهزة Mac الأقدم' },
          { 'النموذج': 'small', 'المعاملات': '244M', 'الحجم على القرص': '466 MiB', 'استخدام ram': 'نحو 852 MB', 'السرعة مقابل large-v3': 'نحو 4×', 'مثالي لـ': 'توازن السرعة والجودة' },
          { 'النموذج': 'medium', 'المعاملات': '769M', 'الحجم على القرص': '1.5 GiB', 'استخدام ram': 'نحو 2.1 GB', 'السرعة مقابل large-v3': 'نحو 2×', 'مثالي لـ': 'جودة عالية، أبطأ' },
          { 'النموذج': 'large-v3', 'المعاملات': '1.55B', 'الحجم على القرص': '2.9 GiB', 'استخدام ram': 'نحو 3.9 GB', 'السرعة مقابل large-v3': '1×', 'مثالي لـ': 'أعلى دقة' },
          { 'النموذج': 'large-v3-turbo', 'المعاملات': '809M', 'الحجم على القرص': '1.5 GiB', 'استخدام ram': 'غير مذكور', 'السرعة مقابل large-v3': 'نحو 8×', 'مثالي لـ': 'توازن السرعة والجودة' },
          { 'النموذج': 'distil-large-v3', 'المعاملات': '756M', 'الحجم على القرص': '1.4 GiB', 'استخدام ram': 'غير مذكور', 'السرعة مقابل large-v3': '6.3× (بطاقة النموذج)', 'مثالي لـ': 'أسرع من large-v3' },
        ],
        note: 'أحجام القرص هي أحجام ملفات ggml المعروضة على Hugging Face (ggerganov/whisper.cpp؛ وdistil-large-v3 من مستودع distil-whisper)، وقد قُرئت في 23 ديسمبر 2026. الذاكرة هي رقم README الخاص بـ whisper.cpp لكل نموذج (يذكر عائلة large فقط، لا large-v3-turbo ولا distil-large-v3). السرعة النسبية هي رقم README من OpenAI على A100 بشيفرة PyTorch المرجعية، وبطاقة distil-whisper لـ distil-large-v3؛ وتختلف السرعات على Mac. تذكر بطاقة distil-whisper معدل WER للمقاطع القصيرة بنسبة 9.7% لـ distil-large-v3 مقابل 8.4% لـ large-v3، فمكسب السرعة يكلّف بعض الدقة. تقيّم OpenAI الكورية واليابانية والصينية (الماندرين) بمعدل خطأ الأحرف بدل معدل خطأ الكلمات. لم تتمكن PromptQuorum من ردّ قيم WER الإنجليزية لكل نموذج في إصدارات ggml إلى مصدر أولي، لذا لا تنشر أيًّا منها.',
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal مقابل Core ML مقابل Apple Neural Engine: أي خلفية تختار؟',
        content: [
          'لـ Whisper على Apple Silicon ثلاثة مسارات تسريع، ولكل منها مقايضاته.',
          '',
          'Metal (عبر whisper.cpp) — الافتراضي: وفق README الخاص بـ whisper.cpp (قُرئ في 23 ديسمبر 2026) يعمل الاستدلال على Apple Silicon بالكامل على GPU عبر Metal. لا يحتاج إلى خيار بناء ولا إلى تحويل ويعمل على جميع شرائح M. مناسب لـ: معظم المستخدمين وأبسط إعداد.',
          '',
          'Core ML (مشفّر اختياري) — متقدم: يذكر README أن مشفّر Core ML يعمل على Apple Neural Engine وأنه أسرع بأكثر من 3 أضعاف من التنفيذ على CPU فقط، مع بطء التشغيل الأول أثناء ترجمة النموذج في ANE. يتطلب نموذج Core ML مولَّدًا (./models/generate-coreml-model.sh) وبناءً بالخيار -DWHISPER_COREML=1. قاس تشغيل بـ whisper.cpp v1.5.1 على M1 Mac mini بذاكرة 16GB انخفاض مشفّر large-v3 من 2,855 إلى 1,944 مللي ثانية للتشغيلة، وزمن الملف كاملًا من 1,489 ثانية (Metal) إلى 1,422 ثانية (Core ML مع Metal)، أي نحو 4.5% ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f)، المؤلف muo، قُرئ في 23 ديسمبر 2026). مناسب لـ: الأعمال التي يغلب عليها المشفّر حين يكون وقت الإعداد مقبولًا.',
          '',
          'Apple Neural Engine (ANE) — يُستخدم عبر Core ML. يربط README أيضًا بمشروع ANEForge ويصفه بأنه أسرع بنحو مرتين من مشفّر Core ML من tiny إلى medium. مناسب لـ: من يريد تجربة نقل المشفّر؛ ولا يقدّم README أرقام بطارية.',
          '',
          'دليل الاختيار: أول إعداد ← Metal (whisper.cpp). أسرع large-v3 على جهاز Mac حديث ← قِس Metal وCore ML مع Metal وMLX Whisper على صوتك الخاص (الخطوة 6 من الإعداد). الميكروفون المباشر ← whisper-stream مع Metal.',
        ],
        items: [
          'Metal (whisper.cpp): الافتراضي على Apple Silicon، بلا تحويل',
          'Core ML: مشفّر اختياري على Neural Engine، وفق README أسرع بأكثر من 3 أضعاف من CPU فقط، ويتطلب تحويلًا',
          'Neural Engine: عبر Core ML؛ قياس واحد على M1 أظهر نحو 4.5% فوق Metal وحده',
        ],
      },
      setup: {
        id: 'setup',
        title: 'الإعداد: whisper.cpp بتسريع Metal',
        numberedItems: [
          { title: 'تثبيت المتطلبات', whyItMatters: 'xcode-select --install (أدوات Xcode)\nbrew install cmake ffmpeg (البناء وتحويل الصوت)' },
          { title: 'استنساخ whisper.cpp وبناؤه (Metal هو الافتراضي)', whyItMatters: 'git clone https://github.com/ggml-org/whisper.cpp\ncd whisper.cpp\ncmake -B build\ncmake --build build -j --config Release\n./build/bin/whisper-cli -h' },
          { title: 'تنزيل نموذج', whyItMatters: 'bash ./models/download-ggml-model.sh small (466 MiB، الوقت الفعلي)\nbash ./models/download-ggml-model.sh large-v3 (2.9 GiB، أعلى دقة)\nbash ./models/download-ggml-model.sh large-v3-turbo (1.5 GiB، أسرع)' },
          { title: 'نسخ ملف صوتي', whyItMatters: './build/bin/whisper-cli -m models/ggml-large-v3.bin -f /path/to/audio.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -oj (JSON)\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -l ar (تحديد اللغة)' },
          { title: 'حوّل الصوت غير WAV أولًا (يقرأ whisper-cli ملفات WAV بدقة 16 بت)', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f output.wav' },
          { title: 'قِس جهاز Mac الخاص بك', whyItMatters: 'time ./build/bin/whisper-cli -m models/ggml-small.bin -f audio.wav\nمضاعف الوقت الفعلي = مدة الصوت ÷ الثواني المنقضية\n./build/bin/whisper-bench -m models/ggml-small.bin (المشفّر فقط)' },
        ],
      },
      realtime: {
        id: 'realtime',
        title: 'النسخ بالبث في الوقت الفعلي (ميكروفون مباشر)',
        content: [
          'للنسخ المباشر من الميكروفون: المساعدات الصوتية، ونسخ الاجتماعات، وأدوات إمكانية الوصول.',
          '',
          'الخيار 1: مثال stream في whisper.cpp (يُبنى بالخيار -DWHISPER_SDL2=ON ويتطلب SDL2، مثل brew install sdl2)',
          './build/bin/whisper-stream -m models/ggml-small.bin -t 8 --step 500 --length 5000',
          '# --step 500: المعالجة كل 500 مللي ثانية',
          '# --length 5000: الاحتفاظ بآخر 5 ثوانٍ من السياق',
          '',
          'الخيار 2: Python مع faster-whisper (انظر مقطع الشيفرة أدناه). على Mac يعمل هذا على CPU: يذكر README الخاص بـ CTranslate2 (قُرئ في 23 ديسمبر 2026) دعم GPU من Apple على أنه تجريبي فقط (device="mps")، ويختار device="auto" دائمًا CPU.',
          '',
          'زمن تأخر يبلغ نحو 200 مللي ثانية (small) و400–600 مللي ثانية (large-v3-turbo) و0.8–1.2 ثانية (large-v3) خلف الوقت الفعلي على M5 Pro هو تقدير بلا مصدر وليس قياسًا من PromptQuorum ولا مأخوذًا من قياس منشور؛ ويُضاف إليه طول المقطع (--step و--length).',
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
        note: 'تقدير بلا مصدر على M5 Pro وليس قياسًا من PromptQuorum ولا مأخوذًا من قياس منشور: التعرّف على الكلام نحو 300 مللي ثانية، ونموذج اللغة نحو 700 مللي ثانية، وتحويل النص إلى كلام نحو 200 مللي ثانية، أي نحو 1.2 ثانية من البداية إلى النهاية. تشغّل الشيفرة Whisper عبر faster-whisper على CPU؛ وبديلها whisper.cpp مع Metal.',
      },
      modelChoice: {
        id: 'model-choice',
        title: 'أفضل تهيئة لـ Whisper حسب طراز Mac',
        tableFormat: true,
        columns: ['تهيئة Mac', 'النموذج الموصى به', 'مضاعف الوقت الفعلي', 'حالة الاستخدام'],
        rows: [
          { 'تهيئة mac': 'M1/M2 أساسي 8GB', 'النموذج الموصى به': 'small', 'مضاعف الوقت الفعلي': '12–14×', 'حالة الاستخدام': 'نسخ خفيف' },
          { 'تهيئة mac': 'M1/M2 أساسي 16GB', 'النموذج الموصى به': 'small أو distil-large-v3', 'مضاعف الوقت الفعلي': '12–14× (small)', 'حالة الاستخدام': 'استخدام عام' },
          { 'تهيئة mac': 'M3/M4 أساسي', 'النموذج الموصى به': 'distil-large-v3', 'مضاعف الوقت الفعلي': 'لا رقم لأجهزة Mac (انظر الملاحظة)', 'حالة الاستخدام': 'جودة أفضل، لا يزال سريعًا' },
          { 'تهيئة mac': 'M5 أساسي 32GB', 'النموذج الموصى به': 'large-v3-turbo', 'مضاعف الوقت الفعلي': 'لا رقم لأجهزة Mac (انظر الملاحظة)', 'حالة الاستخدام': 'سرعة + جودة' },
          { 'تهيئة mac': 'M5 Pro 36–64GB', 'النموذج الموصى به': 'large-v3', 'مضاعف الوقت الفعلي': '10–12×', 'حالة الاستخدام': 'أقصى دقة' },
          { 'تهيئة mac': 'M5 Pro + LLM متزامن', 'النموذج الموصى به': 'large-v3 + Llama 3.1 8B', 'مضاعف الوقت الفعلي': 'غير مقيس', 'حالة الاستخدام': 'مساعد صوتي' },
          { 'تهيئة mac': 'M5 Max 128GB', 'النموذج الموصى به': 'large-v3 + LLM + TTS', 'مضاعف الوقت الفعلي': '12–14×', 'حالة الاستخدام': 'حزمة متعددة الوسائط كاملة' },
        ],
        note: 'المضاعفات تقديرات إرشادية تتسق مع الجدول أعلاه وليست قياسات. أما distil-large-v3 وlarge-v3-turbo فلا يعطي الجدول لهما مضاعفًا لأجهزة Mac: سرعتاهما النسبيتان المنشورتان (6.3× ونحو 8× مقابل large-v3) من عتاد آخر ولا تتحولان إلى رقم لأجهزة Mac هنا. للمساعد الصوتي في الوقت الفعلي يمنح small أو large-v3-turbo أقل زمن تأخر. لنسخ الاجتماعات أو البودكاست يمنح large-v3 أعلى دقة مقابل تأخر من ثانية إلى ثانيتين (تقدير بلا مصدر). لا يعرض الصف الذي يضم LLM متزامنًا مضاعفًا: لم تقرأ PromptQuorum أي قياس لتشغيل Whisper وLLM في وقت واحد.',
      },
      backends: {
        id: 'backends',
        title: 'خلفيات Whisper الأخرى على Mac: MLX Whisper وWhisperKit وfaster-whisper',
        content: 'whisper.cpp إحدى عدة طرق لتشغيل Whisper على Mac. يعرض الجدول أهم البدائل مع تاريخ أحدث إصدار لكل منها، وقد قُرئت في 23 ديسمبر 2026 من مستودع كل مشروع. لا يوجد إصدار لـ mlx-whisper منذ 29 أغسطس 2025، وآخر تغيير في مجلده داخل ml-explore/mlx-examples كان في 15 ديسمبر 2025، أي قبل أكثر من 12 شهرًا من هذه القراءة، فتحقق من أنه ما زال مصانًا قبل الاعتماد عليه. نتائج السرعة في العمود الأخير من أطراف ثالثة، منسوبة إلى مصادرها، وليست قياسات من PromptQuorum.',
        tableFormat: true,
        columns: ['الخلفية', 'تعمل على', 'أحدث إصدار', 'نتيجة طرف ثالث'],
        rows: [
          { 'الخلفية': '[whisper.cpp](https://github.com/ggml-org/whisper.cpp)', 'تعمل على': 'GPU (Metal) وCore ML اختياري', 'أحدث إصدار': 'v1.9.6، 23 نوفمبر 2026', 'نتيجة طرف ثالث': 'المرجع في الجدول أعلاه' },
          { 'الخلفية': '[mlx-whisper](https://github.com/ml-explore/mlx-examples/tree/main/whisper)', 'تعمل على': 'GPU (MLX)', 'أحدث إصدار': '0.4.3، 29 أغسطس 2025', 'نتيجة طرف ثالث': '2.03× مقابل whisper.cpp، اختبار واحد' },
          { 'الخلفية': '[WhisperKit](https://github.com/argmaxinc/argmax-oss-swift)', 'تعمل على': 'Core ML (Swift)', 'أحدث إصدار': 'v1.2.0، 18 ديسمبر 2026', 'نتيجة طرف ثالث': 'M4: 2.22 ثانية، مقطع واحد' },
          { 'الخلفية': '[faster-whisper](https://github.com/SYSTRAN/faster-whisper)', 'تعمل على': 'CPU (GPU تجريبي)', 'أحدث إصدار': 'v1.2.1، 31 أكتوبر 2025', 'نتيجة طرف ثالث': 'M4: 6.96 ثانية (CPU وint8 وbeam 1)، مقطع واحد' },
          { 'الخلفية': '[parakeet-mlx](https://github.com/senstella/parakeet-mlx) (ليس Whisper)', 'تعمل على': 'GPU (MLX)', 'أحدث إصدار': 'بلا إصدار على GitHub؛ دفع 15 ديسمبر 2026', 'نتيجة طرف ثالث': 'M4: 0.50 ثانية (نموذج v2)، مقطع واحد' },
        ],
        note: 'رقم 2.03× من تدوينة بتاريخ 9 يناير 2026 ([notes.billmill.org](https://notes.billmill.org/dev_blog/2026/01/updated_my_mlx_whisper_vs._whisper.cpp_benchmark.html)): large-v3-turbo، 13.135 ثانية مقابل 26.704 ثانية في 10 تشغيلات بأداة hyperfine، والعتاد غير مذكور. أزمنة المقطع الواحد من README مشروع [anvanvan/mac-whisper-speedtest](https://github.com/anvanvan/mac-whisper-speedtest) لجهاز MacBook Pro M4 بذاكرة 24GB (قُرئ في 23 ديسمبر 2026): مقطع واحد (مدته غير مذكورة) ونماذج مختلفة في كل صف، فهي تُظهر ترتيبًا لذلك الاختبار وليس تصنيفًا عامًا. شغّل صف faster-whisper النموذج large-v3-turbo على CPU بدقة int8 وbeam 1، وشغّل صف parakeet-mlx النموذج parakeet-tdt-0.6b-v2 لا v3. يغطي Parakeet TDT 0.6B v3 (من NVIDIA، رخصة CC BY 4.0) 25 لغة أوروبية مقابل 99 لغة لـ Whisper.',
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: 'Whisper المحلي مقابل خدمات النسخ السحابية',
        tableFormat: true,
        columns: ['المقياس', 'Whisper المحلي (M5 Pro)', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { 'المقياس': 'تكلفة ساعة صوت', 'whisper المحلي (m5 pro)': 'بلا رسوم للدقيقة', 'google speech-to-text': '0.96–1.44 دولار', 'openai whisper api': '0.36 دولار (whisper-1)', assemblyai: '0.15–0.21 دولار' },
          { 'المقياس': 'أساس السعر', 'whisper المحلي (m5 pro)': 'بلا رسوم للدقيقة', 'google speech-to-text': 'V2 0.016 دولار/د، V1 0.024 دولار/د (دون تسجيل البيانات)', 'openai whisper api': 'whisper-1 0.006 دولار/د', assemblyai: 'Universal-2 0.15 دولار/س، STT-3.7 0.21 دولار/س' },
          { 'المقياس': 'زمن التأخر', 'whisper المحلي (m5 pro)': 'نحو 0.2–1.2 ثانية (تقدير بلا مصدر)', 'google speech-to-text': 'لم تُقرأ قيمة', 'openai whisper api': 'لم تُقرأ قيمة', assemblyai: 'لم تُقرأ قيمة' },
          { 'المقياس': 'الخصوصية', 'whisper المحلي (m5 pro)': 'الصوت يبقى على Mac', 'google speech-to-text': 'يُرسل إلى Google', 'openai whisper api': 'يُرسل إلى OpenAI', assemblyai: 'يُرسل إلى AssemblyAI' },
          { 'المقياس': 'يعمل دون اتصال', 'whisper المحلي (m5 pro)': 'نعم', 'google speech-to-text': 'لا', 'openai whisper api': 'لا', assemblyai: 'لا' },
          { 'المقياس': 'اللغات', 'whisper المحلي (m5 pro)': '99', 'google speech-to-text': '125', 'openai whisper api': '99', assemblyai: '32 (STT-3.7)' },
          { 'المقياس': 'الإعداد', 'whisper المحلي (m5 pro)': 'بناء وتنزيل نموذج', 'google speech-to-text': 'مفتاح API', 'openai whisper api': 'مفتاح API', assemblyai: 'مفتاح API' },
        ],
        note: 'التكلفة الشهرية عند 8 ساعات صوت يوميًا (240 ساعة): Google من 230 دولارًا (V2) إلى 346 دولارًا (V1 دون تسجيل البيانات)، وOpenAI whisper-1 بـ 86 دولارًا (gpt-4o-mini-transcribe بسعر 0.003 دولار للدقيقة: 43 دولارًا)، وAssemblyAI من 36 إلى 50 دولارًا، والمحلي بلا رسوم للدقيقة مع تكلفة الكهرباء. هذه أسعار القوائم لدى المزوّدين بالدولار الأمريكي، قُرئت في 23 ديسمبر 2026 في [developers.openai.com/api/docs/pricing](https://developers.openai.com/api/docs/pricing) و[cloud.google.com/speech-to-text/pricing](https://cloud.google.com/speech-to-text/pricing) و[assemblyai.com/pricing](https://www.assemblyai.com/pricing)؛ وتذكر AssemblyAI رصيدًا مجانيًا بقيمة 50 دولارًا. للأعمال الحساسة للخصوصية (الطب والقانون والصحافة) يُبقي النسخ المحلي الصوت على الجهاز بدل خادم طرف ثالث؛ وهذا ليس استشارة قانونية أو امتثالًا، فالامتثال يتوقف على أكثر من مكان النسخ. مثال حسابي توضيحي لاسترداد تكلفة جهاز Mac اشتُري للنسخ فقط: Mac mini بشريحة M5 Pro بسعر 1,699 دولارًا مع 240 ساعة شهريًا يستغرق نحو 5 أشهر مقابل Google V1 ونحو 20 شهرًا مقابل OpenAI whisper-1 ونحو 34 إلى 47 شهرًا مقابل AssemblyAI، قبل الكهرباء ودون احتساب الاستخدامات الأخرى للجهاز.',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'Whisper المحلي على M5 Pro مقابل أسعار قوائم التعرّف على الكلام السحابي (قُرئت في 23 ديسمبر 2026): بلا رسوم للدقيقة مقابل 0.15–1.44 دولار للساعة، مع بقاء الصوت على Mac.',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'هل Whisper أسرع من واجهات السحابة؟', a: 'يتوقف ذلك على طول الصوت والشبكة. لا يحتاج التشغيل المحلي إلى رفع الصوت، والسرعة الإرشادية لـ large-v3 على M5 Pro نحو 10–12× الوقت الفعلي (انظر الجدول). تضيف واجهات السحابة زمن الرفع والانتظار؛ ولم تُقرأ قيمة زمن تأخر من المزوّدين لهذه الصفحة، لذا لا تجري PromptQuorum مقارنة للتأخر. وفي الوضع المحلي لا توجد رسوم لكل دقيقة.' },
          { q: 'هل يستطيع Whisper التعامل مع عدة متحدثين؟', a: 'لا يسمّي Whisper المتحدثين؛ فهو يعيد نصًا بطوابع زمنية. يحتوي whisper.cpp على خيار تجريبي tinydiarize (نموذج small.en-tdrz مع الخيار -tdrz) يضع علامة [SPEAKER_TURN] عند تغيّر المتحدث في الإنجليزية. ولمعرفة من تحدّث تلزم أداة منفصلة لفصل المتحدثين.' },
          { q: 'ما اللغات المدعومة؟', a: 'وفق README من OpenAI (قُرئ في 23 ديسمبر 2026) يدعم Whisper 99 لغة مع الكشف التلقائي، ويتفاوت الأداء كثيرًا بين اللغات. تقيّم OpenAI الكورية واليابانية والماندرين والكانتونية بمعدل خطأ الأحرف. وتذكر مناقشة OpenAI رقم 2363 أن large-v3-turbo يؤدي مثل large-v2 تقريبًا مع تراجع أكبر في بعض اللغات كالتايلاندية والكانتونية، وأنه لم يُدرَّب على الترجمة.' },
          { q: 'أي نموذج Whisper يقدّم أفضل توازن بين السرعة والجودة؟', a: 'للوقت الفعلي يشيع اختيار large-v3-turbo أو distil-large-v3. يملك large-v3-turbo أربع طبقات فك ترميز بدل 32 وسرعة نسبية نحو 8 أضعاف large-v3 في جدول A100 لدى OpenAI؛ أما distil-large-v3 فأسرع بـ 6.3 مرة من large-v3 وفق بطاقة النموذج، مع WER للمقاطع القصيرة 9.7% مقابل 8.4% لـ large-v3.' },
          { q: 'هل يتعامل Whisper مع اللهجات أو المتحدثين غير الناطقين الأصليين؟', a: 'نعم، لكن الدقة تتفاوت. تذكر بطاقة نموذج OpenAI (قُرئت في 23 ديسمبر 2026) تفاوتًا في الأداء بين اللهجات والنُّطق. اختبر النموذج على تسجيلات المتحدثين الفعليين بدل الاعتماد على رقم عام.' },
          { q: 'هل يصلح Whisper للبودكاست والموسيقى؟', a: 'البودكاست المنطوق هو الاستخدام المعتاد. الموسيقى ذات الكلمات تعطي عادةً نتائج ضعيفة لأن Whisper مدرَّب على الكلام؛ جرّب مقطعًا أولًا أو استخدم نموذجًا متخصصًا.' },
          { q: 'ما دقة Whisper مع المصطلحات التقنية؟', a: 'قد تُنسخ المصطلحات شديدة التخصص خطأً. استخدم موجّه مفردات إن كانت أداتك تدعمه (راجع whisper-cli -h) وراجع الأسماء والمصطلحات في المخرجات.' },
          { q: 'هل يمكنني تشغيل عدة نسخ من Whisper على جهاز Mac واحد؟', a: 'الذاكرة هي القيد الأول. يذكر README الخاص بـ whisper.cpp نحو 3.9 GB لنموذج large (قُرئ في 23 ديسمبر 2026)، فجهاز Mac بذاكرة موحّدة 36GB يتسع لعدة نسخ إلى جانب النظام والتطبيقات الأخرى، لكن التشغيل المتوازي يتشارك وحدة GPU نفسها فيبطؤ كل منها. لم تقس PromptQuorum التشغيل المتزامن.' },
          { q: 'هل يعمل Whisper على MacBook Pro بشريحة M1؟', a: 'نعم. يعمل whisper.cpp على شرائح عائلة M1 عبر Metal، ويعطي الجدول قيمة إرشادية 3–4× الوقت الفعلي لـ large-v3 على M1 Pro (و2–3× على M1). قاس اختبار مستقل على M1 Mac mini بذاكرة 16GB سرعة 1.50× لـ large-v3 مع whisper.cpp v1.5.1 ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f)، المؤلف muo، قُرئ في 23 ديسمبر 2026)؛ والنماذج الأصغر أسرع بعدة أضعاف. ويحتاج نموذج large إلى نحو 3.9 GB من الذاكرة وفق README.' },
          { q: 'هل whisper.cpp أسرع أم MLX Whisper على Mac؟', a: 'يتوقف على العتاد والنموذج وإصدار البناء. قاس اختبار من طرف ثالث (تدوينة بتاريخ 9 يناير 2026، العتاد غير مذكور) أن MLX Whisper أسرع 2.03 مرة من whisper.cpp مع large-v3-turbo (13.135 ثانية مقابل 26.704 ثانية). وفي اختبار مقطع واحد على MacBook Pro M4 بذاكرة 24GB (مدة المقطع غير مذكورة) كان mlx-whisper 1.02 ثانية وwhisper.cpp مع Core ML (large-v3-turbo-q5_0) 1.23 ثانية. قِس على صوتك الخاص (الخطوة 6 من الإعداد).' },
          { q: 'هل يستخدم faster-whisper وحدة GPU في Mac؟', a: 'ليس افتراضيًا. يذكر README الخاص بـ CTranslate2 (قُرئ في 23 ديسمبر 2026) دعم CPU بمعمارية ARM64 بما في ذلك Apple Accelerate، ودعم GPU من Apple تجريبيًا فقط عبر device="mps"؛ ويختار device="auto" دائمًا CPU. لاستخدام GPU على Mac يشيع اختيار whisper.cpp (Metal) وMLX Whisper.' },
        ],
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
      description: 'Whisper على Mac: سرعات Metal الإرشادية من M1 إلى M5، وإعداد whisper.cpp، وCore ML وMLX Whisper، والنسخ في الوقت الفعلي.',
      url: 'https://www.promptquorum.com/ar/local-llms/apple-silicon-whisper-metal-benchmark',
      inLanguage: 'ar',
      datePublished: '2026-05-15',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-pt.webp',
    title: 'Whisper no Apple Silicon 2026: benchmarks Metal, configuração Core ML, guia M1-M5',
    seoTitle: 'Whisper STT no Apple Silicon 2026: benchmarks Metal M1-M5',
    intro: 'Reconhecimento de voz Whisper no Apple Silicon: velocidades indicativas de Metal e Core ML do M1 ao M5 Max, outros backends, guia de configuração, escolha do modelo e transcrição em tempo real.',
    metaDescription: 'Whisper no Mac: velocidades indicativas com Metal do M1 ao M5, se roda em um MacBook M1, configuração do whisper.cpp, Core ML, MLX Whisper e tempo real.',
    twitterDescription: 'Whisper no Apple Silicon: velocidades indicativas com Metal M1–M5, configuração do whisper.cpp, Core ML e MLX Whisper comparados, guia de STT em tempo real.',
    publishDate: '2026-05-15',
    dateModified: '2026-12-23',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3', 'Whisper large-v3-turbo', 'distil-large-v3', 'MLX Whisper', 'WhisperKit', 'faster-whisper', 'Parakeet TDT 0.6B v3'],
    current_hardware_mentioned: ['M1', 'M4', 'M5 Pro', 'M5 Max', 'M6', 'M5 Ultra'],
    audience: 'Usuários de Mac que implementam reconhecimento de voz de forma local.',
    readTime: '14 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', 'reconhecimento de voz local', 'transcrição em tempo real', 'benchmarks Apple Silicon'],
    leadAnswerBlock: '**O Whisper large-v3 roda a cerca de 10–12× tempo real em um M5 Pro pelo backend Metal do whisper.cpp (valor indicativo), e o large-v3-turbo é mais rápido. Os números são estimativas de planejamento não verificadas, não medições da PromptQuorum. A transcrição é offline e sem custo por minuto.**',
    quickAnswerTop: {
      en: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      pt: {
        question: 'Qual é a velocidade do Whisper no Mac?',
        answer: 'Valores indicativos, não medições da PromptQuorum: tiny 32–55× tempo real, small 12–30×, large-v3 2–12× (chips base e Pro, M1 a M5 Pro).',
        bullets: ['Tiny: 32–55× tempo real (rápido, menor precisão)', 'Small: 12–30× tempo real (equilibrado)', 'Large-v3-turbo: mais rápido que o large-v3, sem valor para Mac (equilíbrio velocidade/qualidade)', 'Large-v3: 2–12× tempo real (melhor precisão)', 'A GPU Metal é o padrão do whisper.cpp', 'Sem custo por minuto, totalmente offline'],
        updatedDate: '2026-12-23',
      },
      de: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      fr: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      ja: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      zh: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways' },
      { label: 'Tabela de benchmarks completa (M1–M5)', anchor: '#table' },
      { label: 'Tamanhos de modelos Whisper', anchor: '#model-sizes' },
      { label: 'Metal vs Core ML vs ANE', anchor: '#metal-vs-coreml' },
      { label: 'Configuração: whisper.cpp', anchor: '#setup' },
      { label: 'Streaming em tempo real', anchor: '#realtime' },
      { label: 'Pipeline de assistente de voz', anchor: '#integration' },
      { label: 'Melhor configuração por Mac', anchor: '#model-choice' },
      { label: 'Outros backends do Whisper', anchor: '#backends' },
      { label: 'STT local vs nuvem', anchor: '#cloud-comparison' },
      { label: 'Perguntas frequentes', anchor: '#faq' },
      { label: 'Artigos relacionados', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'No Apple Silicon, o whisper.cpp executa o Whisper na GPU via Metal; esta página dá como valor indicativo para o large-v3 cerca de 2–3× tempo real no M1 original e 10–14× no M5 Pro e no M5 Max, enquanto a maioria das medições independentes (lidas em 23 de dezembro de 2026) fica abaixo (uma medição com MLX em um M5 Max informa 12–18×).' },
          { type: 'plain-terms', text: 'O Whisper é o modelo aberto de reconhecimento de voz da OpenAI (licença MIT). O whisper.cpp o executa localmente no Mac: segundo o README do whisper.cpp (lido em 23 de dezembro de 2026), a inferência no Apple Silicon roda inteiramente na GPU via Metal. O áudio não é enviado e não há custo por minuto. A tabela de velocidades reúne estimativas indicativas de planejamento, não testes de laboratório da PromptQuorum. As linhas do M1 se baseiam em medições relatadas pela comunidade; por trás das linhas M2 a M5 não há medição publicada, são estimativas de planejamento não verificadas.' },
        ],
        items: [
          'Large-v3 (indicativo): 2–3× tempo real no M1, 10–12× no M5 Pro, 12–14× no M5 Max. Medições independentes (lidas em 23 de dezembro de 2026) indicam 1,5× em um Mac mini M1 (whisper.cpp) e 3,4× em um M4 (MLX Whisper, 8 bits).',
          'O large-v3-turbo tem 4 camadas de decodificador em vez de 32 e cerca de 8× a velocidade relativa do large-v3 em uma A100, segundo o README da OpenAI (lido em 23 de dezembro de 2026); o distil-large-v3 é 6,3× mais rápido que o large-v3 segundo seu cartão de modelo.',
          'O Metal é o padrão do whisper.cpp no Apple Silicon e não exige flag de compilação. O Core ML é opcional: segundo o README, mais de 3× mais rápido que só CPU, ao custo de converter o modelo e de uma primeira execução lenta.',
          'O Whisper local não tem custo por minuto, ao contrário das APIs em nuvem cobradas por uso (OpenAI whisper-1: US$ 0,006 por minuto, lido em 23 de dezembro de 2026), e o áudio permanece no equipamento.',
          'MLX Whisper, WhisperKit e faster-whisper são alternativas ao whisper.cpp; um teste de terceiros mediu o MLX Whisper 2,03× mais rápido que o whisper.cpp com o large-v3-turbo (hardware não informado).',
          'A Apple lista o Mac mini com M6 e o Mac Studio com M5 Ultra como disponíveis desde 22 de setembro de 2026 (só a opção de 512 GB de memória chega no fim de outubro); não foi encontrado benchmark com método informado para nenhum dos dois chips.',
        ],
      },
      table: {
        id: 'table',
        title: 'Tabela de benchmarks completa: desempenho do Whisper no Apple Silicon (M1-M5)',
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
        note: '×N tempo real = N segundos de áudio transcritos em 1 segundo. Os números são estimativas indicativas de planejamento, não medições da PromptQuorum. As linhas do M1 se baseiam em medições relatadas pela comunidade; por trás das linhas M2 a M5 não há medição publicada, são estimativas de planejamento não verificadas. O tópico público de benchmarks do whisper.cpp (issue nº 89, aberto em 25 de outubro de 2022) traz apenas resultados da família M1, o mais recente de 17 de janeiro de 2026 (lido em 23 de dezembro de 2026). Medições independentes (lidas em 23 de dezembro de 2026) ficam abaixo ou usam outro backend: um teste com o whisper.cpp v1.5.1 em um Mac mini M1 de 16 GB mediu 1,50× com Metal e 1,57× com Core ML mais Metal para o large-v3 ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), autor muo); um teste do [DevelopersIO](https://dev.classmethod.jp/articles/20260506-macscribe-mlx-whisper/) em um M4 de 32 GB com o mlx-whisper 0.4.3 (8 bits) mediu 3,44× para o large e 10,82× para o medium em um arquivo de 38 minutos (6 de maio de 2026); a [Contra Collective](https://contracollective.com/blog/local-speech-to-text-whisper-parakeet-mlx-m5-max-2026) cita cerca de 12–18× para o large-v3 e 20–30× para o large-v3-turbo com MLX em um M5 Max; a postagem informa só parte do método (M5 Max de 64 GB, MLX, um fluxo, áudio limpo em inglês) e não informa duração do áudio, quantização nem número de execuções. Uma postagem no fórum coreano [PyTorchKR](https://discuss.pytorch.kr/t/gn-whisper-nvidia-4090-m1-m2-m3-mlx/3038) com data de 14 de dezembro de 2023 que resume um item do GeekNews informa tempos para transcrever com o Whisper um áudio de 10 minutos: 216 s em um M1 Pro com MLX, 95 s em um M2 Ultra, 100 s em um M3 Max e 186 s em uma RTX 4090 (i7, 64 GB); o tamanho do modelo não é informado. São números de terceiros e não são diretamente comparáveis com a tabela. Segundo a sala de imprensa da Apple (lida em 23 de dezembro de 2026), o Mac mini com M6 começa em R$ 10.799 (educação R$ 9.599; 16 GB de série, até 32 GB, até 170 GB/s) e com M5 Pro em R$ 18.999 (R$ 17.799; até 64 GB, 307 GB/s). O Mac Studio com M5 Max começa em US$ 2.499 e com M5 Ultra em US$ 5.499 (preços dos EUA, até 512 GB, 1,2 TB/s); os preços no Brasil podem variar. Os quatro estão disponíveis desde 22 de setembro de 2026 e a opção de 512 GB chega no fim de outubro. Não foi encontrado benchmark com método informado para o M6 nem para o M5 Ultra.',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'Velocidade indicativa do Whisper large-v3 em tempo real por chip Apple Silicon, conforme estimada nesta página: M1 cerca de 2–3×, M5 Pro 10–12×, M5 Max 12–14× com Metal no whisper.cpp. A PromptQuorum não mediu esses números; só os valores do M1 se baseiam em medições da comunidade.',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Tamanhos de modelos Whisper: qual você deve usar?',
        tableFormat: true,
        columns: ['Modelo', 'Parâmetros', 'Tamanho em disco', 'Uso de RAM', 'Velocidade vs large-v3', 'Ideal para'],
        rows: [
          { modelo: 'tiny', 'parâmetros': '39M', 'tamanho em disco': '75 MiB', 'uso de ram': '~273 MB', 'velocidade vs large-v3': '~10×', 'ideal para': 'Tempo real, menor precisão' },
          { modelo: 'base', 'parâmetros': '74M', 'tamanho em disco': '142 MiB', 'uso de ram': '~388 MB', 'velocidade vs large-v3': '~7×', 'ideal para': 'Tempo real em Macs mais antigos' },
          { modelo: 'small', 'parâmetros': '244M', 'tamanho em disco': '466 MiB', 'uso de ram': '~852 MB', 'velocidade vs large-v3': '~4×', 'ideal para': 'Equilíbrio velocidade/qualidade' },
          { modelo: 'medium', 'parâmetros': '769M', 'tamanho em disco': '1,5 GiB', 'uso de ram': '~2,1 GB', 'velocidade vs large-v3': '~2×', 'ideal para': 'Alta qualidade, mais lento' },
          { modelo: 'large-v3', 'parâmetros': '1,55B', 'tamanho em disco': '2,9 GiB', 'uso de ram': '~3,9 GB', 'velocidade vs large-v3': '1×', 'ideal para': 'Precisão máxima' },
          { modelo: 'large-v3-turbo', 'parâmetros': '809M', 'tamanho em disco': '1,5 GiB', 'uso de ram': 'não informado', 'velocidade vs large-v3': '~8×', 'ideal para': 'Equilíbrio velocidade/qualidade' },
          { modelo: 'distil-large-v3', 'parâmetros': '756M', 'tamanho em disco': '1,4 GiB', 'uso de ram': 'não informado', 'velocidade vs large-v3': '6,3× (cartão do modelo)', 'ideal para': 'Mais rápido que o large-v3' },
        ],
        note: 'Os tamanhos em disco são os dos arquivos ggml listados no Hugging Face (ggerganov/whisper.cpp; distil-large-v3 do repositório distil-whisper), lidos em 23 de dezembro de 2026. A memória é o valor do README do whisper.cpp por modelo (ele lista a família large, não o large-v3-turbo nem o distil-large-v3). A velocidade relativa é o valor do README da OpenAI, medido em uma A100 com o código PyTorch de referência, e o cartão de modelo do distil-whisper para o distil-large-v3; em um Mac as velocidades diferem. O cartão do distil-whisper informa WER de formato curto de 9,7% para o distil-large-v3 contra 8,4% para o large-v3 em seu conjunto de testes, então o ganho de velocidade custa alguma precisão. A OpenAI avalia coreano, japonês e mandarim pela taxa de erro de caracteres, não pela taxa de erro de palavras. A PromptQuorum não conseguiu rastrear até uma fonte primária valores de WER em inglês por modelo para as versões ggml e por isso não publica nenhum.',
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine: qual backend escolher?',
        content: [
          'O Whisper no Apple Silicon tem três caminhos de aceleração, cada um com seus compromissos.',
          '',
          'Metal (via whisper.cpp) — padrão: segundo o README do whisper.cpp (lido em 23 de dezembro de 2026), a inferência no Apple Silicon roda inteiramente na GPU via Metal. Não exige flag de compilação nem conversão e funciona em todos os chips M. Ideal para: a maioria dos usuários e a configuração mais simples.',
          '',
          'Core ML (encoder opcional) — avançado: o README informa que o encoder Core ML roda no Apple Neural Engine e é mais de 3× mais rápido que a execução só em CPU, com uma primeira execução lenta enquanto o ANE compila o modelo. Exige um modelo Core ML gerado (./models/generate-coreml-model.sh) e uma compilação com -DWHISPER_COREML=1. Um teste com o whisper.cpp v1.5.1 em um Mac mini M1 de 16 GB mediu o encoder do large-v3 caindo de 2.855 para 1.944 ms por execução e o arquivo inteiro de 1.489 s (Metal) para 1.422 s (Core ML mais Metal), cerca de 4,5% ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), autor muo, lido em 23 de dezembro de 2026). Ideal para: cargas dominadas pelo encoder quando o tempo de preparação é aceitável.',
          '',
          'Apple Neural Engine (ANE) — acessado via Core ML. O README também linka o ANEForge, que descreve como cerca de 2× mais rápido que o encoder Core ML de tiny a medium. Ideal para: quem quer testar o descarregamento do encoder; o README não traz números de bateria.',
          '',
          'Guia de decisão: primeira configuração → Metal (whisper.cpp). large-v3 mais rápido em um Mac recente → medir Metal, Core ML mais Metal e MLX Whisper com o seu próprio áudio (passo 6 da configuração). Microfone ao vivo → whisper-stream com Metal.',
        ],
        items: [
          'Metal (whisper.cpp): padrão no Apple Silicon, sem conversão',
          'Core ML: encoder opcional no Neural Engine, README: mais de 3× mais rápido que só CPU, exige conversão',
          'Neural Engine: via Core ML; um teste em M1 mediu cerca de 4,5% acima do Metal sozinho',
        ],
      },
      setup: {
        id: 'setup',
        title: 'Configuração: whisper.cpp com aceleração Metal',
        numberedItems: [
          { title: 'Instalar dependências', whyItMatters: 'xcode-select --install (ferramentas do Xcode)\nbrew install cmake ffmpeg (compilação e conversão de áudio)' },
          { title: 'Clonar e compilar o whisper.cpp (Metal é o padrão)', whyItMatters: 'git clone https://github.com/ggml-org/whisper.cpp\ncd whisper.cpp\ncmake -B build\ncmake --build build -j --config Release\n./build/bin/whisper-cli -h' },
          { title: 'Baixar um modelo', whyItMatters: 'bash ./models/download-ggml-model.sh small (466 MiB, tempo real)\nbash ./models/download-ggml-model.sh large-v3 (2,9 GiB, melhor precisão)\nbash ./models/download-ggml-model.sh large-v3-turbo (1,5 GiB, mais rápido)' },
          { title: 'Transcrever um arquivo de áudio', whyItMatters: './build/bin/whisper-cli -m models/ggml-large-v3.bin -f /path/to/audio.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -oj (JSON)\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -l pt (definir o idioma)' },
          { title: 'Converter antes o áudio que não seja WAV (o whisper-cli lê WAV de 16 bits)', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f output.wav' },
          { title: 'Medir o seu próprio Mac', whyItMatters: 'time ./build/bin/whisper-cli -m models/ggml-small.bin -f audio.wav\nMúltiplo de tempo real = duração do áudio ÷ segundos decorridos\n./build/bin/whisper-bench -m models/ggml-small.bin (só o encoder)' },
        ],
      },
      realtime: {
        id: 'realtime',
        title: 'Transcrição em tempo real (microfone ao vivo)',
        content: [
          'Para transcrição ao vivo pelo microfone — assistentes de voz, transcrição de reuniões, ferramentas de acessibilidade.',
          '',
          'Opção 1: exemplo stream do whisper.cpp (compilar com -DWHISPER_SDL2=ON; requer SDL2, por exemplo brew install sdl2)',
          './build/bin/whisper-stream -m models/ggml-small.bin -t 8 --step 500 --length 5000',
          '# --step 500: processar a cada 500 ms',
          '# --length 5000: manter os últimos 5 segundos de contexto',
          '',
          'Opção 2: Python com faster-whisper (veja o bloco de código abaixo). No Mac ele roda na CPU: o README do CTranslate2 (lido em 23 de dezembro de 2026) lista o suporte à GPU da Apple apenas como experimental (device="mps"), e device="auto" sempre escolhe a CPU.',
          '',
          'Uma latência em um M5 Pro de cerca de 200 ms (small), 400–600 ms (large-v3-turbo) e 0,8–1,2 s (large-v3) atrás do tempo real é uma estimativa sem fonte, não uma medição da PromptQuorum nem extraída de uma medição publicada; o tamanho do trecho (--step, --length) se soma a ela.',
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
        codeLanguage: 'python',
      },
      integration: {
        id: 'integration',
        title: 'Pipeline de assistente de voz: Whisper + Ollama + Piper TTS',
        content: 'Código completo de um assistente de voz local executado inteiramente no Apple Silicon.',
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
        note: 'Estimativa sem fonte em um M5 Pro, não medida pela PromptQuorum nem extraída de uma medição publicada: reconhecimento de voz cerca de 300 ms, modelo de linguagem cerca de 700 ms, síntese de voz cerca de 200 ms, em torno de 1,2 segundo de ponta a ponta. O código executa o Whisper via faster-whisper na CPU; o whisper.cpp com Metal é a alternativa.',
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Melhor configuração do Whisper por modelo de Mac',
        tableFormat: true,
        columns: ['Configuração Mac', 'Modelo recomendado', 'Múltiplo de tempo real', 'Caso de uso'],
        rows: [
          { 'configuração mac': 'M1/M2 base 8GB', 'modelo recomendado': 'small', 'múltiplo de tempo real': '12–14×', 'caso de uso': 'Transcrição leve' },
          { 'configuração mac': 'M1/M2 base 16GB', 'modelo recomendado': 'small ou distil-large-v3', 'múltiplo de tempo real': '12–14× (small)', 'caso de uso': 'Uso geral' },
          { 'configuração mac': 'M3/M4 base', 'modelo recomendado': 'distil-large-v3', 'múltiplo de tempo real': 'Sem valor para Mac (ver nota)', 'caso de uso': 'Mais qualidade, ainda rápido' },
          { 'configuração mac': 'M5 base 32GB', 'modelo recomendado': 'large-v3-turbo', 'múltiplo de tempo real': 'Sem valor para Mac (ver nota)', 'caso de uso': 'Velocidade + qualidade' },
          { 'configuração mac': 'M5 Pro 36–64GB', 'modelo recomendado': 'large-v3', 'múltiplo de tempo real': '10–12×', 'caso de uso': 'Precisão máxima' },
          { 'configuração mac': 'M5 Pro + LLM em paralelo', 'modelo recomendado': 'large-v3 + Llama 3.1 8B', 'múltiplo de tempo real': 'não medido', 'caso de uso': 'Assistente de voz' },
          { 'configuração mac': 'M5 Max 128GB', 'modelo recomendado': 'large-v3 + LLM + TTS', 'múltiplo de tempo real': '12–14×', 'caso de uso': 'Stack multimodal completo' },
        ],
        note: 'Os múltiplos são estimativas indicativas alinhadas à tabela acima, não medições. Para o distil-large-v3 e o large-v3-turbo a tabela não traz múltiplo para Mac: as velocidades relativas publicadas (6,3× e cerca de 8× em relação ao large-v3) vêm de outro hardware e não se convertem em um valor para Mac aqui. Para um assistente de voz em tempo real, small ou large-v3-turbo dão a menor latência. Para transcrever reuniões ou podcasts, o large-v3 dá a maior precisão, com atraso de um a dois segundos (estimativa sem fonte). A linha com um LLM em paralelo não traz múltiplo: a PromptQuorum não leu nenhuma medição com o Whisper e um LLM ao mesmo tempo. A transcrição local mantém o áudio no próprio equipamento em vez de enviá-lo a um servidor externo, o que pode ajudar a reduzir riscos relacionados à LGPD; isso não é aconselhamento jurídico: a conformidade completa depende de base legal, medidas de segurança e das demais obrigações do controlador, não apenas da ferramenta usada.',
      },
      backends: {
        id: 'backends',
        title: 'Outros backends do Whisper no Mac: MLX Whisper, WhisperKit, faster-whisper',
        content: 'O whisper.cpp é uma de várias formas de executar o Whisper em um Mac. A tabela lista as principais alternativas com a data da última versão, lida em 23 de dezembro de 2026 no repositório de cada projeto. O mlx-whisper não tem versão desde 29 de agosto de 2025 e a última alteração em sua pasta no ml-explore/mlx-examples foi em 15 de dezembro de 2025, mais de 12 meses antes desta leitura; confirme que ele continua mantido antes de depender dele. Os resultados de velocidade da última coluna são de terceiros, estão atribuídos e não foram medidos pela PromptQuorum.',
        tableFormat: true,
        columns: ['Backend', 'Roda em', 'Última versão', 'Resultado de terceiros'],
        rows: [
          { backend: '[whisper.cpp](https://github.com/ggml-org/whisper.cpp)', 'roda em': 'GPU (Metal), Core ML opcional', 'última versão': 'v1.9.6, 23 nov 2026', 'resultado de terceiros': 'Base da tabela acima' },
          { backend: '[mlx-whisper](https://github.com/ml-explore/mlx-examples/tree/main/whisper)', 'roda em': 'GPU (MLX)', 'última versão': '0.4.3, 29 ago 2025', 'resultado de terceiros': '2,03× vs whisper.cpp, um teste' },
          { backend: '[WhisperKit](https://github.com/argmaxinc/argmax-oss-swift)', 'roda em': 'Core ML (Swift)', 'última versão': 'v1.2.0, 18 dez 2026', 'resultado de terceiros': 'M4: 2,22 s, um clipe' },
          { backend: '[faster-whisper](https://github.com/SYSTRAN/faster-whisper)', 'roda em': 'CPU (GPU experimental)', 'última versão': 'v1.2.1, 31 out 2025', 'resultado de terceiros': 'M4: 6,96 s (CPU, int8, beam 1), um clipe' },
          { backend: '[parakeet-mlx](https://github.com/senstella/parakeet-mlx) (não é Whisper)', 'roda em': 'GPU (MLX)', 'última versão': 'Sem versão no GitHub; push 15 dez 2026', 'resultado de terceiros': 'M4: 0,50 s (modelo v2), um clipe' },
        ],
        note: 'O valor de 2,03× vem de uma postagem de blog de 9 de janeiro de 2026 ([notes.billmill.org](https://notes.billmill.org/dev_blog/2026/01/updated_my_mlx_whisper_vs._whisper.cpp_benchmark.html)): large-v3-turbo, 13,135 s contra 26,704 s em 10 execuções com hyperfine, hardware não informado. Os tempos de um único clipe vêm do README do [anvanvan/mac-whisper-speedtest](https://github.com/anvanvan/mac-whisper-speedtest) para um MacBook Pro M4 de 24 GB (lido em 23 de dezembro de 2026): um clipe (duração não informada) e modelos diferentes por linha, então mostram uma ordem para esse teste, não um ranking geral. A linha do faster-whisper usou o large-v3-turbo na CPU com int8 e beam 1; a do parakeet-mlx usou o parakeet-tdt-0.6b-v2, não o v3. O Parakeet TDT 0.6B v3 (NVIDIA, CC BY 4.0) cobre 25 idiomas europeus, contra 99 do Whisper.',
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: 'Whisper local vs serviços de transcrição na nuvem',
        tableFormat: true,
        columns: ['Métrica', 'Whisper local (M5 Pro)', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { 'métrica': 'Custo por hora de áudio', 'whisper local (m5 pro)': 'Sem custo por minuto', 'google speech-to-text': 'US$ 0,96–1,44', 'openai whisper api': 'US$ 0,36 (whisper-1)', assemblyai: 'US$ 0,15–0,21' },
          { 'métrica': 'Base do preço', 'whisper local (m5 pro)': 'Sem custo por minuto', 'google speech-to-text': 'V2 US$ 0,016/min, V1 US$ 0,024/min (sem registro de dados)', 'openai whisper api': 'whisper-1 US$ 0,006/min', assemblyai: 'Universal-2 US$ 0,15/h, STT-3.7 US$ 0,21/h' },
          { 'métrica': 'Latência', 'whisper local (m5 pro)': '~0,2–1,2 s (estimativa sem fonte)', 'google speech-to-text': 'Nenhum valor lido', 'openai whisper api': 'Nenhum valor lido', assemblyai: 'Nenhum valor lido' },
          { 'métrica': 'Privacidade', 'whisper local (m5 pro)': 'O áudio fica no Mac', 'google speech-to-text': 'Enviado ao Google', 'openai whisper api': 'Enviado à OpenAI', assemblyai: 'Enviado à AssemblyAI' },
          { 'métrica': 'Funciona offline', 'whisper local (m5 pro)': 'Sim', 'google speech-to-text': 'Não', 'openai whisper api': 'Não', assemblyai: 'Não' },
          { 'métrica': 'Idiomas', 'whisper local (m5 pro)': '99', 'google speech-to-text': '125', 'openai whisper api': '99', assemblyai: '32 (STT-3.7)' },
          { 'métrica': 'Configuração', 'whisper local (m5 pro)': 'Compilar e baixar um modelo', 'google speech-to-text': 'Chave de API', 'openai whisper api': 'Chave de API', assemblyai: 'Chave de API' },
        ],
        note: 'Custo mensal com 8 horas de áudio por dia (240 horas): Google US$ 230 (V2) a US$ 346 (V1 sem registro de dados), OpenAI whisper-1 US$ 86 (gpt-4o-mini-transcribe a US$ 0,003 por minuto: US$ 43), AssemblyAI US$ 36 a US$ 50, local sem custo por minuto além da eletricidade. São preços de tabela dos fornecedores, cobrados em dólares americanos, lidos em 23 de dezembro de 2026 em [developers.openai.com/api/docs/pricing](https://developers.openai.com/api/docs/pricing), [cloud.google.com/speech-to-text/pricing](https://cloud.google.com/speech-to-text/pricing) e [assemblyai.com/pricing](https://www.assemblyai.com/pricing); a AssemblyAI lista um crédito gratuito de US$ 50. Para trabalho sensível à privacidade (médico, jurídico, financeiro), o Whisper local mantém o áudio no próprio equipamento em vez de enviá-lo a um servidor externo, o que pode ajudar a reduzir riscos relacionados à LGPD. Isso não é aconselhamento jurídico: a conformidade completa com a LGPD depende de base legal, medidas de segurança e das demais obrigações do controlador, não apenas da ferramenta usada. Cálculo ilustrativo de retorno para um Mac comprado só para transcrição: um Mac mini com M5 Pro por US$ 1.699 (preço nos EUA, Apple, lido em 23 de dezembro de 2026) levaria, com 240 horas por mês, cerca de 5 meses (Google V1) a 20 meses (OpenAI whisper-1) e 34 a 47 meses com a AssemblyAI, sem contar eletricidade nem os demais usos do Mac; é uma conta ilustrativa e grosseira.',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'Whisper local em um M5 Pro contra preços de tabela de transcrição em nuvem (lidos em 23 de dezembro de 2026): sem custo por minuto contra US$ 0,15–1,44 por hora, com o áudio no Mac.',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'O Whisper funciona bem em português?', a: 'O Whisper suporta português entre seus 99 idiomas, e o desempenho varia bastante conforme o idioma, segundo o README da OpenAI (lido em 23 de dezembro de 2026). A PromptQuorum não publica uma taxa de erro própria para português. Indique o idioma com -l pt e teste com gravações dos seus falantes e sotaques.' },
          { q: 'O Whisper local é mais rápido que as APIs na nuvem?', a: 'Depende da duração do áudio e da rede. Uma execução local não precisa de upload, e o valor indicativo do large-v3 em um M5 Pro é de 10–12× tempo real (veja a tabela). As APIs na nuvem somam tempo de envio e de fila; nenhuma latência de fornecedor foi lida para esta página, então a PromptQuorum não compara latência. No local não há custo por minuto.' },
          { q: 'O Whisper consegue lidar com vários falantes?', a: 'O Whisper não nomeia falantes; ele devolve texto com marcações de tempo. O whisper.cpp tem uma opção experimental tinydiarize (modelo small.en-tdrz com a flag -tdrz) que marca trocas de falante em inglês como [SPEAKER_TURN]. Saber quem falou exige uma ferramenta de diarização à parte.' },
          { q: 'Quais idiomas são suportados?', a: 'Segundo o README da OpenAI (lido em 23 de dezembro de 2026), o Whisper suporta 99 idiomas com detecção automática, e o desempenho varia bastante entre eles. A OpenAI avalia coreano, japonês, mandarim e cantonês pela taxa de erro de caracteres. A discussão nº 2363 da OpenAI diz que o large-v3-turbo tem desempenho parecido com o large-v2, mas piora mais em alguns idiomas, como tailandês e cantonês, e que não foi treinado para tradução.' },
          { q: 'Qual modelo Whisper tem o melhor equilíbrio velocidade/qualidade?', a: 'Para tempo real, large-v3-turbo ou distil-large-v3 são as escolhas habituais. O large-v3-turbo tem 4 camadas de decodificador em vez de 32 e cerca de 8× a velocidade relativa do large-v3 na tabela A100 da OpenAI; o distil-large-v3 é 6,3× mais rápido que o large-v3 segundo seu cartão de modelo, com WER de formato curto de 9,7% contra 8,4% do large-v3.' },
          { q: 'O Whisper lida com sotaques ou falantes não nativos?', a: 'Sim, mas a precisão varia. O cartão de modelo da OpenAI (lido em 23 de dezembro de 2026) aponta desempenho desigual entre sotaques e dialetos. Teste o modelo com gravações dos falantes reais em vez de confiar em um número geral.' },
          { q: 'O Whisper serve para podcasts e música?', a: 'Podcasts falados são o uso típico. Música com letra costuma dar resultados ruins porque o Whisper é treinado para fala; teste um trecho primeiro ou use um modelo especializado.' },
          { q: 'Qual a precisão do Whisper com terminologia técnica?', a: 'Termos muito especializados podem ser transcritos errado. Use um prompt de vocabulário se a sua ferramenta oferecer (veja whisper-cli -h) e revise nomes e jargão na saída.' },
          { q: 'Posso rodar várias instâncias do Whisper em um Mac?', a: 'A memória é o primeiro limite. O README do whisper.cpp indica cerca de 3,9 GB para o modelo large (lido em 23 de dezembro de 2026); um Mac com 36 GB de memória unificada tem espaço para várias instâncias ao lado do sistema e de outros apps, mas execuções paralelas dividem a mesma GPU e cada uma fica mais lenta. A PromptQuorum não mediu execuções simultâneas.' },
          { q: 'Um MacBook Pro M1 consegue rodar o Whisper?', a: 'Sim. O whisper.cpp roda em chips da família M1 via Metal, e a tabela dá como valor indicativo 3–4× tempo real para o large-v3 em um M1 Pro (2–3× em um M1). Um teste independente em um Mac mini M1 de 16 GB mediu 1,50× para o large-v3 com o whisper.cpp v1.5.1 ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), autor muo, lido em 23 de dezembro de 2026); modelos menores são várias vezes mais rápidos. O modelo large precisa de cerca de 3,9 GB de memória segundo o README.' },
          { q: 'O whisper.cpp ou o MLX Whisper é mais rápido no Mac?', a: 'Depende do hardware, do modelo e da compilação. Um teste de terceiros (postagem de blog de 9 de janeiro de 2026, hardware não informado) mediu o MLX Whisper 2,03× mais rápido que o whisper.cpp com o large-v3-turbo (13,135 s contra 26,704 s). Um teste de um único clipe em um MacBook Pro M4 de 24 GB (duração do clipe não informada) mediu 1,02 s para o mlx-whisper e 1,23 s para o whisper.cpp com Core ML (large-v3-turbo-q5_0). Meça com o seu próprio áudio (passo 6 da configuração).' },
          { q: 'O faster-whisper usa a GPU do Mac?', a: 'Não por padrão. O README do CTranslate2 (lido em 23 de dezembro de 2026) indica suporte a CPU ARM64, incluindo o Apple Accelerate, e suporte à GPU da Apple apenas como experimental via device="mps"; device="auto" sempre escolhe a CPU. Para usar a GPU no Mac, whisper.cpp (Metal) e MLX Whisper são as escolhas habituais.' },
          { q: 'O Whisper local ajuda na conformidade com a LGPD?', a: 'O Whisper rodando localmente mantém o áudio no próprio equipamento, sem enviá-lo a servidores externos — o que pode ajudar a reduzir riscos de dados pessoais sob a LGPD (Lei nº 13.709/2018) em casos como prontuários médicos, processos jurídicos e dados financeiros. Isso não é aconselhamento jurídico: a conformidade completa com a LGPD depende de base legal, medidas de segurança e das demais obrigações do controlador, não apenas da ferramenta de transcrição usada.' },
        ],
      },
      related: {
        id: 'related',
        title: 'Artigos relacionados',
        items: [
          '[Apple Silicon para LLMs locais: guia completo](/pt/local-llms/apple-silicon-local-llm-guide-2026)',
          '[Benchmarks M5 Pro vs M5 Max 2026](/pt/local-llms/m5-pro-max-llm-benchmarks-2026)',
          '[Comparação de Whisper STT local (whisper.cpp vs faster-whisper)](/pt/power-local-llm/local-whisper-stt-comparison)',
          '[Construir um assistente de voz local](/pt/power-local-llm/build-local-voice-assistant-2026)',
          '[TTS local e clonagem de voz](/pt/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts)',
          '[Mac Mini M5 como servidor de IA local](/pt/local-llms/mac-mini-m5-local-ai-server)',
          '[Quanta memória unificada você precisa para LLMs locais?](/pt/local-llms/how-much-unified-memory-for-local-llm)',
          '[Pipeline multimodal local](/pt/power-local-llm/local-multimodal-pipeline-voice-vision-text)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Whisper no Apple Silicon 2026: benchmarks Metal, configuração Core ML',
      description: 'Whisper no Mac: velocidades indicativas com Metal do M1 ao M5, configuração do whisper.cpp, Core ML, MLX Whisper e transcrição em tempo real.',
      url: 'https://www.promptquorum.com/pt/local-llms/apple-silicon-whisper-metal-benchmark',
      inLanguage: 'pt-BR',
      datePublished: '2026-05-15',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-de.webp',
    title: 'Whisper auf Apple Silicon 2026: Metal-Benchmarks, Core-ML-Setup, M1–M5-Geschwindigkeitsleitfaden',
    seoTitle: 'Whisper STT auf Apple Silicon 2026: Metal Benchmarks M1–M5',
    intro: 'Whisper-Spracherkennung auf Apple Silicon: Richtwerte für Metal und Core ML von M1 bis M5 Max, weitere Backends, Setup-Anleitung, Modellauswahl und Echtzeit-Transkription.',
    metaDescription: 'Whisper auf dem Mac: Richtwerte für Metal von M1 bis M5, läuft es auf dem M1 MacBook, whisper.cpp-Setup, Core ML, MLX Whisper und Echtzeit-Nutzung.',
    twitterDescription: 'Whisper auf Apple Silicon: Metal-Richtwerte M1–M5, whisper.cpp-Setup, Core ML und MLX Whisper im Vergleich, Echtzeit-STT-Anleitung.',
    publishDate: '2026-05-15',
    dateModified: '2026-12-23',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3', 'Whisper large-v3-turbo', 'distil-large-v3', 'MLX Whisper', 'WhisperKit', 'faster-whisper', 'Parakeet TDT 0.6B v3'],
    current_hardware_mentioned: ['M1', 'M4', 'M5 Pro', 'M5 Max', 'M6', 'M5 Ultra'],
    audience: 'Mac-Benutzer, die Spracherkennung lokal implementieren.',
    readTime: '14 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', 'Spracherkennung lokal', 'Echtzeit-Transkription', 'Apple-Silicon-Benchmarks'],
    leadAnswerBlock: '**Whisper large-v3 läuft laut Richtwert mit 10–12× Realzeit auf einem M5 Pro über das Metal-Backend von whisper.cpp, large-v3-turbo ist schneller. Die Werte sind ungeprüfte Planungsschätzungen, keine PromptQuorum-Messungen. Die Transkription läuft offline ohne Minutenpreis.**',
    quickAnswerTop: {
      en: {
        question: 'How fast is Whisper on Mac?',
        answer: 'Indicative estimates, not PromptQuorum measurements: tiny 32–55× real-time, small 12–30×, large-v3 2–12× (base and Pro chips, M1 to M5 Pro).',
        bullets: ['Tiny: 32–55× real-time (fast, lower accuracy)', 'Small: 12–30× real-time (balanced)', 'Large-v3-turbo: faster than large-v3, no Mac figure given (speed/quality balance)', 'Large-v3: 2–12× real-time (best accuracy)', 'Metal GPU is the default in whisper.cpp', 'No per-minute fee, fully offline'],
        updatedDate: '2026-12-23',
      },
      de: {
        question: 'Wie schnell ist Whisper auf dem Mac?',
        answer: 'Richtwerte, keine PromptQuorum-Messungen: tiny 32–55× Realzeit, small 12–30×, large-v3 2–12× (Basis- und Pro-Chips, M1 bis M5 Pro).',
        bullets: ['Tiny: 32–55× Realzeit (schnell, niedrigere Genauigkeit)', 'Small: 12–30× Realzeit (ausgeglichen)', 'Large-v3-turbo: schneller als large-v3, ohne Mac-Wert (Tempo und Qualität im Gleichgewicht)', 'Large-v3: 2–12× Realzeit (beste Genauigkeit)', 'Metal-GPU ist in whisper.cpp der Standard', 'Kein Minutenpreis, vollständig offline'],
        updatedDate: '2026-12-23',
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
      { label: 'Weitere Whisper-Backends', anchor: '#backends' },
      { label: 'Lokal vs Cloud STT', anchor: '#cloud-comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Verwandte Artikel', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Auf Apple Silicon führt whisper.cpp Whisper über Metal auf der GPU aus; diese Seite nennt als Richtwert für large-v3 etwa 2–3× Realzeit auf dem ersten M1 und 10–14× auf M5 Pro und M5 Max, während die meisten unabhängigen Messungen (gelesen am 23. Dezember 2026) niedriger liegen (eine MLX-Messung auf einem M5 Max nennt 12–18×).' },
          { type: 'plain-terms', text: 'Whisper ist das offene Spracherkennungsmodell von OpenAI (MIT-Lizenz). whisper.cpp führt es auf dem Mac lokal aus: Laut README von whisper.cpp (gelesen am 23. Dezember 2026) läuft die Inferenz auf Apple Silicon vollständig auf der GPU über Metal. Es gibt keinen Audio-Upload und keinen Minutenpreis. Die Geschwindigkeitstabelle enthält Richtwerte, keine Labormessungen von PromptQuorum. Die M1-Zeilen stützen sich auf Community-Messungen; hinter den Zeilen M2 bis M5 steht keine veröffentlichte Messung, es sind ungeprüfte Planungsschätzungen.' },
        ],
        items: [
          'Large-v3 (Richtwert): 2–3× Realzeit auf M1, 10–12× auf M5 Pro, 12–14× auf M5 Max. Unabhängige Messungen (gelesen am 23. Dezember 2026) nennen 1,5× auf einem M1 Mac mini (whisper.cpp) und 3,4× auf einem M4 (MLX Whisper, 8 Bit).',
          'Large-v3-turbo hat 4 statt 32 Decoder-Schichten und laut OpenAI-README (gelesen am 23. Dezember 2026) auf einer A100 etwa die 8-fache relative Geschwindigkeit von large-v3; distil-large-v3 ist laut Modellkarte 6,3× schneller als large-v3.',
          'Metal ist in whisper.cpp auf Apple Silicon der Standard und braucht kein Build-Flag. Core ML ist optional: Laut README mehr als 3× schneller als reine CPU-Ausführung, dafür mit Modellkonvertierung und langsamem ersten Lauf.',
          'Lokales Whisper hat keinen Minutenpreis, anders als abgerechnete Cloud-APIs (OpenAI whisper-1: 0,006 $ pro Minute, gelesen am 23. Dezember 2026), und das Audio bleibt auf dem Gerät.',
          'MLX Whisper, WhisperKit und faster-whisper sind Alternativen zu whisper.cpp; ein Drittanbieter-Test maß MLX Whisper mit large-v3-turbo 2,03× schneller als whisper.cpp (Hardware nicht angegeben).',
          'Apple führt den Mac mini mit M6 und den Mac Studio mit M5 Ultra seit dem 22. September 2026 als verfügbar (nur die Option mit 512 GB Speicher folgt Ende Oktober); für beide Chips wurde kein Benchmark mit angegebener Methode gefunden.',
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
        note: '×N Realzeit = N Sekunden Audio in 1 Sekunde transkribiert. Die Werte sind Richtwerte, keine PromptQuorum-Messungen. Die M1-Zeilen stützen sich auf Community-Messungen; hinter den Zeilen M2 bis M5 steht keine veröffentlichte Messung, es sind ungeprüfte Planungsschätzungen. Der öffentliche Benchmark-Thread von whisper.cpp (Issue #89, eröffnet am 25. Oktober 2022) enthält nur Ergebnisse der M1-Familie, das neueste vom 17. Januar 2026 (gelesen am 23. Dezember 2026). Unabhängige Messungen (gelesen am 23. Dezember 2026) liegen niedriger oder nutzen ein anderes Backend: Ein Lauf mit whisper.cpp v1.5.1 auf einem M1 Mac mini mit 16 GB maß für large-v3 1,50× mit Metal und 1,57× mit Core ML plus Metal ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), Autor muo); ein [DevelopersIO](https://dev.classmethod.jp/articles/20260506-macscribe-mlx-whisper/)-Test auf einem M4 mit 32 GB und mlx-whisper 0.4.3 (8 Bit) maß 3,44× für large und 10,82× für medium bei einer 38-Minuten-Datei (6. Mai 2026); [Contra Collective](https://contracollective.com/blog/local-speech-to-text-whisper-parakeet-mlx-m5-max-2026) nennt ungefähr 12–18× für large-v3 und 20–30× für large-v3-turbo mit MLX auf einem M5 Max; der Beitrag nennt nur eine Teilmethode (M5 Max mit 64 GB, MLX, ein Stream, saubere englische Audiodatei) und weder Audiolänge noch Quantisierung noch Anzahl der Läufe. Ein Beitrag im koreanischen Forum [PyTorchKR](https://discuss.pytorch.kr/t/gn-whisper-nvidia-4090-m1-m2-m3-mlx/3038) vom 14. Dezember 2023, der einen GeekNews-Eintrag zusammenfasst, nennt Zeiten für die Transkription einer 10-Minuten-Audiodatei mit Whisper: 216 s auf einem M1 Pro mit MLX, 95 s auf einem M2 Ultra, 100 s auf einem M3 Max und 186 s auf einer RTX 4090 (i7, 64 GB); die Modellgröße ist nicht angegeben. Das sind Drittwerte und nicht direkt mit der Tabelle vergleichbar. Laut Apple Newsroom (gelesen am 23. Dezember 2026) kostet der Mac mini mit M6 ab 1.049 € (Bildung 929 €; 16 GB Standard, bis 32 GB, bis 170 GB/s), mit M5 Pro ab 1.999 € (1.879 €; bis 64 GB, 307 GB/s). Der Mac Studio mit M5 Max startet bei 2.499 $ und mit M5 Ultra bei 5.499 $ (US-Preise, bis 512 GB, 1,2 TB/s); Preise in Deutschland können abweichen. Alle vier sind seit dem 22. September 2026 verfügbar, die Option mit 512 GB folgt Ende Oktober. Für M6 und M5 Ultra wurde kein Benchmark mit angegebener Methode gefunden.',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'Richtwerte für die Realzeit-Geschwindigkeit von Whisper large-v3 je Apple-Silicon-Chip, wie auf dieser Seite geschätzt: M1 etwa 2–3×, M5 Pro 10–12×, M5 Max 12–14× über Metal in whisper.cpp. PromptQuorum hat diese Werte nicht gemessen; nur die M1-Werte stützen sich auf Community-Messungen.',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Whisper-Modellgrößen – Welches sollten Sie wählen?',
        tableFormat: true,
        columns: ['Modell', 'Parameter', 'Festplattengröße', 'RAM-Verwendung', 'Tempo vs. large-v3', 'Am besten für'],
        rows: [
          { modell: 'tiny', parameter: '39M', 'festplattengröße': '75 MiB', 'ram-verwendung': '~273 MB', 'tempo vs. large-v3': '~10×', 'am besten für': 'Echtzeit, geringste Genauigkeit' },
          { modell: 'base', parameter: '74M', 'festplattengröße': '142 MiB', 'ram-verwendung': '~388 MB', 'tempo vs. large-v3': '~7×', 'am besten für': 'Echtzeit auf älteren Macs' },
          { modell: 'small', parameter: '244M', 'festplattengröße': '466 MiB', 'ram-verwendung': '~852 MB', 'tempo vs. large-v3': '~4×', 'am besten für': 'Ausgewogen: Tempo und Qualität' },
          { modell: 'medium', parameter: '769M', 'festplattengröße': '1,5 GiB', 'ram-verwendung': '~2,1 GB', 'tempo vs. large-v3': '~2×', 'am besten für': 'Hohe Qualität, langsamer' },
          { modell: 'large-v3', parameter: '1,55B', 'festplattengröße': '2,9 GiB', 'ram-verwendung': '~3,9 GB', 'tempo vs. large-v3': '1×', 'am besten für': 'Beste Genauigkeit' },
          { modell: 'large-v3-turbo', parameter: '809M', 'festplattengröße': '1,5 GiB', 'ram-verwendung': 'nicht angegeben', 'tempo vs. large-v3': '~8×', 'am besten für': 'Tempo und Qualität im Gleichgewicht' },
          { modell: 'distil-large-v3', parameter: '756M', 'festplattengröße': '1,4 GiB', 'ram-verwendung': 'nicht angegeben', 'tempo vs. large-v3': '6,3× (Modellkarte)', 'am besten für': 'Schneller als large-v3' },
        ],
        note: 'Die Festplattengrößen sind die ggml-Dateigrößen auf Hugging Face (ggerganov/whisper.cpp; distil-large-v3 aus dem distil-whisper-Repository), gelesen am 23. Dezember 2026. Der Speicherbedarf stammt aus dem whisper.cpp-README je Modell (es nennt die large-Familie, nicht large-v3-turbo oder distil-large-v3). Das relative Tempo ist die Angabe aus dem OpenAI-README, gemessen auf einer A100 mit dem PyTorch-Referenzcode, bzw. die Modellkarte von distil-whisper für distil-large-v3; auf einem Mac weichen die Werte ab. Die distil-whisper-Karte nennt für distil-large-v3 eine Kurzform-WER von 9,7 % gegenüber 8,4 % für large-v3 in ihrem Testmix, das Tempo kostet also etwas Genauigkeit. OpenAI bewertet Koreanisch, Japanisch und Mandarin mit der Zeichenfehlerrate statt der Wortfehlerrate. PromptQuorum konnte keine englischen WER-Werte je Modell für die ggml-Builds auf eine Primärquelle zurückführen und nennt daher keine.',
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine: Welches Backend?',
        content: [
          'Whisper auf Apple Silicon hat drei Beschleunigungswege, jeder mit Abwägungen.',
          '',
          'Metal (über whisper.cpp) — Standard: Laut README von whisper.cpp (gelesen am 23. Dezember 2026) läuft die Inferenz auf Apple Silicon vollständig auf der GPU über Metal. Es braucht kein Build-Flag und keine Konvertierung und funktioniert auf allen M-Chips. Am besten für: die meisten Nutzer und das einfachste Setup.',
          '',
          'Core ML (optionaler Encoder) — fortgeschritten: Laut README läuft der Core-ML-Encoder auf der Apple Neural Engine und ist mehr als 3× schneller als reine CPU-Ausführung; der erste Lauf ist langsam, während die ANE das Modell kompiliert. Nötig sind ein erzeugtes Core-ML-Modell (./models/generate-coreml-model.sh) und ein Build mit -DWHISPER_COREML=1. Ein Lauf mit whisper.cpp v1.5.1 auf einem M1 Mac mini mit 16 GB maß beim large-v3-Encoder 2.855 ms (Metal) gegenüber 1.944 ms (Core ML) pro Lauf und bei der ganzen Datei 1.489 s (Metal) gegenüber 1.422 s (Core ML plus Metal), etwa 4,5 % ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), Autor muo, gelesen am 23. Dezember 2026). Am besten für: encoderlastige Aufgaben, bei denen der Einrichtungsaufwand tragbar ist.',
          '',
          'Apple Neural Engine (ANE) — erreichbar über Core ML. Das README verlinkt außerdem ANEForge, das es als etwa 2× schneller als den Core-ML-Encoder von tiny bis medium beschreibt. Am besten für: Nutzer, die die Encoder-Auslagerung testen wollen; das README nennt keine Akkuwerte.',
          '',
          'Entscheidungshilfe: Erstes Setup → Metal (whisper.cpp). Schnellstes large-v3 auf einem aktuellen Mac → Metal, Core ML plus Metal und MLX Whisper mit eigenem Audio messen (Setup-Schritt 6). Live-Mikrofon → whisper-stream mit Metal.',
        ],
        items: [
          'Metal (whisper.cpp): Standard auf Apple Silicon, keine Konvertierung nötig',
          'Core ML: optionaler Encoder auf der Neural Engine, laut README mehr als 3× schneller als reine CPU, Konvertierung nötig',
          'Neural Engine: über Core ML erreichbar; ein M1-Lauf maß etwa 4,5 % gegenüber reinem Metal',
        ],
      },
      setup: {
        id: 'setup',
        title: 'Setup: whisper.cpp mit Metal-Beschleunigung',
        numberedItems: [
          { title: 'Abhängigkeiten installieren', whyItMatters: 'xcode-select --install (Xcode-Tools)\nbrew install cmake ffmpeg (Build und Audio-Konvertierung)' },
          { title: 'whisper.cpp klonen und bauen (Metal ist Standard)', whyItMatters: 'git clone https://github.com/ggml-org/whisper.cpp\ncd whisper.cpp\ncmake -B build\ncmake --build build -j --config Release\n./build/bin/whisper-cli -h' },
          { title: 'Modell herunterladen', whyItMatters: 'bash ./models/download-ggml-model.sh small (466 MiB, Echtzeit)\nbash ./models/download-ggml-model.sh large-v3 (2,9 GiB, beste Genauigkeit)\nbash ./models/download-ggml-model.sh large-v3-turbo (1,5 GiB, schneller)' },
          { title: 'Audiodatei transkribieren', whyItMatters: './build/bin/whisper-cli -m models/ggml-large-v3.bin -f /path/to/audio.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -oj (JSON)\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -l de (Sprache festlegen)' },
          { title: 'Nicht-WAV-Audio zuerst konvertieren (whisper-cli liest 16-Bit-WAV)', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f output.wav' },
          { title: 'Den eigenen Mac messen', whyItMatters: 'time ./build/bin/whisper-cli -m models/ggml-small.bin -f audio.wav\nRealzeit-Faktor = Audiolänge ÷ Laufzeit in Sekunden\n./build/bin/whisper-bench -m models/ggml-small.bin (nur Encoder)' },
        ],
      },
      realtime: {
        id: 'realtime',
        title: 'Echtzeit-Streaming-Transkription (Live-Mikrofon)',
        content: [
          'Für Live-Transkription vom Mikrofon — Sprachassistenten, Meeting-Transkription, Barrierefreiheit.',
          '',
          'Option 1: Stream-Beispiel von whisper.cpp (Build mit -DWHISPER_SDL2=ON; benötigt SDL2, z. B. brew install sdl2)',
          './build/bin/whisper-stream -m models/ggml-small.bin -t 8 --step 500 --length 5000',
          '# --step 500: alle 500 ms verarbeiten',
          '# --length 5000: letzte 5 Sekunden Kontext behalten',
          '',
          'Option 2: Python mit faster-whisper (siehe Codeblock unten). Auf dem Mac läuft das auf der CPU: Das CTranslate2-README (gelesen am 23. Dezember 2026) nennt Apple-GPU-Unterstützung nur als experimentell (device="mps"), und device="auto" wählt immer die CPU.',
          '',
          'Eine Latenz auf einem M5 Pro von grob 200 ms (small), 400–600 ms (large-v3-turbo) und 0,8–1,2 s (large-v3) hinter Echtzeit ist eine Schätzung ohne Quelle, keine PromptQuorum-Messung und nicht aus einer veröffentlichten Messung übernommen; die Chunk-Länge (--step, --length) kommt hinzu.',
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
        note: 'Schätzung ohne Quelle auf einem M5 Pro, nicht von PromptQuorum gemessen und nicht aus einer veröffentlichten Messung übernommen: Spracherkennung etwa 300 ms, Sprachmodell etwa 700 ms, Sprachausgabe etwa 200 ms, insgesamt rund 1,2 Sekunden. Der Code führt Whisper über faster-whisper auf der CPU aus; whisper.cpp mit Metal ist die Alternative.',
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Beste Whisper-Konfiguration nach Mac-Modell',
        tableFormat: true,
        columns: ['Mac-Konfiguration', 'Empfohlenes Modell', 'Realzeit-Mehrfach', 'Use Case'],
        rows: [
          { 'mac-konfiguration': 'M1/M2 Basis 8GB', 'empfohlenes modell': 'small', 'realzeit-mehrfach': '12–14×', 'use case': 'Leichte Transkription' },
          { 'mac-konfiguration': 'M1/M2 Basis 16GB', 'empfohlenes modell': 'small oder distil-large-v3', 'realzeit-mehrfach': '12–14× (small)', 'use case': 'Allgemeine Verwendung' },
          { 'mac-konfiguration': 'M3/M4 Basis', 'empfohlenes modell': 'distil-large-v3', 'realzeit-mehrfach': 'Kein Mac-Wert (siehe Hinweis)', 'use case': 'Bessere Qualität, immer noch schnell' },
          { 'mac-konfiguration': 'M5 Basis 32GB', 'empfohlenes modell': 'large-v3-turbo', 'realzeit-mehrfach': 'Kein Mac-Wert (siehe Hinweis)', 'use case': 'Geschwindigkeit + Qualität' },
          { 'mac-konfiguration': 'M5 Pro 36–64GB', 'empfohlenes modell': 'large-v3', 'realzeit-mehrfach': '10–12×', 'use case': 'Maximale Genauigkeit' },
          { 'mac-konfiguration': 'M5 Pro + gleichzeitiges LLM', 'empfohlenes modell': 'large-v3 + Llama 3.1 8B', 'realzeit-mehrfach': 'nicht gemessen', 'use case': 'Sprachassistent' },
          { 'mac-konfiguration': 'M5 Max 128GB', 'empfohlenes modell': 'large-v3 + LLM + TTS', 'realzeit-mehrfach': '12–14×', 'use case': 'Vollständiger Multi-Modal-Stack' },
        ],
        note: 'Die Faktoren sind Richtwert-Schätzungen im Einklang mit der Tabelle oben, keine Messungen. Für distil-large-v3 und large-v3-turbo nennt die Tabelle keinen Mac-Faktor: Die veröffentlichten relativen Tempi (6,3× und etwa 8× gegenüber large-v3) stammen von anderer Hardware und lassen sich hier nicht in einen Mac-Wert umrechnen. Für einen Echtzeit-Sprachassistenten liefern small oder large-v3-turbo die geringste Latenz. Für Meeting- oder Podcast-Transkription bietet large-v3 die höchste Genauigkeit, bei einer Verzögerung von ein bis zwei Sekunden (Schätzung ohne Quelle). Die Zeile mit gleichzeitigem LLM nennt keinen Faktor: PromptQuorum hat keine Messung mit Whisper und einem LLM zugleich gelesen.',
      },
      backends: {
        id: 'backends',
        title: 'Weitere Whisper-Backends auf dem Mac: MLX Whisper, WhisperKit, faster-whisper',
        content: 'whisper.cpp ist nur einer von mehreren Wegen, Whisper auf dem Mac auszuführen. Die Tabelle nennt die wichtigsten Alternativen mit den Daten ihrer letzten Veröffentlichung, gelesen am 23. Dezember 2026 im jeweiligen Repository. mlx-whisper hat seit dem 29. August 2025 keine Veröffentlichung mehr, und die letzte Änderung an seinem Ordner in ml-explore/mlx-examples stammt vom 15. Dezember 2025, mehr als 12 Monate vor diesem Lesedatum; prüfen Sie vor dem Einsatz, ob es gepflegt wird. Die Geschwindigkeitswerte in der letzten Spalte stammen von Dritten, sind zugeordnet und nicht von PromptQuorum gemessen.',
        tableFormat: true,
        columns: ['Backend', 'Läuft auf', 'Letzte Version', 'Ergebnis Dritter'],
        rows: [
          { backend: '[whisper.cpp](https://github.com/ggml-org/whisper.cpp)', 'läuft auf': 'GPU (Metal), optional Core ML', 'letzte version': 'v1.9.6, 23. Nov. 2026', 'ergebnis dritter': 'Basis in der Tabelle oben' },
          { backend: '[mlx-whisper](https://github.com/ml-explore/mlx-examples/tree/main/whisper)', 'läuft auf': 'GPU (MLX)', 'letzte version': '0.4.3, 29. Aug. 2025', 'ergebnis dritter': '2,03× vs. whisper.cpp, ein Test' },
          { backend: '[WhisperKit](https://github.com/argmaxinc/argmax-oss-swift)', 'läuft auf': 'Core ML (Swift)', 'letzte version': 'v1.2.0, 18. Dez. 2026', 'ergebnis dritter': 'M4: 2,22 s, ein Clip' },
          { backend: '[faster-whisper](https://github.com/SYSTRAN/faster-whisper)', 'läuft auf': 'CPU (GPU experimentell)', 'letzte version': 'v1.2.1, 31. Okt. 2025', 'ergebnis dritter': 'M4: 6,96 s (CPU, int8, beam 1), ein Clip' },
          { backend: '[parakeet-mlx](https://github.com/senstella/parakeet-mlx) (kein Whisper)', 'läuft auf': 'GPU (MLX)', 'letzte version': 'Kein GitHub-Release; Push 15. Dez. 2026', 'ergebnis dritter': 'M4: 0,50 s (Modell v2), ein Clip' },
        ],
        note: 'Der Wert 2,03× stammt aus einem Blogbeitrag vom 9. Januar 2026 ([notes.billmill.org](https://notes.billmill.org/dev_blog/2026/01/updated_my_mlx_whisper_vs._whisper.cpp_benchmark.html)): large-v3-turbo, 13,135 s gegenüber 26,704 s über 10 Läufe mit hyperfine, Hardware nicht angegeben. Die Einzel-Clip-Zeiten stammen aus dem README von [anvanvan/mac-whisper-speedtest](https://github.com/anvanvan/mac-whisper-speedtest) für ein MacBook Pro M4 mit 24 GB (gelesen am 23. Dezember 2026): ein Clip (Länge nicht angegeben) und je Zeile andere Modelle, sie zeigen also eine Reihenfolge für diesen Test, kein allgemeines Ranking. Die Zeile faster-whisper lief mit large-v3-turbo auf der CPU mit int8 und Beam 1; die Zeile parakeet-mlx nutzte parakeet-tdt-0.6b-v2, nicht v3. Parakeet TDT 0.6B v3 (NVIDIA, CC BY 4.0) deckt 25 europäische Sprachen ab, Whisper 99.',
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: 'Lokal Whisper vs Cloud Speech-to-Text Services',
        tableFormat: true,
        columns: ['Metrik', 'Whisper Lokal (M5 Pro)', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { metrik: 'Kosten pro Stunde Audio', 'whisper lokal (m5 pro)': '0 $ Minutenpreis', 'google speech-to-text': '0,96–1,44 $', 'openai whisper api': '0,36 $ (whisper-1)', assemblyai: '0,15–0,21 $' },
          { metrik: 'Preisbasis', 'whisper lokal (m5 pro)': 'Kein Minutenpreis', 'google speech-to-text': 'V2 0,016 $/Min., V1 0,024 $/Min. (ohne Protokollierung)', 'openai whisper api': 'whisper-1 0,006 $/Min.', assemblyai: 'Universal-2 0,15 $/h, STT-3.7 0,21 $/h' },
          { metrik: 'Latenz', 'whisper lokal (m5 pro)': '~0,2–1,2 s (Schätzung ohne Quelle)', 'google speech-to-text': 'Kein Wert gelesen', 'openai whisper api': 'Kein Wert gelesen', assemblyai: 'Kein Wert gelesen' },
          { metrik: 'Datenschutz', 'whisper lokal (m5 pro)': 'Audio bleibt auf dem Mac', 'google speech-to-text': 'An Google gesendet', 'openai whisper api': 'An OpenAI gesendet', assemblyai: 'An AssemblyAI gesendet' },
          { metrik: 'Offline nutzbar', 'whisper lokal (m5 pro)': 'Ja', 'google speech-to-text': 'Nein', 'openai whisper api': 'Nein', assemblyai: 'Nein' },
          { metrik: 'Sprachen', 'whisper lokal (m5 pro)': '99', 'google speech-to-text': '125', 'openai whisper api': '99', assemblyai: '32 (STT-3.7)' },
          { metrik: 'Einrichtung', 'whisper lokal (m5 pro)': 'Bauen und Modell laden', 'google speech-to-text': 'API-Schlüssel', 'openai whisper api': 'API-Schlüssel', assemblyai: 'API-Schlüssel' },
        ],
        note: 'Monatliche Kosten bei 8 Stunden Audio pro Tag (240 Stunden): Google 230 $ (V2) bis 346 $ (V1 ohne Datenprotokollierung), OpenAI whisper-1 86 $ (gpt-4o-mini-transcribe 0,003 $ pro Minute: 43 $), AssemblyAI 36 bis 50 $, lokal 0 $ Minutenpreis plus Strom. Die Cloud-Preise sind Listenpreise der Anbieter in US-Dollar, gelesen am 23. Dezember 2026 unter [developers.openai.com/api/docs/pricing](https://developers.openai.com/api/docs/pricing), [cloud.google.com/speech-to-text/pricing](https://cloud.google.com/speech-to-text/pricing) und [assemblyai.com/pricing](https://www.assemblyai.com/pricing); AssemblyAI nennt ein Startguthaben von 50 $. Bei datenschutzsensiblen Aufgaben (Medizin, Recht, Journalismus) hält die lokale Transkription das Audio auf dem Gerät statt auf dem Server eines Dritten; das ist keine Rechts- oder Compliance-Beratung, und Compliance hängt von mehr ab als vom Ort der Transkription. Beispielrechnung für einen Mac, der nur für Transkription gekauft wird: Ein Mac mini mit M5 Pro für 1.699 $ (US-Preis, Apple, gelesen am 23. Dezember 2026) würde bei 240 Stunden im Monat ungefähr 5 Monate (Google V1) bis 20 Monate (OpenAI whisper-1) und bei AssemblyAI 34 bis 47 Monate brauchen, vor Strom und ohne die übrige Nutzung des Macs; die Rechnung ist nur ein grobes Beispiel.',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'Lokales Whisper auf einem M5 Pro gegenüber Listenpreisen für Cloud-Spracherkennung (gelesen am 23. Dezember 2026): kein Minutenpreis gegenüber 0,15–1,44 $ pro Stunde, das Audio bleibt auf dem Mac.',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'Ist Whisper schneller als Cloud-APIs?', a: 'Das hängt von der Audiolänge und vom Netzwerk ab. Ein lokaler Lauf braucht keinen Upload, und der Richtwert für large-v3 auf einem M5 Pro liegt bei 10–12× Realzeit (siehe Tabelle). Cloud-APIs fügen Upload- und Wartezeit hinzu; ein Latenzwert der Anbieter wurde für diese Seite nicht gelesen, daher vergleicht PromptQuorum die Latenz nicht. Lokal gibt es keinen Minutenpreis.' },
          { q: 'Kann Whisper mehrere Sprecher unterscheiden?', a: 'Whisper benennt keine Sprecher; es liefert Text mit Zeitstempeln. whisper.cpp hat eine experimentelle tinydiarize-Option (Modell small.en-tdrz mit dem Flag -tdrz), die Sprecherwechsel im Englischen als [SPEAKER_TURN] markiert. Wer gesprochen hat, braucht ein separates Diarisierungs-Tool.' },
          { q: 'Welche Sprachen werden unterstützt?', a: 'Laut OpenAI-README (gelesen am 23. Dezember 2026) unterstützt Whisper 99 Sprachen mit automatischer Erkennung; die Leistung schwankt stark je nach Sprache. OpenAI bewertet Koreanisch, Japanisch, Mandarin und Kantonesisch mit der Zeichenfehlerrate. Die OpenAI-Diskussion #2363 nennt large-v3-turbo ähnlich leistungsfähig wie large-v2, mit stärkerem Rückgang bei einigen Sprachen wie Thai und Kantonesisch, und nicht für Übersetzung trainiert.' },
          { q: 'Welches Whisper-Modell hat das beste Verhältnis von Tempo und Qualität?', a: 'Für Echtzeit sind large-v3-turbo oder distil-large-v3 die üblichen Wahlen. Large-v3-turbo hat 4 statt 32 Decoder-Schichten und in der A100-Tabelle von OpenAI etwa die 8-fache relative Geschwindigkeit von large-v3; distil-large-v3 ist laut Modellkarte 6,3× schneller als large-v3, bei einer Kurzform-WER von 9,7 % gegenüber 8,4 % für large-v3.' },
          { q: 'Kommt Whisper mit Akzenten oder Nicht-Muttersprachlern zurecht?', a: 'Ja, aber die Genauigkeit schwankt. Die Modellkarte von OpenAI (gelesen am 23. Dezember 2026) nennt unterschiedliche Leistung je nach Akzent und Dialekt. Testen Sie das Modell mit Aufnahmen der tatsächlichen Sprecher, statt sich auf einen allgemeinen Wert zu verlassen.' },
          { q: 'Eignet sich Whisper für Podcasts und Musik?', a: 'Gesprochene Podcasts sind der typische Einsatz. Musik mit Gesang liefert meist schlechte Ergebnisse, weil Whisper für Sprache trainiert ist; testen Sie zuerst eine Probe oder nutzen Sie ein spezialisiertes Modell.' },
          { q: 'Wie genau ist Whisper bei Fachbegriffen?', a: 'Spezielle Fachbegriffe können falsch transkribiert werden. Nutzen Sie einen Vokabel-Prompt, sofern Ihr Tool einen bietet (siehe whisper-cli -h), und prüfen Sie Namen und Fachjargon in der Ausgabe.' },
          { q: 'Kann ich mehrere Whisper-Instanzen auf einem Mac betreiben?', a: 'Zuerst begrenzt der Speicher. Das whisper.cpp-README nennt etwa 3,9 GB für das large-Modell (gelesen am 23. Dezember 2026); ein Mac mit 36 GB Unified Memory hat daher Platz für mehrere Instanzen neben System und anderen Apps, doch parallele Läufe teilen sich dieselbe GPU und laufen langsamer. PromptQuorum hat parallele Läufe nicht gemessen.' },
          { q: 'Läuft Whisper auf einem M1 MacBook Pro?', a: 'Ja. whisper.cpp läuft auf Chips der M1-Familie über Metal, und die Tabelle nennt als Richtwert 3–4× Realzeit für large-v3 auf einem M1 Pro (2–3× auf einem M1). Eine unabhängige Messung auf einem M1 Mac mini mit 16 GB ergab 1,50× für large-v3 mit whisper.cpp v1.5.1 ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), Autor muo, gelesen am 23. Dezember 2026); kleinere Modelle sind mehrfach schneller. Das large-Modell braucht laut README etwa 3,9 GB Speicher.' },
          { q: 'Ist whisper.cpp oder MLX Whisper auf dem Mac schneller?', a: 'Das hängt von Hardware, Modell und Build ab. Ein Drittanbieter-Test (Blogbeitrag vom 9. Januar 2026, Hardware nicht angegeben) maß MLX Whisper mit large-v3-turbo 2,03× schneller als whisper.cpp (13,135 s gegenüber 26,704 s). Ein Einzel-Clip-Test auf einem MacBook Pro M4 mit 24 GB (Clip-Länge nicht angegeben) maß 1,02 s für mlx-whisper und 1,23 s für whisper.cpp mit Core ML (large-v3-turbo-q5_0). Messen Sie mit eigenem Audio (Setup-Schritt 6).' },
          { q: 'Nutzt faster-whisper die Mac-GPU?', a: 'Standardmäßig nicht. Das CTranslate2-README (gelesen am 23. Dezember 2026) nennt CPU-Unterstützung für ARM64 einschließlich Apple Accelerate und Apple-GPU-Unterstützung nur als experimentell über device="mps"; device="auto" wählt immer die CPU. Für GPU-Nutzung auf dem Mac sind whisper.cpp (Metal) und MLX Whisper die üblichen Wege.' },
        ],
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
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-fr.webp',
    title: 'Whisper sur Apple Silicon 2026 : Benchmarks Metal, Configuration Core ML, Guide M1–M5',
    seoTitle: 'Whisper STT Apple Silicon 2026 : Benchmarks Metal M1–M5',
    intro: 'Reconnaissance vocale Whisper sur Apple Silicon : vitesses indicatives Metal et Core ML de M1 à M5 Max, autres moteurs, guide d\'installation, choix du modèle et transcription en temps réel.',
    metaDescription: 'Whisper sur Mac : vitesses indicatives Metal de M1 à M5, MacBook M1 compatible ?, installation de whisper.cpp, Core ML, MLX Whisper et temps réel.',
    twitterDescription: 'Whisper sur Apple Silicon : vitesses indicatives Metal M1–M5, installation de whisper.cpp, Core ML et MLX Whisper comparés, guide STT temps réel.',
    publishDate: '2026-05-15',
    dateModified: '2026-12-23',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3', 'Whisper large-v3-turbo', 'distil-large-v3', 'MLX Whisper', 'WhisperKit', 'faster-whisper', 'Parakeet TDT 0.6B v3'],
    current_hardware_mentioned: ['M1', 'M4', 'M5 Pro', 'M5 Max', 'M6', 'M5 Ultra'],
    audience: 'Utilisateurs Mac mettant en œuvre la reconnaissance vocale locale.',
    readTime: '14 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', 'reconnaissance vocale locale', 'transcription temps réel', 'benchmarks Apple Silicon'],
    leadAnswerBlock: '**Whisper large-v3 tourne à environ 10–12× le temps réel sur un M5 Pro via le moteur Metal de whisper.cpp (valeur indicative), et large-v3-turbo est plus rapide. Estimations de planification non vérifiées, pas des mesures de PromptQuorum. Transcription hors ligne, sans tarif à la minute.**',
    quickAnswerTop: {
      en: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      de: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      fr: {
        question: 'Quelle est la vitesse de Whisper sur Mac ?',
        answer: 'Valeurs indicatives, pas des mesures de PromptQuorum : tiny 32–55× le temps réel, small 12–30×, large-v3 2–12× (puces de base et Pro, M1 à M5 Pro).',
        bullets: ['Tiny : 32–55× temps réel (rapide, précision réduite)', 'Small : 12–30× temps réel (équilibré)', 'Large-v3-turbo : plus rapide que large-v3, sans chiffre pour Mac (équilibre vitesse/qualité)', 'Large-v3 : 2–12× temps réel (meilleure précision)', 'Le GPU Metal est le choix par défaut de whisper.cpp', 'Pas de tarif à la minute, entièrement hors ligne'],
        updatedDate: '2026-12-23',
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
      { label: 'Pipeline d\'assistant vocal', anchor: '#integration' },
      { label: 'Meilleure configuration par Mac', anchor: '#model-choice' },
      { label: 'Autres moteurs Whisper', anchor: '#backends' },
      { label: 'STT local vs cloud', anchor: '#cloud-comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Articles liés', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Sur Apple Silicon, whisper.cpp exécute Whisper sur le GPU via Metal ; cette page donne comme valeur indicative pour large-v3 environ 2–3× le temps réel sur le M1 d\'origine et 10–14× sur M5 Pro et M5 Max, alors que la plupart des mesures indépendantes (lues le 23 décembre 2026) sont plus basses (une mesure MLX sur un M5 Max indique 12–18×).' },
          { type: 'plain-terms', text: 'Whisper est le modèle ouvert de reconnaissance vocale d\'OpenAI (licence MIT). whisper.cpp l\'exécute en local sur le Mac : d\'après le README de whisper.cpp (lu le 23 décembre 2026), l\'inférence sur Apple Silicon s\'exécute entièrement sur le GPU via Metal. L\'audio n\'est pas envoyé et il n\'y a pas de tarif à la minute. Le tableau de vitesses contient des estimations indicatives de planification, pas de tests de laboratoire de PromptQuorum. Les lignes M1 s\'appuient sur des mesures rapportées par la communauté ; aucune mesure publiée ne sous-tend les lignes M2 à M5, ce sont des estimations de planification non vérifiées.' },
        ],
        items: [
          'Large-v3 (indicatif) : 2–3× le temps réel sur M1, 10–12× sur M5 Pro, 12–14× sur M5 Max. Des mesures indépendantes (lues le 23 décembre 2026) donnent 1,5× sur un Mac mini M1 (whisper.cpp) et 3,4× sur un M4 (MLX Whisper, 8 bits).',
          'Large-v3-turbo a 4 couches de décodeur au lieu de 32 et environ 8× la vitesse relative de large-v3 sur un A100 dans le README d\'OpenAI (lu le 23 décembre 2026) ; distil-large-v3 est 6,3× plus rapide que large-v3 selon sa fiche de modèle.',
          'Metal est le choix par défaut de whisper.cpp sur Apple Silicon, sans option de compilation. Core ML est facultatif : d\'après le README, plus de 3× plus rapide qu\'une exécution CPU seule, au prix d\'une conversion du modèle et d\'un premier lancement lent.',
          'Whisper en local n\'a pas de tarif à la minute, contrairement aux API cloud facturées (OpenAI whisper-1 : 0,006 $ par minute, lu le 23 décembre 2026), et l\'audio reste sur l\'appareil.',
          'MLX Whisper, WhisperKit et faster-whisper sont des alternatives à whisper.cpp ; un test tiers a mesuré MLX Whisper 2,03× plus rapide que whisper.cpp avec large-v3-turbo (matériel non indiqué).',
          'Apple indique le Mac mini M6 et le Mac Studio M5 Ultra comme disponibles depuis le 22 septembre 2026 (seule l\'option de 512 Go de mémoire suit fin octobre) ; aucun benchmark avec méthode indiquée n\'a été trouvé pour ces deux puces.',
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
        note: '×N temps réel = N secondes d\'audio transcrites en 1 seconde. Les chiffres sont des estimations indicatives de planification, pas des mesures de PromptQuorum. Les lignes M1 s\'appuient sur des mesures rapportées par la communauté ; aucune mesure publiée ne sous-tend les lignes M2 à M5, ce sont des estimations de planification non vérifiées. Le fil de benchmarks public de whisper.cpp (issue n° 89, ouverte le 25 octobre 2022) ne contient que des résultats de la famille M1, le plus récent daté du 17 janvier 2026 (lu le 23 décembre 2026). Des mesures indépendantes (lues le 23 décembre 2026) sont plus basses ou utilisent un autre moteur : un test avec whisper.cpp v1.5.1 sur un Mac mini M1 de 16 Go a mesuré 1,50× avec Metal et 1,57× avec Core ML plus Metal pour large-v3 ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), auteur muo) ; un test [DevelopersIO](https://dev.classmethod.jp/articles/20260506-macscribe-mlx-whisper/) sur un M4 de 32 Go avec mlx-whisper 0.4.3 (8 bits) a mesuré 3,44× pour large et 10,82× pour medium sur un fichier de 38 minutes (6 mai 2026) ; [Contra Collective](https://contracollective.com/blog/local-speech-to-text-whisper-parakeet-mlx-m5-max-2026) annonce environ 12–18× pour large-v3 et 20–30× pour large-v3-turbo avec MLX sur un M5 Max ; le billet ne donne qu\'une méthode partielle (M5 Max de 64 Go, MLX, un seul flux, audio anglais propre) et n\'indique ni la durée de l\'audio, ni la quantification, ni le nombre d\'exécutions. Un message du forum coréen [PyTorchKR](https://discuss.pytorch.kr/t/gn-whisper-nvidia-4090-m1-m2-m3-mlx/3038) daté du 14 décembre 2023 et résumant un article de GeekNews donne des durées pour transcrire avec Whisper un fichier audio de 10 minutes : 216 s sur un M1 Pro avec MLX, 95 s sur un M2 Ultra, 100 s sur un M3 Max et 186 s sur une RTX 4090 (i7, 64 Go) ; la taille du modèle n\'est pas indiquée. Ce sont des chiffres de tiers, non directement comparables au tableau. Selon la salle de presse d\'Apple (lue le 23 décembre 2026), le Mac mini M6 démarre à 1 049 € (éducation 929 € ; 16 Go en standard, jusqu\'à 32 Go, jusqu\'à 170 Go/s) et le M5 Pro à 1 999 € (1 879 € ; jusqu\'à 64 Go, 307 Go/s). Le Mac Studio M5 Max démarre à 2 499 $ et le M5 Ultra à 5 499 $ (prix américains, jusqu\'à 512 Go, 1,2 To/s) ; les prix en France peuvent varier. Les quatre sont disponibles depuis le 22 septembre 2026, l\'option de 512 Go suit fin octobre. Aucun benchmark avec méthode indiquée n\'a été trouvé pour le M6 ni le M5 Ultra.',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'Vitesse indicative de Whisper large-v3 en temps réel par puce Apple Silicon, telle qu\'estimée sur cette page : M1 environ 2–3×, M5 Pro 10–12×, M5 Max 12–14× via Metal dans whisper.cpp. PromptQuorum n\'a pas mesuré ces chiffres ; seules les valeurs du M1 s\'appuient sur des mesures de la communauté.',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Tailles des modèles Whisper — Lequel choisir ?',
        tableFormat: true,
        columns: ['Modèle', 'Paramètres', 'Taille disque', 'RAM utilisée', 'Vitesse vs large-v3', 'Idéal pour'],
        rows: [
          { 'modèle': 'tiny', 'paramètres': '39M', 'taille disque': '75 Mio', 'ram utilisée': '~273 Mo', 'vitesse vs large-v3': '~10×', 'idéal pour': 'Temps réel, précision minimale' },
          { 'modèle': 'base', 'paramètres': '74M', 'taille disque': '142 Mio', 'ram utilisée': '~388 Mo', 'vitesse vs large-v3': '~7×', 'idéal pour': 'Temps réel sur Mac anciens' },
          { 'modèle': 'small', 'paramètres': '244M', 'taille disque': '466 Mio', 'ram utilisée': '~852 Mo', 'vitesse vs large-v3': '~4×', 'idéal pour': 'Équilibre vitesse/qualité' },
          { 'modèle': 'medium', 'paramètres': '769M', 'taille disque': '1,5 Gio', 'ram utilisée': '~2,1 Go', 'vitesse vs large-v3': '~2×', 'idéal pour': 'Haute qualité, plus lent' },
          { 'modèle': 'large-v3', 'paramètres': '1,55B', 'taille disque': '2,9 Gio', 'ram utilisée': '~3,9 Go', 'vitesse vs large-v3': '1×', 'idéal pour': 'Meilleure précision' },
          { 'modèle': 'large-v3-turbo', 'paramètres': '809M', 'taille disque': '1,5 Gio', 'ram utilisée': 'non indiqué', 'vitesse vs large-v3': '~8×', 'idéal pour': 'Équilibre vitesse/qualité' },
          { 'modèle': 'distil-large-v3', 'paramètres': '756M', 'taille disque': '1,4 Gio', 'ram utilisée': 'non indiqué', 'vitesse vs large-v3': '6,3× (fiche modèle)', 'idéal pour': 'Plus rapide que large-v3' },
        ],
        note: 'Les tailles de disque sont celles des fichiers ggml listées sur Hugging Face (ggerganov/whisper.cpp ; distil-large-v3 depuis le dépôt distil-whisper), lues le 23 décembre 2026. La mémoire est le chiffre du README de whisper.cpp par modèle (il liste la famille large, pas large-v3-turbo ni distil-large-v3). La vitesse relative est le chiffre du README d\'OpenAI, mesuré sur un A100 avec le code PyTorch de référence, et la fiche de modèle distil-whisper pour distil-large-v3 ; sur un Mac, les vitesses diffèrent. La fiche distil-whisper indique un WER en format court de 9,7 % pour distil-large-v3 contre 8,4 % pour large-v3 sur son jeu de test, le gain de vitesse coûte donc un peu de précision. OpenAI évalue le coréen, le japonais et le mandarin par le taux d\'erreur de caractères plutôt que par le taux d\'erreur de mots. PromptQuorum n\'a pas pu rattacher de WER anglais par modèle pour les builds ggml à une source primaire et n\'en affiche donc aucun.',
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine : Quel backend ?',
        content: [
          'Whisper sur Apple Silicon dispose de trois voies d\'accélération, chacune avec ses compromis.',
          '',
          'Metal (via whisper.cpp) — par défaut : d\'après le README de whisper.cpp (lu le 23 décembre 2026), l\'inférence sur Apple Silicon s\'exécute entièrement sur le GPU via Metal. Il n\'exige ni option de compilation ni conversion et fonctionne sur toutes les puces M. Idéal pour : la plupart des utilisateurs et l\'installation la plus simple.',
          '',
          'Core ML (encodeur facultatif) — avancé : le README indique que l\'encodeur Core ML s\'exécute sur l\'Apple Neural Engine et qu\'il est plus de 3× plus rapide qu\'une exécution CPU seule, avec un premier lancement lent pendant que l\'ANE compile le modèle. Il faut un modèle Core ML généré (./models/generate-coreml-model.sh) et une compilation avec -DWHISPER_COREML=1. Un test avec whisper.cpp v1.5.1 sur un Mac mini M1 de 16 Go a mesuré l\'encodeur large-v3 passant de 2 855 à 1 944 ms par exécution, et le fichier entier de 1 489 s (Metal) à 1 422 s (Core ML plus Metal), soit environ 4,5 % ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), auteur muo, lu le 23 décembre 2026). Idéal pour : les charges dominées par l\'encodeur quand le temps d\'installation est acceptable.',
          '',
          'Apple Neural Engine (ANE) — accessible via Core ML. Le README renvoie aussi à ANEForge, qu\'il décrit comme environ 2× plus rapide que l\'encodeur Core ML de tiny à medium. Idéal pour : tester le déport de l\'encodeur ; le README ne donne aucun chiffre de batterie.',
          '',
          'Aide au choix : première installation → Metal (whisper.cpp). large-v3 le plus rapide sur un Mac récent → mesurer Metal, Core ML plus Metal et MLX Whisper sur votre propre audio (étape 6 de l\'installation). Micro en direct → whisper-stream avec Metal.',
        ],
        items: [
          'Metal (whisper.cpp) : par défaut sur Apple Silicon, sans conversion',
          'Core ML : encodeur facultatif sur le Neural Engine, README : plus de 3× plus rapide que le CPU seul, conversion requise',
          'Neural Engine : accessible via Core ML ; un test M1 a mesuré environ 4,5 % de mieux que Metal seul',
        ],
      },
      setup: {
        id: 'setup',
        title: 'Installation : whisper.cpp avec accélération Metal',
        numberedItems: [
          { title: 'Installer les dépendances', whyItMatters: 'xcode-select --install (outils Xcode)\nbrew install cmake ffmpeg (compilation et conversion audio)' },
          { title: 'Cloner et compiler whisper.cpp (Metal par défaut)', whyItMatters: 'git clone https://github.com/ggml-org/whisper.cpp\ncd whisper.cpp\ncmake -B build\ncmake --build build -j --config Release\n./build/bin/whisper-cli -h' },
          { title: 'Télécharger un modèle', whyItMatters: 'bash ./models/download-ggml-model.sh small (466 Mio, temps réel)\nbash ./models/download-ggml-model.sh large-v3 (2,9 Gio, meilleure précision)\nbash ./models/download-ggml-model.sh large-v3-turbo (1,5 Gio, plus rapide)' },
          { title: 'Transcrire un fichier audio', whyItMatters: './build/bin/whisper-cli -m models/ggml-large-v3.bin -f /path/to/audio.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -oj (JSON)\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -l fr (préciser la langue)' },
          { title: 'Convertir d\'abord l\'audio non WAV (whisper-cli lit le WAV 16 bits)', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f output.wav' },
          { title: 'Mesurer son propre Mac', whyItMatters: 'time ./build/bin/whisper-cli -m models/ggml-small.bin -f audio.wav\nMultiple temps réel = durée de l\'audio ÷ secondes écoulées\n./build/bin/whisper-bench -m models/ggml-small.bin (encodeur seul)' },
        ],
      },
      realtime: {
        id: 'realtime',
        title: 'Transcription en streaming temps réel (microphone en direct)',
        content: [
          'Pour la transcription en direct depuis un micro — assistants vocaux, transcription de réunions, outils d\'accessibilité.',
          '',
          'Option 1 : exemple stream de whisper.cpp (compiler avec -DWHISPER_SDL2=ON ; nécessite SDL2, par exemple brew install sdl2)',
          './build/bin/whisper-stream -m models/ggml-small.bin -t 8 --step 500 --length 5000',
          '# --step 500 : traiter toutes les 500 ms',
          '# --length 5000 : conserver les 5 dernières secondes de contexte',
          '',
          'Option 2 : Python avec faster-whisper (voir le bloc de code ci-dessous). Sur Mac, cela s\'exécute sur le CPU : le README de CTranslate2 (lu le 23 décembre 2026) ne donne la prise en charge du GPU Apple que comme expérimentale (device="mps"), et device="auto" choisit toujours le CPU.',
          '',
          'Une latence sur M5 Pro d\'environ 200 ms (small), 400–600 ms (large-v3-turbo) et 0,8–1,2 s (large-v3) derrière le temps réel est une estimation sans source, pas une mesure de PromptQuorum et non tirée d\'une mesure publiée ; la longueur des segments (--step, --length) s\'y ajoute.',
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
        note: 'Estimation sans source sur un M5 Pro, non mesurée par PromptQuorum et non tirée d\'une mesure publiée : reconnaissance vocale environ 300 ms, modèle de langage environ 700 ms, synthèse vocale environ 200 ms, soit environ 1,2 seconde de bout en bout. Le code exécute Whisper via faster-whisper sur le CPU ; whisper.cpp avec Metal est l\'alternative.',
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Meilleure configuration Whisper par modèle de Mac',
        tableFormat: true,
        columns: ['Configuration Mac', 'Modèle recommandé', 'Multiplicateur temps réel', 'Cas d\'usage'],
        rows: [
          { 'configuration mac': 'M1/M2 base 8 Go', 'modèle recommandé': 'small', 'multiplicateur temps réel': '12–14×', 'cas d\'usage': 'Transcription légère' },
          { 'configuration mac': 'M1/M2 base 16 Go', 'modèle recommandé': 'small ou distil-large-v3', 'multiplicateur temps réel': '12–14× (small)', 'cas d\'usage': 'Usage général' },
          { 'configuration mac': 'M3/M4 base', 'modèle recommandé': 'distil-large-v3', 'multiplicateur temps réel': 'Pas de chiffre Mac (voir note)', 'cas d\'usage': 'Meilleure qualité, toujours rapide' },
          { 'configuration mac': 'M5 base 32 Go', 'modèle recommandé': 'large-v3-turbo', 'multiplicateur temps réel': 'Pas de chiffre Mac (voir note)', 'cas d\'usage': 'Vitesse + qualité' },
          { 'configuration mac': 'M5 Pro 36–64 Go', 'modèle recommandé': 'large-v3', 'multiplicateur temps réel': '10–12×', 'cas d\'usage': 'Précision maximale' },
          { 'configuration mac': 'M5 Pro + LLM simultané', 'modèle recommandé': 'large-v3 + Llama 3.1 8B', 'multiplicateur temps réel': 'non mesuré', 'cas d\'usage': 'Assistant vocal' },
          { 'configuration mac': 'M5 Max 128 Go', 'modèle recommandé': 'large-v3 + LLM + TTS', 'multiplicateur temps réel': '12–14×', 'cas d\'usage': 'Stack multimodal complet' },
        ],
        note: 'Les multiples sont des estimations indicatives cohérentes avec le tableau ci-dessus, pas des mesures. Pour distil-large-v3 et large-v3-turbo, le tableau ne donne pas de multiple pour Mac : leurs vitesses relatives publiées (6,3× et environ 8× par rapport à large-v3) viennent d\'un autre matériel et ne se traduisent pas ici en chiffre pour Mac. Pour un assistant vocal en temps réel, small ou large-v3-turbo offrent la latence la plus faible. Pour la transcription de réunions ou de podcasts, large-v3 offre la meilleure précision, au prix d\'un délai d\'une à deux secondes (estimation sans source). La ligne avec un LLM simultané n\'indique pas de multiple : PromptQuorum n\'a lu aucune mesure avec Whisper et un LLM en même temps.',
      },
      backends: {
        id: 'backends',
        title: 'Autres moteurs Whisper sur Mac : MLX Whisper, WhisperKit, faster-whisper',
        content: 'whisper.cpp n\'est qu\'une des façons d\'exécuter Whisper sur un Mac. Le tableau liste les principales alternatives avec leur date de dernière version, lue le 23 décembre 2026 dans le dépôt de chaque projet. mlx-whisper n\'a pas de version depuis le 29 août 2025 et la dernière modification de son dossier dans ml-explore/mlx-examples date du 15 décembre 2025, plus de 12 mois avant cette lecture ; vérifiez qu\'il est maintenu avant de vous y fier. Les résultats de vitesse de la dernière colonne viennent de tiers, sont attribués et n\'ont pas été mesurés par PromptQuorum.',
        tableFormat: true,
        columns: ['Moteur', 'Tourne sur', 'Dernière version', 'Résultat tiers'],
        rows: [
          { moteur: '[whisper.cpp](https://github.com/ggml-org/whisper.cpp)', 'tourne sur': 'GPU (Metal), Core ML en option', 'dernière version': 'v1.9.6, 23 nov. 2026', 'résultat tiers': 'Référence du tableau ci-dessus' },
          { moteur: '[mlx-whisper](https://github.com/ml-explore/mlx-examples/tree/main/whisper)', 'tourne sur': 'GPU (MLX)', 'dernière version': '0.4.3, 29 août 2025', 'résultat tiers': '2,03× vs whisper.cpp, un test' },
          { moteur: '[WhisperKit](https://github.com/argmaxinc/argmax-oss-swift)', 'tourne sur': 'Core ML (Swift)', 'dernière version': 'v1.2.0, 18 déc. 2026', 'résultat tiers': 'M4 : 2,22 s, un clip' },
          { moteur: '[faster-whisper](https://github.com/SYSTRAN/faster-whisper)', 'tourne sur': 'CPU (GPU expérimental)', 'dernière version': 'v1.2.1, 31 oct. 2025', 'résultat tiers': 'M4 : 6,96 s (CPU, int8, beam 1), un clip' },
          { moteur: '[parakeet-mlx](https://github.com/senstella/parakeet-mlx) (pas Whisper)', 'tourne sur': 'GPU (MLX)', 'dernière version': 'Aucune version GitHub ; push 15 déc. 2026', 'résultat tiers': 'M4 : 0,50 s (modèle v2), un clip' },
        ],
        note: 'Le chiffre de 2,03× vient d\'un billet de blog daté du 9 janvier 2026 ([notes.billmill.org](https://notes.billmill.org/dev_blog/2026/01/updated_my_mlx_whisper_vs._whisper.cpp_benchmark.html)) : large-v3-turbo, 13,135 s contre 26,704 s sur 10 exécutions avec hyperfine, matériel non indiqué. Les temps sur un seul clip viennent du README de [anvanvan/mac-whisper-speedtest](https://github.com/anvanvan/mac-whisper-speedtest) pour un MacBook Pro M4 de 24 Go (lu le 23 décembre 2026) : un clip (durée non indiquée) et des modèles différents selon les lignes ; ils montrent un ordre pour ce test, pas un classement général. La ligne faster-whisper a utilisé large-v3-turbo sur le CPU avec int8 et beam 1 ; la ligne parakeet-mlx a utilisé parakeet-tdt-0.6b-v2, pas v3. Parakeet TDT 0.6B v3 (NVIDIA, CC BY 4.0) couvre 25 langues européennes, contre 99 pour Whisper.',
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: 'Whisper local vs services cloud de transcription',
        tableFormat: true,
        columns: ['Métrique', 'Whisper local (M5 Pro)', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { 'métrique': 'Coût par heure d\'audio', 'whisper local (m5 pro)': '0 $ par minute', 'google speech-to-text': '0,96–1,44 $', 'openai whisper api': '0,36 $ (whisper-1)', assemblyai: '0,15–0,21 $' },
          { 'métrique': 'Base de prix', 'whisper local (m5 pro)': 'Pas de tarif à la minute', 'google speech-to-text': 'V2 0,016 $/min, V1 0,024 $/min (sans journalisation)', 'openai whisper api': 'whisper-1 0,006 $/min', assemblyai: 'Universal-2 0,15 $/h, STT-3.7 0,21 $/h' },
          { 'métrique': 'Latence', 'whisper local (m5 pro)': '~0,2–1,2 s (estimation sans source)', 'google speech-to-text': 'Aucun chiffre lu', 'openai whisper api': 'Aucun chiffre lu', assemblyai: 'Aucun chiffre lu' },
          { 'métrique': 'Confidentialité', 'whisper local (m5 pro)': 'L\'audio reste sur le Mac', 'google speech-to-text': 'Envoyé à Google', 'openai whisper api': 'Envoyé à OpenAI', assemblyai: 'Envoyé à AssemblyAI' },
          { 'métrique': 'Utilisable hors ligne', 'whisper local (m5 pro)': 'Oui', 'google speech-to-text': 'Non', 'openai whisper api': 'Non', assemblyai: 'Non' },
          { 'métrique': 'Langues', 'whisper local (m5 pro)': '99', 'google speech-to-text': '125', 'openai whisper api': '99', assemblyai: '32 (STT-3.7)' },
          { 'métrique': 'Mise en route', 'whisper local (m5 pro)': 'Compiler et télécharger un modèle', 'google speech-to-text': 'Clé API', 'openai whisper api': 'Clé API', assemblyai: 'Clé API' },
        ],
        note: 'Coût mensuel pour 8 heures d\'audio par jour (240 heures) : Google 230 $ (V2) à 346 $ (V1 sans journalisation des données), OpenAI whisper-1 86 $ (gpt-4o-mini-transcribe 0,003 $ par minute : 43 $), AssemblyAI 36 à 50 $, local 0 $ de tarif à la minute plus l\'électricité. Ce sont les prix catalogue des fournisseurs, facturés en dollars américains, lus le 23 décembre 2026 sur [developers.openai.com/api/docs/pricing](https://developers.openai.com/api/docs/pricing), [cloud.google.com/speech-to-text/pricing](https://cloud.google.com/speech-to-text/pricing) et [assemblyai.com/pricing](https://www.assemblyai.com/pricing) ; AssemblyAI indique un crédit gratuit de 50 $. Pour un travail sensible (médical, juridique, journalisme), la transcription locale garde l\'audio sur la machine plutôt que sur le serveur d\'un tiers ; ce n\'est pas un conseil juridique ni de conformité, et la conformité dépend de plus que du lieu de la transcription. Calcul d\'amortissement à titre d\'exemple pour un Mac acheté uniquement pour la transcription : un Mac mini M5 Pro à 1 699 $ (prix américain, Apple, lu le 23 décembre 2026) mettrait, pour 240 heures par mois, environ 5 mois (Google V1) à 20 mois (OpenAI whisper-1) et 34 à 47 mois avec AssemblyAI, hors électricité et sans compter les autres usages du Mac ; ce calcul n\'est qu\'un exemple illustratif et grossier.',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'Whisper local sur un M5 Pro face aux prix catalogue de la reconnaissance vocale cloud (lus le 23 décembre 2026) : pas de tarif à la minute contre 0,15–1,44 $ par heure, l\'audio reste sur le Mac.',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'Whisper est-il plus rapide que les API cloud ?', a: 'Cela dépend de la durée de l\'audio et du réseau. Un lancement local n\'exige aucun envoi, et la valeur indicative de large-v3 sur un M5 Pro est de 10–12× le temps réel (voir le tableau). Les API cloud ajoutent des délais d\'envoi et de file d\'attente ; aucune latence de fournisseur n\'a été lue pour cette page, PromptQuorum ne compare donc pas la latence. En local, il n\'y a pas de tarif à la minute.' },
          { q: 'Whisper peut-il gérer plusieurs locuteurs ?', a: 'Whisper ne nomme pas les locuteurs ; il renvoie du texte horodaté. whisper.cpp propose une option expérimentale tinydiarize (modèle small.en-tdrz avec l\'option -tdrz) qui marque les changements de locuteur en anglais par [SPEAKER_TURN]. Identifier qui parle demande un outil de diarisation distinct.' },
          { q: 'Quelles langues sont prises en charge ?', a: 'D\'après le README d\'OpenAI (lu le 23 décembre 2026), Whisper prend en charge 99 langues avec détection automatique, et les performances varient beaucoup selon la langue. OpenAI évalue le coréen, le japonais, le mandarin et le cantonais par le taux d\'erreur de caractères. La discussion OpenAI n° 2363 indique que large-v3-turbo performe comme large-v2, avec une dégradation plus forte sur certaines langues comme le thaï et le cantonais, et qu\'il n\'a pas été entraîné pour la traduction.' },
          { q: 'Quel modèle Whisper offre le meilleur rapport vitesse/qualité ?', a: 'Pour le temps réel, large-v3-turbo ou distil-large-v3 sont les choix habituels. Large-v3-turbo a 4 couches de décodeur au lieu de 32 et environ 8× la vitesse relative de large-v3 dans le tableau A100 d\'OpenAI ; distil-large-v3 est 6,3× plus rapide que large-v3 selon sa fiche de modèle, avec un WER en format court de 9,7 % contre 8,4 % pour large-v3.' },
          { q: 'Whisper gère-t-il les accents ou les locuteurs non natifs ?', a: 'Oui, mais la précision varie. La fiche de modèle d\'OpenAI (lue le 23 décembre 2026) signale des performances inégales selon les accents et les dialectes. Testez le modèle sur des enregistrements des locuteurs réels plutôt que de vous fier à un chiffre général.' },
          { q: 'Whisper convient-il aux podcasts et à la musique ?', a: 'Les podcasts parlés sont l\'usage typique. La musique avec paroles donne en général de mauvais résultats, car Whisper est entraîné pour la parole ; testez d\'abord un extrait ou utilisez un modèle spécialisé.' },
          { q: 'Quelle est la précision de Whisper sur la terminologie technique ?', a: 'Les termes très spécialisés peuvent être mal transcrits. Utilisez une invite de vocabulaire si votre outil en propose une (voir whisper-cli -h) et relisez les noms et le jargon dans le résultat.' },
          { q: 'Puis-je exécuter plusieurs instances de Whisper sur un Mac ?', a: 'La mémoire est la première limite. Le README de whisper.cpp indique environ 3,9 Go pour le modèle large (lu le 23 décembre 2026) ; un Mac avec 36 Go de mémoire unifiée a donc de la place pour plusieurs instances à côté du système et d\'autres applications, mais les exécutions parallèles se partagent le même GPU et vont chacune plus lentement. PromptQuorum n\'a pas mesuré d\'exécutions simultanées.' },
          { q: 'Un MacBook Pro M1 peut-il faire tourner Whisper ?', a: 'Oui. whisper.cpp fonctionne sur les puces de la famille M1 via Metal, et le tableau indique à titre indicatif 3–4× le temps réel pour large-v3 sur un M1 Pro (2–3× sur un M1). Un test indépendant sur un Mac mini M1 de 16 Go a mesuré 1,50× pour large-v3 avec whisper.cpp v1.5.1 ([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), auteur muo, lu le 23 décembre 2026) ; les modèles plus petits sont plusieurs fois plus rapides. Le modèle large demande environ 3,9 Go de mémoire d\'après le README.' },
          { q: 'whisper.cpp ou MLX Whisper : lequel est le plus rapide sur Mac ?', a: 'Cela dépend du matériel, du modèle et de la version. Un test tiers (billet du 9 janvier 2026, matériel non indiqué) a mesuré MLX Whisper 2,03× plus rapide que whisper.cpp avec large-v3-turbo (13,135 s contre 26,704 s). Un test sur un seul clip sur un MacBook Pro M4 de 24 Go (durée du clip non indiquée) a mesuré 1,02 s pour mlx-whisper et 1,23 s pour whisper.cpp avec Core ML (large-v3-turbo-q5_0). Mesurez avec votre propre audio (étape 6 de l\'installation).' },
          { q: 'faster-whisper utilise-t-il le GPU du Mac ?', a: 'Pas par défaut. Le README de CTranslate2 (lu le 23 décembre 2026) indique la prise en charge du CPU ARM64, y compris Apple Accelerate, et celle du GPU Apple seulement comme expérimentale via device="mps" ; device="auto" choisit toujours le CPU. Pour utiliser le GPU sur Mac, whisper.cpp (Metal) et MLX Whisper sont les choix habituels.' },
        ],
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
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-ja.webp',
    title: 'Apple Silicon上のWhisper 2026：MetalベンチマークとCore ML設定、M1–M5速度ガイド',
    seoTitle: 'Apple Silicon Whisper 速度 2026',
    intro: 'Apple Silicon上のWhisper音声認識：M1からM5 MaxまでのMetalとCore MLの速度の目安、ほかのバックエンド、セットアップガイド、モデル選択、リアルタイム文字起こし。',
    metaDescription: 'MacでのWhisper：M1〜M5のMetal速度の目安、M1 MacBookでの動作、whisper.cppの設定、Core ML、MLX Whisper、リアルタイム文字起こしを解説します。',
    twitterDescription: 'Apple SiliconのWhisper：M1〜M5のMetal速度の目安、whisper.cpp設定、Core MLとMLX Whisperの比較、リアルタイムSTTガイド。',
    publishDate: '2026-05-15',
    dateModified: '2026-12-23',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3', 'Whisper large-v3-turbo', 'distil-large-v3', 'MLX Whisper', 'WhisperKit', 'faster-whisper', 'Parakeet TDT 0.6B v3'],
    current_hardware_mentioned: ['M1', 'M4', 'M5 Pro', 'M5 Max', 'M6', 'M5 Ultra'],
    audience: '音声認識をローカルで実装するMacユーザー。',
    readTime: '14分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', '音声認識 ローカル', 'リアルタイム文字起こし', 'Apple Siliconベンチマーク'],
    leadAnswerBlock: '**Whisper large-v3は、whisper.cppのMetalバックエンドでM5 Pro上おおよそ10〜12×リアルタイムで動作する目安で、large-v3-turboはさらに高速です。数値は未検証の計画用の推定値であり、PromptQuorumの実測ではありません。文字起こしはオフラインで、分単位の料金はかかりません。**',
    quickAnswerTop: {
      en: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      de: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      fr: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      ja: {
        question: 'MacでWhisperはどれくらい速いですか？',
        answer: '目安の推定値（PromptQuorumの実測ではありません）：tinyは32〜55×リアルタイム、smallは12〜30×、large-v3は2〜12×（ベースとProのチップ、M1〜M5 Pro）です。',
        bullets: ['Tiny：32〜55×リアルタイム（高速、精度低め）', 'Small：12〜30×リアルタイム（バランス型）', 'Large-v3-turbo：large-v3より高速、Mac向けの数値なし（速度と品質のバランス）', 'Large-v3：2〜12×リアルタイム（最高精度）', 'whisper.cppではMetal GPUが標準', '分単位の料金なし、完全オフライン'],
        updatedDate: '2026-12-23',
      },
      zh: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
    },
    toc: [
      { label: '要点', anchor: '#key-takeaways' },
      { label: 'ベンチマーク表（M1〜M5）', anchor: '#table' },
      { label: 'Whisperのモデルサイズ', anchor: '#model-sizes' },
      { label: 'Metal・Core ML・ANEの違い', anchor: '#metal-vs-coreml' },
      { label: 'セットアップ：whisper.cpp', anchor: '#setup' },
      { label: 'リアルタイムストリーミング', anchor: '#realtime' },
      { label: '音声アシスタントのパイプライン', anchor: '#integration' },
      { label: 'Mac別の推奨構成', anchor: '#model-choice' },
      { label: 'ほかのWhisperバックエンド', anchor: '#backends' },
      { label: 'ローカルとクラウドのSTT', anchor: '#cloud-comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Apple Siliconでは、whisper.cppがMetal経由でGPU上でWhisperを実行します。このページの目安はlarge-v3で初代M1が約2〜3×リアルタイム、M5 ProとM5 Maxが10〜14×ですが、独立した計測の大半（2026年12月23日に読み取った）はそれより低い値です（M5 MaxでMLXを使った計測の1件は12〜18×としています）。' },
          { type: 'plain-terms', text: 'WhisperはOpenAIのオープンな音声認識モデル（MITライセンス）です。Macではwhisper.cppがデバイス上で実行します。whisper.cppのREADME（2026年12月23日に読み取った）によると、Apple Silicon上の推論はMetal経由で完全にGPU上で動作します。音声のアップロードはなく、分単位の料金もありません。速度表は計画用の目安であり、PromptQuorumの実験室での計測ではありません。M1の行はコミュニティが報告した計測に基づきますが、M2〜M5の行の裏付けとなる公開された計測はなく、未検証の計画用の推定値です。' },
        ],
        items: [
          'large-v3（目安）：M1で2〜3×リアルタイム、M5 Proで10〜12×、M5 Maxで12〜14×。独立した計測（2026年12月23日に読み取った）では、M1 Mac miniで1.5×（whisper.cpp）、M4で3.4×（MLX Whisper、8ビット）でした。',
          'large-v3-turboはデコーダー層が32から4に減り、OpenAIのREADME（2026年12月23日に読み取った）ではA100上でlarge-v3の約8倍の相対速度です。distil-large-v3はモデルカードによるとlarge-v3より6.3倍高速です。',
          'MetalはApple Siliconのwhisper.cppで標準で使われ、ビルドフラグは不要です。Core MLは任意で、READMEではCPUのみの実行より3倍以上高速とされますが、モデル変換と遅い初回実行が必要です。',
          'ローカルのWhisperには分単位の料金がなく、従量課金のクラウドAPI（OpenAI whisper-1は1分あたり0.006ドル、2026年12月23日に読み取った）と異なり、音声は端末内にとどまります。',
          'MLX Whisper、WhisperKit、faster-whisperはwhisper.cppの代替です。第三者のテストでは、large-v3-turboでMLX Whisperがwhisper.cppより2.03倍高速でした（ハードウェアは非公開）。',
          'AppleはM6搭載のMac miniとM5 Ultra搭載のMac Studioを2026年9月22日から販売中としています（512GBメモリのオプションのみ10月下旬）。どちらのチップも、方法が明記されたベンチマークは見つかりませんでした。',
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
        note: '×N リアルタイム = N秒の音声を1秒で文字起こし。数値は計画用の目安であり、PromptQuorumの実測ではありません。M1の行はコミュニティが報告した計測に基づきますが、M2〜M5の行の裏付けとなる公開された計測はなく、未検証の計画用の推定値です。whisper.cppの公開ベンチマークスレッド（issue #89、2022年10月25日開始）にはM1ファミリーの結果しかなく、最新は2026年1月17日付（2026年12月23日に読み取った）です。独立した計測（2026年12月23日に読み取った）は、より低いか別のバックエンドです。M1 Mac mini 16GBでwhisper.cpp v1.5.1を使った日本語のzenn.dev記事（著者muo）では、large-v3でMetalが1.50×、Core ML＋Metalが1.57×でした。M4 32GBでmlx-whisper 0.4.3（8ビット）を使った日本語の[DevelopersIO](https://dev.classmethod.jp/articles/20260506-macscribe-mlx-whisper/)記事（2026年5月6日）では、38分のファイルでlargeが3.44×、mediumが10.82×でした。[Contra Collective](https://contracollective.com/blog/local-speech-to-text-whisper-parakeet-mlx-m5-max-2026)はM5 MaxでMLXを使い、large-v3で約12〜18×、large-v3-turboで約20〜30×としていますが、投稿が示す方法は一部にとどまり（64GBのM5 Max、MLX、シングルストリーム、クリーンな英語音声）、音声の長さ、量子化、実行回数は記載がありません。[PyTorchKR](https://discuss.pytorch.kr/t/gn-whisper-nvidia-4090-m1-m2-m3-mlx/3038)の韓国語フォーラム投稿（2023年12月14日付）は、GeekNewsの記事を要約したもので、Whisperで10分の音声を文字起こしする時間として、M1 Pro＋MLXで216秒、M2 Ultraで95秒、M3 Maxで100秒、RTX 4090（i7、64GB）で186秒が挙げられています（モデルサイズは非公開）。これらは第三者の数値であり、表と直接比較できません。Appleのニュースルーム（2026年12月23日に読み取った）では、M6搭載Mac miniは149,800円（税込、学生・教職員132,800円、標準16GB・最大32GB・最大170GB/s）から、M5 Pro搭載は299,800円（281,800円、最大64GB・307GB/s）からです。Mac StudioはM5 Maxが2,499ドル、M5 Ultraが5,499ドル（米国価格、最大512GB、1.2TB/s）からで、価格は地域や販売店により異なります。4機種とも2026年9月22日から販売中で、512GBオプションは10月下旬です。M6とM5 Ultraには、方法が明記されたベンチマークは見つかりませんでした。',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: 'このページで見積もったApple Siliconチップ別のWhisper large-v3のリアルタイム速度の目安：whisper.cppのMetalでM1は約2〜3×、M5 Proは10〜12×、M5 Maxは12〜14×。PromptQuorumはこれらの数値を計測しておらず、M1の値のみコミュニティが報告した計測に基づきます。',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Whisperモデルサイズ — どれを選ぶべきか？',
        tableFormat: true,
        columns: ['モデル', 'パラメータ数', 'ディスク容量', 'RAM使用量', '対large-v3速度', '最適用途'],
        rows: [
          { 'モデル': 'tiny', 'パラメータ数': '39M', 'ディスク容量': '75 MiB', 'ram使用量': '約273 MB', '対large-v3速度': '約10×', '最適用途': 'リアルタイム、精度は最低' },
          { 'モデル': 'base', 'パラメータ数': '74M', 'ディスク容量': '142 MiB', 'ram使用量': '約388 MB', '対large-v3速度': '約7×', '最適用途': '古いMacでのリアルタイム' },
          { 'モデル': 'small', 'パラメータ数': '244M', 'ディスク容量': '466 MiB', 'ram使用量': '約852 MB', '対large-v3速度': '約4×', '最適用途': '速度と品質のバランス' },
          { 'モデル': 'medium', 'パラメータ数': '769M', 'ディスク容量': '1.5 GiB', 'ram使用量': '約2.1 GB', '対large-v3速度': '約2×', '最適用途': '高品質、やや低速' },
          { 'モデル': 'large-v3', 'パラメータ数': '1.55B', 'ディスク容量': '2.9 GiB', 'ram使用量': '約3.9 GB', '対large-v3速度': '1×', '最適用途': '最高精度' },
          { 'モデル': 'large-v3-turbo', 'パラメータ数': '809M', 'ディスク容量': '1.5 GiB', 'ram使用量': '記載なし', '対large-v3速度': '約8×', '最適用途': '速度と品質のバランス' },
          { 'モデル': 'distil-large-v3', 'パラメータ数': '756M', 'ディスク容量': '1.4 GiB', 'ram使用量': '記載なし', '対large-v3速度': '6.3×（モデルカード）', '最適用途': 'large-v3より高速' },
        ],
        note: 'ディスク容量はHugging Faceに掲載されたggmlファイルのサイズ（ggerganov/whisper.cpp、distil-large-v3はdistil-whisperのリポジトリ）で、2026年12月23日に読み取りました。メモリはwhisper.cppのREADMEのモデル別の値です（READMEにはlarge系の記載のみで、large-v3-turboとdistil-large-v3はありません）。相対速度はOpenAIのREADMEにあるA100上のPyTorch参照実装の値で、distil-large-v3はdistil-whisperのモデルカードの値です。Macでは速度が異なります。distil-whisperのカードでは、短い音声のWERがdistil-large-v3で9.7%、large-v3で8.4%とされ、速度向上には精度の低下が伴います。OpenAIは韓国語、日本語、中国語（北京語）を単語誤り率ではなく文字誤り率（CER）で評価しています。ggmlビルドのモデル別の英語WERは一次情報に遡れなかったため、掲載していません。',
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine：どのバックエンドを使うか？',
        content: [
          'Apple SiliconでのWhisperには、トレードオフの異なる3つの高速化の道があります。',
          '',
          'Metal（whisper.cpp経由）— 標準：whisper.cppのREADME（2026年12月23日に読み取った）によると、Apple Silicon上の推論はMetal経由で完全にGPU上で動作します。ビルドフラグも変換も不要で、すべてのMシリーズで動きます。向いている人：大半のユーザーと最も簡単なセットアップ。',
          '',
          'Core ML（任意のエンコーダー）— 上級者向け：READMEでは、Core MLエンコーダーはApple Neural Engineで動作し、CPUのみの実行より3倍以上高速で、初回はANEがモデルをコンパイルするため遅いとされています。生成したCore MLモデル（./models/generate-coreml-model.sh）と-DWHISPER_COREML=1でのビルドが必要です。M1 Mac mini 16GBでのwhisper.cpp v1.5.1の計測では、large-v3のエンコーダーが1回あたり2,855 msから1,944 msに短縮し、ファイル全体では1,489秒（Metal）から1,422秒（Core ML＋Metal）、約4.5%でした（[zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f)、著者muo、2026年12月23日に読み取った）。向いている人：セットアップ時間をかけられるエンコーダー負荷の高い処理。',
          '',
          'Apple Neural Engine（ANE）— Core ML経由で利用します。READMEはANEForgeも紹介しており、tinyからmediumでCore MLエンコーダーの約2倍高速としています。向いている人：エンコーダーのオフロードを試したい人。READMEにバッテリーの数値はありません。',
          '',
          '選び方：最初のセットアップ → Metal（whisper.cpp）。最新のMacで最速のlarge-v3 → 自分の音声でMetal、Core ML＋Metal、MLX Whisperを計測（セットアップの手順6）。ライブマイク → Metalでwhisper-stream。',
        ],
        items: [
          'Metal（whisper.cpp）：Apple Siliconで標準、変換不要',
          'Core ML：Neural Engine上の任意のエンコーダー、READMEではCPUのみより3倍以上高速、変換が必要',
          'Neural Engine：Core ML経由。M1での1回の計測ではMetalのみより約4.5%向上',
        ],
      },
      setup: {
        id: 'setup',
        title: 'セットアップ：Metal加速付きwhisper.cpp',
        numberedItems: [
          { title: '依存関係をインストールする', whyItMatters: 'xcode-select --install（Xcodeツール）\nbrew install cmake ffmpeg（ビルドと音声変換）' },
          { title: 'whisper.cppをクローンしてビルドする（Metalは標準）', whyItMatters: 'git clone https://github.com/ggml-org/whisper.cpp\ncd whisper.cpp\ncmake -B build\ncmake --build build -j --config Release\n./build/bin/whisper-cli -h' },
          { title: 'モデルをダウンロードする', whyItMatters: 'bash ./models/download-ggml-model.sh small（466 MiB、リアルタイム）\nbash ./models/download-ggml-model.sh large-v3（2.9 GiB、最高精度）\nbash ./models/download-ggml-model.sh large-v3-turbo（1.5 GiB、高速）' },
          { title: '音声ファイルを文字起こしする', whyItMatters: './build/bin/whisper-cli -m models/ggml-large-v3.bin -f /path/to/audio.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -oj（JSON）\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -l ja（言語指定）' },
          { title: 'WAV以外の音声は先に変換する（whisper-cliは16ビットWAVを読み込みます）', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f output.wav' },
          { title: '自分のMacで計測する', whyItMatters: 'time ./build/bin/whisper-cli -m models/ggml-small.bin -f audio.wav\nリアルタイム倍率 = 音声の長さ ÷ 経過秒数\n./build/bin/whisper-bench -m models/ggml-small.bin（エンコーダーのみ）' },
        ],
      },
      realtime: {
        id: 'realtime',
        title: 'リアルタイムストリーミング文字起こし（ライブマイク）',
        content: [
          'マイクからのライブ文字起こし向けです。音声アシスタント、会議の文字起こし、アクセシビリティツールに使えます。',
          '',
          '方法1：whisper.cppのstreamサンプル（-DWHISPER_SDL2=ONでビルド、SDL2が必要。例：brew install sdl2）',
          './build/bin/whisper-stream -m models/ggml-small.bin -t 8 --step 500 --length 5000',
          '# --step 500：500msごとに処理',
          '# --length 5000：直近5秒分の文脈を保持',
          '',
          '方法2：faster-whisperを使うPython（下のコードブロックを参照）。Macでは CPUで動作します。CTranslate2のREADME（2026年12月23日に読み取った）では、AppleのGPU対応は実験的（device="mps"）とされ、device="auto"は常にCPUを選びます。',
          '',
          'M5 Pro上の遅延が、small約200ms、large-v3-turbo約400〜600ms、large-v3約0.8〜1.2秒というのは出典のない推定値であり、PromptQuorumの実測でも公開された計測の引用でもありません。チャンク長（--step、--length）が加わります。',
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
        note: 'M5 Pro上の出典のない推定値（PromptQuorumの実測でも公開された計測の引用でもありません）：音声認識約300ms、言語モデル約700ms、音声合成約200ms、全体で約1.2秒です。コードはfaster-whisperでWhisperをCPU上で実行します。whisper.cppとMetalは代替手段です。',
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Macモデル別の最適Whisper設定',
        tableFormat: true,
        columns: ['Mac設定', '推奨モデル', 'リアルタイム倍率', 'ユースケース'],
        rows: [
          { 'mac設定': 'M1/M2 base 8GB', '推奨モデル': 'small', 'リアルタイム倍率': '12–14×', 'ユースケース': '軽量な文字起こし' },
          { 'mac設定': 'M1/M2 base 16GB', '推奨モデル': 'smallまたはdistil-large-v3', 'リアルタイム倍率': '12–14×（small）', 'ユースケース': '一般用途' },
          { 'mac設定': 'M3/M4 base', '推奨モデル': 'distil-large-v3', 'リアルタイム倍率': 'Mac向けの数値なし（注を参照）', 'ユースケース': '高品質、高速' },
          { 'mac設定': 'M5 base 32GB', '推奨モデル': 'large-v3-turbo', 'リアルタイム倍率': 'Mac向けの数値なし（注を参照）', 'ユースケース': '速度＋品質' },
          { 'mac設定': 'M5 Pro 36–64GB', '推奨モデル': 'large-v3', 'リアルタイム倍率': '10–12×', 'ユースケース': '最高精度' },
          { 'mac設定': 'M5 Pro + LLM同時実行', '推奨モデル': 'large-v3 + Llama 3.1 8B', 'リアルタイム倍率': '未測定', 'ユースケース': '音声アシスタント' },
          { 'mac設定': 'M5 Max 128GB', '推奨モデル': 'large-v3 + LLM + TTS', 'リアルタイム倍率': '12–14×', 'ユースケース': 'フルマルチモーダルスタック' },
        ],
        note: '倍率は上の表に沿った目安の推定値であり、実測ではありません。distil-large-v3とlarge-v3-turboについては、公表されている相対速度（large-v3比で6.3×と約8×）が別のハードウェアのものであるため、Mac向けの倍率は表に載せていません。リアルタイムの音声アシスタントには、遅延の小さいsmallまたはlarge-v3-turboが向いています。会議やポッドキャストの文字起こしには、1〜2秒の遅れを許容できるならlarge-v3が最高精度です（この遅れは出典のない推定値）。LLMを同時に動かす行には倍率を載せていません。PromptQuorumはWhisperとLLMを同時に動かした計測を読み取っていません。',
      },
      backends: {
        id: 'backends',
        title: 'MacのほかのWhisperバックエンド：MLX Whisper、WhisperKit、faster-whisper',
        content: 'whisper.cppはMacでWhisperを動かす方法の一つにすぎません。表には主な代替と最新リリース日を載せています（各プロジェクトのリポジトリで2026年12月23日に読み取った）。mlx-whisperは2025年8月29日以降リリースがなく、ml-explore/mlx-examples内のフォルダの最終変更は2025年12月15日で、今回の読み取りから12か月以上前です。使う前に保守されているか確認してください。最後の列の速度結果は第三者によるもので、出典を示しており、PromptQuorumの実測ではありません。',
        tableFormat: true,
        columns: ['バックエンド', '実行先', '最新リリース', '第三者の結果'],
        rows: [
          { 'バックエンド': '[whisper.cpp](https://github.com/ggml-org/whisper.cpp)', '実行先': 'GPU（Metal）、Core ML任意', '最新リリース': 'v1.9.6、2026年11月23日', '第三者の結果': '上の表の基準' },
          { 'バックエンド': '[mlx-whisper](https://github.com/ml-explore/mlx-examples/tree/main/whisper)', '実行先': 'GPU（MLX）', '最新リリース': '0.4.3、2025年8月29日', '第三者の結果': 'whisper.cppの2.03×、1回の計測' },
          { 'バックエンド': '[WhisperKit](https://github.com/argmaxinc/argmax-oss-swift)', '実行先': 'Core ML（Swift）', '最新リリース': 'v1.2.0、2026年12月18日', '第三者の結果': 'M4：2.22秒、1クリップ' },
          { 'バックエンド': '[faster-whisper](https://github.com/SYSTRAN/faster-whisper)', '実行先': 'CPU（GPUは実験的）', '最新リリース': 'v1.2.1、2025年10月31日', '第三者の結果': 'M4：6.96秒（CPU、int8、beam 1）、1クリップ' },
          { 'バックエンド': '[parakeet-mlx](https://github.com/senstella/parakeet-mlx)（Whisperではない）', '実行先': 'GPU（MLX）', '最新リリース': 'GitHubリリースなし、push 2026年12月15日', '第三者の結果': 'M4：0.50秒（v2モデル）、1クリップ' },
        ],
        note: '2.03×という数値は2026年1月9日付のブログ記事（[notes.billmill.org](https://notes.billmill.org/dev_blog/2026/01/updated_my_mlx_whisper_vs._whisper.cpp_benchmark.html)）によるものです。large-v3-turboで、hyperfineによる10回の計測で13.135秒対26.704秒、ハードウェアは非公開です。1クリップの時間は、MacBook Pro M4 24GBに関する[anvanvan/mac-whisper-speedtest](https://github.com/anvanvan/mac-whisper-speedtest)のREADME（2026年12月23日に読み取った）によるものです。1クリップ（長さは非公開）で、行ごとにモデルが異なるため、このテストでの順序を示すだけで、一般的な順位ではありません。faster-whisperの行はlarge-v3-turboをCPUでint8、beam size 1で実行し、parakeet-mlxの行はv3ではなくparakeet-tdt-0.6b-v2を使っています。Parakeet TDT 0.6B v3（NVIDIA、CC BY 4.0）は欧州25言語に対応し、Whisperは99言語です。',
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: 'ローカルWhisper vs クラウド音声認識サービス',
        tableFormat: true,
        columns: ['指標', 'Whisperローカル（M5 Pro）', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { '指標': '音声1時間あたりの費用', 'whisperローカル（m5 pro）': '分単位の料金なし', 'google speech-to-text': '0.96〜1.44ドル', 'openai whisper api': '0.36ドル（whisper-1）', assemblyai: '0.15〜0.21ドル' },
          { '指標': '料金の基準', 'whisperローカル（m5 pro）': '分単位の料金なし', 'google speech-to-text': 'V2 0.016ドル/分、V1 0.024ドル/分（データログなし）', 'openai whisper api': 'whisper-1 0.006ドル/分', assemblyai: 'Universal-2 0.15ドル/時、STT-3.7 0.21ドル/時' },
          { '指標': '遅延', 'whisperローカル（m5 pro）': '約0.2〜1.2秒（出典のない推定）', 'google speech-to-text': '数値は未確認', 'openai whisper api': '数値は未確認', assemblyai: '数値は未確認' },
          { '指標': 'プライバシー', 'whisperローカル（m5 pro）': '音声はMac内にとどまる', 'google speech-to-text': 'Googleに送信', 'openai whisper api': 'OpenAIに送信', assemblyai: 'AssemblyAIに送信' },
          { '指標': 'オフライン対応', 'whisperローカル（m5 pro）': '対応', 'google speech-to-text': '非対応', 'openai whisper api': '非対応', assemblyai: '非対応' },
          { '指標': '対応言語', 'whisperローカル（m5 pro）': '99', 'google speech-to-text': '125', 'openai whisper api': '99', assemblyai: '32（STT-3.7）' },
          { '指標': '導入', 'whisperローカル（m5 pro）': 'ビルドしてモデルを取得', 'google speech-to-text': 'APIキー', 'openai whisper api': 'APIキー', assemblyai: 'APIキー' },
        ],
        note: '音声1日8時間（月240時間）の月額：Google 230ドル（V2）〜346ドル（V1、データログなし）、OpenAI whisper-1 86ドル（gpt-4o-mini-transcribeは1分0.003ドルで43ドル）、AssemblyAI 36〜50ドル、ローカルは分単位の料金なしで電気代のみ。ベンダーの定価で、米ドル建てです（2026年12月23日に読み取った：[developers.openai.com/api/docs/pricing](https://developers.openai.com/api/docs/pricing)、[cloud.google.com/speech-to-text/pricing](https://cloud.google.com/speech-to-text/pricing)、[assemblyai.com/pricing](https://www.assemblyai.com/pricing)）。AssemblyAIは50ドルの無料クレジットを掲載しています。機密性の高い業務（医療、法務、報道）では、ローカルの文字起こしは音声を第三者のサーバーではなく端末内に残せます。これは法務やコンプライアンスの助言ではなく、コンプライアンスは文字起こしの場所以外にも左右されます。文字起こし専用にMacを購入した場合の回収の試算例：M5 Pro搭載のMac mini（1,699ドル、米国価格、Apple、2026年12月23日に読み取った）は、月240時間の場合、約5か月（Google V1）から20か月（OpenAI whisper-1）、AssemblyAIでは34〜47か月かかります。電気代とMacのほかの用途は含みません。大まかな例示の計算です。',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'M5 Pro上のローカルWhisperとクラウド音声認識の定価の比較（2026年12月23日に読み取った）：分単位の料金なしに対して1時間0.15〜1.44ドル、音声はMac内にとどまります。',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'Whisperはクラウドより速いですか？', a: '音声の長さとネットワークによります。ローカル実行にはアップロードが不要で、M5 Proでのlarge-v3の目安は10〜12×リアルタイムです（表を参照）。クラウドAPIにはアップロードと待ち時間が加わります。このページではベンダーの遅延の数値を読み取っていないため、PromptQuorumは遅延の比較をしません。ローカルには分単位の料金がありません。' },
          { q: 'Whisperは複数の話者を扱えますか？', a: 'Whisperは話者名を付けません。タイムスタンプ付きのテキストを返します。whisper.cppには実験的なtinydiarizeオプション（small.en-tdrzモデルと-tdrzフラグ）があり、英語で話者の交代を[SPEAKER_TURN]として示します。誰が話したかを特定するには、別の話者分離ツールが必要です。' },
          { q: '対応言語は？日本語の精度は？', a: 'OpenAIのREADME（2026年12月23日に読み取った）によると、Whisperは99言語を自動検出で扱い、言語によって性能は大きく異なります。OpenAIは韓国語、日本語、北京語、広東語を単語誤り率ではなく文字誤り率（CER）で評価しています。OpenAIのディスカッション#2363では、large-v3-turboはlarge-v2と同程度の性能で、タイ語や広東語など一部の言語で劣化が大きく、翻訳用には学習されていないとされています。日本語の実測は[DevelopersIO](https://dev.classmethod.jp/articles/20260506-macscribe-mlx-whisper/)の記事（2026年5月6日）で確認できます。' },
          { q: '速度と品質のバランスが最も良いWhisperモデルは？', a: 'リアルタイム用途ではlarge-v3-turboかdistil-large-v3が一般的な選択です。large-v3-turboはデコーダー層が32から4に減り、OpenAIのA100の表ではlarge-v3の約8倍の相対速度です。distil-large-v3はモデルカードによるとlarge-v3より6.3倍高速で、短い音声のWERは9.7%（large-v3は8.4%）です。' },
          { q: 'アクセントのある英語や非ネイティブの話者に対応できますか？', a: 'はい、ただし精度は変わります。OpenAIのモデルカード（2026年12月23日に読み取った）には、アクセントや方言によって性能が異なると記載されています。一般的な数値に頼らず、実際の話者の録音でモデルを試してください。' },
          { q: 'Whisperはポッドキャストや音楽の文字起こしに使えますか？', a: '話し言葉のポッドキャストが典型的な用途です。歌詞のある音楽は、Whisperが音声向けに学習されているため、結果が悪くなりがちです。まず一部を試すか、専用のモデルを使ってください。' },
          { q: '専門用語の精度はどうですか？', a: '専門性の高い用語は誤って文字起こしされることがあります。ツールが語彙プロンプトに対応していれば使い（whisper-cli -hを確認）、固有名詞や専門用語は出力を見直してください。' },
          { q: '1台のMacで複数のWhisperインスタンスを動かせますか？', a: '最初の制約はメモリです。whisper.cppのREADME（2026年12月23日に読み取った）ではlargeモデルで約3.9 GBとされており、統合メモリ36GBのMacならOSや他のアプリと並べて複数のインスタンスの余地がありますが、並列実行は同じGPUを共有するため、それぞれ遅くなります。PromptQuorumは同時実行を計測していません。' },
          { q: 'M1 MacBook ProでWhisperは動きますか？', a: 'はい。whisper.cppはMetal経由でM1ファミリーのチップで動作し、表の目安ではlarge-v3でM1 Proが3〜4×リアルタイム（M1は2〜3×）です。M1 Mac mini 16GBでの独立した計測では、whisper.cpp v1.5.1のlarge-v3で1.50×でした（[zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f)、著者muo、2026年12月23日に読み取った）。小さいモデルは数倍高速です。READMEによると、largeモデルには約3.9 GBのメモリが必要です。' },
          { q: 'MacではwhisperとMLX Whisperのどちらが速いですか？', a: 'ハードウェア、モデル、ビルドによります。第三者のテスト（2026年1月9日付のブログ記事、ハードウェア非公開）では、large-v3-turboでMLX Whisperがwhisper.cppより2.03倍高速でした（13.135秒対26.704秒）。MacBook Pro M4 24GBでの1クリップ（長さは非公開）のテストでは、mlx-whisperが1.02秒、Core ML付きwhisper.cpp（large-v3-turbo-q5_0）が1.23秒でした。自分の音声で計測してください（セットアップの手順6）。' },
          { q: 'faster-whisperはMacのGPUを使いますか？', a: '標準では使いません。CTranslate2のREADME（2026年12月23日に読み取った）には、Apple Accelerateを含むARM64のCPU対応があり、AppleのGPU対応はdevice="mps"による実験的なものとされています。device="auto"は常にCPUを選びます。MacでGPUを使うなら、whisper.cpp（Metal）とMLX Whisperが一般的です。' },
        ],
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
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-zh.webp',
    title: 'Apple Silicon上的Whisper 2026：Metal基准测试、Core ML设置、M1–M5速度指南',
    seoTitle: 'Apple Silicon Whisper 速度 2026',
    intro: 'Apple Silicon上的Whisper语音识别：M1到M5 Max的Metal和Core ML速度参考、其他后端、安装指南、模型选择、实时转录。',
    metaDescription: 'Mac上的Whisper：M1至M5的Metal速度参考、M1 MacBook能否运行、whisper.cpp安装、Core ML、MLX Whisper与实时转录指南。',
    twitterDescription: 'Apple Silicon上的Whisper：M1–M5的Metal速度参考、whisper.cpp安装、Core ML与MLX Whisper对比、实时STT指南。',
    publishDate: '2026-05-15',
    dateModified: '2026-12-23',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3', 'Whisper large-v3-turbo', 'distil-large-v3', 'MLX Whisper', 'WhisperKit', 'faster-whisper', 'Parakeet TDT 0.6B v3'],
    current_hardware_mentioned: ['M1', 'M4', 'M5 Pro', 'M5 Max', 'M6', 'M5 Ultra'],
    audience: '在Mac上本地实现语音识别的用户。',
    readTime: '阅读约14分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', '本地语音识别', '实时转录', 'Apple Silicon基准测试'],
    leadAnswerBlock: '**Whisper large-v3通过whisper.cpp的Metal后端在M5 Pro上约为10–12倍实时（参考值），large-v3-turbo更快。这些数字是未经验证的规划估算，并非PromptQuorum的实测。转录完全离线，没有按分钟计费。**',
    quickAnswerTop: {
      en: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      de: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      fr: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      ja: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      zh: {
        question: 'Whisper在Mac上有多快？',
        answer: '参考估算，并非PromptQuorum实测：tiny为32–55倍实时，small为12–30倍，large-v3为2–12倍（基础版与Pro芯片，M1到M5 Pro）。',
        bullets: ['Tiny：32–55倍实时（快速，精度较低）', 'Small：12–30倍实时（平衡型）', 'Large-v3-turbo：比large-v3更快，未给出Mac数值（速度与质量平衡）', 'Large-v3：2–12倍实时（最高精度）', 'whisper.cpp默认使用Metal GPU', '无按分钟计费，完全离线'],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: '要点', anchor: '#key-takeaways' },
      { label: '完整基准表（M1–M5）', anchor: '#table' },
      { label: 'Whisper模型大小', anchor: '#model-sizes' },
      { label: 'Metal、Core ML与ANE对比', anchor: '#metal-vs-coreml' },
      { label: '安装：whisper.cpp', anchor: '#setup' },
      { label: '实时流式转录', anchor: '#realtime' },
      { label: '语音助手流水线', anchor: '#integration' },
      { label: '各Mac的推荐配置', anchor: '#model-choice' },
      { label: '其他Whisper后端', anchor: '#backends' },
      { label: '本地与云端STT', anchor: '#cloud-comparison' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关文章', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: '在Apple Silicon上，whisper.cpp通过Metal在GPU上运行Whisper；本页给出的large-v3参考速度是初代M1约2–3倍实时，M5 Pro和M5 Max为10–14倍，而大多数独立测量（2026年12月23日读取）的数值更低（M5 Max上用MLX的一项测量称为12–18倍）。' },
          { type: 'plain-terms', text: 'Whisper是OpenAI的开源语音识别模型（MIT许可证）。在Mac上由whisper.cpp在本机运行：据whisper.cpp README（2026年12月23日读取），Apple Silicon上的推理完全通过Metal在GPU上运行。音频不会上传，也没有按分钟计费。速度表是规划用的参考估算，并非PromptQuorum的实验室测试。M1各行依据社区报告的测量；M2至M5各行背后没有已公布的测量，属于未经验证的规划估算。' },
        ],
        items: [
          'large-v3（参考值）：M1约2–3倍实时，M5 Pro 10–12倍，M5 Max 12–14倍。独立测量（2026年12月23日读取）显示M1 Mac mini为1.5倍（whisper.cpp），M4为3.4倍（MLX Whisper，8位）。',
          'large-v3-turbo的解码器层数由32减为4，据OpenAI README（2026年12月23日读取），在A100上的相对速度约为large-v3的8倍；据模型卡，distil-large-v3比large-v3快6.3倍。',
          '在Apple Silicon上，whisper.cpp默认使用Metal，无需编译选项。Core ML为可选项：README称比仅用CPU快3倍以上，但需要转换模型，首次运行较慢。',
          '本地Whisper没有按分钟计费，不同于按量计费的云端API（OpenAI whisper-1：每分钟0.006美元，2026年12月23日读取），音频也留在本机。',
          'MLX Whisper、WhisperKit和faster-whisper是whisper.cpp的替代方案；一项第三方测试中，用large-v3-turbo时MLX Whisper比whisper.cpp快2.03倍（硬件未说明）。',
          'Apple表示搭载M6的Mac mini和搭载M5 Ultra的Mac Studio自2026年9月22日起上市（仅512GB内存选项在10月下旬）；这两款芯片都没有找到注明方法的基准测试。',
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
        note: '×N实时 = 1秒转录N秒音频。这些数字是规划用的参考值，并非PromptQuorum的实测。M1各行依据社区报告的测量；M2至M5各行背后没有已公布的测量，属于未经验证的规划估算。whisper.cpp公开的基准讨论帖（issue #89，2022年10月25日创建）只有M1系列的结果，最新一条日期为2026年1月17日（2026年12月23日读取）。独立测量（2026年12月23日读取）更低或使用其他后端：在16GB的M1 Mac mini上用whisper.cpp v1.5.1，large-v3在Metal下为1.50倍，Core ML加Metal为1.57倍（[zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f)，作者muo）；[DevelopersIO](https://dev.classmethod.jp/articles/20260506-macscribe-mlx-whisper/)在32GB的M4上用mlx-whisper 0.4.3（8位）转录38分钟文件，large为3.44倍，medium为10.82倍（2026年5月6日）；[Contra Collective](https://contracollective.com/blog/local-speech-to-text-whisper-parakeet-mlx-m5-max-2026)称在M5 Max上用MLX，large-v3约12–18倍，large-v3-turbo约20–30倍，但该文只给出部分方法（64GB的M5 Max、MLX、单路流、干净的英语音频），没有说明音频时长、量化方式或运行次数。[PyTorchKR](https://discuss.pytorch.kr/t/gn-whisper-nvidia-4090-m1-m2-m3-mlx/3038)（韩国论坛）上一篇发布于2023年12月14日、概述GeekNews条目的帖子列出了用Whisper转录10分钟音频的耗时：M1 Pro加MLX为216秒，M2 Ultra为95秒，M3 Max为100秒，RTX 4090（i7，64GB）为186秒（未说明模型大小）。这些是第三方数据，不能与表格直接比较。据Apple新闻室（2026年12月23日读取），搭载M6的Mac mini起价899美元（标配16GB，最高32GB，最高170GB/s），搭载M5 Pro的起价1,699美元（最高64GB，307GB/s）；Mac Studio搭载M5 Max起价2,499美元，搭载M5 Ultra起价5,499美元（最高512GB，1.2TB/s）。四款均自2026年9月22日起上市，512GB选项在10月下旬。M6和M5 Ultra没有找到注明方法的基准测试。',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: '本页估算的各Apple Silicon芯片Whisper large-v3实时速度参考值：whisper.cpp的Metal下M1约2–3倍，M5 Pro 10–12倍，M5 Max 12–14倍。这些数字并非PromptQuorum实测，只有M1的数值依据社区报告的测量。',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Whisper模型大小 — 应该选哪个？',
        tableFormat: true,
        columns: ['模型', '参数量', '磁盘大小', 'RAM占用', '相对large-v3速度', '最适合'],
        rows: [
          { '模型': 'tiny', '参数量': '39M', '磁盘大小': '75 MiB', 'ram占用': '约273 MB', '相对large-v3速度': '约10倍', '最适合': '实时，精度最低' },
          { '模型': 'base', '参数量': '74M', '磁盘大小': '142 MiB', 'ram占用': '约388 MB', '相对large-v3速度': '约7倍', '最适合': '旧Mac上的实时' },
          { '模型': 'small', '参数量': '244M', '磁盘大小': '466 MiB', 'ram占用': '约852 MB', '相对large-v3速度': '约4倍', '最适合': '速度与质量平衡' },
          { '模型': 'medium', '参数量': '769M', '磁盘大小': '1.5 GiB', 'ram占用': '约2.1 GB', '相对large-v3速度': '约2倍', '最适合': '高质量，较慢' },
          { '模型': 'large-v3', '参数量': '1.55B', '磁盘大小': '2.9 GiB', 'ram占用': '约3.9 GB', '相对large-v3速度': '1倍', '最适合': '最高精度' },
          { '模型': 'large-v3-turbo', '参数量': '809M', '磁盘大小': '1.5 GiB', 'ram占用': '未列出', '相对large-v3速度': '约8倍', '最适合': '速度与质量平衡' },
          { '模型': 'distil-large-v3', '参数量': '756M', '磁盘大小': '1.4 GiB', 'ram占用': '未列出', '相对large-v3速度': '6.3倍（模型卡）', '最适合': '比large-v3更快' },
        ],
        note: '磁盘大小为Hugging Face上列出的ggml文件大小（ggerganov/whisper.cpp；distil-large-v3来自distil-whisper仓库），2026年12月23日读取。内存为whisper.cpp README中各模型的数值（README只列出large系列，没有large-v3-turbo和distil-large-v3）。相对速度是OpenAI README中在A100上用PyTorch参考代码得到的数值，distil-large-v3则取自distil-whisper模型卡；在Mac上速度会不同。distil-whisper模型卡给出的短音频WER为：distil-large-v3 9.7%，large-v3 8.4%，速度提升会损失一些精度。OpenAI对韩语、日语和普通话使用字符错误率而不是词错误率。PromptQuorum无法把ggml版本各模型的英语WER追溯到一手来源，因此不列出。',
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine：选择哪个后端？',
        content: [
          'Apple Silicon上的Whisper有三条加速路径，各有取舍。',
          '',
          'Metal（通过whisper.cpp）— 默认：据whisper.cpp README（2026年12月23日读取），Apple Silicon上的推理完全通过Metal在GPU上运行。无需编译选项或转换，所有M系列芯片都可用。适合：大多数用户和最简单的安装。',
          '',
          'Core ML（可选编码器）— 进阶：README称Core ML编码器在Apple Neural Engine上运行，比仅用CPU快3倍以上，首次运行因ANE编译模型而较慢。需要生成Core ML模型（./models/generate-coreml-model.sh），并用-DWHISPER_COREML=1编译。在16GB的M1 Mac mini上用whisper.cpp v1.5.1的测量显示，large-v3编码器每次运行从2,855 ms降到1,944 ms，整个文件从1,489秒（Metal）降到1,422秒（Core ML加Metal），约4.5%（[zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f)，作者muo，2026年12月23日读取）。适合：以编码器为主的负载，且能接受较长的准备时间。',
          '',
          'Apple Neural Engine（ANE）— 通过Core ML使用。README还链接了ANEForge，称其在tiny到medium上比Core ML编码器快约2倍。适合：想测试编码器卸载的用户；README没有给出电池数据。',
          '',
          '选择建议：首次安装 → Metal（whisper.cpp）。在新款Mac上追求最快的large-v3 → 用自己的音频测量Metal、Core ML加Metal和MLX Whisper（安装第6步）。实时麦克风 → 带Metal的whisper-stream。',
        ],
        items: [
          'Metal（whisper.cpp）：Apple Silicon上默认，无需转换',
          'Core ML：Neural Engine上的可选编码器，README称比仅CPU快3倍以上，需要转换',
          'Neural Engine：通过Core ML使用；一次M1测量比单用Metal高约4.5%',
        ],
      },
      setup: {
        id: 'setup',
        title: '安装：Metal加速版whisper.cpp',
        numberedItems: [
          { title: '安装依赖', whyItMatters: 'xcode-select --install（Xcode工具）\nbrew install cmake ffmpeg（编译与音频转换）' },
          { title: '克隆并编译whisper.cpp（默认使用Metal）', whyItMatters: 'git clone https://github.com/ggml-org/whisper.cpp\ncd whisper.cpp\ncmake -B build\ncmake --build build -j --config Release\n./build/bin/whisper-cli -h' },
          { title: '下载模型', whyItMatters: 'bash ./models/download-ggml-model.sh small（466 MiB，实时）\nbash ./models/download-ggml-model.sh large-v3（2.9 GiB，最高精度）\nbash ./models/download-ggml-model.sh large-v3-turbo（1.5 GiB，更快）' },
          { title: '转录音频文件', whyItMatters: './build/bin/whisper-cli -m models/ggml-large-v3.bin -f /path/to/audio.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -oj（JSON）\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -l zh（指定语言）' },
          { title: '先转换非WAV音频（whisper-cli读取16位WAV）', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f output.wav' },
          { title: '测量自己的Mac', whyItMatters: 'time ./build/bin/whisper-cli -m models/ggml-small.bin -f audio.wav\n实时倍数 = 音频时长 ÷ 实际耗时（秒）\n./build/bin/whisper-bench -m models/ggml-small.bin（仅编码器）' },
        ],
      },
      realtime: {
        id: 'realtime',
        title: '实时流式转录（麦克风直播）',
        content: [
          '用于麦克风实时转录：语音助手、会议转录、无障碍工具。',
          '',
          '方案1：whisper.cpp的stream示例（用-DWHISPER_SDL2=ON编译，需要SDL2，例如brew install sdl2）',
          './build/bin/whisper-stream -m models/ggml-small.bin -t 8 --step 500 --length 5000',
          '# --step 500：每500ms处理一次',
          '# --length 5000：保留最近5秒的上下文',
          '',
          '方案2：使用faster-whisper的Python（见下方代码块）。在Mac上它运行在CPU上：CTranslate2 README（2026年12月23日读取）把对Apple GPU的支持列为实验性（device="mps"），而device="auto"总是选择CPU。',
          '',
          'M5 Pro上约200 ms（small）、400–600 ms（large-v3-turbo）和0.8–1.2秒（large-v3）的实时落后时间只是没有来源的估算，并非PromptQuorum的实测，也不取自已公布的测量；分块长度（--step、--length）还要另外计入。',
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
        note: 'M5 Pro上没有来源的估算，并非PromptQuorum实测，也不取自已公布的测量：语音识别约300 ms，语言模型约700 ms，语音合成约200 ms，端到端约1.2秒。代码通过faster-whisper在CPU上运行Whisper；whisper.cpp加Metal是替代方案。',
      },
      modelChoice: {
        id: 'model-choice',
        title: '按Mac型号的最佳Whisper配置',
        tableFormat: true,
        columns: ['Mac配置', '推荐模型', '实时倍率', '使用场景'],
        rows: [
          { 'mac配置': 'M1/M2 base 8GB', '推荐模型': 'small', '实时倍率': '12–14×', '使用场景': '轻量转录' },
          { 'mac配置': 'M1/M2 base 16GB', '推荐模型': 'small或distil-large-v3', '实时倍率': '12–14×（small）', '使用场景': '通用场景' },
          { 'mac配置': 'M3/M4 base', '推荐模型': 'distil-large-v3', '实时倍率': '无Mac数值（见注）', '使用场景': '更高质量，仍然快速' },
          { 'mac配置': 'M5 base 32GB', '推荐模型': 'large-v3-turbo', '实时倍率': '无Mac数值（见注）', '使用场景': '速度+质量' },
          { 'mac配置': 'M5 Pro 36–64GB', '推荐模型': 'large-v3', '实时倍率': '10–12×', '使用场景': '最高精度' },
          { 'mac配置': 'M5 Pro + 同时运行LLM', '推荐模型': 'large-v3 + Llama 3.1 8B', '实时倍率': '未测量', '使用场景': '语音助手' },
          { 'mac配置': 'M5 Max 128GB', '推荐模型': 'large-v3 + LLM + TTS', '实时倍率': '12–14×', '使用场景': '完整多模态栈' },
        ],
        note: '这些倍数是与上表一致的参考估算，并非实测。distil-large-v3和large-v3-turbo在表中不给出Mac倍数：它们已公布的相对速度（相对large-v3为6.3倍和约8倍）来自其他硬件，无法在此换算成Mac数值。实时语音助手用small或large-v3-turbo延迟最低；会议或播客转录用large-v3精度最高，代价是一到两秒的延迟（无来源的估算）。与LLM同时运行的那一行不给出倍数：PromptQuorum没有读到同时运行Whisper和LLM的测量。',
      },
      backends: {
        id: 'backends',
        title: 'Mac上的其他Whisper后端：MLX Whisper、WhisperKit、faster-whisper',
        content: 'whisper.cpp只是在Mac上运行Whisper的方式之一。下表列出主要替代方案及其最新发布日期，均于2026年12月23日从各项目仓库读取。mlx-whisper自2025年8月29日起没有新版本，其在ml-explore/mlx-examples中的目录最后一次更改是2025年12月15日，距本次读取超过12个月，使用前请确认它仍在维护。最后一列的速度结果来自第三方，已注明来源，并非PromptQuorum实测。',
        tableFormat: true,
        columns: ['后端', '运行于', '最新发布', '第三方结果'],
        rows: [
          { '后端': '[whisper.cpp](https://github.com/ggml-org/whisper.cpp)', '运行于': 'GPU（Metal），可选Core ML', '最新发布': 'v1.9.6，2026年11月23日', '第三方结果': '上表的基准' },
          { '后端': '[mlx-whisper](https://github.com/ml-explore/mlx-examples/tree/main/whisper)', '运行于': 'GPU（MLX）', '最新发布': '0.4.3，2025年8月29日', '第三方结果': '比whisper.cpp快2.03倍，一次测试' },
          { '后端': '[WhisperKit](https://github.com/argmaxinc/argmax-oss-swift)', '运行于': 'Core ML（Swift）', '最新发布': 'v1.2.0，2026年12月18日', '第三方结果': 'M4：2.22秒，一段音频' },
          { '后端': '[faster-whisper](https://github.com/SYSTRAN/faster-whisper)', '运行于': 'CPU（GPU为实验性）', '最新发布': 'v1.2.1，2025年10月31日', '第三方结果': 'M4：6.96秒（CPU，int8，beam 1），一段音频' },
          { '后端': '[parakeet-mlx](https://github.com/senstella/parakeet-mlx)（非Whisper）', '运行于': 'GPU（MLX）', '最新发布': '无GitHub发布；2026年12月15日推送', '第三方结果': 'M4：0.50秒（v2模型），一段音频' },
        ],
        note: '2.03倍来自2026年1月9日的一篇博客文章（[notes.billmill.org](https://notes.billmill.org/dev_blog/2026/01/updated_my_mlx_whisper_vs._whisper.cpp_benchmark.html)）：large-v3-turbo，hyperfine运行10次，13.135秒对26.704秒，硬件未说明。单段音频的耗时来自[anvanvan/mac-whisper-speedtest](https://github.com/anvanvan/mac-whisper-speedtest)的README，针对24GB的MacBook Pro M4（2026年12月23日读取）：只有一段音频（时长未说明），且各行模型不同，因此只反映该测试中的先后顺序，并非通用排名。faster-whisper一行用large-v3-turbo在CPU上以int8和beam size 1运行；parakeet-mlx一行用的是parakeet-tdt-0.6b-v2，而非v3。Parakeet TDT 0.6B v3（NVIDIA，CC BY 4.0）支持25种欧洲语言，Whisper支持99种。',
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: '本地Whisper vs 云端语音识别服务',
        tableFormat: true,
        columns: ['指标', 'Whisper本地（M5 Pro）', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { '指标': '每小时音频费用', 'whisper本地（m5 pro）': '无按分钟计费', 'google speech-to-text': '$0.96–$1.44', 'openai whisper api': '$0.36（whisper-1）', assemblyai: '$0.15–$0.21' },
          { '指标': '计价依据', 'whisper本地（m5 pro）': '无按分钟计费', 'google speech-to-text': 'V2 $0.016/分钟，V1 $0.024/分钟（不记录数据）', 'openai whisper api': 'whisper-1 $0.006/分钟', assemblyai: 'Universal-2 $0.15/小时，STT-3.7 $0.21/小时' },
          { '指标': '延迟', 'whisper本地（m5 pro）': '约0.2–1.2秒（无来源估算）', 'google speech-to-text': '未读取到数据', 'openai whisper api': '未读取到数据', assemblyai: '未读取到数据' },
          { '指标': '隐私', 'whisper本地（m5 pro）': '音频留在Mac上', 'google speech-to-text': '发送给Google', 'openai whisper api': '发送给OpenAI', assemblyai: '发送给AssemblyAI' },
          { '指标': '可离线使用', 'whisper本地（m5 pro）': '是', 'google speech-to-text': '否', 'openai whisper api': '否', assemblyai: '否' },
          { '指标': '语言', 'whisper本地（m5 pro）': '99', 'google speech-to-text': '125', 'openai whisper api': '99', assemblyai: '32（STT-3.7）' },
          { '指标': '设置', 'whisper本地（m5 pro）': '编译并下载模型', 'google speech-to-text': 'API密钥', 'openai whisper api': 'API密钥', assemblyai: 'API密钥' },
        ],
        note: '每天8小时音频（每月240小时）的月费用：Google $230（V2）至$346（V1，不记录数据），OpenAI whisper-1 $86（gpt-4o-mini-transcribe每分钟$0.003：$43），AssemblyAI $36至$50，本地没有按分钟计费，仅有电费。以上为供应商标价，2026年12月23日读取自[developers.openai.com/api/docs/pricing](https://developers.openai.com/api/docs/pricing)、[cloud.google.com/speech-to-text/pricing](https://cloud.google.com/speech-to-text/pricing)和[assemblyai.com/pricing](https://www.assemblyai.com/pricing)；AssemblyAI列出$50免费额度。对于隐私敏感的工作（医疗、法律、新闻），本地转录让音频留在本机，而不是第三方服务器；这不是法律或合规建议，合规取决于转录地点之外的更多因素。仅为转录而购买Mac的回本估算示例：搭载M5 Pro的Mac mini（$1,699）按每月240小时，对比Google V1约5个月，对比OpenAI whisper-1约20个月，对比AssemblyAI约34至47个月，未计电费，也不计Mac的其他用途。',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'M5 Pro上的本地Whisper与云端语音识别标价对比（2026年12月23日读取）：无按分钟计费，对比每小时$0.15–$1.44，音频留在Mac上。',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'Whisper比云端API更快吗？', a: '取决于音频长度和网络。本地运行无需上传，M5 Pro上large-v3的参考速度为10–12倍实时（见表格）。云端API会增加上传和排队时间；本页没有读取到供应商的延迟数据，因此PromptQuorum不做延迟比较。本地没有按分钟计费。' },
          { q: 'Whisper能处理多位说话人吗？', a: 'Whisper不会标注说话人，只返回带时间戳的文本。whisper.cpp有实验性的tinydiarize选项（small.en-tdrz模型加-tdrz参数），可在英语中用[SPEAKER_TURN]标记说话人切换。要识别是谁在说话，需要单独的说话人分离工具。' },
          { q: '支持哪些语言？', a: '据OpenAI README（2026年12月23日读取），Whisper支持99种语言并可自动检测，各语言的表现差异很大。OpenAI对韩语、日语、普通话和粤语使用字符错误率。OpenAI的讨论#2363称，large-v3-turbo与large-v2表现相近，但在泰语和粤语等部分语言上退化更明显，且未针对翻译训练。' },
          { q: '哪个Whisper模型的速度与质量比最好？', a: '用于实时时，常见选择是large-v3-turbo或distil-large-v3。large-v3-turbo的解码器层数由32减为4，在OpenAI的A100表中相对速度约为large-v3的8倍；据模型卡，distil-large-v3比large-v3快6.3倍，短音频WER为9.7%，large-v3为8.4%。' },
          { q: 'Whisper能处理带口音的英语或非母语者吗？', a: '可以，但精度会有变化。OpenAI的模型卡（2026年12月23日读取）指出不同口音和方言的表现不均。请用实际说话人的录音测试，而不要依赖笼统的数字。' },
          { q: 'Whisper适合转录播客和音乐吗？', a: '口语播客是典型用途。带歌词的音乐通常效果较差，因为Whisper是针对语音训练的；请先试一小段，或使用专门模型。' },
          { q: 'Whisper对专业术语的准确度如何？', a: '高度专业的术语可能被转录错误。如果工具支持词汇提示就使用（查看whisper-cli -h），并检查输出中的名称和行话。' },
          { q: '可以在一台Mac上运行多个Whisper实例吗？', a: '首先受限于内存。whisper.cpp README（2026年12月23日读取）给出large模型约3.9 GB，因此36GB统一内存的Mac在系统和其他应用之外可以容纳多个实例，但并行运行共享同一GPU，每个都会变慢。PromptQuorum没有测量并发运行。' },
          { q: 'M1 MacBook Pro能运行Whisper吗？', a: '可以。whisper.cpp通过Metal在M1系列芯片上运行，表中的参考值是M1 Pro上large-v3约3–4倍实时（M1为2–3倍）。在16GB的M1 Mac mini上的独立测量显示，whisper.cpp v1.5.1下large-v3为1.50倍（[zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f)，作者muo，2026年12月23日读取）；较小的模型要快数倍。据README，large模型约需3.9 GB内存。' },
          { q: '在Mac上whisper.cpp和MLX Whisper哪个更快？', a: '取决于硬件、模型和构建。一项第三方测试（2026年1月9日的博客文章，硬件未说明）显示，用large-v3-turbo时MLX Whisper比whisper.cpp快2.03倍（13.135秒对26.704秒）。在24GB的MacBook Pro M4上的单段音频（时长未说明）测试中，mlx-whisper为1.02秒，带Core ML的whisper.cpp（large-v3-turbo-q5_0）为1.23秒。请用自己的音频测量（安装第6步）。' },
          { q: 'faster-whisper会使用Mac的GPU吗？', a: '默认不会。CTranslate2 README（2026年12月23日读取）列出了包括Apple Accelerate在内的ARM64 CPU支持，对Apple GPU的支持仅通过device="mps"，且为实验性；device="auto"总是选择CPU。在Mac上要用GPU，常见选择是whisper.cpp（Metal）和MLX Whisper。' },
        ],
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
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: '하드웨어 & 성능',
    heroImage: '/images/apple-silicon-whisper-metal-benchmark-overview-hero-ko.webp',
    title: 'Apple Silicon의 Whisper 2026: Metal 벤치마크, Core ML 설정, M1–M5 속도 가이드',
    seoTitle: 'Apple Silicon Whisper 속도 2026',
    intro: 'Apple Silicon에서의 Whisper 음성 인식: M1부터 M5 Max까지의 Metal 및 Core ML 속도 참고치, 다른 백엔드, 설정 가이드, 모델 선택, 실시간 전사.',
    metaDescription: 'Mac의 Whisper: M1–M5 Metal 속도 참고치, M1 맥북에서 실행되는지, whisper.cpp 설정, Core ML, MLX Whisper, 실시간 전사 가이드입니다.',
    twitterDescription: 'Apple Silicon의 Whisper: M1–M5 Metal 속도 참고치, whisper.cpp 설정, Core ML과 MLX Whisper 비교, 실시간 STT 가이드.',
    publishDate: '2026-05-15',
    dateModified: '2026-12-23',
    current_models_mentioned: ['Whisper tiny', 'Whisper small', 'Whisper large-v3', 'Whisper large-v3-turbo', 'distil-large-v3', 'MLX Whisper', 'WhisperKit', 'faster-whisper', 'Parakeet TDT 0.6B v3'],
    current_hardware_mentioned: ['M1', 'M4', 'M5 Pro', 'M5 Max', 'M6', 'M5 Ultra'],
    audience: '로컬에서 음성 인식을 구현하는 Mac 사용자.',
    readTime: '14분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Whisper Apple Silicon STT',
    targetKeywords: ['Whisper Mac', '로컬 음성 인식', '실시간 전사', 'Apple Silicon 벤치마크'],
    leadAnswerBlock: '**Whisper large-v3는 whisper.cpp의 Metal 백엔드로 M5 Pro에서 약 10–12× 실시간(참고치)으로 실행되며, large-v3-turbo는 더 빠릅니다. 이 수치는 검증되지 않은 계획용 추정치이며 PromptQuorum의 측정이 아닙니다. 전사는 오프라인이고 분당 요금이 없습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Mac에서 Whisper는 얼마나 빠른가요?',
        answer: '참고 추정치이며 PromptQuorum의 측정이 아닙니다: tiny 32–55× 실시간, small 12–30×, large-v3 2–12×(기본형과 Pro 칩, M1~M5 Pro)입니다.',
        bullets: ['Tiny: 32–55× 실시간(빠름, 낮은 정확도)', 'Small: 12–30× 실시간(균형형)', 'Large-v3-turbo: large-v3보다 빠름, Mac 수치 없음(속도와 품질의 균형)', 'Large-v3: 2–12× 실시간(최고 정확도)', 'whisper.cpp에서는 Metal GPU가 기본값', '분당 요금 없음, 완전 오프라인'],
        updatedDate: '2026-12-23',
      },
      de: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      fr: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      ja: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
      zh: { question: '', answer: '', bullets: [], updatedDate: '2026-05-15' },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways' },
      { label: '전체 벤치마크 표 (M1–M5)', anchor: '#table' },
      { label: 'Whisper 모델 크기', anchor: '#model-sizes' },
      { label: 'Metal vs Core ML vs ANE', anchor: '#metal-vs-coreml' },
      { label: '설정: whisper.cpp', anchor: '#setup' },
      { label: '실시간 스트리밍', anchor: '#realtime' },
      { label: '음성 어시스턴트 파이프라인', anchor: '#integration' },
      { label: 'Mac별 최적 구성', anchor: '#model-choice' },
      { label: '다른 Whisper 백엔드', anchor: '#backends' },
      { label: '로컬 vs 클라우드 STT', anchor: '#cloud-comparison' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '관련 글', anchor: '#related' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Apple Silicon에서 whisper.cpp는 Metal을 통해 GPU에서 Whisper를 실행하며, 이 글의 large-v3 참고치는 초기 M1에서 약 2–3× 실시간, M5 Pro와 M5 Max에서 10–14×이고 독립 측정(2026년 12월 23일에 읽은 자료)은 대부분 더 낮게 나옵니다(M5 Max에서 MLX로 한 측정 하나는 12–18×라고 합니다).' },
          { type: 'plain-terms', text: 'Whisper는 OpenAI의 오픈 음성 인식 모델(MIT 라이선스)입니다. Mac에서는 whisper.cpp가 기기에서 직접 실행합니다. whisper.cpp README(2026년 12월 23일에 읽은 자료)에 따르면 Apple Silicon에서의 추론은 Metal을 통해 전적으로 GPU에서 실행됩니다. 오디오를 업로드하지 않으며 분당 요금도 없습니다. 속도 표는 계획용 참고 추정치이며 PromptQuorum의 실험실 측정이 아닙니다. M1 행은 커뮤니티가 보고한 측정에 기댄 것이고, M2~M5 행 뒤에는 공개된 측정이 없으며 검증되지 않은 계획용 추정치입니다.' },
        ],
        items: [
          'large-v3(참고치): M1에서 2–3× 실시간, M5 Pro에서 10–12×, M5 Max에서 12–14×. 독립 측정(2026년 12월 23일에 읽은 자료)은 M1 Mac mini에서 1.5×(whisper.cpp), M4에서 3.4×(MLX Whisper, 8비트)입니다.',
          'large-v3-turbo는 디코더 층이 32개에서 4개로 줄었으며 OpenAI README(2026년 12월 23일에 읽은 자료)의 A100 기준 상대 속도는 large-v3의 약 8배입니다. distil-large-v3는 모델 카드에 따르면 large-v3보다 6.3배 빠릅니다.',
          'Metal은 Apple Silicon의 whisper.cpp에서 기본값이며 빌드 플래그가 필요 없습니다. Core ML은 선택 사항으로, README에 따르면 CPU 전용 실행보다 3배 넘게 빠르지만 모델 변환이 필요하고 첫 실행이 느립니다.',
          '로컬 Whisper에는 분당 요금이 없으며, 종량제 클라우드 API(OpenAI whisper-1: 분당 0.006달러, 2026년 12월 23일에 읽은 자료)와 달리 오디오가 기기에 남습니다.',
          'MLX Whisper, WhisperKit, faster-whisper는 whisper.cpp의 대안입니다. 한 제3자 테스트에서는 large-v3-turbo에서 MLX Whisper가 whisper.cpp보다 2.03배 빨랐습니다(하드웨어 미공개).',
          'Apple은 M6 Mac mini와 M5 Ultra Mac Studio를 2026년 9월 22일부터 판매 중이라고 밝혔습니다(512GB 메모리 옵션만 10월 하순). 두 칩 모두 방법이 명시된 벤치마크는 찾지 못했습니다.',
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
        note: '×N 실시간 = N초 분량의 오디오를 1초에 전사. 수치는 계획용 참고 추정치이며 PromptQuorum의 측정이 아닙니다. M1 행은 커뮤니티가 보고한 측정에 기댄 것이고, M2~M5 행 뒤에는 공개된 측정이 없으며 검증되지 않은 계획용 추정치입니다. whisper.cpp 공개 벤치마크 스레드(issue #89, 2022년 10월 25일 개설)에는 M1 계열 결과만 있고 가장 최근 항목은 2026년 1월 17일(2026년 12월 23일에 읽은 자료)입니다. 독립 측정(2026년 12월 23일에 읽은 자료)은 더 낮거나 다른 백엔드를 사용합니다. 16GB M1 Mac mini에서 whisper.cpp v1.5.1로 진행된 독립 측정은 large-v3에서 Metal 1.50×, Core ML+Metal 1.57×였고([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), 저자 muo), 32GB M4에서 mlx-whisper 0.4.3(8비트)으로 38분 파일을 측정한 [DevelopersIO](https://dev.classmethod.jp/articles/20260506-macscribe-mlx-whisper/) 글(2026년 5월 6일)은 large 3.44×, medium 10.82×였습니다. [Contra Collective](https://contracollective.com/blog/local-speech-to-text-whisper-parakeet-mlx-m5-max-2026)는 M5 Max에서 MLX로 large-v3 약 12–18×, large-v3-turbo 약 20–30×라고 하지만, 이 글이 밝힌 방법은 일부(64GB M5 Max, MLX, 단일 스트림, 깨끗한 영어 음성)뿐이며 오디오 길이, 양자화, 실행 횟수는 적혀 있지 않습니다. 한국어 커뮤니티 글로는 [PyTorchKR](https://discuss.pytorch.kr/t/gn-whisper-nvidia-4090-m1-m2-m3-mlx/3038)에 2023년 12월 14일에 올라온 GeekNews 요약이 있으며, Whisper로 10분 오디오를 전사하는 데 M1 Pro+MLX 216초, M2 Ultra 95초, M3 Max 100초, RTX 4090(i7, 64GB) 186초가 걸렸다고 전합니다(모델 크기 미기재). 모두 제3자 수치이며 표와 직접 비교할 수 없습니다. Apple 뉴스룸(2026년 12월 23일에 읽은 자료)에 따르면 M6 Mac mini는 1,499,000원부터(교육 1,329,000원, 기본 16GB, 최대 32GB, 최대 170GB/s), M5 Pro는 2,990,000원(2,809,000원, 최대 64GB, 307GB/s)입니다. Mac Studio는 M5 Max 2,499달러, M5 Ultra 5,499달러부터(미국 가격, 최대 512GB, 1.2TB/s)이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 네 모델 모두 2026년 9월 22일부터 판매 중이고 512GB 옵션은 10월 하순입니다. M6와 M5 Ultra에 대해서는 방법이 명시된 벤치마크를 찾지 못했습니다.',
        image: '/images/apple-silicon-whisper-metal-benchmark-large-v3-speed-by-chip-en.svg',
        imageCaption: '이 글에서 추정한 Apple Silicon 칩별 Whisper large-v3 실시간 속도 참고치: whisper.cpp의 Metal 기준 M1 약 2–3×, M5 Pro 10–12×, M5 Max 12–14×. PromptQuorum이 측정한 수치가 아니며, M1 값만 커뮤니티가 보고한 측정에 기댑니다.',
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Whisper 모델 크기 — 어떤 것을 선택해야 할까요?',
        tableFormat: true,
        columns: ['모델', '파라미터', '디스크 크기', 'RAM 사용량', 'large-v3 대비 속도', '최적 용도'],
        rows: [
          { '모델': 'tiny', '파라미터': '39M', '디스크 크기': '75 MiB', 'ram 사용량': '약 273 MB', 'large-v3 대비 속도': '약 10×', '최적 용도': '실시간, 가장 낮은 정확도' },
          { '모델': 'base', '파라미터': '74M', '디스크 크기': '142 MiB', 'ram 사용량': '약 388 MB', 'large-v3 대비 속도': '약 7×', '최적 용도': '오래된 Mac의 실시간' },
          { '모델': 'small', '파라미터': '244M', '디스크 크기': '466 MiB', 'ram 사용량': '약 852 MB', 'large-v3 대비 속도': '약 4×', '최적 용도': '속도와 품질의 균형' },
          { '모델': 'medium', '파라미터': '769M', '디스크 크기': '1.5 GiB', 'ram 사용량': '약 2.1 GB', 'large-v3 대비 속도': '약 2×', '최적 용도': '높은 품질, 더 느림' },
          { '모델': 'large-v3', '파라미터': '1.55B', '디스크 크기': '2.9 GiB', 'ram 사용량': '약 3.9 GB', 'large-v3 대비 속도': '1×', '최적 용도': '최고 정확도' },
          { '모델': 'large-v3-turbo', '파라미터': '809M', '디스크 크기': '1.5 GiB', 'ram 사용량': '기재 없음', 'large-v3 대비 속도': '약 8×', '최적 용도': '속도와 품질의 균형' },
          { '모델': 'distil-large-v3', '파라미터': '756M', '디스크 크기': '1.4 GiB', 'ram 사용량': '기재 없음', 'large-v3 대비 속도': '6.3× (모델 카드)', '최적 용도': 'large-v3보다 빠름' },
        ],
        note: '디스크 크기는 Hugging Face에 표시된 ggml 파일 크기(ggerganov/whisper.cpp, distil-large-v3는 distil-whisper 저장소)이며 2026년 12월 23일에 읽었습니다. 메모리는 whisper.cpp README의 모델별 수치입니다(README에는 large 계열만 있고 large-v3-turbo와 distil-large-v3는 없습니다). 상대 속도는 OpenAI README의 A100 기준 PyTorch 참조 구현 수치이고, distil-large-v3는 distil-whisper 모델 카드 수치입니다. Mac에서는 속도가 다릅니다. distil-whisper 카드는 짧은 오디오 WER을 distil-large-v3 9.7%, large-v3 8.4%로 제시하므로 속도 향상에는 일부 정확도 손실이 따릅니다. OpenAI는 한국어, 일본어, 중국어(만다린)를 단어 오류율이 아닌 문자 오류율(CER)로 평가합니다. ggml 빌드의 모델별 영어 WER은 1차 출처로 추적하지 못해 싣지 않았습니다.',
      },
      metalVsCoreml: {
        id: 'metal-vs-coreml',
        title: 'Metal vs Core ML vs Apple Neural Engine: 어떤 백엔드를 선택할까요?',
        content: [
          'Apple Silicon의 Whisper에는 장단점이 다른 세 가지 가속 경로가 있습니다.',
          '',
          'Metal(whisper.cpp 경유) — 기본값: whisper.cpp README(2026년 12월 23일에 읽은 자료)에 따르면 Apple Silicon에서의 추론은 Metal을 통해 전적으로 GPU에서 실행됩니다. 빌드 플래그나 변환이 필요 없고 모든 M 시리즈에서 작동합니다. 적합한 대상: 대부분의 사용자와 가장 간단한 설정.',
          '',
          'Core ML(선택형 인코더) — 고급: README에 따르면 Core ML 인코더는 Apple Neural Engine에서 실행되며 CPU 전용 실행보다 3배 넘게 빠르고, 첫 실행에서는 ANE가 모델을 컴파일하므로 느립니다. 생성된 Core ML 모델(./models/generate-coreml-model.sh)과 -DWHISPER_COREML=1 빌드가 필요합니다. 16GB M1 Mac mini에서 whisper.cpp v1.5.1로 진행된 독립 측정([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), 저자 muo)에 따르면 large-v3 인코더가 실행당 2,855 ms에서 1,944 ms로 줄었고, 전체 파일은 1,489초(Metal)에서 1,422초(Core ML+Metal)로 약 4.5% 줄었습니다(2026년 12월 23일에 읽은 자료). 적합한 대상: 설정 시간을 감수할 수 있는 인코더 중심 작업.',
          '',
          'Apple Neural Engine(ANE) — Core ML을 통해 사용합니다. README는 ANEForge도 링크하며 tiny부터 medium까지 Core ML 인코더보다 약 2배 빠르다고 설명합니다. 적합한 대상: 인코더 오프로드를 시험하려는 사용자. README에는 배터리 수치가 없습니다.',
          '',
          '선택 가이드: 첫 설정 → Metal(whisper.cpp). 최신 Mac에서 가장 빠른 large-v3 → 자신의 오디오로 Metal, Core ML+Metal, MLX Whisper를 측정(설정 6단계). 라이브 마이크 → Metal과 whisper-stream.',
        ],
        items: [
          'Metal(whisper.cpp): Apple Silicon 기본값, 변환 불필요',
          'Core ML: Neural Engine의 선택형 인코더, README 기준 CPU 전용보다 3배 넘게 빠름, 변환 필요',
          'Neural Engine: Core ML 경유, M1 측정 한 건에서 Metal 단독보다 약 4.5% 개선',
        ],
      },
      setup: {
        id: 'setup',
        title: '설정: Metal 가속 whisper.cpp',
        numberedItems: [
          { title: '의존성 설치', whyItMatters: 'xcode-select --install (Xcode 도구)\nbrew install cmake ffmpeg (빌드와 오디오 변환)' },
          { title: 'whisper.cpp 클론 및 빌드 (Metal이 기본값)', whyItMatters: 'git clone https://github.com/ggml-org/whisper.cpp\ncd whisper.cpp\ncmake -B build\ncmake --build build -j --config Release\n./build/bin/whisper-cli -h' },
          { title: '모델 다운로드', whyItMatters: 'bash ./models/download-ggml-model.sh small (466 MiB, 실시간)\nbash ./models/download-ggml-model.sh large-v3 (2.9 GiB, 최고 정확도)\nbash ./models/download-ggml-model.sh large-v3-turbo (1.5 GiB, 더 빠름)' },
          { title: '오디오 파일 전사', whyItMatters: './build/bin/whisper-cli -m models/ggml-large-v3.bin -f /path/to/audio.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -oj (JSON)\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f audio.wav -l ko (언어 지정)' },
          { title: 'WAV가 아닌 오디오는 먼저 변환 (whisper-cli는 16비트 WAV를 읽음)', whyItMatters: 'ffmpeg -i input.mp3 -ar 16000 -ac 1 -c:a pcm_s16le output.wav\n./build/bin/whisper-cli -m models/ggml-large-v3.bin -f output.wav' },
          { title: '내 Mac에서 직접 측정', whyItMatters: 'time ./build/bin/whisper-cli -m models/ggml-small.bin -f audio.wav\n실시간 배율 = 오디오 길이 ÷ 경과 시간(초)\n./build/bin/whisper-bench -m models/ggml-small.bin (인코더만)' },
        ],
      },
      realtime: {
        id: 'realtime',
        title: '실시간 스트리밍 전사(라이브 마이크)',
        content: [
          '마이크 라이브 전사용입니다. 음성 어시스턴트, 회의 전사, 접근성 도구에 쓸 수 있습니다.',
          '',
          '옵션 1: whisper.cpp stream 예제(-DWHISPER_SDL2=ON으로 빌드, SDL2 필요. 예: brew install sdl2)',
          './build/bin/whisper-stream -m models/ggml-small.bin -t 8 --step 500 --length 5000',
          '# --step 500: 500ms마다 처리',
          '# --length 5000: 최근 5초의 문맥 유지',
          '',
          '옵션 2: faster-whisper를 쓰는 Python(아래 코드 블록 참조). Mac에서는 CPU에서 실행됩니다. CTranslate2 README(2026년 12월 23일에 읽은 자료)는 Apple GPU 지원을 실험적(device="mps")으로만 표시하며, device="auto"는 항상 CPU를 선택합니다.',
          '',
          'M5 Pro에서 small 약 200ms, large-v3-turbo 약 400–600ms, large-v3 약 0.8–1.2초의 실시간 지연은 출처 없는 추정치이며 PromptQuorum의 측정도, 공개된 측정에서 가져온 값도 아닙니다. 청크 길이(--step, --length)가 더해집니다.',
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
        note: 'M5 Pro 기준 출처 없는 추정치이며 PromptQuorum의 측정도, 공개된 측정에서 가져온 값도 아닙니다: 음성 인식 약 300ms, 언어 모델 약 700ms, 음성 합성 약 200ms, 전체 약 1.2초. 코드는 faster-whisper로 Whisper를 CPU에서 실행하며, whisper.cpp와 Metal이 대안입니다.',
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Mac 모델별 최적 Whisper 설정',
        tableFormat: true,
        columns: ['Mac 구성', '권장 모델', '실시간 배율', '사용 사례'],
        rows: [
          { 'mac 구성': 'M1/M2 base 8GB', '권장 모델': 'small', '실시간 배율': '12–14×', '사용 사례': '가벼운 전사' },
          { 'mac 구성': 'M1/M2 base 16GB', '권장 모델': 'small 또는 distil-large-v3', '실시간 배율': '12–14×(small)', '사용 사례': '일반 용도' },
          { 'mac 구성': 'M3/M4 base', '권장 모델': 'distil-large-v3', '실시간 배율': 'Mac 수치 없음(주석 참조)', '사용 사례': '더 높은 품질, 여전히 빠름' },
          { 'mac 구성': 'M5 base 32GB', '권장 모델': 'large-v3-turbo', '실시간 배율': 'Mac 수치 없음(주석 참조)', '사용 사례': '속도 + 품질' },
          { 'mac 구성': 'M5 Pro 36–64GB', '권장 모델': 'large-v3', '실시간 배율': '10–12×', '사용 사례': '최고 정확도' },
          { 'mac 구성': 'M5 Pro + 동시 LLM', '권장 모델': 'large-v3 + Llama 3.1 8B', '실시간 배율': '측정하지 않음', '사용 사례': '음성 어시스턴트' },
          { 'mac 구성': 'M5 Max 128GB', '권장 모델': 'large-v3 + LLM + TTS', '실시간 배율': '12–14×', '사용 사례': '전체 멀티모달 스택' },
        ],
        note: '배율은 위 표와 같은 참고 추정치이며 측정값이 아닙니다. distil-large-v3와 large-v3-turbo는 표에서 Mac 배율을 제시하지 않습니다. 공개된 상대 속도(large-v3 대비 6.3×와 약 8×)는 다른 하드웨어에서 나온 값이라 여기서 Mac 수치로 옮길 수 없습니다. 실시간 음성 어시스턴트에는 지연이 낮은 small 또는 large-v3-turbo가 적합합니다. 회의나 팟캐스트 전사에는 1~2초의 지연을 감수하면 large-v3의 정확도가 가장 높습니다(이 지연은 출처 없는 추정). LLM을 동시에 실행하는 행에는 배율이 없습니다. PromptQuorum은 Whisper와 LLM을 동시에 실행한 측정을 읽지 못했습니다.',
      },
      backends: {
        id: 'backends',
        title: 'Mac의 다른 Whisper 백엔드: MLX Whisper, WhisperKit, faster-whisper',
        content: 'whisper.cpp는 Mac에서 Whisper를 실행하는 여러 방법 중 하나입니다. 표에는 주요 대안과 최신 릴리스 날짜를 실었으며, 각 프로젝트 저장소에서 2026년 12월 23일에 읽은 자료입니다. mlx-whisper는 2025년 8월 29일 이후 릴리스가 없고 ml-explore/mlx-examples 안 해당 폴더의 마지막 변경은 2025년 12월 15일로, 이번에 읽은 시점보다 12개월 넘게 전입니다. 사용하기 전에 유지보수 여부를 확인하세요. 마지막 열의 속도 결과는 제3자의 것이며 출처를 밝혔고 PromptQuorum이 측정한 것이 아닙니다.',
        tableFormat: true,
        columns: ['백엔드', '실행 위치', '최신 릴리스', '제3자 결과'],
        rows: [
          { '백엔드': '[whisper.cpp](https://github.com/ggml-org/whisper.cpp)', '실행 위치': 'GPU(Metal), Core ML 선택', '최신 릴리스': 'v1.9.6, 2026년 11월 23일', '제3자 결과': '위 표의 기준' },
          { '백엔드': '[mlx-whisper](https://github.com/ml-explore/mlx-examples/tree/main/whisper)', '실행 위치': 'GPU(MLX)', '최신 릴리스': '0.4.3, 2025년 8월 29일', '제3자 결과': 'whisper.cpp 대비 2.03×, 테스트 1건' },
          { '백엔드': '[WhisperKit](https://github.com/argmaxinc/argmax-oss-swift)', '실행 위치': 'Core ML(Swift)', '최신 릴리스': 'v1.2.0, 2026년 12월 18일', '제3자 결과': 'M4: 2.22초, 클립 1개' },
          { '백엔드': '[faster-whisper](https://github.com/SYSTRAN/faster-whisper)', '실행 위치': 'CPU(GPU는 실험적)', '최신 릴리스': 'v1.2.1, 2025년 10월 31일', '제3자 결과': 'M4: 6.96초(CPU, int8, beam 1), 클립 1개' },
          { '백엔드': '[parakeet-mlx](https://github.com/senstella/parakeet-mlx) (Whisper 아님)', '실행 위치': 'GPU(MLX)', '최신 릴리스': 'GitHub 릴리스 없음, push 2026년 12월 15일', '제3자 결과': 'M4: 0.50초(v2 모델), 클립 1개' },
        ],
        note: '2.03× 수치는 2026년 1월 9일자 블로그 글([notes.billmill.org](https://notes.billmill.org/dev_blog/2026/01/updated_my_mlx_whisper_vs._whisper.cpp_benchmark.html))에서 나왔습니다. large-v3-turbo, hyperfine으로 10회 실행해 13.135초 대 26.704초이며 하드웨어는 밝히지 않았습니다. 클립 1개 기준 시간은 24GB MacBook Pro M4에 대한 [anvanvan/mac-whisper-speedtest](https://github.com/anvanvan/mac-whisper-speedtest) README(2026년 12월 23일에 읽은 자료)에서 가져왔습니다. 클립 1개(길이 미기재)이고 행마다 모델이 달라, 이 테스트에서의 순서만 보여 주며 일반적인 순위가 아닙니다. faster-whisper 행은 large-v3-turbo를 CPU에서 int8, beam size 1로 실행했고, parakeet-mlx 행은 v3가 아니라 parakeet-tdt-0.6b-v2를 사용했습니다. Parakeet TDT 0.6B v3(NVIDIA, CC BY 4.0)는 유럽 25개 언어를 지원하며 Whisper는 99개 언어입니다.',
      },
      cloudComparison: {
        id: 'cloud-comparison',
        title: '로컬 Whisper vs 클라우드 음성 인식 서비스',
        tableFormat: true,
        columns: ['지표', 'Whisper 로컬(M5 Pro)', 'Google Speech-to-Text', 'OpenAI Whisper API', 'AssemblyAI'],
        rows: [
          { '지표': '오디오 1시간당 비용', 'whisper 로컬(m5 pro)': '분당 요금 없음', 'google speech-to-text': '0.96–1.44달러', 'openai whisper api': '0.36달러(whisper-1)', assemblyai: '0.15–0.21달러' },
          { '지표': '요금 기준', 'whisper 로컬(m5 pro)': '분당 요금 없음', 'google speech-to-text': 'V2 0.016달러/분, V1 0.024달러/분(데이터 로깅 없음)', 'openai whisper api': 'whisper-1 0.006달러/분', assemblyai: 'Universal-2 0.15달러/시간, STT-3.7 0.21달러/시간' },
          { '지표': '지연', 'whisper 로컬(m5 pro)': '약 0.2–1.2초(출처 없는 추정)', 'google speech-to-text': '수치 확인 안 함', 'openai whisper api': '수치 확인 안 함', assemblyai: '수치 확인 안 함' },
          { '지표': '개인정보', 'whisper 로컬(m5 pro)': '오디오가 Mac에 남음', 'google speech-to-text': 'Google로 전송', 'openai whisper api': 'OpenAI로 전송', assemblyai: 'AssemblyAI로 전송' },
          { '지표': '오프라인 가능', 'whisper 로컬(m5 pro)': '예', 'google speech-to-text': '아니요', 'openai whisper api': '아니요', assemblyai: '아니요' },
          { '지표': '지원 언어', 'whisper 로컬(m5 pro)': '99', 'google speech-to-text': '125', 'openai whisper api': '99', assemblyai: '32(STT-3.7)' },
          { '지표': '설정', 'whisper 로컬(m5 pro)': '빌드 후 모델 다운로드', 'google speech-to-text': 'API 키', 'openai whisper api': 'API 키', assemblyai: 'API 키' },
        ],
        note: '하루 8시간 오디오(월 240시간) 기준 월 비용: Google 230달러(V2)~346달러(V1, 데이터 로깅 없음), OpenAI whisper-1 86달러(gpt-4o-mini-transcribe는 분당 0.003달러로 43달러), AssemblyAI 36~50달러, 로컬은 분당 요금 없이 전기 요금만 듭니다. 벤더 정가이며 미국 달러로 청구됩니다(2026년 12월 23일에 읽은 자료: [developers.openai.com/api/docs/pricing](https://developers.openai.com/api/docs/pricing), [cloud.google.com/speech-to-text/pricing](https://cloud.google.com/speech-to-text/pricing), [assemblyai.com/pricing](https://www.assemblyai.com/pricing)). AssemblyAI는 50달러 무료 크레딧을 표시합니다. 개인정보에 민감한 업무(의료, 법률, 언론)에서는 로컬 전사가 오디오를 제3자 서버가 아닌 기기에 둡니다. 이는 법률이나 규정 준수 조언이 아니며 규정 준수는 전사 위치 외의 요소에도 좌우됩니다. 전사 전용으로 Mac을 구입하는 경우의 회수 계산 예: M5 Pro Mac mini(1,699달러, 미국 가격, Apple, 2026년 12월 23일에 읽은 자료)는 월 240시간 기준 Google V1 대비 약 5개월, OpenAI whisper-1 대비 약 20개월, AssemblyAI 대비 34~47개월이 걸리며, 전기 요금과 Mac의 다른 용도는 제외합니다. 대략적인 예시 계산입니다.',
        image: '/images/apple-silicon-whisper-metal-benchmark-local-vs-cloud-stt-en.svg',
        imageCaption: 'M5 Pro의 로컬 Whisper와 클라우드 음성 인식 정가 비교(2026년 12월 23일에 읽은 자료): 분당 요금 없음 대 시간당 0.15–1.44달러, 오디오는 Mac에 남습니다.',
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: 'Whisper는 클라우드 API보다 빠른가요?', a: '오디오 길이와 네트워크에 따라 다릅니다. 로컬 실행은 업로드가 필요 없고, M5 Pro에서 large-v3 참고치는 10–12× 실시간입니다(표 참조). 클라우드 API는 업로드와 대기 시간이 더해집니다. 이 글에서는 벤더의 지연 수치를 읽지 않았으므로 PromptQuorum은 지연을 비교하지 않습니다. 로컬에는 분당 요금이 없습니다.' },
          { q: 'Whisper는 여러 화자를 구분할 수 있나요?', a: 'Whisper는 화자 이름을 붙이지 않고 타임스탬프가 있는 텍스트를 반환합니다. whisper.cpp에는 실험적인 tinydiarize 옵션(small.en-tdrz 모델과 -tdrz 플래그)이 있어 영어에서 화자 교대를 [SPEAKER_TURN]으로 표시합니다. 누가 말했는지 알려면 별도의 화자 분리 도구가 필요합니다.' },
          { q: '어떤 언어를 지원하나요? 한국어 정확도는?', a: 'OpenAI README(2026년 12월 23일에 읽은 자료)에 따르면 Whisper는 99개 언어를 자동 감지로 지원하며 언어에 따라 성능 차이가 큽니다. OpenAI는 한국어, 일본어, 중국어(만다린), 광둥어를 단어 오류율이 아닌 문자 오류율(CER)로 평가합니다. OpenAI 토론 #2363은 large-v3-turbo가 large-v2와 비슷한 성능이지만 태국어와 광둥어 같은 일부 언어에서 저하가 더 크고 번역용으로는 학습되지 않았다고 밝힙니다.' },
          { q: '속도와 품질의 균형이 가장 좋은 Whisper 모델은?', a: '실시간 용도에는 large-v3-turbo나 distil-large-v3가 일반적입니다. large-v3-turbo는 디코더 층이 32개에서 4개로 줄었고 OpenAI의 A100 표에서 large-v3의 약 8배 상대 속도입니다. distil-large-v3는 모델 카드에 따르면 large-v3보다 6.3배 빠르며 짧은 오디오 WER은 9.7%(large-v3는 8.4%)입니다.' },
          { q: '악센트가 있는 영어나 비원어민 화자도 처리하나요?', a: '네, 다만 정확도는 달라집니다. OpenAI 모델 카드(2026년 12월 23일에 읽은 자료)는 악센트와 방언에 따라 성능이 고르지 않다고 밝힙니다. 일반적인 수치에 의존하지 말고 실제 화자의 녹음으로 모델을 시험하세요.' },
          { q: '팟캐스트나 음악 전사에도 쓸 수 있나요?', a: '말로 된 팟캐스트가 대표적인 용도입니다. 가사가 있는 음악은 Whisper가 음성용으로 학습되었기 때문에 결과가 좋지 않은 경우가 많습니다. 먼저 일부를 시험하거나 전용 모델을 사용하세요.' },
          { q: '전문 용어는 얼마나 정확한가요?', a: '매우 전문적인 용어는 잘못 전사될 수 있습니다. 도구가 어휘 프롬프트를 지원하면 사용하고(whisper-cli -h 확인), 고유명사와 전문 용어는 출력을 검토하세요.' },
          { q: '한 대의 Mac에서 여러 Whisper 인스턴스를 실행할 수 있나요?', a: '메모리가 첫 번째 한계입니다. whisper.cpp README(2026년 12월 23일에 읽은 자료)는 large 모델에 약 3.9 GB를 제시하므로, 통합 메모리 36GB Mac은 시스템과 다른 앱 옆에 여러 인스턴스를 둘 여유가 있지만, 병렬 실행은 같은 GPU를 공유해 각각 더 느려집니다. PromptQuorum은 동시 실행을 측정하지 않았습니다.' },
          { q: 'M1 맥북 프로에서 Whisper가 실행되나요?', a: '네. whisper.cpp는 Metal을 통해 M1 계열 칩에서 실행되며, 표의 참고치는 large-v3에서 M1 Pro 3–4× 실시간(M1은 2–3×)입니다. 16GB M1 Mac mini의 독립 측정에서는 whisper.cpp v1.5.1로 large-v3가 1.50×였습니다([zenn.dev/muo](https://zenn.dev/muo/articles/ffa37618c0427f), 저자 muo, 2026년 12월 23일에 읽은 자료). 더 작은 모델은 몇 배 빠릅니다. README에 따르면 large 모델에는 약 3.9 GB 메모리가 필요합니다.' },
          { q: 'Mac에서 whisper.cpp와 MLX Whisper 중 어느 쪽이 더 빠른가요?', a: '하드웨어, 모델, 빌드에 따라 다릅니다. 한 제3자 테스트(2026년 1월 9일자 블로그 글, 하드웨어 미공개)에서는 large-v3-turbo에서 MLX Whisper가 whisper.cpp보다 2.03배 빨랐습니다(13.135초 대 26.704초). 24GB MacBook Pro M4의 클립 1개(길이 미기재) 테스트에서는 mlx-whisper 1.02초, Core ML을 쓴 whisper.cpp(large-v3-turbo-q5_0) 1.23초였습니다. 자신의 오디오로 측정하세요(설정 6단계).' },
          { q: 'faster-whisper는 Mac GPU를 사용하나요?', a: '기본값으로는 사용하지 않습니다. CTranslate2 README(2026년 12월 23일에 읽은 자료)는 Apple Accelerate를 포함한 ARM64 CPU 지원을 표시하고, Apple GPU 지원은 device="mps"를 통한 실험적 기능으로만 표시합니다. device="auto"는 항상 CPU를 선택합니다. Mac에서 GPU를 쓰려면 whisper.cpp(Metal)와 MLX Whisper가 일반적입니다.' },
        ],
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
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
}
