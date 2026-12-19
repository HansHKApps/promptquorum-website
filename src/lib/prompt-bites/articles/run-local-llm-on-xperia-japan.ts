import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/run-local-llm-on-xperia-japan-overview-hero-en.webp',
    title: 'Can You Run a Local LLM on an Xperia Phone?',
    dateModified: '2026-12-18',
    seoTitle: 'Local LLM on Xperia (2026): Which Models Fit Your RAM',
    metaDescription: 'Run a local LLM on Xperia: RAM by 1, 5 and 10 series phone, which model files suit 6 to 16 GB, and how to set up PocketPal AI from Google Play.',
    publishDate: '2026-05-27',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    last_full_refresh: '2026-12-18',
    current_models_mentioned: ['LFM2.5-1.2B-JP', 'Qwen3.5 4B', 'Qwen3.5 9B', 'Llama-3-ELYZA-JP-8B', 'Rinna 3.6B', 'Phi-4', 'TinyLlama'],
    current_hardware_mentioned: ['Xperia 1 VIII', 'Xperia 1 VII', 'Xperia 1 VI', 'Xperia 1 V', 'Xperia 5 V', 'Xperia 10 VIII', 'Xperia 10 VII', 'Xperia 10 VI', 'Xperia 10 V'],
    educationalLevel: 'Intermediate',
    audience: 'Xperia phone owners in Japan wanting to run local LLMs',
    parentArticle: '/power-local-llm/run-ai-on-tablet-ipad-android',
    siblingBites: ['best-local-llm-apps-japan-android', 'best-ollama-models-4gb-vram'],
    is_living_page: false,
    leadAnswerBlock: 'Yes. RAM decides the model size: about 1–2B on 6 GB, 4B on 8 GB, and 8–9B on 12–16 GB. PocketPal AI from Google Play is a simple start.',
    quickAnswerTop: {
      en: {
        question: 'Can You Run a Local LLM on an Xperia Phone?',
        answer: 'Yes. RAM decides what fits: Xperia 1-series phones have 12 or 16 GB, the 5 V has 8 GB, and 10-series phones have 6 or 8 GB. PocketPal AI from Google Play loads model files on the phone without root.',
        bullets: [
          '6 GB (10 VI, 10 V): start with a 1–2B model',
          '8 GB (10 VIII, 10 VII, 5 V): a 4B model',
          '12 or 16 GB (1 VIII, 1 VII, 1 VI, 1 V): 8–9B models',
          'The RAM guidance is a PromptQuorum estimate, not a measurement',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '6 GB (10 VI, 10 V): LFM2.5-1.2B-JP (0.73 GB)',
          '8 GB (10 VIII, 10 VII, 5 V): Qwen3.5 4B, about 3.0 GB',
          '12–16 GB (1 series): Llama-3-ELYZA-JP-8B or Qwen3.5 9B',
          'PocketPal AI installs from Google Play; no root needed',
        ],
      },
      body1: {
        title: 'Xperia RAM and Chip by Model',
        content: [
          '<strong>RAM decides which model fits; the chip mainly affects how fast it answers.</strong> The RAM and chip figures below come from [Sony Japan\'s Xperia spec comparison](https://www.sony.jp/xperia/xperia/compare/).',
          'The Xperia 1 VIII, 1 VII, 1 VI and 1 V come with 12 GB, and some configurations have 16 GB (on SIM-free models). Check your order page or box, because the model name alone does not tell you which one you have.',
          'Android and other apps use part of the RAM, so not all of it is free for a model. The Xperia 10 VIII also offers up to 6 GB of virtual RAM, which borrows storage; do not count it when choosing a model size.',
          'For an app-by-app comparison, see the [Android LLM apps for Japan guide](/prompt-bites/best-local-llm-apps-japan-android).',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'An Xperia with 12 or 16 GB RAM can hold 8–9B models, an 8 GB Xperia suits 4B models, and a 6 GB Xperia should start with 1–2B models.',
          },
          {
            type: 'plain-terms',
            text: 'A local LLM is an AI model that runs on the phone\'s own chip. You need an internet connection to download the app and the model; chatting with a downloaded model does not need one.',
          },
        ],
        columns: ['Xperia model', 'RAM / chip', 'Start with'],
        rows: [
          { 'Xperia model': 'Xperia 1 VIII', 'RAM / chip': '12 or 16 GB / Snapdragon 8 Elite Gen 5', 'Start with': 'ELYZA 8B or Qwen3.5 9B' },
          { 'Xperia model': 'Xperia 1 VII', 'RAM / chip': '12 or 16 GB / Snapdragon 8 Elite', 'Start with': 'ELYZA 8B or Qwen3.5 9B' },
          { 'Xperia model': 'Xperia 1 VI', 'RAM / chip': '12 or 16 GB / Snapdragon 8 Gen 3', 'Start with': 'ELYZA 8B or Qwen3.5 9B' },
          { 'Xperia model': 'Xperia 1 V', 'RAM / chip': '12 or 16 GB / Snapdragon 8 Gen 2', 'Start with': 'ELYZA 8B or Qwen3.5 9B' },
          { 'Xperia model': 'Xperia 5 V', 'RAM / chip': '8 GB / Snapdragon 8 Gen 2', 'Start with': 'Qwen3.5 4B' },
          { 'Xperia model': 'Xperia 10 VIII', 'RAM / chip': '8 GB / Snapdragon 6 Gen 3', 'Start with': 'Qwen3.5 4B' },
          { 'Xperia model': 'Xperia 10 VII', 'RAM / chip': '8 GB / Snapdragon 6 Gen 3', 'Start with': 'Qwen3.5 4B' },
          { 'Xperia model': 'Xperia 10 VI', 'RAM / chip': '6 GB / Snapdragon 6 Gen 1', 'Start with': 'LFM2.5-1.2B-JP' },
          { 'Xperia model': 'Xperia 10 V', 'RAM / chip': '6 GB / Snapdragon 695', 'Start with': 'LFM2.5-1.2B-JP' },
        ],
      },
      models: {
        title: 'Which Model File to Download',
        content: [
          '<strong>Pick the file size first: a model has to fit in free RAM, not only in storage.</strong> Sizes are for 4-bit (Q4) GGUF files on Hugging Face; the RAM column is a PromptQuorum estimate, not a measurement.',
          'LFM2.5-1.2B-JP and Llama-3-ELYZA-JP-8B come from their developers ([Liquid AI](https://huggingface.co/LiquidAI/LFM2.5-1.2B-JP-GGUF), [ELYZA](https://huggingface.co/elyza/Llama-3-ELYZA-JP-8B-GGUF)). The Qwen3.5 ([4B](https://huggingface.co/bartowski/Qwen_Qwen3.5-4B-GGUF), [9B](https://huggingface.co/bartowski/Qwen_Qwen3.5-9B-GGUF)) and Rinna files are community conversions, so check the model card and licence before use. The uploader of the Rinna conversion calls it a trial build that may stop working with later llama.cpp versions. It also has no built-in chat template: the model expects its own ユーザー: / システム: prompt format, so answers can be poor without it.',
          'Phi-4 is a 14B model with a 9.05 GB Q4 file, so it is a poor fit for a phone; [Phi-4-mini](https://huggingface.co/bartowski/microsoft_Phi-4-mini-instruct-GGUF) (2.49 GB) is the smaller sibling. [TinyLlama 1.1B](https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF) (0.67 GB) is an English model and not a good choice for Japanese.',
        ],
        columns: ['Model', 'File (Q4)', 'RAM to plan', 'Notes'],
        rows: [
          { 'Model': 'LFM2.5-1.2B-JP', 'File (Q4)': '0.73 GB', 'RAM to plan': '6 GB', 'Notes': 'Japanese; LFM1.0 licence' },
          { 'Model': 'Rinna 3.6B', 'File (Q4)': '2.1 GB', 'RAM to plan': '6–8 GB', 'Notes': 'Japanese; MIT; from 2023' },
          { 'Model': 'Qwen3.5 4B', 'File (Q4)': '3.0 GB', 'RAM to plan': '6 GB tight, 8 GB better', 'Notes': 'Multilingual; Apache 2.0' },
          { 'Model': 'Llama-3-ELYZA-JP-8B', 'File (Q4)': '4.9 GB', 'RAM to plan': '8 GB tight, 12 GB better', 'Notes': 'Japanese; Llama 3 licence' },
          { 'Model': 'Qwen3.5 9B', 'File (Q4)': '6.2 GB', 'RAM to plan': '12 GB or more', 'Notes': 'Multilingual; Apache 2.0' },
        ],
      },
      body2: {
        title: 'Set Up PocketPal AI in Four Steps',
        content: [
          '<strong>PocketPal AI is an open-source (MIT) app that runs GGUF models on the phone and needs no root access.</strong> The latest release is 1.25.1 from December 2, 2026 ([GitHub releases](https://github.com/a-ghorbani/pocketpal-ai/releases)). Its store listing says to expect 6 GB of RAM or more for smaller models.',
        ],
        items: [
          '1. Install [PocketPal AI from Google Play](https://play.google.com/store/apps/details?id=com.pocketpalai&hl=en). Chat is free; optional in-app purchases add extra features.',
          '2. On Wi-Fi, open the model list and download a model, or add a GGUF file from Hugging Face. Keep several GB of storage free beyond the file size.',
          '3. Load the model and start chatting. If it fails to load or the app closes, close other apps or pick a smaller file.',
          '4. Type with your usual Japanese keyboard, such as Gboard or ATOK. Whether the answer is good Japanese depends on the model, not the keyboard.',
        ],
      },
      alternatives: {
        content: [
          'Other options: [Google AI Edge Gallery](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=en) (Apache 2.0, Android 12 or later, release 1.0.25 of December 17, 2026) and MLC Chat, which is not on Google Play and is installed as an [APK linked from MLC\'s documentation](https://llm.mlc.ai/docs/deploy/android.html). Neither one loads the GGUF files in the table above; they use their own model formats. See the [MLC Chat review](/power-local-llm/mlc-chat-review) and the [PocketPal AI review](/power-local-llm/pocketpal-ai-review).',
        ],
        callouts: [
          { type: 'warning', text: '<strong>MLC Chat warning:</strong> the Android demo APK has had no new release since September 26, 2024, so it may be outdated. Check before relying on it. MLC describes it as built for the Samsung S23.' },
        ],
      },
      safety: {
        title: 'Battery, Heat, Privacy and Limits',
        content: [
          '<strong>Running a model on the phone works the chip hard, so expect faster battery drain and a warmer phone.</strong> Stop if Android shows a temperature warning, and do not run long sessions under bedding, in direct sun or while the phone is already hot from charging.',
          'PocketPal\'s developer states that chats stay on the phone unless you turn on an online feature such as web search, a remote server or an online system voice. The app still uses the network for things like model downloads, purchases and a compatibility check at launch ([privacy note](https://github.com/a-ghorbani/pocketpal-ai#readme)). Read each app\'s settings and privacy note before entering sensitive text.',
          'Processing on the phone avoids sending your prompt text to a cloud AI provider. Whether your use meets Japan\'s Act on the Protection of Personal Information (APPI) depends on your case; this is not legal advice.',
          'Sony\'s [Xperia AI page](https://www.sony.jp/xperia/special/ai/) lists Xperia Intelligence (camera, display and audio) and Google AI such as Gemini, for which it says an internet connection is required. The page does not describe loading a model of your own.',
          'Small models make mistakes and do not know current events unless an online search is turned on. Check important answers.',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[Sony Japan: Xperia spec comparison](https://www.sony.jp/xperia/xperia/compare/)',
          '[Sony Japan: Xperia AI features](https://www.sony.jp/xperia/special/ai/)',
          '[PocketPal AI on GitHub](https://github.com/a-ghorbani/pocketpal-ai)',
          '[Google AI Edge Gallery on GitHub](https://github.com/google-ai-edge/gallery)',
          '[MLC Chat APK releases](https://github.com/mlc-ai/binary-mlc-llm-libs/releases)',
          '[Phi-4 GGUF file sizes on Hugging Face](https://huggingface.co/bartowski/phi-4-GGUF)',
          '[Qwen3.5 4B model card](https://huggingface.co/Qwen/Qwen3.5-4B)',
          '[Rinna 3.6B GGUF conversion](https://huggingface.co/mmnga/rinna-japanese-gpt-neox-3.6b-instruction-ppo-gguf)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Xperia LLMs',
        faqs: [
          {
            q: 'Which Xperia is best for a local LLM?',
            a: 'For model size, any 1-series phone with 16 GB RAM (1 VIII, 1 VII, 1 VI or 1 V) gives the most room, followed by the 12 GB versions. A newer chip answers faster, but it does not make a larger model fit. If you already own a 12 GB Xperia 1, you do not need to upgrade just to try local models.',
          },
          {
            q: 'Can an Xperia 10 VI or 10 V run a local LLM?',
            a: 'Yes, with small files. Both have 6 GB RAM, so start with a 1–2B model such as LFM2.5-1.2B-JP (0.73 GB). A 4B model may load but leaves little memory and can close the app.',
          },
          {
            q: 'What about older Xperia phones?',
            a: 'The same RAM rule applies. Sony lists 12 or 16 GB for the Xperia 1 IV, 8 GB for the 5 IV and 5 III, and 6 GB for the 10 IV. The Xperia Ace III has 4 GB, which is below the 6 GB PocketPal suggests. Older chips answer more slowly.',
          },
          {
            q: 'How much storage does a model need?',
            a: 'About the size of the file: from 0.73 GB for LFM2.5-1.2B-JP to 6.2 GB for Qwen3.5 9B, plus the app. Keep spare space and download over Wi-Fi.',
          },
          {
            q: 'Does it work offline?',
            a: 'Chatting with a downloaded model in PocketPal AI works without a connection, including in airplane mode (機内モード). Downloading the app and models needs the internet, and online features such as web search or a remote server do too.',
          },
          {
            q: 'Why does my Xperia get hot or drain quickly?',
            a: 'Text generation keeps the chip busy. Use a smaller model, keep sessions short, remove a thick case if the phone is warm and pause when Android warns about temperature.',
          },
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/run-local-llm-on-xperia-japan-overview-hero-de.webp',
    title: 'Kann man auf einem Xperia ein lokales LLM ausführen?',
    dateModified: '2026-12-19',
    seoTitle: 'Lokales LLM auf dem Xperia (2026): Modelle nach RAM',
    metaDescription: 'Lokales LLM auf dem Xperia: RAM der 1er-, 5er- und 10er-Modelle, passende Modelldateien für 6 bis 16 GB und PocketPal AI aus Google Play einrichten.',
    publishDate: '2026-05-27',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    educationalLevel: 'Intermediate',
    audience: 'Xperia-Besitzer in Japan, die lokale LLMs ausführen möchten',
    parentArticle: '/power-local-llm/run-ai-on-tablet-ipad-android',
    siblingBites: ['best-local-llm-apps-japan-android', 'best-ollama-models-4gb-vram'],
    leadAnswerBlock: 'Ja. Der RAM bestimmt die Modellgröße: etwa 1–2B bei 6 GB, 4B bei 8 GB, 8–9B bei 12–16 GB. PocketPal AI (Google Play) ist ein guter Start.',
    quickAnswerTop: {
      de: {
        question: 'Kann man auf einem Xperia ein lokales LLM ausführen?',
        answer: 'Ja. Der RAM entscheidet, was passt: Die Xperia-1-Reihe hat 12 oder 16 GB, das 5 V 8 GB, die 10er-Reihe 6 oder 8 GB. PocketPal AI aus Google Play lädt Modelldateien auf dem Gerät, ohne Root.',
        bullets: [
          '6 GB (10 VI, 10 V): mit einem 1–2B-Modell beginnen',
          '8 GB (10 VIII, 10 VII, 5 V): ein 4B-Modell',
          '12 oder 16 GB (1 VIII, 1 VII, 1 VI, 1 V): 8–9B-Modelle',
          'Die RAM-Angaben sind eine Schätzung von PromptQuorum, keine Messung',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '6 GB (10 VI, 10 V): LFM2.5-1.2B-JP (0,73 GB)',
          '8 GB (10 VIII, 10 VII, 5 V): Qwen3.5 4B, etwa 3,0 GB',
          '12–16 GB (1er-Reihe): Llama-3-ELYZA-JP-8B oder Qwen3.5 9B',
          'PocketPal AI kommt aus Google Play; kein Root nötig',
        ],
      },
      body1: {
        title: 'RAM und Chip nach Xperia-Modell',
        content: [
          '<strong>Der RAM bestimmt, welches Modell passt; der Chip beeinflusst vor allem, wie schnell es antwortet.</strong> Die Angaben zu RAM und Chip stammen aus dem [Xperia-Datenvergleich von Sony Japan](https://www.sony.jp/xperia/xperia/compare/).',
          'Xperia 1 VIII, 1 VII, 1 VI und 1 V haben 12 GB, einige Varianten 16 GB (bei SIM-free-Modellen). Prüfen Sie Bestellseite oder Verpackung, denn der Modellname allein verrät nicht, welche Variante Sie haben.',
          'Android und andere Apps belegen einen Teil des RAM, also steht nicht alles für ein Modell zur Verfügung. Das Xperia 10 VIII bietet zudem bis zu 6 GB virtuellen RAM, der Speicherplatz nutzt; rechnen Sie ihn bei der Modellgröße nicht mit.',
          'Einen Vergleich der Apps finden Sie im [Leitfaden zu Android-LLM-Apps für Japan](/de/prompt-bites/best-local-llm-apps-japan-android).',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ein Xperia mit 12 oder 16 GB RAM fasst 8–9B-Modelle, ein Xperia mit 8 GB eignet sich für 4B-Modelle, und ein Xperia mit 6 GB sollte mit 1–2B-Modellen beginnen.',
          },
          {
            type: 'plain-terms',
            text: 'Ein lokales LLM ist ein KI-Modell, das auf dem eigenen Chip des Smartphones läuft. Zum Herunterladen von App und Modell braucht man Internet; zum Chatten mit einem geladenen Modell nicht.',
          },
        ],
        columns: ['Xperia-Modell', 'RAM / Chip', 'Einstieg'],
        rows: [
          { 'Xperia-Modell': 'Xperia 1 VIII', 'RAM / Chip': '12 oder 16 GB / Snapdragon 8 Elite Gen 5', 'Einstieg': 'ELYZA 8B oder Qwen3.5 9B' },
          { 'Xperia-Modell': 'Xperia 1 VII', 'RAM / Chip': '12 oder 16 GB / Snapdragon 8 Elite', 'Einstieg': 'ELYZA 8B oder Qwen3.5 9B' },
          { 'Xperia-Modell': 'Xperia 1 VI', 'RAM / Chip': '12 oder 16 GB / Snapdragon 8 Gen 3', 'Einstieg': 'ELYZA 8B oder Qwen3.5 9B' },
          { 'Xperia-Modell': 'Xperia 1 V', 'RAM / Chip': '12 oder 16 GB / Snapdragon 8 Gen 2', 'Einstieg': 'ELYZA 8B oder Qwen3.5 9B' },
          { 'Xperia-Modell': 'Xperia 5 V', 'RAM / Chip': '8 GB / Snapdragon 8 Gen 2', 'Einstieg': 'Qwen3.5 4B' },
          { 'Xperia-Modell': 'Xperia 10 VIII', 'RAM / Chip': '8 GB / Snapdragon 6 Gen 3', 'Einstieg': 'Qwen3.5 4B' },
          { 'Xperia-Modell': 'Xperia 10 VII', 'RAM / Chip': '8 GB / Snapdragon 6 Gen 3', 'Einstieg': 'Qwen3.5 4B' },
          { 'Xperia-Modell': 'Xperia 10 VI', 'RAM / Chip': '6 GB / Snapdragon 6 Gen 1', 'Einstieg': 'LFM2.5-1.2B-JP' },
          { 'Xperia-Modell': 'Xperia 10 V', 'RAM / Chip': '6 GB / Snapdragon 695', 'Einstieg': 'LFM2.5-1.2B-JP' },
        ],
      },
      models: {
        title: 'Welche Modelldatei Sie laden sollten',
        content: [
          '<strong>Wählen Sie zuerst die Dateigröße: Ein Modell muss in den freien RAM passen, nicht nur in den Speicher.</strong> Die Größen gelten für 4-Bit-GGUF-Dateien (Q4) auf Hugging Face; die RAM-Spalte ist eine Schätzung von PromptQuorum, keine Messung.',
          'LFM2.5-1.2B-JP und Llama-3-ELYZA-JP-8B stammen von den Entwicklern ([Liquid AI](https://huggingface.co/LiquidAI/LFM2.5-1.2B-JP-GGUF), [ELYZA](https://huggingface.co/elyza/Llama-3-ELYZA-JP-8B-GGUF)). Die Dateien für Qwen3.5 ([4B](https://huggingface.co/bartowski/Qwen_Qwen3.5-4B-GGUF), [9B](https://huggingface.co/bartowski/Qwen_Qwen3.5-9B-GGUF)) und Rinna sind Community-Konvertierungen; prüfen Sie vorher Modellkarte und Lizenz. Wer die Rinna-Konvertierung bereitstellt, nennt sie eine Testversion, die mit späteren llama.cpp-Versionen eventuell nicht mehr funktioniert. Sie hat zudem keine eingebaute Chat-Vorlage: Das Modell erwartet ein eigenes Prompt-Format mit ユーザー: / システム:, ohne das die Antworten schwach ausfallen können.',
          'Phi-4 ist ein 14B-Modell mit einer 9,05 GB großen Q4-Datei und passt schlecht auf ein Smartphone; [Phi-4-mini](https://huggingface.co/bartowski/microsoft_Phi-4-mini-instruct-GGUF) (2,49 GB) ist die kleinere Variante. [TinyLlama 1.1B](https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF) (0,67 GB) ist ein englisches Modell und für Japanisch keine gute Wahl.',
        ],
        columns: ['Modell', 'Datei (Q4)', 'RAM einplanen', 'Hinweise'],
        rows: [
          { 'Modell': 'LFM2.5-1.2B-JP', 'Datei (Q4)': '0,73 GB', 'RAM einplanen': '6 GB', 'Hinweise': 'Japanisch; Lizenz LFM1.0' },
          { 'Modell': 'Rinna 3.6B', 'Datei (Q4)': '2,1 GB', 'RAM einplanen': '6–8 GB', 'Hinweise': 'Japanisch; MIT; von 2023' },
          { 'Modell': 'Qwen3.5 4B', 'Datei (Q4)': '3,0 GB', 'RAM einplanen': '6 GB knapp, 8 GB besser', 'Hinweise': 'Mehrsprachig; Apache 2.0' },
          { 'Modell': 'Llama-3-ELYZA-JP-8B', 'Datei (Q4)': '4,9 GB', 'RAM einplanen': '8 GB knapp, 12 GB besser', 'Hinweise': 'Japanisch; Llama-3-Lizenz' },
          { 'Modell': 'Qwen3.5 9B', 'Datei (Q4)': '6,2 GB', 'RAM einplanen': '12 GB oder mehr', 'Hinweise': 'Mehrsprachig; Apache 2.0' },
        ],
      },
      body2: {
        title: 'PocketPal AI in vier Schritten einrichten',
        content: [
          '<strong>PocketPal AI ist eine Open-Source-App (MIT), die GGUF-Modelle auf dem Smartphone ausführt und keinen Root-Zugriff braucht.</strong> Die neueste Version ist 1.25.1 vom 2. Dezember 2026 ([GitHub-Releases](https://github.com/a-ghorbani/pocketpal-ai/releases)). Laut Store-Eintrag sollte man für kleinere Modelle 6 GB RAM oder mehr haben.',
        ],
        items: [
          '1. [PocketPal AI aus Google Play](https://play.google.com/store/apps/details?id=com.pocketpalai&hl=de) installieren. Der Chat ist kostenlos; optionale In-App-Käufe bringen Zusatzfunktionen.',
          '2. Im WLAN die Modellliste öffnen und ein Modell herunterladen oder eine GGUF-Datei von Hugging Face hinzufügen. Neben der Dateigröße mehrere GB Speicher frei halten.',
          '3. Modell laden und losschreiben. Lädt es nicht oder schließt sich die App, andere Apps beenden oder eine kleinere Datei wählen.',
          '4. Mit Ihrer gewohnten japanischen Tastatur tippen, etwa Gboard oder ATOK. Wie gut das Japanisch der Antwort ist, hängt vom Modell ab, nicht von der Tastatur.',
        ],
      },
      alternatives: {
        content: [
          'Weitere Möglichkeiten: [Google AI Edge Gallery](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=de) (Apache 2.0, ab Android 12, Version 1.0.25 vom 17. Dezember 2026) und MLC Chat, das nicht in Google Play steht und als [APK aus der MLC-Dokumentation](https://llm.mlc.ai/docs/deploy/android.html) installiert wird. Keine der beiden lädt die GGUF-Dateien aus der Tabelle oben; sie nutzen eigene Modellformate. Siehe [MLC-Chat-Test](/de/power-local-llm/mlc-chat-review) und [PocketPal-AI-Test](/de/power-local-llm/pocketpal-ai-review).',
        ],
        callouts: [
          { type: 'warning', text: '<strong>Warnung zu MLC Chat:</strong> Für die Android-Demo-APK gab es seit dem 26. September 2024 kein neues Release, sie ist also möglicherweise veraltet. Prüfen Sie das, bevor Sie sich darauf verlassen. MLC beschreibt sie als für das Samsung S23 gebaut.' },
        ],
      },
      safety: {
        title: 'Akku, Wärme, Datenschutz und Grenzen',
        content: [
          '<strong>Ein Modell auf dem Smartphone fordert den Chip stark, daher entlädt sich der Akku schneller und das Gerät wird wärmer.</strong> Hören Sie auf, wenn Android eine Temperaturwarnung zeigt, und führen Sie keine langen Sitzungen unter Bettzeug, in praller Sonne oder bei vom Laden bereits heißem Gerät.',
          'Laut dem Entwickler von PocketPal bleiben Chats auf dem Gerät, solange Sie keine Online-Funktion wie Websuche, einen Remote-Server oder eine Online-Systemstimme einschalten. Die App nutzt trotzdem das Netz, etwa für Modell-Downloads, Käufe und eine Kompatibilitätsabfrage beim Start ([Datenschutzhinweis](https://github.com/a-ghorbani/pocketpal-ai#readme)). Lesen Sie Einstellungen und Datenschutzhinweis jeder App, bevor Sie sensible Texte eingeben.',
          'Die Verarbeitung auf dem Gerät vermeidet, dass Ihr Prompt-Text an einen Cloud-KI-Anbieter geschickt wird. Ob Ihre Nutzung dem japanischen Datenschutzgesetz APPI entspricht, hängt vom Einzelfall ab; dies ist keine Rechtsberatung.',
          'Sonys [Xperia-KI-Seite](https://www.sony.jp/xperia/special/ai/) nennt Xperia Intelligence (Kamera, Display und Audio) sowie Google-KI wie Gemini, für die laut Sony eine Internetverbindung nötig ist. Das Laden eines eigenen Modells beschreibt die Seite nicht.',
          'Kleine Modelle machen Fehler und kennen keine aktuellen Ereignisse, solange keine Online-Suche eingeschaltet ist. Prüfen Sie wichtige Antworten.',
        ],
      },
      sources: {
        title: 'Quellen',
        items: [
          '[Sony Japan: Xperia-Datenvergleich](https://www.sony.jp/xperia/xperia/compare/)',
          '[Sony Japan: KI-Funktionen von Xperia](https://www.sony.jp/xperia/special/ai/)',
          '[PocketPal AI auf GitHub](https://github.com/a-ghorbani/pocketpal-ai)',
          '[Google AI Edge Gallery auf GitHub](https://github.com/google-ai-edge/gallery)',
          '[MLC-Chat-APK-Releases](https://github.com/mlc-ai/binary-mlc-llm-libs/releases)',
          '[Phi-4-GGUF-Dateigrößen auf Hugging Face](https://huggingface.co/bartowski/phi-4-GGUF)',
          '[Modellkarte Qwen3.5 4B](https://huggingface.co/Qwen/Qwen3.5-4B)',
          '[GGUF-Konvertierung von Rinna 3.6B](https://huggingface.co/mmnga/rinna-japanese-gpt-neox-3.6b-instruction-ppo-gguf)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zu Xperia-LLMs',
        faqs: [
          {
            q: 'Welches Xperia eignet sich am besten für ein lokales LLM?',
            a: 'Für die Modellgröße bietet jedes Gerät der 1er-Reihe mit 16 GB RAM (1 VIII, 1 VII, 1 VI oder 1 V) am meisten Platz, danach folgen die 12-GB-Versionen. Ein neuerer Chip antwortet schneller, lässt aber kein größeres Modell hineinpassen. Wer bereits ein Xperia 1 mit 12 GB hat, muss nicht allein zum Ausprobieren lokaler Modelle aufrüsten.',
          },
          {
            q: 'Kann ein Xperia 10 VI oder 10 V ein lokales LLM ausführen?',
            a: 'Ja, mit kleinen Dateien. Beide haben 6 GB RAM, beginnen Sie also mit einem 1–2B-Modell wie LFM2.5-1.2B-JP (0,73 GB). Ein 4B-Modell lädt eventuell, lässt aber wenig Speicher und kann die App beenden.',
          },
          {
            q: 'Was ist mit älteren Xperia-Smartphones?',
            a: 'Dieselbe RAM-Regel gilt. Sony nennt 12 oder 16 GB für das Xperia 1 IV, 8 GB für 5 IV und 5 III und 6 GB für das 10 IV. Das Xperia Ace III hat 4 GB und liegt unter den 6 GB, die PocketPal empfiehlt. Ältere Chips antworten langsamer.',
          },
          {
            q: 'Wie viel Speicher braucht ein Modell?',
            a: 'Ungefähr die Dateigröße: von 0,73 GB bei LFM2.5-1.2B-JP bis 6,2 GB bei Qwen3.5 9B, dazu die App. Halten Sie Reserve frei und laden Sie im WLAN.',
          },
          {
            q: 'Funktioniert es offline?',
            a: 'Das Chatten mit einem geladenen Modell in PocketPal AI funktioniert ohne Verbindung, auch im Flugmodus (機内モード). Zum Herunterladen von App und Modellen ist Internet nötig, ebenso für Online-Funktionen wie Websuche oder Remote-Server.',
          },
          {
            q: 'Warum wird mein Xperia heiß oder entlädt sich schnell?',
            a: 'Die Texterzeugung lastet den Chip aus. Nutzen Sie ein kleineres Modell, halten Sie Sitzungen kurz, nehmen Sie bei warmem Gerät eine dicke Hülle ab und pausieren Sie bei einer Temperaturwarnung von Android.',
          },
          {
            q: 'Kann ich eine GGUF-Datei laden, die schon auf dem Smartphone liegt?',
            a: 'Ja. Laut der [offiziellen PocketPal-Anleitung](https://github.com/a-ghorbani/pocketpal-ai#readme) (geprüft am 19. Dezember 2026) fügen Sie im Menü (☰) unter „Models“ über „+“ ein Modell von Hugging Face oder aus dem Gerätespeicher hinzu. Prüfen Sie die Lizenz der Quelle und wählen Sie eine Größe, die in den freien RAM passt.',
          },
          {
            q: 'Nutzt PocketPal AI die GPU oder NPU des Snapdragon?',
            a: 'Laut [Entwickler](https://github.com/a-ghorbani/pocketpal-ai#readme) (geprüft am 19. Dezember 2026) unterstützt die App unter Android neben der CPU auch die Adreno-GPU (OpenCL) und die Hexagon-NPU von Qualcomm und weicht aus, wenn ein Weg nicht verfügbar ist. Bei welchen Xperia-Modellen und Modelldateien das greift, steht dort nicht; messen Sie das Tempo mit der Benchmark-Funktion der App.',
          },
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/run-local-llm-on-xperia-japan-overview-hero-fr.webp',
    title: 'Peut-on exécuter un LLM local sur un Xperia ?',
    dateModified: '2026-12-18',
    seoTitle: 'LLM local sur Xperia (2026) : le modèle selon la RAM',
    metaDescription: 'LLM local sur Xperia : la RAM des séries 1, 5 et 10, les fichiers de modèles adaptés à 6–16 Go et l\'installation de PocketPal AI depuis Google Play.',
    publishDate: '2026-05-27',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    educationalLevel: 'Intermediate',
    audience: 'Propriétaires de Xperia au Japon souhaitant exécuter des LLM locaux',
    parentArticle: '/power-local-llm/run-ai-on-tablet-ipad-android',
    siblingBites: ['best-local-llm-apps-japan-android', 'best-ollama-models-4gb-vram'],
    leadAnswerBlock: 'Oui. La RAM décide de la taille : environ 1–2B avec 6 Go, 4B avec 8 Go, 8–9B avec 12–16 Go. PocketPal AI (Google Play) suffit pour débuter.',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on exécuter un LLM local sur un Xperia ?',
        answer: 'Oui. La RAM décide de ce qui tient : les Xperia 1 ont 12 ou 16 Go, le 5 V 8 Go, les Xperia 10 6 ou 8 Go. PocketPal AI, sur Google Play, charge des fichiers de modèles sur le téléphone, sans root.',
        bullets: [
          '6 Go (10 VI, 10 V) : commencez par un modèle 1–2B',
          '8 Go (10 VIII, 10 VII, 5 V) : un modèle 4B',
          '12 ou 16 Go (1 VIII, 1 VII, 1 VI, 1 V) : modèles 8–9B',
          'Ces repères de RAM sont une estimation de PromptQuorum, pas une mesure',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '6 Go (10 VI, 10 V) : LFM2.5-1.2B-JP (0,73 Go)',
          '8 Go (10 VIII, 10 VII, 5 V) : Qwen3.5 4B, environ 3,0 Go',
          '12–16 Go (série 1) : Llama-3-ELYZA-JP-8B ou Qwen3.5 9B',
          'PocketPal AI s\'installe depuis Google Play, sans root',
        ],
      },
      body1: {
        title: 'RAM et puce selon le modèle Xperia',
        content: [
          '<strong>La RAM décide quel modèle tient ; la puce influe surtout sur la vitesse de réponse.</strong> Les données de RAM et de puce proviennent du [comparatif Xperia de Sony Japon](https://www.sony.jp/xperia/xperia/compare/).',
          'Les Xperia 1 VIII, 1 VII, 1 VI et 1 V ont 12 Go, et certaines versions 16 Go (sur les modèles SIM-free). Vérifiez votre page de commande ou la boîte, car le nom du modèle ne suffit pas à savoir laquelle vous avez.',
          'Android et les autres applications occupent une partie de la RAM : tout n\'est pas libre pour un modèle. Le Xperia 10 VIII propose aussi jusqu\'à 6 Go de RAM virtuelle, prise sur le stockage ; ne la comptez pas pour choisir la taille du modèle.',
          'Pour comparer les applications, consultez le [guide des applications LLM Android pour le Japon](/fr/prompt-bites/best-local-llm-apps-japan-android).',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Un Xperia de 12 ou 16 Go de RAM accueille des modèles 8–9B, un Xperia de 8 Go convient aux modèles 4B et un Xperia de 6 Go devrait commencer par des modèles 1–2B.',
          },
          {
            type: 'plain-terms',
            text: 'Un LLM local est un modèle d\'IA qui s\'exécute sur la puce du téléphone. Il faut internet pour télécharger l\'application et le modèle ; discuter avec un modèle téléchargé n\'en demande pas.',
          },
        ],
        columns: ['Modèle Xperia', 'RAM / puce', 'Pour commencer'],
        rows: [
          { 'Modèle Xperia': 'Xperia 1 VIII', 'RAM / puce': '12 ou 16 Go / Snapdragon 8 Elite Gen 5', 'Pour commencer': 'ELYZA 8B ou Qwen3.5 9B' },
          { 'Modèle Xperia': 'Xperia 1 VII', 'RAM / puce': '12 ou 16 Go / Snapdragon 8 Elite', 'Pour commencer': 'ELYZA 8B ou Qwen3.5 9B' },
          { 'Modèle Xperia': 'Xperia 1 VI', 'RAM / puce': '12 ou 16 Go / Snapdragon 8 Gen 3', 'Pour commencer': 'ELYZA 8B ou Qwen3.5 9B' },
          { 'Modèle Xperia': 'Xperia 1 V', 'RAM / puce': '12 ou 16 Go / Snapdragon 8 Gen 2', 'Pour commencer': 'ELYZA 8B ou Qwen3.5 9B' },
          { 'Modèle Xperia': 'Xperia 5 V', 'RAM / puce': '8 Go / Snapdragon 8 Gen 2', 'Pour commencer': 'Qwen3.5 4B' },
          { 'Modèle Xperia': 'Xperia 10 VIII', 'RAM / puce': '8 Go / Snapdragon 6 Gen 3', 'Pour commencer': 'Qwen3.5 4B' },
          { 'Modèle Xperia': 'Xperia 10 VII', 'RAM / puce': '8 Go / Snapdragon 6 Gen 3', 'Pour commencer': 'Qwen3.5 4B' },
          { 'Modèle Xperia': 'Xperia 10 VI', 'RAM / puce': '6 Go / Snapdragon 6 Gen 1', 'Pour commencer': 'LFM2.5-1.2B-JP' },
          { 'Modèle Xperia': 'Xperia 10 V', 'RAM / puce': '6 Go / Snapdragon 695', 'Pour commencer': 'LFM2.5-1.2B-JP' },
        ],
      },
      models: {
        title: 'Quel fichier de modèle télécharger',
        content: [
          '<strong>Choisissez d\'abord la taille du fichier : un modèle doit tenir dans la RAM libre, pas seulement dans le stockage.</strong> Les tailles concernent des fichiers GGUF 4 bits (Q4) sur Hugging Face ; la colonne RAM est une estimation de PromptQuorum, pas une mesure.',
          'LFM2.5-1.2B-JP et Llama-3-ELYZA-JP-8B sont publiés par leurs développeurs ([Liquid AI](https://huggingface.co/LiquidAI/LFM2.5-1.2B-JP-GGUF), [ELYZA](https://huggingface.co/elyza/Llama-3-ELYZA-JP-8B-GGUF)). Les fichiers Qwen3.5 ([4B](https://huggingface.co/bartowski/Qwen_Qwen3.5-4B-GGUF), [9B](https://huggingface.co/bartowski/Qwen_Qwen3.5-9B-GGUF)) et Rinna sont des conversions communautaires : vérifiez la fiche du modèle et la licence avant usage. L\'auteur de la conversion Rinna la présente comme une version d\'essai qui pourrait ne plus fonctionner avec des versions ultérieures de llama.cpp. Elle n\'a pas non plus de modèle de conversation intégré : le modèle attend son propre format ユーザー: / システム:, sans lequel les réponses peuvent être médiocres.',
          'Phi-4 est un modèle 14B dont le fichier Q4 pèse 9,05 Go : il convient mal à un téléphone ; [Phi-4-mini](https://huggingface.co/bartowski/microsoft_Phi-4-mini-instruct-GGUF) (2,49 Go) en est la version réduite. [TinyLlama 1.1B](https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF) (0,67 Go) est un modèle anglais, peu adapté au japonais.',
        ],
        columns: ['Modèle', 'Fichier (Q4)', 'RAM à prévoir', 'Remarques'],
        rows: [
          { 'Modèle': 'LFM2.5-1.2B-JP', 'Fichier (Q4)': '0,73 Go', 'RAM à prévoir': '6 Go', 'Remarques': 'Japonais ; licence LFM1.0' },
          { 'Modèle': 'Rinna 3.6B', 'Fichier (Q4)': '2,1 Go', 'RAM à prévoir': '6–8 Go', 'Remarques': 'Japonais ; MIT ; de 2023' },
          { 'Modèle': 'Qwen3.5 4B', 'Fichier (Q4)': '3,0 Go', 'RAM à prévoir': '6 Go juste, 8 Go mieux', 'Remarques': 'Multilingue ; Apache 2.0' },
          { 'Modèle': 'Llama-3-ELYZA-JP-8B', 'Fichier (Q4)': '4,9 Go', 'RAM à prévoir': '8 Go juste, 12 Go mieux', 'Remarques': 'Japonais ; licence Llama 3' },
          { 'Modèle': 'Qwen3.5 9B', 'Fichier (Q4)': '6,2 Go', 'RAM à prévoir': '12 Go ou plus', 'Remarques': 'Multilingue ; Apache 2.0' },
        ],
      },
      body2: {
        title: 'Installer PocketPal AI en quatre étapes',
        content: [
          '<strong>PocketPal AI est une application open source (MIT) qui exécute des modèles GGUF sur le téléphone, sans accès root.</strong> La dernière version est la 1.25.1 du 2 décembre 2026 ([versions sur GitHub](https://github.com/a-ghorbani/pocketpal-ai/releases)). Sa fiche sur le store indique de prévoir 6 Go de RAM ou plus pour les petits modèles.',
        ],
        items: [
          '1. Installez [PocketPal AI depuis Google Play](https://play.google.com/store/apps/details?id=com.pocketpalai&hl=fr). La discussion est gratuite ; des achats intégrés facultatifs ajoutent des fonctions.',
          '2. En Wi-Fi, ouvrez la liste des modèles et téléchargez-en un, ou ajoutez un fichier GGUF depuis Hugging Face. Gardez plusieurs Go libres en plus de la taille du fichier.',
          '3. Chargez le modèle et commencez à discuter. S\'il ne se charge pas ou si l\'application se ferme, fermez les autres applications ou prenez un fichier plus petit.',
          '4. Saisissez avec votre clavier japonais habituel, par exemple Gboard ou ATOK. La qualité du japonais de la réponse dépend du modèle, pas du clavier.',
        ],
      },
      alternatives: {
        content: [
          'Autres options : [Google AI Edge Gallery](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=fr) (Apache 2.0, Android 12 ou plus, version 1.0.25 du 17 décembre 2026) et MLC Chat, absent de Google Play et installé sous forme d\'[APK lié dans la documentation MLC](https://llm.mlc.ai/docs/deploy/android.html). Aucune des deux ne charge les fichiers GGUF du tableau ci-dessus ; elles utilisent leurs propres formats de modèles. Voir le [test de MLC Chat](/fr/power-local-llm/mlc-chat-review) et le [test de PocketPal AI](/fr/power-local-llm/pocketpal-ai-review).',
        ],
        callouts: [
          { type: 'warning', text: '<strong>Avertissement sur MLC Chat :</strong> l\'APK de démonstration Android n\'a pas eu de nouvelle version depuis le 26 septembre 2024 et peut être dépassé. Vérifiez avant de vous y fier. MLC le décrit comme conçu pour le Samsung S23.' },
        ],
      },
      safety: {
        title: 'Batterie, chaleur, vie privée et limites',
        content: [
          '<strong>Exécuter un modèle sur le téléphone sollicite fortement la puce : la batterie se vide plus vite et l\'appareil chauffe.</strong> Arrêtez si Android affiche une alerte de température, et évitez les longues sessions sous une couette, en plein soleil ou quand le téléphone est déjà chaud à cause de la charge.',
          'Le développeur de PocketPal indique que les discussions restent sur le téléphone tant que vous n\'activez pas une fonction en ligne comme la recherche web, un serveur distant ou une voix système en ligne. L\'application utilise tout de même le réseau, par exemple pour le téléchargement de modèles, les achats et une vérification de compatibilité au lancement ([note de confidentialité](https://github.com/a-ghorbani/pocketpal-ai#readme)). Consultez les réglages et la note de confidentialité de chaque application avant de saisir un texte sensible.',
          'Le traitement sur le téléphone évite d\'envoyer le texte de vos requêtes à un fournisseur d\'IA dans le cloud. La conformité de votre usage à la loi japonaise sur la protection des informations personnelles (APPI) dépend de votre situation ; ceci n\'est pas un conseil juridique.',
          'La [page IA de Xperia chez Sony](https://www.sony.jp/xperia/special/ai/) présente Xperia Intelligence (appareil photo, écran et audio) et l\'IA de Google comme Gemini, pour laquelle Sony précise qu\'une connexion internet est nécessaire. La page ne décrit pas le chargement d\'un modèle de votre choix.',
          'Les petits modèles se trompent et ignorent l\'actualité tant qu\'aucune recherche en ligne n\'est activée. Vérifiez les réponses importantes.',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[Sony Japon : comparatif des Xperia](https://www.sony.jp/xperia/xperia/compare/)',
          '[Sony Japon : fonctions IA de Xperia](https://www.sony.jp/xperia/special/ai/)',
          '[PocketPal AI sur GitHub](https://github.com/a-ghorbani/pocketpal-ai)',
          '[Google AI Edge Gallery sur GitHub](https://github.com/google-ai-edge/gallery)',
          '[Versions de l\'APK MLC Chat](https://github.com/mlc-ai/binary-mlc-llm-libs/releases)',
          '[Tailles des fichiers GGUF Phi-4 sur Hugging Face](https://huggingface.co/bartowski/phi-4-GGUF)',
          '[Fiche du modèle Qwen3.5 4B](https://huggingface.co/Qwen/Qwen3.5-4B)',
          '[Conversion GGUF de Rinna 3.6B](https://huggingface.co/mmnga/rinna-japanese-gpt-neox-3.6b-instruction-ppo-gguf)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur les LLM Xperia',
        faqs: [
          {
            q: 'Quel Xperia est le meilleur pour un LLM local ?',
            a: 'Pour la taille du modèle, tout Xperia 1 avec 16 Go de RAM (1 VIII, 1 VII, 1 VI ou 1 V) offre le plus de place, puis viennent les versions 12 Go. Une puce plus récente répond plus vite, mais ne fait pas tenir un modèle plus gros. Si vous avez déjà un Xperia 1 de 12 Go, inutile d\'en changer juste pour essayer des modèles locaux.',
          },
          {
            q: 'Un Xperia 10 VI ou 10 V peut-il exécuter un LLM local ?',
            a: 'Oui, avec de petits fichiers. Les deux ont 6 Go de RAM : commencez par un modèle 1–2B comme LFM2.5-1.2B-JP (0,73 Go). Un modèle 4B peut se charger, mais laisse peu de mémoire et peut fermer l\'application.',
          },
          {
            q: 'Et les Xperia plus anciens ?',
            a: 'La même règle de RAM s\'applique. Sony indique 12 ou 16 Go pour le Xperia 1 IV, 8 Go pour les 5 IV et 5 III, et 6 Go pour le 10 IV. Le Xperia Ace III a 4 Go, sous les 6 Go suggérés par PocketPal. Les puces plus anciennes répondent plus lentement.',
          },
          {
            q: 'Combien de stockage faut-il pour un modèle ?',
            a: 'Environ la taille du fichier : de 0,73 Go pour LFM2.5-1.2B-JP à 6,2 Go pour Qwen3.5 9B, plus l\'application. Gardez de la marge et téléchargez en Wi-Fi.',
          },
          {
            q: 'Est-ce que cela fonctionne hors ligne ?',
            a: 'Discuter avec un modèle téléchargé dans PocketPal AI fonctionne sans connexion, y compris en mode avion (機内モード). Le téléchargement de l\'application et des modèles exige internet, comme les fonctions en ligne telles que la recherche web ou un serveur distant.',
          },
          {
            q: 'Pourquoi mon Xperia chauffe-t-il ou se décharge-t-il vite ?',
            a: 'La génération de texte occupe fortement la puce. Utilisez un modèle plus petit, faites des sessions courtes, retirez une coque épaisse si le téléphone est chaud et faites une pause en cas d\'alerte de température d\'Android.',
          },
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/run-local-llm-on-xperia-japan-overview-hero-ja.webp',
    title: 'XperiaでローカルLLMを動かせる？',
    dateModified: '2026-12-19',
    seoTitle: 'XperiaでローカルLLM：RAM別の対応モデル【2026年】',
    metaDescription: 'XperiaでローカルLLMを動かす方法。1・5・10シリーズのRAM容量、6〜16 GBに合うモデルファイル、Google PlayからのPocketPal AI導入手順を解説します。',
    publishDate: '2026-05-27',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    educationalLevel: 'Intermediate',
    audience: 'ローカルLLMを動かしたい日本のXperiaユーザー',
    parentArticle: '/power-local-llm/run-ai-on-tablet-ipad-android',
    siblingBites: ['best-local-llm-apps-japan-android', 'best-ollama-models-4gb-vram'],
    leadAnswerBlock: 'はい。モデルの大きさはRAMで決まり、目安は6 GBで1〜2B、8 GBで4B、12〜16 GBで8〜9Bです。Google PlayのPocketPal AIなら手軽に始められます。',
    quickAnswerTop: {
      ja: {
        question: 'XperiaでローカルLLMを動かせる？',
        answer: 'はい。何が入るかはRAMで決まります。Xperia 1シリーズは12 GBか16 GB、5 Vは8 GB、10シリーズは6 GBか8 GBです。Google PlayのPocketPal AIは、root不要でモデルファイルを端末上に読み込みます。',
        bullets: [
          '6 GB（10 VI、10 V）：1〜2Bモデルから始める',
          '8 GB（10 VIII、10 VII、5 V）：4Bモデル',
          '12 GB・16 GB（1 VIII、1 VII、1 VI、1 V）：8〜9Bモデル',
          'RAMの目安はPromptQuorumによる推定で、実測ではありません',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '6 GB（10 VI、10 V）：LFM2.5-1.2B-JP（0.73 GB）',
          '8 GB（10 VIII、10 VII、5 V）：Qwen3.5 4B（約3.0 GB）',
          '12〜16 GB（1シリーズ）：Llama-3-ELYZA-JP-8BかQwen3.5 9B',
          'PocketPal AIはGoogle Playから導入でき、root不要',
        ],
      },
      body1: {
        title: 'Xperia各機種のRAMとチップ',
        content: [
          '<strong>どのモデルが入るかはRAMで決まり、チップは主に応答の速さに影響します。</strong>RAMとチップの数値は[ソニーのXperia比較表](https://www.sony.jp/xperia/xperia/compare/)に基づきます。',
          'Xperia 1 VIII、1 VII、1 VI、1 Vは12 GBで、構成によっては16 GBです（SIMフリーモデル）。機種名だけではどちらか分からないため、注文ページや箱で確認してください。',
          'AndroidやほかのアプリもRAMを使うため、全部がモデルに使えるわけではありません。Xperia 10 VIIIはストレージを使う仮想RAM（最大6 GB）にも対応しますが、モデルの大きさを選ぶときは数に入れないでください。',
          'アプリの比較は[日本向けAndroid LLMアプリガイド](/ja/prompt-bites/best-local-llm-apps-japan-android)をご覧ください。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'RAMが12 GBか16 GBのXperiaは8〜9Bモデル、8 GBのXperiaは4Bモデル、6 GBのXperiaは1〜2Bモデルから始めるのが目安です。',
          },
          {
            type: 'plain-terms',
            text: 'ローカルLLMとは、スマートフォン自体のチップで動くAIモデルです。アプリとモデルのダウンロードにはインターネットが必要ですが、ダウンロード済みのモデルとの会話には不要です。',
          },
        ],
        columns: ['Xperiaモデル', 'RAM / チップ', 'まず試すモデル'],
        rows: [
          { 'Xperiaモデル': 'Xperia 1 VIII', 'RAM / チップ': '12か16 GB / Snapdragon 8 Elite Gen 5', 'まず試すモデル': 'ELYZA 8BかQwen3.5 9B' },
          { 'Xperiaモデル': 'Xperia 1 VII', 'RAM / チップ': '12か16 GB / Snapdragon 8 Elite', 'まず試すモデル': 'ELYZA 8BかQwen3.5 9B' },
          { 'Xperiaモデル': 'Xperia 1 VI', 'RAM / チップ': '12か16 GB / Snapdragon 8 Gen 3', 'まず試すモデル': 'ELYZA 8BかQwen3.5 9B' },
          { 'Xperiaモデル': 'Xperia 1 V', 'RAM / チップ': '12か16 GB / Snapdragon 8 Gen 2', 'まず試すモデル': 'ELYZA 8BかQwen3.5 9B' },
          { 'Xperiaモデル': 'Xperia 5 V', 'RAM / チップ': '8 GB / Snapdragon 8 Gen 2', 'まず試すモデル': 'Qwen3.5 4B' },
          { 'Xperiaモデル': 'Xperia 10 VIII', 'RAM / チップ': '8 GB / Snapdragon 6 Gen 3', 'まず試すモデル': 'Qwen3.5 4B' },
          { 'Xperiaモデル': 'Xperia 10 VII', 'RAM / チップ': '8 GB / Snapdragon 6 Gen 3', 'まず試すモデル': 'Qwen3.5 4B' },
          { 'Xperiaモデル': 'Xperia 10 VI', 'RAM / チップ': '6 GB / Snapdragon 6 Gen 1', 'まず試すモデル': 'LFM2.5-1.2B-JP' },
          { 'Xperiaモデル': 'Xperia 10 V', 'RAM / チップ': '6 GB / Snapdragon 695', 'まず試すモデル': 'LFM2.5-1.2B-JP' },
        ],
      },
      models: {
        title: 'どのモデルファイルを入れるか',
        content: [
          '<strong>最初にファイルサイズで選びます。モデルはストレージだけでなく、空きRAMにも収まる必要があります。</strong>サイズはHugging FaceにあるGGUFの4ビット（Q4）ファイルの値で、RAM欄はPromptQuorumの推定です（実測ではありません）。',
          'LFM2.5-1.2B-JPとLlama-3-ELYZA-JP-8Bは開発元が公開しています（[Liquid AI](https://huggingface.co/LiquidAI/LFM2.5-1.2B-JP-GGUF)、[ELYZA](https://huggingface.co/elyza/Llama-3-ELYZA-JP-8B-GGUF)）。Qwen3.5（[4B](https://huggingface.co/bartowski/Qwen_Qwen3.5-4B-GGUF)、[9B](https://huggingface.co/bartowski/Qwen_Qwen3.5-9B-GGUF)）とRinnaのファイルは有志による変換版なので、使う前にモデルカードとライセンスを確認してください。Rinnaの変換版は、公開者が試用版と説明しており、今後のllama.cppでは使えなくなる可能性があります。また、チャットテンプレートが組み込まれていません。このモデルは独自の「ユーザー: / システム:」形式を前提とするため、その形式でないと回答の質が下がることがあります。',
          'Phi-4は14Bモデルで、Q4ファイルが9.05 GBあり、スマートフォンには向きません。小型版は[Phi-4-mini](https://huggingface.co/bartowski/microsoft_Phi-4-mini-instruct-GGUF)（2.49 GB）です。[TinyLlama 1.1B](https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF)（0.67 GB）は英語モデルで、日本語には向きません。',
        ],
        columns: ['モデル', 'ファイル（Q4）', '目安のRAM', '備考'],
        rows: [
          { 'モデル': 'LFM2.5-1.2B-JP', 'ファイル（Q4）': '0.73 GB', '目安のRAM': '6 GB', '備考': '日本語向け、LFM1.0ライセンス' },
          { 'モデル': 'Rinna 3.6B', 'ファイル（Q4）': '2.1 GB', '目安のRAM': '6〜8 GB', '備考': '日本語、MIT、2023年公開' },
          { 'モデル': 'Qwen3.5 4B', 'ファイル（Q4）': '3.0 GB', '目安のRAM': '6 GBは余裕小、8 GB推奨', '備考': '多言語、Apache 2.0' },
          { 'モデル': 'Llama-3-ELYZA-JP-8B', 'ファイル（Q4）': '4.9 GB', '目安のRAM': '8 GBは余裕小、12 GB推奨', '備考': '日本語向け、Llama 3ライセンス' },
          { 'モデル': 'Qwen3.5 9B', 'ファイル（Q4）': '6.2 GB', '目安のRAM': '12 GB以上', '備考': '多言語、Apache 2.0' },
        ],
      },
      body2: {
        title: 'PocketPal AIの導入4ステップ',
        content: [
          '<strong>PocketPal AIは、GGUFモデルを端末上で動かすオープンソース（MIT）アプリで、root権限は不要です。</strong>最新版は2026年12月2日公開の1.25.1です（[GitHubリリース](https://github.com/a-ghorbani/pocketpal-ai/releases)）。ストアの説明では、小さいモデルでもRAM 6 GB以上が目安とされています。',
        ],
        items: [
          '1. [Google PlayでPocketPal AI](https://play.google.com/store/apps/details?id=com.pocketpalai&hl=ja)をインストールします。チャットは無料で、任意のアプリ内課金で機能が追加されます。',
          '2. Wi-Fi接続でモデル一覧を開き、モデルをダウンロードするか、Hugging FaceのGGUFファイルを追加します。ファイルサイズに加えて数GBの空きを残してください。',
          '3. モデルを読み込んで会話を始めます。読み込めない、またはアプリが落ちる場合は、他のアプリを閉じるか小さいファイルを選びます。',
          '4. GboardやATOKなど、普段の日本語キーボードで入力します。回答の日本語の質はキーボードではなくモデルで決まります。',
        ],
      },
      alternatives: {
        content: [
          'ほかの選択肢：[Google AI Edge Gallery](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=ja)（Apache 2.0、Android 12以降、2026年12月17日の1.0.25）と、Google Playにはなく[MLCのドキュメントにあるAPK](https://llm.mlc.ai/docs/deploy/android.html)で入れるMLC Chatがあります。どちらも上の表のGGUFファイルは読み込めず、独自のモデル形式を使います。[MLC Chatレビュー](/ja/power-local-llm/mlc-chat-review)と[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review)も参照してください。',
        ],
        callouts: [
          { type: 'warning', text: '<strong>MLC Chatに関する注意：</strong>Android版デモAPKは2024年9月26日以降新しいリリースがなく、内容が古くなっている可能性があります。利用前に確認してください。MLCはこのAPKをSamsung S23向けにビルドしたものと説明しています。' },
        ],
      },
      safety: {
        title: 'バッテリー・発熱・プライバシー・限界',
        content: [
          '<strong>端末上でモデルを動かすとチップに大きな負荷がかかり、バッテリーの減りが速くなり本体も温かくなります。</strong>Androidが温度の警告を出したら中止してください。布団の中、直射日光の下、充電ですでに熱い状態での長時間利用は避けてください。',
          'PocketPalの開発者は、Web検索、リモートサーバー、オンラインのシステム音声などのオンライン機能をオンにしない限り、会話は端末内にとどまると説明しています。ただし、モデルのダウンロード、購入、起動時の互換性確認などではアプリがネットワークを使います（[プライバシーの説明](https://github.com/a-ghorbani/pocketpal-ai#readme)）。機密性の高い内容を入力する前に、各アプリの設定と説明を確認してください。',
          '端末内で処理すれば、入力した文章をクラウドAI事業者に送らずに済みます。個人情報保護法（APPI）に適合するかどうかは利用状況によって異なります。これは法的助言ではありません。',
          'ソニーの[XperiaのAI紹介ページ](https://www.sony.jp/xperia/special/ai/)は、Xperia Intelligence（カメラ・画質・音質）と、GeminiなどのGoogle AIを紹介しており、Geminiにはインターネット接続が必要としています。自分で選んだモデルを読み込む方法は記載されていません。',
          '小さいモデルは間違えることがあり、オンライン検索をオンにしない限り最新の出来事は知りません。重要な回答は確認してください。',
        ],
      },
      sources: {
        title: '出典',
        items: [
          '[ソニー：Xperia仕様比較](https://www.sony.jp/xperia/xperia/compare/)',
          '[ソニー：XperiaのAI機能](https://www.sony.jp/xperia/special/ai/)',
          '[GitHubのPocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
          '[GitHubのGoogle AI Edge Gallery](https://github.com/google-ai-edge/gallery)',
          '[MLC Chat APKのリリース](https://github.com/mlc-ai/binary-mlc-llm-libs/releases)',
          '[Hugging FaceのPhi-4 GGUFファイルサイズ](https://huggingface.co/bartowski/phi-4-GGUF)',
          '[Qwen3.5 4Bのモデルカード](https://huggingface.co/Qwen/Qwen3.5-4B)',
          '[Rinna 3.6BのGGUF変換版](https://huggingface.co/mmnga/rinna-japanese-gpt-neox-3.6b-instruction-ppo-gguf)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Xperia LLMに関するよくある質問',
        faqs: [
          {
            q: 'ローカルLLMに最適なXperiaはどれですか？',
            a: 'モデルの大きさで見ると、RAM 16 GBの1シリーズ（1 VIII、1 VII、1 VI、1 V）が最も余裕があり、次が12 GB版です。新しいチップは応答が速くなりますが、より大きなモデルが入るようになるわけではありません。12 GBのXperia 1をすでに持っていれば、ローカルモデルを試すためだけに買い替える必要はありません。',
          },
          {
            q: 'Xperia 10 VIや10 VでローカルLLMは動きますか？',
            a: '小さいファイルなら動きます。どちらもRAM 6 GBなので、LFM2.5-1.2B-JP（0.73 GB）のような1〜2Bモデルから始めてください。4Bモデルは読み込めても空きメモリが少なく、アプリが落ちることがあります。',
          },
          {
            q: '古いXperiaではどうですか？',
            a: '同じRAMの考え方が当てはまります。ソニーの仕様では、Xperia 1 IVは12 GBか16 GB、5 IVと5 IIIは8 GB、10 IVは6 GBです。Xperia Ace IIIは4 GBで、PocketPalが目安とする6 GBに届きません。古いチップは応答が遅くなります。',
          },
          {
            q: 'モデルにはどのくらいの保存容量が必要ですか？',
            a: 'おおむねファイルサイズ分です。LFM2.5-1.2B-JPは0.73 GB、Qwen3.5 9Bは6.2 GBで、これにアプリ本体が加わります。余裕を残し、Wi-Fiでダウンロードしてください。',
          },
          {
            q: 'オフラインで使えますか？',
            a: 'PocketPal AIでは、ダウンロード済みのモデルとの会話は機内モードでも使えます。アプリとモデルのダウンロードや、Web検索・リモートサーバーなどのオンライン機能にはインターネットが必要です。',
          },
          {
            q: 'Xperiaが熱くなる、電池の減りが速いのはなぜですか？',
            a: '文章の生成はチップを使い続けるためです。小さいモデルを使い、短時間で区切り、熱いときは厚いケースを外し、Androidの温度警告が出たら休ませてください。',
          },
          {
            q: '端末に保存済みのGGUFファイルは読み込めますか？',
            a: 'はい。[PocketPalの公式説明](https://github.com/a-ghorbani/pocketpal-ai#readme)（2026年12月19日確認）によると、メニュー（☰）の「Models」で「+」を押すと、Hugging Faceのほか端末内のファイルからもモデルを追加できます。入手元のライセンスを確認し、空きRAMに収まるサイズを選んでください。',
          },
          {
            q: 'PocketPal AIはSnapdragonのGPUやNPUを使いますか？',
            a: '[開発者の説明](https://github.com/a-ghorbani/pocketpal-ai#readme)（2026年12月19日確認）では、AndroidでCPUに加えてAdreno GPU（OpenCL）とQualcommのHexagon NPUに対応し、使えない場合は自動で切り替えます。どのXperiaとモデルの組み合わせで有効になるかは記載がないため、アプリのベンチマーク機能で実際の速度を確かめてください。',
          },
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/run-local-llm-on-xperia-japan-overview-hero-pt.webp',
    title: 'Você pode executar um LLM local em um telefone Xperia?',
    dateModified: '2026-12-18',
    seoTitle: 'LLM local no Xperia (2026): que modelo cabe na sua RAM',
    metaDescription: 'LLM local no Xperia: a RAM das linhas 1, 5 e 10, quais arquivos de modelo servem de 6 a 16 GB e como configurar o PocketPal AI pelo Google Play.',
    publishDate: '2026-05-27',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    educationalLevel: 'Intermediate',
    audience: 'Donos de Xperia no Japão que querem rodar LLMs locais',
    parentArticle: '/power-local-llm/run-ai-on-tablet-ipad-android',
    siblingBites: ['best-local-llm-apps-japan-android', 'best-ollama-models-4gb-vram'],
    leadAnswerBlock: 'Sim. A RAM define o tamanho: cerca de 1–2B com 6 GB, 4B com 8 GB e 8–9B com 12–16 GB. O PocketPal AI, no Google Play, é um bom começo.',
    quickAnswerTop: {
      pt: {
        question: 'Você pode executar um LLM local em um telefone Xperia?',
        answer: 'Sim. A RAM define o que cabe: os Xperia 1 têm 12 ou 16 GB, o 5 V tem 8 GB e os Xperia 10 têm 6 ou 8 GB. O PocketPal AI, no Google Play, carrega arquivos de modelos no celular, sem root.',
        bullets: [
          '6 GB (10 VI, 10 V): comece com um modelo 1–2B',
          '8 GB (10 VIII, 10 VII, 5 V): um modelo 4B',
          '12 ou 16 GB (1 VIII, 1 VII, 1 VI, 1 V): modelos 8–9B',
          'A orientação de RAM é uma estimativa da PromptQuorum, não uma medição',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '6 GB (10 VI, 10 V): LFM2.5-1.2B-JP (0,73 GB)',
          '8 GB (10 VIII, 10 VII, 5 V): Qwen3.5 4B, cerca de 3,0 GB',
          '12–16 GB (linha 1): Llama-3-ELYZA-JP-8B ou Qwen3.5 9B',
          'O PocketPal AI é instalado pelo Google Play, sem root',
        ],
      },
      body1: {
        title: 'RAM e chip por modelo Xperia',
        content: [
          '<strong>A RAM define qual modelo cabe; o chip afeta principalmente a velocidade da resposta.</strong> Os dados de RAM e chip vêm do [comparador de Xperia da Sony Japão](https://www.sony.jp/xperia/xperia/compare/).',
          'Os Xperia 1 VIII, 1 VII, 1 VI e 1 V vêm com 12 GB, e algumas versões com 16 GB (nos modelos SIM-free). Confira a página do pedido ou a caixa, porque o nome do modelo não basta para saber qual você tem.',
          'O Android e outros aplicativos usam parte da RAM, então nem toda ela fica livre para um modelo. O Xperia 10 VIII também oferece até 6 GB de RAM virtual, que usa armazenamento; não a conte ao escolher o tamanho do modelo.',
          'Para comparar os aplicativos, veja o [guia de aplicativos LLM Android para o Japão](/pt/prompt-bites/best-local-llm-apps-japan-android).',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Um Xperia com 12 ou 16 GB de RAM comporta modelos 8–9B, um com 8 GB combina com modelos 4B e um com 6 GB deve começar com modelos 1–2B.',
          },
          {
            type: 'plain-terms',
            text: 'Um LLM local é um modelo de IA que roda no chip do próprio celular. É preciso internet para baixar o aplicativo e o modelo; conversar com um modelo já baixado não precisa.',
          },
        ],
        columns: ['Modelo Xperia', 'RAM / chip', 'Para começar'],
        rows: [
          { 'Modelo Xperia': 'Xperia 1 VIII', 'RAM / chip': '12 ou 16 GB / Snapdragon 8 Elite Gen 5', 'Para começar': 'ELYZA 8B ou Qwen3.5 9B' },
          { 'Modelo Xperia': 'Xperia 1 VII', 'RAM / chip': '12 ou 16 GB / Snapdragon 8 Elite', 'Para começar': 'ELYZA 8B ou Qwen3.5 9B' },
          { 'Modelo Xperia': 'Xperia 1 VI', 'RAM / chip': '12 ou 16 GB / Snapdragon 8 Gen 3', 'Para começar': 'ELYZA 8B ou Qwen3.5 9B' },
          { 'Modelo Xperia': 'Xperia 1 V', 'RAM / chip': '12 ou 16 GB / Snapdragon 8 Gen 2', 'Para começar': 'ELYZA 8B ou Qwen3.5 9B' },
          { 'Modelo Xperia': 'Xperia 5 V', 'RAM / chip': '8 GB / Snapdragon 8 Gen 2', 'Para começar': 'Qwen3.5 4B' },
          { 'Modelo Xperia': 'Xperia 10 VIII', 'RAM / chip': '8 GB / Snapdragon 6 Gen 3', 'Para começar': 'Qwen3.5 4B' },
          { 'Modelo Xperia': 'Xperia 10 VII', 'RAM / chip': '8 GB / Snapdragon 6 Gen 3', 'Para começar': 'Qwen3.5 4B' },
          { 'Modelo Xperia': 'Xperia 10 VI', 'RAM / chip': '6 GB / Snapdragon 6 Gen 1', 'Para começar': 'LFM2.5-1.2B-JP' },
          { 'Modelo Xperia': 'Xperia 10 V', 'RAM / chip': '6 GB / Snapdragon 695', 'Para começar': 'LFM2.5-1.2B-JP' },
        ],
      },
      models: {
        title: 'Qual arquivo de modelo baixar',
        content: [
          '<strong>Escolha primeiro o tamanho do arquivo: o modelo precisa caber na RAM livre, não só no armazenamento.</strong> Os tamanhos são de arquivos GGUF de 4 bits (Q4) no Hugging Face; a coluna de RAM é uma estimativa da PromptQuorum, não uma medição.',
          'O LFM2.5-1.2B-JP e o Llama-3-ELYZA-JP-8B são publicados pelos próprios desenvolvedores ([Liquid AI](https://huggingface.co/LiquidAI/LFM2.5-1.2B-JP-GGUF), [ELYZA](https://huggingface.co/elyza/Llama-3-ELYZA-JP-8B-GGUF)). Os arquivos de Qwen3.5 ([4B](https://huggingface.co/bartowski/Qwen_Qwen3.5-4B-GGUF), [9B](https://huggingface.co/bartowski/Qwen_Qwen3.5-9B-GGUF)) e Rinna são conversões da comunidade: confira o cartão do modelo e a licença antes de usar. Quem publicou a conversão do Rinna a descreve como uma versão de teste que pode deixar de funcionar em versões futuras do llama.cpp. Ela também não traz um modelo de conversa embutido: o modelo espera o formato próprio ユーザー: / システム:, sem o qual as respostas podem ser fracas.',
          'O Phi-4 é um modelo 14B com um arquivo Q4 de 9,05 GB, pouco adequado para um celular; o [Phi-4-mini](https://huggingface.co/bartowski/microsoft_Phi-4-mini-instruct-GGUF) (2,49 GB) é a versão menor. O [TinyLlama 1.1B](https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF) (0,67 GB) é um modelo em inglês e não é boa escolha para japonês.',
        ],
        columns: ['Modelo', 'Arquivo (Q4)', 'RAM prevista', 'Observações'],
        rows: [
          { 'Modelo': 'LFM2.5-1.2B-JP', 'Arquivo (Q4)': '0,73 GB', 'RAM prevista': '6 GB', 'Observações': 'Japonês; licença LFM1.0' },
          { 'Modelo': 'Rinna 3.6B', 'Arquivo (Q4)': '2,1 GB', 'RAM prevista': '6–8 GB', 'Observações': 'Japonês; MIT; de 2023' },
          { 'Modelo': 'Qwen3.5 4B', 'Arquivo (Q4)': '3,0 GB', 'RAM prevista': '6 GB justo, 8 GB melhor', 'Observações': 'Multilíngue; Apache 2.0' },
          { 'Modelo': 'Llama-3-ELYZA-JP-8B', 'Arquivo (Q4)': '4,9 GB', 'RAM prevista': '8 GB justo, 12 GB melhor', 'Observações': 'Japonês; licença Llama 3' },
          { 'Modelo': 'Qwen3.5 9B', 'Arquivo (Q4)': '6,2 GB', 'RAM prevista': '12 GB ou mais', 'Observações': 'Multilíngue; Apache 2.0' },
        ],
      },
      body2: {
        title: 'Configure o PocketPal AI em quatro passos',
        content: [
          '<strong>O PocketPal AI é um aplicativo de código aberto (MIT) que roda modelos GGUF no celular e não exige acesso root.</strong> A versão mais recente é a 1.25.1, de 2 de dezembro de 2026 ([versões no GitHub](https://github.com/a-ghorbani/pocketpal-ai/releases)). A página na loja recomenda 6 GB de RAM ou mais para modelos menores.',
        ],
        items: [
          '1. Instale o [PocketPal AI pelo Google Play](https://play.google.com/store/apps/details?id=com.pocketpalai&hl=pt_BR). O chat é gratuito; compras opcionais no app adicionam recursos.',
          '2. No Wi-Fi, abra a lista de modelos e baixe um, ou adicione um arquivo GGUF do Hugging Face. Deixe vários GB livres além do tamanho do arquivo.',
          '3. Carregue o modelo e comece a conversar. Se ele não carregar ou o aplicativo fechar, feche outros aplicativos ou escolha um arquivo menor.',
          '4. Digite com seu teclado japonês habitual, como Gboard ou ATOK. A qualidade do japonês na resposta depende do modelo, não do teclado.',
        ],
      },
      alternatives: {
        content: [
          'Outras opções: [Google AI Edge Gallery](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=pt_BR) (Apache 2.0, Android 12 ou superior, versão 1.0.25 de 17 de dezembro de 2026) e o MLC Chat, que não está no Google Play e é instalado como [APK indicado na documentação da MLC](https://llm.mlc.ai/docs/deploy/android.html). Nenhum dos dois carrega os arquivos GGUF da tabela acima; eles usam formatos próprios de modelo. Veja a [análise do MLC Chat](/pt/power-local-llm/mlc-chat-review) e a [análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review).',
        ],
        callouts: [
          { type: 'warning', text: '<strong>Aviso sobre o MLC Chat:</strong> o APK de demonstração para Android não recebe versão nova desde 26 de setembro de 2024, então pode estar desatualizado. Verifique antes de depender dele. A MLC o descreve como compilado para o Samsung S23.' },
        ],
      },
      safety: {
        title: 'Bateria, calor, privacidade e limites',
        content: [
          '<strong>Rodar um modelo no celular exige muito do chip, então a bateria acaba mais rápido e o aparelho esquenta.</strong> Pare se o Android mostrar um alerta de temperatura e evite sessões longas sob cobertas, sob sol direto ou com o celular já quente por causa da recarga.',
          'O desenvolvedor do PocketPal informa que as conversas ficam no celular, a menos que você ative um recurso on-line, como busca na web, servidor remoto ou voz de sistema on-line. O aplicativo ainda usa a rede, por exemplo para baixar modelos, fazer compras e verificar a compatibilidade na abertura ([nota de privacidade](https://github.com/a-ghorbani/pocketpal-ai#readme)). Confira as configurações e a nota de privacidade de cada aplicativo antes de digitar um texto sensível.',
          'Processar no celular evita enviar o texto dos seus prompts a um provedor de IA na nuvem. Se o seu uso atende à lei japonesa de proteção de informações pessoais (APPI) depende do caso; isto não é aconselhamento jurídico.',
          'A [página de IA do Xperia da Sony](https://www.sony.jp/xperia/special/ai/) cita o Xperia Intelligence (câmera, tela e áudio) e a IA do Google, como o Gemini, para o qual a Sony informa ser necessária conexão com a internet. A página não descreve como carregar um modelo próprio.',
          'Modelos pequenos erram e não conhecem acontecimentos atuais sem uma busca on-line ativada. Confira respostas importantes.',
        ],
      },
      sources: {
        title: 'Fontes',
        items: [
          '[Sony Japão: comparador de Xperia](https://www.sony.jp/xperia/xperia/compare/)',
          '[Sony Japão: recursos de IA do Xperia](https://www.sony.jp/xperia/special/ai/)',
          '[PocketPal AI no GitHub](https://github.com/a-ghorbani/pocketpal-ai)',
          '[Google AI Edge Gallery no GitHub](https://github.com/google-ai-edge/gallery)',
          '[Versões do APK do MLC Chat](https://github.com/mlc-ai/binary-mlc-llm-libs/releases)',
          '[Tamanhos dos arquivos GGUF do Phi-4 no Hugging Face](https://huggingface.co/bartowski/phi-4-GGUF)',
          '[Cartão do modelo Qwen3.5 4B](https://huggingface.co/Qwen/Qwen3.5-4B)',
          '[Conversão GGUF do Rinna 3.6B](https://huggingface.co/mmnga/rinna-japanese-gpt-neox-3.6b-instruction-ppo-gguf)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre LLMs no Xperia',
        faqs: [
          {
            q: 'Qual Xperia é melhor para um LLM local?',
            a: 'Para o tamanho do modelo, qualquer Xperia 1 com 16 GB de RAM (1 VIII, 1 VII, 1 VI ou 1 V) dá mais folga, seguido das versões de 12 GB. Um chip mais novo responde mais rápido, mas não faz um modelo maior caber. Se você já tem um Xperia 1 de 12 GB, não precisa trocar só para testar modelos locais.',
          },
          {
            q: 'Um Xperia 10 VI ou 10 V roda um LLM local?',
            a: 'Sim, com arquivos pequenos. Os dois têm 6 GB de RAM, então comece com um modelo 1–2B como o LFM2.5-1.2B-JP (0,73 GB). Um modelo 4B pode carregar, mas deixa pouca memória e pode fechar o aplicativo.',
          },
          {
            q: 'E os Xperia mais antigos?',
            a: 'Vale a mesma regra de RAM. A Sony informa 12 ou 16 GB para o Xperia 1 IV, 8 GB para o 5 IV e o 5 III e 6 GB para o 10 IV. O Xperia Ace III tem 4 GB, abaixo dos 6 GB sugeridos pelo PocketPal. Chips antigos respondem mais devagar.',
          },
          {
            q: 'Quanto armazenamento um modelo exige?',
            a: 'Aproximadamente o tamanho do arquivo: de 0,73 GB no LFM2.5-1.2B-JP a 6,2 GB no Qwen3.5 9B, mais o aplicativo. Deixe folga e baixe pelo Wi-Fi.',
          },
          {
            q: 'Funciona off-line?',
            a: 'Conversar com um modelo baixado no PocketPal AI funciona sem conexão, inclusive no modo avião (機内モード). Baixar o aplicativo e os modelos exige internet, assim como recursos on-line como busca na web ou servidor remoto.',
          },
          {
            q: 'Por que meu Xperia esquenta ou descarrega rápido?',
            a: 'Gerar texto mantém o chip ocupado. Use um modelo menor, faça sessões curtas, tire uma capa grossa se o celular estiver quente e pause quando o Android avisar sobre a temperatura.',
          },
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/run-local-llm-on-xperia-japan-overview-hero-es.webp',
    title: '¿Puedes ejecutar un LLM local en un teléfono Xperia?',
    dateModified: '2026-12-18',
    seoTitle: 'LLM local en Xperia (2026): qué modelo cabe en tu RAM',
    metaDescription: 'LLM local en Xperia: la RAM de las series 1, 5 y 10, qué archivos de modelo convienen de 6 a 16 GB y cómo configurar PocketPal AI desde Google Play.',
    publishDate: '2026-05-27',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    educationalLevel: 'Intermediate',
    audience: 'Propietarios de Xperia en Japón que quieren ejecutar LLM locales',
    parentArticle: '/power-local-llm/run-ai-on-tablet-ipad-android',
    siblingBites: ['best-local-llm-apps-japan-android', 'best-ollama-models-4gb-vram'],
    leadAnswerBlock: 'Sí. La RAM decide el tamaño: en torno a 1–2B con 6 GB, 4B con 8 GB y 8–9B con 12–16 GB. PocketPal AI, en Google Play, es un buen comienzo.',
    quickAnswerTop: {
      es: {
        question: '¿Puedes ejecutar un LLM local en un teléfono Xperia?',
        answer: 'Sí. La RAM decide qué cabe: los Xperia 1 tienen 12 o 16 GB, el 5 V 8 GB y los Xperia 10 6 u 8 GB. PocketPal AI, en Google Play, carga archivos de modelos en el teléfono, sin root.',
        bullets: [
          '6 GB (10 VI, 10 V): empieza con un modelo 1–2B',
          '8 GB (10 VIII, 10 VII, 5 V): un modelo 4B',
          '12 o 16 GB (1 VIII, 1 VII, 1 VI, 1 V): modelos 8–9B',
          'La guía de RAM es una estimación de PromptQuorum, no una medición',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '6 GB (10 VI, 10 V): LFM2.5-1.2B-JP (0,73 GB)',
          '8 GB (10 VIII, 10 VII, 5 V): Qwen3.5 4B, unos 3,0 GB',
          '12–16 GB (serie 1): Llama-3-ELYZA-JP-8B o Qwen3.5 9B',
          'PocketPal AI se instala desde Google Play, sin root',
        ],
      },
      body1: {
        title: 'RAM y chip según el modelo Xperia',
        content: [
          '<strong>La RAM decide qué modelo cabe; el chip influye sobre todo en la velocidad de respuesta.</strong> Los datos de RAM y chip proceden del [comparador de Xperia de Sony Japón](https://www.sony.jp/xperia/xperia/compare/).',
          'Los Xperia 1 VIII, 1 VII, 1 VI y 1 V tienen 12 GB, y algunas versiones 16 GB (en los modelos SIM-free). Revisa la página de tu pedido o la caja, porque el nombre del modelo no basta para saber cuál tienes.',
          'Android y otras aplicaciones usan parte de la RAM, así que no toda queda libre para un modelo. El Xperia 10 VIII ofrece además hasta 6 GB de RAM virtual, que toma almacenamiento; no la cuentes al elegir el tamaño del modelo.',
          'Para comparar aplicaciones, consulta la [guía de aplicaciones LLM para Android en Japón](/es/prompt-bites/best-local-llm-apps-japan-android).',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Un Xperia con 12 o 16 GB de RAM admite modelos 8–9B, uno con 8 GB encaja con modelos 4B y uno con 6 GB debería empezar con modelos 1–2B.',
          },
          {
            type: 'plain-terms',
            text: 'Un LLM local es un modelo de IA que se ejecuta en el chip del propio teléfono. Necesitas internet para descargar la aplicación y el modelo; chatear con un modelo ya descargado no lo necesita.',
          },
        ],
        columns: ['Modelo Xperia', 'RAM / chip', 'Para empezar'],
        rows: [
          { 'Modelo Xperia': 'Xperia 1 VIII', 'RAM / chip': '12 o 16 GB / Snapdragon 8 Elite Gen 5', 'Para empezar': 'ELYZA 8B o Qwen3.5 9B' },
          { 'Modelo Xperia': 'Xperia 1 VII', 'RAM / chip': '12 o 16 GB / Snapdragon 8 Elite', 'Para empezar': 'ELYZA 8B o Qwen3.5 9B' },
          { 'Modelo Xperia': 'Xperia 1 VI', 'RAM / chip': '12 o 16 GB / Snapdragon 8 Gen 3', 'Para empezar': 'ELYZA 8B o Qwen3.5 9B' },
          { 'Modelo Xperia': 'Xperia 1 V', 'RAM / chip': '12 o 16 GB / Snapdragon 8 Gen 2', 'Para empezar': 'ELYZA 8B o Qwen3.5 9B' },
          { 'Modelo Xperia': 'Xperia 5 V', 'RAM / chip': '8 GB / Snapdragon 8 Gen 2', 'Para empezar': 'Qwen3.5 4B' },
          { 'Modelo Xperia': 'Xperia 10 VIII', 'RAM / chip': '8 GB / Snapdragon 6 Gen 3', 'Para empezar': 'Qwen3.5 4B' },
          { 'Modelo Xperia': 'Xperia 10 VII', 'RAM / chip': '8 GB / Snapdragon 6 Gen 3', 'Para empezar': 'Qwen3.5 4B' },
          { 'Modelo Xperia': 'Xperia 10 VI', 'RAM / chip': '6 GB / Snapdragon 6 Gen 1', 'Para empezar': 'LFM2.5-1.2B-JP' },
          { 'Modelo Xperia': 'Xperia 10 V', 'RAM / chip': '6 GB / Snapdragon 695', 'Para empezar': 'LFM2.5-1.2B-JP' },
        ],
      },
      models: {
        title: 'Qué archivo de modelo descargar',
        content: [
          '<strong>Elige primero el tamaño del archivo: un modelo debe caber en la RAM libre, no solo en el almacenamiento.</strong> Los tamaños son de archivos GGUF de 4 bits (Q4) en Hugging Face; la columna de RAM es una estimación de PromptQuorum, no una medición.',
          'LFM2.5-1.2B-JP y Llama-3-ELYZA-JP-8B los publican sus desarrolladores ([Liquid AI](https://huggingface.co/LiquidAI/LFM2.5-1.2B-JP-GGUF), [ELYZA](https://huggingface.co/elyza/Llama-3-ELYZA-JP-8B-GGUF)). Los archivos de Qwen3.5 ([4B](https://huggingface.co/bartowski/Qwen_Qwen3.5-4B-GGUF), [9B](https://huggingface.co/bartowski/Qwen_Qwen3.5-9B-GGUF)) y Rinna son conversiones de la comunidad: revisa la ficha del modelo y la licencia antes de usarlos. Quien publicó la conversión de Rinna la describe como una versión de prueba que puede dejar de funcionar con versiones posteriores de llama.cpp. Además, no incluye una plantilla de chat: el modelo espera su propio formato ユーザー: / システム:, y sin él las respuestas pueden ser flojas.',
          'Phi-4 es un modelo 14B con un archivo Q4 de 9,05 GB, poco adecuado para un teléfono; [Phi-4-mini](https://huggingface.co/bartowski/microsoft_Phi-4-mini-instruct-GGUF) (2,49 GB) es su versión pequeña. [TinyLlama 1.1B](https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF) (0,67 GB) es un modelo en inglés y no es buena opción para japonés.',
        ],
        columns: ['Modelo', 'Archivo (Q4)', 'RAM prevista', 'Notas'],
        rows: [
          { 'Modelo': 'LFM2.5-1.2B-JP', 'Archivo (Q4)': '0,73 GB', 'RAM prevista': '6 GB', 'Notas': 'Japonés; licencia LFM1.0' },
          { 'Modelo': 'Rinna 3.6B', 'Archivo (Q4)': '2,1 GB', 'RAM prevista': '6–8 GB', 'Notas': 'Japonés; MIT; de 2023' },
          { 'Modelo': 'Qwen3.5 4B', 'Archivo (Q4)': '3,0 GB', 'RAM prevista': '6 GB justo, 8 GB mejor', 'Notas': 'Multilingüe; Apache 2.0' },
          { 'Modelo': 'Llama-3-ELYZA-JP-8B', 'Archivo (Q4)': '4,9 GB', 'RAM prevista': '8 GB justo, 12 GB mejor', 'Notas': 'Japonés; licencia Llama 3' },
          { 'Modelo': 'Qwen3.5 9B', 'Archivo (Q4)': '6,2 GB', 'RAM prevista': '12 GB o más', 'Notas': 'Multilingüe; Apache 2.0' },
        ],
      },
      body2: {
        title: 'Configura PocketPal AI en cuatro pasos',
        content: [
          '<strong>PocketPal AI es una aplicación de código abierto (MIT) que ejecuta modelos GGUF en el teléfono y no requiere acceso root.</strong> La última versión es la 1.25.1, del 2 de diciembre de 2026 ([versiones en GitHub](https://github.com/a-ghorbani/pocketpal-ai/releases)). Su ficha en la tienda indica contar con 6 GB de RAM o más para modelos pequeños.',
        ],
        items: [
          '1. Instala [PocketPal AI desde Google Play](https://play.google.com/store/apps/details?id=com.pocketpalai&hl=es). Chatear es gratis; compras integradas opcionales añaden funciones.',
          '2. Con Wi-Fi, abre la lista de modelos y descarga uno, o añade un archivo GGUF desde Hugging Face. Deja varios GB libres además del tamaño del archivo.',
          '3. Carga el modelo y empieza a chatear. Si no carga o la aplicación se cierra, cierra otras aplicaciones o elige un archivo más pequeño.',
          '4. Escribe con tu teclado japonés habitual, como Gboard o ATOK. Que la respuesta tenga buen japonés depende del modelo, no del teclado.',
        ],
      },
      alternatives: {
        content: [
          'Otras opciones: [Google AI Edge Gallery](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=es) (Apache 2.0, Android 12 o posterior, versión 1.0.25 del 17 de diciembre de 2026) y MLC Chat, que no está en Google Play y se instala como [APK enlazado en la documentación de MLC](https://llm.mlc.ai/docs/deploy/android.html). Ninguna de las dos carga los archivos GGUF de la tabla anterior; usan sus propios formatos de modelo. Consulta el [análisis de MLC Chat](/es/power-local-llm/mlc-chat-review) y el [análisis de PocketPal AI](/es/power-local-llm/pocketpal-ai-review).',
        ],
        callouts: [
          { type: 'warning', text: '<strong>Aviso sobre MLC Chat:</strong> el APK de demostración para Android no tiene una versión nueva desde el 26 de septiembre de 2024, así que puede estar desactualizado. Compruébalo antes de depender de él. MLC indica que está compilado para el Samsung S23.' },
        ],
      },
      safety: {
        title: 'Batería, calor, privacidad y límites',
        content: [
          '<strong>Ejecutar un modelo en el teléfono exige mucho al chip, así que la batería se gasta antes y el aparato se calienta.</strong> Para si Android muestra un aviso de temperatura y evita sesiones largas bajo ropa de cama, al sol directo o con el teléfono ya caliente por la carga.',
          'El desarrollador de PocketPal indica que los chats se quedan en el teléfono salvo que actives una función en línea, como la búsqueda web, un servidor remoto o una voz del sistema en línea. La aplicación usa la red igualmente, por ejemplo para descargar modelos, realizar compras y comprobar la compatibilidad al iniciar ([nota de privacidad](https://github.com/a-ghorbani/pocketpal-ai#readme)). Revisa los ajustes y la nota de privacidad de cada aplicación antes de escribir texto sensible.',
          'Procesar en el teléfono evita enviar el texto de tus consultas a un proveedor de IA en la nube. Que tu uso cumpla la ley japonesa de protección de la información personal (APPI) depende de tu caso; esto no es asesoramiento legal.',
          'La [página de IA de Xperia de Sony](https://www.sony.jp/xperia/special/ai/) menciona Xperia Intelligence (cámara, pantalla y audio) e IA de Google como Gemini, para la que Sony indica que se necesita conexión a internet. La página no describe cómo cargar un modelo propio.',
          'Los modelos pequeños cometen errores y no conocen la actualidad si no hay una búsqueda en línea activada. Verifica las respuestas importantes.',
        ],
      },
      sources: {
        title: 'Fuentes',
        items: [
          '[Sony Japón: comparador de Xperia](https://www.sony.jp/xperia/xperia/compare/)',
          '[Sony Japón: funciones de IA de Xperia](https://www.sony.jp/xperia/special/ai/)',
          '[PocketPal AI en GitHub](https://github.com/a-ghorbani/pocketpal-ai)',
          '[Google AI Edge Gallery en GitHub](https://github.com/google-ai-edge/gallery)',
          '[Versiones del APK de MLC Chat](https://github.com/mlc-ai/binary-mlc-llm-libs/releases)',
          '[Tamaños de archivos GGUF de Phi-4 en Hugging Face](https://huggingface.co/bartowski/phi-4-GGUF)',
          '[Ficha del modelo Qwen3.5 4B](https://huggingface.co/Qwen/Qwen3.5-4B)',
          '[Conversión GGUF de Rinna 3.6B](https://huggingface.co/mmnga/rinna-japanese-gpt-neox-3.6b-instruction-ppo-gguf)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre LLM en Xperia',
        faqs: [
          {
            q: '¿Qué Xperia es mejor para un LLM local?',
            a: 'Para el tamaño del modelo, cualquier Xperia 1 con 16 GB de RAM (1 VIII, 1 VII, 1 VI o 1 V) da más margen, y después vienen las versiones de 12 GB. Un chip más nuevo responde más rápido, pero no hace que quepa un modelo mayor. Si ya tienes un Xperia 1 de 12 GB, no necesitas cambiarlo solo para probar modelos locales.',
          },
          {
            q: '¿Puede un Xperia 10 VI o 10 V ejecutar un LLM local?',
            a: 'Sí, con archivos pequeños. Ambos tienen 6 GB de RAM, así que empieza con un modelo 1–2B como LFM2.5-1.2B-JP (0,73 GB). Un modelo 4B puede cargar, pero deja poca memoria y puede cerrar la aplicación.',
          },
          {
            q: '¿Y los Xperia más antiguos?',
            a: 'Se aplica la misma regla de RAM. Sony indica 12 o 16 GB para el Xperia 1 IV, 8 GB para el 5 IV y el 5 III y 6 GB para el 10 IV. El Xperia Ace III tiene 4 GB, por debajo de los 6 GB que sugiere PocketPal. Los chips antiguos responden más despacio.',
          },
          {
            q: '¿Cuánto almacenamiento necesita un modelo?',
            a: 'Aproximadamente el tamaño del archivo: de 0,73 GB para LFM2.5-1.2B-JP a 6,2 GB para Qwen3.5 9B, más la aplicación. Deja margen y descarga por Wi-Fi.',
          },
          {
            q: '¿Funciona sin conexión?',
            a: 'Chatear con un modelo descargado en PocketPal AI funciona sin conexión, también en modo avión (機内モード). Descargar la aplicación y los modelos requiere internet, igual que las funciones en línea como la búsqueda web o un servidor remoto.',
          },
          {
            q: '¿Por qué mi Xperia se calienta o se descarga rápido?',
            a: 'Generar texto mantiene ocupado el chip. Usa un modelo más pequeño, haz sesiones cortas, quita una funda gruesa si el teléfono está caliente y haz una pausa si Android avisa de la temperatura.',
          },
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/run-local-llm-on-xperia-japan-overview-hero-zh.webp',
    title: 'Xperia手机能运行本地LLM吗？',
    dateModified: '2026-12-18',
    seoTitle: 'Xperia本地LLM（2026）：按内存选择可用模型',
    metaDescription: '在Xperia上运行本地LLM：1、5、10系列的内存容量，6至16 GB适合哪些模型文件，以及如何从Google Play安装并设置PocketPal AI。',
    publishDate: '2026-05-27',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    educationalLevel: 'Intermediate',
    audience: '想在日本的Xperia手机上运行本地LLM的用户',
    parentArticle: '/power-local-llm/run-ai-on-tablet-ipad-android',
    siblingBites: ['best-local-llm-apps-japan-android', 'best-ollama-models-4gb-vram'],
    leadAnswerBlock: '可以。模型大小由内存决定：6 GB约1–2B，8 GB约4B，12–16 GB约8–9B。用Google Play上的PocketPal AI即可轻松上手。',
    quickAnswerTop: {
      zh: {
        question: 'Xperia手机能运行本地LLM吗？',
        answer: '可以。能装下多大的模型取决于内存：Xperia 1系列为12或16 GB，5 V为8 GB，10系列为6或8 GB。Google Play上的PocketPal AI无需Root即可在手机上加载模型文件。',
        bullets: [
          '6 GB（10 VI、10 V）：从1–2B模型开始',
          '8 GB（10 VIII、10 VII、5 V）：4B模型',
          '12或16 GB（1 VIII、1 VII、1 VI、1 V）：8–9B模型',
          '内存建议是PromptQuorum的估算，并非实测',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '6 GB（10 VI、10 V）：LFM2.5-1.2B-JP（0.73 GB）',
          '8 GB（10 VIII、10 VII、5 V）：Qwen3.5 4B（约3.0 GB）',
          '12–16 GB（1系列）：Llama-3-ELYZA-JP-8B或Qwen3.5 9B',
          'PocketPal AI可从Google Play安装，无需Root',
        ],
      },
      body1: {
        title: '各Xperia机型的内存与芯片',
        content: [
          '<strong>能装下哪个模型由内存决定，芯片主要影响回答速度。</strong>内存和芯片数据来自[索尼日本的Xperia规格对比页](https://www.sony.jp/xperia/xperia/compare/)。',
          'Xperia 1 VIII、1 VII、1 VI和1 V配备12 GB内存，部分配置为16 GB（SIM-free版）。仅凭机型名无法判断，请查看订单页面或包装盒。',
          'Android和其他应用会占用一部分内存，因此并非全部可供模型使用。Xperia 10 VIII还提供最多6 GB占用存储空间的虚拟内存；选择模型大小时不要把它算进去。',
          '应用之间的比较请参阅[日本Android LLM应用指南](/zh/prompt-bites/best-local-llm-apps-japan-android)。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '内存12或16 GB的Xperia可容纳8–9B模型，8 GB的适合4B模型，6 GB的建议从1–2B模型开始。',
          },
          {
            type: 'plain-terms',
            text: '本地LLM是在手机自身芯片上运行的AI模型。下载应用和模型需要联网；与已下载的模型对话则不需要。',
          },
        ],
        columns: ['Xperia机型', '内存 / 芯片', '建议起步模型'],
        rows: [
          { 'Xperia机型': 'Xperia 1 VIII', '内存 / 芯片': '12或16 GB / Snapdragon 8 Elite Gen 5', '建议起步模型': 'ELYZA 8B或Qwen3.5 9B' },
          { 'Xperia机型': 'Xperia 1 VII', '内存 / 芯片': '12或16 GB / Snapdragon 8 Elite', '建议起步模型': 'ELYZA 8B或Qwen3.5 9B' },
          { 'Xperia机型': 'Xperia 1 VI', '内存 / 芯片': '12或16 GB / Snapdragon 8 Gen 3', '建议起步模型': 'ELYZA 8B或Qwen3.5 9B' },
          { 'Xperia机型': 'Xperia 1 V', '内存 / 芯片': '12或16 GB / Snapdragon 8 Gen 2', '建议起步模型': 'ELYZA 8B或Qwen3.5 9B' },
          { 'Xperia机型': 'Xperia 5 V', '内存 / 芯片': '8 GB / Snapdragon 8 Gen 2', '建议起步模型': 'Qwen3.5 4B' },
          { 'Xperia机型': 'Xperia 10 VIII', '内存 / 芯片': '8 GB / Snapdragon 6 Gen 3', '建议起步模型': 'Qwen3.5 4B' },
          { 'Xperia机型': 'Xperia 10 VII', '内存 / 芯片': '8 GB / Snapdragon 6 Gen 3', '建议起步模型': 'Qwen3.5 4B' },
          { 'Xperia机型': 'Xperia 10 VI', '内存 / 芯片': '6 GB / Snapdragon 6 Gen 1', '建议起步模型': 'LFM2.5-1.2B-JP' },
          { 'Xperia机型': 'Xperia 10 V', '内存 / 芯片': '6 GB / Snapdragon 695', '建议起步模型': 'LFM2.5-1.2B-JP' },
        ],
      },
      models: {
        title: '下载哪个模型文件',
        content: [
          '<strong>先看文件大小：模型不仅要放得进存储，还要放得进可用内存。</strong>大小指Hugging Face上的4位（Q4）GGUF文件；内存一栏是PromptQuorum的估算，并非实测。',
          'LFM2.5-1.2B-JP和Llama-3-ELYZA-JP-8B由开发方发布（[Liquid AI](https://huggingface.co/LiquidAI/LFM2.5-1.2B-JP-GGUF)、[ELYZA](https://huggingface.co/elyza/Llama-3-ELYZA-JP-8B-GGUF)）。Qwen3.5（[4B](https://huggingface.co/bartowski/Qwen_Qwen3.5-4B-GGUF)、[9B](https://huggingface.co/bartowski/Qwen_Qwen3.5-9B-GGUF)）和Rinna的文件是社区转换版，使用前请查看模型卡和许可证。Rinna转换版的发布者称其为试用版本，在之后的llama.cpp版本中可能无法使用。它也没有内置聊天模板：该模型需要自有的「ユーザー: / システム:」提示格式，否则回答质量可能较差。',
          'Phi-4是14B模型，Q4文件为9.05 GB，不适合手机；较小的版本是[Phi-4-mini](https://huggingface.co/bartowski/microsoft_Phi-4-mini-instruct-GGUF)（2.49 GB）。[TinyLlama 1.1B](https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF)（0.67 GB）是英语模型，不适合日语。',
        ],
        columns: ['模型', '文件（Q4）', '建议内存', '说明'],
        rows: [
          { '模型': 'LFM2.5-1.2B-JP', '文件（Q4）': '0.73 GB', '建议内存': '6 GB', '说明': '日语优化，LFM1.0许可证' },
          { '模型': 'Rinna 3.6B', '文件（Q4）': '2.1 GB', '建议内存': '6–8 GB', '说明': '日语，MIT，2023年发布' },
          { '模型': 'Qwen3.5 4B', '文件（Q4）': '3.0 GB', '建议内存': '6 GB偏紧，8 GB更好', '说明': '多语言，Apache 2.0' },
          { '模型': 'Llama-3-ELYZA-JP-8B', '文件（Q4）': '4.9 GB', '建议内存': '8 GB偏紧，12 GB更好', '说明': '日语优化，Llama 3许可证' },
          { '模型': 'Qwen3.5 9B', '文件（Q4）': '6.2 GB', '建议内存': '12 GB及以上', '说明': '多语言，Apache 2.0' },
        ],
      },
      body2: {
        title: '四步设置PocketPal AI',
        content: [
          '<strong>PocketPal AI是在手机上运行GGUF模型的开源（MIT）应用，无需Root权限。</strong>最新版本为2026年12月2日发布的1.25.1（[GitHub版本页](https://github.com/a-ghorbani/pocketpal-ai/releases)）。其商店说明称，较小的模型也应有6 GB或以上内存。',
        ],
        items: [
          '1. 从[Google Play安装PocketPal AI](https://play.google.com/store/apps/details?id=com.pocketpalai&hl=zh_CN)。聊天免费，可选的应用内购买会增加功能。',
          '2. 连接Wi-Fi，打开模型列表下载模型，或添加Hugging Face上的GGUF文件。除文件大小外，请再预留数GB空间。',
          '3. 加载模型并开始对话。如果加载失败或应用闪退，请关闭其他应用或换用更小的文件。',
          '4. 用平时的日语键盘输入，例如Gboard或ATOK。回答的日语质量取决于模型，而不是键盘。',
        ],
      },
      alternatives: {
        content: [
          '其他选择：[Google AI Edge Gallery](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=zh_CN)（Apache 2.0，Android 12及以上，2026年12月17日的1.0.25版），以及未上架Google Play、需通过[MLC文档中的APK](https://llm.mlc.ai/docs/deploy/android.html)安装的MLC Chat。这两款应用都无法加载上表中的GGUF文件，它们使用各自的模型格式。参见[MLC Chat评测](/zh/power-local-llm/mlc-chat-review)和[PocketPal AI评测](/zh/power-local-llm/pocketpal-ai-review)。',
        ],
        callouts: [
          { type: 'warning', text: '<strong>MLC Chat提醒：</strong>Android演示版APK自2024年9月26日起没有新版本，可能已经过时。依赖它之前请先核实。MLC说明该APK是为Samsung S23构建的。' },
        ],
      },
      safety: {
        title: '电量、发热、隐私与局限',
        content: [
          '<strong>在手机上运行模型会让芯片高负荷工作，耗电更快，机身也会变热。</strong>如果Android显示温度警告，请停止使用；不要在被子里、阳光直射下或手机因充电已经发烫时长时间运行。',
          'PocketPal开发者表示，除非开启联网功能（如网页搜索、远程服务器或在线系统语音），对话会保留在手机上。应用仍会联网，例如下载模型、购买以及启动时的兼容性检查（[隐私说明](https://github.com/a-ghorbani/pocketpal-ai#readme)）。输入敏感内容前，请查看各应用的设置和隐私说明。',
          '在手机上处理可避免把提示词发送给云端AI服务商。您的使用是否符合日本《个人信息保护法》（APPI）要视具体情况而定；本文不构成法律建议。',
          '索尼的[Xperia AI介绍页](https://www.sony.jp/xperia/special/ai/)介绍了Xperia Intelligence（相机、画质和音质）以及Gemini等Google AI，并说明Gemini需要联网。该页面没有介绍如何加载自选模型。',
          '小模型会出错，未开启在线搜索时也不了解最新事件。重要的回答请自行核实。',
        ],
      },
      sources: {
        title: '来源',
        items: [
          '[索尼日本：Xperia规格对比](https://www.sony.jp/xperia/xperia/compare/)',
          '[索尼日本：Xperia的AI功能](https://www.sony.jp/xperia/special/ai/)',
          '[GitHub上的PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
          '[GitHub上的Google AI Edge Gallery](https://github.com/google-ai-edge/gallery)',
          '[MLC Chat APK版本](https://github.com/mlc-ai/binary-mlc-llm-libs/releases)',
          '[Hugging Face上的Phi-4 GGUF文件大小](https://huggingface.co/bartowski/phi-4-GGUF)',
          '[Qwen3.5 4B模型卡](https://huggingface.co/Qwen/Qwen3.5-4B)',
          '[Rinna 3.6B的GGUF转换版](https://huggingface.co/mmnga/rinna-japanese-gpt-neox-3.6b-instruction-ppo-gguf)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Xperia LLM快速解答',
        faqs: [
          {
            q: '哪款Xperia最适合运行本地LLM？',
            a: '就模型大小而言，内存16 GB的1系列（1 VIII、1 VII、1 VI或1 V）余量最大，其次是12 GB版本。更新的芯片回答更快，但不会让更大的模型装得下。如果您已有12 GB的Xperia 1，不必仅为试用本地模型而换机。',
          },
          {
            q: 'Xperia 10 VI或10 V能运行本地LLM吗？',
            a: '可以，但要用小文件。两款都是6 GB内存，建议从LFM2.5-1.2B-JP（0.73 GB）这类1–2B模型开始。4B模型可能能加载，但剩余内存很少，应用可能闪退。',
          },
          {
            q: '更早的Xperia机型呢？',
            a: '内存规则相同。索尼标注Xperia 1 IV为12或16 GB，5 IV和5 III为8 GB，10 IV为6 GB。Xperia Ace III为4 GB，低于PocketPal建议的6 GB。旧芯片回答更慢。',
          },
          {
            q: '模型需要多少存储空间？',
            a: '大致等于文件大小：LFM2.5-1.2B-JP为0.73 GB，Qwen3.5 9B为6.2 GB，另加应用本身。请预留余量并用Wi-Fi下载。',
          },
          {
            q: '可以离线使用吗？',
            a: '在PocketPal AI中与已下载的模型对话无需联网，飞行模式（機内モード）下也可以。下载应用和模型，以及网页搜索或远程服务器等联网功能，需要网络。',
          },
          {
            q: '为什么我的Xperia发热或耗电快？',
            a: '生成文字会让芯片持续工作。请使用更小的模型，缩短每次使用时间，手机发热时取下厚保护壳，Android发出温度警告时暂停。',
          },
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/run-local-llm-on-xperia-japan-overview-hero-ar.webp',
    title: 'هل يستطيع هاتف Xperia تشغيل نموذج لغة محلي؟',
    dateModified: '2026-12-18',
    seoTitle: 'نموذج لغة محلي على Xperia (2026): ما يناسب ذاكرتك',
    metaDescription: 'تشغيل نموذج لغة محلي على Xperia: ذاكرة هواتف السلاسل 1 و5 و10، وملفات النماذج المناسبة من 6 إلى 16 GB، وإعداد PocketPal AI من Google Play.',
    publishDate: '2026-05-27',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    educationalLevel: 'Intermediate',
    audience: 'مستخدمو Xperia في اليابان الراغبون في تشغيل نماذج لغة محلية',
    parentArticle: '/power-local-llm/run-ai-on-tablet-ipad-android',
    siblingBites: ['best-local-llm-apps-japan-android', 'best-ollama-models-4gb-vram'],
    leadAnswerBlock: 'نعم. الذاكرة تحدد حجم النموذج: نحو 1–2B مع 6 GB، و4B مع 8 GB، و8–9B مع 12–16 GB. تطبيق PocketPal AI من Google Play بداية سهلة.',
    quickAnswerTop: {
      ar: {
        question: 'هل يستطيع هاتف Xperia تشغيل نموذج لغة محلي؟',
        answer: 'نعم. الذاكرة تحدد ما يمكن تحميله: هواتف Xperia 1 فيها 12 أو 16 GB، وXperia 5 V فيه 8 GB، وهواتف Xperia 10 فيها 6 أو 8 GB. يحمّل تطبيق PocketPal AI من Google Play ملفات النماذج على الهاتف دون صلاحيات root.',
        bullets: [
          '6 GB (10 VI، 10 V): ابدأ بنموذج 1–2B',
          '8 GB (10 VIII، 10 VII، 5 V): نموذج 4B',
          '12 أو 16 GB (1 VIII، 1 VII، 1 VI، 1 V): نماذج 8–9B',
          'إرشاد الذاكرة تقدير من PromptQuorum وليس قياسًا',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '6 GB (10 VI، 10 V): LFM2.5-1.2B-JP (0.73 GB)',
          '8 GB (10 VIII، 10 VII، 5 V): Qwen3.5 4B، نحو 3.0 GB',
          '12–16 GB (السلسلة 1): Llama-3-ELYZA-JP-8B أو Qwen3.5 9B',
          'يُثبَّت PocketPal AI من Google Play دون root',
        ],
      },
      body1: {
        title: 'الذاكرة والمعالج حسب طراز Xperia',
        content: [
          '<strong>الذاكرة تحدد النموذج الذي يمكن تحميله، أما المعالج فيؤثر أساسًا في سرعة الرد.</strong> بيانات الذاكرة والمعالج مأخوذة من [صفحة مقارنة مواصفات Xperia لدى Sony اليابان](https://www.sony.jp/xperia/xperia/compare/).',
          'تأتي هواتف Xperia 1 VIII و1 VII و1 VI و1 V بذاكرة 12 GB، وبعض التكوينات بذاكرة 16 GB (في نسخ SIM-free). راجع صفحة الطلب أو العلبة، لأن اسم الطراز وحده لا يبيّن أي نسخة لديك.',
          'يستخدم Android والتطبيقات الأخرى جزءًا من الذاكرة، فلا تكون كلها متاحة للنموذج. يوفر Xperia 10 VIII أيضًا ذاكرة افتراضية تصل إلى 6 GB تقتطع من التخزين؛ لا تحتسبها عند اختيار حجم النموذج.',
          'لمقارنة التطبيقات راجع [دليل تطبيقات نماذج اللغة على Android لليابان](/ar/prompt-bites/best-local-llm-apps-japan-android).',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يتسع Xperia بذاكرة 12 أو 16 GB لنماذج 8–9B، ويناسب هاتف 8 GB نماذج 4B، ويحسن أن يبدأ هاتف 6 GB بنماذج 1–2B.',
          },
          {
            type: 'plain-terms',
            text: 'نموذج اللغة المحلي نموذج ذكاء اصطناعي يعمل على معالج الهاتف نفسه. تحتاج إلى الإنترنت لتنزيل التطبيق والنموذج، أما الدردشة مع نموذج منزَّل فلا تحتاج إليه.',
          },
        ],
        columns: ['طراز Xperia', 'الذاكرة / المعالج', 'ابدأ بـ'],
        rows: [
          { 'طراز Xperia': 'Xperia 1 VIII', 'الذاكرة / المعالج': '12 أو 16 GB / Snapdragon 8 Elite Gen 5', 'ابدأ بـ': 'ELYZA 8B أو Qwen3.5 9B' },
          { 'طراز Xperia': 'Xperia 1 VII', 'الذاكرة / المعالج': '12 أو 16 GB / Snapdragon 8 Elite', 'ابدأ بـ': 'ELYZA 8B أو Qwen3.5 9B' },
          { 'طراز Xperia': 'Xperia 1 VI', 'الذاكرة / المعالج': '12 أو 16 GB / Snapdragon 8 Gen 3', 'ابدأ بـ': 'ELYZA 8B أو Qwen3.5 9B' },
          { 'طراز Xperia': 'Xperia 1 V', 'الذاكرة / المعالج': '12 أو 16 GB / Snapdragon 8 Gen 2', 'ابدأ بـ': 'ELYZA 8B أو Qwen3.5 9B' },
          { 'طراز Xperia': 'Xperia 5 V', 'الذاكرة / المعالج': '8 GB / Snapdragon 8 Gen 2', 'ابدأ بـ': 'Qwen3.5 4B' },
          { 'طراز Xperia': 'Xperia 10 VIII', 'الذاكرة / المعالج': '8 GB / Snapdragon 6 Gen 3', 'ابدأ بـ': 'Qwen3.5 4B' },
          { 'طراز Xperia': 'Xperia 10 VII', 'الذاكرة / المعالج': '8 GB / Snapdragon 6 Gen 3', 'ابدأ بـ': 'Qwen3.5 4B' },
          { 'طراز Xperia': 'Xperia 10 VI', 'الذاكرة / المعالج': '6 GB / Snapdragon 6 Gen 1', 'ابدأ بـ': 'LFM2.5-1.2B-JP' },
          { 'طراز Xperia': 'Xperia 10 V', 'الذاكرة / المعالج': '6 GB / Snapdragon 695', 'ابدأ بـ': 'LFM2.5-1.2B-JP' },
        ],
      },
      models: {
        title: 'أي ملف نموذج تنزّل',
        content: [
          '<strong>اختر حجم الملف أولًا: يجب أن يتسع النموذج في الذاكرة المتاحة، لا في التخزين فقط.</strong> الأحجام لملفات GGUF بدقة 4 بت (Q4) على Hugging Face، وعمود الذاكرة تقدير من PromptQuorum وليس قياسًا.',
          'ينشر المطورون LFM2.5-1.2B-JP وLlama-3-ELYZA-JP-8B بأنفسهم ([Liquid AI](https://huggingface.co/LiquidAI/LFM2.5-1.2B-JP-GGUF)، [ELYZA](https://huggingface.co/elyza/Llama-3-ELYZA-JP-8B-GGUF)). أما ملفات Qwen3.5 ([4B](https://huggingface.co/bartowski/Qwen_Qwen3.5-4B-GGUF), [9B](https://huggingface.co/bartowski/Qwen_Qwen3.5-9B-GGUF)) وRinna فهي تحويلات من المجتمع، فراجع بطاقة النموذج والترخيص قبل الاستخدام. يصف ناشر تحويل Rinna هذه النسخة بأنها تجريبية وقد تتوقف عن العمل مع إصدارات llama.cpp اللاحقة. كما أنها لا تتضمن قالب محادثة مدمجًا: يتوقع النموذج صيغته الخاصة ユーザー: / システム:، ومن دونها قد تكون الإجابات ضعيفة.',
          'Phi-4 نموذج بحجم 14B وملفه بدقة Q4 يبلغ 9.05 GB، ولذلك لا يناسب الهاتف؛ نسخته الأصغر هي [Phi-4-mini](https://huggingface.co/bartowski/microsoft_Phi-4-mini-instruct-GGUF) (2.49 GB). أما [TinyLlama 1.1B](https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF) (0.67 GB) فنموذج إنجليزي ولا يصلح للغة اليابانية.',
        ],
        columns: ['النموذج', 'الملف (Q4)', 'الذاكرة المطلوبة', 'ملاحظات'],
        rows: [
          { 'النموذج': 'LFM2.5-1.2B-JP', 'الملف (Q4)': '0.73 GB', 'الذاكرة المطلوبة': '6 GB', 'ملاحظات': 'ياباني؛ ترخيص LFM1.0' },
          { 'النموذج': 'Rinna 3.6B', 'الملف (Q4)': '2.1 GB', 'الذاكرة المطلوبة': '6–8 GB', 'ملاحظات': 'ياباني؛ MIT؛ من 2023' },
          { 'النموذج': 'Qwen3.5 4B', 'الملف (Q4)': '3.0 GB', 'الذاكرة المطلوبة': '6 GB ضيقة، 8 GB أفضل', 'ملاحظات': 'متعدد اللغات؛ Apache 2.0' },
          { 'النموذج': 'Llama-3-ELYZA-JP-8B', 'الملف (Q4)': '4.9 GB', 'الذاكرة المطلوبة': '8 GB ضيقة، 12 GB أفضل', 'ملاحظات': 'ياباني؛ ترخيص Llama 3' },
          { 'النموذج': 'Qwen3.5 9B', 'الملف (Q4)': '6.2 GB', 'الذاكرة المطلوبة': '12 GB أو أكثر', 'ملاحظات': 'متعدد اللغات؛ Apache 2.0' },
        ],
      },
      body2: {
        title: 'إعداد PocketPal AI في أربع خطوات',
        content: [
          '<strong>PocketPal AI تطبيق مفتوح المصدر (MIT) يشغّل نماذج GGUF على الهاتف ولا يحتاج إلى صلاحيات root.</strong> أحدث إصدار هو 1.25.1 بتاريخ 2 ديسمبر 2026 ([إصدارات GitHub](https://github.com/a-ghorbani/pocketpal-ai/releases)). يذكر وصف المتجر أن النماذج الصغيرة تحتاج إلى ذاكرة 6 GB أو أكثر.',
        ],
        items: [
          '1. ثبّت [PocketPal AI من Google Play](https://play.google.com/store/apps/details?id=com.pocketpalai&hl=ar). الدردشة مجانية، وتضيف عمليات شراء اختيارية داخل التطبيق ميزات أخرى.',
          '2. عبر Wi-Fi افتح قائمة النماذج ونزّل نموذجًا، أو أضف ملف GGUF من Hugging Face. اترك عدة GB خالية فوق حجم الملف.',
          '3. حمّل النموذج وابدأ الدردشة. إذا تعذر التحميل أو أُغلق التطبيق، فأغلق التطبيقات الأخرى أو اختر ملفًا أصغر.',
          '4. اكتب بلوحة المفاتيح اليابانية المعتادة لديك، مثل Gboard أو ATOK. جودة اللغة اليابانية في الرد تعتمد على النموذج لا على لوحة المفاتيح.',
        ],
      },
      alternatives: {
        content: [
          'خيارات أخرى: [Google AI Edge Gallery](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=ar) (ترخيص Apache 2.0، Android 12 أو أحدث، الإصدار 1.0.25 بتاريخ 17 ديسمبر 2026)، وتطبيق MLC Chat غير المتوفر على Google Play والذي يُثبَّت من [ملف APK المذكور في وثائق MLC](https://llm.mlc.ai/docs/deploy/android.html). لا يستطيع أيٌّ منهما تحميل ملفات GGUF الواردة في الجدول أعلاه، فلكلٍّ صيغة نماذج خاصة به. راجع [مراجعة MLC Chat](/ar/power-local-llm/mlc-chat-review) و[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review).',
        ],
        callouts: [
          { type: 'warning', text: '<strong>تنبيه بشأن MLC Chat:</strong> لم يصدر إصدار جديد من ملف APK التجريبي لنظام Android منذ 26 سبتمبر 2024، وقد يكون قديمًا. تحقق قبل الاعتماد عليه. تصفه MLC بأنه مبني لهاتف Samsung S23.' },
        ],
      },
      safety: {
        title: 'البطارية والحرارة والخصوصية والحدود',
        content: [
          '<strong>تشغيل نموذج على الهاتف يُجهد المعالج، فتنفد البطارية أسرع ويسخن الجهاز.</strong> توقف إذا أظهر Android تحذيرًا من الحرارة، وتجنب الجلسات الطويلة تحت الأغطية أو تحت الشمس المباشرة أو حين يكون الهاتف ساخنًا أصلًا بسبب الشحن.',
          'يقول مطور PocketPal إن المحادثات تبقى على الهاتف ما لم تُفعّل ميزة عبر الإنترنت مثل البحث على الويب أو خادم بعيد أو صوت نظام عبر الإنترنت. ومع ذلك يستخدم التطبيق الشبكة، مثلًا لتنزيل النماذج وعمليات الشراء وفحص التوافق عند التشغيل ([ملاحظة الخصوصية](https://github.com/a-ghorbani/pocketpal-ai#readme)). راجع إعدادات كل تطبيق وملاحظة الخصوصية قبل إدخال نص حساس.',
          'المعالجة على الهاتف تجنّبك إرسال نص طلباتك إلى مزوّد ذكاء اصطناعي سحابي. أما توافق استخدامك مع قانون حماية المعلومات الشخصية الياباني (APPI) فيتوقف على حالتك، وهذه ليست استشارة قانونية.',
          'تعرض [صفحة الذكاء الاصطناعي في Xperia لدى Sony](https://www.sony.jp/xperia/special/ai/) ميزات Xperia Intelligence (الكاميرا والشاشة والصوت) وذكاء Google الاصطناعي مثل Gemini الذي تذكر Sony أنه يتطلب اتصالًا بالإنترنت. ولا تصف الصفحة طريقة لتحميل نموذج من اختيارك.',
          'النماذج الصغيرة تخطئ ولا تعرف الأحداث الجارية ما لم يُفعَّل البحث عبر الإنترنت. تحقق من الإجابات المهمة.',
        ],
      },
      sources: {
        title: 'المصادر',
        items: [
          '[Sony اليابان: مقارنة مواصفات Xperia](https://www.sony.jp/xperia/xperia/compare/)',
          '[Sony اليابان: ميزات الذكاء الاصطناعي في Xperia](https://www.sony.jp/xperia/special/ai/)',
          '[PocketPal AI على GitHub](https://github.com/a-ghorbani/pocketpal-ai)',
          '[Google AI Edge Gallery على GitHub](https://github.com/google-ai-edge/gallery)',
          '[إصدارات ملف APK لتطبيق MLC Chat](https://github.com/mlc-ai/binary-mlc-llm-libs/releases)',
          '[أحجام ملفات Phi-4 GGUF على Hugging Face](https://huggingface.co/bartowski/phi-4-GGUF)',
          '[بطاقة نموذج Qwen3.5 4B](https://huggingface.co/Qwen/Qwen3.5-4B)',
          '[تحويل GGUF لنموذج Rinna 3.6B](https://huggingface.co/mmnga/rinna-japanese-gpt-neox-3.6b-instruction-ppo-gguf)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول نماذج اللغة على Xperia',
        faqs: [
          {
            q: 'ما أفضل هاتف Xperia لتشغيل نموذج لغة محلي؟',
            a: 'من حيث حجم النموذج، تمنحك هواتف السلسلة 1 بذاكرة 16 GB (1 VIII أو 1 VII أو 1 VI أو 1 V) أكبر هامش، ثم نسخ 12 GB. المعالج الأحدث يرد أسرع، لكنه لا يجعل نموذجًا أكبر يتسع. إذا كان لديك Xperia 1 بذاكرة 12 GB فلا حاجة لتغييره لمجرد تجربة النماذج المحلية.',
          },
          {
            q: 'هل يستطيع Xperia 10 VI أو 10 V تشغيل نموذج لغة محلي؟',
            a: 'نعم، بملفات صغيرة. ذاكرة كل منهما 6 GB، فابدأ بنموذج 1–2B مثل LFM2.5-1.2B-JP (0.73 GB). قد يُحمَّل نموذج 4B لكنه يترك ذاكرة قليلة وقد يُغلق التطبيق.',
          },
          {
            q: 'ماذا عن هواتف Xperia الأقدم؟',
            a: 'تنطبق قاعدة الذاكرة نفسها. تذكر Sony أن ذاكرة Xperia 1 IV هي 12 أو 16 GB، و5 IV و5 III هي 8 GB، و10 IV هي 6 GB. أما Xperia Ace III فذاكرته 4 GB، أقل من 6 GB التي يقترحها PocketPal. المعالجات الأقدم ترد ببطء أكبر.',
          },
          {
            q: 'كم من مساحة التخزين يحتاج النموذج؟',
            a: 'بحجم الملف تقريبًا: من 0.73 GB لنموذج LFM2.5-1.2B-JP إلى 6.2 GB لنموذج Qwen3.5 9B، إضافة إلى التطبيق. اترك هامشًا ونزّل عبر Wi-Fi.',
          },
          {
            q: 'هل يعمل دون إنترنت؟',
            a: 'الدردشة مع نموذج منزَّل في PocketPal AI تعمل دون اتصال، وكذلك في وضع الطيران (機内モード). أما تنزيل التطبيق والنماذج والميزات عبر الإنترنت مثل البحث على الويب أو الخادم البعيد فتحتاج إلى الإنترنت.',
          },
          {
            q: 'لماذا يسخن هاتفي Xperia أو تنفد بطاريته بسرعة؟',
            a: 'توليد النص يُبقي المعالج مشغولًا. استخدم نموذجًا أصغر، واجعل الجلسات قصيرة، وانزع الغطاء السميك إذا كان الهاتف دافئًا، وتوقف عند تحذير Android من الحرارة.',
          },
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/run-local-llm-on-xperia-japan-overview-hero-ko.webp',
    title: 'Xperia 스마트폰에서 로컬 LLM을 실행할 수 있습니까?',
    dateModified: '2026-12-19',
    seoTitle: 'Xperia 로컬 LLM(2026): RAM별로 쓸 수 있는 모델',
    metaDescription: 'Xperia에서 로컬 LLM 실행하기: 1·5·10 시리즈의 RAM 용량, 6~16 GB에 맞는 모델 파일, Google Play의 PocketPal AI 설정 방법을 안내합니다.',
    publishDate: '2026-05-27',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    educationalLevel: 'Intermediate',
    audience: '로컬 LLM을 실행하려는 일본의 Xperia 사용자',
    parentArticle: '/power-local-llm/run-ai-on-tablet-ipad-android',
    siblingBites: ['best-local-llm-apps-japan-android', 'best-ollama-models-4gb-vram'],
    leadAnswerBlock: '예. 모델 크기는 RAM이 정합니다. 6 GB는 약 1–2B, 8 GB는 4B, 12–16 GB는 8–9B입니다. Google Play의 PocketPal AI로 쉽게 시작할 수 있습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Xperia 스마트폰에서 로컬 LLM을 실행할 수 있습니까?',
        answer: '예. 무엇이 들어가는지는 RAM에 달려 있습니다. Xperia 1 시리즈는 12 또는 16 GB, 5 V는 8 GB, 10 시리즈는 6 또는 8 GB입니다. Google Play의 PocketPal AI는 root 없이 휴대전화에서 모델 파일을 불러옵니다.',
        bullets: [
          '6 GB(10 VI, 10 V): 1–2B 모델부터 시작합니다',
          '8 GB(10 VIII, 10 VII, 5 V): 4B 모델',
          '12 또는 16 GB(1 VIII, 1 VII, 1 VI, 1 V): 8–9B 모델',
          'RAM 기준은 PromptQuorum의 추정치이며 측정값이 아닙니다',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '6 GB(10 VI, 10 V): LFM2.5-1.2B-JP(0.73 GB)',
          '8 GB(10 VIII, 10 VII, 5 V): Qwen3.5 4B(약 3.0 GB)',
          '12–16 GB(1 시리즈): Llama-3-ELYZA-JP-8B 또는 Qwen3.5 9B',
          'PocketPal AI는 Google Play에서 설치하며 root가 필요 없습니다',
        ],
      },
      body1: {
        title: 'Xperia 모델별 RAM과 칩',
        content: [
          '<strong>어떤 모델이 들어가는지는 RAM이 정하고, 칩은 주로 응답 속도에 영향을 줍니다.</strong> RAM과 칩 정보는 [Sony Japan의 Xperia 사양 비교](https://www.sony.jp/xperia/xperia/compare/)를 기준으로 합니다.',
          'Xperia 1 VIII, 1 VII, 1 VI, 1 V는 12 GB이며 일부 구성은 16 GB입니다(SIM-free 모델). 모델명만으로는 알 수 없으므로 주문 페이지나 상자를 확인하십시오.',
          'Android와 다른 앱이 RAM의 일부를 사용하므로 전부를 모델에 쓸 수는 없습니다. Xperia 10 VIII는 저장 공간을 쓰는 가상 RAM(최대 6 GB)도 제공하지만, 모델 크기를 고를 때는 포함하지 마십시오.',
          '앱 비교는 [일본용 Android LLM 앱 가이드](/ko/prompt-bites/best-local-llm-apps-japan-android)를 참조하십시오.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'RAM이 12 또는 16 GB인 Xperia는 8–9B 모델을, 8 GB는 4B 모델을 담을 수 있으며, 6 GB는 1–2B 모델부터 시작하는 것이 좋습니다.',
          },
          {
            type: 'plain-terms',
            text: '로컬 LLM은 휴대전화의 자체 칩에서 실행되는 AI 모델입니다. 앱과 모델을 내려받을 때는 인터넷이 필요하지만, 내려받은 모델과 대화할 때는 필요하지 않습니다.',
          },
        ],
        columns: ['Xperia 모델', 'RAM / 칩', '시작 모델'],
        rows: [
          { 'Xperia 모델': 'Xperia 1 VIII', 'RAM / 칩': '12 또는 16 GB / Snapdragon 8 Elite Gen 5', '시작 모델': 'ELYZA 8B 또는 Qwen3.5 9B' },
          { 'Xperia 모델': 'Xperia 1 VII', 'RAM / 칩': '12 또는 16 GB / Snapdragon 8 Elite', '시작 모델': 'ELYZA 8B 또는 Qwen3.5 9B' },
          { 'Xperia 모델': 'Xperia 1 VI', 'RAM / 칩': '12 또는 16 GB / Snapdragon 8 Gen 3', '시작 모델': 'ELYZA 8B 또는 Qwen3.5 9B' },
          { 'Xperia 모델': 'Xperia 1 V', 'RAM / 칩': '12 또는 16 GB / Snapdragon 8 Gen 2', '시작 모델': 'ELYZA 8B 또는 Qwen3.5 9B' },
          { 'Xperia 모델': 'Xperia 5 V', 'RAM / 칩': '8 GB / Snapdragon 8 Gen 2', '시작 모델': 'Qwen3.5 4B' },
          { 'Xperia 모델': 'Xperia 10 VIII', 'RAM / 칩': '8 GB / Snapdragon 6 Gen 3', '시작 모델': 'Qwen3.5 4B' },
          { 'Xperia 모델': 'Xperia 10 VII', 'RAM / 칩': '8 GB / Snapdragon 6 Gen 3', '시작 모델': 'Qwen3.5 4B' },
          { 'Xperia 모델': 'Xperia 10 VI', 'RAM / 칩': '6 GB / Snapdragon 6 Gen 1', '시작 모델': 'LFM2.5-1.2B-JP' },
          { 'Xperia 모델': 'Xperia 10 V', 'RAM / 칩': '6 GB / Snapdragon 695', '시작 모델': 'LFM2.5-1.2B-JP' },
        ],
      },
      models: {
        title: '어떤 모델 파일을 받을 것인가',
        content: [
          '<strong>먼저 파일 크기로 고르십시오. 모델은 저장 공간뿐 아니라 여유 RAM에도 들어가야 합니다.</strong> 크기는 Hugging Face의 4비트(Q4) GGUF 파일 기준이며, RAM 열은 PromptQuorum의 추정치로 측정값이 아닙니다.',
          'LFM2.5-1.2B-JP와 Llama-3-ELYZA-JP-8B는 개발사가 배포합니다([Liquid AI](https://huggingface.co/LiquidAI/LFM2.5-1.2B-JP-GGUF), [ELYZA](https://huggingface.co/elyza/Llama-3-ELYZA-JP-8B-GGUF)). Qwen3.5([4B](https://huggingface.co/bartowski/Qwen_Qwen3.5-4B-GGUF), [9B](https://huggingface.co/bartowski/Qwen_Qwen3.5-9B-GGUF))와 Rinna 파일은 커뮤니티 변환본이므로 사용 전에 모델 카드와 라이선스를 확인하십시오. Rinna 변환본은 배포자가 시험판이라고 밝히며, 이후 llama.cpp 버전에서는 작동하지 않을 수 있습니다. 채팅 템플릿도 내장되어 있지 않습니다. 이 모델은 자체 ユーザー: / システム: 프롬프트 형식을 전제로 하므로, 이 형식이 아니면 답변 품질이 낮을 수 있습니다.',
          'Phi-4는 Q4 파일이 9.05 GB인 14B 모델이라 휴대전화에는 맞지 않습니다. 작은 버전은 [Phi-4-mini](https://huggingface.co/bartowski/microsoft_Phi-4-mini-instruct-GGUF)(2.49 GB)입니다. [TinyLlama 1.1B](https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF)(0.67 GB)는 영어 모델이라 일본어에는 적합하지 않습니다.',
        ],
        columns: ['모델', '파일(Q4)', '권장 RAM', '비고'],
        rows: [
          { '모델': 'LFM2.5-1.2B-JP', '파일(Q4)': '0.73 GB', '권장 RAM': '6 GB', '비고': '일본어 특화, LFM1.0 라이선스' },
          { '모델': 'Rinna 3.6B', '파일(Q4)': '2.1 GB', '권장 RAM': '6–8 GB', '비고': '일본어, MIT, 2023년 공개' },
          { '모델': 'Qwen3.5 4B', '파일(Q4)': '3.0 GB', '권장 RAM': '6 GB는 빠듯, 8 GB 권장', '비고': '다국어, Apache 2.0' },
          { '모델': 'Llama-3-ELYZA-JP-8B', '파일(Q4)': '4.9 GB', '권장 RAM': '8 GB는 빠듯, 12 GB 권장', '비고': '일본어 특화, Llama 3 라이선스' },
          { '모델': 'Qwen3.5 9B', '파일(Q4)': '6.2 GB', '권장 RAM': '12 GB 이상', '비고': '다국어, Apache 2.0' },
        ],
      },
      body2: {
        title: 'PocketPal AI 4단계 설정',
        content: [
          '<strong>PocketPal AI는 휴대전화에서 GGUF 모델을 실행하는 오픈 소스(MIT) 앱으로 root 권한이 필요 없습니다.</strong> 최신 버전은 2026년 12월 2일의 1.25.1입니다([GitHub 릴리스](https://github.com/a-ghorbani/pocketpal-ai/releases)). 스토어 설명에 따르면 작은 모델에도 RAM 6 GB 이상이 권장됩니다.',
        ],
        items: [
          '1. [Google Play에서 PocketPal AI](https://play.google.com/store/apps/details?id=com.pocketpalai&hl=ko)를 설치합니다. 채팅은 무료이며 선택형 인앱 구매로 기능이 추가됩니다.',
          '2. Wi-Fi에 연결한 뒤 모델 목록에서 내려받거나 Hugging Face의 GGUF 파일을 추가합니다. 파일 크기 외에 수 GB의 여유 공간을 남겨 두십시오.',
          '3. 모델을 불러와 대화를 시작합니다. 불러오지 못하거나 앱이 종료되면 다른 앱을 닫거나 더 작은 파일을 고르십시오.',
          '4. Gboard나 ATOK 같은 평소의 일본어 키보드로 입력합니다. 답변의 일본어 품질은 키보드가 아니라 모델에 달려 있습니다.',
        ],
      },
      alternatives: {
        content: [
          '다른 선택지: [Google AI Edge Gallery](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=ko)(Apache 2.0, Android 12 이상, 2026년 12월 17일의 1.0.25)와, Google Play에 없고 [MLC 문서의 APK](https://llm.mlc.ai/docs/deploy/android.html)로 설치하는 MLC Chat이 있습니다. 두 앱 모두 위 표의 GGUF 파일은 불러올 수 없으며 자체 모델 형식을 사용합니다. [MLC Chat 리뷰](/ko/power-local-llm/mlc-chat-review)와 [PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review)를 참조하십시오.',
        ],
        callouts: [
          { type: 'warning', text: '<strong>MLC Chat 주의:</strong> Android 데모 APK는 2024년 9월 26일 이후 새 릴리스가 없어 오래된 버전일 수 있습니다. 의존하기 전에 확인하십시오. MLC는 이 APK가 Samsung S23용으로 빌드되었다고 설명합니다.' },
        ],
      },
      safety: {
        title: '배터리, 발열, 개인정보와 한계',
        content: [
          '<strong>휴대전화에서 모델을 실행하면 칩에 큰 부하가 걸려 배터리가 빨리 닳고 기기가 따뜻해집니다.</strong> Android가 온도 경고를 표시하면 중단하고, 이불 속이나 직사광선 아래, 충전으로 이미 뜨거운 상태에서는 오래 실행하지 마십시오.',
          'PocketPal 개발자는 웹 검색, 원격 서버, 온라인 시스템 음성 같은 온라인 기능을 켜지 않는 한 대화가 휴대전화에 남는다고 밝힙니다. 다만 모델 다운로드, 구매, 실행 시 호환성 확인 등에는 앱이 네트워크를 사용합니다([개인정보 안내](https://github.com/a-ghorbani/pocketpal-ai#readme)). 민감한 내용을 입력하기 전에 각 앱의 설정과 안내를 확인하십시오.',
          '휴대전화에서 처리하면 프롬프트 내용을 클라우드 AI 사업자에게 보내지 않아도 됩니다. 일본 개인정보 보호법(APPI)을 충족하는지는 상황에 따라 다르며, 이는 법률 자문이 아닙니다.',
          'Sony의 [Xperia AI 소개 페이지](https://www.sony.jp/xperia/special/ai/)는 Xperia Intelligence(카메라, 화질, 음질)와 Gemini 같은 Google AI를 소개하며, Gemini에는 인터넷 연결이 필요하다고 안내합니다. 원하는 모델을 직접 불러오는 방법은 설명하지 않습니다.',
          '작은 모델은 틀릴 수 있고, 온라인 검색을 켜지 않으면 최신 사건을 알지 못합니다. 중요한 답변은 확인하십시오.',
        ],
      },
      sources: {
        title: '출처',
        items: [
          '[Sony Japan: Xperia 사양 비교](https://www.sony.jp/xperia/xperia/compare/)',
          '[Sony Japan: Xperia AI 기능](https://www.sony.jp/xperia/special/ai/)',
          '[GitHub의 PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
          '[GitHub의 Google AI Edge Gallery](https://github.com/google-ai-edge/gallery)',
          '[MLC Chat APK 릴리스](https://github.com/mlc-ai/binary-mlc-llm-libs/releases)',
          '[Hugging Face의 Phi-4 GGUF 파일 크기](https://huggingface.co/bartowski/phi-4-GGUF)',
          '[Qwen3.5 4B 모델 카드](https://huggingface.co/Qwen/Qwen3.5-4B)',
          '[Rinna 3.6B GGUF 변환본](https://huggingface.co/mmnga/rinna-japanese-gpt-neox-3.6b-instruction-ppo-gguf)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Xperia LLM에 대한 자주 묻는 질문',
        faqs: [
          {
            q: '로컬 LLM에 가장 좋은 Xperia는 무엇입니까?',
            a: '모델 크기 기준으로는 RAM 16 GB인 1 시리즈(1 VIII, 1 VII, 1 VI, 1 V)가 가장 여유 있고, 그다음이 12 GB 버전입니다. 새 칩은 답변이 빠르지만 더 큰 모델이 들어가게 하지는 않습니다. 이미 12 GB Xperia 1이 있다면 로컬 모델을 시험하려고 교체할 필요는 없습니다.',
          },
          {
            q: 'Xperia 10 VI나 10 V에서 로컬 LLM을 실행할 수 있습니까?',
            a: '작은 파일이면 가능합니다. 둘 다 RAM 6 GB이므로 LFM2.5-1.2B-JP(0.73 GB) 같은 1–2B 모델부터 시작하십시오. 4B 모델은 불러와질 수 있지만 여유 메모리가 적어 앱이 종료될 수 있습니다.',
          },
          {
            q: '더 오래된 Xperia는 어떻습니까?',
            a: '같은 RAM 기준이 적용됩니다. Sony 사양상 Xperia 1 IV는 12 또는 16 GB, 5 IV와 5 III는 8 GB, 10 IV는 6 GB입니다. Xperia Ace III는 4 GB로 PocketPal이 권장하는 6 GB에 못 미칩니다. 오래된 칩은 답변이 느립니다.',
          },
          {
            q: '모델에는 저장 공간이 얼마나 필요합니까?',
            a: '대략 파일 크기만큼입니다. LFM2.5-1.2B-JP는 0.73 GB, Qwen3.5 9B는 6.2 GB이며 앱 용량이 더해집니다. 여유를 두고 Wi-Fi로 내려받으십시오.',
          },
          {
            q: '오프라인에서 작동합니까?',
            a: 'PocketPal AI에서 내려받은 모델과의 대화는 비행기 모드(機内モード)에서도 작동합니다. 앱과 모델 다운로드, 웹 검색이나 원격 서버 같은 온라인 기능에는 인터넷이 필요합니다.',
          },
          {
            q: 'Xperia가 뜨거워지거나 배터리가 빨리 닳는 이유는 무엇입니까?',
            a: '텍스트 생성이 칩을 계속 사용하기 때문입니다. 더 작은 모델을 쓰고, 짧게 나눠 사용하고, 뜨거우면 두꺼운 케이스를 벗기며, Android 온도 경고가 뜨면 잠시 멈추십시오.',
          },
          {
            q: '휴대전화에 이미 저장한 GGUF 파일을 불러올 수 있습니까?',
            a: '예. [PocketPal 공식 안내](https://github.com/a-ghorbani/pocketpal-ai#readme)(2026년 12월 19일 확인)에 따르면 메뉴(☰)의 Models에서 +를 눌러 Hugging Face뿐 아니라 휴대전화 저장 공간의 파일도 추가할 수 있습니다. 파일을 받은 곳의 라이선스를 확인하고 여유 RAM에 들어가는 크기를 고르십시오.',
          },
          {
            q: 'PocketPal AI는 Snapdragon의 GPU나 NPU를 사용합니까?',
            a: '[개발자 안내](https://github.com/a-ghorbani/pocketpal-ai#readme)(2026년 12월 19일 확인)에 따르면 Android에서는 CPU 외에 Adreno GPU(OpenCL)와 Qualcomm Hexagon NPU 경로를 지원하며, 사용할 수 없으면 다른 방식으로 대체합니다. 어떤 Xperia와 모델 조합에서 작동하는지는 밝히지 않으므로 앱의 벤치마크 기능으로 실제 속도를 확인하십시오.',
          },
        ],
      },
    },
  },
}
