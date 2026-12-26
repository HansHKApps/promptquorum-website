// Power Local LLM — Build a Fully Offline Voice Assistant in 2026
// Slug: build-local-voice-assistant-2026
// Category: Voice, Speech & Multimodal

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: 'Build a Fully Offline Voice Assistant in 2026: Whisper + LLM + Piper (Step-by-Step)',
    seoTitle: 'Local Voice Assistant 2026: Whisper + LLM + Piper TTS',
    intro:
      'A fully offline voice assistant in 2026 combines three components: whisper.cpp for speech-to-text, a local LLM (Llama 3.1 8B, Ministral 3 8B, or Phi-4-mini via Ollama) for reasoning, and Piper TTS for speech output. The end-to-end latency on a desktop GPU setup is typically 1–2 seconds. On a Mac mini M6, it is typically under 1.5 seconds. On a Raspberry Pi 5, it is around 5–8 seconds — usable for hands-free queries, not conversational. This guide walks through each layer step by step, with hardware tables, code for the Python orchestrator, wake word setup, and latency optimization techniques.',
    metaDescription:
      'whisper.cpp for STT, Ollama + Llama 3.1 8B for reasoning, Piper TTS for speech. 1–2 sec GPU latency. Python orchestrator + wake word setup. 2026.',
    heroImage: '/images/build-local-voice-assistant-2026-hardware-tiers-hero-en.webp',
    twitterDescription:
      'DIY offline voice assistant in 2026: Whisper STT + local LLM + Piper TTS. No cloud, no subscription. Full build guide with hardware specs, Python code, and wake word setup.',
    audience:
      'Developers and tinkerers who want a private, fully offline voice assistant — a Siri or Alexa replacement that runs locally on hardware they own after setup.',
    readTime: '14 min read',
    educationalLevel: 'Advanced',
    primaryTerm: 'offline voice assistant',
    targetKeywords: [
      'build offline voice assistant 2026',
      'whisper llm piper pipeline',
      'local voice assistant python',
      'private voice assistant no cloud',
      'whisper.cpp ollama piper',
      'open source voice assistant 2026',
      'DIY voice assistant raspberry pi',
      'alexa alternative offline',
    ],
    current_models_mentioned: [
      'whisper.cpp large-v3',
      'Whisper small',
      'Whisper base',
      'Llama 3.1 8B',
      'whisper.cpp large-v3-turbo',
      'Phi-4-mini 3.8B',
      'Ministral 3 8B',
      'Piper TTS',
      'coqui-tts',
      'Voxtral Mini 3B',
      'Parakeet TDT 0.6B v3',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi 5 (8 GB)',
      'Mini PC (16 GB RAM)',
      'NVIDIA RTX 3060 12 GB',
      'Mac mini M6 (16 GB)',
    ],
    leadAnswerBlock:
      '**A fully offline voice assistant in 2026 requires three components: whisper.cpp for speech-to-text, a local LLM via Ollama for reasoning, and Piper TTS for speech output.** The three connect via a Python orchestrator that listens for audio, transcribes it, sends the text to the LLM, and converts the response back to speech. On a desktop with an RTX 3060 12 GB GPU, end-to-end latency is typically 1–2 seconds with Llama 3.1 8B and Whisper small. On a Mac mini M6 (16 GB), latency is typically 1–1.5 seconds with the same models running on Apple Silicon. On a Raspberry Pi 5 (8 GB), latency is typically around 5–8 seconds with Phi-4-mini 3.8B — usable for hands-free queries with patience. Add a wake word detector such as openWakeWord to make the assistant always-listening without running Whisper continuously.',
    quickAnswerTop: {
      en: {
        question: 'How do you build a fully offline voice assistant in 2026?',
        answer:
          'Stack three components: whisper.cpp (speech-to-text), a local LLM via Ollama (reasoning), and Piper TTS (text-to-speech). A Python orchestrator connects the three: microphone audio → Whisper → text → Ollama LLM → response text → Piper → speaker. Add a wake word detector to avoid running Whisper continuously. Plan for 8–16 GB RAM (desktop) or at least 8 GB of GPU VRAM. Hardware prices on 13 December 2026: Raspberry Pi 5 8 GB $175 (board only), 16 GB mini PC $439, used RTX 3060 12 GB $310–350 (card only, US sold prices 17–26 November 2026), Mac mini M6 16 GB $899.',
        bullets: [
          'Layer 1 — STT: whisper.cpp (cross-platform, Metal on Mac) or faster-whisper (NVIDIA GPU).',
          'Layer 2 — LLM: Ollama + Llama 3.1 8B (desktop), Phi-4-mini (Pi/laptop), or Ministral 3 8B (GPU).',
          'Layer 3 — TTS: Piper (fast, CPU, all hardware), coqui-tts (heavier, GPU recommended).',
          'Glue: Python orchestrator — audio capture → STT → LLM → TTS → playback.',
          'Wake word: openWakeWord (code Apache 2.0; pre-trained models CC BY-NC-SA 4.0, non-commercial). Porcupine (Picovoice) is commercial; its Free Tier ended on 30 June 2026.',
          'Latency: 1–2 sec on desktop GPU / Mac M6. 5–8 sec on Raspberry Pi 5.',
          'Prices: Raspberry Pi 5 $175, mini PC $439, used RTX 3060 $310–350 (card only), Mac mini M6 $899.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'Why Build a Local Voice Assistant?', anchor: '#why-build' },
      { label: 'The Three-Layer Architecture', anchor: '#architecture' },
      { label: 'Hardware Requirements', anchor: '#hardware' },
      { label: 'Step 1: Set Up Speech-to-Text', anchor: '#step1-stt' },
      { label: 'Step 2: Set Up the Local LLM', anchor: '#step2-llm' },
      { label: 'Step 3: Set Up Text-to-Speech', anchor: '#step3-tts' },
      { label: 'Step 4: Connect the Pipeline', anchor: '#step4-pipeline' },
      { label: 'Step 5: Wake Word Detection', anchor: '#step5-wake-word' },
      { label: 'Latency Optimization', anchor: '#latency' },
      { label: 'Privacy and Security', anchor: '#privacy' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**The offline voice assistant stack is: whisper.cpp → Ollama LLM → Piper TTS, orchestrated by a Python script.** whisper.cpp, Ollama and Piper are open-source software and run offline once installed; the LLM weights follow their own licence (for example the Llama 3.1 community licence, or MIT for Phi-4).',
          '**End-to-end latency on a desktop GPU (RTX 3060 12 GB): typically 1–2 seconds.** Latency in this range generally feels natural in voice interaction; PromptQuorum has not benchmarked it against Alexa or Google Assistant. Use Whisper small and Llama 3.1 8B for this result.',
          '**Raspberry Pi 5 (8 GB) is a viable but slow platform.** With Phi-4-mini 3.8B and Whisper base, latency is typically around 5–8 seconds. Usable for hands-free queries where the user accepts a longer pause, not for conversational interaction.',
          '**Mac mini M6 (16 GB, $899) is the simplest ready-made route to low latency.** It runs Ollama and whisper.cpp with Metal acceleration on unified memory, and typical latency is around 1–1.5 seconds with Llama 3.1 8B. If you already own a PC, adding a used RTX 3060 12 GB costs less. These are indicative figures; PromptQuorum has not tested this pipeline on the M6.',
          '**Add a wake word to avoid running Whisper continuously.** openWakeWord (code Apache 2.0, pre-trained models CC BY-NC-SA 4.0 non-commercial, custom wake words) is a widely used open-source option; check the licence before commercial use. Picovoice ended the Porcupine Free Tier on 30 June 2026, so Porcupine now needs a commercial arrangement.',
          '**Whisper hallucination on silence is a common pipeline problem.** Whisper can transcribe silence as filler words or stray phrases. Use voice activity detection (whisper.cpp `--vad`) or an audio energy threshold before transcribing.',
          '**Inference runs locally; this stack sends no audio or text to a cloud service by default.** Ollama may still check for updates, Porcupine (if used) validates its key online, and models are downloaded on setup unless you block outbound traffic. Verify with Wireshark after assembly. Local processing removes the third-party transfer and processor question for the inference layer; whether your operation is GDPR-compliant still depends on lawful basis, technical and organisational measures and purpose. Not legal advice.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**STT layer:** whisper.cpp (best for Apple Silicon and embedded), faster-whisper (best for NVIDIA GPU Python pipelines).',
          '**LLM layer:** Ollama with Llama 3.1 8B (4.9 GB), Ministral 3 8B (6.0 GB), or Phi-4-mini 3.8B (2.5 GB) for small hardware.',
          '**TTS layer:** Piper (fast, runs on CPU, including Raspberry Pi), coqui-tts (maintained Coqui fork, heavier).',
          '**Wake word options:** openWakeWord (code Apache 2.0, pre-trained models non-commercial, offline), Porcupine (commercial).',
          '**Minimum hardware:** Raspberry Pi 5 with 8 GB RAM ($175, board only) for 5–8 second latency.',
          '**Recommended hardware:** Mac mini M6 16 GB ($899) or a PC with a used RTX 3060 12 GB ($310–350 for the card) for 1–2 second latency.',
          '**Languages:** Whisper supports 99 languages. Piper has voices for more than 40 languages. LLM performance varies by language.',
        ],
      },
      whyBuild: {
        id: 'why-build',
        title: 'Why Build a Local Voice Assistant?',
        content:
          'Alexa, Siri, and Google Assistant all route most voice requests through cloud servers (check each provider\'s current privacy documentation). A local voice assistant processes everything on your hardware.',
        items: [
          '**Privacy:** By default, no audio leaves your home. No wake word audio stored in the cloud. No conversation history on third-party servers. Critical for healthcare workers, lawyers, journalists, and anyone with sensitive work.',
          '**Cost:** The software in this stack has no subscription fee. You pay for the hardware once, then for electricity.',
          '**Customization:** Choose your wake word, personality, system prompt, and capabilities. Add custom commands, connect to local home automation systems, integrate with local APIs.',
          '**Offline operation:** Works without internet. Power outage (with a UPS) + internet outage: your local assistant still works. Useful for cabins, remote locations, and emergency preparedness.',
          '**What you give up:** Web search, smart-home integration with proprietary clouds, calendar sync with cloud services, the years of RLHF tuning that makes Alexa/Siri smooth at edge cases.',
          '**Smart home integration:** Wire your local voice assistant directly into Home Assistant to control lights, thermostats, and sensors by voice — inference runs offline. See [local voice assistant for smart home →](/smart-home/local-voice-assistant-smart-home) for the full Piper + Whisper + Home Assistant setup guide.',
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'The Three-Layer Architecture',
        content:
          '**The offline voice assistant consists of three independent layers connected by a Python orchestrator.**',
        image: '/images/build-local-voice-assistant-2026-pipeline-architecture-en.svg',
        imageCaption:
          'Offline voice assistant pipeline: whisper.cpp speech-to-text, Ollama-served Llama 3.1 8B for reasoning, and Piper TTS for speech output, connected by a Python orchestrator with an optional OpenWakeWord or Porcupine wake-word gate.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Microphone → whisper.cpp (STT) → Ollama LLM → Piper TTS → speaker: three independent components glued by a short Python orchestrator.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it like a telephone relay: you speak, Whisper writes it down, the LLM thinks of a reply and writes it down, Piper reads it aloud. Each step is a separate program; Python passes the text between them.',
          },
        ],
        items: [
          '**Layer 1 — STT (Speech-to-Text):** whisper.cpp or faster-whisper. Converts microphone audio to text. Runs offline, no network.',
          '**Layer 2 — LLM (Reasoning):** Ollama serving Llama 3.1 8B, Ministral 3 8B, or Phi-4-mini. Takes the transcribed text + conversation history + system prompt and generates a response. Runs offline, no network.',
          '**Layer 3 — TTS (Text-to-Speech):** Piper or Coqui TTS. Converts the LLM response text to audio and plays it through the speaker. Runs offline, no network.',
          '**Orchestrator:** A Python script that wires the three together: captures audio from microphone → passes to STT → passes transcript to LLM → passes response to TTS → plays audio.',
          '**Optional wake word:** A lightweight always-on detector (OpenWakeWord, Porcupine) that triggers the full pipeline only when the wake phrase is detected. Without this, the orchestrator runs whisper.cpp continuously — consuming more CPU and generating more false positives.',
        ],
      },
      hardware: {
        id: 'hardware',
        title: 'Hardware Requirements',
        content:
          'Four hardware tiers, ordered from lowest to higher performance. All support the full Whisper + LLM + Piper stack. Latency figures are indicative values for each hardware class, not measured by PromptQuorum. Price date: 13 December 2026 (used RTX 3060: US sold prices 17–26 November 2026).',
        columns: ['Setup', 'STT Model', 'LLM Model', 'TTS', 'Hardware Price', 'End-to-End Latency'],
        rows: [
          {
            'Setup': 'Raspberry Pi 5 (8 GB)',
            'STT Model': 'Whisper base (CPU)',
            'LLM Model': 'Phi-4-mini 3.8B Q4',
            'TTS': 'Piper (CPU)',
            'Hardware Price': '$175 (board only)',
            'End-to-End Latency': '5–8 sec',
          },
          {
            'Setup': 'Mini PC (16 GB RAM)',
            'STT Model': 'Whisper small (CPU)',
            'LLM Model': 'Llama 3.1 8B Q4 (CPU)',
            'TTS': 'Piper (CPU)',
            'Hardware Price': '$439 (Beelink EQR5)',
            'End-to-End Latency': '3–5 sec',
          },
          {
            'Setup': 'Desktop (RTX 3060 12 GB)',
            'STT Model': 'Whisper small (GPU)',
            'LLM Model': 'Llama 3.1 8B Q4 (GPU)',
            'TTS': 'Piper or Coqui (CPU/GPU)',
            'Hardware Price': '$310–350 (used GPU only)',
            'End-to-End Latency': '1–2 sec',
          },
          {
            'Setup': 'Mac mini M6 (16 GB)',
            'STT Model': 'Whisper small (Metal)',
            'LLM Model': 'Llama 3.1 8B (Metal)',
            'TTS': 'Piper (CPU)',
            'Hardware Price': '$899 (16 GB)',
            'End-to-End Latency': '1–1.5 sec',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The Mac mini M6 is a complete machine that should reach sub-2-second latency without a graphics card or NVIDIA driver setup. It has a fan but runs Whisper and Ollama on the same unified memory. The desktop tier price covers only the used graphics card, not the PC around it.',
          },
        ],
      },
      step1STT: {
        id: 'step1-stt',
        title: 'Step 1: Set Up Speech-to-Text',
        content:
          'Install whisper.cpp for Apple Silicon and embedded hardware; install faster-whisper for NVIDIA GPU setups.',
        items: [
          '**Install whisper.cpp:** `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`',
          '**Download your model:** `sh ./models/download-ggml-model.sh small` (466 MiB on disk, about 852 MB in memory)',
          '**Test transcription:** `./build/bin/whisper-cli -m models/ggml-small.bin -f samples/jfk.wav` — should print the spoken sentence.',
          '**Acceleration on Mac:** Apple Silicon uses Metal by default. For Core ML, run `bash ./models/generate-coreml-model.sh small`, then build with `cmake -B build -DWHISPER_COREML=1`.',
          '**Whisper model selection:** base for Raspberry Pi (about 388 MB memory), small as the middle ground (about 852 MB), large-v3 for highest accuracy (about 3.9 GB), or large-v3-turbo (1.5 GiB download) for faster large-model transcription.',
          '**Handle silence:** Enable voice activity detection with `--vad --vad-model <model>` (Silero VAD) so that silent stretches are not transcribed as invented text.',
          '**Test with a 10-second recording:** Record yourself saying a test phrase as a 16-bit WAV file and check the transcript, both in noise and with quiet speech.',
        ],
      },
      step2LLM: {
        id: 'step2-llm',
        title: 'Step 2: Set Up the Local LLM',
        content:
          'Install Ollama and pull the LLM model. Configure a system prompt for voice assistant behavior — shorter responses, no markdown, appropriate personality.',
        items: [
          '**Install Ollama:** Download from ollama.com. Available for macOS, Linux, and Windows.',
          '**Pull model:** `ollama pull llama3.1:8b` (recommended), `ollama pull ministral-3:8b`, or `ollama pull phi4-mini` (2.5 GB, for small hardware). Newer small models such as Qwen3.5 or Gemma 4 can be swapped in; PromptQuorum has not tested them in this pipeline.',
          '**Test:** `ollama run llama3.1:8b "What is the capital of France?"` — verify the response is accurate and fast.',
          '**System prompt for voice:** Use a short, directive system prompt: "You are a helpful voice assistant. Keep responses concise — 1–3 sentences maximum. Never use bullet points, markdown, or formatting. Speak naturally as if in conversation."',
          '**Temperature:** Set `temperature` to 0.3–0.5 in the API `options` for more predictable answers in voice replies.',
          '**Max tokens:** Limit reply length with the `num_predict` option (for example 150) — long replies take more TTS time and feel unnatural in voice interaction.',
        ],
      },
      step3TTS: {
        id: 'step3-tts',
        title: 'Step 3: Set Up Text-to-Speech',
        content:
          'Install Piper for all hardware tiers. It runs on CPU, including Raspberry Pi, and needs no GPU. Development moved from the archived rhasspy/piper repository to OHF-Voice/piper1-gpl (GPL-3.0).',
        items: [
          '**Install Piper:** `pip install piper-tts`',
          '**Download a voice:** `python3 -m piper_tts.download_voices en_US-lessac-medium --data-dir voices` (voice licences differ, so check the one you pick).',
          '**Test:** `python3 -m piper_tts -m voices/en_US-lessac-medium.onnx -f test.wav -- "Hello, how can I help you today?"`, then play test.wav.',
          '**Audio output:** Piper writes WAV or raw PCM. Play it with `aplay` (Linux), `afplay` (Mac), or the `sounddevice` Python library.',
          '**Alternative voices:** coqui-tts, the maintained fork of Coqui TTS. Install PyTorch, then `pip install coqui-tts` and run `tts --model_name tts_models/en/vctk/vits --speaker_idx p225 --text "Hello" --out_path test.wav`. It is heavier than Piper.',
          '**Voice selection:** For voice assistants, choose a medium-quality voice rather than high — medium voices are faster and the difference is negligible over a speaker.',
        ],
      },
      step4Pipeline: {
        id: 'step4-pipeline',
        title: 'Step 4: Connect the Pipeline',
        content:
          'A Python orchestrator connects STT → LLM → TTS. The script captures audio from the microphone, transcribes it with Whisper, sends the transcript to Ollama, converts the response to speech with Piper, and plays it back. Install the Python packages the script imports first: `pip install sounddevice soundfile numpy requests`.',
        codeBlock: `#!/usr/bin/env python3
"""Minimal offline voice assistant: Whisper STT + Ollama LLM + Piper TTS."""

import os
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

SAMPLE_RATE = 16000
RECORD_SECONDS = 5
OLLAMA_URL = "http://localhost:11434/api/chat"
# Windows (Visual Studio build): usually ./whisper.cpp/build/bin/Release/whisper-cli.exe
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"
PIPER_VOICE = "voices/en_US-lessac-medium.onnx"
SYSTEM_PROMPT = (
    "You are a helpful voice assistant. Keep responses to 1-3 sentences. "
    "Never use markdown, bullet points, or formatting. Speak naturally."
)

conversation_history = []

def record_audio(seconds: int = RECORD_SECONDS) -> np.ndarray:
    print("Listening...")
    audio = sd.rec(int(seconds * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
    sd.wait()
    return audio

def transcribe(audio: np.ndarray) -> str:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    # Use the file only after it is closed (required on Windows)
    sf.write(path, audio, SAMPLE_RATE)
    result = subprocess.run(
        [WHISPER_BIN, "-m", WHISPER_MODEL, "-f", path, "--no-timestamps", "--no-prints"],
        capture_output=True, encoding="utf-8", check=True
    )
    os.remove(path)
    return result.stdout.strip()

def ask_llm(text: str) -> str:
    conversation_history.append({"role": "user", "content": text})
    response = requests.post(OLLAMA_URL, json={
        "model": "llama3.1:8b",
        "messages": [{"role": "system", "content": SYSTEM_PROMPT}] + conversation_history,
        "options": {"temperature": 0.4, "num_predict": 150},
        "keep_alive": -1,
        "stream": False,
    }, timeout=120)
    response.raise_for_status()
    reply = response.json()["message"]["content"]
    conversation_history.append({"role": "assistant", "content": reply})
    return reply

def speak(text: str) -> None:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    subprocess.run(
        [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", path, "--", text],
        check=True
    )
    data, sr = sf.read(path)
    sd.play(data, sr)
    sd.wait()
    os.remove(path)

def main():
    print("Voice assistant ready. Press Ctrl+C to stop.")
    while True:
        audio = record_audio()
        transcript = transcribe(audio)
        if not transcript or len(transcript) < 3:
            continue
        print(f"You: {transcript}")
        response = ask_llm(transcript)
        print(f"Assistant: {response}")
        speak(response)

if __name__ == "__main__":
    main()`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'note',
            text: 'This is a minimal pipeline for clarity — it records fixed-length audio. For production, use VAD (voice activity detection) to record until speech ends rather than using a fixed duration. faster-whisper includes Silero VAD; whisper.cpp offers the whisper-stream example and the --vad option.',
          },
        ],
      },
      step5WakeWord: {
        id: 'step5-wake-word',
        title: 'Step 5: Wake Word Detection',
        content:
          '**A wake word detector runs a lightweight model continuously, triggering the full pipeline only when it hears your chosen phrase.** Without it, Whisper runs continuously — consuming CPU/GPU and generating more false positives on background noise.',
        items: [
          '**openWakeWord (code: Apache 2.0; pre-trained models: CC BY-NC-SA 4.0, non-commercial):** The pre-trained models are licensed for non-commercial use only; check the licence in the [openWakeWord repository](https://github.com/dscripka/openWakeWord) before commercial use. It runs on CPU and includes a "hey jarvis" model (English). Install with `pip install openwakeword`, then fetch the models once with `openwakeword.utils.download_models()`.',
          '**Porcupine (Picovoice):** Proprietary wake word engine with built-in keywords such as "jarvis". Picovoice ended its Free Tier on 30 June 2026 and disabled Free Tier AccessKeys ([reported in the Home Assistant community](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382)). Check the current commercial terms.',
          '**Integration pattern:** Run OpenWakeWord/Porcupine in a loop. When wake word is detected, play a "ding" sound (user feedback), then trigger the Whisper + LLM + TTS pipeline for one query. Return to wake word listening after TTS playback.',
          '**Always-on load:** The openWakeWord project states that a single core of a Raspberry Pi 3 can run 15–20 of its models in real time, so one wake word is a light load on a Pi 5.',
          '**Custom wake words (openWakeWord):** The project provides a Google Colab notebook that trains a model from synthetic speech in under an hour; results may be weak in some environments, so test it in your room.',
        ],
      },
      latencyOptimization: {
        id: 'latency',
        title: 'Latency Optimization',
        content:
          '**The 1–2 second target is achievable on desktop hardware with the right settings.** Latency breaks down across the three layers:',
        image: '/images/build-local-voice-assistant-2026-latency-by-hardware-en.svg',
        imageCaption:
          'Voice assistant end-to-end latency by hardware tier: Raspberry Pi 5 (8 GB) at 5–8 sec, Mini PC (16 GB RAM) at 3–5 sec, desktop RTX 3060 12 GB at 1–2 sec, and Mac mini M6 (16 GB) at 1–1.5 sec, the lowest of these tiers.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'STT adds 0.2–0.5 sec, LLM first-token latency adds 0.5–1.5 sec, TTS adds 0.1–0.3 sec — total 1–2 seconds on a desktop GPU.',
          },
          {
            type: 'plain-terms',
            text: 'The LLM is the biggest bottleneck. The most effective optimization is to start streaming TTS output as the LLM generates tokens — the user starts hearing the answer before the LLM has finished writing it.',
          },
        ],
        items: [
          '**STT optimization (~0.2–0.5 sec):** Use Whisper small instead of large-v3. Use VAD to trim silence before passing audio to Whisper — shorter audio = faster transcription.',
          '**LLM optimization (~0.5–1.5 sec first token):** Load the model before the first question and keep it loaded (`keep_alive: -1`; by default Ollama unloads an idle model after a few minutes). Use a Q4 quantization and limit replies with `num_predict` 100–150.',
          '**Streaming LLM → TTS:** Stream the LLM output token-by-token. Start TTS on each completed sentence (end of sentence detected by period/question mark). This reduces perceived latency by 0.3–0.7 seconds — the user hears the start of the answer while the LLM is still generating the end.',
          '**TTS optimization (~0.1–0.3 sec):** Keep Piper loaded (web server or Python API) instead of starting it for each sentence. Use `--output-raw` to stream audio as it is generated.',
          '**Keep models in memory:** Set the Ollama `keep_alive` value and keep Whisper running as a long-lived process. Avoid reloading models between queries.',
          '**Target latency by hardware tier:** Pi 5: 5–8 sec (acceptable for non-conversational). Mini PC CPU: 3–5 sec (borderline conversational). Desktop GPU: 1–2 sec (natural). Mac M6: 1–1.5 sec (excellent).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Security',
        content:
          '**In a correctly assembled local voice assistant, inference runs on your hardware and no audio or text is sent to a cloud service by default.** All processing — audio capture, speech recognition, LLM inference, and TTS — runs entirely on your hardware.',
        items: [
          '**Verify with Wireshark:** Run Wireshark on your network interface during a conversation with the assistant. You should see no audio or transcript leaving the machine; update checks can still appear unless blocked. Also check that Ollama only listens on localhost (the default), especially if the machine has a public IP.',
          '**No audio stored:** Neither whisper.cpp nor faster-whisper write audio files by default — they process in memory. The Python orchestrator in this guide writes a temporary WAV file for whisper.cpp, which is deleted after transcription.',
          '**No conversation history stored:** The conversation history in the example script is in-memory only and resets when you restart. For persistent history, implement explicit storage with a local database and encryption at rest.',
          '**GDPR compliance:** Because inference runs locally, a purely internal local voice assistant may not need a processor agreement for the inference layer; this depends on your setup and is not legal advice. Whether your operation is GDPR-compliant still depends on lawful basis, technical and organisational measures and purpose.',
          '**Network isolation:** For maximum privacy, add a firewall rule blocking outbound traffic from the assistant process. Ollama and whisper.cpp will function normally — they require no network access after model download.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use a local voice assistant for smart home control?',
            a: 'Yes, if your smart home system has a local API. Home Assistant (HASS) has excellent local integration — you can call the HASS REST API from the orchestrator after the LLM interprets the command. The LLM acts as an intent parser: "Turn on the living room lights" → structured JSON → HASS API call. For proprietary smart home systems (Ring, Nest, Philips Hue cloud) without local API support, you cannot integrate locally without internet.',
          },
          {
            q: 'How many languages does the local voice assistant support?',
            a: 'Whisper supports 99 languages for speech recognition, and Piper has voices for more than 40 languages. The LLM is usually the limit: Meta lists English, German, French, Italian, Portuguese, Hindi, Spanish, and Thai as supported languages for Llama 3.1. For other languages, choose a model whose model card names them, and check that Piper has a voice for yours.',
          },
          {
            q: 'What is the minimum hardware to get under 2 seconds latency?',
            a: 'A Mac mini M6 (16 GB, $899) or a desktop with an NVIDIA RTX 3060 12 GB (used card $310–350) typically reaches 1–2 seconds. You want 8 GB or more of GPU VRAM or unified memory for Llama 3.1 8B at Q4, plus Metal or CUDA acceleration for Whisper. A 16 GB CPU-only mini PC ($439) typically takes 3–5 seconds — usable, but noticeably slower.',
          },
          {
            q: 'Does the Whisper + LLM + Piper pipeline work on Windows?',
            a: 'Yes. whisper.cpp builds with CMake and Visual Studio, Ollama runs natively on Windows 10/11, and Piper installs with pip. The Python orchestrator uses sounddevice for audio capture. If you prefer not to compile anything and have an NVIDIA GPU, use faster-whisper (pip install). In the script, point WHISPER_BIN to whisper-cli.exe; a Visual Studio build usually puts it in build\\bin\\Release.',
          },
          {
            q: 'How do I add web search capability to the local voice assistant?',
            a: 'Give the orchestrator a search tool and put the results into the LLM prompt. A self-hosted SearXNG instance is a common choice; search queries then leave your network, unlike the rest of the pipeline. For your own documents, use a local RAG system such as AnythingLLM or PrivateGPT. Search adds latency.',
          },
          {
            q: 'What is the difference between Whisper and Piper?',
            a: 'They do opposite jobs and are not alternatives. Whisper is speech-to-text: it turns your voice into text. Piper is text-to-speech: it turns the LLM reply into audio. A voice assistant needs both, with the LLM in between.',
          },
          {
            q: 'Which model should I use for local speech recognition?',
            a: 'Start with Whisper small through whisper.cpp and move to large-v3-turbo if the transcripts have too many errors, for example with German or accented speech. Other open models that run locally are [Voxtral Mini 3B](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) (Mistral, Apache 2.0, includes German) and [Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) (NVIDIA, CC BY 4.0, European languages). PromptQuorum has not tested these two in this pipeline.',
          },
          {
            q: 'Can I build a local voice assistant without coding or a GPU?',
            a: 'Yes, if it is mainly for smart home control. [Home Assistant](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) offers a local Assist pipeline with Piper and either Speech-to-Phrase (a fixed set of commands) or Whisper. Its documentation says Whisper takes about 8 seconds per command on a Raspberry Pi 4 and under a second on an Intel NUC. The Python pipeline in this guide also runs without a GPU, only more slowly.',
          },
          {
            q: 'Do data protection rules apply to a local voice assistant?',
            a: 'Local inference means audio and text are not passed to a third-party AI provider. Whether your use complies with data protection law such as the GDPR still depends on your purpose, legal basis and safeguards, especially if other people are recorded or if you run it for a business. This is not legal advice.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[whisper.cpp (GitHub)](https://github.com/ggml-org/whisper.cpp) — Source, CMake build, models, VAD and whisper-stream.',
          '[Ollama Library](https://ollama.com/library) — Model tags and download sizes.',
          '[Piper (OHF-Voice/piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — Current Piper development (GPL-3.0), voices and CLI.',
          '[openWakeWord (GitHub)](https://github.com/dscripka/openWakeWord) — Code, pre-trained model licence, custom training.',
          '[Porcupine (GitHub)](https://github.com/Picovoice/porcupine) — Wake word SDK.',
          '[Home Assistant Community: Porcupine Free Tier](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382) — Picovoice notice on the end of the Free Tier.',
          '[Home Assistant: Local Assist pipeline](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Speech-to-Phrase and Whisper pipeline setup.',
          '[coqui-tts (idiap, GitHub)](https://github.com/idiap/coqui-ai-TTS) — Maintained fork of Coqui TTS.',
          '[Voxtral Mini 3B (Hugging Face)](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) — Model card.',
          '[Parakeet TDT 0.6B v3 (Hugging Face)](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) — Model card.',
          '[Apple: Mac mini](https://www.apple.com/shop/buy-mac/mac-mini) — List price, 13 December 2026.',
          '[Raspberry Pi 5: Engadget](https://engadget.com/2332116/raspberry-pi-5-price-increase) — 8 GB board price, December 2026.',
          '[Beelink](https://www.bee-link.com) — Beelink EQR5 16 GB list price, 13 December 2026.',
          '[InsiderLLM: used GPU guide](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) — Used RTX 3060 sold prices, 17–26 November 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Local Speech-to-Text 2026: Whisper.cpp vs faster-whisper](/power-local-llm/local-whisper-stt-comparison) — Deep dive on the STT layer of this pipeline.',
          '[Local TTS and Voice Cloning 2026: Piper vs Coqui vs XTTS v2](/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — Deep dive on the TTS layer and voice cloning options.',
          '[Local Multimodal AI Pipeline 2026](/power-local-llm/local-multimodal-pipeline-voice-vision-text) — Extend this voice pipeline with vision model support.',
          '[How to Install Ollama](/local-llms/how-to-install-ollama) — Ollama installation and model management.',
          '[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) — Hardware selection for the full voice + LLM pipeline.',
          '[Build a Local Voice Assistant on Your Phone](/power-local-llm/voice-assistant-local-mobile-offline) — The mobile version of this guide (iPhone + Android).',
        ],
      },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: 'Vollständig offline Sprachassistenten bauen 2026: Whisper + LLM + Piper (Schritt für Schritt)',
    seoTitle: 'Lokaler Sprachassistent 2026: Whisper + LLM + Piper TTS',
    intro:
      'Ein vollständig offline arbeitender Sprachassistent kombiniert 2026 drei Komponenten: whisper.cpp für die Spracherkennung, ein lokales LLM (Llama 3.1 8B, Ministral 3 8B oder Phi-4-mini über Ollama) für die Verarbeitung und Piper TTS für die Sprachausgabe. Die End-to-End-Latenz auf einem Desktop mit GPU beträgt typischerweise 1–2 Sekunden. Auf dem Mac mini M6 liegt sie typischerweise unter 1,5 Sekunden. Auf dem Raspberry Pi 5 sind es etwa 5–8 Sekunden – nutzbar für Anfragen ohne Bildschirm, nicht für ein flüssiges Gespräch. Dieser Leitfaden führt durch jeden Schritt mit Hardware-Tabellen, Python-Code für den Orchestrator, Wake-Word-Einrichtung und Maßnahmen zur Latenzoptimierung.',
    metaDescription:
      'Offline-Sprachassistent bauen 2026: whisper.cpp (STT), Ollama + Llama 3.1 8B und Piper TTS. Anleitung mit Hardware, Python-Code und Wake-Word-Setup.',
    heroImage: '/images/build-local-voice-assistant-2026-hardware-tiers-hero-de.webp',
    twitterDescription:
      'DIY offline Sprachassistent 2026: Whisper STT + lokales LLM + Piper TTS. Keine Cloud, kein Abonnement. Vollständige Bauanleitung mit Hardware-Spezifikationen, Python-Code und Wake-Word-Setup.',
    readTime: '14 Min. Lesezeit',
    leadAnswerBlock:
      '**Ein vollständig offline arbeitender Sprachassistent benötigt 2026 drei Komponenten: whisper.cpp für die Spracherkennung, ein lokales LLM über Ollama für die Verarbeitung und Piper TTS für die Sprachausgabe.** Ein Python-Orchestrator verbindet die drei: Er nimmt Audio auf, transkribiert es, sendet den Text an das LLM und wandelt die Antwort wieder in Sprache um. Auf einem Desktop mit RTX 3060 12 GB beträgt die End-to-End-Latenz typischerweise 1–2 Sekunden mit Llama 3.1 8B und Whisper small. Auf einem Mac mini M6 (16 GB) liegt sie typischerweise bei 1–1,5 Sekunden. Auf einem Raspberry Pi 5 (8 GB) sind es etwa 5–8 Sekunden mit Phi-4-mini 3,8B – mit etwas Geduld nutzbar. Ein Wake-Word-Detektor wie openWakeWord hält den Assistenten empfangsbereit, ohne dass Whisper ständig läuft.',
    quickAnswerTop: {
      de: {
        question: 'Wie baut man 2026 einen vollständig offline arbeitenden Sprachassistenten?',
        answer:
          'Drei Komponenten kombinieren: whisper.cpp (Spracherkennung), ein lokales LLM über Ollama (Verarbeitung) und Piper TTS (Sprachausgabe). Ein Python-Orchestrator verbindet sie: Mikrofon → Whisper → Text → Ollama-LLM → Antworttext → Piper → Lautsprecher. Ein Wake-Word-Detektor verhindert, dass Whisper durchgehend läuft. Planen Sie 8–16 GB RAM (Desktop) oder mindestens 8 GB GPU-VRAM ein. Hardwarepreise am 13. Dezember 2026: Raspberry Pi 5 8 GB 189 € (nur Platine), Mini-PC 16 GB 439 $ (US-Listenpreis), gebrauchte RTX 3060 12 GB 310–350 $ (nur Karte, US-Verkaufspreise vom 17.–26. November 2026), Mac mini M6 16 GB 1.049 €.',
        bullets: [
          'Schicht 1 — STT: whisper.cpp (plattformübergreifend, Metal auf Mac) oder faster-whisper (NVIDIA GPU).',
          'Schicht 2 — LLM: Ollama + Llama 3.1 8B (Desktop), Phi-4-mini (Pi/Laptop) oder Ministral 3 8B (GPU).',
          'Schicht 3 — TTS: Piper (schnell, CPU, jede Hardware), coqui-tts (schwerer, GPU empfohlen).',
          'Verbindung: Python-Orchestrator — Audio-Aufnahme → STT → LLM → TTS → Wiedergabe.',
          'Wake-Word: openWakeWord (Code Apache 2.0; vortrainierte Modelle CC BY-NC-SA 4.0, nicht kommerziell). Porcupine (Picovoice) ist kommerziell; die kostenlose Stufe endete am 30. Juni 2026.',
          'Latenz: 1–2 Sek. auf Desktop-GPU / Mac M6. 5–8 Sek. auf Raspberry Pi 5.',
          'Preise: Raspberry Pi 5 189 €, Mini-PC 439 $, gebrauchte RTX 3060 310–350 $ (nur Karte), Mac mini M6 1.049 €.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Wichtige Erkenntnisse', anchor: '#key-takeaways' },
      { label: 'Kurzfakten', anchor: '#quick-facts' },
      { label: 'Warum einen lokalen Sprachassistenten bauen?', anchor: '#why-build' },
      { label: 'Die Drei-Schichten-Architektur', anchor: '#architecture' },
      { label: 'Hardwareanforderungen', anchor: '#hardware' },
      { label: 'Schritt 1: Spracherkennung einrichten', anchor: '#step1-stt' },
      { label: 'Schritt 2: Lokales LLM einrichten', anchor: '#step2-llm' },
      { label: 'Schritt 3: Text-to-Speech einrichten', anchor: '#step3-tts' },
      { label: 'Schritt 4: Pipeline verbinden', anchor: '#step4-pipeline' },
      { label: 'Schritt 5: Wake-Word-Erkennung', anchor: '#step5-wake-word' },
      { label: 'Latenzoptimierung', anchor: '#latency' },
      { label: 'Datenschutz und Sicherheit', anchor: '#privacy' },
      { label: 'Häufige Fragen', anchor: '#faq' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'Weiterführende Lektüre', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        title: 'Zusammenfassung',
        items: [
          '**Der Stack für den offline Sprachassistenten lautet: whisper.cpp → Ollama LLM → Piper TTS, orchestriert durch ein Python-Skript.** whisper.cpp, Ollama und Piper sind Open-Source-Software und arbeiten nach der Installation offline; die LLM-Gewichte unterliegen ihrer eigenen Lizenz (z. B. Llama-3.1-Community-Lizenz, MIT bei Phi-4).',
          '**End-to-End-Latenz auf Desktop-GPU (RTX 3060 12 GB): typischerweise 1–2 Sekunden.** Eine Latenz in diesem Bereich wirkt bei der Sprachinteraktion in der Regel natürlich; einen Vergleich mit Alexa oder Google Assistant hat PromptQuorum nicht gemessen. Whisper small und Llama 3.1 8B liefern dieses Ergebnis.',
          '**Raspberry Pi 5 (8 GB) ist eine nutzbare, aber langsame Plattform.** Mit Phi-4-mini 3,8B und Whisper base beträgt die Latenz typischerweise etwa 5–8 Sekunden. Geeignet für Anfragen ohne Bildschirm, nicht für konversationelle Interaktion.',
          '**Der Mac mini M6 (16 GB, 1.049 €) ist der einfachste fertige Weg zu niedriger Latenz.** Ollama und whisper.cpp laufen darauf mit Metal-Beschleunigung im gemeinsamen Speicher, die typische Latenz mit Llama 3.1 8B liegt bei etwa 1–1,5 Sekunden. Wer bereits einen PC hat, kommt mit einer gebrauchten RTX 3060 12 GB günstiger weg. Das sind Richtwerte; PromptQuorum hat diese Pipeline auf dem M6 nicht getestet.',
          '**Ein Wake-Word verhindert, dass Whisper ständig läuft.** openWakeWord (Code Apache 2.0, vortrainierte Modelle CC BY-NC-SA 4.0 nicht kommerziell, eigene Wake-Words) ist eine verbreitete Open-Source-Option; prüfen Sie die Lizenz vor kommerzieller Nutzung. Picovoice hat die kostenlose Porcupine-Stufe am 30. Juni 2026 beendet, Porcupine erfordert jetzt eine kommerzielle Vereinbarung.',
          '**Whisper-Halluzinationen bei Stille sind ein häufiges Problem.** Whisper kann Stille als Füllwörter oder zufällige Sätze ausgeben. Nutzen Sie vor der Transkription eine Sprachaktivitätserkennung (whisper.cpp `--vad`) oder einen Audio-Schwellenwert.',
          '**Die Inferenz läuft lokal; dieser Stack sendet standardmäßig weder Audio noch Text an einen Cloud-Dienst.** Ollama kann dennoch nach Updates suchen, Porcupine (falls genutzt) prüft seinen Schlüssel online, und Modelle werden bei der Einrichtung heruntergeladen, sofern Sie ausgehenden Datenverkehr nicht blockieren. Nach dem Aufbau mit Wireshark überprüfen. Durch die lokale Verarbeitung entfallen auf der Inferenzebene die Weitergabe an Dritte und die Frage nach einem Auftragsverarbeiter; ob Ihr Betrieb DSGVO-konform ist, hängt weiterhin von Rechtsgrundlage, technischen und organisatorischen Maßnahmen und Zweck ab. Keine Rechtsberatung.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Kurzfakten',
        items: [
          '**STT-Schicht:** whisper.cpp (beste Wahl für Apple Silicon und Embedded-Hardware), faster-whisper (beste Wahl für NVIDIA-GPU-Python-Pipelines).',
          '**LLM-Schicht:** Ollama mit Llama 3.1 8B (4,9 GB), Ministral 3 8B (6,0 GB) oder Phi-4-mini 3,8B (2,5 GB) für kleine Hardware.',
          '**TTS-Schicht:** Piper (schnell, läuft auf der CPU, auch auf dem Raspberry Pi), coqui-tts (gepflegter Coqui-Fork, schwerer).',
          '**Wake-Word-Optionen:** openWakeWord (Code Apache 2.0, vortrainierte Modelle nicht kommerziell, offline), Porcupine (kommerziell).',
          '**Mindesthardware:** Raspberry Pi 5 mit 8 GB RAM (189 €, nur Platine) für 5–8 Sekunden Latenz.',
          '**Empfohlene Hardware:** Mac mini M6 16 GB (1.049 €) oder ein PC mit gebrauchter RTX 3060 12 GB (310–350 $ für die Karte) für 1–2 Sekunden Latenz.',
          '**Sprachen:** Whisper unterstützt 99 Sprachen. Piper hat Stimmen für mehr als 40 Sprachen. Die Leistung des LLMs hängt von der Sprache ab.',
        ],
      },
      whyBuild: {
        id: 'why-build',
        title: 'Warum einen lokalen Sprachassistenten bauen?',
        content:
          'Alexa, Siri und Google Assistant leiten die meisten Sprachanfragen über Cloud-Server (aktuelle Datenschutzhinweise des jeweiligen Anbieters prüfen). Ein lokaler Sprachassistent verarbeitet alles auf der eigenen Hardware.',
        items: [
          '**Datenschutz:** Standardmäßig verlässt kein Audio das eigene Netzwerk. Kein Wake-Word-Audio in der Cloud gespeichert. Keine Gesprächshistorie auf Servern Dritter. Kritisch für Beschäftigte im Gesundheitswesen, Anwälte, Journalisten und alle mit vertraulicher Arbeit.',
          '**Kosten:** Für die Software in diesem Stack fällt keine Abogebühr an. Sie zahlen einmal für die Hardware und danach den Strom.',
          '**Anpassbarkeit:** Wake-Word, Persönlichkeit, System-Prompt und Funktionen selbst wählen. Eigene Befehle hinzufügen, lokale Hausautomationssysteme verbinden, lokale APIs integrieren.',
          '**Offline-Betrieb:** Funktioniert ohne Internet. Stromausfall (mit USV) + Internetausfall: Der lokale Assistent funktioniert weiterhin. Nützlich für Hütten, abgelegene Standorte und Notfallvorbereitung.',
          '**Was Sie aufgeben:** Websuche, Smart-Home-Integration mit proprietären Clouds, Kalendersynchronisierung mit Cloud-Diensten und die jahrelange RLHF-Optimierung, die Alexa/Siri bei Randfällen geschmeidig macht.',
          '**Smart-Home-Integration:** Verbinden Sie Ihren lokalen Sprachassistenten direkt mit Home Assistant, um Lichter, Thermostate und Sensoren per Sprache zu steuern — die Inferenz läuft offline. Siehe [lokaler Sprachassistent für Smart Home →](/de/smart-home/local-voice-assistant-smart-home) für die vollständige Piper + Whisper + Home-Assistant-Installationsanleitung.',
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'Die Drei-Schichten-Architektur',
        content:
          '**Der offline Sprachassistent besteht aus drei unabhängigen Schichten, die durch einen Python-Orchestrator verbunden werden.**',
        image: '/images/build-local-voice-assistant-2026-pipeline-architecture-de.svg',
        imageCaption:
          'Offline-Sprachassistent-Pipeline: whisper.cpp für Spracherkennung, Ollama mit Llama 3.1 8B für die Verarbeitung und Piper TTS für die Sprachausgabe, verbunden durch einen Python-Orchestrator mit optionalem OpenWakeWord- oder Porcupine-Wake-Word-Gate.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Mikrofon → whisper.cpp (STT) → Ollama-LLM → Piper TTS → Lautsprecher: drei unabhängige Komponenten, verbunden durch einen kurzen Python-Orchestrator.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie es sich wie eine Telefonvermittlung vor: Sie sprechen, Whisper schreibt es auf, das LLM denkt sich eine Antwort aus und schreibt sie auf, Piper liest sie vor. Jeder Schritt ist ein eigenständiges Programm; Python übergibt den Text zwischen ihnen.',
          },
        ],
        items: [
          '**Schicht 1 — STT (Spracherkennung):** whisper.cpp oder faster-whisper. Konvertiert Mikrofon-Audio in Text. Läuft offline, ohne Netzwerkzugriff.',
          '**Schicht 2 — LLM (Verarbeitung):** Ollama mit Llama 3.1 8B, Ministral 3 8B oder Phi-4-mini. Nimmt den transkribierten Text, den Gesprächsverlauf und den System-Prompt entgegen und erzeugt eine Antwort. Läuft offline, ohne Netzwerk.',
          '**Schicht 3 — TTS (Text-to-Speech):** Piper oder Coqui TTS. Konvertiert den LLM-Antworttext in Audio und gibt es über den Lautsprecher aus. Läuft offline, ohne Netzwerkzugriff.',
          '**Orchestrator:** Ein Python-Skript, das die drei Komponenten verbindet: Audio vom Mikrofon aufnehmen → an STT übergeben → Transkript an LLM übergeben → Antwort an TTS übergeben → Audio abspielen.',
          '**Optionales Wake-Word:** Ein leichtgewichtiger Dauerdetektor (OpenWakeWord, Porcupine), der die vollständige Pipeline nur auslöst, wenn die Wake-Phrase erkannt wird. Ohne ihn läuft whisper.cpp kontinuierlich – mit höherem CPU-Verbrauch und mehr Fehlauslösungen.',
        ],
      },
      hardware: {
        id: 'hardware',
        title: 'Hardwareanforderungen',
        content:
          'Vier Hardware-Stufen, geordnet von niedrigerer zu höherer Leistung. Alle unterstützen den vollständigen Stack aus Whisper, LLM und Piper. Die Latenzwerte sind Richtwerte je Hardware-Klasse, nicht von PromptQuorum gemessen. Preisstand: 13. Dezember 2026 (gebrauchte RTX 3060: US-Verkaufspreise vom 17.–26. November 2026).',
        columns: ['Konfiguration', 'STT-Modell', 'LLM-Modell', 'TTS', 'Hardwarepreis', 'End-to-End-Latenz'],
        rows: [
          {
            'Konfiguration': 'Raspberry Pi 5 (8 GB)',
            'STT-Modell': 'Whisper base (CPU)',
            'LLM-Modell': 'Phi-4-mini 3,8B Q4',
            'TTS': 'Piper (CPU)',
            'Hardwarepreis': '189 € (nur Platine)',
            'End-to-End-Latenz': '5–8 Sek.',
          },
          {
            'Konfiguration': 'Mini-PC (16 GB RAM)',
            'STT-Modell': 'Whisper small (CPU)',
            'LLM-Modell': 'Llama 3.1 8B Q4 (CPU)',
            'TTS': 'Piper (CPU)',
            'Hardwarepreis': '439 $ (Beelink EQR5)',
            'End-to-End-Latenz': '3–5 Sek.',
          },
          {
            'Konfiguration': 'Desktop (RTX 3060 12 GB)',
            'STT-Modell': 'Whisper small (GPU)',
            'LLM-Modell': 'Llama 3.1 8B Q4 (GPU)',
            'TTS': 'Piper oder Coqui (CPU/GPU)',
            'Hardwarepreis': '310–350 $ (nur GPU, gebraucht)',
            'End-to-End-Latenz': '1–2 Sek.',
          },
          {
            'Konfiguration': 'Mac mini M6 (16 GB)',
            'STT-Modell': 'Whisper small (Metal)',
            'LLM-Modell': 'Llama 3.1 8B (Metal)',
            'TTS': 'Piper (CPU)',
            'Hardwarepreis': '1.049 € (16 GB)',
            'End-to-End-Latenz': '1–1,5 Sek.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Der Mac mini M6 ist ein kompletter Rechner, der ohne Grafikkarte und NVIDIA-Treiber eine Latenz unter 2 Sekunden erreichen sollte. Er hat einen Lüfter und führt Whisper und Ollama im selben gemeinsamen Speicher aus. Der Preis der Desktop-Stufe umfasst nur die gebrauchte Grafikkarte, nicht den PC.',
          },
        ],
      },
      step1STT: {
        id: 'step1-stt',
        title: 'Schritt 1: Spracherkennung einrichten',
        content:
          'whisper.cpp für Apple Silicon und Embedded-Hardware installieren; faster-whisper für NVIDIA-GPU-Setups installieren.',
        items: [
          '**whisper.cpp installieren:** `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`',
          '**Modell herunterladen:** `sh ./models/download-ggml-model.sh small` (466 MiB auf der Platte, etwa 852 MB im Speicher)',
          '**Transkription testen:** `./build/bin/whisper-cli -m models/ggml-small.bin -f samples/jfk.wav` — sollte den gesprochenen Satz ausgeben.',
          '**Beschleunigung auf dem Mac:** Apple Silicon nutzt standardmäßig Metal. Für Core ML `bash ./models/generate-coreml-model.sh small` ausführen und dann mit `cmake -B build -DWHISPER_COREML=1` bauen.',
          '**Whisper-Modell wählen:** base für den Raspberry Pi (etwa 388 MB Speicher), small als Mittelweg (etwa 852 MB), large-v3 für höchste Genauigkeit (etwa 3,9 GB) oder large-v3-turbo (1,5 GiB Download) für schnellere Transkription mit einem großen Modell.',
          '**Stille abfangen:** Sprachaktivitätserkennung mit `--vad --vad-model <model>` (Silero VAD) aktivieren, damit stille Abschnitte nicht als erfundener Text transkribiert werden.',
          '**Mit einer 10-Sekunden-Aufnahme testen:** Sprechen Sie einen Testsatz als 16-Bit-WAV-Datei ein und prüfen Sie das Transkript, bei Umgebungslärm und bei leiser Stimme.',
        ],
      },
      step2LLM: {
        id: 'step2-llm',
        title: 'Schritt 2: Lokales LLM einrichten',
        content:
          'Ollama installieren und das LLM-Modell herunterladen. Einen System-Prompt für das Verhalten eines Sprachassistenten konfigurieren – kürzere Antworten, kein Markdown, angemessene Persönlichkeit.',
        items: [
          '**Ollama installieren:** Von ollama.com herunterladen. Verfügbar für macOS, Linux und Windows.',
          '**Modell laden:** `ollama pull llama3.1:8b` (empfohlen), `ollama pull ministral-3:8b` oder `ollama pull phi4-mini` (2,5 GB, für kleine Hardware). Neuere kleine Modelle wie Qwen3.5 oder Gemma 4 lassen sich einsetzen; PromptQuorum hat sie in dieser Pipeline nicht getestet.',
          '**Testen:** `ollama run llama3.1:8b "What is the capital of France?"` – prüfen, ob die Antwort korrekt und schnell ist.',
          '**System-Prompt für Sprache:** Einen kurzen, direktiven System-Prompt verwenden: „You are a helpful voice assistant. Keep responses concise — 1–3 sentences maximum. Never use bullet points, markdown, or formatting. Speak naturally as if in conversation."',
          '**Temperatur:** `temperature` in den API-`options` auf 0,3–0,5 setzen, damit die Sprachantworten vorhersehbarer werden.',
          '**Maximale Tokens:** Die Antwortlänge mit der Option `num_predict` begrenzen (z. B. 150) — lange Antworten brauchen mehr TTS-Zeit und wirken im Gespräch unnatürlich.',
        ],
      },
      step3TTS: {
        id: 'step3-tts',
        title: 'Schritt 3: Text-to-Speech einrichten',
        content:
          'Piper für alle Hardware-Stufen installieren. Piper läuft auf der CPU, auch auf dem Raspberry Pi, und braucht keine GPU. Die Entwicklung ist vom archivierten Repository rhasspy/piper zu OHF-Voice/piper1-gpl (GPL-3.0) gewechselt.',
        items: [
          '**Piper installieren:** `pip install piper-tts`',
          '**Stimme herunterladen:** `python3 -m piper_tts.download_voices de_DE-thorsten-medium --data-dir voices` (im Skript unten `en_US-lessac-medium`; die Lizenzen der Stimmen unterscheiden sich).',
          '**Testen:** `python3 -m piper_tts -m voices/de_DE-thorsten-medium.onnx -f test.wav -- "Hallo, wie kann ich helfen?"`, danach test.wav abspielen.',
          '**Audioausgabe:** Piper schreibt WAV oder rohes PCM. Abspielen mit `aplay` (Linux), `afplay` (Mac) oder der Python-Bibliothek `sounddevice`.',
          '**Alternative Stimmen:** coqui-tts, der gepflegte Fork von Coqui TTS. PyTorch installieren, dann `pip install coqui-tts` und `tts --model_name tts_models/en/vctk/vits --speaker_idx p225 --text "Hello" --out_path test.wav`. Es ist schwerer als Piper.',
          '**Stimmauswahl:** Für Sprachassistenten eine Stimme mittlerer Qualität statt hoher wählen – mittlere Stimmen sind schneller und der Unterschied über einen Lautsprecher kaum wahrnehmbar.',
        ],
      },
      step4Pipeline: {
        id: 'step4-pipeline',
        title: 'Schritt 4: Pipeline verbinden',
        content:
          'Ein Python-Orchestrator verbindet STT → LLM → TTS. Das Skript nimmt Audio vom Mikrofon auf, transkribiert es mit Whisper, sendet das Transkript an Ollama, konvertiert die Antwort mit Piper in Sprache und spielt sie ab. Installieren Sie zuerst die Python-Pakete, die das Skript importiert: `pip install sounddevice soundfile numpy requests`.',
        codeBlock: `#!/usr/bin/env python3
"""Minimal offline voice assistant: Whisper STT + Ollama LLM + Piper TTS."""

import os
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

SAMPLE_RATE = 16000
RECORD_SECONDS = 5
OLLAMA_URL = "http://localhost:11434/api/chat"
# Windows (Visual Studio build): usually ./whisper.cpp/build/bin/Release/whisper-cli.exe
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"
PIPER_VOICE = "voices/en_US-lessac-medium.onnx"
SYSTEM_PROMPT = (
    "You are a helpful voice assistant. Keep responses to 1-3 sentences. "
    "Never use markdown, bullet points, or formatting. Speak naturally."
)

conversation_history = []

def record_audio(seconds: int = RECORD_SECONDS) -> np.ndarray:
    print("Listening...")
    audio = sd.rec(int(seconds * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
    sd.wait()
    return audio

def transcribe(audio: np.ndarray) -> str:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    # Use the file only after it is closed (required on Windows)
    sf.write(path, audio, SAMPLE_RATE)
    result = subprocess.run(
        [WHISPER_BIN, "-m", WHISPER_MODEL, "-f", path, "--no-timestamps", "--no-prints"],
        capture_output=True, encoding="utf-8", check=True
    )
    os.remove(path)
    return result.stdout.strip()

def ask_llm(text: str) -> str:
    conversation_history.append({"role": "user", "content": text})
    response = requests.post(OLLAMA_URL, json={
        "model": "llama3.1:8b",
        "messages": [{"role": "system", "content": SYSTEM_PROMPT}] + conversation_history,
        "options": {"temperature": 0.4, "num_predict": 150},
        "keep_alive": -1,
        "stream": False,
    }, timeout=120)
    response.raise_for_status()
    reply = response.json()["message"]["content"]
    conversation_history.append({"role": "assistant", "content": reply})
    return reply

def speak(text: str) -> None:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    subprocess.run(
        [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", path, "--", text],
        check=True
    )
    data, sr = sf.read(path)
    sd.play(data, sr)
    sd.wait()
    os.remove(path)

def main():
    print("Voice assistant ready. Press Ctrl+C to stop.")
    while True:
        audio = record_audio()
        transcript = transcribe(audio)
        if not transcript or len(transcript) < 3:
            continue
        print(f"You: {transcript}")
        response = ask_llm(transcript)
        print(f"Assistant: {response}")
        speak(response)

if __name__ == "__main__":
    main()`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'note',
            text: 'Dies ist eine bewusst minimale Pipeline mit Aufnahmen fester Länge. Für den Dauerbetrieb nimmt man mit VAD (Sprachaktivitätserkennung) auf, bis das Sprechen endet. faster-whisper enthält Silero VAD; whisper.cpp bietet das Beispiel whisper-stream und die Option --vad.',
          },
        ],
      },
      step5WakeWord: {
        id: 'step5-wake-word',
        title: 'Schritt 5: Wake-Word-Erkennung',
        content:
          '**Ein Wake-Word-Detektor führt ein leichtgewichtiges Modell dauerhaft aus und löst die vollständige Pipeline nur aus, wenn er die gewählte Phrase erkennt.** Ohne ihn läuft Whisper kontinuierlich – mit höherem CPU-/GPU-Verbrauch und mehr Fehlauslösungen durch Hintergrundgeräusche.',
        items: [
          '**openWakeWord (Code: Apache 2.0; vortrainierte Modelle: CC BY-NC-SA 4.0, nicht kommerziell):** Die vortrainierten Modelle sind nur für nicht kommerzielle Nutzung lizenziert; prüfen Sie die Lizenz im [openWakeWord-Repository](https://github.com/dscripka/openWakeWord) vor einem kommerziellen Einsatz. Es läuft auf der CPU und enthält ein „hey jarvis"-Modell (Englisch). Mit `pip install openwakeword` installieren und die Modelle einmal mit `openwakeword.utils.download_models()` laden.',
          '**Porcupine (Picovoice):** Proprietäre Wake-Word-Engine mit eingebauten Schlüsselwörtern wie „jarvis". Picovoice hat die kostenlose Stufe am 30. Juni 2026 beendet und die zugehörigen AccessKeys deaktiviert ([berichtet in der Home-Assistant-Community](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382)). Prüfen Sie die aktuellen kommerziellen Bedingungen.',
          '**Integrationsmuster:** OpenWakeWord/Porcupine in einer Schleife ausführen. Bei erkanntem Wake-Word einen „Ding"-Ton abspielen (Nutzer-Feedback), dann die Whisper + LLM + TTS-Pipeline für eine Anfrage auslösen. Nach der TTS-Wiedergabe zur Wake-Word-Erkennung zurückkehren.',
          '**Dauerlast:** Laut openWakeWord-Projekt führt ein einzelner Kern eines Raspberry Pi 3 15–20 Modelle in Echtzeit aus; ein einzelnes Wake-Word ist auf dem Pi 5 also eine geringe Last.',
          '**Eigene Wake-Words (openWakeWord):** Das Projekt stellt ein Google-Colab-Notebook bereit, das in unter einer Stunde ein Modell aus synthetischer Sprache trainiert; in manchen Umgebungen sind die Ergebnisse schwach, testen Sie es in Ihrem Raum.',
        ],
      },
      latencyOptimization: {
        id: 'latency',
        title: 'Latenzoptimierung',
        content:
          '**Das Ziel von 1–2 Sekunden ist auf Desktop-Hardware mit den richtigen Einstellungen erreichbar.** Die Latenz verteilt sich auf die drei Schichten:',
        image: '/images/build-local-voice-assistant-2026-latency-by-hardware-de.svg',
        imageCaption:
          'End-to-End-Latenz des Sprachassistenten nach Hardware-Stufe: Raspberry Pi 5 (8 GB) mit 5–8 Sek., Mini-PC (16 GB RAM) mit 3–5 Sek., Desktop mit RTX 3060 12 GB mit 1–2 Sek. und Mac mini M6 (16 GB) mit 1–1,5 Sek. – der niedrigste Wert dieser Stufen.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'STT fügt 0,2–0,5 Sek. hinzu, LLM-First-Token-Latenz 0,5–1,5 Sek., TTS 0,1–0,3 Sek. – insgesamt 1–2 Sekunden auf einem Desktop-GPU.',
          },
          {
            type: 'plain-terms',
            text: 'Das LLM ist der größte Engpass. Die effektivste Optimierung besteht darin, TTS-Ausgabe zu streamen, während das LLM Token generiert – der Nutzer hört die Antwort, bevor das LLM fertig geschrieben hat.',
          },
        ],
        items: [
          '**STT-Optimierung (~0,2–0,5 Sek.):** Whisper small statt large-v3 verwenden. VAD einsetzen, um Stille vor der Übergabe an Whisper abzuschneiden – kürzeres Audio = schnellere Transkription.',
          '**LLM-Optimierung (ca. 0,5–1,5 Sek. bis zum ersten Token):** Das Modell vor der ersten Frage laden und geladen halten (`keep_alive: -1`; standardmäßig entlädt Ollama ein ungenutztes Modell nach wenigen Minuten). Q4-Quantisierung nutzen und Antworten mit `num_predict` 100–150 begrenzen.',
          '**LLM → TTS streamen:** LLM-Ausgabe Token für Token streamen. TTS bei jedem vollständigen Satz starten (Satzende durch Punkt/Fragezeichen erkannt). Dies reduziert die wahrgenommene Latenz um 0,3–0,7 Sekunden – der Nutzer hört den Anfang der Antwort, während das LLM noch das Ende generiert.',
          '**TTS-Optimierung (ca. 0,1–0,3 Sek.):** Piper geladen halten (Webserver oder Python-API), statt ihn für jeden Satz neu zu starten. Mit `--output-raw` das Audio schon während der Erzeugung streamen.',
          '**Modelle im Speicher halten:** Den `keep_alive`-Wert von Ollama setzen und Whisper als dauerhaften Prozess laufen lassen. Modelle nicht zwischen Anfragen neu laden.',
          '**Ziellatenz je Hardware-Stufe:** Pi 5: 5–8 Sek. (für nicht-dialogische Nutzung). Mini-PC (CPU): 3–5 Sek. (an der Grenze zum Gespräch). Desktop-GPU: 1–2 Sek. (natürlich). Mac M6: 1–1,5 Sek. (sehr gut).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Sicherheit',
        content:
          '**Bei einem korrekt aufgebauten lokalen Sprachassistenten läuft die Inferenz auf der eigenen Hardware, und standardmäßig werden weder Audio noch Text an einen Cloud-Dienst gesendet.** Alle Verarbeitung – Audio-Aufnahme, Spracherkennung, LLM-Inferenz und TTS – läuft vollständig auf der eigenen Hardware.',
        items: [
          '**Mit Wireshark prüfen:** Lassen Sie Wireshark während eines Gesprächs auf der Netzwerkschnittstelle mitlaufen. Es sollte weder Audio noch Transkript den Rechner verlassen; Update-Prüfungen können weiterhin auftauchen, sofern Sie sie nicht blockieren. Prüfen Sie außerdem, dass Ollama nur auf localhost lauscht (Standard), besonders bei einem Rechner mit öffentlicher IP.',
          '**Kein Audio gespeichert:** Weder whisper.cpp noch faster-whisper schreiben standardmäßig Audiodateien – sie verarbeiten im Arbeitsspeicher. Der Python-Orchestrator in diesem Leitfaden schreibt eine temporäre WAV-Datei für whisper.cpp, die nach der Transkription gelöscht wird.',
          '**Keine Gesprächshistorie gespeichert:** Die Gesprächshistorie im Beispielskript liegt nur im Arbeitsspeicher und wird beim Neustart zurückgesetzt. Für persistente Historie eine explizite Speicherung mit lokaler Datenbank und Verschlüsselung im Ruhezustand implementieren.',
          '**DSGVO-Konformität:** Da die Inferenz lokal läuft, braucht ein rein interner lokaler Sprachassistent für die Inferenzebene möglicherweise keinen Auftragsverarbeitungsvertrag nach Art. 28 DSGVO; das hängt von Ihrem Setup ab und ist keine Rechtsberatung. Ob Ihr Betrieb DSGVO-konform ist, hängt weiterhin von Rechtsgrundlage, technischen und organisatorischen Maßnahmen und Zweck ab. Bei Zweifeln den Datenschutzbeauftragten fragen.',
          '**Netzwerkisolierung:** Für maximalen Datenschutz eine Firewall-Regel hinzufügen, die ausgehenden Datenverkehr vom Assistenten-Prozess blockiert. Ollama und whisper.cpp funktionieren normal – sie benötigen nach dem Modell-Download keinen Netzwerkzugriff.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann ich einen lokalen Sprachassistenten für die Smart-Home-Steuerung verwenden?',
            a: 'Ja, wenn das Smart-Home-System über eine lokale API verfügt. Home Assistant (HASS) bietet hervorragende lokale Integration – die HASS REST API kann nach der LLM-Interpretation des Befehls aus dem Orchestrator aufgerufen werden. Das LLM fungiert als Intent-Parser: „Wohnzimmerlicht einschalten" → strukturiertes JSON → HASS API-Aufruf. Proprietäre Smart-Home-Systeme (Ring, Nest, Philips Hue Cloud) ohne lokale API-Unterstützung lassen sich ohne Internet nicht lokal integrieren.',
          },
          {
            q: 'Wie viele Sprachen unterstützt der lokale Sprachassistent?',
            a: 'Whisper unterstützt 99 Sprachen für die Spracherkennung, Piper hat Stimmen für mehr als 40 Sprachen. Meist begrenzt das LLM: Meta nennt für Llama 3.1 Englisch, Deutsch, Französisch, Italienisch, Portugiesisch, Hindi, Spanisch und Thai als unterstützte Sprachen. Für andere Sprachen ein Modell wählen, dessen Modellkarte sie nennt, und prüfen, ob Piper eine passende Stimme hat.',
          },
          {
            q: 'Was ist die Mindesthardware für eine Latenz unter 2 Sekunden?',
            a: 'Ein Mac mini M6 (16 GB, 1.049 €) oder ein Desktop mit NVIDIA RTX 3060 12 GB (gebrauchte Karte 310–350 $) erreicht typischerweise 1–2 Sekunden. Sinnvoll sind mindestens 8 GB GPU-VRAM oder gemeinsamer Speicher für Llama 3.1 8B mit Q4 sowie Metal- oder CUDA-Beschleunigung für Whisper. Ein 16-GB-Mini-PC ohne GPU (439 $) braucht typischerweise 3–5 Sekunden – nutzbar, aber spürbar langsamer.',
          },
          {
            q: 'Funktioniert die Whisper + LLM + Piper Pipeline unter Windows?',
            a: 'Ja. whisper.cpp lässt sich mit CMake und Visual Studio bauen, Ollama läuft nativ unter Windows 10/11, und Piper wird mit pip installiert. Der Python-Orchestrator nutzt sounddevice für die Aufnahme. Wer nichts kompilieren möchte und eine NVIDIA-GPU hat, nimmt faster-whisper (pip install). Im Skript muss WHISPER_BIN auf whisper-cli.exe zeigen; ein Visual-Studio-Build legt die Datei meist in build\\bin\\Release ab.',
          },
          {
            q: 'Wie füge ich dem lokalen Sprachassistenten Websuche hinzu?',
            a: 'Geben Sie dem Orchestrator ein Suchwerkzeug und fügen Sie die Treffer in den LLM-Prompt ein. Eine selbst gehostete SearXNG-Instanz ist eine verbreitete Wahl; die Suchanfragen verlassen dann Ihr Netz, anders als der Rest der Pipeline. Für eigene Dokumente eignet sich ein lokales RAG-System wie AnythingLLM oder PrivateGPT. Die Suche erhöht die Latenz.',
          },
          {
            q: 'Muss ich bei der Verwendung eines lokalen Sprachassistenten die DSGVO beachten?',
            a: 'Bei rein internem Gebrauch auf eigener Hardware ohne Weitergabe an Dritte entfällt auf der Inferenzebene die Weitergabe personenbezogener Daten an Dritte; je nach Setup kann ein Auftragsverarbeitungsvertrag nach Art. 28 DSGVO dafür entbehrlich sein. Ob Ihr Betrieb DSGVO-konform ist, hängt dennoch von Rechtsgrundlage, technischen und organisatorischen Maßnahmen und Zweck ab. Wird der Assistent für Dritte betrieben (z. B. im Unternehmen für Mitarbeitende), gelten die Informationspflichten nach Art. 13/14. Dies ist keine Rechtsberatung; bei Zweifeln den Datenschutzbeauftragten fragen.',
          },
          {
            q: 'Was ist der Unterschied zwischen Whisper und Piper?',
            a: 'Sie erledigen entgegengesetzte Aufgaben und sind keine Alternativen. Whisper ist Spracherkennung: Es wandelt Ihre Stimme in Text um. Piper ist Sprachsynthese: Es macht aus der Antwort des LLMs Audio. Ein Sprachassistent braucht beide, mit dem LLM dazwischen.',
          },
          {
            q: 'Welches Modell eignet sich für lokale Spracherkennung auf Deutsch?',
            a: 'Beginnen Sie mit Whisper small über whisper.cpp und wechseln Sie zu large-v3-turbo, wenn das Transkript bei Deutsch oder Dialektfärbung zu viele Fehler enthält. Weitere offene Modelle, die lokal laufen, sind [Voxtral Mini 3B](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) (Mistral, Apache 2.0, inklusive Deutsch) und [Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) (NVIDIA, CC BY 4.0, europäische Sprachen). PromptQuorum hat diese beiden in dieser Pipeline nicht getestet.',
          },
          {
            q: 'Geht ein lokaler Sprachassistent auch ohne Programmieren oder GPU?',
            a: 'Ja, wenn es vor allem um Smart-Home-Steuerung geht. [Home Assistant](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) bietet eine lokale Assist-Pipeline mit Piper und wahlweise Speech-to-Phrase (fester Befehlssatz) oder Whisper. Laut Dokumentation braucht Whisper auf einem Raspberry Pi 4 etwa 8 Sekunden pro Befehl, auf einem Intel NUC unter einer Sekunde. Auch die Python-Pipeline dieses Leitfadens läuft ohne GPU, nur langsamer.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[whisper.cpp (GitHub)](https://github.com/ggml-org/whisper.cpp) — Quellcode, CMake-Build, Modelle, VAD und whisper-stream.',
          '[Ollama Library](https://ollama.com/library) — Modell-Tags und Downloadgrößen.',
          '[Piper (OHF-Voice/piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — Aktuelle Piper-Entwicklung (GPL-3.0), Stimmen und CLI.',
          '[openWakeWord (GitHub)](https://github.com/dscripka/openWakeWord) — Code, Lizenz der vortrainierten Modelle, eigenes Training.',
          '[Porcupine (GitHub)](https://github.com/Picovoice/porcupine) — Wake-Word-SDK.',
          '[Home Assistant Community: Porcupine Free Tier](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382) — Mitteilung zum Ende der kostenlosen Picovoice-Stufe.',
          '[Home Assistant: Local Assist pipeline](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Einrichtung der Pipeline mit Speech-to-Phrase und Whisper.',
          '[coqui-tts (idiap, GitHub)](https://github.com/idiap/coqui-ai-TTS) — Gepflegter Fork von Coqui TTS.',
          '[Voxtral Mini 3B (Hugging Face)](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) — Modellkarte.',
          '[Parakeet TDT 0.6B v3 (Hugging Face)](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) — Modellkarte.',
          '[Apple: Mac mini](https://www.apple.com/de/shop/buy-mac/mac-mini) — Listenpreis, 13. Dezember 2026.',
          '[Raspberry Pi 5: BerryBase](https://www.berrybase.de/raspberry-pi-5-8gb-ram) — Preis der 8-GB-Platine, 13. Dezember 2026.',
          '[Beelink](https://www.bee-link.com) — Listenpreis Beelink EQR5 16 GB, 13. Dezember 2026.',
          '[InsiderLLM: used GPU guide](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) — Verkaufspreise gebrauchter RTX 3060, 17.–26. November 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Lokale Spracherkennung 2026: Whisper.cpp vs. faster-whisper](/de/power-local-llm/local-whisper-stt-comparison) — Detailanalyse der STT-Schicht dieser Pipeline.',
          '[Lokale TTS und Voice-Cloning 2026: Piper vs. Coqui vs. XTTS v2](/de/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — Detailanalyse der TTS-Schicht und Voice-Cloning-Optionen.',
          '[Lokale multimodale KI-Pipeline 2026](/de/power-local-llm/local-multimodal-pipeline-voice-vision-text) — Sprachpipeline um Vision-Modell-Unterstützung erweitern.',
          '[Ollama installieren](/de/local-llms/how-to-install-ollama) — Ollama-Installation und Modellverwaltung.',
          '[Lokale LLM-Hardware-Anleitung](/de/local-llms/local-llm-hardware-guide) — Hardware-Auswahl für die vollständige Sprach- und LLM-Pipeline.',
          '[Lokalen Sprachassistenten auf dem Smartphone bauen](/de/power-local-llm/voice-assistant-local-mobile-offline) — Die mobile Version dieses Leitfadens (iPhone und Android).',
        ],
      },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: 'Construire un assistant vocal entièrement hors ligne en 2026 : Whisper + LLM + Piper (guide étape par étape)',
    seoTitle: 'Assistant vocal local 2026 : Whisper + LLM + Piper',
    intro:
      'Un assistant vocal entièrement hors ligne en 2026 combine trois composants : whisper.cpp pour la reconnaissance vocale, un LLM local (Llama 3.1 8B, Ministral 3 8B ou Phi-4-mini via Ollama) pour le raisonnement et Piper TTS pour la synthèse vocale. La latence de bout en bout sur un PC avec GPU est en général de 1 à 2 secondes. Sur un Mac mini M6, elle est en général inférieure à 1,5 seconde. Sur un Raspberry Pi 5, elle est d\'environ 5 à 8 secondes : utilisable pour des requêtes mains libres, pas pour une conversation. Ce guide détaille chaque couche, avec des tableaux matériels, le code de l\'orchestrateur Python, le mot d\'activation et l\'optimisation de la latence.',
    metaDescription:
      'Construire un assistant vocal hors ligne en 2026 avec whisper.cpp pour la STT, Ollama + Llama 3.1 8B pour le raisonnement et Piper TTS pour la synthèse vocale. Guide étape par étape avec exigences matérielles, code Python, mot de déclenchement et optimisation de la latence.',
    heroImage: '/images/build-local-voice-assistant-2026-hardware-tiers-hero-fr.webp',
    twitterDescription:
      'Assistant vocal DIY hors ligne 2026 : Whisper STT + LLM local + Piper TTS. Pas de cloud, pas d\'abonnement. Guide complet avec spécifications matérielles, code Python et mot de déclenchement.',
    readTime: '14 min de lecture',
    leadAnswerBlock:
      '**Un assistant vocal hors ligne complet nécessite trois composants : whisper.cpp pour la reconnaissance vocale, un LLM local via Ollama pour le raisonnement et Piper TTS pour la synthèse vocale.** Un orchestrateur Python les relie : il enregistre l\'audio, le transcrit, envoie le texte au LLM puis convertit la réponse en parole. Sur un PC avec une RTX 3060 12 Go, la latence est en général de 1 à 2 secondes avec Llama 3.1 8B et Whisper small. Sur un Mac mini M6 (16 Go), elle est en général de 1 à 1,5 seconde. Sur un Raspberry Pi 5 (8 Go), elle est d\'environ 5 à 8 secondes avec Phi-4-mini 3.8B, avec un peu de patience. Un détecteur de mot d\'activation comme openWakeWord garde l\'assistant à l\'écoute sans faire tourner Whisper en continu.',
    quickAnswerTop: {
      fr: {
        question: 'Comment construire un assistant vocal entièrement hors ligne en 2026 ?',
        answer:
          'Assemblez trois composants : whisper.cpp (reconnaissance vocale), un LLM local via Ollama (raisonnement) et Piper TTS (synthèse vocale). Un orchestrateur Python les relie : micro → Whisper → texte → LLM Ollama → réponse → Piper → haut-parleur. Un détecteur de mot d\'activation évite de faire tourner Whisper en continu. Prévoyez 8 à 16 Go de RAM (PC) ou au moins 8 Go de VRAM. Prix au 13 décembre 2026 : Raspberry Pi 5 8 Go 175 $ (carte seule, prix officiel US), mini PC 16 Go 439 $ (prix US), RTX 3060 12 Go d\'occasion 310–350 $ (carte seule, ventes aux États-Unis du 17 au 26 novembre 2026), Mac mini M6 16 Go 1 049 €.',
        bullets: [
          'Couche 1 — STT : whisper.cpp (multiplateforme, Metal sur Mac) ou faster-whisper (GPU NVIDIA).',
          'Couche 2 — LLM : Ollama + Llama 3.1 8B (PC de bureau), Phi-4-mini (Pi/portable) ou Ministral 3 8B (GPU).',
          'Couche 3 — TTS : Piper (rapide, CPU, tout matériel), coqui-tts (plus lourd, GPU conseillé).',
          'Liaison : orchestrateur Python — capture audio → STT → LLM → TTS → lecture.',
          'Mot d\'activation : openWakeWord (code Apache 2.0 ; modèles pré-entraînés CC BY-NC-SA 4.0, non commercial). Porcupine (Picovoice) est commercial ; son offre gratuite a pris fin le 30 juin 2026.',
          'Latence : 1–2 s sur GPU de bureau / Mac M6. 5–8 s sur Raspberry Pi 5.',
          'Prix : Raspberry Pi 5 175 $, mini PC 439 $, RTX 3060 d\'occasion 310–350 $ (carte seule), Mac mini M6 1 049 €.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Faits rapides', anchor: '#quick-facts' },
      { label: 'Pourquoi construire un assistant vocal local ?', anchor: '#why-build' },
      { label: 'L\'architecture en trois couches', anchor: '#architecture' },
      { label: 'Configuration matérielle', anchor: '#hardware' },
      { label: 'Étape 1 : Configurer la reconnaissance vocale', anchor: '#step1-stt' },
      { label: 'Étape 2 : Configurer le LLM local', anchor: '#step2-llm' },
      { label: 'Étape 3 : Configurer la synthèse vocale', anchor: '#step3-tts' },
      { label: 'Étape 4 : Connecter le pipeline', anchor: '#step4-pipeline' },
      { label: 'Étape 5 : Détection du mot de déclenchement', anchor: '#step5-wake-word' },
      { label: 'Optimisation de la latence', anchor: '#latency' },
      { label: 'Confidentialité et sécurité', anchor: '#privacy' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'Lectures connexes', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        title: 'Points clés',
        items: [
          '**Le pipeline est : whisper.cpp → Ollama LLM → Piper TTS, orchestré par un script Python.** whisper.cpp, Ollama et Piper sont des logiciels open-source qui fonctionnent hors ligne une fois installés ; les poids du LLM suivent leur propre licence (par exemple la licence communautaire Llama 3.1, MIT pour Phi-4).',
          '**Latence de bout en bout sur GPU de bureau (RTX 3060 12 Go) : généralement 1 à 2 secondes.** Une latence de cet ordre paraît généralement naturelle en interaction vocale ; PromptQuorum ne l\'a pas comparée à Alexa ni à Google Assistant. Utilisez Whisper small et Llama 3.1 8B pour ce résultat.',
          '**Raspberry Pi 5 (8 Go) est viable mais lent.** Avec Phi-4-mini 3.8B et Whisper base, la latence est d\'environ 5 à 8 secondes. Utilisable pour des requêtes mains libres, pas pour une conversation fluide.',
          '**Le Mac mini M6 (16 Go, 1 049 €) est la voie clé en main la plus simple vers une faible latence.** Ollama et whisper.cpp y tournent avec l\'accélération Metal sur la mémoire unifiée, pour une latence typique d\'environ 1 à 1,5 seconde avec Llama 3.1 8B. Si vous avez déjà un PC, une RTX 3060 12 Go d\'occasion coûte moins cher. Ce sont des valeurs indicatives ; PromptQuorum n\'a pas testé ce pipeline sur le M6.',
          '**Ajoutez un mot d\'activation pour éviter de faire tourner Whisper en continu.** openWakeWord (code Apache 2.0, modèles pré-entraînés CC BY-NC-SA 4.0 non commerciaux, mots personnalisés) est une option open source répandue ; vérifiez la licence avant un usage commercial. Picovoice a mis fin à l\'offre gratuite de Porcupine le 30 juin 2026 : il faut désormais un accord commercial.',
          '**Les hallucinations de Whisper sur le silence sont un problème fréquent.** Whisper peut transcrire un silence en mots de remplissage ou en phrases parasites. Utilisez une détection d\'activité vocale (whisper.cpp `--vad`) ou un seuil d\'énergie avant la transcription.',
          '**L\'inférence s\'exécute en local ; ce setup n\'envoie par défaut ni audio ni texte à un service cloud.** Ollama peut tout de même vérifier les mises à jour, Porcupine (si utilisé) valide sa clé en ligne, et les modèles sont téléchargés à l\'installation, sauf si vous bloquez le trafic sortant. Vérifiez avec Wireshark après l\'assemblage. Le traitement local écarte la question du transfert à un tiers et du sous-traitant pour la couche d\'inférence ; la conformité RGPD de votre exploitation dépend toujours de la base légale, des mesures techniques et organisationnelles et de la finalité. Ceci ne constitue pas un conseil juridique.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits rapides',
        items: [
          '**Couche STT :** whisper.cpp (optimal pour Apple Silicon et embarqué), faster-whisper (optimal pour les pipelines Python GPU NVIDIA).',
          '**Couche LLM :** Ollama avec Llama 3.1 8B (4,9 Go), Ministral 3 8B (6,0 Go) ou Phi-4-mini 3.8B (2,5 Go) pour le petit matériel.',
          '**Couche TTS :** Piper (rapide, sur CPU, y compris Raspberry Pi), coqui-tts (fork maintenu de Coqui, plus lourd).',
          '**Mot d\'activation :** openWakeWord (code Apache 2.0, modèles non commerciaux, hors ligne), Porcupine (commercial).',
          '**Matériel minimum :** Raspberry Pi 5 avec 8 Go de RAM (175 $, carte seule) pour 5 à 8 secondes de latence.',
          '**Matériel recommandé :** Mac mini M6 16 Go (1 049 €) ou PC avec RTX 3060 12 Go d\'occasion (310–350 $ la carte) pour 1 à 2 secondes.',
          '**Langues :** Whisper reconnaît 99 langues. Piper propose des voix dans plus de 40 langues. Les performances du LLM varient selon la langue.',
        ],
      },
      whyBuild: {
        id: 'why-build',
        title: 'Pourquoi construire un assistant vocal local ?',
        content:
          'Alexa, Siri et Google Assistant acheminent la plupart des requêtes vocales via des serveurs cloud (consultez la documentation de confidentialité actuelle de chaque fournisseur). Un assistant vocal local traite tout sur votre propre matériel.',
        items: [
          '**Confidentialité :** Par défaut, aucun audio ne quitte votre réseau. Aucun historique de conversation sur des serveurs tiers. Essentiel pour les professionnels de santé, avocats, journalistes et toute personne traitant des données sensibles.',
          '**Coût :** les logiciels de cette pile ne demandent aucun abonnement. Vous payez le matériel une fois, puis l\'électricité.',
          '**Personnalisation :** Choisissez votre mot de déclenchement, la personnalité, le prompt système et les fonctionnalités. Connectez des systèmes domotiques locaux, intégrez des API locales.',
          '**Fonctionnement hors ligne :** Fonctionne sans internet. Panne de courant (avec onduleur) + panne internet : votre assistant local continue de fonctionner.',
          '**Ce que vous perdez :** Recherche web, intégration domotique avec les clouds propriétaires, synchronisation d\'agenda cloud, et les années d\'optimisation RLHF qui rendent Alexa/Siri fluides pour les cas limites.',
          '**Intégration domotique :** Connectez votre assistant vocal local directement à Home Assistant pour contrôler les lumières, thermostats et capteurs par la voix — l\'inférence s\'exécute hors ligne. Voir [assistant vocal local pour smart home →](/fr/smart-home/local-voice-assistant-smart-home) pour le guide complet Piper + Whisper + Home Assistant.',
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'L\'architecture en trois couches',
        content:
          '**L\'assistant vocal hors ligne repose sur trois couches indépendantes connectées par un orchestrateur Python.**',
        image: '/images/build-local-voice-assistant-2026-pipeline-architecture-fr.svg',
        imageCaption:
          'Pipeline de l\'assistant vocal hors ligne : whisper.cpp pour la reconnaissance vocale, Ollama avec Llama 3.1 8B pour le raisonnement, et Piper TTS pour la synthèse vocale, reliés par un orchestrateur Python avec un détecteur de mot de réveil optionnel (OpenWakeWord ou Porcupine).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Micro → whisper.cpp (STT) → LLM Ollama → Piper TTS → haut-parleur : trois composants indépendants reliés par un court orchestrateur Python.',
          },
          {
            type: 'plain-terms',
            text: 'Imaginez un relais téléphonique : vous parlez, Whisper l\'écrit, le LLM formule une réponse et l\'écrit, Piper la lit à voix haute. Chaque étape est un programme distinct ; Python fait passer le texte entre eux.',
          },
        ],
        items: [
          '**Couche 1 — STT :** whisper.cpp ou faster-whisper. Convertit l\'audio du microphone en texte. Fonctionne hors ligne, sans réseau.',
          '**Couche 2 — LLM :** Ollama avec Llama 3.1 8B, Ministral 3 8B ou Phi-4-mini. Il reçoit le texte transcrit, l\'historique et le prompt système puis génère une réponse. Fonctionne hors ligne.',
          '**Couche 3 — TTS :** Piper ou Coqui TTS. Convertit le texte de réponse en audio et le diffuse via le haut-parleur. Fonctionne hors ligne.',
          '**Orchestrateur :** Un script Python qui relie les trois : capture audio → STT → transcript → LLM → réponse → TTS → audio diffusé.',
          '**Mot de déclenchement optionnel :** Un détecteur léger en permanence (OpenWakeWord, Porcupine) qui ne lance le pipeline complet que lorsque la phrase d\'activation est détectée.',
        ],
      },
      hardware: {
        id: 'hardware',
        title: 'Configuration matérielle',
        content:
          'Quatre niveaux de matériel, du moins au plus performant. Tous font tourner la pile Whisper + LLM + Piper complète. Les latences sont des valeurs indicatives par classe de matériel, non mesurées par PromptQuorum. Date des prix : 13 décembre 2026 (RTX 3060 d\'occasion : ventes aux États-Unis du 17 au 26 novembre 2026).',
        columns: ['Configuration', 'Modèle STT', 'Modèle LLM', 'TTS', 'Prix du matériel', 'Latence totale'],
        rows: [
          {
            'Configuration': 'Raspberry Pi 5 (8 Go)',
            'Modèle STT': 'Whisper base (CPU)',
            'Modèle LLM': 'Phi-4-mini 3.8B Q4',
            'TTS': 'Piper (CPU)',
            'Prix du matériel': '175 $ (carte seule)',
            'Latence totale': '5–8 s',
          },
          {
            'Configuration': 'Mini PC (16 Go RAM)',
            'Modèle STT': 'Whisper small (CPU)',
            'Modèle LLM': 'Llama 3.1 8B Q4 (CPU)',
            'TTS': 'Piper (CPU)',
            'Prix du matériel': '439 $ (Beelink EQR5)',
            'Latence totale': '3–5 s',
          },
          {
            'Configuration': 'PC de bureau (RTX 3060 12 Go)',
            'Modèle STT': 'Whisper small (GPU)',
            'Modèle LLM': 'Llama 3.1 8B Q4 (GPU)',
            'TTS': 'Piper ou Coqui (CPU/GPU)',
            'Prix du matériel': '310–350 $ (GPU d\'occasion)',
            'Latence totale': '1–2 s',
          },
          {
            'Configuration': 'Mac mini M6 (16 Go)',
            'Modèle STT': 'Whisper small (Metal)',
            'Modèle LLM': 'Llama 3.1 8B (Metal)',
            'TTS': 'Piper (CPU)',
            'Prix du matériel': '1 049 € (16 Go)',
            'Latence totale': '1–1,5 s',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Le Mac mini M6 est une machine complète qui devrait descendre sous 2 secondes de latence sans carte graphique ni pilotes NVIDIA. Il a un ventilateur et fait tourner Whisper et Ollama sur la même mémoire unifiée. Le prix du niveau PC ne couvre que la carte graphique d\'occasion, pas l\'ordinateur.',
          },
        ],
      },
      step1STT: {
        id: 'step1-stt',
        title: 'Étape 1 : Configurer la reconnaissance vocale',
        content:
          'Installez whisper.cpp pour Apple Silicon et le matériel embarqué ; installez faster-whisper pour les setups GPU NVIDIA.',
        items: [
          '**Installer whisper.cpp :** `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`',
          '**Télécharger le modèle :** `sh ./models/download-ggml-model.sh small` (466 Mio sur le disque, environ 852 Mo en mémoire)',
          '**Tester la transcription :** `./build/bin/whisper-cli -m models/ggml-small.bin -f samples/jfk.wav` doit afficher la phrase prononcée.',
          '**Accélération sur Mac :** Apple Silicon utilise Metal par défaut. Pour Core ML, lancez `bash ./models/generate-coreml-model.sh small` puis compilez avec `cmake -B build -DWHISPER_COREML=1`.',
          '**Choix du modèle Whisper :** base pour Raspberry Pi (environ 388 Mo), small comme compromis (environ 852 Mo), large-v3 pour la précision maximale (environ 3,9 Go) ou large-v3-turbo (1,5 Gio à télécharger) pour un grand modèle plus rapide.',
          '**Gérer le silence :** activez la détection d\'activité vocale avec `--vad --vad-model <model>` (Silero VAD) pour éviter que les silences soient transcrits en texte inventé.',
          '**Tester avec un enregistrement de 10 secondes :** enregistrez une phrase test en WAV 16 bits et vérifiez la transcription, avec bruit ambiant et à voix basse.',
        ],
      },
      step2LLM: {
        id: 'step2-llm',
        title: 'Étape 2 : Configurer le LLM local',
        content:
          'Installez Ollama et téléchargez le modèle LLM. Configurez un prompt système adapté — réponses courtes, pas de markdown, personnalité appropriée.',
        items: [
          '**Installer Ollama :** à télécharger sur ollama.com. Disponible pour macOS, Linux et Windows.',
          '**Télécharger un modèle :** `ollama pull llama3.1:8b` (recommandé), `ollama pull ministral-3:8b` ou `ollama pull phi4-mini` (2,5 Go, petit matériel). Des petits modèles plus récents comme Qwen3.5 ou Gemma 4 sont interchangeables ; PromptQuorum ne les a pas testés dans ce pipeline.',
          '**Tester :** `ollama run llama3.1:8b "What is the capital of France?"` — vérifiez la précision et la rapidité.',
          '**Prompt système pour la voix :** « You are a helpful voice assistant. Keep responses concise — 1–3 sentences maximum. Never use bullet points, markdown, or formatting. Speak naturally as if in conversation. »',
          '**Température :** réglez `temperature` entre 0,3 et 0,5 dans les `options` de l\'API pour des réponses vocales plus prévisibles.',
          '**Longueur maximale :** limitez les réponses avec l\'option `num_predict` (par exemple 150) ; les longues réponses demandent plus de temps de synthèse et sonnent peu naturelles.',
        ],
      },
      step3TTS: {
        id: 'step3-tts',
        title: 'Étape 3 : Configurer la synthèse vocale',
        content:
          'Installez Piper pour tous les niveaux de matériel. Il tourne sur CPU, y compris sur Raspberry Pi, sans GPU. Le développement est passé du dépôt archivé rhasspy/piper à OHF-Voice/piper1-gpl (GPL-3.0).',
        items: [
          '**Installer Piper :** `pip install piper-tts`',
          '**Télécharger une voix :** `python3 -m piper_tts.download_voices fr_FR-siwis-medium --data-dir voices` (le script ci-dessous utilise `en_US-lessac-medium` ; les licences des voix diffèrent).',
          '**Tester :** `python3 -m piper_tts -m voices/fr_FR-siwis-medium.onnx -f test.wav -- "Bonjour, comment puis-je vous aider ?"` puis écoutez test.wav.',
          '**Sortie audio :** Piper écrit en WAV ou en PCM brut. Lecture avec `aplay` (Linux), `afplay` (Mac) ou la bibliothèque Python `sounddevice`.',
          '**Autres voix :** coqui-tts, le fork maintenu de Coqui TTS. Installez PyTorch, puis `pip install coqui-tts` et `tts --model_name tts_models/en/vctk/vits --speaker_idx p225 --text "Hello" --out_path test.wav`. Il est plus lourd que Piper.',
          '**Sélection de la voix :** Choisissez une voix de qualité moyenne — plus rapide et la différence est négligeable via un haut-parleur.',
        ],
      },
      step4Pipeline: {
        id: 'step4-pipeline',
        title: 'Étape 4 : Connecter le pipeline',
        content:
          'Un orchestrateur Python connecte STT → LLM → TTS. Le script capture l\'audio du microphone, le transcrit avec Whisper, envoie la transcription à Ollama, convertit la réponse en parole avec Piper et la diffuse. Installez d’abord les paquets Python importés par le script : `pip install sounddevice soundfile numpy requests`.',
        codeBlock: `#!/usr/bin/env python3
"""Minimal offline voice assistant: Whisper STT + Ollama LLM + Piper TTS."""

import os
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

SAMPLE_RATE = 16000
RECORD_SECONDS = 5
OLLAMA_URL = "http://localhost:11434/api/chat"
# Windows (Visual Studio build): usually ./whisper.cpp/build/bin/Release/whisper-cli.exe
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"
PIPER_VOICE = "voices/en_US-lessac-medium.onnx"
SYSTEM_PROMPT = (
    "You are a helpful voice assistant. Keep responses to 1-3 sentences. "
    "Never use markdown, bullet points, or formatting. Speak naturally."
)

conversation_history = []

def record_audio(seconds: int = RECORD_SECONDS) -> np.ndarray:
    print("Listening...")
    audio = sd.rec(int(seconds * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
    sd.wait()
    return audio

def transcribe(audio: np.ndarray) -> str:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    # Use the file only after it is closed (required on Windows)
    sf.write(path, audio, SAMPLE_RATE)
    result = subprocess.run(
        [WHISPER_BIN, "-m", WHISPER_MODEL, "-f", path, "--no-timestamps", "--no-prints"],
        capture_output=True, encoding="utf-8", check=True
    )
    os.remove(path)
    return result.stdout.strip()

def ask_llm(text: str) -> str:
    conversation_history.append({"role": "user", "content": text})
    response = requests.post(OLLAMA_URL, json={
        "model": "llama3.1:8b",
        "messages": [{"role": "system", "content": SYSTEM_PROMPT}] + conversation_history,
        "options": {"temperature": 0.4, "num_predict": 150},
        "keep_alive": -1,
        "stream": False,
    }, timeout=120)
    response.raise_for_status()
    reply = response.json()["message"]["content"]
    conversation_history.append({"role": "assistant", "content": reply})
    return reply

def speak(text: str) -> None:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    subprocess.run(
        [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", path, "--", text],
        check=True
    )
    data, sr = sf.read(path)
    sd.play(data, sr)
    sd.wait()
    os.remove(path)

def main():
    print("Voice assistant ready. Press Ctrl+C to stop.")
    while True:
        audio = record_audio()
        transcript = transcribe(audio)
        if not transcript or len(transcript) < 3:
            continue
        print(f"You: {transcript}")
        response = ask_llm(transcript)
        print(f"Assistant: {response}")
        speak(response)

if __name__ == "__main__":
    main()`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'note',
            text: 'Ce pipeline volontairement minimal enregistre des séquences de durée fixe. En production, utilisez la détection d\'activité vocale (VAD) pour enregistrer jusqu\'à la fin de la phrase. faster-whisper intègre Silero VAD ; whisper.cpp propose l\'exemple whisper-stream et l\'option --vad.',
          },
        ],
      },
      step5WakeWord: {
        id: 'step5-wake-word',
        title: 'Étape 5 : Détection du mot de déclenchement',
        content:
          '**Un détecteur de mot de déclenchement fait tourner un modèle léger en permanence et ne lance le pipeline complet que lorsque la phrase choisie est détectée.** Sans lui, Whisper tourne en continu — consommant plus de CPU/GPU et générant plus de faux positifs.',
        items: [
          '**openWakeWord (code : Apache 2.0 ; modèles pré-entraînés : CC BY-NC-SA 4.0, non commercial) :** les modèles pré-entraînés sont réservés à un usage non commercial ; vérifiez la licence dans le [dépôt openWakeWord](https://github.com/dscripka/openWakeWord) avant tout usage commercial. Il tourne sur CPU et inclut un modèle « hey jarvis » (anglais). Installez avec `pip install openwakeword`, puis téléchargez les modèles une fois avec `openwakeword.utils.download_models()`.',
          '**Porcupine (Picovoice) :** moteur propriétaire avec des mots intégrés comme « jarvis ». Picovoice a mis fin à l\'offre gratuite le 30 juin 2026 et désactivé les AccessKeys associées ([signalé dans la communauté Home Assistant](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382)). Vérifiez les conditions commerciales actuelles.',
          '**Schéma d\'intégration :** Faites tourner le détecteur en boucle. À la détection, jouez un son « ding », déclenchez le pipeline pour une requête, puis revenez à l\'écoute.',
          '**Charge permanente :** selon le projet openWakeWord, un seul cœur de Raspberry Pi 3 exécute 15 à 20 modèles en temps réel ; un mot d\'activation pèse donc peu sur un Pi 5.',
          '**Mots d\'activation personnalisés (openWakeWord) :** le projet fournit un notebook Google Colab qui entraîne un modèle à partir de voix de synthèse en moins d\'une heure ; les résultats peuvent être faibles dans certains environnements, testez chez vous.',
        ],
      },
      latencyOptimization: {
        id: 'latency',
        title: 'Optimisation de la latence',
        content:
          '**L\'objectif de 1 à 2 secondes est atteignable sur du matériel de bureau avec les bons réglages.** La latence se décompose sur les trois couches :',
        image: '/images/build-local-voice-assistant-2026-latency-by-hardware-fr.svg',
        imageCaption:
          'Latence de bout en bout de l\'assistant vocal par niveau matériel : Raspberry Pi 5 (8 Go) à 5–8 s, Mini PC (16 Go RAM) à 3–5 s, bureau avec RTX 3060 12 Go à 1–2 s, et Mac mini M6 (16 Go) à 1–1,5 s, la valeur la plus basse de ces niveaux.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Le STT ajoute 0,2–0,5 s, le premier token du LLM ajoute 0,5–1,5 s, le TTS ajoute 0,1–0,3 s — total 1 à 2 secondes sur GPU de bureau.',
          },
          {
            type: 'plain-terms',
            text: 'Le LLM est le principal goulot d\'étranglement. L\'optimisation la plus efficace : démarrer le TTS en streaming pendant que le LLM génère ses tokens — l\'utilisateur entend la réponse avant que le LLM ait fini.',
          },
        ],
        items: [
          '**Optimisation STT (~0,2–0,5 s) :** Utilisez Whisper small plutôt que large-v3. Utilisez la VAD pour couper le silence avant de passer l\'audio à Whisper.',
          '**Optimisation du LLM (environ 0,5–1,5 s avant le premier token) :** chargez le modèle avant la première question et gardez-le en mémoire (`keep_alive: -1` ; par défaut Ollama décharge un modèle inactif après quelques minutes). Utilisez une quantification Q4 et limitez les réponses avec `num_predict` 100–150.',
          '**Streaming LLM → TTS :** Streamez la sortie du LLM token par token. Lancez le TTS à chaque phrase complète. Réduit la latence perçue de 0,3 à 0,7 s.',
          '**Optimisation du TTS (environ 0,1–0,3 s) :** gardez Piper chargé (serveur web ou API Python) au lieu de le relancer à chaque phrase. `--output-raw` diffuse l\'audio pendant sa génération.',
          '**Gardez les modèles en mémoire :** réglez `keep_alive` dans Ollama et laissez Whisper tourner en processus permanent. Évitez de recharger les modèles entre deux requêtes.',
          '**Latence visée par niveau :** Pi 5 : 5–8 s (usage non conversationnel). Mini PC CPU : 3–5 s (limite). GPU de bureau : 1–2 s (naturel). Mac M6 : 1–1,5 s (excellent).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et sécurité',
        content:
          '**Dans un assistant vocal local correctement configuré, l\'inférence s\'exécute sur votre matériel et aucun audio ni texte n\'est envoyé par défaut à un service cloud.** Tout le traitement — capture audio, reconnaissance vocale, inférence LLM et TTS — s\'exécute entièrement sur votre matériel.',
        items: [
          '**Vérifiez avec Wireshark :** observez l\'interface réseau pendant une conversation. Aucun audio ni transcription ne doit sortir de la machine ; des vérifications de mise à jour peuvent apparaître sauf si vous les bloquez. Vérifiez aussi qu\'Ollama n\'écoute que sur localhost (réglage par défaut), surtout avec une IP publique.',
          '**Aucun audio stocké :** Ni whisper.cpp ni faster-whisper n\'écrivent de fichiers audio par défaut. L\'orchestrateur écrit un fichier WAV temporaire supprimé après la transcription.',
          '**Aucun historique stocké :** L\'historique dans le script d\'exemple est en mémoire uniquement. Pour un historique persistant, implémentez un stockage local avec chiffrement au repos.',
          '**Conformité RGPD :** Comme l\'inférence s\'exécute en local, un assistant vocal local purement interne peut ne pas nécessiter de contrat de sous-traitance pour la couche d\'inférence ; cela dépend de votre configuration et ne constitue pas un conseil juridique. La conformité RGPD de votre exploitation dépend toujours de la base légale, des mesures techniques et organisationnelles et de la finalité.',
          '**Isolation réseau :** Ajoutez une règle de pare-feu bloquant le trafic sortant du processus assistant pour une confidentialité maximale. Ollama et whisper.cpp fonctionneront normalement après le téléchargement des modèles.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Puis-je utiliser un assistant vocal local pour contrôler ma domotique ?',
            a: 'Oui, si votre système domotique dispose d\'une API locale. Home Assistant (HASS) offre une excellente intégration locale — vous pouvez appeler l\'API REST HASS depuis l\'orchestrateur après que le LLM a interprété la commande. Le LLM sert de parseur d\'intentions : « Allume les lumières du salon » → JSON → appel API HASS. Pour les systèmes propriétaires (Ring, Nest, Philips Hue cloud) sans API locale, l\'intégration locale n\'est pas possible sans internet.',
          },
          {
            q: 'Combien de langues l\'assistant vocal local supporte-t-il ?',
            a: 'Whisper reconnaît 99 langues et Piper propose des voix dans plus de 40 langues. La limite vient surtout du LLM : Meta indique pour Llama 3.1 l\'anglais, l\'allemand, le français, l\'italien, le portugais, l\'hindi, l\'espagnol et le thaï. Pour d\'autres langues, choisissez un modèle dont la fiche les cite et vérifiez que Piper a une voix adaptée.',
          },
          {
            q: 'Quel est le matériel minimum pour une latence inférieure à 2 secondes ?',
            a: 'Un Mac mini M6 (16 Go, 1 049 €) ou un PC avec une NVIDIA RTX 3060 12 Go (carte d\'occasion 310–350 $) atteint en général 1 à 2 secondes. Il faut au moins 8 Go de VRAM ou de mémoire unifiée pour Llama 3.1 8B en Q4, plus l\'accélération Metal ou CUDA pour Whisper. Un mini PC 16 Go sans GPU (439 $) met en général 3 à 5 secondes, utilisable mais nettement plus lent.',
          },
          {
            q: 'Le pipeline Whisper + LLM + Piper fonctionne-t-il sous Windows ?',
            a: 'Oui. whisper.cpp se compile avec CMake et Visual Studio, Ollama fonctionne nativement sous Windows 10/11 et Piper s\'installe avec pip. L\'orchestrateur Python utilise sounddevice pour l\'audio. Pour ne rien compiler avec un GPU NVIDIA, utilisez faster-whisper (pip install). Dans le script, faites pointer WHISPER_BIN vers whisper-cli.exe ; une compilation Visual Studio le place en général dans build\\bin\\Release.',
          },
          {
            q: 'Comment ajouter la recherche web à l\'assistant vocal local ?',
            a: 'Donnez un outil de recherche à l\'orchestrateur et injectez les résultats dans le prompt. Une instance SearXNG auto-hébergée est un choix courant ; les requêtes de recherche quittent alors votre réseau, contrairement au reste du pipeline. Pour vos documents, utilisez un RAG local comme AnythingLLM ou PrivateGPT. La recherche ajoute de la latence.',
          },
          {
            q: 'Quelle est la différence entre Whisper et Piper ?',
            a: 'Ils font des tâches opposées et ne sont pas des alternatives. Whisper est une reconnaissance vocale : il transforme votre voix en texte. Piper est une synthèse vocale : il transforme la réponse du LLM en audio. Un assistant vocal a besoin des deux, avec le LLM entre les deux.',
          },
          {
            q: 'Quel modèle choisir pour la reconnaissance vocale en local ?',
            a: 'Commencez avec Whisper small via whisper.cpp et passez à large-v3-turbo si la transcription contient trop d\'erreurs, par exemple en français avec accent. D\'autres modèles ouverts tournent en local : [Voxtral Mini 3B](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) (Mistral, Apache 2.0, français inclus) et [Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) (NVIDIA, CC BY 4.0, langues européennes). PromptQuorum n\'a pas testé ces deux modèles dans ce pipeline.',
          },
          {
            q: 'Peut-on créer un assistant vocal local sans coder et sans GPU ?',
            a: 'Oui, surtout pour la domotique. [Home Assistant](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) propose un pipeline Assist local avec Piper et Speech-to-Phrase (commandes prédéfinies) ou Whisper. Sa documentation indique qu\'un Raspberry Pi 4 met environ 8 secondes par commande avec Whisper, et un Intel NUC moins d\'une seconde. Le pipeline Python de ce guide fonctionne aussi sans GPU, simplement plus lentement.',
          },
          {
            q: 'La protection des données s\'applique-t-elle à un assistant vocal local ?',
            a: 'L\'inférence locale évite de transmettre audio et texte à un fournisseur d\'IA tiers. La conformité au RGPD dépend toujours de la finalité, de la base légale et des mesures de protection, surtout si d\'autres personnes sont enregistrées ou en contexte professionnel. Ceci n\'est pas un conseil juridique.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[whisper.cpp (GitHub)](https://github.com/ggml-org/whisper.cpp) — Code source, compilation CMake, modèles, VAD et whisper-stream.',
          '[Ollama Library](https://ollama.com/library) — Tags des modèles et tailles de téléchargement.',
          '[Piper (OHF-Voice/piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — Développement actuel de Piper (GPL-3.0), voix et CLI.',
          '[openWakeWord (GitHub)](https://github.com/dscripka/openWakeWord) — Code, licence des modèles pré-entraînés, entraînement.',
          '[Porcupine (GitHub)](https://github.com/Picovoice/porcupine) — SDK de mot d\'activation.',
          '[Home Assistant Community: Porcupine Free Tier](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382) — Annonce de la fin de l\'offre gratuite Picovoice.',
          '[Home Assistant: Local Assist pipeline](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Mise en place du pipeline Speech-to-Phrase et Whisper.',
          '[coqui-tts (idiap, GitHub)](https://github.com/idiap/coqui-ai-TTS) — Fork maintenu de Coqui TTS.',
          '[Voxtral Mini 3B (Hugging Face)](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) — Fiche du modèle.',
          '[Parakeet TDT 0.6B v3 (Hugging Face)](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) — Fiche du modèle.',
          '[Apple: Mac mini](https://www.apple.com/fr/shop/buy-mac/mac-mini) — Prix catalogue, 13 décembre 2026.',
          '[Raspberry Pi 5: Engadget](https://engadget.com/2332116/raspberry-pi-5-price-increase) — Prix de la carte 8 Go, décembre 2026.',
          '[Beelink](https://www.bee-link.com) — Prix catalogue Beelink EQR5 16 Go, 13 décembre 2026.',
          '[InsiderLLM: used GPU guide](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) — Prix de vente RTX 3060 d\'occasion, 17–26 novembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          '[Reconnaissance vocale locale 2026 : Whisper.cpp vs faster-whisper](/fr/power-local-llm/local-whisper-stt-comparison) — Analyse approfondie de la couche STT de ce pipeline.',
          '[TTS local et clonage vocal 2026 : Piper vs Coqui vs XTTS v2](/fr/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — Analyse approfondie de la couche TTS et des options de clonage vocal.',
          '[Pipeline IA multimodale local 2026](/fr/power-local-llm/local-multimodal-pipeline-voice-vision-text) — Étendre ce pipeline vocal avec le support de modèles de vision.',
          '[Installer Ollama](/fr/local-llms/how-to-install-ollama) — Installation d\'Ollama et gestion des modèles.',
          '[Guide matériel LLM local](/fr/local-llms/local-llm-hardware-guide) — Sélection du matériel pour le pipeline complet.',
          '[Construire un assistant vocal local sur votre téléphone](/fr/power-local-llm/voice-assistant-local-mobile-offline) — La version mobile de ce guide (iPhone et Android).',
        ],
      },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: '完全オフライン音声アシスタントを2026年に構築：Whisper + LLM + Piper（ステップバイステップ）',
    seoTitle: 'オフライン音声アシスタント構築2026：Whisper + ローカルLLM + Piper TTS',
    intro:
      '2026年の完全オフライン音声アシスタントは、3つの要素で構成します。音声認識のwhisper.cpp、推論を担うローカルLLM（Ollama経由のLlama 3.1 8B、Ministral 3 8B、Phi-4-miniなど）、音声合成のPiper TTSです。デスクトップGPU構成の応答遅延は通常1〜2秒、Mac mini M6では通常1.5秒未満です。Raspberry Pi 5では約5〜8秒で、ハンズフリーの質問には使えますが、会話には向きません。本ガイドでは各レイヤーを順に解説し、ハードウェア比較表、Pythonの制御コード、ウェイクワード設定、遅延の最適化を紹介します。',
    metaDescription:
      '2026年版ローカル音声アシスタントの構築：Whisper、LLM、Piper TTSを組み合わせて完全オフラインの音声AIを作成。プライバシー保護と低遅延を実現する方法を解説。',
    heroImage: '/images/build-local-voice-assistant-2026-hardware-tiers-hero-ja.webp',
    twitterDescription:
      'DIYオフライン音声アシスタント2026：Whisper STT + ローカルLLM + Piper TTS。クラウド不要、サブスクリプション不要。ハードウェア仕様、Pythonコード、ウェイクワード設定を含む完全構築ガイド。',
    readTime: '14分で読める',
    leadAnswerBlock:
      '**2026年に完全オフラインの音声アシスタントを作るには、音声認識のwhisper.cpp、推論用のOllama上のローカルLLM、音声合成のPiper TTSの3つが必要です。** Pythonの制御スクリプトが音声を録音し、文字に起こし、LLMに送り、返答を音声に変換します。RTX 3060 12GB搭載デスクトップでは、Llama 3.1 8BとWhisper smallで応答遅延は通常1〜2秒です。Mac mini M6（16GB）では通常1〜1.5秒です。Raspberry Pi 5（8GB）ではPhi-4-mini 3.8Bで約5〜8秒かかります。openWakeWordなどのウェイクワード検出を加えると、Whisperを動かし続けずに常時待受にできます。',
    quickAnswerTop: {
      ja: {
        question: '2026年に完全オフライン音声アシスタントを構築するには？',
        answer:
          'whisper.cpp（音声認識）、Ollama上のローカルLLM（推論）、Piper TTS（音声合成）の3つを組み合わせます。Pythonの制御スクリプトが、マイク → Whisper → テキスト → Ollama LLM → 返答 → Piper → スピーカーとつなぎます。ウェイクワード検出を使えば、Whisperを常時実行する必要はありません。デスクトップは8〜16GBのRAM、またはGPU VRAM 8GB以上を目安にします。2026年12月13日時点の価格：Raspberry Pi 5 8GB ¥36,300（本体のみ、スイッチサイエンス）、16GBミニPC 439ドル（米国価格）、中古RTX 3060 12GB 310〜350ドル（カードのみ、米国の2026年11月17〜26日の成約価格）、Mac mini M6 16GB ¥149,800。',
        bullets: [
          'レイヤー1 — STT：whisper.cpp（クロスプラットフォーム、MacではMetal）またはfaster-whisper（NVIDIA GPU）。',
          'レイヤー2 — LLM：Ollama + Llama 3.1 8B（デスクトップ）、Phi-4-mini（Pi／ノート）、Ministral 3 8B（GPU）。',
          'レイヤー3 — TTS：Piper（高速、CPUで全機種対応）、coqui-tts（重め、GPU推奨）。',
          'グルー：Pythonオーケストレーター — 音声キャプチャ → STT → LLM → TTS → 再生。',
          'ウェイクワード：openWakeWord（コードはApache 2.0、学習済みモデルはCC BY-NC-SA 4.0で非商用）。Porcupine（Picovoice）は商用で、無料プランは2026年6月30日に終了しました。',
          '遅延：デスクトップGPU／Mac M6は1〜2秒、Raspberry Pi 5は5〜8秒。',
          '価格：Raspberry Pi 5 ¥36,300、ミニPC 439ドル、中古RTX 3060 310〜350ドル（カードのみ）、Mac mini M6 ¥149,800。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: '#key-takeaways' },
      { label: '概要', anchor: '#quick-facts' },
      { label: 'なぜローカル音声アシスタントを構築するのか？', anchor: '#why-build' },
      { label: '三層アーキテクチャ', anchor: '#architecture' },
      { label: 'ハードウェア要件', anchor: '#hardware' },
      { label: 'ステップ1：音声認識のセットアップ', anchor: '#step1-stt' },
      { label: 'ステップ2：ローカルLLMのセットアップ', anchor: '#step2-llm' },
      { label: 'ステップ3：テキスト読み上げのセットアップ', anchor: '#step3-tts' },
      { label: 'ステップ4：パイプラインの接続', anchor: '#step4-pipeline' },
      { label: 'ステップ5：ウェイクワード検出', anchor: '#step5-wake-word' },
      { label: 'レイテンシ最適化', anchor: '#latency' },
      { label: 'プライバシーとセキュリティ', anchor: '#privacy' },
      { label: 'よくある質問', anchor: '#faq' },
      { label: '参考文献', anchor: '#sources' },
      { label: '関連記事', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**オフライン音声アシスタントのスタックは：whisper.cpp → Ollama LLM → Piper TTS、Pythonスクリプトでオーケストレーションされます。** whisper.cpp、Ollama、Piperはオープンソースソフトウェアで、インストール後はオフラインで動作します。LLMの重みはそれぞれ独自のライセンスに従います（例：Llama 3.1コミュニティライセンス、Phi-4はMIT）。',
          '**デスクトップGPU（RTX 3060 12 GB）でのエンドツーエンドレイテンシ：通常1〜2秒。** この程度のレイテンシは音声対話では一般に自然に感じられます。AlexaやGoogleアシスタントとの比較測定はPromptQuorumでは行っていません。この結果にはWhisper smallとLlama 3.1 8Bを使用します。',
          '**Raspberry Pi 5（8 GB）は実用的ですが低速なプラットフォームです。** Phi-4-mini 3.8BとWhisper baseを使用した場合のレイテンシは約5〜8秒。ハンズフリー操作には使用可能ですが、会話型インタラクションには向きません。',
          '**Mac mini M6（16GB、¥149,800）は、低遅延を実現するいちばん手軽な完成品です。** ユニファイドメモリ上でOllamaとwhisper.cppをMetalで高速化でき、Llama 3.1 8Bの典型的な遅延は約1〜1.5秒です。PCがすでにあるなら、中古のRTX 3060 12GBを追加するほうが安く済みます。これは目安の値で、PromptQuorumはM6でこの構成を検証していません。',
          '**Whisperを常時動かさないために、ウェイクワードを追加します。** openWakeWord（コードはApache 2.0、学習済みモデルはCC BY-NC-SA 4.0の非商用、独自の合言葉にも対応）は広く使われるオープンソースの選択肢です。商用利用の前にライセンスを確認してください。PicovoiceはPorcupineの無料プランを2026年6月30日に終了したため、利用には商用契約が必要です。',
          '**無音に対するWhisperの幻聴はよくある問題です。** 無音をつなぎ言葉や無関係な文として書き起こすことがあります。書き起こしの前に音声区間検出（whisper.cppの`--vad`）か音量のしきい値を使ってください。',
          '**推論はローカルで実行され、このスタックは既定ではクラウドサービスに音声もテキストも送信しません。** ただしOllamaが更新を確認する場合があり、Porcupine（使用する場合）はキーをオンラインで検証し、モデルはセットアップ時にダウンロードされます（外向き通信をブロックしない場合）。組み立て後にWiresharkで確認してください。ローカル処理により推論レイヤーでは第三者への移転と処理者の問題がなくなりますが、運用がGDPRに適合するかは、適法性の根拠、技術的・組織的措置、目的によって異なります。法的助言ではありません。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '概要',
        items: [
          '**STTレイヤー：** whisper.cpp（Apple Siliconと組み込みに最適）またはfaster-whisper（NVIDIA GPU Pythonパイプラインに最適）。',
          '**LLMレイヤー：** OllamaでLlama 3.1 8B（4.9GB）、Ministral 3 8B（6.0GB）、小型機にはPhi-4-mini 3.8B（2.5GB）。',
          '**TTSレイヤー：** Piper（高速、Raspberry PiのCPUでも動作）、coqui-tts（Coquiの保守されているフォーク、重め）。',
          '**ウェイクワード：** openWakeWord（コードはApache 2.0、学習済みモデルは非商用、オフライン）、Porcupine（商用）。',
          '**最小構成：** RAM 8GBのRaspberry Pi 5（¥36,300、本体のみ）で遅延5〜8秒。',
          '**推奨構成：** Mac mini M6 16GB（¥149,800）か、中古RTX 3060 12GB（カード310〜350ドル）搭載PCで遅延1〜2秒。',
          '**対応言語：** Whisperは99言語、Piperは40以上の言語の音声があります。LLMの性能は言語によって異なります。',
        ],
      },
      whyBuild: {
        id: 'why-build',
        title: 'なぜローカル音声アシスタントを構築するのか？',
        content:
          'Alexa、Siri、Google アシスタントは多くの音声リクエストをクラウドサーバー経由で処理します（各プロバイダーの最新のプライバシー文書をご確認ください）。ローカル音声アシスタントはすべての処理をあなたのハードウェア上で行います。',
        items: [
          '**プライバシー：** デフォルトでは音声が自宅外に出ません。クラウドにウェイクワード音声は保存されません。サードパーティのサーバーに会話履歴はありません。医療従事者、弁護士、ジャーナリスト、機密業務を持つすべての人に重要です。',
          '**コスト：** この構成のソフトウェアに月額料金はありません。ハードウェア代を一度支払い、あとは電気代だけです。',
          '**カスタマイズ：** ウェイクワード、個性、システムプロンプト、機能を選択できます。カスタムコマンドを追加し、ローカルホームオートメーションシステムに接続し、ローカルAPIと統合できます。',
          '**オフライン動作：** インターネットなしで動作します。停電（UPSあり）＋インターネット障害でもローカルアシスタントは動き続けます。山小屋、遠隔地、緊急時対策に有用です。',
          '**失うもの：** ウェブ検索、独自クラウドを使うスマートホーム統合、クラウドサービスとのカレンダー同期、AlexaやSiriのエッジケースを滑らかにしているRLHFチューニングの積み重ね。',
          '**スマートホーム連携：** ローカル音声アシスタントをHome Assistantに直接つなぎ、照明・サーモスタット・センサーを音声で操作できます — 推論はオフラインで実行されます。Piper + Whisper + Home Assistantのフルセットアップガイドは[スマートホーム向けローカル音声アシスタント →](/ja/smart-home/local-voice-assistant-smart-home)をご覧ください。',
        ],
      },
      architecture: {
        id: 'architecture',
        title: '三層アーキテクチャ',
        content:
          '**オフライン音声アシスタントは、Pythonオーケストレーターによって接続された3つの独立したレイヤーで構成されています。**',
        image: '/images/build-local-voice-assistant-2026-pipeline-architecture-ja.svg',
        imageCaption:
          'オフライン音声アシスタントのパイプライン：音声認識のwhisper.cpp、推論を担うOllama上のLlama 3.1 8B、音声合成のPiper TTSをPythonオーケストレーターで接続。OpenWakeWordまたはPorcupineによるオプションのウェイクワード検出付き。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'マイク → whisper.cpp（STT）→ Ollama LLM → Piper TTS → スピーカー。独立した3つの部品を短いPythonスクリプトでつなぎます。',
          },
          {
            type: 'plain-terms',
            text: '電話リレーのようなものです。あなたが話すと、Whisperが文字に起こし、LLMが返答を考えて書き、Piperがそれをスピーカーから読み上げます。各ステップは別のプログラムで、Pythonがテキストを受け渡します。',
          },
        ],
        items: [
          '**レイヤー1 — STT（音声認識）：** whisper.cppまたはfaster-whisper。マイク音声をテキストに変換します。オフラインで動作し、ネットワーク不要です。',
          '**レイヤー2 — LLM（推論）：** OllamaでLlama 3.1 8B、Ministral 3 8B、Phi-4-miniを動かします。書き起こした文章、会話履歴、システムプロンプトを受け取り、返答を生成します。オフラインで動作します。',
          '**レイヤー3 — TTS（テキスト読み上げ）：** PiperまたはCoqui TTS。LLMの応答テキストを音声に変換し、スピーカーから再生します。オフラインで動作し、ネットワーク不要です。',
          '**オーケストレーター：** 3つを接続するPythonスクリプト：マイクから音声をキャプチャ → STTに渡す → LLMに転写結果を渡す → TTSに応答を渡す → 音声を再生。',
          '**オプションのウェイクワード：** 選択したフレーズが検出された場合のみフルパイプラインをトリガーする軽量の常時動作検出器（OpenWakeWord、Porcupine）。これがないと、オーケストレーターはwhisper.cppを継続的に実行し、CPUやGPUを消費し、バックグラウンドノイズによる誤検知が増えます。',
        ],
      },
      hardware: {
        id: 'hardware',
        title: 'ハードウェア要件',
        content:
          '性能の低い順に4つのハードウェア構成を示します。いずれもWhisper + LLM + Piperの全構成を動かせます。遅延は機器クラスごとの目安で、PromptQuorumの実測値ではありません。価格の基準日は2026年12月13日です（中古RTX 3060は米国の2026年11月17〜26日の成約価格）。',
        columns: ['構成', 'STTモデル', 'LLMモデル', 'TTS', 'ハードウェア価格', 'エンドツーエンドレイテンシ'],
        rows: [
          {
            '構成': 'Raspberry Pi 5（8 GB）',
            'STTモデル': 'Whisper base（CPU）',
            'LLMモデル': 'Phi-4-mini 3.8B Q4',
            'TTS': 'Piper（CPU）',
            'ハードウェア価格': '¥36,300（本体のみ）',
            'エンドツーエンドレイテンシ': '5〜8秒',
          },
          {
            '構成': 'ミニPC（16 GB RAM）',
            'STTモデル': 'Whisper small（CPU）',
            'LLMモデル': 'Llama 3.1 8B Q4（CPU）',
            'TTS': 'Piper（CPU）',
            'ハードウェア価格': '439ドル（Beelink EQR5）',
            'エンドツーエンドレイテンシ': '3〜5秒',
          },
          {
            '構成': 'デスクトップ（RTX 3060 12 GB）',
            'STTモデル': 'Whisper small（GPU）',
            'LLMモデル': 'Llama 3.1 8B Q4（GPU）',
            'TTS': 'Piper または Coqui（CPU/GPU）',
            'ハードウェア価格': '310〜350ドル（中古GPUのみ）',
            'エンドツーエンドレイテンシ': '1〜2秒',
          },
          {
            '構成': 'Mac mini M6（16 GB）',
            'STTモデル': 'Whisper small（Metal）',
            'LLMモデル': 'Llama 3.1 8B（Metal）',
            'TTS': 'Piper（CPU）',
            'ハードウェア価格': '¥149,800（16GB）',
            'エンドツーエンドレイテンシ': '1〜1.5秒',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Mac mini M6は、グラフィックカードやNVIDIAドライバーなしで2秒未満の遅延を見込める完成品です。ファンを備え、WhisperとOllamaを同じユニファイドメモリで動かします。デスクトップ構成の価格は中古カード分のみで、PC本体は含みません。',
          },
        ],
      },
      step1STT: {
        id: 'step1-stt',
        title: 'ステップ1：音声認識のセットアップ',
        content:
          'Apple Siliconと組み込みハードウェアにはwhisper.cppをインストールし、NVIDIA GPUセットアップにはfaster-whisperをインストールします。',
        items: [
          '**whisper.cppをインストール：** `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`',
          '**モデルをダウンロード：** `sh ./models/download-ggml-model.sh small`（ディスク466MiB、メモリ約852MB）',
          '**書き起こしをテスト：** `./build/bin/whisper-cli -m models/ggml-small.bin -f samples/jfk.wav` で発話内容が表示されます。',
          '**Macの高速化：** Apple Siliconは標準でMetalを使います。Core MLを使う場合は `bash ./models/generate-coreml-model.sh small` を実行し、`cmake -B build -DWHISPER_COREML=1` でビルドします。',
          '**Whisperモデルの選び方：** Raspberry Piはbase（約388MB）、中間はsmall（約852MB）、精度重視はlarge-v3（約3.9GB）、大型モデルを速く使うならlarge-v3-turbo（ダウンロード1.5GiB）。',
          '**無音対策：** `--vad --vad-model <model>`（Silero VAD）で音声区間検出を有効にすると、無音が架空の文章になりにくくなります。',
          '**10秒の録音でテスト：** テスト文を16ビットWAVで録音し、騒音下や小声でも書き起こしを確認します。',
        ],
      },
      step2LLM: {
        id: 'step2-llm',
        title: 'ステップ2：ローカルLLMのセットアップ',
        content:
          'Ollamaをインストールし、LLMモデルを取得します。音声アシスタントの動作用システムプロンプトを設定します。短い応答、マークダウンなし、適切な個性が必要です。',
        items: [
          '**Ollamaをインストール：** ollama.comから入手します。macOS、Linux、Windowsに対応しています。',
          '**モデルを取得：** `ollama pull llama3.1:8b`（推奨）、`ollama pull ministral-3:8b`、または小型機向けの `ollama pull phi4-mini`（2.5GB）。Qwen3.5やGemma 4など新しい小型モデルにも差し替えられますが、PromptQuorumはこの構成で検証していません。',
          '**テスト：** `ollama run llama3.1:8b "What is the capital of France?"` — 応答が正確で高速であることを確認します。',
          '**音声用システムプロンプト：** 短くて指示的なシステムプロンプトを使用します：「あなたは役立つ音声アシスタントです。応答は簡潔に — 最大1〜3文。箇条書き、マークダウン、書式は使用しないでください。会話のように自然に話してください。」',
          '**温度：** APIの`options`で`temperature`を0.3〜0.5にすると、音声の返答が安定します。',
          '**最大トークン：** `num_predict`（例：150）で返答を短くします。長い返答は音声合成に時間がかかり、会話では不自然です。',
        ],
      },
      step3TTS: {
        id: 'step3-tts',
        title: 'ステップ3：テキスト読み上げのセットアップ',
        content:
          'どの構成でもPiperを使います。Raspberry Piを含むCPUで動き、GPUは不要です。開発はアーカイブされたrhasspy/piperからOHF-Voice/piper1-gpl（GPL-3.0）に移りました。',
        items: [
          '**Piperをインストール：** `pip install piper-tts`',
          '**音声をダウンロード：** `python3 -m piper_tts.download_voices en_US-lessac-medium --data-dir voices`（日本語音声の有無は音声一覧で確認してください。音声ごとにライセンスが異なります）。',
          '**テスト：** `python3 -m piper_tts -m voices/en_US-lessac-medium.onnx -f test.wav -- "Hello, how can I help you today?"` を実行し、test.wavを再生します。',
          '**音声出力：** PiperはWAVまたは生のPCMを出力します。`aplay`（Linux）、`afplay`（Mac）、Pythonの`sounddevice`で再生します。',
          '**別の音声：** 保守されているCoqui TTSのフォークcoqui-tts。PyTorchを入れてから `pip install coqui-tts`、`tts --model_name tts_models/en/vctk/vits --speaker_idx p225 --text "Hello" --out_path test.wav` を実行します。Piperより重めです。',
          '**音声選択：** 音声アシスタントには、高品質よりも中品質の音声を選んでください。中品質の音声は高速で、スピーカーからの品質差は無視できます。',
        ],
      },
      step4Pipeline: {
        id: 'step4-pipeline',
        title: 'ステップ4：パイプラインの接続',
        content:
          'PythonオーケストレーターがSTT → LLM → TTSを接続します。スクリプトはマイクから音声をキャプチャし、Whisperで転写し、Ollamaにテキストを送信し、Piperで応答を音声に変換して再生します。まず、スクリプトがインポートするPythonパッケージをインストールします：`pip install sounddevice soundfile numpy requests`。',
        codeBlock: `#!/usr/bin/env python3
"""Minimal offline voice assistant: Whisper STT + Ollama LLM + Piper TTS."""

import os
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

SAMPLE_RATE = 16000
RECORD_SECONDS = 5
OLLAMA_URL = "http://localhost:11434/api/chat"
# Windows (Visual Studio build): usually ./whisper.cpp/build/bin/Release/whisper-cli.exe
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"
PIPER_VOICE = "voices/en_US-lessac-medium.onnx"
SYSTEM_PROMPT = (
    "You are a helpful voice assistant. Keep responses to 1-3 sentences. "
    "Never use markdown, bullet points, or formatting. Speak naturally."
)

conversation_history = []

def record_audio(seconds: int = RECORD_SECONDS) -> np.ndarray:
    print("Listening...")
    audio = sd.rec(int(seconds * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
    sd.wait()
    return audio

def transcribe(audio: np.ndarray) -> str:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    # Use the file only after it is closed (required on Windows)
    sf.write(path, audio, SAMPLE_RATE)
    result = subprocess.run(
        [WHISPER_BIN, "-m", WHISPER_MODEL, "-f", path, "--no-timestamps", "--no-prints"],
        capture_output=True, encoding="utf-8", check=True
    )
    os.remove(path)
    return result.stdout.strip()

def ask_llm(text: str) -> str:
    conversation_history.append({"role": "user", "content": text})
    response = requests.post(OLLAMA_URL, json={
        "model": "llama3.1:8b",
        "messages": [{"role": "system", "content": SYSTEM_PROMPT}] + conversation_history,
        "options": {"temperature": 0.4, "num_predict": 150},
        "keep_alive": -1,
        "stream": False,
    }, timeout=120)
    response.raise_for_status()
    reply = response.json()["message"]["content"]
    conversation_history.append({"role": "assistant", "content": reply})
    return reply

def speak(text: str) -> None:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    subprocess.run(
        [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", path, "--", text],
        check=True
    )
    data, sr = sf.read(path)
    sd.play(data, sr)
    sd.wait()
    os.remove(path)

def main():
    print("Voice assistant ready. Press Ctrl+C to stop.")
    while True:
        audio = record_audio()
        transcript = transcribe(audio)
        if not transcript or len(transcript) < 3:
            continue
        print(f"You: {transcript}")
        response = ask_llm(transcript)
        print(f"Assistant: {response}")
        speak(response)

if __name__ == "__main__":
    main()`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'note',
            text: 'これは理解しやすさを優先した最小構成で、一定時間だけ録音します。実運用ではVAD（音声区間検出）で発話の終わりまで録音してください。faster-whisperはSilero VADを内蔵し、whisper.cppにはwhisper-streamの例と--vadオプションがあります。',
          },
        ],
      },
      step5WakeWord: {
        id: 'step5-wake-word',
        title: 'ステップ5：ウェイクワード検出',
        content:
          '**ウェイクワード検出器は軽量モデルを常時実行し、選択したフレーズを検出した場合のみフルパイプラインをトリガーします。** これがないと、Whisperが継続的に実行され、CPUやGPUを消費し、バックグラウンドノイズによる誤検知が増えます。',
        items: [
          '**openWakeWord（コード：Apache 2.0、学習済みモデル：CC BY-NC-SA 4.0の非商用）：** 学習済みモデルは非商用限定です。商用利用の前に[openWakeWordのリポジトリ](https://github.com/dscripka/openWakeWord)でライセンスを確認してください。CPUで動作し、「hey jarvis」モデル（英語）が含まれます。`pip install openwakeword` でインストールし、`openwakeword.utils.download_models()` でモデルを一度取得します。',
          '**Porcupine（Picovoice）：** 「jarvis」などの内蔵キーワードを持つ独自ライセンスのエンジンです。Picovoiceは2026年6月30日に無料プランを終了し、そのAccessKeyを無効化しました（[Home Assistantコミュニティの報告](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382)）。現在の商用条件を確認してください。',
          '**統合パターン：** OpenWakeWord/Porcupineをループで実行します。ウェイクワードが検出されたら「ディン」音（ユーザーフィードバック）を鳴らし、Whisper + LLM + TTSパイプラインを1つのクエリ用にトリガーします。TTS再生後、ウェイクワード待機に戻ります。',
          '**常時稼働の負荷：** openWakeWordによると、Raspberry Pi 3の1コアで15〜20個のモデルをリアルタイム実行できます。Pi 5でのウェイクワード1個は軽い負荷です。',
          '**独自ウェイクワード（openWakeWord）：** 合成音声から1時間未満で学習できるGoogle Colabノートブックが用意されています。環境によっては精度が低いので、実際の部屋で試してください。',
        ],
      },
      latencyOptimization: {
        id: 'latency',
        title: 'レイテンシ最適化',
        content:
          '**1〜2秒の目標はデスクトップハードウェアで適切な設定により達成可能です。** レイテンシは3つのレイヤーに分散しています：',
        image: '/images/build-local-voice-assistant-2026-latency-by-hardware-ja.svg',
        imageCaption:
          'ハードウェア別の音声アシスタントのエンドツーエンドレイテンシ：Raspberry Pi 5（8GB）は5〜8秒、ミニPC（16GB RAM）は3〜5秒、RTX 3060 12GB搭載デスクトップは1〜2秒、Mac mini M6（16GB）は1〜1.5秒で、これらの中で最も短い値です。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'STTが0.2〜0.5秒、LLMの初回トークンレイテンシが0.5〜1.5秒、TTSが0.1〜0.3秒 — デスクトップGPUで合計1〜2秒。',
          },
          {
            type: 'plain-terms',
            text: 'LLMが最大のボトルネックです。最も効果的な最適化は、LLMがトークンを生成するにつれてTTS出力をストリーミング開始することです。LLMが書き終わる前にユーザーが答えを聞き始めます。',
          },
        ],
        items: [
          '**STT最適化（約0.2〜0.5秒）：** large-v3の代わりにWhisper smallを使用します。無音をトリムしてからWhisperに渡すためにVADを使用します。短い音声 = 高速な転写。',
          '**LLMの最適化（最初のトークンまで約0.5〜1.5秒）：** 最初の質問の前にモデルを読み込み、保持します（`keep_alive: -1`。標準では数分使わないとOllamaがモデルを解放します）。Q4量子化を使い、`num_predict`を100〜150にします。',
          '**ストリーミングLLM → TTS：** LLMの出力をトークンごとにストリーミングします。完成した各文（ピリオドや疑問符の終わりで検出）でTTSを開始します。これにより知覚されるレイテンシが0.3〜0.7秒削減されます。LLMが残りを生成している間にユーザーは答えの最初を聞き始めます。',
          '**TTSの最適化（約0.1〜0.3秒）：** 文ごとに起動せず、Piperを常駐させます（WebサーバーかPython API）。`--output-raw`で生成しながら音声を流せます。',
          '**モデルをメモリに保持：** Ollamaの`keep_alive`を設定し、Whisperも常駐プロセスにします。質問のたびに読み込み直さないでください。',
          '**構成ごとの目標遅延：** Pi 5は5〜8秒（会話以外向け）、ミニPC（CPU）は3〜5秒（会話の限界）、デスクトップGPUは1〜2秒（自然）、Mac M6は1〜1.5秒（快適）。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとセキュリティ',
        content:
          '**正しく組み立てられたローカル音声アシスタントでは、推論は自分のハードウェア上で実行され、既定ではクラウドサービスに音声もテキストも送信されません。** 音声キャプチャ、音声認識、LLM推論、TTSを含むすべての処理はハードウェア上で実行されます。',
        items: [
          '**Wiresharkで確認：** 会話中のネットワークインターフェースを監視します。音声や書き起こしが外に出ないことを確認してください。ブロックしない限り更新確認の通信は現れることがあります。公開IPを持つ場合は特に、Ollamaがlocalhostのみで待ち受けていること（初期設定）も確認します。',
          '**音声の保存なし：** whisper.cppもfaster-whisperも、デフォルトでは音声ファイルを書き込みません。メモリで処理します。このガイドのPythonオーケストレーターは、whisper.cpp用に一時的なWAVファイルを書き込みますが、転写後に削除されます。',
          '**会話履歴の保存なし：** サンプルスクリプトの会話履歴はメモリのみで、再起動するとリセットされます。永続的な履歴には、ローカルデータベースと保存時の暗号化を使った明示的なストレージを実装してください。',
          '**プライバシーコンプライアンス：** 推論がローカルで行われるため、純粋に内部利用のローカル音声アシスタントでは、推論レイヤーについて処理者契約が不要な場合があります。これはセットアップに依存し、法的助言ではありません。運用がGDPRに適合するかは、適法性の根拠、技術的・組織的措置、目的によって異なります。',
          '**ネットワーク分離：** 最大のプライバシーのために、アシスタントプロセスからのアウトバウンドトラフィックをブロックするファイアウォールルールを追加します。OllamaとWhisper.cppはモデルダウンロード後はネットワークアクセスが不要なため、正常に機能します。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ローカル音声アシスタントをスマートホーム制御に使用できますか？',
            a: 'はい、スマートホームシステムにローカルAPIがある場合は可能です。Home Assistant（HASS）は優れたローカル統合機能を持っています。LLMがコマンドを解釈した後、オーケストレーターからHASS REST APIを呼び出せます。LLMはインテントパーサーとして機能します：「リビングルームの照明をつけて」→ 構造化JSON → HASS APIコール。ローカルAPIサポートなしの独自スマートホームシステム（Ring、Nest、Philips Hueクラウド）では、インターネットなしのローカル統合はできません。',
          },
          {
            q: 'ローカル音声アシスタントは何か国語に対応していますか？',
            a: '音声認識のWhisperは99言語、Piperは40以上の言語に対応する音声があります。制約になりやすいのはLLMです。MetaはLlama 3.1の対応言語を英語、ドイツ語、フランス語、イタリア語、ポルトガル語、ヒンディー語、スペイン語、タイ語としています。日本語を使う場合は、モデルカードに日本語対応を明記したモデルを選び、Piperに合う音声があるかも確認してください。',
          },
          {
            q: '2秒以下のレイテンシを達成するための最小ハードウェアは？',
            a: 'Mac mini M6（16GB、¥149,800）またはNVIDIA RTX 3060 12GB搭載デスクトップ（中古カード310〜350ドル）なら、通常1〜2秒です。Llama 3.1 8B（Q4）にはVRAMかユニファイドメモリ8GB以上、WhisperにはMetalかCUDAが望ましいです。GPUなしの16GBミニPC（439ドル）は通常3〜5秒で、使えますが目に見えて遅くなります。',
          },
          {
            q: 'Whisper + LLM + PiperパイプラインはWindowsで動作しますか？',
            a: 'はい。whisper.cppはCMakeとVisual Studioでビルドでき、OllamaはWindows 10/11でネイティブに動き、Piperはpipで入ります。録音はsounddeviceを使います。コンパイルを避けたくてNVIDIA GPUがある場合は、faster-whisper（pip install）を使います。スクリプトでは WHISPER_BIN にwhisper-cli.exeを指定します。Visual Studioでビルドした場合は通常 build\\bin\\Release にあります。',
          },
          {
            q: 'ローカル音声アシスタントにウェブ検索機能を追加するには？',
            a: '制御スクリプトに検索ツールを持たせ、結果をLLMのプロンプトに入れます。自分で立てるSearXNGがよく使われます。この場合、検索クエリは他の処理と違ってネットワーク外に出ます。自分の文書にはAnythingLLMやPrivateGPTなどのローカルRAGを使います。検索の分だけ遅くなります。',
          },
          {
            q: 'WhisperとPiperの違いは何ですか？',
            a: '役割が逆で、置き換えの関係ではありません。Whisperは音声をテキストにする音声認識、PiperはLLMの返答を音声にする音声合成です。音声アシスタントには両方が必要で、その間にLLMが入ります。',
          },
          {
            q: 'ローカル音声認識にはどのモデルを使えばよいですか？',
            a: 'まずwhisper.cppでWhisper smallを試し、日本語や訛りのある音声で誤りが多ければlarge-v3-turboに切り替えます。ほかにローカルで動くオープンモデルには[Voxtral Mini 3B](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507)（Mistral、Apache 2.0）と[Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3)（NVIDIA、CC BY 4.0、欧州言語向け）があります。日本語にはWhisperが無難です。PromptQuorumはこの2つをこの構成で検証していません。',
          },
          {
            q: 'プログラミングやGPUなしでローカル音声アシスタントは作れますか？',
            a: 'スマートホーム操作が中心なら可能です。[Home Assistant](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)には、PiperとSpeech-to-Phrase（決まった命令）またはWhisperを使うローカルAssistがあります。公式文書では、Whisperの処理はRaspberry Pi 4で約8秒、Intel NUCで1秒未満です。本ガイドのPython構成もGPUなしで動きますが、遅くなります。',
          },
          {
            q: 'ローカル音声アシスタントにも個人情報保護のルールは適用されますか？',
            a: 'ローカル推論なら、音声や文章を外部のAI事業者に渡しません。それでも個人情報保護法などへの適合は、利用目的や管理体制によります。特に他人を録音する場合や業務で使う場合は注意してください。これは法的助言ではありません。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '参考文献',
        items: [
          '[whisper.cpp (GitHub)](https://github.com/ggml-org/whisper.cpp) — ソース、CMakeビルド、モデル、VAD、whisper-stream。',
          '[Ollama Library](https://ollama.com/library) — モデルのタグとダウンロードサイズ。',
          '[Piper (OHF-Voice/piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — 現在のPiper開発（GPL-3.0）、音声、CLI。',
          '[openWakeWord (GitHub)](https://github.com/dscripka/openWakeWord) — コード、学習済みモデルのライセンス、独自学習。',
          '[Porcupine (GitHub)](https://github.com/Picovoice/porcupine) — ウェイクワードSDK。',
          '[Home Assistant Community: Porcupine Free Tier](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382) — Picovoice無料プラン終了の告知。',
          '[Home Assistant: Local Assist pipeline](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Speech-to-PhraseとWhisperのパイプライン設定。',
          '[coqui-tts (idiap, GitHub)](https://github.com/idiap/coqui-ai-TTS) — 保守されているCoqui TTSのフォーク。',
          '[Voxtral Mini 3B (Hugging Face)](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) — モデルカード。',
          '[Parakeet TDT 0.6B v3 (Hugging Face)](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) — モデルカード。',
          '[Apple: Mac mini](https://www.apple.com/jp/shop/buy-mac/mac-mini) — 定価、2026年12月13日。',
          '[Raspberry Pi 5: Switch Science](https://www.switch-science.com/products/9250) — 8GB本体の価格、2026年12月13日。',
          '[Beelink](https://www.bee-link.com) — Beelink EQR5 16GBの定価、2026年12月13日。',
          '[InsiderLLM: used GPU guide](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) — 中古RTX 3060の成約価格、2026年11月17〜26日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカル音声認識2026：Whisper.cpp vs faster-whisper](/ja/power-local-llm/local-whisper-stt-comparison) — このパイプラインのSTTレイヤーの詳細解説。',
          '[ローカルTTSと音声クローニング2026：Piper vs Coqui vs XTTS v2](/ja/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — TTSレイヤーと音声クローニングオプションの詳細解説。',
          '[ローカルマルチモーダルAIパイプライン2026](/ja/power-local-llm/local-multimodal-pipeline-voice-vision-text) — この音声パイプラインをビジョンモデルサポートで拡張。',
          '[Ollamaのインストール方法](/ja/local-llms/how-to-install-ollama) — Ollamaのインストールとモデル管理。',
          '[ローカルLLMハードウェアガイド](/ja/local-llms/local-llm-hardware-guide) — 音声 + LLMパイプライン全体のハードウェア選択。',
          '[スマートフォンでローカル音声アシスタントを構築](/ja/power-local-llm/voice-assistant-local-mobile-offline) — このガイドのモバイル版（iPhone + Android）。',
        ],
      },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: '2026年构建完全离线语音助手：Whisper + LLM + Piper（逐步指南）',
    seoTitle: '构建离线语音助手2026：Whisper + 本地LLM + Piper TTS',
    intro:
      '2026年的完全离线语音助手由三个组件组成：负责语音识别的whisper.cpp、负责推理的本地LLM（通过Ollama运行Llama 3.1 8B、Ministral 3 8B或Phi-4-mini），以及负责语音输出的Piper TTS。在带GPU的台式机上，端到端延迟通常为1–2秒；在Mac mini M6上通常低于1.5秒；在Raspberry Pi 5上约为5–8秒，可用于免手操作的提问，但不适合对话。本指南逐层讲解，包含硬件表格、Python编排代码、唤醒词设置和延迟优化方法。',
    metaDescription:
      '2026年构建完全离线语音助手：使用whisper.cpp实现STT，Ollama + Llama 3.1 8B实现推理，Piper TTS实现语音合成。包含硬件要求、Python代码、唤醒词配置和延迟优化的逐步指南。',
    heroImage: '/images/build-local-voice-assistant-2026-hardware-tiers-hero-zh.webp',
    twitterDescription:
      'DIY离线语音助手2026：Whisper STT + 本地LLM + Piper TTS。无需云服务，无需订阅。含硬件规格、Python代码和唤醒词配置的完整构建指南。',
    readTime: '阅读约14分钟',
    leadAnswerBlock:
      '**在2026年搭建完全离线的语音助手需要三个组件：用于语音识别的whisper.cpp、通过Ollama运行的本地LLM，以及用于语音输出的Piper TTS。** 一个Python编排脚本负责录音、转写、把文字发给LLM，再把回复转成语音。在配备RTX 3060 12 GB的台式机上，使用Llama 3.1 8B和Whisper small时延迟通常为1–2秒；在Mac mini M6（16 GB）上通常为1–1.5秒；在Raspberry Pi 5（8 GB）上用Phi-4-mini 3.8B约为5–8秒，需要一点耐心。加上openWakeWord等唤醒词检测，就能持续待命而无需让Whisper一直运行。',
    quickAnswerTop: {
      zh: {
        question: '2026年如何构建完全离线的语音助手？',
        answer:
          '组合三个组件：whisper.cpp（语音转文字）、通过Ollama运行的本地LLM（推理）和Piper TTS（文字转语音）。Python编排脚本把它们串起来：麦克风 → Whisper → 文字 → Ollama LLM → 回复 → Piper → 扬声器。加唤醒词检测可避免Whisper持续运行。建议台式机配8–16 GB内存，或至少8 GB显存。2026年12月13日价格：Raspberry Pi 5 8 GB $175（仅主板，美国官方价）、16 GB迷你主机$439、二手RTX 3060 12 GB $310–350（仅显卡，2026年11月17–26日美国成交价）、Mac mini M6 16 GB $899。',
        bullets: [
          '第1层 — STT：whisper.cpp（跨平台，Mac使用Metal）或faster-whisper（NVIDIA GPU）。',
          '第2层 — LLM：Ollama + Llama 3.1 8B（台式机）、Phi-4-mini（树莓派/笔记本）或Ministral 3 8B（GPU）。',
          '第3层 — TTS：Piper（速度快、CPU即可、适合所有硬件）、coqui-tts（更重，建议GPU）。',
          '连接层：Python编排器 — 音频采集 → STT → LLM → TTS → 播放。',
          '唤醒词：openWakeWord（代码Apache 2.0；预训练模型CC BY-NC-SA 4.0，非商用）。Porcupine（Picovoice）为商用产品，其免费套餐已于2026年6月30日结束。',
          '延迟：台式机GPU / Mac M6为1–2秒；Raspberry Pi 5为5–8秒。',
          '价格：Raspberry Pi 5 $175、迷你主机$439、二手RTX 3060 $310–350（仅显卡）、Mac mini M6 $899。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '核心要点', anchor: '#key-takeaways' },
      { label: '快速事实', anchor: '#quick-facts' },
      { label: '为何构建本地语音助手？', anchor: '#why-build' },
      { label: '三层架构', anchor: '#architecture' },
      { label: '硬件要求', anchor: '#hardware' },
      { label: '步骤1：设置语音识别', anchor: '#step1-stt' },
      { label: '步骤2：设置本地LLM', anchor: '#step2-llm' },
      { label: '步骤3：设置文字转语音', anchor: '#step3-tts' },
      { label: '步骤4：连接流水线', anchor: '#step4-pipeline' },
      { label: '步骤5：唤醒词检测', anchor: '#step5-wake-word' },
      { label: '延迟优化', anchor: '#latency' },
      { label: '隐私与安全', anchor: '#privacy' },
      { label: '常见问题', anchor: '#faq' },
      { label: '参考资料', anchor: '#sources' },
      { label: '相关阅读', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**离线语音助手栈：whisper.cpp → Ollama LLM → Piper TTS，由Python脚本编排。** whisper.cpp、Ollama和Piper是开源软件，安装后可离线运行；LLM权重遵循各自的许可证（例如Llama 3.1社区许可证，Phi-4为MIT）。',
          '**台式机GPU（RTX 3060 12 GB）端到端延迟：通常1–2秒。** 这一范围的延迟在语音交互中通常感觉自然；PromptQuorum未与Alexa或Google Assistant做过对比测量。使用Whisper small和Llama 3.1 8B可达到此结果。',
          '**Raspberry Pi 5（8 GB）可用但速度较慢。** 使用Phi-4-mini 3.8B和Whisper base时延迟约为5–8秒。适合免手操作查询，不适合对话式交互。',
          '**Mac mini M6（16 GB，$899）是实现低延迟最省事的整机方案。** 它在统一内存上用Metal加速运行Ollama和whisper.cpp，配合Llama 3.1 8B的典型延迟约1–1.5秒。如果你已经有电脑，加一块二手RTX 3060 12 GB更便宜。以上为参考值，PromptQuorum未在M6上测试过该流程。',
          '**添加唤醒词，避免Whisper持续运行。** openWakeWord（代码Apache 2.0，预训练模型CC BY-NC-SA 4.0非商用，支持自定义唤醒词）是常用的开源方案；商用前请核对许可证。Picovoice已于2026年6月30日结束Porcupine免费套餐，现在需要商业授权。',
          '**Whisper在静音时产生幻听是常见问题。** 它可能把静音转写成语气词或无关句子。请在转写前使用语音活动检测（whisper.cpp的`--vad`）或音量阈值。',
          '**推理在本地运行；此方案默认不会向云服务发送音频或文本。** 但Ollama可能仍会检查更新，Porcupine（如使用）会在线验证密钥，模型在安装时需要下载，除非您阻止出站流量。组装完成后用Wireshark验证。本地处理消除了推理层的第三方传输和处理者问题；您的运营是否符合GDPR，仍取决于法律依据、技术和组织措施以及处理目的。不构成法律建议。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速事实',
        items: [
          '**STT层：** whisper.cpp（Apple Silicon和嵌入式设备最佳选择）或faster-whisper（NVIDIA GPU Python流水线最佳选择）。',
          '**LLM层：** Ollama搭配Llama 3.1 8B（4.9 GB）、Ministral 3 8B（6.0 GB），小型硬件用Phi-4-mini 3.8B（2.5 GB）。',
          '**TTS层：** Piper（快，CPU运行，树莓派也可）、coqui-tts（持续维护的Coqui分支，更重）。',
          '**唤醒词：** openWakeWord（代码Apache 2.0，预训练模型非商用，离线）、Porcupine（商用）。',
          '**最低硬件：** 8 GB内存的Raspberry Pi 5（$175，仅主板），延迟5–8秒。',
          '**推荐硬件：** Mac mini M6 16 GB（$899），或装有二手RTX 3060 12 GB（显卡$310–350）的电脑，延迟1–2秒。',
          '**语言：** Whisper支持99种语言，Piper提供40多种语言的声音，LLM的表现因语言而异。',
        ],
      },
      whyBuild: {
        id: 'why-build',
        title: '为何构建本地语音助手？',
        content:
          'Alexa、Siri和Google Assistant会将大多数语音请求通过云服务器处理（请查阅各服务商当前的隐私文档）。本地语音助手在您的硬件上完成所有处理。',
        items: [
          '**隐私：** 默认情况下，音频不离开您的家。无唤醒词音频存储在云端。服务器上无会话历史。对医疗工作者、律师、记者和任何有敏感工作的人至关重要。',
          '**成本：** 本方案的软件没有订阅费。硬件一次性付费，之后只需电费。',
          '**自定义：** 选择唤醒词、个性、系统提示词和功能。添加自定义命令，连接本地家庭自动化系统，与本地API集成。',
          '**离线运行：** 无需网络即可工作。停电（配UPS）+ 断网：本地助手仍然运行。适用于山间小屋、偏远地区和应急准备。',
          '**放弃的功能：** 网络搜索、与专有云的智能家居集成、与云服务的日历同步，以及让Alexa/Siri在边缘情况下表现流畅的多年RLHF调优积累。',
          '**智能家居集成：** 将本地语音助手直接接入Home Assistant，通过语音控制灯光、温控器和传感器 — 推理离线运行。完整的Piper + Whisper + Home Assistant安装指南，请参阅[智能家居本地语音助手 →](/zh/smart-home/local-voice-assistant-smart-home)。',
        ],
      },
      architecture: {
        id: 'architecture',
        title: '三层架构',
        content:
          '**离线语音助手由三个独立层组成，通过Python编排器连接。**',
        image: '/images/build-local-voice-assistant-2026-pipeline-architecture-zh.svg',
        imageCaption:
          '离线语音助手流水线：使用whisper.cpp进行语音识别，通过Ollama运行Llama 3.1 8B进行推理，Piper TTS负责语音合成，由Python编排器连接，并支持OpenWakeWord或Porcupine可选唤醒词检测。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '麦克风 → whisper.cpp（STT）→ Ollama LLM → Piper TTS → 扬声器：三个独立组件由一个简短的Python脚本串联。',
          },
          {
            type: 'plain-terms',
            text: '类似电话接力：您说话，Whisper记录文字，LLM想出回复并写下来，Piper通过扬声器朗读。每个步骤是独立程序，Python在它们之间传递文本。',
          },
        ],
        items: [
          '**第1层 — STT（语音识别）：** whisper.cpp或faster-whisper。将麦克风音频转换为文本。离线运行，无需网络。',
          '**第2层 — LLM（推理）：** 用Ollama运行Llama 3.1 8B、Ministral 3 8B或Phi-4-mini。接收转写文字、对话历史和系统提示词并生成回复，离线运行。',
          '**第3层 — TTS（文字转语音）：** Piper或Coqui TTS。将LLM响应文本转换为音频并通过扬声器播放。离线运行，无需网络。',
          '**编排器：** 连接三者的Python脚本：从麦克风采集音频 → 传给STT → 将转写结果传给LLM → 将响应传给TTS → 播放音频。',
          '**可选唤醒词：** 持续运行的轻量检测器（OpenWakeWord、Porcupine），仅在检测到唤醒词时触发完整流水线。没有它，编排器将持续运行whisper.cpp — 消耗更多CPU/GPU并产生更多误触发。',
        ],
      },
      hardware: {
        id: 'hardware',
        title: '硬件要求',
        content:
          '以下四档硬件按性能从低到高排列，都能运行完整的Whisper + LLM + Piper流程。延迟为各类硬件的参考值，并非PromptQuorum实测。价格日期：2026年12月13日（二手RTX 3060为2026年11月17–26日美国成交价）。',
        columns: ['配置', 'STT模型', 'LLM模型', 'TTS', '硬件价格', '端到端延迟'],
        rows: [
          {
            '配置': 'Raspberry Pi 5（8 GB）',
            'STT模型': 'Whisper base（CPU）',
            'LLM模型': 'Phi-4-mini 3.8B Q4',
            'TTS': 'Piper（CPU）',
            '硬件价格': '$175（仅主板）',
            '端到端延迟': '5–8秒',
          },
          {
            '配置': '迷你主机（16 GB RAM）',
            'STT模型': 'Whisper small（CPU）',
            'LLM模型': 'Llama 3.1 8B Q4（CPU）',
            'TTS': 'Piper（CPU）',
            '硬件价格': '$439（Beelink EQR5）',
            '端到端延迟': '3–5秒',
          },
          {
            '配置': '台式机（RTX 3060 12 GB）',
            'STT模型': 'Whisper small（GPU）',
            'LLM模型': 'Llama 3.1 8B Q4（GPU）',
            'TTS': 'Piper或Coqui（CPU/GPU）',
            '硬件价格': '$310–350（仅二手显卡）',
            '端到端延迟': '1–2秒',
          },
          {
            '配置': 'Mac mini M6（16 GB）',
            'STT模型': 'Whisper small（Metal）',
            'LLM模型': 'Llama 3.1 8B（Metal）',
            'TTS': 'Piper（CPU）',
            '硬件价格': '$899（16 GB）',
            '端到端延迟': '1–1.5秒',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Mac mini M6是一台完整的机器，无需独立显卡和NVIDIA驱动预计可做到2秒以内。它带风扇，Whisper和Ollama共用统一内存。台式机档的价格只含二手显卡，不含电脑本身。',
          },
        ],
      },
      step1STT: {
        id: 'step1-stt',
        title: '步骤1：设置语音识别',
        content:
          'Apple Silicon和嵌入式硬件安装whisper.cpp；NVIDIA GPU配置安装faster-whisper。',
        items: [
          '**安装whisper.cpp：** `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`',
          '**下载模型：** `sh ./models/download-ggml-model.sh small`（磁盘466 MiB，内存约852 MB）',
          '**测试转写：** `./build/bin/whisper-cli -m models/ggml-small.bin -f samples/jfk.wav` 应输出所说的句子。',
          '**Mac加速：** Apple Silicon默认使用Metal。如需Core ML，运行 `bash ./models/generate-coreml-model.sh small`，再用 `cmake -B build -DWHISPER_COREML=1` 编译。',
          '**选择Whisper模型：** 树莓派用base（约388 MB），折中用small（约852 MB），追求精度用large-v3（约3.9 GB），想让大模型更快用large-v3-turbo（下载1.5 GiB）。',
          '**处理静音：** 用 `--vad --vad-model <model>`（Silero VAD）开启语音活动检测，避免静音被转写成虚构文字。',
          '**用10秒录音测试：** 以16位WAV录一句测试语，在噪声环境和轻声说话时检查转写结果。',
        ],
      },
      step2LLM: {
        id: 'step2-llm',
        title: '步骤2：设置本地LLM',
        content:
          '安装Ollama并拉取LLM模型。配置语音助手行为的系统提示词 — 简短响应、无Markdown、合适的个性。',
        items: [
          '**安装Ollama：** 从ollama.com下载，支持macOS、Linux和Windows。',
          '**拉取模型：** `ollama pull llama3.1:8b`（推荐）、`ollama pull ministral-3:8b`，或小型硬件用 `ollama pull phi4-mini`（2.5 GB）。也可换成Qwen3.5、Gemma 4等较新的小模型，PromptQuorum未在本流程中测试。',
          '**测试：** `ollama run llama3.1:8b "What is the capital of France?"` — 验证响应准确且快速。',
          '**语音系统提示词：** 使用简短、指令性的系统提示词："你是一个有用的语音助手。保持回答简洁 — 最多1–3句话。不要使用列表、Markdown或格式。像对话一样自然地说话。"',
          '**温度：** 在API的`options`中把`temperature`设为0.3–0.5，让语音回答更稳定。',
          '**最大长度：** 用`num_predict`选项（如150）限制回复长度；长回复合成更慢，对话中也不自然。',
        ],
      },
      step3TTS: {
        id: 'step3-tts',
        title: '步骤3：设置文字转语音',
        content:
          '所有硬件档位都用Piper。它在CPU上运行（包括树莓派），无需GPU。开发已从归档的rhasspy/piper仓库转到OHF-Voice/piper1-gpl（GPL-3.0）。',
        items: [
          '**安装Piper：** `pip install piper-tts`',
          '**下载声音：** `python3 -m piper_tts.download_voices zh_CN-huayan-medium --data-dir voices`（下面脚本用`en_US-lessac-medium`；各声音许可证不同）。',
          '**测试：** `python3 -m piper_tts -m voices/zh_CN-huayan-medium.onnx -f test.wav -- "你好，需要我帮忙吗？"`，然后播放test.wav。',
          '**音频输出：** Piper输出WAV或原始PCM。可用`aplay`（Linux）、`afplay`（Mac）或Python的`sounddevice`库播放。',
          '**其他声音：** coqui-tts是持续维护的Coqui TTS分支。先安装PyTorch，再运行 `pip install coqui-tts` 和 `tts --model_name tts_models/en/vctk/vits --speaker_idx p225 --text "Hello" --out_path test.wav`。它比Piper更重。',
          '**语音选择：** 语音助手选择中等质量语音而非高质量 — 中等质量速度更快，通过扬声器播放时差异可忽略不计。',
        ],
      },
      step4Pipeline: {
        id: 'step4-pipeline',
        title: '步骤4：连接流水线',
        content:
          'Python编排器连接STT → LLM → TTS。脚本从麦克风采集音频，用Whisper转写，将文本发送给Ollama，用Piper将响应转换为语音并播放。请先安装脚本导入的Python包：`pip install sounddevice soundfile numpy requests`。',
        codeBlock: `#!/usr/bin/env python3
"""Minimal offline voice assistant: Whisper STT + Ollama LLM + Piper TTS."""

import os
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

SAMPLE_RATE = 16000
RECORD_SECONDS = 5
OLLAMA_URL = "http://localhost:11434/api/chat"
# Windows (Visual Studio build): usually ./whisper.cpp/build/bin/Release/whisper-cli.exe
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"
PIPER_VOICE = "voices/en_US-lessac-medium.onnx"
SYSTEM_PROMPT = (
    "You are a helpful voice assistant. Keep responses to 1-3 sentences. "
    "Never use markdown, bullet points, or formatting. Speak naturally."
)

conversation_history = []

def record_audio(seconds: int = RECORD_SECONDS) -> np.ndarray:
    print("Listening...")
    audio = sd.rec(int(seconds * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
    sd.wait()
    return audio

def transcribe(audio: np.ndarray) -> str:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    # Use the file only after it is closed (required on Windows)
    sf.write(path, audio, SAMPLE_RATE)
    result = subprocess.run(
        [WHISPER_BIN, "-m", WHISPER_MODEL, "-f", path, "--no-timestamps", "--no-prints"],
        capture_output=True, encoding="utf-8", check=True
    )
    os.remove(path)
    return result.stdout.strip()

def ask_llm(text: str) -> str:
    conversation_history.append({"role": "user", "content": text})
    response = requests.post(OLLAMA_URL, json={
        "model": "llama3.1:8b",
        "messages": [{"role": "system", "content": SYSTEM_PROMPT}] + conversation_history,
        "options": {"temperature": 0.4, "num_predict": 150},
        "keep_alive": -1,
        "stream": False,
    }, timeout=120)
    response.raise_for_status()
    reply = response.json()["message"]["content"]
    conversation_history.append({"role": "assistant", "content": reply})
    return reply

def speak(text: str) -> None:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    subprocess.run(
        [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", path, "--", text],
        check=True
    )
    data, sr = sf.read(path)
    sd.play(data, sr)
    sd.wait()
    os.remove(path)

def main():
    print("Voice assistant ready. Press Ctrl+C to stop.")
    while True:
        audio = record_audio()
        transcript = transcribe(audio)
        if not transcript or len(transcript) < 3:
            continue
        print(f"You: {transcript}")
        response = ask_llm(transcript)
        print(f"Assistant: {response}")
        speak(response)

if __name__ == "__main__":
    main()`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'note',
            text: '这是为便于理解的最小流程，按固定时长录音。实际使用时应借助VAD（语音活动检测）录到说话结束。faster-whisper内置Silero VAD；whisper.cpp提供whisper-stream示例和--vad选项。',
          },
        ],
      },
      step5WakeWord: {
        id: 'step5-wake-word',
        title: '步骤5：唤醒词检测',
        content:
          '**唤醒词检测器持续运行轻量模型，仅在检测到选定短语时触发完整流水线。** 没有它，Whisper将持续运行 — 消耗更多CPU/GPU并在背景噪音上产生更多误触发。',
        items: [
          '**openWakeWord（代码：Apache 2.0；预训练模型：CC BY-NC-SA 4.0，非商用）：** 预训练模型仅限非商业使用；商用前请在[openWakeWord仓库](https://github.com/dscripka/openWakeWord)核对许可证。它在CPU上运行，自带"hey jarvis"模型（英语）。用 `pip install openwakeword` 安装，再执行一次 `openwakeword.utils.download_models()` 下载模型。',
          '**Porcupine（Picovoice）：** 专有唤醒词引擎，内置"jarvis"等关键词。Picovoice于2026年6月30日结束免费套餐并停用其AccessKey（[见Home Assistant社区的说明](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382)）。请核对当前商业条款。',
          '**集成模式：** 在循环中运行OpenWakeWord/Porcupine。检测到唤醒词时播放"叮"声（用户反馈），然后为单次查询触发Whisper + LLM + TTS流水线。TTS播放后返回唤醒词监听。',
          '**常驻负载：** openWakeWord项目称树莓派3的单个核心可实时运行15–20个模型，因此在Pi 5上跑一个唤醒词负担很轻。',
          '**自定义唤醒词（openWakeWord）：** 项目提供Google Colab笔记本，可用合成语音在1小时内训练模型；某些环境下效果可能较弱，请在自己的房间里测试。',
        ],
      },
      latencyOptimization: {
        id: 'latency',
        title: '延迟优化',
        content:
          '**1–2秒目标在台式机硬件上通过正确配置可以实现。** 延迟分布在三个层：',
        image: '/images/build-local-voice-assistant-2026-latency-by-hardware-zh.svg',
        imageCaption:
          '按硬件级别划分的语音助手端到端延迟：Raspberry Pi 5（8GB）为5–8秒，迷你主机（16GB内存）为3–5秒，搭载RTX 3060 12GB的台式机为1–2秒，Mac mini M6（16GB）为1–1.5秒，为这些级别中的最低值。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'STT增加0.2–0.5秒，LLM首token延迟增加0.5–1.5秒，TTS增加0.1–0.3秒 — 台式机GPU总计1–2秒。',
          },
          {
            type: 'plain-terms',
            text: 'LLM是最大瓶颈。最有效的优化是在LLM生成token的同时开始流式传输TTS输出 — 用户在LLM写完之前就开始听到答案。',
          },
        ],
        items: [
          '**STT优化（约0.2–0.5秒）：** 使用Whisper small而非large-v3。在传给Whisper前用VAD剪除静音 — 更短的音频 = 更快的转写。',
          '**LLM优化（首个token约0.5–1.5秒）：** 在第一个问题前加载模型并保持驻留（`keep_alive: -1`；默认情况下Ollama会在几分钟空闲后卸载模型）。使用Q4量化，并用`num_predict` 100–150限制回复。',
          '**流式LLM → TTS：** 逐token流式传输LLM输出。在每个完整句子（句号/问号结尾检测）开始TTS。这将感知延迟减少0.3–0.7秒 — 用户在LLM仍在生成结尾时就开始听到答案开头。',
          '**TTS优化（约0.1–0.3秒）：** 让Piper常驻（Web服务器或Python API），不要每句重新启动。`--output-raw`可边生成边播放。',
          '**让模型常驻内存：** 设置Ollama的`keep_alive`，让Whisper作为常驻进程运行，避免在提问之间重新加载。',
          '**各档目标延迟：** Pi 5：5–8秒（非对话场景）。迷你主机CPU：3–5秒（勉强对话）。台式机GPU：1–2秒（自然）。Mac M6：1–1.5秒（优秀）。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与安全',
        content:
          '**在正确组装的本地语音助手中，推理在您的硬件上运行，默认不会向云服务发送音频或文本。** 所有处理 — 音频采集、语音识别、LLM推理和TTS — 完全在您的硬件上运行。',
        items: [
          '**用Wireshark验证：** 在对话时监控网络接口，不应有音频或转写内容离开本机；除非屏蔽，更新检查仍可能出现。另请确认Ollama只监听localhost（默认设置），有公网IP时尤其要注意。',
          '**无音频存储：** whisper.cpp和faster-whisper默认不写入音频文件 — 在内存中处理。本指南中的Python编排器为whisper.cpp写入临时WAV文件，转写后删除。',
          '**无会话历史存储：** 示例脚本中的会话历史仅在内存中，重启时重置。如需持久历史，使用本地数据库和静态加密实现显式存储。',
          '**合规性：** 由于推理在本地进行，纯内部使用的本地语音助手在推理层面可能无需处理者协议；这取决于您的具体配置，不构成法律建议。您的运营是否合规，仍取决于法律依据、技术和组织措施以及处理目的。',
          '**网络隔离：** 为最大化隐私，添加防火墙规则阻止来自助手进程的出站流量。Ollama和whisper.cpp在模型下载后不需要网络访问，可正常运行。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '本地语音助手能用于智能家居控制吗？',
            a: '可以，如果您的智能家居系统有本地API。Home Assistant（HASS）有出色的本地集成功能 — 您可以在LLM解释命令后从编排器调用HASS REST API。LLM作为意图解析器：「打开客厅灯」→ 结构化JSON → HASS API调用。对于没有本地API支持的专有智能家居系统（Ring、Nest、Philips Hue云端），无法在没有互联网的情况下进行本地集成。',
          },
          {
            q: '本地语音助手支持多少种语言？',
            a: 'Whisper支持99种语言，Piper提供40多种语言的声音。限制通常在LLM：Meta为Llama 3.1列出的支持语言是英语、德语、法语、意大利语、葡萄牙语、印地语、西班牙语和泰语。使用中文等其他语言时，请选择模型卡中明确支持该语言的模型，并确认Piper有相应声音。',
          },
          {
            q: '实现2秒以内延迟的最低硬件配置是？',
            a: 'Mac mini M6（16 GB，$899）或装有NVIDIA RTX 3060 12 GB的台式机（二手显卡$310–350）通常能达到1–2秒。运行Q4的Llama 3.1 8B最好有8 GB以上显存或统一内存，Whisper最好有Metal或CUDA加速。没有GPU的16 GB迷你主机（$439）通常需要3–5秒，可用但明显更慢。',
          },
          {
            q: 'Whisper + LLM + Piper流水线在Windows上能运行吗？',
            a: '可以。whisper.cpp用CMake和Visual Studio编译，Ollama在Windows 10/11上原生运行，Piper用pip安装。Python编排脚本用sounddevice录音。如果不想编译且有NVIDIA GPU，可用faster-whisper（pip install）。脚本中的 WHISPER_BIN 要指向whisper-cli.exe；用Visual Studio编译时它通常位于 build\\bin\\Release。',
          },
          {
            q: '如何为本地语音助手添加网络搜索功能？',
            a: '给编排脚本接一个搜索工具，把结果放进提示词。自托管的SearXNG是常见选择；此时搜索请求会离开你的网络，与其他环节不同。查询自己的文档可用AnythingLLM、PrivateGPT等本地RAG。搜索会增加延迟。',
          },
          {
            q: 'Whisper和Piper有什么区别？',
            a: '两者任务相反，不能互相替代。Whisper是语音识别，把你的声音转成文字；Piper是语音合成，把LLM的回复变成声音。语音助手两者都需要，中间是LLM。',
          },
          {
            q: '本地语音识别该用哪个模型？',
            a: '先用whisper.cpp运行Whisper small，如果中文或带口音的语音转写错误太多，再换large-v3-turbo。其他可本地运行的开放模型有[Voxtral Mini 3B](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507)（Mistral，Apache 2.0）和[Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3)（NVIDIA，CC BY 4.0，面向欧洲语言）；中文场景建议用Whisper。PromptQuorum未在本流程中测试这两个模型。',
          },
          {
            q: '不写代码、没有GPU也能做本地语音助手吗？',
            a: '如果主要用于智能家居，可以。[Home Assistant](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)提供本地Assist流程，使用Piper搭配Speech-to-Phrase（固定指令）或Whisper。其文档称Whisper在树莓派4上处理一条指令约8秒，在Intel NUC上不到1秒。本指南的Python流程没有GPU也能运行，只是更慢。',
          },
          {
            q: '本地语音助手也受数据保护法约束吗？',
            a: '本地推理意味着音频和文字不交给第三方AI服务商。是否符合个人信息保护法等法规，仍取决于使用目的、合法性基础和安全措施，尤其是在录到他人或用于企业时。本文不构成法律意见。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '参考资料',
        items: [
          '[whisper.cpp (GitHub)](https://github.com/ggml-org/whisper.cpp) — 源码、CMake编译、模型、VAD和whisper-stream。',
          '[Ollama Library](https://ollama.com/library) — 模型标签和下载大小。',
          '[Piper (OHF-Voice/piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — 当前Piper开发（GPL-3.0）、声音和命令行。',
          '[openWakeWord (GitHub)](https://github.com/dscripka/openWakeWord) — 代码、预训练模型许可证、自定义训练。',
          '[Porcupine (GitHub)](https://github.com/Picovoice/porcupine) — 唤醒词SDK。',
          '[Home Assistant Community: Porcupine Free Tier](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382) — Picovoice免费套餐结束通知。',
          '[Home Assistant: Local Assist pipeline](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Speech-to-Phrase与Whisper流程设置。',
          '[coqui-tts (idiap, GitHub)](https://github.com/idiap/coqui-ai-TTS) — 持续维护的Coqui TTS分支。',
          '[Voxtral Mini 3B (Hugging Face)](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) — 模型卡。',
          '[Parakeet TDT 0.6B v3 (Hugging Face)](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) — 模型卡。',
          '[Apple: Mac mini](https://www.apple.com/shop/buy-mac/mac-mini) — 标价，2026年12月13日。',
          '[Raspberry Pi 5: Engadget](https://engadget.com/2332116/raspberry-pi-5-price-increase) — 8 GB主板价格，2026年12月。',
          '[Beelink](https://www.bee-link.com) — Beelink EQR5 16 GB标价，2026年12月13日。',
          '[InsiderLLM: used GPU guide](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) — 二手RTX 3060成交价，2026年11月17–26日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[本地语音识别2026：Whisper.cpp vs faster-whisper](/zh/power-local-llm/local-whisper-stt-comparison) — 此流水线STT层的深度解析。',
          '[本地TTS与语音克隆2026：Piper vs Coqui vs XTTS v2](/zh/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — TTS层与语音克隆选项的深度解析。',
          '[本地多模态AI流水线2026](/zh/power-local-llm/local-multimodal-pipeline-voice-vision-text) — 为此语音流水线添加视觉模型支持。',
          '[如何安装Ollama](/zh/local-llms/how-to-install-ollama) — Ollama安装与模型管理。',
          '[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide) — 完整语音 + LLM流水线的硬件选型。',
          '[在手机上构建本地语音助手](/zh/power-local-llm/voice-assistant-local-mobile-offline) — 本指南的移动版（iPhone + Android）。',
        ],
      },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: 'Crea un asistente de voz completamente offline en 2026: Whisper + LLM + Piper (paso a paso)',
    seoTitle: 'Asistente de voz local 2026: Whisper + LLM + Piper TTS',
    intro:
      'Un asistente de voz totalmente sin conexión en 2026 combina tres componentes: whisper.cpp para el reconocimiento de voz, un LLM local (Llama 3.1 8B, Ministral 3 8B o Phi-4-mini con Ollama) para razonar y Piper TTS para la voz de salida. En un PC con GPU, la latencia total suele ser de 1–2 segundos. En un Mac mini M6 suele quedar por debajo de 1,5 segundos. En una Raspberry Pi 5 es de unos 5–8 segundos: sirve para consultas de manos libres, no para conversar. Esta guía recorre cada capa con tablas de hardware, código del orquestador en Python, palabra de activación y técnicas para reducir la latencia.',
    metaDescription:
      'whisper.cpp (STT), Ollama + Llama 3.1 8B (razonamiento) y Piper TTS (audio). Latencia 1–2 s en GPU. Orquestador Python y palabra de activación. 2026.',
    heroImage: '/images/build-local-voice-assistant-2026-hardware-tiers-hero-es.webp',
    twitterDescription:
      'Asistente de voz offline DIY en 2026: Whisper STT + LLM local + Piper TTS. Sin nube, sin suscripción. Guía completa con especificaciones de hardware, código Python y configuración de palabra de activación.',
    audience:
      'Desarrolladores y aficionados que quieren un asistente de voz privado y completamente offline — un reemplazo de Siri o Alexa que funciona localmente en hardware propio después de la configuración.',
    readTime: '14 min de lectura',
    educationalLevel: 'Advanced',
    primaryTerm: 'asistente de voz offline',
    targetKeywords: [
      'crear asistente de voz offline 2026',
      'pipeline whisper llm piper',
      'asistente de voz local python',
      'asistente de voz privado sin nube',
      'whisper.cpp ollama piper',
      'asistente de voz open source 2026',
      'asistente de voz DIY raspberry pi',
      'alternativa alexa offline',
    ],
    current_models_mentioned: [
      'whisper.cpp large-v3',
      'Whisper small',
      'Whisper base',
      'Llama 3.1 8B',
      'Phi-4',
      'Phi-4-mini 3.8B',
      'Ministral 3 8B',
      'Piper TTS',
      'Coqui TTS',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi 5 (8 GB)',
      'Mini PC (16 GB RAM)',
      'NVIDIA RTX 3060 12 GB',
      'Mac mini M6 (16 GB)',
    ],
    leadAnswerBlock:
      '**Un asistente de voz totalmente sin conexión en 2026 necesita tres componentes: whisper.cpp para el reconocimiento de voz, un LLM local con Ollama para razonar y Piper TTS para la voz de salida.** Un orquestador en Python los conecta: graba audio, lo transcribe, envía el texto al LLM y convierte la respuesta en voz. En un PC con una RTX 3060 de 12 GB, la latencia suele ser de 1–2 segundos con Llama 3.1 8B y Whisper small. En un Mac mini M6 (16 GB) suele ser de 1–1,5 segundos. En una Raspberry Pi 5 (8 GB) es de unos 5–8 segundos con Phi-4-mini 3.8B, con paciencia. Añade un detector de palabra de activación como openWakeWord para que escuche siempre sin ejecutar Whisper sin parar.',
    quickAnswerTop: {
      es: {
        question: '¿Cómo se construye un asistente de voz completamente offline en 2026?',
        answer:
          'Combina tres componentes: whisper.cpp (voz a texto), un LLM local con Ollama (razonamiento) y Piper TTS (texto a voz). Un orquestador en Python los conecta: micrófono → Whisper → texto → LLM de Ollama → respuesta → Piper → altavoz. Un detector de palabra de activación evita ejecutar Whisper de forma continua. Cuenta con 8–16 GB de RAM (PC) o al menos 8 GB de VRAM. Precios a 13 de diciembre de 2026: Raspberry Pi 5 8 GB 175 $ (solo placa, precio oficial en EE. UU.), mini PC 16 GB 439 $ (precio de EE. UU.), RTX 3060 12 GB usada 310–350 $ (solo tarjeta, ventas en EE. UU. del 17 al 26 de noviembre de 2026), Mac mini M6 16 GB 1.069 €.',
        bullets: [
          'Capa 1 — STT: whisper.cpp (multiplataforma, Metal en Mac) o faster-whisper (GPU NVIDIA).',
          'Capa 2 — LLM: Ollama + Llama 3.1 8B (PC), Phi-4-mini (Pi/portátil) o Ministral 3 8B (GPU).',
          'Capa 3 — TTS: Piper (rápido, CPU, cualquier hardware), coqui-tts (más pesado, mejor con GPU).',
          'Pegamento: orquestador Python — captura de audio → STT → LLM → TTS → reproducción.',
          'Palabra de activación: openWakeWord (código Apache 2.0; modelos preentrenados CC BY-NC-SA 4.0, no comercial). Porcupine (Picovoice) es comercial; su plan gratuito terminó el 30 de junio de 2026.',
          'Latencia: 1–2 s en GPU de sobremesa / Mac M6. 5–8 s en Raspberry Pi 5.',
          'Precios: Raspberry Pi 5 175 $, mini PC 439 $, RTX 3060 usada 310–350 $ (solo tarjeta), Mac mini M6 1.069 €.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: '¿Por qué construir un asistente de voz local?', anchor: '#why-build' },
      { label: 'La arquitectura de tres capas', anchor: '#architecture' },
      { label: 'Requisitos de hardware', anchor: '#hardware' },
      { label: 'Paso 1: Configurar el reconocimiento de voz', anchor: '#step1-stt' },
      { label: 'Paso 2: Configurar el LLM local', anchor: '#step2-llm' },
      { label: 'Paso 3: Configurar la síntesis de voz', anchor: '#step3-tts' },
      { label: 'Paso 4: Conectar el pipeline', anchor: '#step4-pipeline' },
      { label: 'Paso 5: Detección de palabra de activación', anchor: '#step5-wake-word' },
      { label: 'Optimización de latencia', anchor: '#latency' },
      { label: 'Privacidad y seguridad', anchor: '#privacy' },
      { label: 'Preguntas frecuentes', anchor: '#faq' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'Lectura relacionada', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        title: 'Puntos clave',
        items: [
          '**El stack del asistente de voz offline es: whisper.cpp → Ollama LLM → Piper TTS, orquestado por un script Python.** whisper.cpp, Ollama y Piper son software open-source y funcionan offline una vez instalados; los pesos del LLM siguen su propia licencia (por ejemplo, la licencia comunitaria de Llama 3.1; MIT en Phi-4).',
          '**Latencia de extremo a extremo en GPU de escritorio (RTX 3060 12 GB): normalmente 1–2 segundos.** Una latencia en este rango suele sentirse natural en la interacción de voz; PromptQuorum no la ha comparado con Alexa ni con Google Assistant. Usa Whisper small y Llama 3.1 8B para este resultado.',
          '**La Raspberry Pi 5 (8 GB) es una plataforma viable pero lenta.** Con Phi-4-mini 3.8B y Whisper base, la latencia suele ser de unos 5–8 segundos. Útil para consultas manos libres en las que el usuario acepta una pausa más larga, no para conversaciones.',
          '**El Mac mini M6 (16 GB, 1.069 €) es la vía lista para usar más sencilla hacia una latencia baja.** Ejecuta Ollama y whisper.cpp con aceleración Metal sobre memoria unificada, con una latencia típica de unos 1–1,5 segundos con Llama 3.1 8B. Si ya tienes un PC, añadir una RTX 3060 12 GB usada cuesta menos. Son valores orientativos; PromptQuorum no ha probado este flujo en el M6.',
          '**Añade una palabra de activación para no ejecutar Whisper sin parar.** openWakeWord (código Apache 2.0, modelos preentrenados CC BY-NC-SA 4.0 no comerciales, palabras propias) es una opción de código abierto muy usada; revisa la licencia antes de un uso comercial. Picovoice cerró el plan gratuito de Porcupine el 30 de junio de 2026, así que ahora requiere un acuerdo comercial.',
          '**Las alucinaciones de Whisper con el silencio son un problema habitual.** Puede transcribir el silencio como muletillas o frases sueltas. Usa detección de actividad de voz (whisper.cpp `--vad`) o un umbral de energía antes de transcribir.',
          '**La inferencia se ejecuta en local; esta configuración no envía audio ni texto a un servicio en la nube por defecto.** Ollama aún puede comprobar actualizaciones, Porcupine (si lo usas) valida su clave en línea y los modelos se descargan durante la instalación, salvo que bloquees el tráfico saliente. Verifica con Wireshark tras el montaje. El procesamiento local elimina la cuestión de la transferencia a terceros y del encargado del tratamiento en la capa de inferencia; que tu operación cumpla el RGPD sigue dependiendo de la base jurídica, las medidas técnicas y organizativas y la finalidad. No es asesoramiento jurídico.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Capa STT:** whisper.cpp (mejor para Apple Silicon y hardware embebido), faster-whisper (mejor para pipelines Python con GPU NVIDIA).',
          '**Capa LLM:** Ollama con Llama 3.1 8B (4,9 GB), Ministral 3 8B (6,0 GB) o Phi-4-mini 3.8B (2,5 GB) para hardware modesto.',
          '**Capa TTS:** Piper (rápido, en CPU, incluida la Raspberry Pi), coqui-tts (fork mantenido de Coqui, más pesado).',
          '**Palabra de activación:** openWakeWord (código Apache 2.0, modelos no comerciales, sin conexión), Porcupine (comercial).',
          '**Hardware mínimo:** Raspberry Pi 5 con 8 GB de RAM (175 $, solo placa) para 5–8 segundos de latencia.',
          '**Hardware recomendado:** Mac mini M6 16 GB (1.069 €) o un PC con RTX 3060 12 GB usada (310–350 $ la tarjeta) para 1–2 segundos.',
          '**Idiomas:** Whisper reconoce 99 idiomas. Piper tiene voces en más de 40 idiomas. El rendimiento del LLM varía según el idioma.',
        ],
      },
      whyBuild: {
        id: 'why-build',
        title: '¿Por qué construir un asistente de voz local?',
        content:
          'Alexa, Siri y Google Assistant enrutan la mayoría de las solicitudes de voz a través de servidores en la nube (consulta la documentación de privacidad vigente de cada proveedor). Un asistente de voz local procesa todo en tu propio hardware.',
        items: [
          '**Privacidad:** Por defecto, ningún audio sale de tu casa. No se almacena audio de la palabra de activación en la nube. Sin historial de conversaciones en servidores de terceros. Fundamental para profesionales de la salud, abogados, periodistas y cualquier persona con trabajo sensible.',
          '**Coste:** el software de esta pila no tiene cuota de suscripción. Pagas el hardware una vez y después la electricidad.',
          '**Personalización:** Elige tu palabra de activación, personalidad, system prompt y funcionalidades. Añade comandos personalizados, conecta sistemas de domótica local e integra APIs locales.',
          '**Funcionamiento offline:** Funciona sin internet. Un corte de luz (con SAI) + un corte de internet: tu asistente local sigue funcionando. Útil en cabañas, ubicaciones remotas y para preparación ante emergencias.',
          '**Lo que pierdes:** Búsqueda web, integración de domótica con nubes propietarias, sincronización de calendarios con servicios en la nube y los años de ajuste con RLHF que hacen que Alexa/Siri sean fluidos en casos límite.',
          '**Integración con smart home:** Conecta tu asistente de voz local directamente a Home Assistant para controlar luces, termostatos y sensores por voz — la inferencia se ejecuta offline. Ver [asistente de voz local para smart home →](/es/smart-home/local-voice-assistant-smart-home) para la guía completa de configuración Piper + Whisper + Home Assistant.',
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'La arquitectura de tres capas',
        content:
          '**El asistente de voz offline consta de tres capas independientes conectadas por un orquestador Python.**',
        image: '/images/build-local-voice-assistant-2026-pipeline-architecture-es.svg',
        imageCaption:
          'Pipeline del asistente de voz offline: whisper.cpp para el reconocimiento de voz, Ollama con Llama 3.1 8B para el razonamiento, y Piper TTS para la síntesis de voz, conectados por un orquestador Python con una puerta opcional de palabra de activación (OpenWakeWord o Porcupine).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Micrófono → whisper.cpp (STT) → LLM de Ollama → Piper TTS → altavoz: tres componentes independientes unidos por un orquestador corto en Python.',
          },
          {
            type: 'plain-terms',
            text: 'Piénsalo como una cadena de relevos telefónica: tú hablas, Whisper lo escribe, el LLM piensa una respuesta y la escribe, Piper la lee en voz alta. Cada paso es un programa independiente; Python pasa el texto entre ellos.',
          },
        ],
        items: [
          '**Capa 1 — STT (reconocimiento de voz):** whisper.cpp o faster-whisper. Convierte el audio del micrófono en texto. Funciona offline, sin red.',
          '**Capa 2 — LLM (razonamiento):** Ollama con Llama 3.1 8B, Ministral 3 8B o Phi-4-mini. Recibe el texto transcrito, el historial y el prompt de sistema y genera la respuesta. Funciona sin conexión.',
          '**Capa 3 — TTS (síntesis de voz):** Piper o Coqui TTS. Convierte el texto de respuesta del LLM en audio y lo reproduce por el altavoz. Funciona offline, sin red.',
          '**Orquestador:** Un script Python que conecta los tres: captura el audio del micrófono → lo pasa al STT → pasa la transcripción al LLM → pasa la respuesta al TTS → reproduce el audio.',
          '**Palabra de activación opcional:** Un detector ligero siempre activo (OpenWakeWord, Porcupine) que activa el pipeline completo solo cuando se detecta la frase de activación. Sin esto, el orquestador ejecuta whisper.cpp continuamente — consumiendo más CPU y generando más falsos positivos.',
        ],
      },
      hardware: {
        id: 'hardware',
        title: 'Requisitos de hardware',
        content:
          'Cuatro niveles de hardware, de menor a mayor rendimiento. Todos ejecutan la pila completa Whisper + LLM + Piper. Las latencias son valores orientativos por clase de hardware, no medidos por PromptQuorum. Fecha de los precios: 13 de diciembre de 2026 (RTX 3060 usada: ventas en EE. UU. del 17 al 26 de noviembre de 2026).',
        columns: ['Configuración', 'Modelo STT', 'Modelo LLM', 'TTS', 'Precio del hardware', 'Latencia extremo a extremo'],
        rows: [
          {
            'Configuración': 'Raspberry Pi 5 (8 GB)',
            'Modelo STT': 'Whisper base (CPU)',
            'Modelo LLM': 'Phi-4-mini 3.8B Q4',
            'TTS': 'Piper (CPU)',
            'Precio del hardware': '175 $ (solo placa)',
            'Latencia extremo a extremo': '5–8 s',
          },
          {
            'Configuración': 'Mini PC (16 GB RAM)',
            'Modelo STT': 'Whisper small (CPU)',
            'Modelo LLM': 'Llama 3.1 8B Q4 (CPU)',
            'TTS': 'Piper (CPU)',
            'Precio del hardware': '439 $ (Beelink EQR5)',
            'Latencia extremo a extremo': '3–5 s',
          },
          {
            'Configuración': 'Escritorio (RTX 3060 12 GB)',
            'Modelo STT': 'Whisper small (GPU)',
            'Modelo LLM': 'Llama 3.1 8B Q4 (GPU)',
            'TTS': 'Piper o Coqui (CPU/GPU)',
            'Precio del hardware': '310–350 $ (GPU usada)',
            'Latencia extremo a extremo': '1–2 s',
          },
          {
            'Configuración': 'Mac mini M6 (16 GB)',
            'Modelo STT': 'Whisper small (Metal)',
            'Modelo LLM': 'Llama 3.1 8B (Metal)',
            'TTS': 'Piper (CPU)',
            'Precio del hardware': '1.069 € (16 GB)',
            'Latencia extremo a extremo': '1–1,5 s',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'El Mac mini M6 es un equipo completo que debería bajar de 2 segundos de latencia sin tarjeta gráfica ni controladores NVIDIA. Tiene ventilador y ejecuta Whisper y Ollama sobre la misma memoria unificada. El precio del nivel de sobremesa cubre solo la tarjeta usada, no el PC.',
          },
        ],
      },
      step1STT: {
        id: 'step1-stt',
        title: 'Paso 1: Configurar el reconocimiento de voz',
        content:
          'Instala whisper.cpp para Apple Silicon y hardware embebido; instala faster-whisper para configuraciones con GPU NVIDIA.',
        items: [
          '**Instalar whisper.cpp:** `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`',
          '**Descargar el modelo:** `sh ./models/download-ggml-model.sh small` (466 MiB en disco, unos 852 MB en memoria)',
          '**Probar la transcripción:** `./build/bin/whisper-cli -m models/ggml-small.bin -f samples/jfk.wav` debe mostrar la frase pronunciada.',
          '**Aceleración en Mac:** Apple Silicon usa Metal por defecto. Para Core ML ejecuta `bash ./models/generate-coreml-model.sh small` y compila con `cmake -B build -DWHISPER_COREML=1`.',
          '**Elegir modelo Whisper:** base para Raspberry Pi (unos 388 MB), small como término medio (unos 852 MB), large-v3 para máxima precisión (unos 3,9 GB) o large-v3-turbo (descarga de 1,5 GiB) para un modelo grande más rápido.',
          '**Gestionar el silencio:** activa la detección de voz con `--vad --vad-model <model>` (Silero VAD) para que los silencios no se transcriban como texto inventado.',
          '**Probar con una grabación de 10 segundos:** graba una frase de prueba en WAV de 16 bits y revisa la transcripción, con ruido de fondo y en voz baja.',
        ],
      },
      step2LLM: {
        id: 'step2-llm',
        title: 'Paso 2: Configurar el LLM local',
        content:
          'Instala Ollama y descarga el modelo LLM. Configura un system prompt para el comportamiento del asistente de voz — respuestas más cortas, sin markdown, personalidad adecuada.',
        items: [
          '**Instalar Ollama:** descárgalo en ollama.com. Disponible para macOS, Linux y Windows.',
          '**Descargar un modelo:** `ollama pull llama3.1:8b` (recomendado), `ollama pull ministral-3:8b` o `ollama pull phi4-mini` (2,5 GB, hardware modesto). Modelos pequeños más nuevos como Qwen3.5 o Gemma 4 son intercambiables; PromptQuorum no los ha probado en este flujo.',
          '**Probar:** `ollama run llama3.1:8b "What is the capital of France?"` — verifica que la respuesta es precisa y rápida.',
          '**System prompt para voz:** Usa un system prompt corto y directivo: "Eres un asistente de voz útil. Mantén las respuestas concisas — máximo 1–3 oraciones. Nunca uses listas, markdown ni formato. Habla de forma natural como en una conversación."',
          '**Temperatura:** ajusta `temperature` a 0,3–0,5 en las `options` de la API para respuestas de voz más previsibles.',
          '**Máximo de tokens:** limita la longitud con la opción `num_predict` (por ejemplo 150); las respuestas largas tardan más en sintetizarse y suenan poco naturales.',
        ],
      },
      step3TTS: {
        id: 'step3-tts',
        title: 'Paso 3: Configurar la síntesis de voz',
        content:
          'Instala Piper en todos los niveles de hardware. Funciona en CPU, incluida la Raspberry Pi, sin GPU. El desarrollo pasó del repositorio archivado rhasspy/piper a OHF-Voice/piper1-gpl (GPL-3.0).',
        items: [
          '**Instalar Piper:** `pip install piper-tts`',
          '**Descargar una voz:** `python3 -m piper_tts.download_voices es_ES-davefx-medium --data-dir voices` (el script de abajo usa `en_US-lessac-medium`; las licencias de las voces varían).',
          '**Probar:** `python3 -m piper_tts -m voices/es_ES-davefx-medium.onnx -f test.wav -- "Hola, ¿en qué puedo ayudarte?"` y reproduce test.wav.',
          '**Salida de audio:** Piper genera WAV o PCM sin procesar. Reprodúcelo con `aplay` (Linux), `afplay` (Mac) o la librería `sounddevice` de Python.',
          '**Otras voces:** coqui-tts, el fork mantenido de Coqui TTS. Instala PyTorch, luego `pip install coqui-tts` y `tts --model_name tts_models/en/vctk/vits --speaker_idx p225 --text "Hello" --out_path test.wav`. Es más pesado que Piper.',
          '**Selección de voz:** Para asistentes de voz, elige una voz de calidad media en lugar de alta — las voces medias son más rápidas y la diferencia es insignificante a través de un altavoz.',
        ],
      },
      step4Pipeline: {
        id: 'step4-pipeline',
        title: 'Paso 4: Conectar el pipeline',
        content:
          'Un orquestador Python conecta STT → LLM → TTS. El script captura el audio del micrófono, lo transcribe con Whisper, envía la transcripción a Ollama, convierte la respuesta en voz con Piper y la reproduce. Instala primero los paquetes de Python que importa el script: `pip install sounddevice soundfile numpy requests`.',
        codeBlock: `#!/usr/bin/env python3
"""Minimal offline voice assistant: Whisper STT + Ollama LLM + Piper TTS."""

import os
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

SAMPLE_RATE = 16000
RECORD_SECONDS = 5
OLLAMA_URL = "http://localhost:11434/api/chat"
# Windows (Visual Studio build): usually ./whisper.cpp/build/bin/Release/whisper-cli.exe
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"
PIPER_VOICE = "voices/en_US-lessac-medium.onnx"
SYSTEM_PROMPT = (
    "You are a helpful voice assistant. Keep responses to 1-3 sentences. "
    "Never use markdown, bullet points, or formatting. Speak naturally."
)

conversation_history = []

def record_audio(seconds: int = RECORD_SECONDS) -> np.ndarray:
    print("Listening...")
    audio = sd.rec(int(seconds * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
    sd.wait()
    return audio

def transcribe(audio: np.ndarray) -> str:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    # Use the file only after it is closed (required on Windows)
    sf.write(path, audio, SAMPLE_RATE)
    result = subprocess.run(
        [WHISPER_BIN, "-m", WHISPER_MODEL, "-f", path, "--no-timestamps", "--no-prints"],
        capture_output=True, encoding="utf-8", check=True
    )
    os.remove(path)
    return result.stdout.strip()

def ask_llm(text: str) -> str:
    conversation_history.append({"role": "user", "content": text})
    response = requests.post(OLLAMA_URL, json={
        "model": "llama3.1:8b",
        "messages": [{"role": "system", "content": SYSTEM_PROMPT}] + conversation_history,
        "options": {"temperature": 0.4, "num_predict": 150},
        "keep_alive": -1,
        "stream": False,
    }, timeout=120)
    response.raise_for_status()
    reply = response.json()["message"]["content"]
    conversation_history.append({"role": "assistant", "content": reply})
    return reply

def speak(text: str) -> None:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    subprocess.run(
        [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", path, "--", text],
        check=True
    )
    data, sr = sf.read(path)
    sd.play(data, sr)
    sd.wait()
    os.remove(path)

def main():
    print("Voice assistant ready. Press Ctrl+C to stop.")
    while True:
        audio = record_audio()
        transcript = transcribe(audio)
        if not transcript or len(transcript) < 3:
            continue
        print(f"You: {transcript}")
        response = ask_llm(transcript)
        print(f"Assistant: {response}")
        speak(response)

if __name__ == "__main__":
    main()`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'note',
            text: 'Este flujo mínimo graba fragmentos de duración fija. En producción usa detección de actividad de voz (VAD) para grabar hasta que termine la frase. faster-whisper incluye Silero VAD; whisper.cpp ofrece el ejemplo whisper-stream y la opción --vad.',
          },
        ],
      },
      step5WakeWord: {
        id: 'step5-wake-word',
        title: 'Paso 5: Detección de palabra de activación',
        content:
          '**Un detector de palabra de activación ejecuta un modelo ligero de forma continua y activa el pipeline completo solo cuando detecta tu frase elegida.** Sin él, Whisper se ejecuta continuamente — consumiendo más CPU/GPU y generando más falsos positivos con el ruido de fondo.',
        items: [
          '**openWakeWord (código: Apache 2.0; modelos preentrenados: CC BY-NC-SA 4.0, no comercial):** los modelos preentrenados solo permiten uso no comercial; revisa la licencia en el [repositorio de openWakeWord](https://github.com/dscripka/openWakeWord) antes de un uso comercial. Funciona en CPU e incluye un modelo "hey jarvis" (inglés). Instala con `pip install openwakeword` y descarga los modelos una vez con `openwakeword.utils.download_models()`.',
          '**Porcupine (Picovoice):** motor propietario con palabras integradas como "jarvis". Picovoice cerró el plan gratuito el 30 de junio de 2026 y desactivó sus AccessKeys ([comunicado en la comunidad de Home Assistant](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382)). Consulta las condiciones comerciales actuales.',
          '**Patrón de integración:** Ejecuta OpenWakeWord/Porcupine en un bucle. Cuando se detecta la palabra de activación, reproduce un sonido "ding" (retroalimentación al usuario), activa el pipeline Whisper + LLM + TTS para una consulta y vuelve a escuchar la palabra de activación tras la reproducción del TTS.',
          '**Carga permanente:** según el proyecto openWakeWord, un solo núcleo de una Raspberry Pi 3 ejecuta 15–20 modelos en tiempo real, así que una palabra de activación pesa poco en una Pi 5.',
          '**Palabras de activación propias (openWakeWord):** el proyecto ofrece un notebook de Google Colab que entrena un modelo con voz sintética en menos de una hora; los resultados pueden ser flojos en algunos entornos, pruébalo en tu habitación.',
        ],
      },
      latencyOptimization: {
        id: 'latency',
        title: 'Optimización de latencia',
        content:
          '**El objetivo de 1–2 segundos es alcanzable en hardware de escritorio con la configuración adecuada.** La latencia se distribuye entre las tres capas:',
        image: '/images/build-local-voice-assistant-2026-latency-by-hardware-es.svg',
        imageCaption:
          'Latencia de extremo a extremo del asistente de voz por nivel de hardware: Raspberry Pi 5 (8 GB) con 5–8 s, Mini PC (16 GB RAM) con 3–5 s, escritorio con RTX 3060 12 GB con 1–2 s, y Mac mini M6 (16 GB) con 1–1,5 s, el valor más bajo de estos niveles.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'El STT añade 0,2–0,5 s, la latencia del primer token del LLM añade 0,5–1,5 s, el TTS añade 0,1–0,3 s — total de 1–2 segundos en GPU de escritorio.',
          },
          {
            type: 'plain-terms',
            text: 'El LLM es el mayor cuello de botella. La optimización más eficaz consiste en iniciar el streaming de la salida del TTS mientras el LLM genera tokens — el usuario empieza a escuchar la respuesta antes de que el LLM haya terminado de escribirla.',
          },
        ],
        items: [
          '**Optimización del STT (~0,2–0,5 s):** Usa Whisper small en lugar de large-v3. Usa VAD para recortar el silencio antes de pasar el audio a Whisper — audio más corto = transcripción más rápida.',
          '**Optimizar el LLM (unos 0,5–1,5 s hasta el primer token):** carga el modelo antes de la primera pregunta y mantenlo en memoria (`keep_alive: -1`; por defecto Ollama descarga un modelo inactivo a los pocos minutos). Usa cuantización Q4 y limita las respuestas con `num_predict` 100–150.',
          '**Streaming LLM → TTS:** Transmite la salida del LLM token a token. Inicia el TTS en cada oración completa (detectada por punto o signo de interrogación). Esto reduce la latencia percibida en 0,3–0,7 segundos — el usuario escucha el inicio de la respuesta mientras el LLM sigue generando el final.',
          '**Optimizar el TTS (unos 0,1–0,3 s):** deja Piper cargado (servidor web o API de Python) en vez de arrancarlo en cada frase. `--output-raw` envía el audio mientras se genera.',
          '**Mantén los modelos en memoria:** ajusta `keep_alive` en Ollama y deja Whisper como proceso permanente. No recargues modelos entre consultas.',
          '**Latencia objetivo por nivel:** Pi 5: 5–8 s (uso no conversacional). Mini PC con CPU: 3–5 s (al límite). GPU de sobremesa: 1–2 s (natural). Mac M6: 1–1,5 s (excelente).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y seguridad',
        content:
          '**En un asistente de voz local correctamente ensamblado, la inferencia se ejecuta en tu hardware y por defecto no se envía audio ni texto a un servicio en la nube.** Todo el procesamiento — captura de audio, reconocimiento de voz, inferencia del LLM y TTS — se ejecuta íntegramente en tu hardware.',
        items: [
          '**Comprueba con Wireshark:** observa la interfaz de red durante una conversación. No debe salir audio ni transcripción del equipo; las comprobaciones de actualizaciones pueden aparecer si no las bloqueas. Revisa además que Ollama solo escuche en localhost (valor por defecto), sobre todo con IP pública.',
          '**Sin almacenamiento de audio:** Ni whisper.cpp ni faster-whisper escriben archivos de audio por defecto — procesan en memoria. El orquestador Python de esta guía escribe un archivo WAV temporal para whisper.cpp, que se elimina tras la transcripción.',
          '**Sin historial de conversaciones almacenado:** El historial de conversaciones del script de ejemplo está solo en memoria y se reinicia al reiniciar el programa. Para historial persistente, implementa un almacenamiento explícito con una base de datos local y cifrado en reposo.',
          '**Cumplimiento del RGPD:** Dado que la inferencia se ejecuta en local, un asistente de voz local de uso puramente interno puede no necesitar un acuerdo de encargado del tratamiento para la capa de inferencia; depende de tu configuración y no es asesoramiento jurídico. Que tu operación cumpla el RGPD sigue dependiendo de la base jurídica, las medidas técnicas y organizativas y la finalidad.',
          '**Aislamiento de red:** Para máxima privacidad, añade una regla de firewall que bloquee el tráfico de salida del proceso del asistente. Ollama y whisper.cpp funcionarán con normalidad — no requieren acceso a la red una vez descargados los modelos.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar un asistente de voz local para controlar la domótica?',
            a: 'Sí, si tu sistema de domótica tiene una API local. Home Assistant (HASS) ofrece una excelente integración local — puedes llamar a la API REST de HASS desde el orquestador después de que el LLM interprete el comando. El LLM actúa como analizador de intenciones: "Enciende las luces del salón" → JSON estructurado → llamada a la API de HASS. Para sistemas de domótica propietarios (Ring, Nest, Philips Hue en la nube) sin soporte de API local, no es posible integrarse localmente sin acceso a internet.',
          },
          {
            q: '¿Cuántos idiomas admite el asistente de voz local?',
            a: 'Whisper reconoce 99 idiomas y Piper tiene voces en más de 40. El límite suele ser el LLM: Meta indica para Llama 3.1 inglés, alemán, francés, italiano, portugués, hindi, español y tailandés. Para otros idiomas elige un modelo cuya ficha los mencione y comprueba que Piper tenga una voz.',
          },
          {
            q: '¿Cuál es el hardware mínimo para obtener menos de 2 segundos de latencia?',
            a: 'Un Mac mini M6 (16 GB, 1.069 €) o un PC con NVIDIA RTX 3060 12 GB (tarjeta usada 310–350 $) suele lograr 1–2 segundos. Conviene tener 8 GB o más de VRAM o memoria unificada para Llama 3.1 8B en Q4, además de aceleración Metal o CUDA para Whisper. Un mini PC de 16 GB sin GPU (439 $) tarda normalmente 3–5 segundos: usable, pero claramente más lento.',
          },
          {
            q: '¿Funciona el pipeline Whisper + LLM + Piper en Windows?',
            a: 'Sí. whisper.cpp se compila con CMake y Visual Studio, Ollama funciona de forma nativa en Windows 10/11 y Piper se instala con pip. El orquestador en Python usa sounddevice para el audio. Si no quieres compilar y tienes GPU NVIDIA, usa faster-whisper (pip install). En el script, apunta WHISPER_BIN a whisper-cli.exe; una compilación con Visual Studio suele dejarlo en build\\bin\\Release.',
          },
          {
            q: '¿Cómo añado la búsqueda web al asistente de voz local?',
            a: 'Da al orquestador una herramienta de búsqueda y añade los resultados al prompt. Una instancia SearXNG autoalojada es una opción habitual; entonces las búsquedas salen de tu red, a diferencia del resto del flujo. Para tus documentos, usa un RAG local como AnythingLLM o PrivateGPT. La búsqueda añade latencia.',
          },
          {
            q: '¿Cuál es la diferencia entre Whisper y Piper?',
            a: 'Hacen tareas opuestas y no son alternativas. Whisper convierte voz en texto. Piper convierte texto en voz, es decir, la respuesta del LLM en audio. Un asistente de voz necesita ambos, con el LLM en medio.',
          },
          {
            q: '¿Qué modelo uso para el reconocimiento de voz local?',
            a: 'Empieza con Whisper small en whisper.cpp y pasa a large-v3-turbo si la transcripción tiene demasiados errores, por ejemplo en español con acento. Otros modelos abiertos que se ejecutan en local son [Voxtral Mini 3B](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) (Mistral, Apache 2.0, incluye español) y [Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) (NVIDIA, CC BY 4.0, idiomas europeos). PromptQuorum no ha probado estos dos en este flujo.',
          },
          {
            q: '¿Puedo crear un asistente de voz local sin programar ni GPU?',
            a: 'Sí, sobre todo para controlar el hogar. [Home Assistant](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) ofrece un pipeline Assist local con Piper y Speech-to-Phrase (órdenes fijas) o Whisper. Según su documentación, Whisper tarda unos 8 segundos por orden en una Raspberry Pi 4 y menos de un segundo en un Intel NUC. El flujo en Python de esta guía también funciona sin GPU, solo que más despacio.',
          },
          {
            q: '¿Se aplica la protección de datos a un asistente de voz local?',
            a: 'La inferencia local evita enviar audio y texto a un proveedor de IA externo. El cumplimiento del RGPD o de la normativa local sigue dependiendo de la finalidad, la base legal y las medidas de seguridad, sobre todo si se graba a otras personas o se usa en una empresa. Esto no es asesoramiento legal.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[whisper.cpp (GitHub)](https://github.com/ggml-org/whisper.cpp) — Código, compilación con CMake, modelos, VAD y whisper-stream.',
          '[Ollama Library](https://ollama.com/library) — Etiquetas y tamaños de descarga de los modelos.',
          '[Piper (OHF-Voice/piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — Desarrollo actual de Piper (GPL-3.0), voces y CLI.',
          '[openWakeWord (GitHub)](https://github.com/dscripka/openWakeWord) — Código, licencia de los modelos preentrenados, entrenamiento.',
          '[Porcupine (GitHub)](https://github.com/Picovoice/porcupine) — SDK de palabra de activación.',
          '[Home Assistant Community: Porcupine Free Tier](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382) — Aviso del fin del plan gratuito de Picovoice.',
          '[Home Assistant: Local Assist pipeline](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Configuración del pipeline con Speech-to-Phrase y Whisper.',
          '[coqui-tts (idiap, GitHub)](https://github.com/idiap/coqui-ai-TTS) — Fork mantenido de Coqui TTS.',
          '[Voxtral Mini 3B (Hugging Face)](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) — Ficha del modelo.',
          '[Parakeet TDT 0.6B v3 (Hugging Face)](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) — Ficha del modelo.',
          '[Apple: Mac mini](https://www.apple.com/es/shop/buy-mac/mac-mini) — Precio de lista, 13 de diciembre de 2026.',
          '[Raspberry Pi 5: Engadget](https://engadget.com/2332116/raspberry-pi-5-price-increase) — Precio de la placa de 8 GB, diciembre de 2026.',
          '[Beelink](https://www.bee-link.com) — Precio de lista Beelink EQR5 16 GB, 13 de diciembre de 2026.',
          '[InsiderLLM: used GPU guide](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) — Precios de venta de RTX 3060 usadas, 17–26 de noviembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectura relacionada',
        items: [
          '[Reconocimiento de voz local 2026: Whisper.cpp vs faster-whisper](/es/power-local-llm/local-whisper-stt-comparison) — Análisis en profundidad de la capa STT de este pipeline.',
          '[TTS local y clonación de voz 2026: Piper vs Coqui vs XTTS v2](/es/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — Análisis en profundidad de la capa TTS y las opciones de clonación de voz.',
          '[Pipeline de IA multimodal local 2026](/es/power-local-llm/local-multimodal-pipeline-voice-vision-text) — Amplía este pipeline de voz con soporte para modelos de visión.',
          '[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama) — Instalación de Ollama y gestión de modelos.',
          '[Guía de hardware para LLM local](/es/local-llms/local-llm-hardware-guide) — Selección de hardware para el pipeline completo de voz + LLM.',
          '[Construye un asistente de voz local en tu teléfono](/es/power-local-llm/voice-assistant-local-mobile-offline) — La versión móvil de esta guía (iPhone + Android).',
        ],
      },
    },
       schema: {
       '@context': 'https://schema.org',
       '@type': 'TechArticle',
       headline: 'Crea un asistente de voz completamente offline en 2026: Whisper + LLM + Piper (paso a paso)',
       description: 'whisper.cpp para STT, Ollama + Llama 3.1 8B para razonamiento, Piper TTS para audio. Latencia de 1–2 s en GPU. Orquestador Python + configuración de palabra de activación. 2026.',
       url: 'https://www.promptquorum.com/es/power-local-llm/build-local-voice-assistant',
       inLanguage: 'es',
       datePublished: '2026-05-24',
       dateModified: '2026-11-09',
       author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
       publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
       'proficiencyLevel': 'Advanced',
     },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: '2026년 완전 오프라인 음성 어시스턴트 만들기: Whisper + LLM + Piper (단계별 가이드)',
    seoTitle: '2026년 로컬 음성 어시스턴트: Whisper + LLM + Piper TTS',
    intro: '2026년의 완전 오프라인 음성 비서는 세 가지 구성 요소로 이루어집니다. 음성 인식용 whisper.cpp, 추론용 로컬 LLM(Ollama로 실행하는 Llama 3.1 8B, Ministral 3 8B 또는 Phi-4-mini), 음성 출력용 Piper TTS입니다. GPU 데스크톱에서 전체 지연 시간은 일반적으로 1–2초이고, Mac mini M6에서는 일반적으로 1.5초 미만입니다. Raspberry Pi 5에서는 약 5–8초로, 손을 쓰지 않는 질문에는 쓸 수 있지만 대화에는 적합하지 않습니다. 이 가이드는 하드웨어 표, Python 오케스트레이터 코드, 호출어 설정, 지연 시간 최적화를 단계별로 설명합니다.',
    metaDescription: 'whisper.cpp (STT), Ollama + Llama 3.1 8B (추론), Piper TTS (오디오). GPU에서 지연시간 1–2초. Python 오케스트레이터와 웨이크 워드. 2026.',
    heroImage: '/images/build-local-voice-assistant-2026-hardware-tiers-hero-ko.webp',
    twitterDescription: '2026년 DIY 오프라인 음성 어시스턴트: Whisper STT + 로컬 LLM + Piper TTS. 클라우드 없음, 구독 없음. 하드웨어 사양, Python 코드, 웨이크 워드 설정이 포함된 완전 가이드.',
    audience: '프라이빗하고 완전 오프라인인 음성 어시스턴트를 원하는 개발자와 열정가 — 설정 후 자체 하드웨어에서 로컬로 작동하는 Siri 또는 Alexa 대체품.',
    readTime: '14분 분량',
    educationalLevel: 'Advanced',
    primaryTerm: '오프라인 음성 어시스턴트',
    targetKeywords: [
      '2026년 오프라인 음성 어시스턴트 만들기',
      'whisper llm piper 파이프라인',
      '로컬 Python 음성 어시스턴트',
      '클라우드 없는 프라이빗 음성 어시스턴트',
      'whisper.cpp ollama piper',
      '2026년 오픈소스 음성 어시스턴트',
      'DIY 라즈베리파이 음성 어시스턴트',
      '오프라인 알렉사 대안',
    ],
    current_models_mentioned: [
      'whisper.cpp large-v3',
      'Whisper small',
      'Whisper base',
      'Llama 3.1 8B',
      'Phi-4',
      'Phi-4-mini 3.8B',
      'Ministral 3 8B',
      'Piper TTS',
      'Coqui TTS',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi 5 (8 GB)',
      'Mini PC (16 GB RAM)',
      'NVIDIA RTX 3060 12 GB',
      'Mac mini M6 (16 GB)',
    ],
    leadAnswerBlock: '**2026년에 완전 오프라인 음성 비서를 만들려면 음성 인식용 whisper.cpp, Ollama로 실행하는 로컬 LLM, 음성 출력용 Piper TTS의 세 가지가 필요합니다.** Python 오케스트레이터가 음성을 녹음하고 텍스트로 옮긴 뒤 LLM에 보내고, 답변을 다시 음성으로 바꿉니다. RTX 3060 12 GB 데스크톱에서는 Llama 3.1 8B와 Whisper small로 지연 시간이 일반적으로 1–2초입니다. Mac mini M6(16 GB)에서는 일반적으로 1–1.5초이고, Raspberry Pi 5(8 GB)에서는 Phi-4-mini 3.8B로 약 5–8초가 걸립니다. openWakeWord 같은 호출어 감지기를 추가하면 Whisper를 계속 실행하지 않고도 항상 대기할 수 있습니다.',
    quickAnswerTop: {
      ko: {
        question: '2026년 완전 오프라인 음성 어시스턴트를 어떻게 만듭니까?',
        answer: '세 가지를 조합합니다. whisper.cpp(음성 인식), Ollama의 로컬 LLM(추론), Piper TTS(음성 합성)입니다. Python 오케스트레이터가 마이크 → Whisper → 텍스트 → Ollama LLM → 답변 → Piper → 스피커로 연결합니다. 호출어 감지기를 쓰면 Whisper를 계속 실행할 필요가 없습니다. 데스크톱은 RAM 8–16 GB 또는 GPU VRAM 8 GB 이상을 준비하십시오. 2026년 12월 13일 기준 가격: Raspberry Pi 5 8 GB $175(보드만, 미국 공식가), 16 GB 미니 PC $439, 중고 RTX 3060 12 GB $310–350(카드만, 2026년 11월 17–26일 미국 거래가), Mac mini M6 16 GB ₩1,499,000.',
        bullets: [
          '레이어 1 — STT: whisper.cpp(크로스 플랫폼, Mac에서 Metal) 또는 faster-whisper(NVIDIA GPU).',
          '레이어 2 — LLM: Ollama + Llama 3.1 8B(데스크톱), Phi-4-mini(Pi/노트북) 또는 Ministral 3 8B(GPU).',
          '레이어 3 — TTS: Piper(빠름, CPU, 모든 하드웨어), coqui-tts(더 무거움, GPU 권장).',
          '접착제: Python 오케스트레이터 — 오디오 캡처 → STT → LLM → TTS → 재생.',
          '호출어: openWakeWord(코드 Apache 2.0, 사전 학습 모델 CC BY-NC-SA 4.0 비상업용). Porcupine(Picovoice)은 상용 제품이며 무료 등급은 2026년 6월 30일에 종료되었습니다.',
          '지연 시간: 데스크톱 GPU / Mac M6에서 1–2초, Raspberry Pi 5에서 5–8초.',
          '가격: Raspberry Pi 5 $175, 미니 PC $439, 중고 RTX 3060 $310–350(카드만), Mac mini M6 ₩1,499,000.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '핵심 요점', anchor: '#key-takeaways' },
      { label: '빠른 사실', anchor: '#quick-facts' },
      { label: '로컬 음성 어시스턴트를 만드는 이유', anchor: '#why-build' },
      { label: '3레이어 아키텍처', anchor: '#architecture' },
      { label: '하드웨어 요구사항', anchor: '#hardware' },
      { label: '1단계: 음성 인식 설정', anchor: '#step1-stt' },
      { label: '2단계: 로컬 LLM 설정', anchor: '#step2-llm' },
      { label: '3단계: 음성 합성 설정', anchor: '#step3-tts' },
      { label: '4단계: 파이프라인 연결', anchor: '#step4-pipeline' },
      { label: '5단계: 웨이크 워드 감지', anchor: '#step5-wake-word' },
      { label: '지연시간 최적화', anchor: '#latency' },
      { label: '프라이버시 및 보안', anchor: '#privacy' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '출처', anchor: '#sources' },
      { label: '관련 읽기', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        title: '핵심 요점',
        items: [
          '**오프라인 음성 어시스턴트 스택은: whisper.cpp → Ollama LLM → Piper TTS이며, Python 스크립트로 오케스트레이션됩니다.** whisper.cpp, Ollama, Piper는 오픈소스 소프트웨어이며 설치 후 오프라인으로 작동합니다. LLM 가중치는 각자의 라이선스를 따릅니다(예: Llama 3.1 커뮤니티 라이선스, Phi-4는 MIT).',
          '**데스크톱 GPU(RTX 3060 12 GB)에서 엔드투엔드 지연시간: 보통 1–2초.** 이 정도 지연시간은 음성 상호작용에서 일반적으로 자연스럽게 느껴집니다. PromptQuorum은 Alexa나 Google Assistant와 비교 측정하지 않았습니다. 이 결과를 위해 Whisper small과 Llama 3.1 8B를 사용하십시오.',
          '**Raspberry Pi 5(8 GB)는 실행 가능하지만 느린 플랫폼입니다.** Phi-4-mini 3.8B와 Whisper base로 지연시간이 보통 약 5–8초입니다. 더 긴 중지를 수용하는 사용자에게는 핸즈프리 쿼리에 유용하지만 대화에는 적합하지 않습니다.',
          '**Mac mini M6(16 GB, ₩1,499,000)은 낮은 지연 시간을 얻는 가장 간편한 완제품입니다.** 통합 메모리에서 Metal 가속으로 Ollama와 whisper.cpp를 실행하며, Llama 3.1 8B 기준 일반적인 지연 시간은 약 1–1.5초입니다. 이미 PC가 있다면 중고 RTX 3060 12 GB를 추가하는 편이 저렴합니다. 이 값은 참고치이며 PromptQuorum은 M6에서 이 파이프라인을 테스트하지 않았습니다.',
          '**Whisper를 계속 실행하지 않도록 호출어를 추가하십시오.** openWakeWord(코드 Apache 2.0, 사전 학습 모델 CC BY-NC-SA 4.0 비상업용, 맞춤 호출어 지원)는 널리 쓰이는 오픈 소스 선택지입니다. 상업적 사용 전에 라이선스를 확인하십시오. Picovoice는 2026년 6월 30일에 Porcupine 무료 등급을 종료했으므로 이제 상용 계약이 필요합니다.',
          '**무음에서 Whisper가 환각을 일으키는 것은 흔한 문제입니다.** 무음을 군말이나 엉뚱한 문장으로 받아쓸 수 있습니다. 전사 전에 음성 활동 감지(whisper.cpp `--vad`)나 음량 임계값을 사용하십시오.',
          '**추론은 로컬에서 실행되며, 이 설정은 기본적으로 클라우드 서비스에 오디오나 텍스트를 보내지 않습니다.** 다만 Ollama가 업데이트를 확인할 수 있고, Porcupine(사용 시)은 키를 온라인으로 검증하며, 모델은 설치 시 다운로드됩니다(외부 송신 트래픽을 차단하지 않는 한). 조립 후 Wireshark로 확인하십시오. 로컬 처리는 추론 계층에서 제3자 전송 및 처리자 문제를 없애지만, 운영의 GDPR 준수 여부는 여전히 적법 근거, 기술적·조직적 조치, 목적에 따라 달라집니다. 법률 자문이 아닙니다.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**STT 레이어:** whisper.cpp(Apple Silicon 및 임베디드 하드웨어에 최적), faster-whisper(NVIDIA GPU가 있는 Python 파이프라인에 최적).',
          '**LLM 레이어:** Ollama에서 Llama 3.1 8B(4.9 GB), Ministral 3 8B(6.0 GB), 소형 하드웨어에는 Phi-4-mini 3.8B(2.5 GB).',
          '**TTS 레이어:** Piper(빠르며 Raspberry Pi CPU에서도 실행), coqui-tts(유지 관리되는 Coqui 포크, 더 무거움).',
          '**호출어 선택지:** openWakeWord(코드 Apache 2.0, 모델은 비상업용, 오프라인), Porcupine(상용).',
          '**최소 하드웨어:** RAM 8 GB Raspberry Pi 5($175, 보드만)에서 지연 5–8초.',
          '**권장 하드웨어:** Mac mini M6 16 GB(₩1,499,000) 또는 중고 RTX 3060 12 GB(카드 $310–350) PC에서 지연 1–2초.',
          '**언어:** Whisper는 99개 언어를 지원하고 Piper는 40개 이상 언어의 음성이 있습니다. LLM 성능은 언어마다 다릅니다.',
        ],
      },
      whyBuild: {
        id: 'why-build',
        title: '로컬 음성 어시스턴트를 만드는 이유',
        content: 'Alexa, Siri, Google Assistant는 대부분의 음성 요청을 클라우드 서버를 통해 처리합니다(각 제공업체의 최신 개인정보 문서를 확인하십시오). 로컬 음성 어시스턴트는 모든 것을 자체 하드웨어에서 처리합니다.',
        items: [
          '**프라이버시:** 기본적으로 오디오가 집을 떠나지 않습니다. 클라우드에 웨이크 워드 오디오 저장 없음. 제3자 서버에 대화 기록 없음. 의료 전문가, 변호사, 저널리스트, 민감한 업무를 하는 모든 사람에게 필수적입니다.',
          '**비용:** 이 구성의 소프트웨어에는 구독료가 없습니다. 하드웨어를 한 번 구입하면 이후에는 전기료만 듭니다.',
          '**사용자 정의:** 웨이크 워드, 개성, 시스템 프롬프트, 기능을 선택하십시오. 사용자 정의 명령 추가, 로컬 스마트 홈 시스템 연결, 로컬 API 통합이 가능합니다.',
          '**오프라인 작동:** 인터넷 없이 작동합니다. 정전(UPS 포함) + 인터넷 중단: 로컬 어시스턴트는 계속 작동합니다. 오두막, 원격 지역, 비상 대비에 유용합니다.',
          '**잃는 것:** 웹 검색, 독점 클라우드 스마트 홈 통합, 클라우드 서비스와의 캘린더 동기화, 그리고 Alexa/Siri가 엣지 케이스에서 유연하게 만드는 수년간의 RLHF 조정.',
          '**스마트 홈 통합:** 로컬 음성 어시스턴트를 Home Assistant에 직접 연결하여 음성으로 조명, 온도 조절기, 센서를 제어하십시오. 추론은 오프라인으로 실행됩니다. 전체 Piper + Whisper + Home Assistant 설정 가이드는 [스마트 홈용 로컬 음성 어시스턴트 →](/ko/smart-home/local-voice-assistant-smart-home)를 참조하십시오.',
        ],
      },
      architecture: {
        id: 'architecture',
        title: '3레이어 아키텍처',
        content: '**오프라인 음성 어시스턴트는 Python 오케스트레이터로 연결된 세 개의 독립적인 레이어로 구성됩니다.**',
        image: '/images/build-local-voice-assistant-2026-pipeline-architecture-ko.svg',
        imageCaption:
          '오프라인 음성 어시스턴트 파이프라인: 음성 인식을 담당하는 whisper.cpp, 추론을 담당하는 Ollama 기반 Llama 3.1 8B, 음성 합성을 담당하는 Piper TTS를 Python 오케스트레이터로 연결하고, OpenWakeWord 또는 Porcupine을 통한 선택적 웨이크 워드 게이트를 지원합니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '마이크 → whisper.cpp(STT) → Ollama LLM → Piper TTS → 스피커: 독립된 세 구성 요소를 짧은 Python 오케스트레이터가 연결합니다.',
          },
          {
            type: 'plain-terms',
            text: '전화 릴레이 체인처럼 생각하십시오: 말하면, Whisper가 그것을 씁니다, LLM이 응답을 생각하고 씁니다, Piper가 소리내어 읽습니다. 각 단계는 독립적인 프로그램이고 Python이 텍스트를 사이에서 전달합니다.',
          },
        ],
        items: [
          '**레이어 1 — STT(음성 인식):** whisper.cpp 또는 faster-whisper. 마이크 오디오를 텍스트로 변환합니다. 오프라인, 네트워크 없이 작동.',
          '**레이어 2 — LLM(추론):** Ollama에서 Llama 3.1 8B, Ministral 3 8B 또는 Phi-4-mini를 실행합니다. 전사된 텍스트, 대화 기록, 시스템 프롬프트를 받아 답변을 생성하며 오프라인으로 동작합니다.',
          '**레이어 3 — TTS(음성 합성):** Piper 또는 Coqui TTS. LLM의 응답 텍스트를 오디오로 변환하고 스피커로 재생합니다. 오프라인, 네트워크 없이 작동.',
          '**오케스트레이터:** 세 가지를 연결하는 Python 스크립트: 마이크 오디오 캡처 → STT 전달 → 전사본을 LLM에 전달 → 응답을 TTS에 전달 → 오디오 재생.',
          '**선택적 웨이크 워드:** 항상 활성화된 경량 감지기(OpenWakeWord, Porcupine)로 활성화 구문이 감지될 때만 전체 파이프라인을 트리거합니다. 이 없이는 오케스트레이터가 whisper.cpp를 지속적으로 실행하여 더 많은 CPU를 소비하고 더 많은 오탐이 발생합니다.',
        ],
      },
      hardware: {
        id: 'hardware',
        title: '하드웨어 요구사항',
        content: '성능이 낮은 순서로 네 가지 하드웨어 단계를 정리했습니다. 모두 Whisper + LLM + Piper 전체 구성을 실행합니다. 지연 시간은 하드웨어 등급별 참고치이며 PromptQuorum이 측정한 값이 아닙니다. 가격 기준일은 2026년 12월 13일입니다(중고 RTX 3060은 2026년 11월 17–26일 미국 거래가).',
        columns: ['구성', 'STT 모델', 'LLM 모델', 'TTS', '하드웨어 가격', '엔드투엔드 지연시간'],
        rows: [
          {
            '구성': 'Raspberry Pi 5 (8 GB)',
            'STT 모델': 'Whisper base (CPU)',
            'LLM 모델': 'Phi-4-mini 3.8B Q4',
            'TTS': 'Piper (CPU)',
            '하드웨어 가격': '$175(보드만)',
            '엔드투엔드 지연시간': '5–8초',
          },
          {
            '구성': '미니 PC (16 GB RAM)',
            'STT 모델': 'Whisper small (CPU)',
            'LLM 모델': 'Llama 3.1 8B Q4 (CPU)',
            'TTS': 'Piper (CPU)',
            '하드웨어 가격': '$439(Beelink EQR5)',
            '엔드투엔드 지연시간': '3–5초',
          },
          {
            '구성': '데스크톱 (RTX 3060 12 GB)',
            'STT 모델': 'Whisper small (GPU)',
            'LLM 모델': 'Llama 3.1 8B Q4 (GPU)',
            'TTS': 'Piper 또는 Coqui (CPU/GPU)',
            '하드웨어 가격': '$310–350(중고 GPU만)',
            '엔드투엔드 지연시간': '1–2초',
          },
          {
            '구성': 'Mac mini M6 (16 GB)',
            'STT 모델': 'Whisper small (Metal)',
            'LLM 모델': 'Llama 3.1 8B (Metal)',
            'TTS': 'Piper (CPU)',
            '하드웨어 가격': '₩1,499,000(16 GB)',
            '엔드투엔드 지연시간': '1–1.5초',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Mac mini M6은 그래픽 카드나 NVIDIA 드라이버 없이 2초 미만의 지연 시간을 기대할 수 있는 완제품입니다. 팬이 있으며 Whisper와 Ollama를 같은 통합 메모리에서 실행합니다. 데스크톱 단계의 가격은 중고 그래픽 카드만 포함하며 PC 본체는 제외됩니다.',
          },
        ],
      },
      step1STT: {
        id: 'step1-stt',
        title: '1단계: 음성 인식 설정',
        content: 'Apple Silicon 및 임베디드 하드웨어에는 whisper.cpp를 설치합니다. NVIDIA GPU 설정에는 faster-whisper를 설치합니다.',
        items: [
          '**whisper.cpp 설치:** `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`',
          '**모델 다운로드:** `sh ./models/download-ggml-model.sh small` (디스크 466 MiB, 메모리 약 852 MB)',
          '**전사 테스트:** `./build/bin/whisper-cli -m models/ggml-small.bin -f samples/jfk.wav` 를 실행하면 말한 문장이 출력됩니다.',
          '**Mac 가속:** Apple Silicon은 기본적으로 Metal을 사용합니다. Core ML은 `bash ./models/generate-coreml-model.sh small` 실행 후 `cmake -B build -DWHISPER_COREML=1` 로 빌드합니다.',
          '**Whisper 모델 선택:** Raspberry Pi는 base(약 388 MB), 중간은 small(약 852 MB), 최고 정확도는 large-v3(약 3.9 GB), 대형 모델을 더 빠르게 쓰려면 large-v3-turbo(다운로드 1.5 GiB).',
          '**무음 처리:** `--vad --vad-model <model>`(Silero VAD)로 음성 활동 감지를 켜면 무음이 지어낸 문장으로 전사되지 않습니다.',
          '**10초 녹음으로 테스트:** 테스트 문장을 16비트 WAV로 녹음해 소음이 있을 때와 작게 말할 때의 전사 결과를 확인하십시오.',
        ],
      },
      step2LLM: {
        id: 'step2-llm',
        title: '2단계: 로컬 LLM 설정',
        content: 'Ollama를 설치하고 LLM 모델을 다운로드합니다. 음성 어시스턴트 동작을 위한 시스템 프롬프트를 설정합니다 — 더 짧은 응답, 마크다운 없음, 적절한 개성.',
        items: [
          '**Ollama 설치:** ollama.com에서 내려받습니다. macOS, Linux, Windows를 지원합니다.',
          '**모델 받기:** `ollama pull llama3.1:8b`(권장), `ollama pull ministral-3:8b` 또는 소형 하드웨어용 `ollama pull phi4-mini`(2.5 GB). Qwen3.5나 Gemma 4 같은 최신 소형 모델로 바꿀 수도 있으나 PromptQuorum은 이 파이프라인에서 테스트하지 않았습니다.',
          '**테스트:** `ollama run llama3.1:8b "What is the capital of France?"` — 응답이 정확하고 빠른지 확인합니다.',
          '**음성용 시스템 프롬프트:** 짧고 지시적인 시스템 프롬프트를 사용합니다: "당신은 유용한 음성 어시스턴트입니다. 응답을 간결하게 유지하세요 — 최대 1–3문장. 목록, 마크다운, 서식을 사용하지 마세요. 대화처럼 자연스럽게 말하세요."',
          '**온도:** API `options`의 `temperature`를 0.3–0.5로 설정하면 음성 답변이 더 안정적입니다.',
          '**최대 토큰:** `num_predict` 옵션(예: 150)으로 답변 길이를 제한하십시오. 긴 답변은 합성 시간이 길고 대화에서 어색합니다.',
        ],
      },
      step3TTS: {
        id: 'step3-tts',
        title: '3단계: 음성 합성 설정',
        content: '모든 하드웨어 단계에 Piper를 설치하십시오. Raspberry Pi를 포함해 CPU에서 동작하며 GPU가 필요 없습니다. 개발은 보관 처리된 rhasspy/piper 저장소에서 OHF-Voice/piper1-gpl(GPL-3.0)로 옮겨졌습니다.',
        items: [
          '**Piper 설치:** `pip install piper-tts`',
          '**음성 다운로드:** `python3 -m piper_tts.download_voices en_US-lessac-medium --data-dir voices` (한국어 음성은 음성 목록에서 확인하십시오. 음성마다 라이선스가 다릅니다).',
          '**테스트:** `python3 -m piper_tts -m voices/en_US-lessac-medium.onnx -f test.wav -- "Hello, how can I help you today?"` 를 실행한 뒤 test.wav를 재생합니다.',
          '**오디오 출력:** Piper는 WAV 또는 원시 PCM을 출력합니다. `aplay`(Linux), `afplay`(Mac) 또는 Python `sounddevice`로 재생합니다.',
          '**다른 음성:** 유지 관리되는 Coqui TTS 포크인 coqui-tts입니다. PyTorch를 설치한 뒤 `pip install coqui-tts` 와 `tts --model_name tts_models/en/vctk/vits --speaker_idx p225 --text "Hello" --out_path test.wav` 를 실행합니다. Piper보다 무겁습니다.',
          '**음성 선택:** 음성 어시스턴트의 경우 고품질보다 중간 품질 음성을 선택하십시오 — 중간 음성이 더 빠르고 스피커를 통한 차이는 무시할 수 있습니다.',
        ],
      },
      step4Pipeline: {
        id: 'step4-pipeline',
        title: '4단계: 파이프라인 연결',
        content: 'Python 오케스트레이터가 STT → LLM → TTS를 연결합니다. 스크립트는 마이크 오디오를 캡처하고, Whisper로 전사하고, 전사본을 Ollama에 보내고, Piper로 응답을 음성으로 변환하고, 재생합니다. 먼저 스크립트가 가져오는 Python 패키지를 설치하십시오: `pip install sounddevice soundfile numpy requests`.',
        codeBlock: `#!/usr/bin/env python3
"""Minimal offline voice assistant: Whisper STT + Ollama LLM + Piper TTS."""

import os
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

SAMPLE_RATE = 16000
RECORD_SECONDS = 5
OLLAMA_URL = "http://localhost:11434/api/chat"
# Windows (Visual Studio build): usually ./whisper.cpp/build/bin/Release/whisper-cli.exe
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"
PIPER_VOICE = "voices/en_US-lessac-medium.onnx"
SYSTEM_PROMPT = (
    "You are a helpful voice assistant. Keep responses to 1-3 sentences. "
    "Never use markdown, bullet points, or formatting. Speak naturally."
)

conversation_history = []

def record_audio(seconds: int = RECORD_SECONDS) -> np.ndarray:
    print("Listening...")
    audio = sd.rec(int(seconds * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
    sd.wait()
    return audio

def transcribe(audio: np.ndarray) -> str:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    # Use the file only after it is closed (required on Windows)
    sf.write(path, audio, SAMPLE_RATE)
    result = subprocess.run(
        [WHISPER_BIN, "-m", WHISPER_MODEL, "-f", path, "--no-timestamps", "--no-prints"],
        capture_output=True, encoding="utf-8", check=True
    )
    os.remove(path)
    return result.stdout.strip()

def ask_llm(text: str) -> str:
    conversation_history.append({"role": "user", "content": text})
    response = requests.post(OLLAMA_URL, json={
        "model": "llama3.1:8b",
        "messages": [{"role": "system", "content": SYSTEM_PROMPT}] + conversation_history,
        "options": {"temperature": 0.4, "num_predict": 150},
        "keep_alive": -1,
        "stream": False,
    }, timeout=120)
    response.raise_for_status()
    reply = response.json()["message"]["content"]
    conversation_history.append({"role": "assistant", "content": reply})
    return reply

def speak(text: str) -> None:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    subprocess.run(
        [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", path, "--", text],
        check=True
    )
    data, sr = sf.read(path)
    sd.play(data, sr)
    sd.wait()
    os.remove(path)

def main():
    print("Voice assistant ready. Press Ctrl+C to stop.")
    while True:
        audio = record_audio()
        transcript = transcribe(audio)
        if not transcript or len(transcript) < 3:
            continue
        print(f"You: {transcript}")
        response = ask_llm(transcript)
        print(f"Assistant: {response}")
        speak(response)

if __name__ == "__main__":
    main()`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'note',
            text: '이해를 돕기 위한 최소 파이프라인으로 고정 길이만 녹음합니다. 실제 사용에서는 VAD(음성 활동 감지)로 말이 끝날 때까지 녹음하십시오. faster-whisper에는 Silero VAD가 들어 있고 whisper.cpp는 whisper-stream 예제와 --vad 옵션을 제공합니다.',
          },
        ],
      },
      step5WakeWord: {
        id: 'step5-wake-word',
        title: '5단계: 웨이크 워드 감지',
        content: '**웨이크 워드 감지기는 경량 모델을 지속적으로 실행하여 선택한 구문이 감지될 때만 전체 파이프라인을 활성화합니다.** 없이는 Whisper가 지속적으로 실행되어 더 많은 CPU/GPU를 소비하고 배경 소음에서 더 많은 오탐이 발생합니다.',
        items: [
          '**openWakeWord(코드: Apache 2.0, 사전 학습 모델: CC BY-NC-SA 4.0 비상업용):** 사전 학습 모델은 비상업용으로만 허용됩니다. 상업적 사용 전에 [openWakeWord 저장소](https://github.com/dscripka/openWakeWord)에서 라이선스를 확인하십시오. CPU에서 동작하며 "hey jarvis" 모델(영어)이 포함됩니다. `pip install openwakeword` 로 설치하고 `openwakeword.utils.download_models()` 로 모델을 한 번 내려받습니다.',
          '**Porcupine(Picovoice):** "jarvis" 같은 내장 키워드가 있는 독점 호출어 엔진입니다. Picovoice는 2026년 6월 30일에 무료 등급을 종료하고 해당 AccessKey를 비활성화했습니다([Home Assistant 커뮤니티 보고](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382)). 현재 상용 조건을 확인하십시오.',
          '**통합 패턴:** OpenWakeWord/Porcupine을 루프에서 실행합니다. 웨이크 워드가 감지되면 "딩" 소리를 재생하고(사용자 피드백), 하나의 쿼리에 대해 Whisper + LLM + TTS 파이프라인을 활성화하고, TTS 재생 후 웨이크 워드 듣기로 돌아갑니다.',
          '**상시 부하:** openWakeWord 프로젝트에 따르면 Raspberry Pi 3의 코어 하나가 15–20개 모델을 실시간으로 실행하므로, Pi 5에서 호출어 하나는 가벼운 부하입니다.',
          '**맞춤 호출어(openWakeWord):** 합성 음성으로 1시간 이내에 모델을 학습하는 Google Colab 노트북이 제공됩니다. 환경에 따라 결과가 약할 수 있으니 실제 공간에서 테스트하십시오.',
        ],
      },
      latencyOptimization: {
        id: 'latency',
        title: '지연시간 최적화',
        content: '**1–2초 목표는 올바른 설정으로 데스크톱 하드웨어에서 달성 가능합니다.** 지연시간은 세 레이어에 분산됩니다:',
        image: '/images/build-local-voice-assistant-2026-latency-by-hardware-ko.svg',
        imageCaption:
          '하드웨어 등급별 음성 어시스턴트 종단 간 지연시간: Raspberry Pi 5(8GB)는 5–8초, 미니 PC(16GB RAM)는 3–5초, RTX 3060 12GB 데스크톱은 1–2초, Mac mini M6(16GB)는 1–1.5초로 이 등급 중 가장 낮은 값입니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'STT가 0.2–0.5초, LLM 첫 토큰 지연시간이 0.5–1.5초, TTS가 0.1–0.3초 — 데스크톱 GPU에서 총 1–2초.',
          },
          {
            type: 'plain-terms',
            text: 'LLM이 가장 큰 병목입니다. 가장 효과적인 최적화는 LLM이 토큰을 생성하는 동안 TTS 출력 스트리밍을 시작하는 것입니다 — LLM이 쓰기를 마치기 전에 사용자가 응답을 듣기 시작합니다.',
          },
        ],
        items: [
          '**STT 최적화(~0.2–0.5초):** large-v3 대신 Whisper small을 사용합니다. VAD를 사용하여 Whisper에 전달하기 전에 침묵을 잘라냅니다 — 오디오가 짧을수록 전사가 빠릅니다.',
          '**LLM 최적화(첫 토큰까지 약 0.5–1.5초):** 첫 질문 전에 모델을 불러와 유지하십시오(`keep_alive: -1`, 기본 설정에서는 몇 분간 유휴 상태면 Ollama가 모델을 내립니다). Q4 양자화를 사용하고 `num_predict` 100–150으로 답변을 제한합니다.',
          '**LLM → TTS 스트리밍:** LLM 출력을 토큰 단위로 스트리밍합니다. 각 완전한 문장에서(마침표 또는 물음표로 감지) TTS를 시작합니다. 이것은 인지된 지연시간을 0.3–0.7초 줄입니다 — LLM이 끝부분을 계속 생성하는 동안 사용자가 응답의 시작을 듣습니다.',
          '**TTS 최적화(약 0.1–0.3초):** 문장마다 새로 시작하지 말고 Piper를 상주시키십시오(웹 서버 또는 Python API). `--output-raw`로 생성과 동시에 오디오를 보낼 수 있습니다.',
          '**모델을 메모리에 유지:** Ollama의 `keep_alive`를 설정하고 Whisper도 상주 프로세스로 실행하십시오. 질문 사이에 모델을 다시 불러오지 않도록 합니다.',
          '**단계별 목표 지연 시간:** Pi 5: 5–8초(비대화용). 미니 PC CPU: 3–5초(대화의 경계). 데스크톱 GPU: 1–2초(자연스러움). Mac M6: 1–1.5초(우수).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '프라이버시 및 보안',
        content: '**올바르게 조립된 로컬 음성 어시스턴트에서는 추론이 자체 하드웨어에서 실행되며 기본적으로 클라우드 서비스에 오디오나 텍스트를 보내지 않습니다.** 오디오 캡처, 음성 인식, LLM 추론, TTS를 포함한 모든 처리가 자체 하드웨어에서 완전히 실행됩니다.',
        items: [
          '**Wireshark로 확인:** 대화 중에 네트워크 인터페이스를 관찰하십시오. 음성이나 전사 내용이 기기 밖으로 나가지 않아야 합니다. 차단하지 않으면 업데이트 확인 통신은 보일 수 있습니다. 공인 IP가 있다면 특히 Ollama가 localhost에서만 대기하는지(기본값) 확인하십시오.',
          '**오디오 저장 없음:** whisper.cpp와 faster-whisper 모두 기본적으로 오디오 파일을 쓰지 않습니다 — 메모리에서 처리합니다. 이 가이드의 Python 오케스트레이터는 whisper.cpp를 위해 임시 WAV 파일을 씁니다. 전사 후 삭제됩니다.',
          '**대화 기록 저장 없음:** 예제 스크립트의 대화 기록은 메모리에만 있으며 프로그램 재시작 시 초기화됩니다. 영구 기록을 위해서는 로컬 데이터베이스와 저장 암호화를 사용하는 명시적인 저장소를 구현하십시오.',
          '**GDPR 준수:** 추론이 로컬에서 실행되므로 순수하게 내부용인 로컬 음성 어시스턴트는 추론 계층에 대해 처리자 계약이 필요하지 않을 수 있습니다. 이는 구성에 따라 다르며 법률 자문이 아닙니다. 운영의 GDPR 준수 여부는 여전히 적법 근거, 기술적·조직적 조치, 목적에 따라 달라집니다.',
          '**네트워크 격리:** 최대 프라이버시를 위해 어시스턴트 프로세스의 아웃바운드 트래픽을 차단하는 방화벽 규칙을 추가합니다. Ollama와 whisper.cpp는 모델이 다운로드된 후 네트워크 접근이 필요 없으므로 정상적으로 작동합니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '로컬 음성 어시스턴트를 스마트 홈 제어에 사용할 수 있습니까?',
            a: '예, 스마트 홈 시스템에 로컬 API가 있다면 가능합니다. Home Assistant(HASS)는 훌륭한 로컬 통합을 제공합니다 — LLM이 명령을 해석한 후 오케스트레이터에서 HASS REST API를 호출할 수 있습니다. LLM은 의도 파서 역할을 합니다: "거실 조명 켜줘" → 구조화된 JSON → HASS API 호출. 로컬 API 지원 없이 독점 클라우드 스마트 홈 시스템(Ring, Nest, 클라우드 Philips Hue)은 인터넷 없이 로컬로 통합할 수 없습니다.',
          },
          {
            q: '로컬 음성 어시스턴트는 몇 개의 언어를 지원합니까?',
            a: 'Whisper는 99개 언어를 인식하고 Piper는 40개 이상 언어의 음성이 있습니다. 제약은 대개 LLM입니다. Meta는 Llama 3.1의 지원 언어로 영어, 독일어, 프랑스어, 이탈리아어, 포르투갈어, 힌디어, 스페인어, 태국어를 밝히고 있습니다. 한국어를 쓰려면 모델 카드에 한국어 지원이 명시된 모델을 고르고 Piper에 맞는 음성이 있는지 확인하십시오.',
          },
          {
            q: '2초 미만의 지연시간을 위한 최소 하드웨어는 무엇입니까?',
            a: 'Mac mini M6(16 GB, ₩1,499,000) 또는 NVIDIA RTX 3060 12 GB 데스크톱(중고 카드 $310–350)은 일반적으로 1–2초를 냅니다. Q4의 Llama 3.1 8B에는 VRAM 또는 통합 메모리 8 GB 이상, Whisper에는 Metal이나 CUDA 가속이 좋습니다. GPU 없는 16 GB 미니 PC($439)는 일반적으로 3–5초가 걸려 쓸 수는 있지만 눈에 띄게 느립니다.',
          },
          {
            q: 'Whisper + LLM + Piper 파이프라인이 Windows에서 작동합니까?',
            a: '그렇습니다. whisper.cpp는 CMake와 Visual Studio로 빌드하고, Ollama는 Windows 10/11에서 네이티브로 실행되며, Piper는 pip으로 설치합니다. 녹음에는 sounddevice를 씁니다. 컴파일 없이 쓰려면 NVIDIA GPU에서 faster-whisper(pip install)를 사용하십시오. 스크립트의 WHISPER_BIN은 whisper-cli.exe를 가리켜야 합니다. Visual Studio로 빌드하면 보통 build\\bin\\Release에 생깁니다.',
          },
          {
            q: '로컬 음성 어시스턴트에 웹 검색을 추가하는 방법은 무엇입니까?',
            a: '오케스트레이터에 검색 도구를 연결하고 결과를 LLM 프롬프트에 넣으십시오. 직접 호스팅하는 SearXNG가 흔히 쓰이며, 이때 검색어는 다른 처리와 달리 네트워크 밖으로 나갑니다. 자신의 문서에는 AnythingLLM이나 PrivateGPT 같은 로컬 RAG를 사용합니다. 검색만큼 지연이 늘어납니다.',
          },
          {
            q: 'Whisper와 Piper는 무엇이 다릅니까?',
            a: '하는 일이 정반대이며 서로 대체할 수 없습니다. Whisper는 음성을 텍스트로 바꾸는 음성 인식이고, Piper는 LLM의 답변을 음성으로 바꾸는 음성 합성입니다. 음성 비서에는 둘 다 필요하며 그 사이에 LLM이 있습니다.',
          },
          {
            q: '로컬 음성 인식에는 어떤 모델이 좋습니까?',
            a: '먼저 whisper.cpp로 Whisper small을 써 보고, 한국어나 억양이 있는 음성에서 오류가 많으면 large-v3-turbo로 바꾸십시오. 로컬에서 실행할 수 있는 다른 공개 모델로 [Voxtral Mini 3B](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507)(Mistral, Apache 2.0)와 [Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3)(NVIDIA, CC BY 4.0, 유럽 언어용)가 있으며, 한국어에는 Whisper를 권합니다. PromptQuorum은 이 두 모델을 이 파이프라인에서 테스트하지 않았습니다.',
          },
          {
            q: '코딩이나 GPU 없이도 로컬 음성 비서를 만들 수 있습니까?',
            a: '스마트홈 제어가 주목적이라면 가능합니다. [Home Assistant](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)는 Piper와 Speech-to-Phrase(정해진 명령) 또는 Whisper를 사용하는 로컬 Assist 파이프라인을 제공합니다. 공식 문서에 따르면 Whisper는 Raspberry Pi 4에서 명령당 약 8초, Intel NUC에서는 1초 미만이 걸립니다. 이 가이드의 Python 파이프라인도 GPU 없이 동작하지만 더 느립니다.',
          },
          {
            q: '로컬 음성 비서에도 개인정보 보호 규정이 적용됩니까?',
            a: '로컬 추론은 음성과 텍스트를 외부 AI 업체에 넘기지 않습니다. 그래도 개인정보 보호법 준수 여부는 이용 목적, 법적 근거, 보호 조치에 달려 있으며, 특히 타인이 녹음되거나 업무에 사용할 때 주의해야 합니다. 법률 자문은 아닙니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[whisper.cpp (GitHub)](https://github.com/ggml-org/whisper.cpp) — 소스 코드, CMake 빌드, 모델, VAD와 whisper-stream.',
          '[Ollama Library](https://ollama.com/library) — 모델 태그와 다운로드 크기.',
          '[Piper (OHF-Voice/piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — 현재 Piper 개발(GPL-3.0), 음성과 CLI.',
          '[openWakeWord (GitHub)](https://github.com/dscripka/openWakeWord) — 코드, 사전 학습 모델 라이선스, 맞춤 학습.',
          '[Porcupine (GitHub)](https://github.com/Picovoice/porcupine) — 호출어 SDK.',
          '[Home Assistant Community: Porcupine Free Tier](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382) — Picovoice 무료 등급 종료 안내.',
          '[Home Assistant: Local Assist pipeline](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Speech-to-Phrase와 Whisper 파이프라인 설정.',
          '[coqui-tts (idiap, GitHub)](https://github.com/idiap/coqui-ai-TTS) — 유지 관리되는 Coqui TTS 포크.',
          '[Voxtral Mini 3B (Hugging Face)](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) — 모델 카드.',
          '[Parakeet TDT 0.6B v3 (Hugging Face)](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) — 모델 카드.',
          '[Apple: Mac mini](https://www.apple.com/kr/shop/buy-mac/mac-mini) — 정가, 2026년 12월 13일.',
          '[Raspberry Pi 5: Engadget](https://engadget.com/2332116/raspberry-pi-5-price-increase) — 8 GB 보드 가격, 2026년 12월.',
          '[Beelink](https://www.bee-link.com) — Beelink EQR5 16 GB 정가, 2026년 12월 13일.',
          '[InsiderLLM: used GPU guide](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) — 중고 RTX 3060 거래가, 2026년 11월 17–26일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽기',
        items: [
          '[2026년 로컬 음성 인식: Whisper.cpp vs faster-whisper](/ko/power-local-llm/local-whisper-stt-comparison) — 이 파이프라인의 STT 레이어 심층 분석.',
          '[2026년 로컬 TTS 및 음성 복제: Piper vs Coqui vs XTTS v2](/ko/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — TTS 레이어와 음성 복제 옵션 심층 분석.',
          '[2026년 로컬 멀티모달 AI 파이프라인](/ko/power-local-llm/local-multimodal-pipeline-voice-vision-text) — 이 음성 파이프라인을 비전 모델 지원으로 확장.',
          '[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama) — Ollama 설치 및 모델 관리.',
          '[년 로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) — 음성 + LLM 전체 파이프라인을 위한 하드웨어 선택.',
          '[스마트폰에서 로컬 음성 어시스턴트 만들기](/ko/power-local-llm/voice-assistant-local-mobile-offline) — 이 가이드의 모바일 버전(iPhone + Android).',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '2026년 완전 오프라인 음성 어시스턴트 만들기: Whisper + LLM + Piper (단계별 가이드)',
      description: 'STT를 위한 whisper.cpp, 추론을 위한 Ollama + Llama 3.1 8B, 오디오를 위한 Piper TTS. GPU에서 지연시간 1–2초. Python 오케스트레이터 + 웨이크 워드 설정. 2026.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/build-local-voice-assistant',
      inLanguage: 'ko',
      datePublished: '2026-05-24',
      dateModified: '2026-11-09',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Advanced',
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: 'Crie um assistente de voz totalmente offline em 2026: Whisper + LLM + Piper (passo a passo)',
    seoTitle: 'Assistente de voz local 2026: Whisper + LLM + Piper TTS',
    intro:
      'Um assistente de voz totalmente offline em 2026 combina três componentes: whisper.cpp para reconhecimento de fala, um LLM local (Llama 3.1 8B, Ministral 3 8B ou Phi-4-mini via Ollama) para o raciocínio e o Piper TTS para a fala. Em um PC com GPU, a latência de ponta a ponta costuma ser de 1–2 segundos. Em um Mac mini M6, costuma ficar abaixo de 1,5 segundo. Em um Raspberry Pi 5, fica em torno de 5–8 segundos: dá para consultas sem usar as mãos, não para conversar. Este guia percorre cada camada com tabelas de hardware, código do orquestrador em Python, palavra de ativação e técnicas para reduzir a latência.',
    metaDescription:
      'whisper.cpp (STT), Ollama + Llama 3.1 8B (raciocínio) e Piper TTS (áudio). Latência 1–2 s em GPU. Orquestrador Python e palavra de ativação. 2026.',
    heroImage: '/images/build-local-voice-assistant-2026-hardware-tiers-hero-pt.webp',
    twitterDescription:
      'Assistente de voz offline DIY em 2026: Whisper STT + LLM local + Piper TTS. Sem nuvem, sem assinatura. Guia completo com especificações de hardware, código Python e configuração de palavra de ativação.',
    audience:
      'Desenvolvedores e entusiastas que querem um assistente de voz privado e totalmente offline — um substituto para Siri ou Alexa que roda localmente em hardware próprio após a configuração.',
    readTime: '14 min de leitura',
    educationalLevel: 'Advanced',
    primaryTerm: 'assistente de voz offline',
    targetKeywords: [
      'criar assistente de voz offline 2026',
      'pipeline whisper llm piper',
      'assistente de voz local python',
      'assistente de voz privado sem nuvem',
      'whisper.cpp ollama piper',
      'assistente de voz open source 2026',
      'assistente de voz DIY raspberry pi',
      'alternativa alexa offline',
    ],
    current_models_mentioned: [
      'whisper.cpp large-v3',
      'Whisper small',
      'Whisper base',
      'Llama 3.1 8B',
      'Phi-4',
      'Phi-4-mini 3.8B',
      'Ministral 3 8B',
      'Piper TTS',
      'Coqui TTS',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi 5 (8 GB)',
      'Mini PC (16 GB RAM)',
      'NVIDIA RTX 3060 12 GB',
      'Mac mini M6 (16 GB)',
    ],
    leadAnswerBlock:
      '**Um assistente de voz totalmente offline em 2026 precisa de três componentes: whisper.cpp para reconhecimento de fala, um LLM local via Ollama para o raciocínio e Piper TTS para a fala.** Um orquestrador em Python conecta os três: grava o áudio, transcreve, envia o texto ao LLM e transforma a resposta em fala. Em um PC com RTX 3060 de 12 GB, a latência costuma ser de 1–2 segundos com Llama 3.1 8B e Whisper small. Em um Mac mini M6 (16 GB), costuma ser de 1–1,5 segundo. Em um Raspberry Pi 5 (8 GB), fica em torno de 5–8 segundos com Phi-4-mini 3.8B, com um pouco de paciência. Um detector de palavra de ativação como o openWakeWord mantém o assistente ouvindo sem rodar o Whisper o tempo todo.',
    quickAnswerTop: {
      pt: {
        question: 'Como se constrói um assistente de voz totalmente offline em 2026?',
        answer:
          'Junte três componentes: whisper.cpp (fala para texto), um LLM local via Ollama (raciocínio) e Piper TTS (texto para fala). Um orquestrador em Python liga tudo: microfone → Whisper → texto → LLM no Ollama → resposta → Piper → alto-falante. Um detector de palavra de ativação evita rodar o Whisper continuamente. Reserve 8–16 GB de RAM (PC) ou pelo menos 8 GB de VRAM. Preços em 13 de dezembro de 2026: Raspberry Pi 5 8 GB US$ 175 (só a placa, preço oficial nos EUA), mini PC 16 GB US$ 439 (preço nos EUA), RTX 3060 12 GB usada US$ 310–350 (só a placa de vídeo, vendas nos EUA de 17 a 26 de novembro de 2026), Mac mini M6 16 GB R$ 10.799.',
        bullets: [
          'Camada 1 — STT: whisper.cpp (multiplataforma, Metal no Mac) ou faster-whisper (GPU NVIDIA).',
          'Camada 2 — LLM: Ollama + Llama 3.1 8B (PC), Phi-4-mini (Pi/notebook) ou Ministral 3 8B (GPU).',
          'Camada 3 — TTS: Piper (rápido, CPU, qualquer hardware), coqui-tts (mais pesado, melhor com GPU).',
          'Cola: orquestrador Python — captura de áudio → STT → LLM → TTS → reprodução.',
          'Palavra de ativação: openWakeWord (código Apache 2.0; modelos pré-treinados CC BY-NC-SA 4.0, não comercial). O Porcupine (Picovoice) é comercial; o plano gratuito acabou em 30 de junho de 2026.',
          'Latência: 1–2 s em GPU de desktop / Mac M6. 5–8 s no Raspberry Pi 5.',
          'Preços: Raspberry Pi 5 US$ 175, mini PC US$ 439, RTX 3060 usada US$ 310–350 (só a placa), Mac mini M6 R$ 10.799.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways' },
      { label: 'Dados rápidos', anchor: '#quick-facts' },
      { label: 'Por que construir um assistente de voz local?', anchor: '#why-build' },
      { label: 'A arquitetura de três camadas', anchor: '#architecture' },
      { label: 'Requisitos de hardware', anchor: '#hardware' },
      { label: 'Passo 1: Configurar o reconhecimento de voz', anchor: '#step1-stt' },
      { label: 'Passo 2: Configurar o LLM local', anchor: '#step2-llm' },
      { label: 'Passo 3: Configurar a síntese de voz', anchor: '#step3-tts' },
      { label: 'Passo 4: Conectar o pipeline', anchor: '#step4-pipeline' },
      { label: 'Passo 5: Detecção de palavra de ativação', anchor: '#step5-wake-word' },
      { label: 'Otimização de latência', anchor: '#latency' },
      { label: 'Privacidade e segurança', anchor: '#privacy' },
      { label: 'Perguntas frequentes', anchor: '#faq' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'Leituras relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        title: 'Pontos principais',
        items: [
          '**O stack do assistente de voz offline é: whisper.cpp → Ollama LLM → Piper TTS, orquestrado por um script Python.** whisper.cpp, Ollama e Piper são software open-source e funcionam offline depois de instalados; os pesos do LLM seguem a sua própria licença (por exemplo, a licença comunitária do Llama 3.1; MIT no Phi-4).',
          '**Latência de ponta a ponta em GPU de desktop (RTX 3060 12 GB): normalmente 1–2 segundos.** Uma latência nessa faixa costuma parecer natural na interação de voz; a PromptQuorum não a comparou com a Alexa nem com o Google Assistant. Use Whisper small e Llama 3.1 8B para esse resultado.',
          '**O Raspberry Pi 5 (8 GB) é uma plataforma viável, mas lenta.** Com Phi-4-mini 3.8B e Whisper base, a latência costuma ser de cerca de 5–8 segundos. Útil para consultas mãos livres em que o usuário aceita uma pausa mais longa, não para conversas.',
          '**O Mac mini M6 (16 GB, R$ 10.799) é o caminho pronto mais simples para baixa latência.** Ele roda Ollama e whisper.cpp com aceleração Metal na memória unificada, com latência típica em torno de 1–1,5 segundo com Llama 3.1 8B. Se você já tem um PC, uma RTX 3060 12 GB usada sai mais barato. São valores indicativos; a PromptQuorum não testou este pipeline no M6.',
          '**Adicione uma palavra de ativação para não rodar o Whisper sem parar.** O openWakeWord (código Apache 2.0, modelos pré-treinados CC BY-NC-SA 4.0 não comerciais, palavras próprias) é uma opção de código aberto muito usada; confira a licença antes de uso comercial. A Picovoice encerrou o plano gratuito do Porcupine em 30 de junho de 2026, então ele agora exige um acordo comercial.',
          '**Alucinações do Whisper no silêncio são um problema comum.** Ele pode transcrever silêncio como palavras de preenchimento ou frases soltas. Use detecção de atividade de voz (whisper.cpp `--vad`) ou um limiar de energia antes de transcrever.',
          '**A inferência roda localmente; esta configuração não envia áudio nem texto a um serviço de nuvem por padrão.** O Ollama ainda pode verificar atualizações, o Porcupine (se usado) valida sua chave online e os modelos são baixados na configuração, a menos que você bloqueie o tráfego de saída. Verifique com o Wireshark após a montagem. O processamento local elimina a questão da transferência a terceiros e do operador na camada de inferência; se a sua operação está em conformidade com o RGPD continua dependendo da base legal, das medidas técnicas e organizacionais e da finalidade. Não é aconselhamento jurídico.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Dados rápidos',
        items: [
          '**Camada STT:** whisper.cpp (melhor para Apple Silicon e hardware embarcado), faster-whisper (melhor para pipelines Python com GPU NVIDIA).',
          '**Camada de LLM:** Ollama com Llama 3.1 8B (4,9 GB), Ministral 3 8B (6,0 GB) ou Phi-4-mini 3.8B (2,5 GB) para hardware simples.',
          '**Camada de TTS:** Piper (rápido, na CPU, inclusive no Raspberry Pi), coqui-tts (fork mantido do Coqui, mais pesado).',
          '**Palavra de ativação:** openWakeWord (código Apache 2.0, modelos não comerciais, offline), Porcupine (comercial).',
          '**Hardware mínimo:** Raspberry Pi 5 com 8 GB de RAM (US$ 175, só a placa) para 5–8 segundos de latência.',
          '**Hardware recomendado:** Mac mini M6 16 GB (R$ 10.799) ou PC com RTX 3060 12 GB usada (US$ 310–350 a placa) para 1–2 segundos.',
          '**Idiomas:** o Whisper reconhece 99 idiomas. O Piper tem vozes em mais de 40 idiomas. O desempenho do LLM varia conforme o idioma.',
        ],
      },
      whyBuild: {
        id: 'why-build',
        title: 'Por que construir um assistente de voz local?',
        content:
          'Alexa, Siri e Google Assistant roteiam a maioria das solicitações de voz por servidores na nuvem (consulte a documentação de privacidade atual de cada fornecedor). Um assistente de voz local processa tudo no seu próprio hardware.',
        items: [
          '**Privacidade:** Por padrão, nenhum áudio sai da sua casa. Nenhum áudio da palavra de ativação é armazenado na nuvem. Sem histórico de conversas em servidores de terceiros. Fundamental para profissionais de saúde, advogados, jornalistas e qualquer pessoa com trabalho sensível.',
          '**Custo:** o software desta pilha não tem assinatura. Você paga o hardware uma vez e depois a energia.',
          '**Personalização:** Escolha a sua palavra de ativação, personalidade, system prompt e funcionalidades. Adicione comandos personalizados, conecte sistemas de automação residencial local e integre APIs locais.',
          '**Funcionamento offline:** Funciona sem internet. Um corte de energia (com nobreak) + um corte de internet: o seu assistente local continua funcionando. Útil em chalés, locais remotos e para preparação para emergências.',
          '**O que você abre mão:** Busca web, integração de automação residencial com nuvens proprietárias, sincronização de calendários com serviços na nuvem e os anos de ajuste com RLHF que tornam a Alexa/Siri fluidas em casos extremos.',
          '**Integração com smart home:** Conecte o seu assistente de voz local diretamente ao Home Assistant para controlar luzes, termostatos e sensores por voz — a inferência roda offline. Veja [assistente de voz local para smart home →](/pt/smart-home/local-voice-assistant-smart-home) para o guia completo de configuração Piper + Whisper + Home Assistant.',
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'A arquitetura de três camadas',
        content:
          '**O assistente de voz offline consiste em três camadas independentes conectadas por um orquestrador Python.**',
        image: '/images/build-local-voice-assistant-2026-pipeline-architecture-pt.svg',
        imageCaption:
          'Pipeline do assistente de voz offline: whisper.cpp para reconhecimento de voz, Ollama com Llama 3.1 8B para raciocínio, e Piper TTS para síntese de voz, conectados por um orquestrador Python com um gatilho opcional de palavra de ativação (OpenWakeWord ou Porcupine).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Microfone → whisper.cpp (STT) → LLM no Ollama → Piper TTS → alto-falante: três componentes independentes ligados por um orquestrador curto em Python.',
          },
          {
            type: 'plain-terms',
            text: 'Pense nisso como uma cadeia de retransmissão telefônica: você fala, o Whisper anota, o LLM pensa em uma resposta e a anota, o Piper a lê em voz alta. Cada passo é um programa separado; o Python passa o texto entre eles.',
          },
        ],
        items: [
          '**Camada 1 — STT (reconhecimento de voz):** whisper.cpp ou faster-whisper. Converte o áudio do microfone em texto. Funciona offline, sem rede.',
          '**Camada 2 — LLM (raciocínio):** Ollama com Llama 3.1 8B, Ministral 3 8B ou Phi-4-mini. Recebe o texto transcrito, o histórico e o prompt de sistema e gera a resposta. Roda offline.',
          '**Camada 3 — TTS (síntese de voz):** Piper ou Coqui TTS. Converte o texto de resposta do LLM em áudio e o reproduz pelo alto-falante. Funciona offline, sem rede.',
          '**Orquestrador:** Um script Python que conecta os três: captura o áudio do microfone → passa ao STT → passa a transcrição ao LLM → passa a resposta ao TTS → reproduz o áudio.',
          '**Palavra de ativação opcional:** Um detector leve sempre ativo (OpenWakeWord, Porcupine) que ativa o pipeline completo apenas quando a frase de ativação é detectada. Sem isso, o orquestrador executa o whisper.cpp continuamente — consumindo mais CPU e gerando mais falsos positivos.',
        ],
      },
      hardware: {
        id: 'hardware',
        title: 'Requisitos de hardware',
        content:
          'Quatro níveis de hardware, do menor para o maior desempenho. Todos rodam a pilha completa Whisper + LLM + Piper. As latências são valores indicativos por classe de hardware, não medidos pela PromptQuorum. Data dos preços: 13 de dezembro de 2026 (RTX 3060 usada: vendas nos EUA de 17 a 26 de novembro de 2026).',
        columns: ['Configuração', 'Modelo STT', 'Modelo LLM', 'TTS', 'Preço do hardware', 'Latência ponta a ponta'],
        rows: [
          {
            'Configuração': 'Raspberry Pi 5 (8 GB)',
            'Modelo STT': 'Whisper base (CPU)',
            'Modelo LLM': 'Phi-4-mini 3.8B Q4',
            'TTS': 'Piper (CPU)',
            'Preço do hardware': 'US$ 175 (só a placa)',
            'Latência ponta a ponta': '5–8 s',
          },
          {
            'Configuração': 'Mini PC (16 GB RAM)',
            'Modelo STT': 'Whisper small (CPU)',
            'Modelo LLM': 'Llama 3.1 8B Q4 (CPU)',
            'TTS': 'Piper (CPU)',
            'Preço do hardware': 'US$ 439 (Beelink EQR5)',
            'Latência ponta a ponta': '3–5 s',
          },
          {
            'Configuração': 'Desktop (RTX 3060 12 GB)',
            'Modelo STT': 'Whisper small (GPU)',
            'Modelo LLM': 'Llama 3.1 8B Q4 (GPU)',
            'TTS': 'Piper ou Coqui (CPU/GPU)',
            'Preço do hardware': 'US$ 310–350 (GPU usada)',
            'Latência ponta a ponta': '1–2 s',
          },
          {
            'Configuração': 'Mac mini M6 (16 GB)',
            'Modelo STT': 'Whisper small (Metal)',
            'Modelo LLM': 'Llama 3.1 8B (Metal)',
            'TTS': 'Piper (CPU)',
            'Preço do hardware': 'R$ 10.799 (16 GB)',
            'Latência ponta a ponta': '1–1,5 s',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'O Mac mini M6 é um computador completo que deve ficar abaixo de 2 segundos de latência sem placa de vídeo nem drivers NVIDIA. Ele tem ventoinha e roda Whisper e Ollama na mesma memória unificada. O preço do nível desktop cobre apenas a placa de vídeo usada, não o PC.',
          },
        ],
      },
      step1STT: {
        id: 'step1-stt',
        title: 'Passo 1: Configurar o reconhecimento de voz',
        content:
          'Instale o whisper.cpp para Apple Silicon e hardware embarcado; instale o faster-whisper para configurações com GPU NVIDIA.',
        items: [
          '**Instale o whisper.cpp:** `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`',
          '**Baixe o modelo:** `sh ./models/download-ggml-model.sh small` (466 MiB em disco, cerca de 852 MB na memória)',
          '**Teste a transcrição:** `./build/bin/whisper-cli -m models/ggml-small.bin -f samples/jfk.wav` deve mostrar a frase falada.',
          '**Aceleração no Mac:** o Apple Silicon usa Metal por padrão. Para Core ML, rode `bash ./models/generate-coreml-model.sh small` e compile com `cmake -B build -DWHISPER_COREML=1`.',
          '**Escolha do modelo Whisper:** base para Raspberry Pi (cerca de 388 MB), small como meio-termo (cerca de 852 MB), large-v3 para máxima precisão (cerca de 3,9 GB) ou large-v3-turbo (download de 1,5 GiB) para um modelo grande mais rápido.',
          '**Trate o silêncio:** ative a detecção de voz com `--vad --vad-model <model>` (Silero VAD) para que o silêncio não vire texto inventado.',
          '**Teste com uma gravação de 10 segundos:** grave uma frase em WAV de 16 bits e confira a transcrição, com ruído e em voz baixa.',
        ],
      },
      step2LLM: {
        id: 'step2-llm',
        title: 'Passo 2: Configurar o LLM local',
        content:
          'Instale o Ollama e baixe o modelo LLM. Configure um system prompt para o comportamento do assistente de voz — respostas mais curtas, sem markdown, personalidade adequada.',
        items: [
          '**Instale o Ollama:** baixe em ollama.com. Disponível para macOS, Linux e Windows.',
          '**Baixe um modelo:** `ollama pull llama3.1:8b` (recomendado), `ollama pull ministral-3:8b` ou `ollama pull phi4-mini` (2,5 GB, hardware simples). Modelos pequenos mais novos, como Qwen3.5 ou Gemma 4, podem ser usados; a PromptQuorum não os testou neste pipeline.',
          '**Testar:** `ollama run llama3.1:8b "What is the capital of France?"` — verifique se a resposta é precisa e rápida.',
          '**System prompt para voz:** Use um system prompt curto e direto: "Você é um assistente de voz útil. Mantenha as respostas concisas — no máximo 1–3 frases. Nunca use listas, markdown ou formatação. Fale de forma natural, como em uma conversa."',
          '**Temperatura:** ajuste `temperature` para 0,3–0,5 nas `options` da API para respostas de voz mais previsíveis.',
          '**Máximo de tokens:** limite o tamanho com a opção `num_predict` (por exemplo 150); respostas longas demoram mais no TTS e soam pouco naturais.',
        ],
      },
      step3TTS: {
        id: 'step3-tts',
        title: 'Passo 3: Configurar a síntese de voz',
        content:
          'Instale o Piper em todos os níveis de hardware. Ele roda na CPU, inclusive no Raspberry Pi, sem GPU. O desenvolvimento saiu do repositório arquivado rhasspy/piper para o OHF-Voice/piper1-gpl (GPL-3.0).',
        items: [
          '**Instale o Piper:** `pip install piper-tts`',
          '**Baixe uma voz:** `python3 -m piper_tts.download_voices pt_BR-faber-medium --data-dir voices` (o script abaixo usa `en_US-lessac-medium`; as licenças das vozes variam).',
          '**Teste:** `python3 -m piper_tts -m voices/pt_BR-faber-medium.onnx -f test.wav -- "Olá, como posso ajudar?"` e toque o test.wav.',
          '**Saída de áudio:** o Piper gera WAV ou PCM bruto. Toque com `aplay` (Linux), `afplay` (Mac) ou a biblioteca `sounddevice` do Python.',
          '**Outras vozes:** coqui-tts, o fork mantido do Coqui TTS. Instale o PyTorch, depois `pip install coqui-tts` e `tts --model_name tts_models/en/vctk/vits --speaker_idx p225 --text "Hello" --out_path test.wav`. É mais pesado que o Piper.',
          '**Seleção de voz:** Para assistentes de voz, escolha uma voz de qualidade média em vez de alta — as vozes médias são mais rápidas e a diferença é insignificante por um alto-falante.',
        ],
      },
      step4Pipeline: {
        id: 'step4-pipeline',
        title: 'Passo 4: Conectar o pipeline',
        content:
          'Um orquestrador Python conecta STT → LLM → TTS. O script captura o áudio do microfone, transcreve com o Whisper, envia a transcrição ao Ollama, converte a resposta em voz com o Piper e a reproduz. Primeiro instale os pacotes Python que o script importa: `pip install sounddevice soundfile numpy requests`.',
        codeBlock: `#!/usr/bin/env python3
"""Minimal offline voice assistant: Whisper STT + Ollama LLM + Piper TTS."""

import os
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

SAMPLE_RATE = 16000
RECORD_SECONDS = 5
OLLAMA_URL = "http://localhost:11434/api/chat"
# Windows (Visual Studio build): usually ./whisper.cpp/build/bin/Release/whisper-cli.exe
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"
PIPER_VOICE = "voices/en_US-lessac-medium.onnx"
SYSTEM_PROMPT = (
    "You are a helpful voice assistant. Keep responses to 1-3 sentences. "
    "Never use markdown, bullet points, or formatting. Speak naturally."
)

conversation_history = []

def record_audio(seconds: int = RECORD_SECONDS) -> np.ndarray:
    print("Listening...")
    audio = sd.rec(int(seconds * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
    sd.wait()
    return audio

def transcribe(audio: np.ndarray) -> str:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    # Use the file only after it is closed (required on Windows)
    sf.write(path, audio, SAMPLE_RATE)
    result = subprocess.run(
        [WHISPER_BIN, "-m", WHISPER_MODEL, "-f", path, "--no-timestamps", "--no-prints"],
        capture_output=True, encoding="utf-8", check=True
    )
    os.remove(path)
    return result.stdout.strip()

def ask_llm(text: str) -> str:
    conversation_history.append({"role": "user", "content": text})
    response = requests.post(OLLAMA_URL, json={
        "model": "llama3.1:8b",
        "messages": [{"role": "system", "content": SYSTEM_PROMPT}] + conversation_history,
        "options": {"temperature": 0.4, "num_predict": 150},
        "keep_alive": -1,
        "stream": False,
    }, timeout=120)
    response.raise_for_status()
    reply = response.json()["message"]["content"]
    conversation_history.append({"role": "assistant", "content": reply})
    return reply

def speak(text: str) -> None:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    subprocess.run(
        [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", path, "--", text],
        check=True
    )
    data, sr = sf.read(path)
    sd.play(data, sr)
    sd.wait()
    os.remove(path)

def main():
    print("Voice assistant ready. Press Ctrl+C to stop.")
    while True:
        audio = record_audio()
        transcript = transcribe(audio)
        if not transcript or len(transcript) < 3:
            continue
        print(f"You: {transcript}")
        response = ask_llm(transcript)
        print(f"Assistant: {response}")
        speak(response)

if __name__ == "__main__":
    main()`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'note',
            text: 'Este pipeline mínimo grava trechos de duração fixa. Em produção, use detecção de atividade de voz (VAD) para gravar até a fala terminar. O faster-whisper inclui o Silero VAD; o whisper.cpp oferece o exemplo whisper-stream e a opção --vad.',
          },
        ],
      },
      step5WakeWord: {
        id: 'step5-wake-word',
        title: 'Passo 5: Detecção de palavra de ativação',
        content:
          '**Um detector de palavra de ativação executa um modelo leve de forma contínua e ativa o pipeline completo apenas quando detecta a sua frase escolhida.** Sem ele, o Whisper roda continuamente — consumindo mais CPU/GPU e gerando mais falsos positivos com o ruído de fundo.',
        items: [
          '**openWakeWord (código: Apache 2.0; modelos pré-treinados: CC BY-NC-SA 4.0, não comercial):** os modelos pré-treinados só permitem uso não comercial; confira a licença no [repositório do openWakeWord](https://github.com/dscripka/openWakeWord) antes de usar comercialmente. Roda na CPU e inclui um modelo "hey jarvis" (inglês). Instale com `pip install openwakeword` e baixe os modelos uma vez com `openwakeword.utils.download_models()`.',
          '**Porcupine (Picovoice):** motor proprietário com palavras embutidas como "jarvis". A Picovoice encerrou o plano gratuito em 30 de junho de 2026 e desativou as AccessKeys ([relatado na comunidade do Home Assistant](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382)). Consulte as condições comerciais atuais.',
          '**Padrão de integração:** Execute o OpenWakeWord/Porcupine em um loop. Quando a palavra de ativação é detectada, reproduza um som "ding" (retorno ao usuário), ative o pipeline Whisper + LLM + TTS para uma consulta e volte a escutar a palavra de ativação após a reprodução do TTS.',
          '**Carga permanente:** segundo o projeto openWakeWord, um único núcleo de um Raspberry Pi 3 roda 15–20 modelos em tempo real, então uma palavra de ativação pesa pouco em um Pi 5.',
          '**Palavras de ativação próprias (openWakeWord):** o projeto oferece um notebook no Google Colab que treina um modelo com fala sintética em menos de uma hora; os resultados podem ser fracos em alguns ambientes, teste no seu.',
        ],
      },
      latencyOptimization: {
        id: 'latency',
        title: 'Otimização de latência',
        content:
          '**O objetivo de 1–2 segundos é alcançável em hardware de desktop com a configuração adequada.** A latência se distribui entre as três camadas:',
        image: '/images/build-local-voice-assistant-2026-latency-by-hardware-pt.svg',
        imageCaption:
          'Latência de ponta a ponta do assistente de voz por nível de hardware: Raspberry Pi 5 (8 GB) com 5–8 s, Mini PC (16 GB RAM) com 3–5 s, desktop com RTX 3060 12 GB com 1–2 s, e Mac mini M6 (16 GB) com 1–1,5 s, o menor valor entre esses níveis.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O STT adiciona 0,2–0,5 s, a latência do primeiro token do LLM adiciona 0,5–1,5 s, o TTS adiciona 0,1–0,3 s — total de 1–2 segundos em GPU de desktop.',
          },
          {
            type: 'plain-terms',
            text: 'O LLM é o maior gargalo. A otimização mais eficaz consiste em iniciar o streaming da saída do TTS enquanto o LLM gera tokens — o usuário começa a ouvir a resposta antes de o LLM terminar de escrevê-la.',
          },
        ],
        items: [
          '**Otimização do STT (~0,2–0,5 s):** Use Whisper small em vez de large-v3. Use VAD para cortar o silêncio antes de passar o áudio ao Whisper — áudio mais curto = transcrição mais rápida.',
          '**Otimize o LLM (cerca de 0,5–1,5 s até o primeiro token):** carregue o modelo antes da primeira pergunta e mantenha-o carregado (`keep_alive: -1`; por padrão o Ollama descarrega um modelo parado após alguns minutos). Use quantização Q4 e limite as respostas com `num_predict` 100–150.',
          '**Streaming LLM → TTS:** Transmita a saída do LLM token a token. Inicie o TTS a cada frase completa (detectada por ponto ou ponto de interrogação). Isso reduz a latência percebida em 0,3–0,7 segundos — o usuário ouve o início da resposta enquanto o LLM ainda gera o fim.',
          '**Otimize o TTS (cerca de 0,1–0,3 s):** deixe o Piper carregado (servidor web ou API Python) em vez de iniciá-lo a cada frase. `--output-raw` transmite o áudio enquanto ele é gerado.',
          '**Mantenha os modelos na memória:** ajuste o `keep_alive` do Ollama e deixe o Whisper como processo permanente. Evite recarregar modelos entre consultas.',
          '**Latência alvo por nível:** Pi 5: 5–8 s (uso não conversacional). Mini PC na CPU: 3–5 s (no limite). GPU de desktop: 1–2 s (natural). Mac M6: 1–1,5 s (excelente).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e segurança',
        content:
          '**Em um assistente de voz local corretamente montado, a inferência roda no seu hardware e, por padrão, nenhum áudio ou texto é enviado a um serviço de nuvem.** Todo o processamento — captura de áudio, reconhecimento de voz, inferência do LLM e TTS — roda inteiramente no seu hardware.',
        items: [
          '**Confira com o Wireshark:** observe a interface de rede durante uma conversa. Nenhum áudio ou transcrição deve sair da máquina; verificações de atualização podem aparecer se você não as bloquear. Confira também se o Ollama só escuta em localhost (padrão), principalmente com IP público.',
          '**Sem armazenamento de áudio:** Nem o whisper.cpp nem o faster-whisper gravam arquivos de áudio por padrão — eles processam na memória. O orquestrador Python deste guia grava um arquivo WAV temporário para o whisper.cpp, que é excluído após a transcrição.',
          '**Sem histórico de conversas armazenado:** O histórico de conversas do script de exemplo está apenas na memória e é reiniciado ao reiniciar o programa. Para histórico persistente, implemente um armazenamento explícito com um banco de dados local e criptografia em repouso.',
          '**Conformidade com o RGPD:** Como a inferência roda localmente, um assistente de voz local de uso puramente interno pode não precisar de um acordo de operador para a camada de inferência; isso depende da sua configuração e não é aconselhamento jurídico. A conformidade da sua operação com o RGPD continua dependendo da base legal, das medidas técnicas e organizacionais e da finalidade.',
          '**Isolamento de rede:** Para máxima privacidade, adicione uma regra de firewall que bloqueie o tráfego de saída do processo do assistente. O Ollama e o whisper.cpp funcionarão normalmente — eles não requerem acesso à rede depois que os modelos são baixados.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usar um assistente de voz local para controlar a automação residencial?',
            a: 'Sim, se o seu sistema de automação residencial tiver uma API local. O Home Assistant (HASS) oferece excelente integração local — você pode chamar a API REST do HASS a partir do orquestrador depois que o LLM interpretar o comando. O LLM atua como analisador de intenções: "Acenda as luzes da sala" → JSON estruturado → chamada à API do HASS. Para sistemas de automação residencial proprietários (Ring, Nest, Philips Hue na nuvem) sem suporte de API local, não é possível integrar localmente sem acesso à internet.',
          },
          {
            q: 'Quantos idiomas o assistente de voz local suporta?',
            a: 'O Whisper reconhece 99 idiomas e o Piper tem vozes em mais de 40. O limite costuma ser o LLM: a Meta lista para o Llama 3.1 inglês, alemão, francês, italiano, português, hindi, espanhol e tailandês. Para outros idiomas, escolha um modelo cuja ficha os cite e veja se o Piper tem uma voz.',
          },
          {
            q: 'Qual é o hardware mínimo para obter menos de 2 segundos de latência?',
            a: 'Um Mac mini M6 (16 GB, R$ 10.799) ou um PC com NVIDIA RTX 3060 12 GB (placa usada US$ 310–350) costuma chegar a 1–2 segundos. O ideal são 8 GB ou mais de VRAM ou memória unificada para o Llama 3.1 8B em Q4, além de aceleração Metal ou CUDA para o Whisper. Um mini PC de 16 GB sem GPU (US$ 439) costuma levar 3–5 segundos: usável, mas bem mais lento.',
          },
          {
            q: 'O pipeline Whisper + LLM + Piper funciona no Windows?',
            a: 'Sim. O whisper.cpp compila com CMake e Visual Studio, o Ollama roda nativamente no Windows 10/11 e o Piper é instalado com pip. O orquestrador em Python usa sounddevice para o áudio. Se não quiser compilar e tiver GPU NVIDIA, use o faster-whisper (pip install). No script, aponte WHISPER_BIN para o whisper-cli.exe; uma compilação com Visual Studio costuma colocá-lo em build\\bin\\Release.',
          },
          {
            q: 'Como adiciono a busca web ao assistente de voz local?',
            a: 'Dê ao orquestrador uma ferramenta de busca e coloque os resultados no prompt. Uma instância SearXNG própria é uma escolha comum; nesse caso as buscas saem da sua rede, diferente do resto do pipeline. Para seus documentos, use um RAG local como AnythingLLM ou PrivateGPT. A busca aumenta a latência.',
          },
          {
            q: 'Qual é a diferença entre Whisper e Piper?',
            a: 'Fazem tarefas opostas e não são alternativas. O Whisper transforma fala em texto. O Piper transforma texto em fala, ou seja, a resposta do LLM em áudio. Um assistente de voz precisa dos dois, com o LLM no meio.',
          },
          {
            q: 'Qual modelo usar para reconhecimento de fala local?',
            a: 'Comece com o Whisper small no whisper.cpp e passe para o large-v3-turbo se a transcrição tiver erros demais, por exemplo em português com sotaque. Outros modelos abertos que rodam localmente são o [Voxtral Mini 3B](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) (Mistral, Apache 2.0, inclui português) e o [Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) (NVIDIA, CC BY 4.0, idiomas europeus). A PromptQuorum não testou esses dois neste pipeline.',
          },
          {
            q: 'Dá para montar um assistente de voz local sem programar e sem GPU?',
            a: 'Sim, principalmente para casa inteligente. O [Home Assistant](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) oferece um pipeline Assist local com Piper e Speech-to-Phrase (comandos fixos) ou Whisper. Segundo a documentação, o Whisper leva cerca de 8 segundos por comando em um Raspberry Pi 4 e menos de um segundo em um Intel NUC. O pipeline em Python deste guia também roda sem GPU, só que mais devagar.',
          },
          {
            q: 'A proteção de dados vale para um assistente de voz local?',
            a: 'A inferência local evita enviar áudio e texto a um provedor de IA externo. A conformidade com a LGPD ou outra lei ainda depende da finalidade, da base legal e das salvaguardas, principalmente se outras pessoas forem gravadas ou em uso empresarial. Isto não é aconselhamento jurídico.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[whisper.cpp (GitHub)](https://github.com/ggml-org/whisper.cpp) — Código, compilação com CMake, modelos, VAD e whisper-stream.',
          '[Ollama Library](https://ollama.com/library) — Tags e tamanhos de download dos modelos.',
          '[Piper (OHF-Voice/piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — Desenvolvimento atual do Piper (GPL-3.0), vozes e CLI.',
          '[openWakeWord (GitHub)](https://github.com/dscripka/openWakeWord) — Código, licença dos modelos pré-treinados, treinamento.',
          '[Porcupine (GitHub)](https://github.com/Picovoice/porcupine) — SDK de palavra de ativação.',
          '[Home Assistant Community: Porcupine Free Tier](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382) — Aviso do fim do plano gratuito da Picovoice.',
          '[Home Assistant: Local Assist pipeline](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Configuração do pipeline com Speech-to-Phrase e Whisper.',
          '[coqui-tts (idiap, GitHub)](https://github.com/idiap/coqui-ai-TTS) — Fork mantido do Coqui TTS.',
          '[Voxtral Mini 3B (Hugging Face)](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) — Ficha do modelo.',
          '[Parakeet TDT 0.6B v3 (Hugging Face)](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) — Ficha do modelo.',
          '[Apple: Mac mini](https://www.apple.com/br/shop/buy-mac/mac-mini) — Preço de tabela, 13 de dezembro de 2026.',
          '[Raspberry Pi 5: Engadget](https://engadget.com/2332116/raspberry-pi-5-price-increase) — Preço da placa de 8 GB, dezembro de 2026.',
          '[Beelink](https://www.bee-link.com) — Preço de tabela Beelink EQR5 16 GB, 13 de dezembro de 2026.',
          '[InsiderLLM: used GPU guide](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) — Preços de venda de RTX 3060 usada, 17–26 de novembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Reconhecimento de voz local 2026: Whisper.cpp vs faster-whisper](/pt/power-local-llm/local-whisper-stt-comparison) — Análise aprofundada da camada STT deste pipeline.',
          '[TTS local e clonagem de voz 2026: Piper vs Coqui vs XTTS v2](/pt/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — Análise aprofundada da camada TTS e das opções de clonagem de voz.',
          '[Pipeline de IA multimodal local 2026](/pt/power-local-llm/local-multimodal-pipeline-voice-vision-text) — Amplie este pipeline de voz com suporte para modelos de visão.',
          '[Como instalar o Ollama](/pt/local-llms/how-to-install-ollama) — Instalação do Ollama e gestão de modelos.',
          '[Guia de hardware para LLM local](/pt/local-llms/local-llm-hardware-guide) — Seleção de hardware para o pipeline completo de voz + LLM.',
          '[Construa um assistente de voz local no seu telefone](/pt/power-local-llm/voice-assistant-local-mobile-offline) — A versão móvel deste guia (iPhone + Android).',
        ],
      },
    },
       schema: {
       '@context': 'https://schema.org',
       '@type': 'TechArticle',
       headline: 'Crie um assistente de voz totalmente offline em 2026: Whisper + LLM + Piper (passo a passo)',
       description: 'whisper.cpp para STT, Ollama + Llama 3.1 8B para raciocínio, Piper TTS para áudio. Latência de 1–2 s em GPU. Orquestrador Python + configuração de palavra de ativação. 2026.',
       url: 'https://www.promptquorum.com/pt/power-local-llm/build-local-voice-assistant',
       inLanguage: 'pt-BR',
       datePublished: '2026-05-24',
       dateModified: '2026-11-09',
       author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
       publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
       'proficiencyLevel': 'Advanced',
     },
},

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    title: 'بناء مساعد صوتي يعمل بالكامل دون اتصال ⁨2026⁩: ⁨Whisper⁩ + نموذج لغة + ⁨Piper⁩ (خطوة بخطوة)',
    seoTitle: 'مساعد صوتي لا اتصال ⁨2026⁩: ⁨Whisper + LLM + Piper TTS⁩',
    intro:
      'يجمع المساعد الصوتي الذي يعمل دون اتصال في 2026 ثلاثة مكوّنات: whisper.cpp للتعرف على الكلام، ونموذج LLM محلي (Llama 3.1 8B أو Ministral 3 8B أو Phi-4-mini عبر Ollama) للاستدلال، وPiper TTS لإخراج الصوت. يكون زمن الاستجابة الكلي على حاسوب مكتبي بمعالج رسومي 1–2 ثانية عادةً، وعلى Mac mini M6 أقل من 1.5 ثانية عادةً، وعلى Raspberry Pi 5 نحو 5–8 ثوانٍ، وهو مناسب للأسئلة دون استخدام اليدين لا للمحادثة. يشرح هذا الدليل كل طبقة خطوة بخطوة مع جداول العتاد وكود Python وإعداد كلمة التنبيه وطرق تقليل زمن الاستجابة.',
    metaDescription:
      'whisper.cpp + Ollama + Piper TTS بدون سحابة. زمن استجابة 1–2 ثانية على RTX 3060، وأقل من 1.5 ثانية على Mac mini M6. كود Python وكلمة التنبيه.',
    heroImage: '/images/build-local-voice-assistant-2026-hardware-tiers-hero-ar.webp',
    twitterDescription:
      'مساعد صوتي DIY دون اتصال 2026: Whisper STT + نموذج لغة محلي + Piper TTS. بدون سحابة، بدون اشتراك. دليل شامل مع مواصفات الأجهزة وكود Python وإعداد كلمة التنبيه.',
    audience:
      'مطوّرون وهواة يريدون مساعداً صوتياً خاصاً يعمل بالكامل دون اتصال — بديل لـ Siri أو Alexa يعمل محلياً على أجهزتهم الخاصة بعد الإعداد.',
    readTime: '14 دقيقة قراءة',
    educationalLevel: 'Advanced',
    primaryTerm: 'مساعد صوتي بدون اتصال',
    targetKeywords: [
      'بناء مساعد صوتي بدون اتصال 2026',
      'pipeline whisper llm piper',
      'مساعد صوتي محلي python',
      'مساعد صوتي خاص بدون سحابة',
      'whisper.cpp ollama piper',
      'مساعد صوتي مفتوح المصدر 2026',
      'مساعد صوتي DIY raspberry pi',
      'بديل alexa بدون اتصال',
    ],
    current_models_mentioned: [
      'whisper.cpp large-v3',
      'Whisper small',
      'Whisper base',
      'Llama 3.1 8B',
      'Phi-4',
      'Phi-4-mini 3.8B',
      'Ministral 3 8B',
      'Piper TTS',
      'Coqui TTS',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi 5 (8 GB)',
      'Mini PC (16 GB RAM)',
      'NVIDIA RTX 3060 12 GB',
      'Mac mini M6 (16 GB)',
    ],
    leadAnswerBlock:
      '**يتطلب المساعد الصوتي الكامل دون اتصال في 2026 ثلاثة مكوّنات: whisper.cpp للتعرف على الكلام، ونموذج LLM محلياً عبر Ollama للاستدلال، وPiper TTS لإخراج الصوت.** يربط سكربت Python بينها: يسجل الصوت ويحوله إلى نص ويرسله إلى النموذج ثم يحوّل الرد إلى كلام. على حاسوب مكتبي ببطاقة RTX 3060 سعة 12 GB يكون زمن الاستجابة 1–2 ثانية عادةً مع Llama 3.1 8B وWhisper small. وعلى Mac mini M6 (16 GB) يكون 1–1.5 ثانية عادةً. وعلى Raspberry Pi 5 (8 GB) نحو 5–8 ثوانٍ مع Phi-4-mini 3.8B. أضف كاشف كلمة تنبيه مثل openWakeWord ليبقى المساعد منصتاً دون تشغيل Whisper باستمرار.',
    quickAnswerTop: {
      ar: {
        question: 'كيف تبني مساعداً صوتياً يعمل بالكامل دون اتصال في 2026؟',
        answer:
          'اجمع ثلاثة مكوّنات: whisper.cpp (تحويل الكلام إلى نص)، ونموذج محلي عبر Ollama (الاستدلال)، وPiper TTS (تحويل النص إلى كلام). يربطها سكربت Python: الميكروفون → Whisper → النص → نموذج Ollama → الرد → Piper → السماعة. يغنيك كاشف كلمة التنبيه عن تشغيل Whisper باستمرار. خصص 8–16 GB من الذاكرة (حاسوب مكتبي) أو 8 GB على الأقل من ذاكرة المعالج الرسومي. الأسعار في 13 ديسمبر 2026: Raspberry Pi 5 بسعة 8 GB بـ 175$ (اللوحة فقط، السعر الرسمي في الولايات المتحدة)، حاسوب مصغر 16 GB بـ 439$، بطاقة RTX 3060 مستعملة 12 GB بـ 310–350$ (البطاقة فقط، أسعار بيع أمريكية من 17 إلى 26 نوفمبر 2026)، وMac mini M6 بسعة 16 GB بـ 899$.',
        bullets: [
          'الطبقة 1 — STT: whisper.cpp (متعدد المنصات، Metal على Mac) أو faster-whisper (GPU من NVIDIA).',
          'الطبقة 2 — LLM: Ollama مع Llama 3.1 8B (مكتبي) أو Phi-4-mini (Pi/محمول) أو Ministral 3 8B (GPU).',
          'الطبقة 3 — TTS: Piper (سريع، على CPU، لكل العتاد)، وcoqui-tts (أثقل، ويُفضل معه GPU).',
          'الرابط: منسّق Python — التقاط الصوت ← STT ← نموذج اللغة ← TTS ← تشغيل.',
          'كلمة التنبيه: openWakeWord (الكود Apache 2.0؛ النماذج المدربة مسبقاً CC BY-NC-SA 4.0 غير تجارية). أما Porcupine (Picovoice) فمنتج تجاري، وقد انتهت فئته المجانية في 30 يونيو 2026.',
          'زمن الاستجابة: 1–2 ثانية على GPU مكتبي / Mac M6، و5–8 ثوانٍ على Raspberry Pi 5.',
          'الأسعار: Raspberry Pi 5 بـ 175$، حاسوب مصغر 439$، RTX 3060 مستعملة 310–350$ (البطاقة فقط)، Mac mini M6 بـ 899$.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'لماذا تبني مساعداً صوتياً محلياً؟', anchor: '#why-build' },
      { label: 'معمارية الطبقات الثلاث', anchor: '#architecture' },
      { label: 'متطلبات الأجهزة', anchor: '#hardware' },
      { label: 'الخطوة 1: إعداد التعرف على الكلام', anchor: '#step1-stt' },
      { label: 'الخطوة 2: إعداد نموذج اللغة المحلي', anchor: '#step2-llm' },
      { label: 'الخطوة 3: إعداد تركيب الكلام', anchor: '#step3-tts' },
      { label: 'الخطوة 4: ربط المسار', anchor: '#step4-pipeline' },
      { label: 'الخطوة 5: كشف كلمة التنبيه', anchor: '#step5-wake-word' },
      { label: 'تحسين زمن الاستجابة', anchor: '#latency' },
      { label: 'الخصوصية والأمان', anchor: '#privacy' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'قراءة ذات صلة', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        title: 'النقاط الرئيسية',
        items: [
          '**مكدّس المساعد الصوتي دون اتصال هو: whisper.cpp ← نموذج LLM عبر Ollama ← Piper TTS، منسَّق بسكريبت Python.** whisper.cpp وOllama وPiper برمجيات مفتوحة المصدر وتعمل دون اتصال بعد التثبيت؛ أما أوزان نموذج LLM فتخضع لرخصتها الخاصة (مثلاً رخصة مجتمع Llama 3.1، وMIT لنموذج Phi-4).',
          '**زمن الاستجابة الكامل على GPU مكتبي (RTX 3060 بـ 12 GB): عادةً 1–2 ثانية.** زمن استجابة بهذا المدى يبدو عادةً طبيعياً في التفاعل الصوتي؛ ولم تُجرِ PromptQuorum مقارنة قياسية مع Alexa أو Google Assistant. استخدم Whisper small وLlama 3.1 8B لهذه النتيجة.',
          '**جهاز Raspberry Pi 5 (8 GB) منصة مجدية لكن بطيئة.** مع Phi-4-mini 3.8B وWhisper base، يتراوح زمن الاستجابة تقريباً بين 5 و8 ثوانٍ. مفيد للاستفسارات الحرّة التي يتقبل فيها المستخدم توقفاً أطول، لا للمحادثات.',
          '**يُعد Mac mini M6 (16 GB، 899$) أبسط طريقة جاهزة للوصول إلى زمن استجابة منخفض.** يشغّل Ollama وwhisper.cpp بتسريع Metal على الذاكرة الموحدة، ويكون زمن الاستجابة المعتاد نحو 1–1.5 ثانية مع Llama 3.1 8B. إن كان لديك حاسوب فإضافة بطاقة RTX 3060 مستعملة أرخص. هذه قيم استرشادية، ولم تختبر PromptQuorum هذا المسار على M6.',
          '**أضف كلمة تنبيه لتتجنب تشغيل Whisper باستمرار.** openWakeWord (الكود Apache 2.0، النماذج المدربة CC BY-NC-SA 4.0 غير تجارية، مع دعم كلمات مخصصة) خيار مفتوح المصدر شائع؛ راجع الرخصة قبل الاستخدام التجاري. وقد أنهت Picovoice الفئة المجانية من Porcupine في 30 يونيو 2026، فصار يتطلب اتفاقاً تجارياً.',
          '**هلوسة Whisper أثناء الصمت مشكلة شائعة.** قد يحوّل الصمت إلى كلمات حشو أو عبارات عشوائية. استخدم كشف النشاط الصوتي (whisper.cpp `--vad`) أو عتبة طاقة صوتية قبل التفريغ.',
          '**يعمل الاستدلال محلياً؛ ولا ترسل هذه المنظومة أي صوت أو نص إلى خدمة سحابية افتراضياً.** قد يتحقق Ollama مع ذلك من التحديثات، ويتحقق Porcupine (إن استُخدم) من مفتاحه عبر الإنترنت، وتُنزَّل النماذج عند الإعداد ما لم تحجب حركة المرور الصادرة. تحقق بـ Wireshark بعد التجميع. تزيل المعالجة المحلية مسألة النقل إلى أطراف ثالثة ومسألة المعالج في طبقة الاستدلال؛ أما امتثال عملك للائحة GDPR فيظل يعتمد على الأساس القانوني والتدابير التقنية والتنظيمية والغرض. هذا ليس استشارة قانونية.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**طبقة STT:** whisper.cpp (الأفضل لـ Apple Silicon والأجهزة المدمجة)، faster-whisper (الأفضل لمسارات Python مع GPU من NVIDIA).',
          '**طبقة LLM:** Ollama مع Llama 3.1 8B (4.9 GB) أو Ministral 3 8B (6.0 GB) أو Phi-4-mini 3.8B (2.5 GB) للعتاد الصغير.',
          '**طبقة TTS:** Piper (سريع ويعمل على CPU، بما فيه Raspberry Pi)، وcoqui-tts (تفريعة Coqui المُصانة، أثقل).',
          '**خيارات كلمة التنبيه:** openWakeWord (الكود Apache 2.0، النماذج غير تجارية، دون اتصال)، وPorcupine (تجاري).',
          '**الحد الأدنى:** Raspberry Pi 5 بذاكرة 8 GB (175$، اللوحة فقط) بزمن 5–8 ثوانٍ.',
          '**العتاد الموصى به:** Mac mini M6 بسعة 16 GB (899$) أو حاسوب ببطاقة RTX 3060 مستعملة 12 GB (310–350$ للبطاقة) بزمن 1–2 ثانية.',
          '**اللغات:** يدعم Whisper 99 لغة، ولدى Piper أصوات لأكثر من 40 لغة، ويختلف أداء النموذج حسب اللغة.',
        ],
      },
      whyBuild: {
        id: 'why-build',
        title: 'لماذا تبني مساعداً صوتياً محلياً؟',
        content:
          'توجّه Alexa وSiri وGoogle Assistant معظم الطلبات الصوتية عبر خوادم سحابية (راجع وثائق الخصوصية الحالية لكل مزوّد). أما المساعد الصوتي المحلي فيعالج كل شيء على أجهزتك الخاصة.',
        items: [
          '**الخصوصية:** افتراضياً لا يغادر أي صوت منزلك. لا تُخزَّن مقاطع صوت كلمة التنبيه في السحابة. لا تاريخ محادثات على خوادم أطراف ثالثة. ضروري للمهنيين في الرعاية الصحية والمحامين والصحفيين وكل من لديه عمل حساس.',
          '**التكلفة:** لا اشتراك لبرمجيات هذه المجموعة. تدفع ثمن العتاد مرة واحدة ثم الكهرباء.',
          '**التخصيص:** اختر كلمة التنبيه والشخصية وكلمة النظام والوظائف. أضف أوامر مخصصة وصل أنظمة المنزل الذكي المحلية وادمج واجهات API محلية.',
          '**التشغيل دون اتصال:** يعمل بدون إنترنت. انقطاع الكهرباء (مع UPS) + انقطاع الإنترنت: مساعدك المحلي لا يزال يعمل. مفيد في الأكواخ والمواقع البعيدة وللتأهب للطوارئ.',
          '**ما تخسره:** البحث على الويب والتكامل مع المنازل الذكية ذات السحب الاحتكارية ومزامنة التقويم مع خدمات السحابة وسنوات الضبط الدقيق التي تجعل Alexa/Siri سلسة في الحالات الحدية.',
          '**التكامل مع المنزل الذكي:** صل مساعدك الصوتي المحلي مباشرةً بـ Home Assistant للتحكم في الأضواء والترموستات والمستشعرات بالصوت — يعمل الاستدلال دون اتصال. راجع [المساعد الصوتي المحلي للمنزل الذكي ←](/ar/smart-home/local-voice-assistant-smart-home) للدليل الكامل لإعداد Piper + Whisper + Home Assistant.',
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'معمارية الطبقات الثلاث',
        content:
          '**يتكون المساعد الصوتي دون اتصال من ثلاث طبقات مستقلة تربطها منسّق Python.**',
        image: '/images/build-local-voice-assistant-2026-pipeline-architecture-ar.svg',
        imageCaption:
          'خط أنابيب المساعد الصوتي دون اتصال: whisper.cpp للتعرف على الكلام، Ollama مع Llama 3.1 8B للاستدلال، وPiper TTS لتحويل النص إلى كلام، تُربط جميعها بواسطة منسّق Python مع بوابة اختيارية لكلمة التنبيه عبر OpenWakeWord أو Porcupine.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'الميكروفون → whisper.cpp (STT) → نموذج Ollama → Piper TTS → السماعة: ثلاثة مكوّنات مستقلة يربطها سكربت Python قصير.',
          },
          {
            type: 'plain-terms',
            text: 'فكّر في الأمر كسلسلة تمرير: أنت تتكلم، Whisper يكتبه، يفكّر النموذج في رد ويكتبه، Piper يقرأه بصوت عالٍ. كل خطوة برنامج مستقل؛ Python يمرّر النص بينها.',
          },
        ],
        items: [
          '**الطبقة 1 — STT (التعرف على الكلام):** whisper.cpp أو faster-whisper. تحوّل صوت الميكروفون إلى نص. تعمل دون اتصال بالشبكة.',
          '**الطبقة 2 — LLM (الاستدلال):** Ollama يشغّل Llama 3.1 8B أو Ministral 3 8B أو Phi-4-mini. يستقبل النص المفرّغ وسجل المحادثة وتعليمات النظام ثم يولد الرد، ويعمل دون اتصال.',
          '**الطبقة 3 — TTS (تركيب الكلام):** Piper أو Coqui TTS. يحوّل نص رد النموذج إلى صوت ويُشغّله عبر مكبر الصوت. يعمل دون اتصال بالشبكة.',
          '**المنسّق:** سكريبت Python يربط المكونات الثلاثة: يلتقط صوت الميكروفون ← يمرّره لـ STT ← يمرّر النص لنموذج اللغة ← يمرّر الرد لـ TTS ← يُشغّل الصوت.',
          '**كلمة التنبيه (اختيارية):** كاشف خفيف دائم التشغيل (OpenWakeWord أو Porcupine) ينشّط المسار الكامل فقط عند كشف عبارتك المختارة. بدون هذا، يشغّل المنسّق whisper.cpp باستمرار — يستهلك CPU أكثر ويولّد إيجابيات كاذبة أكثر.',
        ],
      },
      hardware: {
        id: 'hardware',
        title: 'متطلبات الأجهزة',
        content:
          'أربع فئات من العتاد مرتبة من الأضعف إلى الأقوى أداءً، وكلها تشغّل مجموعة Whisper + LLM + Piper كاملة. أزمنة الاستجابة قيم استرشادية لكل فئة ولم تقسها PromptQuorum. تاريخ الأسعار: 13 ديسمبر 2026 (RTX 3060 المستعملة: أسعار بيع أمريكية من 17 إلى 26 نوفمبر 2026).',
        columns: ['الإعداد', 'نموذج STT', 'نموذج اللغة', 'TTS', 'سعر العتاد', 'زمن الاستجابة الكامل'],
        rows: [
          {
            'الإعداد': 'Raspberry Pi 5 (8 GB)',
            'نموذج STT': 'Whisper base (CPU)',
            'نموذج اللغة': 'Phi-4-mini 3.8B Q4',
            'TTS': 'Piper (CPU)',
            'سعر العتاد': '175$ (اللوحة فقط)',
            'زمن الاستجابة الكامل': '5–8 ثوانٍ',
          },
          {
            'الإعداد': 'Mini PC (16 GB RAM)',
            'نموذج STT': 'Whisper small (CPU)',
            'نموذج اللغة': 'Llama 3.1 8B Q4 (CPU)',
            'TTS': 'Piper (CPU)',
            'سعر العتاد': '439$ (Beelink EQR5)',
            'زمن الاستجابة الكامل': '3–5 ثوانٍ',
          },
          {
            'الإعداد': 'حاسوب مكتبي (RTX 3060 بـ 12 GB)',
            'نموذج STT': 'Whisper small (GPU)',
            'نموذج اللغة': 'Llama 3.1 8B Q4 (GPU)',
            'TTS': 'Piper أو Coqui (CPU/GPU)',
            'سعر العتاد': '310–350$ (البطاقة المستعملة فقط)',
            'زمن الاستجابة الكامل': '1–2 ثانية',
          },
          {
            'الإعداد': 'Mac mini M6 (16 GB)',
            'نموذج STT': 'Whisper small (Metal)',
            'نموذج اللغة': 'Llama 3.1 8B (Metal)',
            'TTS': 'Piper (CPU)',
            'سعر العتاد': '899$ (16 GB)',
            'زمن الاستجابة الكامل': '1–1.5 ثانية',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Mac mini M6 جهاز كامل يُتوقع أن يصل إلى أقل من ثانيتين دون بطاقة رسومية أو تعريفات NVIDIA. يحتوي على مروحة ويشغّل Whisper وOllama على الذاكرة الموحدة نفسها. سعر فئة الحاسوب المكتبي يشمل البطاقة المستعملة فقط لا الحاسوب.',
          },
        ],
      },
      step1STT: {
        id: 'step1-stt',
        title: 'الخطوة 1: إعداد التعرف على الكلام',
        content:
          'ثبّت whisper.cpp لـ Apple Silicon والأجهزة المدمجة؛ وثبّت faster-whisper للإعدادات ذات GPU من NVIDIA.',
        items: [
          '**ثبّت whisper.cpp:** `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`',
          '**نزّل النموذج:** `sh ./models/download-ggml-model.sh small` (466 MiB على القرص ونحو 852 MB في الذاكرة)',
          '**اختبر التفريغ:** `./build/bin/whisper-cli -m models/ggml-small.bin -f samples/jfk.wav` ويجب أن يظهر نص الجملة المنطوقة.',
          '**التسريع على Mac:** يستخدم Apple Silicon واجهة Metal افتراضياً. لـ Core ML شغّل `bash ./models/generate-coreml-model.sh small` ثم ابنِ بالأمر `cmake -B build -DWHISPER_COREML=1`.',
          '**اختيار نموذج Whisper:** base لـ Raspberry Pi (نحو 388 MB)، وsmall كحل وسط (نحو 852 MB)، وlarge-v3 لأعلى دقة (نحو 3.9 GB)، أو large-v3-turbo (تنزيل 1.5 GiB) لنموذج كبير أسرع.',
          '**معالجة الصمت:** فعّل كشف النشاط الصوتي بـ `--vad --vad-model <model>` (Silero VAD) حتى لا يتحول الصمت إلى نص مختلق.',
          '**اختبر بتسجيل مدته 10 ثوانٍ:** سجّل جملة تجريبية بصيغة WAV ‏16 بت وتحقق من النص مع الضجيج ومع الصوت الخافت.',
        ],
      },
      step2LLM: {
        id: 'step2-llm',
        title: 'الخطوة 2: إعداد نموذج اللغة المحلي',
        content:
          'ثبّت Ollama ونزّل نموذج اللغة. اضبط كلمة النظام لسلوك المساعد الصوتي — ردود أقصر، بدون Markdown، شخصية مناسبة.',
        items: [
          '**ثبّت Ollama:** نزّله من ollama.com، وهو متاح لأنظمة macOS وLinux وWindows.',
          '**نزّل نموذجاً:** `ollama pull llama3.1:8b` (موصى به) أو `ollama pull ministral-3:8b` أو `ollama pull phi4-mini` (2.5 GB للعتاد الصغير). يمكن استبداله بنماذج صغيرة أحدث مثل Qwen3.5 أو Gemma 4، ولم تختبرها PromptQuorum في هذا المسار.',
          '**الاختبار:** `ollama run llama3.1:8b "What is the capital of France?"` — تحقق أن الرد دقيق وسريع.',
          '**كلمة النظام للصوت:** استخدم كلمة نظام قصيرة توجيهية: "أنت مساعد صوتي مفيد. اجعل الردود موجزة — 1–3 جمل كحد أقصى. لا تستخدم قوائم أو Markdown أو تنسيقاً. تحدث بشكل طبيعي كما في محادثة."',
          '**درجة الحرارة:** اضبط `temperature` بين 0.3 و0.5 ضمن `options` في الواجهة البرمجية لردود صوتية أكثر ثباتاً.',
          '**الحد الأقصى للرموز:** قيّد طول الرد بالخيار `num_predict` (مثلاً 150)، فالردود الطويلة أبطأ في التوليد الصوتي وأقل طبيعية.',
        ],
      },
      step3TTS: {
        id: 'step3-tts',
        title: 'الخطوة 3: إعداد تركيب الكلام',
        content:
          'ثبّت Piper لكل فئات العتاد. يعمل على CPU بما فيه Raspberry Pi دون GPU. وقد انتقل التطوير من مستودع rhasspy/piper المؤرشف إلى OHF-Voice/piper1-gpl (رخصة GPL-3.0).',
        items: [
          '**ثبّت Piper:** `pip install piper-tts`',
          '**نزّل صوتاً:** `python3 -m piper_tts.download_voices ar_JO-kareem-medium --data-dir voices` (يستخدم السكربت أدناه `en_US-lessac-medium`، وتختلف رخص الأصوات).',
          '**اختبر:** `python3 -m piper_tts -m voices/ar_JO-kareem-medium.onnx -f test.wav -- "مرحباً، كيف أساعدك؟"` ثم شغّل test.wav.',
          '**إخراج الصوت:** يكتب Piper ملفات WAV أو PCM خاماً. شغّلها بـ `aplay` (Linux) أو `afplay` (Mac) أو مكتبة `sounddevice` في Python.',
          '**أصوات بديلة:** coqui-tts هي التفريعة المُصانة من Coqui TTS. ثبّت PyTorch ثم `pip install coqui-tts` و `tts --model_name tts_models/en/vctk/vits --speaker_idx p225 --text "Hello" --out_path test.wav`، وهي أثقل من Piper.',
          '**اختيار الصوت:** للمساعدات الصوتية، اختر صوتاً بجودة متوسطة بدلاً من عالية — الأصوات المتوسطة أسرع والفرق لا يُذكر عبر مكبر الصوت.',
        ],
      },
      step4Pipeline: {
        id: 'step4-pipeline',
        title: 'الخطوة 4: ربط المسار',
        content:
          'يربط منسّق Python المكونات STT ← نموذج اللغة ← TTS. السكريبت يلتقط صوت الميكروفون، يُحوّله مع Whisper، يُرسل النص لـ Ollama، يحوّل الرد إلى كلام مع Piper ويُشغّله. ثبّت أولاً حزم Python التي يستوردها السكريبت: `pip install sounddevice soundfile numpy requests`.',
        codeBlock: `#!/usr/bin/env python3
"""Minimal offline voice assistant: Whisper STT + Ollama LLM + Piper TTS."""

import os
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

SAMPLE_RATE = 16000
RECORD_SECONDS = 5
OLLAMA_URL = "http://localhost:11434/api/chat"
# Windows (Visual Studio build): usually ./whisper.cpp/build/bin/Release/whisper-cli.exe
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"
PIPER_VOICE = "voices/en_US-lessac-medium.onnx"
SYSTEM_PROMPT = (
    "You are a helpful voice assistant. Keep responses to 1-3 sentences. "
    "Never use markdown, bullet points, or formatting. Speak naturally."
)

conversation_history = []

def record_audio(seconds: int = RECORD_SECONDS) -> np.ndarray:
    print("Listening...")
    audio = sd.rec(int(seconds * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
    sd.wait()
    return audio

def transcribe(audio: np.ndarray) -> str:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    # Use the file only after it is closed (required on Windows)
    sf.write(path, audio, SAMPLE_RATE)
    result = subprocess.run(
        [WHISPER_BIN, "-m", WHISPER_MODEL, "-f", path, "--no-timestamps", "--no-prints"],
        capture_output=True, encoding="utf-8", check=True
    )
    os.remove(path)
    return result.stdout.strip()

def ask_llm(text: str) -> str:
    conversation_history.append({"role": "user", "content": text})
    response = requests.post(OLLAMA_URL, json={
        "model": "llama3.1:8b",
        "messages": [{"role": "system", "content": SYSTEM_PROMPT}] + conversation_history,
        "options": {"temperature": 0.4, "num_predict": 150},
        "keep_alive": -1,
        "stream": False,
    }, timeout=120)
    response.raise_for_status()
    reply = response.json()["message"]["content"]
    conversation_history.append({"role": "assistant", "content": reply})
    return reply

def speak(text: str) -> None:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        path = f.name
    subprocess.run(
        [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", path, "--", text],
        check=True
    )
    data, sr = sf.read(path)
    sd.play(data, sr)
    sd.wait()
    os.remove(path)

def main():
    print("Voice assistant ready. Press Ctrl+C to stop.")
    while True:
        audio = record_audio()
        transcript = transcribe(audio)
        if not transcript or len(transcript) < 3:
            continue
        print(f"You: {transcript}")
        response = ask_llm(transcript)
        print(f"Assistant: {response}")
        speak(response)

if __name__ == "__main__":
    main()`,
        codeLanguage: 'python',
        callouts: [
          {
            type: 'note',
            text: 'هذا مسار مبسط يسجل مدة ثابتة. في الاستخدام الفعلي استخدم كشف النشاط الصوتي (VAD) للتسجيل حتى ينتهي الكلام. يتضمن faster-whisper أداة Silero VAD، ويوفر whisper.cpp المثال whisper-stream والخيار --vad.',
          },
        ],
      },
      step5WakeWord: {
        id: 'step5-wake-word',
        title: 'الخطوة 5: كشف كلمة التنبيه',
        content:
          '**يُشغّل كاشف كلمة التنبيه نموذجاً خفيفاً بشكل مستمر وينشّط المسار الكامل فقط عند كشف عبارتك المختارة.** بدونه، يعمل Whisper باستمرار — يستهلك CPU/GPU أكثر ويولّد إيجابيات كاذبة أكثر مع ضوضاء الخلفية.',
        items: [
          '**openWakeWord (الكود: Apache 2.0؛ النماذج المدربة: CC BY-NC-SA 4.0 غير تجارية):** النماذج المدربة مرخصة للاستخدام غير التجاري فقط؛ راجع الرخصة في [مستودع openWakeWord](https://github.com/dscripka/openWakeWord) قبل أي استخدام تجاري. يعمل على CPU ويتضمن نموذج "hey jarvis" (بالإنجليزية). ثبّته بـ `pip install openwakeword` ثم نزّل النماذج مرة واحدة بـ `openwakeword.utils.download_models()`.',
          '**Porcupine (Picovoice):** محرك مملوك فيه كلمات مدمجة مثل "jarvis". أنهت Picovoice الفئة المجانية في 30 يونيو 2026 وعطّلت مفاتيح AccessKey الخاصة بها ([وفق ما أُبلغ في مجتمع Home Assistant](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382)). راجع الشروط التجارية الحالية.',
          '**نمط التكامل:** شغّل OpenWakeWord/Porcupine في حلقة. عند كشف كلمة التنبيه، شغّل صوت "دينغ" (تغذية راجعة للمستخدم)، نشّط مسار Whisper + نموذج اللغة + TTS لاستفسار واحد وعد للاستماع لكلمة التنبيه بعد تشغيل TTS.',
          '**الحمل الدائم:** يذكر مشروع openWakeWord أن نواة واحدة من Raspberry Pi 3 تشغّل 15–20 نموذجاً في الزمن الحقيقي، فكلمة تنبيه واحدة حمل خفيف على Pi 5.',
          '**كلمات تنبيه مخصصة (openWakeWord):** يوفر المشروع دفتر Google Colab يدرّب نموذجاً من كلام اصطناعي في أقل من ساعة، وقد تضعف النتائج في بعض البيئات فاختبره في غرفتك.',
        ],
      },
      latencyOptimization: {
        id: 'latency',
        title: 'تحسين زمن الاستجابة',
        content:
          '**هدف 1–2 ثانية قابل للتحقيق على أجهزة مكتبية بالإعداد الصحيح.** يتوزع زمن الاستجابة على الطبقات الثلاث:',
        image: '/images/build-local-voice-assistant-2026-latency-by-hardware-ar.svg',
        imageCaption:
          'زمن الاستجابة الكلي للمساعد الصوتي حسب فئة الجهاز: Raspberry Pi 5 (8 جيجابايت) عند 5–8 ثوانٍ، ميني PC (16 جيجابايت رام) عند 3–5 ثوانٍ، سطح مكتب بمعالج RTX 3060 12 جيجابايت عند 1–2 ثانية، وMac mini M6 (16 جيجابايت) عند 1–1.5 ثانية، وهي أدنى قيمة بين هذه الفئات.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يضيف STT 0.2–0.5 ثانية، ويضيف زمن أول رمز في النموذج 0.5–1.5 ثانية، ويضيف TTS 0.1–0.3 ثانية — إجمالي 1–2 ثانية على GPU مكتبي.',
          },
          {
            type: 'plain-terms',
            text: 'النموذج هو أكبر عنق الزجاجة. التحسين الأكثر فعاليةً هو بدء بث إخراج TTS بينما يولّد النموذج الرموز — يبدأ المستخدم في سماع الرد قبل انتهاء النموذج من كتابته.',
          },
        ],
        items: [
          '**تحسين STT (~0.2–0.5 ثانية):** استخدم Whisper small بدلاً من large-v3. استخدم VAD لقطع الصمت قبل تمرير الصوت لـ Whisper — صوت أقصر = نسخ أسرع.',
          '**تحسين LLM (نحو 0.5–1.5 ثانية حتى أول رمز):** حمّل النموذج قبل أول سؤال وأبقه محملاً (`keep_alive: -1`؛ فافتراضياً يزيل Ollama النموذج الخامل بعد دقائق). استخدم تكميم Q4 وقيّد الردود بـ `num_predict` بين 100 و150.',
          '**بث النموذج ← TTS:** ابثّ إخراج النموذج رمزاً رمزاً. ابدأ TTS عند كل جملة كاملة (محددة بنقطة أو علامة استفهام). يُقلل هذا زمن الاستجابة المُدرَك بـ 0.3–0.7 ثانية — يسمع المستخدم بداية الرد بينما النموذج يولّد نهايته.',
          '**تحسين TTS (نحو 0.1–0.3 ثانية):** أبقِ Piper محملاً (خادم ويب أو واجهة Python) بدل تشغيله لكل جملة. يبث الخيار `--output-raw` الصوت أثناء توليده.',
          '**أبقِ النماذج في الذاكرة:** اضبط `keep_alive` في Ollama وشغّل Whisper كعملية دائمة، وتجنب إعادة التحميل بين الأسئلة.',
          '**زمن الاستجابة المستهدف:** Pi 5: ‏5–8 ثوانٍ (لغير المحادثة). حاسوب مصغر CPU: ‏3–5 ثوانٍ (حدّي). GPU مكتبي: 1–2 ثانية (طبيعي). Mac M6: ‏1–1.5 ثانية (ممتاز).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية والأمان',
        content:
          '**في مساعد صوتي محلي مُجمَّع بشكل صحيح، يعمل الاستدلال على أجهزتك ولا يُرسَل أي صوت أو نص إلى خدمة سحابية افتراضياً.** جميع المعالجة — التقاط الصوت والتعرف عليه واستدلال النموذج وTTS — تعمل بالكامل على أجهزتك.',
        items: [
          '**تحقق باستخدام Wireshark:** راقب واجهة الشبكة أثناء محادثة. يجب ألا يغادر الجهاز أي صوت أو نص مفرّغ، وقد تظهر فحوصات التحديث ما لم تحجبها. تأكد أيضاً أن Ollama ينصت على localhost فقط (الافتراضي)، خاصة مع عنوان IP عام.',
          '**لا تخزين للصوت:** لا whisper.cpp ولا faster-whisper يكتبان ملفات صوتية افتراضياً — يعالجان في الذاكرة. منسّق Python في هذا الدليل يكتب ملف WAV مؤقتاً لـ whisper.cpp يُحذف بعد النسخ.',
          '**لا تخزين لتاريخ المحادثة:** تاريخ المحادثة في سكريبت المثال موجود في الذاكرة فقط ويُعاد تعيينه عند إعادة تشغيل البرنامج. للتاريخ الدائم، نفّذ تخزيناً صريحاً بقاعدة بيانات محلية وتشفيراً في وضع الراحة.',
          '**امتثال GDPR:** بما أن الاستدلال يعمل محلياً، فقد لا يحتاج مساعد صوتي محلي للاستخدام الداخلي البحت إلى اتفاقية معالج لطبقة الاستدلال؛ ويعتمد ذلك على إعدادك وليس استشارة قانونية. أما امتثال عملك للائحة GDPR فيظل يعتمد على الأساس القانوني والتدابير التقنية والتنظيمية والغرض.',
          '**عزل الشبكة:** لأقصى خصوصية، أضف قاعدة جدار حماية تحجب حركة المرور الصادرة من عملية المساعد. سيعمل Ollama وwhisper.cpp بشكل طبيعي — لا يتطلبان الوصول للشبكة بعد تنزيل النماذج.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكنني استخدام مساعد صوتي محلي للتحكم في المنزل الذكي؟',
            a: 'نعم، إذا كان نظام المنزل الذكي لديك يمتلك API محلية. توفر Home Assistant (HASS) تكاملاً محلياً ممتازاً — يمكنك استدعاء REST API لـ HASS من المنسّق بعد تفسير النموذج للأمر. يعمل النموذج كمحلل نوايا: "أضئ أضواء الصالة" ← JSON منظّم ← استدعاء API لـ HASS. لأنظمة المنزل الذكي الاحتكارية (Ring وNest وPhilips Hue السحابية) التي لا تدعم API محلية، التكامل المحلي غير ممكن بدون اتصال بالإنترنت.',
          },
          {
            q: 'كم لغة يدعم مساعد الصوت المحلي؟',
            a: 'يتعرف Whisper على 99 لغة، ولدى Piper أصوات لأكثر من 40 لغة. القيد غالباً هو النموذج: تذكر Meta أن Llama 3.1 يدعم الإنجليزية والألمانية والفرنسية والإيطالية والبرتغالية والهندية والإسبانية والتايلاندية. للعربية اختر نموذجاً تذكر بطاقته دعمها وتأكد من توفر صوت مناسب في Piper.',
          },
          {
            q: 'ما الحد الأدنى من الأجهزة للحصول على زمن استجابة أقل من ثانيتين؟',
            a: 'يصل Mac mini M6 (16 GB، 899$) أو حاسوب ببطاقة NVIDIA RTX 3060 سعة 12 GB (بطاقة مستعملة 310–350$) عادةً إلى 1–2 ثانية. يُفضل 8 GB أو أكثر من ذاكرة المعالج الرسومي أو الموحدة لـ Llama 3.1 8B بتكميم Q4 مع تسريع Metal أو CUDA لـ Whisper. أما حاسوب مصغر 16 GB دون GPU (439$) فيستغرق عادةً 3–5 ثوانٍ، وهو صالح لكنه أبطأ بوضوح.',
          },
          {
            q: 'هل يعمل مسار Whisper + نموذج اللغة + Piper على Windows؟',
            a: 'نعم. يُبنى whisper.cpp بـ CMake وVisual Studio، ويعمل Ollama أصلياً على Windows 10/11، ويُثبت Piper بـ pip. يستخدم السكربت مكتبة sounddevice للتسجيل. وإن أردت تجنب الترجمة ولديك GPU من NVIDIA فاستخدم faster-whisper (pip install). وفي السكريبت وجّه WHISPER_BIN إلى whisper-cli.exe، وعادةً ما يضعه البناء بـ Visual Studio في build\\bin\\Release.',
          },
          {
            q: 'كيف أضيف البحث على الويب لمساعد الصوت المحلي؟',
            a: 'زوّد السكربت بأداة بحث وأضف النتائج إلى تعليمات النموذج. من الخيارات الشائعة SearXNG المستضاف ذاتياً، وعندها تغادر استعلامات البحث شبكتك خلافاً لبقية المسار. لمستنداتك استخدم RAG محلياً مثل AnythingLLM أو PrivateGPT. البحث يزيد زمن الاستجابة.',
          },
          {
            q: 'ما الفرق بين Whisper وPiper؟',
            a: 'يؤديان مهمتين متعاكستين ولا يغني أحدهما عن الآخر. Whisper يحوّل صوتك إلى نص، وPiper يحوّل رد النموذج إلى صوت. يحتاج المساعد الصوتي إلى الاثنين وبينهما نموذج LLM.',
          },
          {
            q: 'أي نموذج أستخدم للتعرف على الكلام محلياً؟',
            a: 'ابدأ بـ Whisper small عبر whisper.cpp وانتقل إلى large-v3-turbo إذا كثرت الأخطاء، مثلاً مع العربية أو اللهجات. من النماذج المفتوحة الأخرى التي تعمل محلياً [Voxtral Mini 3B](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) (من Mistral برخصة Apache 2.0) و[Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) (من NVIDIA برخصة CC BY 4.0 للغات الأوروبية)، ويظل Whisper الخيار الأنسب للعربية. لم تختبر PromptQuorum هذين في هذا المسار.',
          },
          {
            q: 'هل يمكنني بناء مساعد صوتي محلي دون برمجة أو GPU؟',
            a: 'نعم إذا كان الغرض التحكم في المنزل الذكي. يوفر [Home Assistant](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) مسار Assist محلياً مع Piper وSpeech-to-Phrase (أوامر محددة) أو Whisper. وتذكر وثائقه أن Whisper يستغرق نحو 8 ثوانٍ للأمر على Raspberry Pi 4 وأقل من ثانية على Intel NUC. كما يعمل مسار Python في هذا الدليل دون GPU لكن ببطء أكبر.',
          },
          {
            q: 'هل تنطبق قواعد حماية البيانات على المساعد الصوتي المحلي؟',
            a: 'الاستدلال المحلي يعني عدم تمرير الصوت والنص إلى مزود ذكاء اصطناعي خارجي. لكن الامتثال لأنظمة حماية البيانات مثل نظام حماية البيانات الشخصية السعودي أو القانون الإماراتي يعتمد على الغرض والأساس القانوني والضمانات، خاصة عند تسجيل أشخاص آخرين أو الاستخدام المؤسسي. هذا ليس استشارة قانونية.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[whisper.cpp (GitHub)](https://github.com/ggml-org/whisper.cpp) — الكود المصدري وبناء CMake والنماذج وVAD وwhisper-stream.',
          '[Ollama Library](https://ollama.com/library) — وسوم النماذج وأحجام التنزيل.',
          '[Piper (OHF-Voice/piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — التطوير الحالي لـ Piper (GPL-3.0) والأصوات وسطر الأوامر.',
          '[openWakeWord (GitHub)](https://github.com/dscripka/openWakeWord) — الكود ورخصة النماذج المدربة والتدريب المخصص.',
          '[Porcupine (GitHub)](https://github.com/Picovoice/porcupine) — حزمة كلمة التنبيه.',
          '[Home Assistant Community: Porcupine Free Tier](https://community.home-assistant.io/t/porcupine-free-tier-shutdown-alternatives-for-home-assistant-voice-users/1012382) — إشعار انتهاء الفئة المجانية لدى Picovoice.',
          '[Home Assistant: Local Assist pipeline](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — إعداد مسار Speech-to-Phrase وWhisper.',
          '[coqui-tts (idiap, GitHub)](https://github.com/idiap/coqui-ai-TTS) — التفريعة المُصانة من Coqui TTS.',
          '[Voxtral Mini 3B (Hugging Face)](https://huggingface.co/mistralai/Voxtral-Mini-3B-2507) — بطاقة النموذج.',
          '[Parakeet TDT 0.6B v3 (Hugging Face)](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) — بطاقة النموذج.',
          '[Apple: Mac mini](https://www.apple.com/shop/buy-mac/mac-mini) — السعر المعلن، 13 ديسمبر 2026.',
          '[Raspberry Pi 5: Engadget](https://engadget.com/2332116/raspberry-pi-5-price-increase) — سعر لوحة 8 GB، ديسمبر 2026.',
          '[Beelink](https://www.bee-link.com) — السعر المعلن لـ Beelink EQR5 بذاكرة 16 GB، ‏13 ديسمبر 2026.',
          '[InsiderLLM: used GPU guide](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) — أسعار بيع RTX 3060 المستعملة، 17–26 نوفمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[التعرف على الكلام المحلي 2026: Whisper.cpp مقابل faster-whisper](/ar/power-local-llm/local-whisper-stt-comparison) — تحليل معمّق لطبقة STT في هذا المسار.',
          '[TTS المحلي واستنساخ الصوت 2026: Piper مقابل Coqui مقابل XTTS v2](/ar/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — تحليل معمّق لطبقة TTS وخيارات استنساخ الصوت.',
          '[مسار ذكاء اصطناعي متعدد الأوضاع محلي 2026](/ar/power-local-llm/local-multimodal-pipeline-voice-vision-text) — وسّع مسار الصوت هذا لدعم نماذج الرؤية.',
          '[كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama) — تثبيت Ollama وإدارة النماذج.',
          '[دليل أجهزة نموذج اللغة المحلي](/ar/local-llms/local-llm-hardware-guide) — اختيار الأجهزة للمسار الكامل صوت + نموذج لغة.',
          '[بناء مساعد صوتي محلي على هاتفك](/ar/power-local-llm/voice-assistant-local-mobile-offline) — نسخة هذا الدليل للأجهزة المحمولة (iPhone + Android).',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'بناء مساعد صوتي يعمل بالكامل دون اتصال 2026: Whisper + نموذج لغة + Piper (خطوة بخطوة)',
      description: 'whisper.cpp لـ STT، وOllama + Llama 3.1 8B للاستدلال، وPiper TTS للصوت. زمن استجابة 1–2 ثانية على GPU. منسّق Python + إعداد كلمة التنبيه. 2026.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/build-local-voice-assistant',
      inLanguage: 'ar',
      datePublished: '2026-05-24',
      dateModified: '2026-11-09',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Advanced',
    },
  },
}
