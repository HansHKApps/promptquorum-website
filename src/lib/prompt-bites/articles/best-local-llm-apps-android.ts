import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'
import { formatDisplayDate } from '@/lib/formatDisplayDate'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    title: 'Which Local LLM App Should You Install on Android?',
    seoTitle: 'Which Local LLM App to Install on Android: 3 Quick Picks',
    metaDescription: 'Quick answer: start with PocketPal AI. Termux + Ollama is for the command line; MLC Chat is an APK with no app update since 2024. Setup, RAM, updates.',
    heroImage: '/images/best-local-llm-apps-android-app-comparison-hero-en.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-26',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    originalSource: 'none',
    nugget: 'none-found',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Beginner',
    audience: 'Android users running LLMs on their phone',
    parentArticle: '/power-local-llm/best-local-llm-apps-android',
    siblingBites: ['best-frontend-for-ollama', 'jan-vs-lm-studio'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'What is the best local LLM app for Android in 2026?',
        answer: `For most people, PocketPal AI is the place to start: it is free on Google Play, runs GGUF models on the phone and works offline once a model is downloaded. Termux + Ollama is for developers who want Ollama commands on the phone. MLC Chat installs from an APK, not from Google Play, and the app has had no update since ${formatDisplayDate('2024-09-26', 'en')}.`,
        bullets: [
          'PocketPal AI: install from Google Play, add GGUF models from Hugging Face',
          'Termux + Ollama: Ollama commands in a terminal, the most setup',
          `MLC Chat: APK install, no app update since ${formatDisplayDate('2024-09-26', 'en')}; check before relying on it`,
        ],
        updatedDate: '2026-12-26',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        callouts: [
          { type: 'warning', text: `⚠️ MLC Chat has had no app update since ${formatDisplayDate('2024-09-26', 'en')}. It may be unmaintained, so check before you rely on it. The MLC LLM engine behind it is still developed.` },
        ],
        items: [
          `PocketPal AI is free and MIT-licensed, installs from Google Play and runs GGUF models offline. Last update: ${formatDisplayDate('2026-12-22', 'en')}.`,
          `Termux + Ollama gives you the Ollama command line on the phone. The Termux <code>ollama</code> package was last updated ${formatDisplayDate('2026-12-25', 'en')}.`,
          `MLC Chat comes as an APK from MLC's own GitHub releases; its documentation names no Play Store listing. Last app update: ${formatDisplayDate('2024-09-26', 'en')}.`,
          'RAM rule of thumb: models up to about 1.7B below 6 GB of phone RAM, 3B from 6 GB, 7B from 8 GB.',
        ],
      },
      body1: {
        title: 'The Three Options',
        content: [
          '<strong>Looking for the technical deep-dive?</strong> For all 6 apps compared from their documentation, chipset notes and Android background limits, see our <a href="/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">in-depth Android local-LLM technical guide</a>. This page gives the quick "which app to install" answer.',
          '**Three practical ways to run a local LLM on Android are PocketPal AI, Termux with Ollama, and MLC Chat.** After the model download, chat runs on the phone with no API key and no internet connection.',
          `<a href="https://github.com/a-ghorbani/pocketpal-ai" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">PocketPal AI</a> is an open-source (MIT) app by the developer a-ghorbani, not a Hugging Face product. It runs GGUF models with llama.cpp, lists GPU (OpenCL on Adreno) and Qualcomm Hexagon NPU paths on Android, and adds models from Hugging Face or local storage. An optional one-time PocketPal Plus purchase adds hands-free voice and a local API server. Web search or a remote server, if you turn them on, send data off the phone. Last update: ${formatDisplayDate('2026-12-22', 'en')}.`,
          `<a href="https://github.com/termux/termux-app" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Termux</a> is a terminal app. Its maintainers recommend F-Droid or GitHub, because the Google Play build is experimental and has missing features. The Termux <code>ollama</code> package is built with a Vulkan backend; whether it uses your phone's GPU depends on chip and driver, and PromptQuorum has not tested that. Last Termux update: ${formatDisplayDate('2026-12-25', 'en')}.`,
          `MLC Chat is built by the MLC AI team. The <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">MLC LLM Android docs</a> offer a demo APK and say it is built for the Samsung S23 (Snapdragon 8 Gen 2). The app was last updated ${formatDisplayDate('2024-09-26', 'en')}.`,
        ],
        columns: ['App', 'Setup Effort', 'Model Flexibility', 'Last Update'],
        rows: [
          { 'App': 'PocketPal AI', 'Setup Effort': 'Easy (Google Play)', 'Model Flexibility': 'GGUF from Hugging Face', 'Last Update': `${formatDisplayDate('2026-12-22', 'en')}` },
          { 'App': 'Termux + Ollama', 'Setup Effort': 'Advanced (CLI)', 'Model Flexibility': 'Ollama library', 'Last Update': `${formatDisplayDate('2026-12-25', 'en')}` },
          { 'App': 'MLC Chat', 'Setup Effort': 'Medium (APK install)', 'Model Flexibility': 'Models built into the app', 'Last Update': `${formatDisplayDate('2024-09-26', 'en')}` },
        ],
        image: '/images/best-local-llm-apps-android-app-comparison-hero-en.webp',
        imageCaption: 'Best Local LLM Apps for Android: setup effort and model flexibility',
      },
      body2: {
        title: 'Which to Install First',
        content: [
          `**Start with PocketPal AI if this is your first setup.** Move to Termux + Ollama if you want commands, scripts or a local API. Choose MLC Chat only if you accept a sideloaded APK and an app that has not been updated since ${formatDisplayDate('2024-09-26', 'en')}.`,
          '**Pick the model by your phone\'s RAM.** As a rule of thumb, use models up to about 1.7B below 6 GB RAM, 3B models from 6 GB and 7B models from 8 GB. Ollama download sizes: qwen3:0.6b 0.52 GB, gemma3:1b 0.81 GB, llama3.2:1b 1.32 GB, qwen3:1.7b 1.36 GB, llama3.2:3b 2.02 GB.',
          'Speed depends on the chip, the app and the model size, and long sessions drain the battery and warm the phone.',
          'Want the technical deep-dive: chipset notes (Snapdragon, MediaTek, Tensor), Android background limits and model-size tiers? See our <a href="/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">in-depth Android local-LLM technical guide</a>.',
          'For Japan-specific app options with Xperia and AQUOS device support, see our <a href="/prompt-bites/best-local-llm-apps-japan-android" class="text-primary hover:underline">best Android LLM apps for Japan guide</a>.',
          `Two more free, open-source options: <a href="https://github.com/google-ai-edge/gallery" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Google AI Edge Gallery</a> is Google's experimental beta for Android 12 and up, with its own model list and custom model loading (last update ${formatDisplayDate('2026-12-18', 'en')}). <a href="https://github.com/shubham0204/SmolChat-Android" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">SmolChat</a> runs GGUF models on the device (last update ${formatDisplayDate('2026-12-23', 'en')}). PromptQuorum has not tested SmolChat for this page.`,
        ],
        image: '/images/best-local-llm-apps-android-battery-ram-hero-en.webp',
        imageCaption: 'RAM by model size: what an Android phone needs',
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Android LLM Apps',
        faqs: [
          {
            q: 'Does MLC Chat work on all Android phones?',
            a: `Not necessarily. The <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">MLC LLM Android docs</a> say the demo APK is built for the Samsung S23 (Snapdragon 8 Gen 2), and that it needs a physical phone with a mobile GPU. They name no other tested phones. They also note slow first responses on Adreno GPUs with model names ending in _1. The app was last updated ${formatDisplayDate('2024-09-26', 'en')}.`,
          },
          {
            q: 'Can I use Pocketpal AI without a Hugging Face account?',
            a: 'Yes. Pocketpal AI can download GGUF models from public Hugging Face repositories without an account. A Hugging Face account is only needed for private or gated model repositories.',
          },
          {
            q: 'How do I install Ollama on Android via Termux?',
            a: 'Install Termux from F-Droid or GitHub (the Google Play build is experimental). Run <code>pkg update && pkg install ollama</code>, start the server with <code>ollama serve &</code>, then run <code>ollama run llama3.2:1b</code>. Larger models need more RAM. The package is built with a Vulkan backend, but GPU use depends on your phone.',
          },
          {
            q: 'Which Android LLM app is best for beginners?',
            a: 'In our view, PocketPal AI is the easiest to start with. It installs from Google Play, lists models to download inside the app and needs no command line. For other chat interfaces see the <a href="/prompt-bites/best-frontend-for-ollama" class="text-primary hover:underline">best Ollama frontend guide</a>.',
          },
          {
            q: 'What models does MLC Chat support on Android?',
            a: 'The project\'s current Android build configuration lists Phi-3.5 mini, Qwen3 0.6B and 1.7B, Gemma 2 2B, Llama 3.2 3B and Mistral 7B. The demo APK from 2024 can show a different list. Adding other models means building the app yourself.',
          },
          {
            q: 'Can I load any GGUF model in PocketPal AI?',
            a: 'You can add GGUF files from Hugging Face or local storage, including gated repositories with your access token. A model must still fit in your phone\'s RAM and be supported by llama.cpp; on midrange phones start with Q4_K_M or smaller.',
          },
          {
            q: 'Can I run uncensored local LLMs on Android?',
            a: 'Apps that load your own GGUF files, such as PocketPal AI, SmolChat or Termux + Ollama, let you choose the model. How a model answers depends mainly on the model you pick. Read its license and use rules first.',
          },
          {
            q: 'Is there an official Ollama app for Android?',
            a: 'No. The download page at <a href="https://ollama.com/download" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">ollama.com/download</a> lists macOS, Linux and Windows. On Android you can use the Termux <code>ollama</code> package or another app such as PocketPal AI.',
          },
          {
            q: 'Is there LM Studio for Android?',
            a: 'No. LM Studio\'s mobile app, Locally, is for iPhone and iPad (<a href="https://lmstudio.ai/blog/locally-lm-link" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">lmstudio.ai</a>). On Android, use a phone app such as PocketPal AI to run models on the device.',
          },
          {
            q: 'Where do I get the APK for a local LLM app?',
            a: 'PocketPal AI is on Google Play, with an APK on its GitHub releases. Google AI Edge Gallery is on Google Play, with an APK on GitHub. MLC Chat is an APK from the mlc-ai GitHub releases. Download APKs only from the project\'s own pages.',
          },
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    title: 'Welche lokale LLM-App sollten Sie auf Android installieren?',
    seoTitle: 'Lokale LLM-App für Android: Welche zuerst installieren?',
    metaDescription: 'Kurz gesagt: Starten Sie mit PocketPal AI. Termux + Ollama ist für die Kommandozeile, MLC Chat ein APK ohne Update seit 2024. Setup, RAM und Aktualität.',
    heroImage: '/images/best-local-llm-apps-android-app-comparison-hero-de.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-26',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    quickAnswerTop: {
      de: {
        question: 'Die besten lokalen LLM-Apps für Android?',
        answer: `Für die meisten ist PocketPal AI der richtige Einstieg: kostenlos bei Google Play, führt GGUF-Modelle auf dem Handy aus und läuft nach dem Modell-Download offline. Termux + Ollama ist für Entwickler, die Ollama-Befehle auf dem Handy wollen. MLC Chat wird als APK installiert, nicht über Google Play, und die App hat seit dem ${formatDisplayDate('2024-09-26', 'de')} kein Update erhalten.`,
        bullets: [
          'PocketPal AI: aus Google Play installieren, GGUF-Modelle von Hugging Face laden',
          'Termux + Ollama: Ollama-Befehle im Terminal, höchster Einrichtungsaufwand',
          `MLC Chat: APK-Installation, seit dem ${formatDisplayDate('2024-09-26', 'de')} kein App-Update; vorher prüfen`,
        ],
        updatedDate: '2026-12-26',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        callouts: [
          { type: 'warning', text: `⚠️ MLC Chat hat seit dem ${formatDisplayDate('2024-09-26', 'de')} kein App-Update erhalten. Die App wird möglicherweise nicht mehr gepflegt; prüfen Sie das, bevor Sie sich darauf verlassen. Die zugrunde liegende Engine MLC LLM wird weiterentwickelt.` },
        ],
        items: [
          `PocketPal AI ist kostenlos, MIT-lizenziert, kommt aus Google Play und führt GGUF-Modelle offline aus. Letztes Update: ${formatDisplayDate('2026-12-22', 'de')}.`,
          `Termux + Ollama bringt die Ollama-Kommandozeile aufs Handy. Das Termux-Paket <code>ollama</code> wurde zuletzt am ${formatDisplayDate('2026-12-25', 'de')} aktualisiert.`,
          `MLC Chat gibt es als APK aus den GitHub-Releases von MLC; die Dokumentation nennt keinen Play-Store-Eintrag. Letztes App-Update: ${formatDisplayDate('2024-09-26', 'de')}.`,
          'Faustregel RAM: Modelle bis etwa 1.7B unter 6 GB Handy-RAM, 3B ab 6 GB, 7B ab 8 GB.',
        ],
      },
      body1: {
        title: 'Die drei Optionen',
        content: [
          '<strong>Technischen Tiefen-Dive gesucht?</strong> Alle 6 Android-LLM-Apps im Vergleich nach ihrer Dokumentation, mit Chipsatz-Hinweisen und Android-Hintergrundlimits: <a href="/de/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">ausführlicher technischer Android-LLM-Leitfaden</a>. Diese Seite liefert die schnelle Installationsempfehlung.',
          '**Drei praktische Wege für ein lokales LLM auf Android sind PocketPal AI, Termux mit Ollama und MLC Chat.** Nach dem Modell-Download läuft der Chat auf dem Handy ohne API-Key und ohne Internet.',
          `<a href="https://github.com/a-ghorbani/pocketpal-ai" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">PocketPal AI</a> ist eine Open-Source-App (MIT) des Entwicklers a-ghorbani, kein Produkt von Hugging Face. Sie führt GGUF-Modelle mit llama.cpp aus, nennt für Android GPU- (OpenCL auf Adreno) und Qualcomm-Hexagon-NPU-Pfade und lädt Modelle von Hugging Face oder aus dem Speicher. Ein optionaler Einmalkauf, PocketPal Plus, ergänzt freihändige Sprache und einen lokalen API-Server. Websuche oder ein entfernter Server senden, wenn Sie sie aktivieren, Daten vom Handy weg. Letztes Update: ${formatDisplayDate('2026-12-22', 'de')}.`,
          `<a href="https://github.com/termux/termux-app" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Termux</a> ist eine Terminal-App. Die Maintainer empfehlen F-Droid oder GitHub, weil die Google-Play-Version experimentell ist und Funktionen fehlen. Das Termux-Paket <code>ollama</code> wird mit Vulkan-Backend gebaut; ob es die GPU Ihres Handys nutzt, hängt von Chip und Treiber ab, und PromptQuorum hat das nicht getestet. Letztes Termux-Update: ${formatDisplayDate('2026-12-25', 'de')}.`,
          `MLC Chat stammt vom MLC-AI-Team. Die <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">MLC-LLM-Android-Dokumentation</a> bietet eine Demo-APK und gibt an, dass sie für das Samsung S23 (Snapdragon 8 Gen 2) gebaut ist. Letztes App-Update: ${formatDisplayDate('2024-09-26', 'de')}.`,
        ],
        columns: ['App', 'Einrichtungsaufwand', 'Modellflexibilität', 'Letztes Update'],
        rows: [
          { 'App': 'PocketPal AI', 'Einrichtungsaufwand': 'Einfach (Google Play)', 'Modellflexibilität': 'GGUF von Hugging Face', 'Letztes Update': `${formatDisplayDate('2026-12-22', 'de')}` },
          { 'App': 'Termux + Ollama', 'Einrichtungsaufwand': 'Fortgeschritten (CLI)', 'Modellflexibilität': 'Ollama-Bibliothek', 'Letztes Update': `${formatDisplayDate('2026-12-25', 'de')}` },
          { 'App': 'MLC Chat', 'Einrichtungsaufwand': 'Mittel (APK-Installation)', 'Modellflexibilität': 'In die App eingebaute Modelle', 'Letztes Update': `${formatDisplayDate('2024-09-26', 'de')}` },
        ],
        image: '/images/best-local-llm-apps-android-app-comparison-hero-de.webp',
        imageCaption: 'Lokale LLM-Apps für Android: Einrichtungsaufwand und Modellflexibilität',
      },
      body2: {
        title: 'Welche App zuerst installieren',
        content: [
          `**Beginnen Sie mit PocketPal AI, wenn es Ihr erstes Setup ist.** Wechseln Sie zu Termux + Ollama, wenn Sie Befehle, Skripte oder eine lokale API wollen. MLC Chat nur, wenn Sie eine per Sideloading installierte APK und eine App ohne Update seit dem ${formatDisplayDate('2024-09-26', 'de')} akzeptieren.`,
          '**Wählen Sie das Modell nach dem RAM Ihres Handys.** Faustregel: Modelle bis etwa 1.7B unter 6 GB RAM, 3B ab 6 GB, 7B ab 8 GB. Ollama-Downloadgrößen: qwen3:0.6b 0,52 GB, gemma3:1b 0,81 GB, llama3.2:1b 1,32 GB, qwen3:1.7b 1,36 GB, llama3.2:3b 2,02 GB.',
          'Die Geschwindigkeit hängt von Chip, App und Modellgröße ab; lange Sitzungen kosten Akku und erwärmen das Handy.',
          'Chipsatz-Hinweise (Snapdragon, MediaTek, Tensor), Android-Hintergrundlimits und Modellgrößen gewünscht? Dann der <a href="/de/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">technische Android-LLM-Tiefen-Leitfaden</a>.',
          'Für Japan-spezifische App-Optionen mit Xperia- und AQUOS-Geräteunterstützung, lesen Sie unseren <a href="/de/prompt-bites/best-local-llm-apps-japan-android" class="text-primary hover:underline">Leitfaden für die besten Android-LLM-Apps in Japan</a>.',
          `Zwei weitere kostenlose Open-Source-Optionen: <a href="https://github.com/google-ai-edge/gallery" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Google AI Edge Gallery</a> ist Googles experimentelle Beta für Android ab Version 12, mit eigener Modellliste und eigenem Modellimport (letztes Update ${formatDisplayDate('2026-12-18', 'de')}). <a href="https://github.com/shubham0204/SmolChat-Android" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">SmolChat</a> führt GGUF-Modelle auf dem Gerät aus (letztes Update ${formatDisplayDate('2026-12-23', 'de')}). PromptQuorum hat SmolChat für diese Seite nicht getestet.`,
        ],
        image: '/images/best-local-llm-apps-android-battery-ram-hero-de.webp',
        imageCaption: 'RAM nach Modellgröße: was ein Android-Handy braucht',
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zu Android-LLM-Apps',
        faqs: [
          {
            q: 'Funktioniert MLC Chat auf allen Android-Handys?',
            a: `Nicht unbedingt. Laut der <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">MLC-LLM-Android-Dokumentation</a> ist die Demo-APK für das Samsung S23 (Snapdragon 8 Gen 2) gebaut und braucht ein echtes Handy mit mobiler GPU; weitere getestete Geräte werden nicht genannt. Die Dokumentation weist zudem auf lange erste Antwortzeiten auf Adreno-GPUs bei Modellnamen auf _1 hin. Letztes App-Update: ${formatDisplayDate('2024-09-26', 'de')}.`,
          },
          {
            q: 'Kann ich Pocketpal AI ohne Hugging-Face-Konto verwenden?',
            a: 'Ja. Pocketpal AI kann GGUF-Modelle aus öffentlichen Hugging-Face-Repositories ohne Konto herunterladen. Ein Hugging-Face-Konto wird nur für private oder zugangsbeschränkte Modell-Repositories benötigt.',
          },
          {
            q: 'Wie installiere ich Ollama auf Android über Termux?',
            a: 'Installieren Sie Termux von F-Droid oder GitHub (die Google-Play-Version ist experimentell). Führen Sie <code>pkg update && pkg install ollama</code> aus, starten Sie den Server mit <code>ollama serve &</code> und dann <code>ollama run llama3.2:1b</code>. Größere Modelle brauchen mehr RAM. Das Paket hat ein Vulkan-Backend, die GPU-Nutzung hängt aber vom Handy ab.',
          },
          {
            q: 'Welche Android-LLM-App eignet sich am besten für Einsteiger?',
            a: 'Unserer Einschätzung nach ist PocketPal AI am einfachsten für den Einstieg. Die App kommt aus Google Play, bietet Modelle zum Download direkt in der App und braucht kein Terminal. Weitere Chat-Oberflächen zeigt der <a href="/de/prompt-bites/best-frontend-for-ollama" class="text-primary hover:underline">Leitfaden zu den besten Ollama-Frontends</a>.',
          },
          {
            q: 'Welche Modelle unterstützt MLC Chat auf Android?',
            a: 'Die aktuelle Android-Build-Konfiguration des Projekts nennt Phi-3.5 mini, Qwen3 0.6B und 1.7B, Gemma 2 2B, Llama 3.2 3B und Mistral 7B. Die Demo-APK von 2024 kann eine andere Liste zeigen. Andere Modelle erfordern, die App selbst zu bauen.',
          },
          {
            q: 'Kann ich in PocketPal AI jedes GGUF-Modell laden?',
            a: 'Sie können GGUF-Dateien von Hugging Face oder aus dem Speicher hinzufügen, mit Zugriffstoken auch aus zugangsbeschränkten Repositories. Das Modell muss aber ins RAM passen und von llama.cpp unterstützt werden; auf Mittelklasse-Handys mit Q4_K_M oder kleiner beginnen.',
          },
          {
            q: 'Kann ich unzensierte lokale LLMs auf Android ausführen?',
            a: 'Apps, die eigene GGUF-Dateien laden, etwa PocketPal AI, SmolChat oder Termux + Ollama, lassen Sie das Modell wählen. Wie ein Modell antwortet, hängt vor allem vom gewählten Modell ab. Lesen Sie vorher Lizenz und Nutzungsregeln.',
          },
          {
            q: 'Gibt es eine offizielle Ollama-App für Android?',
            a: 'Nein. Die Download-Seite <a href="https://ollama.com/download" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">ollama.com/download</a> nennt macOS, Linux und Windows. Auf Android nutzen Sie das Termux-Paket <code>ollama</code> oder eine App wie PocketPal AI.',
          },
          {
            q: 'Gibt es LM Studio für Android?',
            a: 'Nein. LM Studios Mobil-App Locally ist für iPhone und iPad (<a href="https://lmstudio.ai/blog/locally-lm-link" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">lmstudio.ai</a>). Auf Android führen Sie Modelle mit einer Handy-App wie PocketPal AI auf dem Gerät aus.',
          },
          {
            q: 'Wo bekomme ich die APK für eine lokale LLM-App?',
            a: 'PocketPal AI gibt es bei Google Play und als APK in den GitHub-Releases. Google AI Edge Gallery gibt es bei Google Play und als APK auf GitHub. MLC Chat ist eine APK aus den GitHub-Releases von mlc-ai. Laden Sie APKs nur von den Projektseiten.',
          },
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    title: 'Quelle appli LLM locale installer sur Android ?',
    seoTitle: 'Appli LLM locale sur Android : laquelle installer ?',
    metaDescription: 'Réponse courte : commencez par PocketPal AI. Termux + Ollama pour la console ; MLC Chat, un APK sans mise à jour depuis 2024. Installation et RAM.',
    heroImage: '/images/best-local-llm-apps-android-app-comparison-hero-fr.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-26',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    quickAnswerTop: {
      fr: {
        question: 'Meilleures applications LLM locales pour Android ?',
        answer: `Pour la plupart des gens, PocketPal AI est le bon point de départ : gratuite sur Google Play, elle exécute des modèles GGUF sur le téléphone et fonctionne hors ligne une fois le modèle téléchargé. Termux + Ollama s'adresse aux développeurs qui veulent les commandes Ollama sur leur téléphone. MLC Chat s'installe par APK, pas depuis Google Play, et l'application n'a reçu aucune mise à jour depuis le ${formatDisplayDate('2024-09-26', 'fr')}.`,
        bullets: [
          'PocketPal AI : installation depuis Google Play, modèles GGUF de Hugging Face',
          'Termux + Ollama : commandes Ollama dans un terminal, la configuration la plus lourde',
          `MLC Chat : installation par APK, sans mise à jour depuis le ${formatDisplayDate('2024-09-26', 'fr')} ; à vérifier`,
        ],
        updatedDate: '2026-12-26',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        callouts: [
          { type: 'warning', text: `⚠️ MLC Chat n'a reçu aucune mise à jour de l'application depuis le ${formatDisplayDate('2024-09-26', 'fr')}. Elle n'est peut-être plus maintenue : vérifiez avant de vous y fier. Le moteur MLC LLM reste développé.` },
        ],
        items: [
          `PocketPal AI est gratuite, sous licence MIT, disponible sur Google Play et exécute des modèles GGUF hors ligne. Dernière mise à jour : ${formatDisplayDate('2026-12-22', 'fr')}.`,
          `Termux + Ollama apporte la ligne de commande Ollama sur le téléphone. Le paquet Termux <code>ollama</code> a été mis à jour le ${formatDisplayDate('2026-12-25', 'fr')}.`,
          `MLC Chat se distribue en APK via les releases GitHub de MLC ; sa documentation ne mentionne aucune fiche Play Store. Dernière mise à jour : ${formatDisplayDate('2024-09-26', 'fr')}.`,
          'Règle pratique pour la RAM : jusqu\'à environ 1.7B sous 6 Go, 3B à partir de 6 Go, 7B à partir de 8 Go.',
        ],
      },
      body1: {
        title: 'Les trois options',
        content: [
          '<strong>Besoin de la comparaison technique complète ?</strong> 6 apps Android comparées d’après leur documentation, avec notes sur les puces et limites d’arrière-plan Android : <a href="/fr/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">guide technique Android LLM approfondi</a>. Cette page donne la réponse rapide "quelle app installer".',
          '**Trois façons pratiques d\'exécuter un LLM local sur Android : PocketPal AI, Termux avec Ollama et MLC Chat.** Après le téléchargement du modèle, la conversation tourne sur le téléphone, sans clé API ni connexion.',
          `<a href="https://github.com/a-ghorbani/pocketpal-ai" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">PocketPal AI</a> est une application open source (MIT) du développeur a-ghorbani, pas un produit Hugging Face. Elle exécute des modèles GGUF avec llama.cpp, indique des voies GPU (OpenCL sur Adreno) et NPU Qualcomm Hexagon sur Android, et ajoute des modèles depuis Hugging Face ou le stockage local. Un achat unique facultatif, PocketPal Plus, ajoute la voix mains libres et un serveur API local. La recherche web ou un serveur distant, si vous les activez, envoient des données hors du téléphone. Dernière mise à jour : ${formatDisplayDate('2026-12-22', 'fr')}.`,
          `<a href="https://github.com/termux/termux-app" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Termux</a> est une application terminal. Ses mainteneurs recommandent F-Droid ou GitHub, car la version Google Play est expérimentale et incomplète. Le paquet Termux <code>ollama</code> est compilé avec un backend Vulkan ; son usage du GPU dépend de la puce et du pilote, et PromptQuorum ne l'a pas testé. Dernière mise à jour de Termux : ${formatDisplayDate('2026-12-25', 'fr')}.`,
          `MLC Chat est développée par l'équipe MLC AI. La <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">documentation Android de MLC LLM</a> propose une APK de démonstration et précise qu'elle est compilée pour le Samsung S23 (Snapdragon 8 Gen 2). Dernière mise à jour : ${formatDisplayDate('2024-09-26', 'fr')}.`,
        ],
        columns: ['Application', 'Effort de configuration', 'Flexibilité des modèles', 'Mise à jour'],
        rows: [
          { 'Application': 'PocketPal AI', 'Effort de configuration': 'Facile (Google Play)', 'Flexibilité des modèles': 'GGUF de Hugging Face', 'Mise à jour': `${formatDisplayDate('2026-12-22', 'fr')}` },
          { 'Application': 'Termux + Ollama', 'Effort de configuration': 'Avancé (CLI)', 'Flexibilité des modèles': 'Bibliothèque Ollama', 'Mise à jour': `${formatDisplayDate('2026-12-25', 'fr')}` },
          { 'Application': 'MLC Chat', 'Effort de configuration': 'Moyen (APK)', 'Flexibilité des modèles': 'Modèles intégrés à l\'application', 'Mise à jour': `${formatDisplayDate('2024-09-26', 'fr')}` },
        ],
        image: '/images/best-local-llm-apps-android-app-comparison-hero-fr.webp',
        imageCaption: 'Applications LLM locales pour Android : effort d\'installation et choix des modèles',
      },
      body2: {
        title: 'Quelle application installer en premier',
        content: [
          `**Commencez par PocketPal AI pour une première installation.** Passez à Termux + Ollama si vous voulez des commandes, des scripts ou une API locale. Choisissez MLC Chat seulement si vous acceptez une APK installée à la main et une application sans mise à jour depuis le ${formatDisplayDate('2024-09-26', 'fr')}.`,
          '**Choisissez le modèle selon la RAM du téléphone.** Règle pratique : jusqu\'à environ 1.7B sous 6 Go de RAM, 3B à partir de 6 Go, 7B à partir de 8 Go. Tailles de téléchargement Ollama : qwen3:0.6b 0.52 Go, gemma3:1b 0.81 Go, llama3.2:1b 1.32 Go, qwen3:1.7b 1.36 Go, llama3.2:3b 2.02 Go.',
          'La vitesse dépend de la puce, de l\'application et de la taille du modèle ; les longues sessions vident la batterie et chauffent le téléphone.',
          'Notes sur les puces (Snapdragon, MediaTek, Tensor), limites d’arrière-plan Android et tailles de modèles : <a href="/fr/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">guide technique Android LLM approfondi</a>.',
          'Pour des options d\'applications spécifiques au Japon avec les appareils Xperia et AQUOS, consultez notre <a href="/fr/prompt-bites/best-local-llm-apps-japan-android" class="text-primary hover:underline">guide des meilleures apps LLM Android pour le Japon</a>.',
          `Deux autres options gratuites et open source : <a href="https://github.com/google-ai-edge/gallery" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Google AI Edge Gallery</a> est la bêta expérimentale de Google pour Android 12 et plus, avec sa liste de modèles et l'import de modèles (mise à jour : ${formatDisplayDate('2026-12-18', 'fr')}). <a href="https://github.com/shubham0204/SmolChat-Android" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">SmolChat</a> exécute des modèles GGUF sur l'appareil (mise à jour : ${formatDisplayDate('2026-12-23', 'fr')}). PromptQuorum n'a pas testé SmolChat pour cette page.`,
        ],
        image: '/images/best-local-llm-apps-android-battery-ram-hero-fr.webp',
        imageCaption: 'RAM par taille de modèle : ce qu\'il faut à un téléphone Android',
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur les applications LLM Android',
        faqs: [
          {
            q: 'MLC Chat fonctionne-t-il sur tous les téléphones Android ?',
            a: `Pas forcément. Selon la <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">documentation Android de MLC LLM</a>, l'APK de démonstration est compilée pour le Samsung S23 (Snapdragon 8 Gen 2), exige un vrai téléphone avec GPU mobile et ne cite aucun autre appareil testé. Elle signale aussi des premières réponses lentes sur GPU Adreno avec les modèles dont le nom finit par _1. Dernière mise à jour : ${formatDisplayDate('2024-09-26', 'fr')}.`,
          },
          {
            q: 'Puis-je utiliser Pocketpal AI sans compte Hugging Face ?',
            a: 'Oui. Pocketpal AI peut télécharger des modèles GGUF depuis des dépôts Hugging Face publics sans compte. Un compte Hugging Face n\'est nécessaire que pour les dépôts de modèles privés ou à accès restreint.',
          },
          {
            q: 'Comment installer Ollama sur Android via Termux ?',
            a: 'Installez Termux depuis F-Droid ou GitHub (la version Google Play est expérimentale). Exécutez <code>pkg update && pkg install ollama</code>, démarrez le serveur avec <code>ollama serve &</code>, puis <code>ollama run llama3.2:1b</code>. Les gros modèles demandent plus de RAM. Le paquet inclut un backend Vulkan, mais l\'usage du GPU dépend du téléphone.',
          },
          {
            q: 'Quelle application LLM Android est la meilleure pour les débutants ?',
            a: 'À notre avis, PocketPal AI est la plus simple pour débuter. Elle s\'installe depuis Google Play, propose des modèles à télécharger dans l\'application et ne demande aucune ligne de commande. Pour d\'autres interfaces, voir le <a href="/fr/prompt-bites/best-frontend-for-ollama" class="text-primary hover:underline">guide des meilleurs frontends Ollama</a>.',
          },
          {
            q: 'Quels modèles MLC Chat prend-il en charge sur Android ?',
            a: 'La configuration de compilation Android actuelle du projet liste Phi-3.5 mini, Qwen3 0.6B et 1.7B, Gemma 2 2B, Llama 3.2 3B et Mistral 7B. L\'APK de 2024 peut afficher une autre liste. Ajouter d\'autres modèles suppose de compiler l\'application.',
          },
          {
            q: 'Puis-je charger n\'importe quel modèle GGUF dans PocketPal AI ?',
            a: 'Vous pouvez ajouter des fichiers GGUF depuis Hugging Face ou le stockage local, y compris depuis des dépôts restreints avec votre jeton. Le modèle doit toutefois tenir en RAM et être pris en charge par llama.cpp ; sur un milieu de gamme, commencez par Q4_K_M ou moins.',
          },
          {
            q: 'Puis-je exécuter des LLM locaux non censurés sur Android ?',
            a: 'Les applications qui chargent vos propres fichiers GGUF, comme PocketPal AI, SmolChat ou Termux + Ollama, vous laissent choisir le modèle. Sa façon de répondre dépend surtout du modèle choisi. Lisez d\'abord sa licence et ses règles d\'usage.',
          },
          {
            q: 'Existe-t-il une application Ollama officielle pour Android ?',
            a: 'Non. La page <a href="https://ollama.com/download" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">ollama.com/download</a> propose macOS, Linux et Windows. Sur Android, utilisez le paquet Termux <code>ollama</code> ou une application comme PocketPal AI.',
          },
          {
            q: 'LM Studio existe-t-il pour Android ?',
            a: 'Non. L\'application mobile de LM Studio, Locally, est destinée à l\'iPhone et à l\'iPad (<a href="https://lmstudio.ai/blog/locally-lm-link" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">lmstudio.ai</a>). Sur Android, exécutez les modèles sur l\'appareil avec une application comme PocketPal AI.',
          },
          {
            q: 'Où trouver l\'APK d\'une application LLM locale ?',
            a: 'PocketPal AI est sur Google Play, avec une APK dans ses releases GitHub. Google AI Edge Gallery est sur Google Play, avec une APK sur GitHub. MLC Chat est une APK des releases GitHub de mlc-ai. Ne téléchargez les APK que sur les pages des projets.',
          },
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    title: 'Androidで最初に入れるローカルLLMアプリはどれ？',
    seoTitle: 'AndroidのローカルLLMアプリ：最初に入れる3選',
    metaDescription: '最初に入れるならPocketPal AI。Termux + Ollamaはコマンドライン向け、MLC Chatは2024年以降アプリ更新のないAPKです。導入手順、必要RAM、更新状況を比較。',
    heroImage: '/images/best-local-llm-apps-android-app-comparison-hero-ja.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-26',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    quickAnswerTop: {
      ja: {
        question: 'Androidで最良のローカルLLMアプリは？',
        answer: `多くの人はPocketPal AIから始めるのがおすすめです。Google Playで無料で入手でき、GGUFモデルをスマートフォン上で実行し、モデルのダウンロード後はオフラインで使えます。Termux + Ollamaは端末でOllamaコマンドを使いたい開発者向けです。MLC ChatはGoogle PlayではなくAPKで導入するアプリで、${formatDisplayDate('2024-09-26', 'ja')}以降アプリの更新がありません。`,
        bullets: [
          'PocketPal AI：Google Playから導入し、Hugging FaceのGGUFモデルを追加',
          'Termux + Ollama：ターミナルでOllamaコマンド。準備の手間が最も大きい',
          `MLC Chat：APKで導入。${formatDisplayDate('2024-09-26', 'ja')}以降アプリ更新なし。利用前に確認を`,
        ],
        updatedDate: '2026-12-26',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        callouts: [
          { type: 'warning', text: `⚠️ MLC Chatは${formatDisplayDate('2024-09-26', 'ja')}以降、アプリの更新がありません。メンテナンスされていない可能性があるため、利用前に確認してください。基盤のMLC LLMエンジンは開発が続いています。` },
        ],
        items: [
          `PocketPal AIはMITライセンスの無料アプリで、Google Playから導入でき、GGUFモデルをオフラインで実行します。最終更新：${formatDisplayDate('2026-12-22', 'ja')}。`,
          `Termux + OllamaはスマートフォンでOllamaのコマンドラインを使えます。Termuxの<code>ollama</code>パッケージの最終更新：${formatDisplayDate('2026-12-25', 'ja')}。`,
          `MLC ChatはMLCのGitHubリリースからAPKを入手します。公式ドキュメントにPlayストアの掲載は示されていません。アプリの最終更新：${formatDisplayDate('2024-09-26', 'ja')}。`,
          'RAMの目安：端末RAM6GB未満は1.7B程度まで、6GB以上で3B、8GB以上で7B。',
        ],
      },
      body1: {
        title: '3つの選択肢',
        content: [
          '<strong>技術的な詳細が必要ですか？</strong> 各アプリの資料に基づく 6 つの Android LLM アプリ比較、チップセットの注意点、Android のバックグラウンド制限は、<a href="/ja/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">詳細な Android LLM テクニカルガイド</a>をご覧ください。このページは「どのアプリをインストールすべきか」の素早い回答です。',
          '**AndroidでローカルLLMを実行する実用的な方法は、PocketPal AI、Termux + Ollama、MLC Chatの3つです。** モデルのダウンロード後は、APIキーもインターネット接続も不要で端末上で会話できます。',
          `<a href="https://github.com/a-ghorbani/pocketpal-ai" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">PocketPal AI</a>は開発者a-ghorbani氏によるオープンソース（MIT）アプリで、Hugging Faceの製品ではありません。llama.cppでGGUFモデルを実行し、AndroidではGPU（AdrenoのOpenCL）とQualcomm Hexagon NPUの経路を掲げています。モデルはHugging Faceや端末内ストレージから追加できます。任意の買い切りPocketPal Plusでハンズフリー音声とローカルAPIサーバーが加わります。Web検索やリモートサーバーを有効にすると、データは端末外へ送信されます。最終更新：${formatDisplayDate('2026-12-22', 'ja')}。`,
          `<a href="https://github.com/termux/termux-app" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Termux</a>はターミナルアプリです。Google Play版は試験的で機能が欠けるため、開発元はF-DroidかGitHubを推奨しています。Termuxの<code>ollama</code>パッケージはVulkanバックエンド付きでビルドされていますが、GPUが使われるかはチップとドライバー次第で、PromptQuorumは検証していません。Termuxの最終更新：${formatDisplayDate('2026-12-25', 'ja')}。`,
          `MLC ChatはMLC AIチームが開発しています。<a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">MLC LLMのAndroidドキュメント</a>はデモAPKを提供し、Samsung S23（Snapdragon 8 Gen 2）向けにビルドしていると記載しています。アプリの最終更新：${formatDisplayDate('2024-09-26', 'ja')}。`,
        ],
        columns: ['アプリ', 'セットアップの難易度', 'モデルの柔軟性', '最終更新'],
        rows: [
          { 'アプリ': 'PocketPal AI', 'セットアップの難易度': '簡単（Google Play）', 'モデルの柔軟性': 'Hugging FaceのGGUF', '最終更新': `${formatDisplayDate('2026-12-22', 'ja')}` },
          { 'アプリ': 'Termux + Ollama', 'セットアップの難易度': '上級（CLI）', 'モデルの柔軟性': 'Ollamaライブラリ', '最終更新': `${formatDisplayDate('2026-12-25', 'ja')}` },
          { 'アプリ': 'MLC Chat', 'セットアップの難易度': '中程度（APK導入）', 'モデルの柔軟性': 'アプリ内蔵のモデル', '最終更新': `${formatDisplayDate('2024-09-26', 'ja')}` },
        ],
        image: '/images/best-local-llm-apps-android-app-comparison-hero-ja.webp',
        imageCaption: 'Android向けローカルLLMアプリ：セットアップの手間とモデルの柔軟性',
      },
      body2: {
        title: '最初にインストールするアプリの選び方',
        content: [
          `**初めてならPocketPal AIから始めてください。** コマンド、スクリプト、ローカルAPIが必要になったらTermux + Ollamaへ。MLC Chatは、APKを手動で入れること、${formatDisplayDate('2024-09-26', 'ja')}以降更新がないことを受け入れる場合のみ選んでください。`,
          '**モデルは端末のRAMで選びます。** 目安は、RAM6GB未満なら1.7B程度まで、6GB以上で3B、8GB以上で7Bです。Ollamaのダウンロードサイズ：qwen3:0.6b 0.52 GB、gemma3:1b 0.81 GB、llama3.2:1b 1.32 GB、qwen3:1.7b 1.36 GB、llama3.2:3b 2.02 GB。',
          '速度はチップ、アプリ、モデルサイズで変わります。長時間の利用はバッテリーを消費し、端末が熱くなります。',
          'チップセット（Snapdragon、MediaTek、Tensor）の注意点、Android のバックグラウンド制限、モデルサイズの目安が必要な方へ：<a href="/ja/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">詳細な Android LLM テクニカルガイド</a>。',
          'XperiaやAQUOSデバイスへの日本固有のアプリについては、<a href="/ja/prompt-bites/best-local-llm-apps-japan-android" class="text-primary hover:underline">日本のAndroid向けベストLLMアプリガイド</a>をご覧ください。',
          `ほかにも無料のオープンソースの選択肢が2つあります。<a href="https://github.com/google-ai-edge/gallery" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Google AI Edge Gallery</a>はAndroid 12以降向けのGoogleの試験的ベータで、独自のモデル一覧とモデル読み込みに対応します（最終更新：${formatDisplayDate('2026-12-18', 'ja')}）。<a href="https://github.com/shubham0204/SmolChat-Android" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">SmolChat</a>はGGUFモデルを端末上で実行します（最終更新：${formatDisplayDate('2026-12-23', 'ja')}）。PromptQuorumはこのページのためにSmolChatを検証していません。`,
        ],
        image: '/images/best-local-llm-apps-android-battery-ram-hero-ja.webp',
        imageCaption: 'モデルサイズ別のRAM：Android端末に必要な容量',
      },
      faq: {
        id: 'faq',
        title: 'Android LLMアプリに関するよくある質問',
        faqs: [
          {
            q: 'MLC ChatはすべてのAndroidスマートフォンで動作しますか？',
            a: `そうとは限りません。<a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">MLC LLMのAndroidドキュメント</a>によると、デモAPKはSamsung S23（Snapdragon 8 Gen 2）向けで、モバイルGPUを持つ実機が必要です。他の検証端末は記載されていません。Adreno GPUでは名前が_1で終わるモデルの初回応答が遅い既知の問題もあります。アプリの最終更新：${formatDisplayDate('2024-09-26', 'ja')}。`,
          },
          {
            q: 'Hugging FaceアカウントなしでPocketpal AIを使用できますか？',
            a: 'はい。Pocketpal AIはアカウントなしで公開のHugging FaceリポジトリからGGUFモデルをダウンロードできます。Hugging Faceアカウントはプライベートまたはゲートされたモデルリポジトリにのみ必要です。',
          },
          {
            q: 'TermuxでAndroidにOllamaをインストールする方法は？',
            a: 'F-DroidかGitHubからTermuxを入れます（Google Play版は試験的）。<code>pkg update && pkg install ollama</code>を実行し、<code>ollama serve &</code>でサーバーを起動してから<code>ollama run llama3.2:1b</code>を実行します。大きいモデルほど多くのRAMが必要です。Vulkanバックエンドは含まれますが、GPU利用は端末次第です。',
          },
          {
            q: '初心者に最適なAndroid LLMアプリはどれですか？',
            a: '当サイトでは、始めやすさでPocketPal AIをおすすめします。Google Playから導入でき、アプリ内でモデルをダウンロードでき、コマンド操作は不要です。ほかのチャット画面は<a href="/ja/prompt-bites/best-frontend-for-ollama" class="text-primary hover:underline">Ollamaフロントエンドガイド</a>をご覧ください。',
          },
          {
            q: 'MLC ChatはAndroidでどのモデルをサポートしていますか？',
            a: 'プロジェクトの現在のAndroidビルド設定には、Phi-3.5 mini、Qwen3 0.6Bと1.7B、Gemma 2 2B、Llama 3.2 3B、Mistral 7Bが並んでいます。2024年のデモAPKは一覧が異なる場合があります。他のモデルを追加するには自分でビルドします。',
          },
          {
            q: 'Pocketpal AIで任意のGGUFモデルを読み込めますか？',
            a: 'Hugging Faceや端末内のGGUFファイルを追加でき、アクセストークンがあればゲート付きリポジトリも使えます。ただしRAMに収まり、llama.cppが対応している必要があります。ミッドレンジ端末ではQ4_K_M以下から始めてください。',
          },
          {
            q: 'Androidで無検閲のローカルLLMを実行できますか？',
            a: 'PocketPal AI、SmolChat、Termux + Ollamaなど、自分のGGUFファイルを読み込めるアプリではモデルを選べます。回答の傾向は主に選ぶモデルで決まります。先にライセンスと利用規定を確認してください。',
          },
          {
            q: 'Android向けの公式Ollamaアプリはありますか？',
            a: 'ありません。<a href="https://ollama.com/download" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">ollama.com/download</a>のダウンロードはmacOS、Linux、Windowsです。AndroidではTermuxの<code>ollama</code>パッケージか、PocketPal AIなどのアプリを使います。',
          },
          {
            q: 'Android版のLM Studioはありますか？',
            a: 'ありません。LM Studioのモバイルアプリ「Locally」はiPhoneとiPad向けです（<a href="https://lmstudio.ai/blog/locally-lm-link" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">lmstudio.ai</a>）。AndroidではPocketPal AIのようなアプリで端末上のモデルを実行します。',
          },
          {
            q: 'ローカルLLMアプリのAPKはどこで入手できますか？',
            a: 'PocketPal AIはGoogle Playにあり、GitHubリリースにもAPKがあります。Google AI Edge GalleryはGoogle PlayとGitHubのAPKです。MLC Chatはmlc-aiのGitHubリリースのAPKです。APKは各プロジェクトの公式ページから入手してください。',
          },
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    title: '在安卓上先安装哪款本地 LLM 应用？',
    seoTitle: '安卓本地 LLM 应用：先装哪款？3 个快速推荐',
    metaDescription: '简短回答：先装 PocketPal AI。Termux + Ollama 适合命令行，MLC Chat 是自 2024 年起无应用更新的 APK。附安装方式、内存需求与更新情况。',
    heroImage: '/images/best-local-llm-apps-android-app-comparison-hero-zh.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-26',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    quickAnswerTop: {
      zh: {
        question: 'Android 上最好的本地 LLM 应用？',
        answer: `对大多数人来说，建议从 PocketPal AI 开始：它在 Google Play 免费提供，可在手机上运行 GGUF 模型，下载模型后即可离线使用。Termux + Ollama 适合想在手机上用 Ollama 命令的开发者。MLC Chat 需通过 APK 安装，而非 Google Play，且该应用自 ${formatDisplayDate('2024-09-26', 'zh')} 起没有任何更新。`,
        bullets: [
          'PocketPal AI：从 Google Play 安装，添加 Hugging Face 上的 GGUF 模型',
          'Termux + Ollama：在终端中使用 Ollama 命令，设置最复杂',
          `MLC Chat：APK 安装，自 ${formatDisplayDate('2024-09-26', 'zh')} 起应用无更新，使用前请确认`,
        ],
        updatedDate: '2026-12-26',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        callouts: [
          { type: 'warning', text: `⚠️ MLC Chat 应用自 ${formatDisplayDate('2024-09-26', 'zh')} 起没有更新，可能已无人维护，使用前请先确认。其底层的 MLC LLM 引擎仍在开发。` },
        ],
        items: [
          `PocketPal AI 免费、采用 MIT 许可证，可从 Google Play 安装，离线运行 GGUF 模型。最后更新：${formatDisplayDate('2026-12-22', 'zh')}。`,
          `Termux + Ollama 让手机使用 Ollama 命令行。Termux 的 <code>ollama</code> 软件包最后更新于 ${formatDisplayDate('2026-12-25', 'zh')}。`,
          `MLC Chat 以 APK 形式在 MLC 的 GitHub 发布页提供，其文档未列出 Play 商店页面。应用最后更新：${formatDisplayDate('2024-09-26', 'zh')}。`,
          '内存经验法则：手机内存低于 6 GB 时模型不超过约 1.7B，6 GB 起可用 3B，8 GB 起可用 7B。',
        ],
      },
      body1: {
        title: '三种选择',
        content: [
          '<strong>需要技术深度分析？</strong> 依据各应用文档对比的 6 款 Android LLM 应用、芯片说明和 Android 后台限制，请参阅<a href="/zh/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">深度 Android LLM 技术指南</a>。本页提供"安装哪款应用"的快速答案。',
          '**在 Android 上运行本地 LLM 的三种实用方式是 PocketPal AI、Termux + Ollama 和 MLC Chat。** 模型下载完成后，对话在手机上运行，无需 API 密钥和网络。',
          `<a href="https://github.com/a-ghorbani/pocketpal-ai" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">PocketPal AI</a> 是开发者 a-ghorbani 的开源应用（MIT），并非 Hugging Face 的产品。它用 llama.cpp 运行 GGUF 模型，在 Android 上列出 GPU（Adreno 的 OpenCL）和高通 Hexagon NPU 路径，可从 Hugging Face 或本地存储添加模型。可选的一次性购买 PocketPal Plus 增加免提语音和本地 API 服务器。如果开启网络搜索或远程服务器，数据会离开手机。最后更新：${formatDisplayDate('2026-12-22', 'zh')}。`,
          `<a href="https://github.com/termux/termux-app" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Termux</a> 是一款终端应用。由于 Google Play 版本尚属实验性质且功能缺失，维护者推荐使用 F-Droid 或 GitHub 版本。Termux 的 <code>ollama</code> 软件包带有 Vulkan 后端，能否使用手机 GPU 取决于芯片和驱动，PromptQuorum 未做过测试。Termux 最后更新：${formatDisplayDate('2026-12-25', 'zh')}。`,
          `MLC Chat 由 MLC AI 团队开发。<a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">MLC LLM 的 Android 文档</a> 提供演示版 APK，并说明其针对三星 S23（骁龙 8 Gen 2）构建。应用最后更新：${formatDisplayDate('2024-09-26', 'zh')}。`,
        ],
        columns: ['应用', '安装难度', '模型灵活性', '最后更新'],
        rows: [
          { '应用': 'PocketPal AI', '安装难度': '简单（Google Play）', '模型灵活性': 'Hugging Face 的 GGUF', '最后更新': `${formatDisplayDate('2026-12-22', 'zh')}` },
          { '应用': 'Termux + Ollama', '安装难度': '高级（命令行）', '模型灵活性': 'Ollama 模型库', '最后更新': `${formatDisplayDate('2026-12-25', 'zh')}` },
          { '应用': 'MLC Chat', '安装难度': '中等（APK 安装）', '模型灵活性': '应用内置模型', '最后更新': `${formatDisplayDate('2024-09-26', 'zh')}` },
        ],
        image: '/images/best-local-llm-apps-android-app-comparison-hero-zh.webp',
        imageCaption: 'Android 本地 LLM 应用：安装难度与模型灵活性',
      },
      body2: {
        title: '先安装哪一个',
        content: [
          `**如果是第一次设置，请从 PocketPal AI 开始。** 需要命令、脚本或本地 API 时再用 Termux + Ollama。只有在接受手动安装 APK 且应用自 ${formatDisplayDate('2024-09-26', 'zh')} 起未更新的情况下，才选择 MLC Chat。`,
          '**按手机内存选模型。** 经验法则：内存低于 6 GB 用约 1.7B 以内的模型，6 GB 起用 3B，8 GB 起用 7B。Ollama 下载大小：qwen3:0.6b 0.52 GB、gemma3:1b 0.81 GB、llama3.2:1b 1.32 GB、qwen3:1.7b 1.36 GB、llama3.2:3b 2.02 GB。',
          '速度取决于芯片、应用和模型大小；长时间使用会耗电并使手机发热。',
          '技术深度分析——芯片说明（骁龙、联发科、Tensor）、Android 后台限制与模型大小档位：<a href="/zh/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">深度 Android LLM 技术指南</a>。',
          '如需Xperia和AQUOS设备的日本专用应用选项，请参阅我们的<a href="/zh/prompt-bites/best-local-llm-apps-japan-android" class="text-primary hover:underline">日本Android最佳LLM应用指南</a>。',
          `另外两个免费开源选择：<a href="https://github.com/google-ai-edge/gallery" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Google AI Edge Gallery</a> 是 Google 面向 Android 12 及以上的实验性测试版，有自己的模型列表并支持加载自定义模型（最后更新 ${formatDisplayDate('2026-12-18', 'zh')}）。<a href="https://github.com/shubham0204/SmolChat-Android" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">SmolChat</a> 在设备上运行 GGUF 模型（最后更新 ${formatDisplayDate('2026-12-23', 'zh')}）。PromptQuorum 未为本页测试过 SmolChat。`,
        ],
        image: '/images/best-local-llm-apps-android-battery-ram-hero-zh.webp',
        imageCaption: '按模型大小的内存需求：Android 手机需要多少',
      },
      faq: {
        id: 'faq',
        title: '关于 Android LLM 应用的快速解答',
        faqs: [
          {
            q: 'MLC Chat 适用于所有 Android 手机吗？',
            a: `不一定。根据 <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">MLC LLM 的 Android 文档</a>，演示版 APK 针对三星 S23（骁龙 8 Gen 2）构建，需要带移动 GPU 的真机，文档未列出其他测试机型。文档还提到，在 Adreno GPU 上，名称以 _1 结尾的模型首次响应较慢。应用最后更新：${formatDisplayDate('2024-09-26', 'zh')}。`,
          },
          {
            q: '没有 Hugging Face 账户可以使用 Pocketpal AI 吗？',
            a: '可以。Pocketpal AI 无需账户即可从公开的 Hugging Face 仓库下载 GGUF 模型。只有访问私有或受限模型仓库才需要 Hugging Face 账户。',
          },
          {
            q: '如何通过 Termux 在 Android 上安装 Ollama？',
            a: '从 F-Droid 或 GitHub 安装 Termux（Google Play 版本为实验性质）。运行 <code>pkg update && pkg install ollama</code>，用 <code>ollama serve &</code> 启动服务，然后运行 <code>ollama run llama3.2:1b</code>。模型越大，需要的内存越多。软件包带 Vulkan 后端，但能否使用 GPU 取决于手机。',
          },
          {
            q: '哪款 Android LLM 应用最适合初学者？',
            a: '我们认为 PocketPal AI 最容易上手。可从 Google Play 安装，在应用内下载模型，无需命令行。其他聊天界面请参阅<a href="/zh/prompt-bites/best-frontend-for-ollama" class="text-primary hover:underline">最佳 Ollama 前端指南</a>。',
          },
          {
            q: 'MLC Chat 在 Android 上支持哪些模型？',
            a: '该项目当前的 Android 构建配置列出 Phi-3.5 mini、Qwen3 0.6B 和 1.7B、Gemma 2 2B、Llama 3.2 3B 以及 Mistral 7B。2024 年的演示版 APK 可能显示不同的列表。添加其他模型需要自行构建应用。',
          },
          {
            q: '可以在 PocketPal AI 中加载任意 GGUF 模型吗？',
            a: '可以从 Hugging Face 或本地存储添加 GGUF 文件，凭访问令牌也可使用受限仓库。但模型必须装得进内存且受 llama.cpp 支持；中端手机建议从 Q4_K_M 或更小的量化开始。',
          },
          {
            q: '能在 Android 上运行无审查的本地 LLM 吗？',
            a: 'PocketPal AI、SmolChat 或 Termux + Ollama 这类能加载自有 GGUF 文件的应用，可让您自选模型。回答风格主要取决于所选模型。请先阅读其许可证和使用规定。',
          },
          {
            q: '有官方的 Android 版 Ollama 应用吗？',
            a: '没有。<a href="https://ollama.com/download" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">ollama.com/download</a> 提供 macOS、Linux 和 Windows 下载。Android 上可使用 Termux 的 <code>ollama</code> 软件包或 PocketPal AI 等应用。',
          },
          {
            q: '有 Android 版 LM Studio 吗？',
            a: '没有。LM Studio 的移动应用 Locally 面向 iPhone 和 iPad（<a href="https://lmstudio.ai/blog/locally-lm-link" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">lmstudio.ai</a>）。在 Android 上可用 PocketPal AI 等应用在设备上运行模型。',
          },
          {
            q: '本地 LLM 应用的 APK 在哪里下载？',
            a: 'PocketPal AI 可在 Google Play 获取，其 GitHub 发布页也有 APK。Google AI Edge Gallery 在 Google Play 和 GitHub 提供。MLC Chat 的 APK 在 mlc-ai 的 GitHub 发布页。请只从项目官方页面下载 APK。',
          },
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    title: '¿Qué app de LLM local instalar en Android?',
    seoTitle: 'App de LLM local en Android: ¿cuál instalar primero?',
    metaDescription: 'Respuesta corta: empieza por PocketPal AI. Termux + Ollama es para la consola; MLC Chat, un APK sin actualizar desde 2024. Instalación, RAM y novedades.',
    heroImage: '/images/best-local-llm-apps-android-app-comparison-hero-es.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-26',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Principiante',
    audience: 'Usuarios Android ejecutando LLMs en su teléfono',
    parentArticle: '/power-local-llm/best-local-llm-apps-android',
    siblingBites: ['best-frontend-for-ollama', 'jan-vs-lm-studio'],
    is_living_page: false,
    quickAnswerTop: {
      es: {
        question: '¿Las mejores apps de LLM local para Android?',
        answer: `Para la mayoría, PocketPal AI es por donde empezar: es gratis en Google Play, ejecuta modelos GGUF en el teléfono y funciona sin conexión una vez descargado el modelo. Termux + Ollama es para desarrolladores que quieren los comandos de Ollama en el móvil. MLC Chat se instala con un APK, no desde Google Play, y la app no se actualiza desde el ${formatDisplayDate('2024-09-26', 'es')}.`,
        bullets: [
          'PocketPal AI: instalación desde Google Play y modelos GGUF de Hugging Face',
          'Termux + Ollama: comandos de Ollama en una terminal, la configuración más exigente',
          `MLC Chat: instalación por APK, sin actualizaciones desde el ${formatDisplayDate('2024-09-26', 'es')}; compruébalo`,
        ],
        updatedDate: '2026-12-26',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        callouts: [
          { type: 'warning', text: `⚠️ La app MLC Chat no se actualiza desde el ${formatDisplayDate('2024-09-26', 'es')}. Puede que ya no se mantenga: compruébalo antes de depender de ella. El motor MLC LLM sigue en desarrollo.` },
        ],
        items: [
          `PocketPal AI es gratis, con licencia MIT, se instala desde Google Play y ejecuta modelos GGUF sin conexión. Última actualización: ${formatDisplayDate('2026-12-22', 'es')}.`,
          `Termux + Ollama te da la línea de comandos de Ollama en el móvil. El paquete <code>ollama</code> de Termux se actualizó por última vez el ${formatDisplayDate('2026-12-25', 'es')}.`,
          `MLC Chat se distribuye como APK en los releases de GitHub de MLC; su documentación no menciona ficha en Play Store. Última actualización: ${formatDisplayDate('2024-09-26', 'es')}.`,
          'Regla práctica de RAM: hasta unos 1.7B con menos de 6 GB, 3B desde 6 GB y 7B desde 8 GB.',
        ],
      },
      body1: {
        title: 'Las tres opciones',
        content: [
          '<strong>¿Quieres el análisis técnico completo?</strong> 6 apps Android comparadas según su documentación, con notas sobre chipsets y límites de segundo plano de Android: <a href="/es/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">guía técnica profunda de Android LLM</a>. Esta página te da la respuesta rápida "qué app instalar".',
          '**Tres formas prácticas de ejecutar un LLM local en Android son PocketPal AI, Termux con Ollama y MLC Chat.** Tras descargar el modelo, el chat se ejecuta en el teléfono sin clave API ni conexión.',
          `<a href="https://github.com/a-ghorbani/pocketpal-ai" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">PocketPal AI</a> es una app de código abierto (MIT) del desarrollador a-ghorbani, no un producto de Hugging Face. Ejecuta modelos GGUF con llama.cpp, indica rutas de GPU (OpenCL en Adreno) y NPU Qualcomm Hexagon en Android, y añade modelos desde Hugging Face o el almacenamiento local. Una compra única opcional, PocketPal Plus, añade voz manos libres y un servidor API local. La búsqueda web o un servidor remoto, si los activas, envían datos fuera del teléfono. Última actualización: ${formatDisplayDate('2026-12-22', 'es')}.`,
          `<a href="https://github.com/termux/termux-app" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Termux</a> es una app de terminal. Sus responsables recomiendan F-Droid o GitHub, porque la versión de Google Play es experimental y le faltan funciones. El paquete <code>ollama</code> de Termux se compila con backend Vulkan; que use la GPU depende del chip y del controlador, y PromptQuorum no lo ha probado. Última actualización de Termux: ${formatDisplayDate('2026-12-25', 'es')}.`,
          `MLC Chat es obra del equipo MLC AI. La <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">documentación de MLC LLM para Android</a> ofrece un APK de demostración e indica que está compilado para el Samsung S23 (Snapdragon 8 Gen 2). Última actualización: ${formatDisplayDate('2024-09-26', 'es')}.`,
        ],
        columns: ['App', 'Esfuerzo de configuración', 'Flexibilidad de modelos', 'Actualizada'],
        rows: [
          { 'App': 'PocketPal AI', 'Esfuerzo de configuración': 'Fácil (Google Play)', 'Flexibilidad de modelos': 'GGUF de Hugging Face', 'Actualizada': `${formatDisplayDate('2026-12-22', 'es')}` },
          { 'App': 'Termux + Ollama', 'Esfuerzo de configuración': 'Avanzado (CLI)', 'Flexibilidad de modelos': 'Biblioteca de Ollama', 'Actualizada': `${formatDisplayDate('2026-12-25', 'es')}` },
          { 'App': 'MLC Chat', 'Esfuerzo de configuración': 'Medio (APK)', 'Flexibilidad de modelos': 'Modelos incluidos en la app', 'Actualizada': `${formatDisplayDate('2024-09-26', 'es')}` },
        ],
        image: '/images/best-local-llm-apps-android-app-comparison-hero-es.webp',
        imageCaption: 'Apps de LLM local para Android: configuración y flexibilidad de modelos',
      },
      body2: {
        title: 'Cuál instalar primero',
        content: [
          `**Empieza con PocketPal AI si es tu primera instalación.** Pasa a Termux + Ollama si quieres comandos, scripts o una API local. Elige MLC Chat solo si aceptas instalar un APK a mano y una app sin actualizaciones desde el ${formatDisplayDate('2024-09-26', 'es')}.`,
          '**Elige el modelo según la RAM del móvil.** Regla práctica: hasta unos 1.7B con menos de 6 GB de RAM, 3B desde 6 GB y 7B desde 8 GB. Tamaños de descarga en Ollama: qwen3:0.6b 0,52 GB, gemma3:1b 0,81 GB, llama3.2:1b 1,32 GB, qwen3:1.7b 1,36 GB, llama3.2:3b 2,02 GB.',
          'La velocidad depende del chip, la app y el tamaño del modelo; las sesiones largas gastan batería y calientan el teléfono.',
          'Para análisis técnico profundo — notas sobre chipsets (Snapdragon, MediaTek, Tensor), límites de segundo plano de Android y tamaños de modelo: <a href="/es/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">guía técnica profunda de Android LLM</a>.',
          'Para opciones específicas de Japón con dispositivos Xperia y AQUOS, consulta la <a href="/es/prompt-bites/best-local-llm-apps-japan-android" class="text-primary hover:underline">guía de las mejores apps LLM de Android para Japón</a>.',
          `Otras dos opciones gratuitas y de código abierto: <a href="https://github.com/google-ai-edge/gallery" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Google AI Edge Gallery</a> es la beta experimental de Google para Android 12 o superior, con su lista de modelos y carga de modelos propios (actualizada el ${formatDisplayDate('2026-12-18', 'es')}). <a href="https://github.com/shubham0204/SmolChat-Android" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">SmolChat</a> ejecuta modelos GGUF en el dispositivo (actualizada el ${formatDisplayDate('2026-12-23', 'es')}). PromptQuorum no ha probado SmolChat para esta página.`,
        ],
        image: '/images/best-local-llm-apps-android-battery-ram-hero-es.webp',
        imageCaption: 'RAM según el tamaño del modelo: lo que necesita un móvil Android',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas rápidas sobre apps Android para LLMs',
        faqs: [
          {
            q: '¿Funciona MLC Chat en todos los móviles Android?',
            a: `No necesariamente. Según la <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">documentación de MLC LLM para Android</a>, el APK de demostración está compilado para el Samsung S23 (Snapdragon 8 Gen 2), requiere un teléfono real con GPU móvil y no cita otros móviles probados. También señala primeras respuestas lentas en GPU Adreno con modelos cuyo nombre termina en _1. Última actualización: ${formatDisplayDate('2024-09-26', 'es')}.`,
          },
          {
            q: '¿Puedo usar Pocketpal sin una cuenta de Hugging Face?',
            a: 'Sí. Pocketpal AI puede descargar modelos GGUF desde repositorios públicos de Hugging Face sin cuenta. Solo necesitas una cuenta de Hugging Face para acceder a repositorios privados o restringidos.',
          },
          {
            q: '¿Cómo instalo Ollama en Android con Termux?',
            a: 'Instala Termux desde F-Droid o GitHub (la versión de Google Play es experimental). Ejecuta <code>pkg update && pkg install ollama</code>, arranca el servidor con <code>ollama serve &</code> y luego <code>ollama run llama3.2:1b</code>. Los modelos grandes necesitan más RAM. El paquete lleva backend Vulkan, pero el uso de la GPU depende del móvil.',
          },
          {
            q: '¿Qué app de LLM para Android es mejor para empezar?',
            a: 'En nuestra opinión, PocketPal AI es la más fácil para empezar. Se instala desde Google Play, ofrece modelos para descargar dentro de la app y no necesita línea de comandos. Para otras interfaces, consulta la <a href="/es/prompt-bites/best-frontend-for-ollama" class="text-primary hover:underline">guía de los mejores frontends de Ollama</a>.',
          },
          {
            q: '¿Qué modelos admite MLC Chat en Android?',
            a: 'La configuración actual de compilación Android del proyecto incluye Phi-3.5 mini, Qwen3 0.6B y 1.7B, Gemma 2 2B, Llama 3.2 3B y Mistral 7B. El APK de 2024 puede mostrar otra lista. Añadir otros modelos exige compilar la app.',
          },
          {
            q: '¿Puedo cargar cualquier modelo GGUF en PocketPal AI?',
            a: 'Puedes añadir archivos GGUF de Hugging Face o del almacenamiento local, también de repositorios restringidos con tu token. El modelo debe caber en la RAM y ser compatible con llama.cpp; en gama media empieza con Q4_K_M o menor.',
          },
          {
            q: '¿Puedo ejecutar LLM locales sin censura en Android?',
            a: 'Las apps que cargan tus propios archivos GGUF, como PocketPal AI, SmolChat o Termux + Ollama, te dejan elegir el modelo. Cómo responde depende sobre todo del modelo elegido. Lee antes su licencia y sus normas de uso.',
          },
          {
            q: '¿Hay una app oficial de Ollama para Android?',
            a: 'No. La página <a href="https://ollama.com/download" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">ollama.com/download</a> ofrece macOS, Linux y Windows. En Android puedes usar el paquete <code>ollama</code> de Termux o una app como PocketPal AI.',
          },
          {
            q: '¿Existe LM Studio para Android?',
            a: 'No. La app móvil de LM Studio, Locally, es para iPhone y iPad (<a href="https://lmstudio.ai/blog/locally-lm-link" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">lmstudio.ai</a>). En Android, ejecuta los modelos en el propio teléfono con una app como PocketPal AI.',
          },
          {
            q: '¿Dónde consigo el APK de una app de LLM local?',
            a: 'PocketPal AI está en Google Play y tiene un APK en sus releases de GitHub. Google AI Edge Gallery está en Google Play y en GitHub como APK. MLC Chat es un APK de los releases de GitHub de mlc-ai. Descarga APK solo de las páginas de cada proyecto.',
          },
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    title: 'Qual app de LLM local instalar no Android?',
    seoTitle: 'App de LLM local no Android: qual instalar primeiro?',
    metaDescription: 'Resposta curta: comece pelo PocketPal AI. Termux + Ollama é para o terminal; o MLC Chat é um APK sem atualização desde 2024. Instalação e RAM.',
    heroImage: '/images/best-local-llm-apps-android-app-comparison-hero-pt.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-26',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Principiante',
    audience: 'Usuários de Android executando LLMs no telefone',
    parentArticle: '/power-local-llm/best-local-llm-apps-android',
    siblingBites: ['best-frontend-for-ollama', 'jan-vs-lm-studio'],
    is_living_page: false,
    quickAnswerTop: {
      pt: {
        question: 'Quais são os melhores apps de LLM local para Android?',
        answer: `Para a maioria das pessoas, o PocketPal AI é o melhor começo: é grátis no Google Play, roda modelos GGUF no celular e funciona offline depois que o modelo é baixado. Termux + Ollama é para desenvolvedores que querem os comandos do Ollama no celular. O MLC Chat é instalado por APK, não pelo Google Play, e o app não é atualizado desde ${formatDisplayDate('2024-09-26', 'pt')}.`,
        bullets: [
          'PocketPal AI: instale pelo Google Play e adicione modelos GGUF do Hugging Face',
          'Termux + Ollama: comandos do Ollama no terminal, a configuração mais trabalhosa',
          `MLC Chat: instalação por APK, sem atualização desde ${formatDisplayDate('2024-09-26', 'pt')}; verifique antes`,
        ],
        updatedDate: '2026-12-26',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        callouts: [
          { type: 'warning', text: `⚠️ O app MLC Chat não é atualizado desde ${formatDisplayDate('2024-09-26', 'pt')}. Ele pode não ter mais manutenção: verifique antes de depender dele. O motor MLC LLM continua em desenvolvimento.` },
        ],
        items: [
          `O PocketPal AI é grátis, sob licença MIT, instalado pelo Google Play e roda modelos GGUF offline. Última atualização: ${formatDisplayDate('2026-12-22', 'pt')}.`,
          `Termux + Ollama leva a linha de comando do Ollama para o celular. O pacote <code>ollama</code> do Termux foi atualizado em ${formatDisplayDate('2026-12-25', 'pt')}.`,
          `O MLC Chat é distribuído como APK nos releases do GitHub da MLC; a documentação não cita página na Play Store. Última atualização: ${formatDisplayDate('2024-09-26', 'pt')}.`,
          'Regra prática de RAM: até cerca de 1.7B com menos de 6 GB, 3B a partir de 6 GB e 7B a partir de 8 GB.',
        ],
      },
      body1: {
        title: 'As três opções',
        content: [
          '<strong>Quer a análise técnica completa?</strong> 6 apps Android comparados segundo a documentação deles, com notas sobre chipsets e limites de segundo plano do Android: <a href="/pt/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">guia técnico detalhado de Android LLM</a>. Esta página fornece a resposta rápida "qual app instalar".',
          '**Três formas práticas de rodar um LLM local no Android são PocketPal AI, Termux com Ollama e MLC Chat.** Depois de baixar o modelo, o chat roda no celular sem chave de API e sem internet.',
          `<a href="https://github.com/a-ghorbani/pocketpal-ai" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">PocketPal AI</a> é um app de código aberto (MIT) do desenvolvedor a-ghorbani, não um produto do Hugging Face. Roda modelos GGUF com llama.cpp, lista caminhos de GPU (OpenCL em Adreno) e NPU Qualcomm Hexagon no Android, e adiciona modelos do Hugging Face ou do armazenamento. Uma compra única opcional, PocketPal Plus, acrescenta voz sem as mãos e um servidor de API local. Busca na web ou um servidor remoto, se ativados, enviam dados para fora do celular. Última atualização: ${formatDisplayDate('2026-12-22', 'pt')}.`,
          `<a href="https://github.com/termux/termux-app" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Termux</a> é um app de terminal. Os mantenedores recomendam o F-Droid ou o GitHub, porque a versão do Google Play é experimental e tem recursos ausentes. O pacote <code>ollama</code> do Termux é compilado com backend Vulkan; o uso da GPU depende do chip e do driver, e o PromptQuorum não testou isso. Última atualização do Termux: ${formatDisplayDate('2026-12-25', 'pt')}.`,
          `O MLC Chat é feito pela equipe MLC AI. A <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">documentação do MLC LLM para Android</a> oferece um APK de demonstração e informa que ele é compilado para o Samsung S23 (Snapdragon 8 Gen 2). Última atualização: ${formatDisplayDate('2024-09-26', 'pt')}.`,
        ],
        columns: ['App', 'Esforço de configuração', 'Flexibilidade de modelo', 'Atualizado em'],
        rows: [
          { 'App': 'PocketPal AI', 'Esforço de configuração': 'Fácil (Google Play)', 'Flexibilidade de modelo': 'GGUF do Hugging Face', 'Atualizado em': `${formatDisplayDate('2026-12-22', 'pt')}` },
          { 'App': 'Termux + Ollama', 'Esforço de configuração': 'Avançado (CLI)', 'Flexibilidade de modelo': 'Biblioteca do Ollama', 'Atualizado em': `${formatDisplayDate('2026-12-25', 'pt')}` },
          { 'App': 'MLC Chat', 'Esforço de configuração': 'Médio (APK)', 'Flexibilidade de modelo': 'Modelos embutidos no app', 'Atualizado em': `${formatDisplayDate('2024-09-26', 'pt')}` },
        ],
        image: '/images/best-local-llm-apps-android-app-comparison-hero-pt.webp',
        imageCaption: 'Apps de LLM local para Android: configuração e flexibilidade de modelos',
      },
      body2: {
        title: 'Qual instalar primeiro',
        content: [
          `**Comece pelo PocketPal AI se for sua primeira instalação.** Passe para Termux + Ollama se quiser comandos, scripts ou uma API local. Escolha o MLC Chat só se aceitar instalar um APK manualmente e um app sem atualização desde ${formatDisplayDate('2024-09-26', 'pt')}.`,
          '**Escolha o modelo pela RAM do celular.** Regra prática: até cerca de 1.7B com menos de 6 GB de RAM, 3B a partir de 6 GB e 7B a partir de 8 GB. Tamanhos de download no Ollama: qwen3:0.6b 0,52 GB, gemma3:1b 0,81 GB, llama3.2:1b 1,32 GB, qwen3:1.7b 1,36 GB, llama3.2:3b 2,02 GB.',
          'A velocidade depende do chip, do app e do tamanho do modelo; sessões longas gastam bateria e esquentam o celular.',
          'Para análise técnica aprofundada — notas sobre chipsets (Snapdragon, MediaTek, Tensor), limites de segundo plano do Android e tamanhos de modelo: <a href="/pt/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">guia técnico detalhado de Android LLM</a>.',
          'Para opções específicas do Japão com aparelhos Xperia e AQUOS, veja o <a href="/pt/prompt-bites/best-local-llm-apps-japan-android" class="text-primary hover:underline">guia dos melhores apps de LLM para Android no Japão</a>.',
          `Outras duas opções grátis e de código aberto: <a href="https://github.com/google-ai-edge/gallery" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Google AI Edge Gallery</a> é o beta experimental do Google para Android 12 ou superior, com lista própria de modelos e carregamento de modelos próprios (atualizado em ${formatDisplayDate('2026-12-18', 'pt')}). <a href="https://github.com/shubham0204/SmolChat-Android" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">SmolChat</a> roda modelos GGUF no aparelho (atualizado em ${formatDisplayDate('2026-12-23', 'pt')}). O PromptQuorum não testou o SmolChat para esta página.`,
        ],
        image: '/images/best-local-llm-apps-android-battery-ram-hero-pt.webp',
        imageCaption: 'RAM por tamanho de modelo: o que um celular Android precisa',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas rápidas sobre apps Android para LLMs',
        faqs: [
          {
            q: 'O MLC Chat funciona em todos os celulares Android?',
            a: `Não necessariamente. Segundo a <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">documentação do MLC LLM para Android</a>, o APK de demonstração é compilado para o Samsung S23 (Snapdragon 8 Gen 2), exige um aparelho real com GPU móvel e não cita outros modelos testados. Também aponta primeiras respostas lentas em GPUs Adreno com modelos cujo nome termina em _1. Última atualização: ${formatDisplayDate('2024-09-26', 'pt')}.`,
          },
          {
            q: 'Posso usar o Pocketpal sem uma conta no Hugging Face?',
            a: 'Sim. O Pocketpal AI pode baixar modelos GGUF de repositórios públicos do Hugging Face sem conta. Você só precisa de uma conta do Hugging Face para acessar repositórios privados ou restritos.',
          },
          {
            q: 'Como instalo o Ollama no Android pelo Termux?',
            a: 'Instale o Termux pelo F-Droid ou GitHub (a versão do Google Play é experimental). Execute <code>pkg update && pkg install ollama</code>, inicie o servidor com <code>ollama serve &</code> e depois <code>ollama run llama3.2:1b</code>. Modelos maiores precisam de mais RAM. O pacote tem backend Vulkan, mas o uso da GPU depende do aparelho.',
          },
          {
            q: 'Qual app de LLM para Android é melhor para iniciantes?',
            a: 'Na nossa opinião, o PocketPal AI é o mais fácil para começar. Ele é instalado pelo Google Play, oferece modelos para baixar dentro do app e não exige linha de comando. Para outras interfaces, veja o <a href="/pt/prompt-bites/best-frontend-for-ollama" class="text-primary hover:underline">guia dos melhores frontends para Ollama</a>.',
          },
          {
            q: 'Quais modelos o MLC Chat suporta no Android?',
            a: 'A configuração atual de compilação Android do projeto lista Phi-3.5 mini, Qwen3 0.6B e 1.7B, Gemma 2 2B, Llama 3.2 3B e Mistral 7B. O APK de 2024 pode mostrar outra lista. Adicionar outros modelos exige compilar o app.',
          },
          {
            q: 'Posso carregar qualquer modelo GGUF no PocketPal AI?',
            a: 'Você pode adicionar arquivos GGUF do Hugging Face ou do armazenamento, inclusive de repositórios restritos com seu token. O modelo precisa caber na RAM e ser suportado pelo llama.cpp; em aparelhos intermediários comece com Q4_K_M ou menor.',
          },
          {
            q: 'Posso rodar LLMs locais sem censura no Android?',
            a: 'Apps que carregam seus próprios arquivos GGUF, como PocketPal AI, SmolChat ou Termux + Ollama, deixam você escolher o modelo. A forma de responder depende principalmente do modelo escolhido. Leia antes a licença e as regras de uso.',
          },
          {
            q: 'Existe um app oficial do Ollama para Android?',
            a: 'Não. A página <a href="https://ollama.com/download" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">ollama.com/download</a> oferece macOS, Linux e Windows. No Android, use o pacote <code>ollama</code> do Termux ou um app como o PocketPal AI.',
          },
          {
            q: 'Existe LM Studio para Android?',
            a: 'Não. O app móvel do LM Studio, o Locally, é para iPhone e iPad (<a href="https://lmstudio.ai/blog/locally-lm-link" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">lmstudio.ai</a>). No Android, rode os modelos no próprio aparelho com um app como o PocketPal AI.',
          },
          {
            q: 'Onde baixo o APK de um app de LLM local?',
            a: 'O PocketPal AI está no Google Play e tem APK nos releases do GitHub. O Google AI Edge Gallery está no Google Play e tem APK no GitHub. O MLC Chat é um APK dos releases do GitHub da mlc-ai. Baixe APKs só das páginas dos projetos.',
          },
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    title: 'أي تطبيق ⁨LLM⁩ محلي تثبّته أولاً على ⁨Android⁩؟',
    seoTitle: '⁨LLM⁩ محلي على ⁨Android⁩: أي تطبيق تثبّته أولاً؟',
    metaDescription: 'إجابة قصيرة: ابدأ بـ PocketPal AI. يناسب Termux + Ollama سطر الأوامر، وMLC Chat ملف APK دون تحديث للتطبيق منذ 2024. التثبيت والذاكرة والتحديثات.',
    heroImage: '/images/best-local-llm-apps-android-app-comparison-hero-ar.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-26',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'مبتدئ',
    audience: 'مستخدمو Android الذين يشغّلون النماذج اللغوية الكبيرة على هواتفهم',
    parentArticle: '/power-local-llm/best-local-llm-apps-android',
    siblingBites: ['best-frontend-for-ollama', 'jan-vs-lm-studio'],
    is_living_page: false,
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل تطبيقات النماذج اللغوية الكبيرة المحلية لنظام Android؟',
        answer: `الأنسب لمعظم المستخدمين البدء بـ PocketPal AI: فهو مجاني على Google Play، ويشغّل نماذج GGUF على الهاتف ويعمل دون اتصال بعد تنزيل النموذج. أما Termux + Ollama فللمطورين الذين يريدون أوامر Ollama على الهاتف. ويُثبَّت MLC Chat من ملف APK وليس من Google Play، ولم يتلقَّ التطبيق أي تحديث منذ ${formatDisplayDate('2024-09-26', 'ar')}.`,
        bullets: [
          'PocketPal AI: ثبّته من Google Play وأضف نماذج GGUF من Hugging Face',
          'Termux + Ollama: أوامر Ollama في الطرفية، وأكثرها إعدادًا',
          `MLC Chat: تثبيت من APK، بلا تحديث للتطبيق منذ ${formatDisplayDate('2024-09-26', 'ar')}، فتحقق قبل الاعتماد عليه`,
        ],
        updatedDate: '2026-12-26',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        callouts: [
          { type: 'warning', text: `⚠️ لم يتلقَّ تطبيق MLC Chat أي تحديث منذ ${formatDisplayDate('2024-09-26', 'ar')}. قد لا يكون قيد الصيانة، فتحقق قبل الاعتماد عليه. أما محرك MLC LLM الأساسي فما زال قيد التطوير.` },
        ],
        items: [
          `PocketPal AI مجاني برخصة MIT، يُثبَّت من Google Play ويشغّل نماذج GGUF دون اتصال. آخر تحديث: ${formatDisplayDate('2026-12-22', 'ar')}.`,
          `يمنحك Termux + Ollama سطر أوامر Ollama على الهاتف. آخر تحديث لحزمة <code>ollama</code> في Termux: ${formatDisplayDate('2026-12-25', 'ar')}.`,
          `يتوفر MLC Chat كملف APK في إصدارات MLC على GitHub، ولا تذكر وثائقه صفحة على Play Store. آخر تحديث للتطبيق: ${formatDisplayDate('2024-09-26', 'ar')}.`,
          'قاعدة تقريبية للذاكرة: نماذج حتى نحو 1.7B لأقل من 6 GB، و3B ابتداءً من 6 GB، و7B ابتداءً من 8 GB.',
        ],
      },
      body1: {
        title: 'الخيارات الثلاثة',
        content: [
          '<strong>هل تريد التحليل التقني المعمّق؟</strong> مقارنة 6 تطبيقات بحسب وثائقها مع ملاحظات المعالجات وقيود الخلفية في Android: <a href="/ar/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">دليل Android LLM التقني المفصّل</a>. هذه الصفحة تقدّم الإجابة السريعة "أيّ تطبيق تثبّت؟".',
          '**ثلاث طرق عملية لتشغيل نموذج لغوي محلي على Android هي PocketPal AI وTermux مع Ollama وMLC Chat.** بعد تنزيل النموذج تجري المحادثة على الهاتف دون مفتاح API أو اتصال بالإنترنت.',
          `<a href="https://github.com/a-ghorbani/pocketpal-ai" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">PocketPal AI</a> تطبيق مفتوح المصدر (MIT) للمطوّر a-ghorbani، وليس من منتجات Hugging Face. يشغّل نماذج GGUF عبر llama.cpp، ويذكر مسارين على Android للمعالج الرسومي (OpenCL على Adreno) ووحدة Qualcomm Hexagon NPU، ويضيف النماذج من Hugging Face أو من التخزين المحلي. ويضيف شراء اختياري لمرة واحدة، PocketPal Plus، الصوت دون استخدام اليدين وخادم API محليًا. أما البحث على الويب أو الخادم البعيد فيرسلان البيانات خارج الهاتف إن فعّلتهما. آخر تحديث: ${formatDisplayDate('2026-12-22', 'ar')}.`,
          `<a href="https://github.com/termux/termux-app" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Termux</a> تطبيق طرفية. يوصي القائمون عليه بـ F-Droid أو GitHub لأن نسخة Google Play تجريبية وتنقصها مزايا. وتُبنى حزمة <code>ollama</code> في Termux مع واجهة Vulkan، لكن استخدامها لمعالج الرسوم يعتمد على الشريحة وبرنامج التشغيل، ولم يختبر PromptQuorum ذلك. آخر تحديث لـ Termux: ${formatDisplayDate('2026-12-25', 'ar')}.`,
          `يطوّر MLC Chat فريق MLC AI. وتوفر <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">وثائق MLC LLM لنظام Android</a> ملف APK تجريبيًا وتذكر أنه مبني لهاتف Samsung S23 (Snapdragon 8 Gen 2). آخر تحديث للتطبيق: ${formatDisplayDate('2024-09-26', 'ar')}.`,
        ],
        columns: ['التطبيق', 'جهد الإعداد', 'مرونة النماذج', 'آخر تحديث'],
        rows: [
          { 'التطبيق': 'PocketPal AI', 'جهد الإعداد': 'سهل (Google Play)', 'مرونة النماذج': 'GGUF من Hugging Face', 'آخر تحديث': `${formatDisplayDate('2026-12-22', 'ar')}` },
          { 'التطبيق': 'Termux + Ollama', 'جهد الإعداد': 'متقدم (سطر الأوامر)', 'مرونة النماذج': 'مكتبة Ollama', 'آخر تحديث': `${formatDisplayDate('2026-12-25', 'ar')}` },
          { 'التطبيق': 'MLC Chat', 'جهد الإعداد': 'متوسط (ملف APK)', 'مرونة النماذج': 'نماذج مدمجة في التطبيق', 'آخر تحديث': `${formatDisplayDate('2024-09-26', 'ar')}` },
        ],
        image: '/images/best-local-llm-apps-android-app-comparison-hero-ar.webp',
        imageCaption: 'تطبيقات النماذج المحلية على Android: جهد الإعداد ومرونة النماذج',
      },
      body2: {
        title: 'أيها تثبّت أولًا',
        content: [
          `**ابدأ بـ PocketPal AI إن كان هذا أول إعداد لك.** انتقل إلى Termux + Ollama إذا أردت الأوامر أو النصوص البرمجية أو واجهة API محلية. ولا تختر MLC Chat إلا إذا قبلت تثبيت APK يدويًا وتطبيقًا بلا تحديث منذ ${formatDisplayDate('2024-09-26', 'ar')}.`,
          '**اختر النموذج حسب ذاكرة هاتفك.** قاعدة تقريبية: حتى نحو 1.7B لأقل من 6 GB من الذاكرة، و3B ابتداءً من 6 GB، و7B ابتداءً من 8 GB. أحجام التنزيل في Ollama: ‏qwen3:0.6b 0.52 GB، ‏gemma3:1b 0.81 GB، ‏llama3.2:1b 1.32 GB، ‏qwen3:1.7b 1.36 GB، ‏llama3.2:3b 2.02 GB.',
          'تعتمد السرعة على الشريحة والتطبيق وحجم النموذج، وتستنزف الجلسات الطويلة البطارية وترفع حرارة الهاتف.',
          'للتحليل التقني المعمّق — ملاحظات المعالجات (Snapdragon وMediaTek وTensor) وقيود الخلفية في Android وأحجام النماذج: <a href="/ar/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">دليل Android LLM التقني المفصّل</a>.',
          'لخيارات خاصة باليابان وأجهزة Xperia وAQUOS راجع <a href="/ar/prompt-bites/best-local-llm-apps-japan-android" class="text-primary hover:underline">دليل أفضل تطبيقات النماذج على Android في اليابان</a>.',
          `خياران آخران مجانيان مفتوحا المصدر: <a href="https://github.com/google-ai-edge/gallery" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Google AI Edge Gallery</a> نسخة تجريبية من Google لنظام Android 12 فأحدث، بقائمة نماذج خاصة وتحميل نماذجك (آخر تحديث ${formatDisplayDate('2026-12-18', 'ar')}). ويشغّل <a href="https://github.com/shubham0204/SmolChat-Android" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">SmolChat</a> نماذج GGUF على الجهاز (آخر تحديث ${formatDisplayDate('2026-12-23', 'ar')}). لم يختبر PromptQuorum تطبيق SmolChat لهذه الصفحة.`,
        ],
        image: '/images/best-local-llm-apps-android-battery-ram-hero-ar.webp',
        imageCaption: 'الذاكرة حسب حجم النموذج: ما يحتاجه هاتف Android',
      },
      faq: {
        id: 'faq',
        title: 'أسئلة سريعة حول تطبيقات Android للنماذج اللغوية الكبيرة',
        faqs: [
          {
            q: 'هل يعمل MLC Chat على جميع هواتف Android؟',
            a: `ليس بالضرورة. وفق <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">وثائق MLC LLM لنظام Android</a>، ملف APK التجريبي مبني لهاتف Samsung S23 (Snapdragon 8 Gen 2) ويتطلب هاتفًا فعليًا بمعالج رسومي محمول، ولا تذكر أجهزة أخرى مختبرة. كما تشير إلى بطء أول رد على معالجات Adreno مع النماذج المنتهية بـ _1. آخر تحديث للتطبيق: ${formatDisplayDate('2024-09-26', 'ar')}.`,
          },
          {
            q: 'هل يمكنني استخدام Pocketpal بدون حساب Hugging Face؟',
            a: 'نعم. يستطيع Pocketpal AI تنزيل نماذج GGUF من مستودعات Hugging Face العامة بدون حساب. تحتاج إلى حساب Hugging Face فقط للوصول إلى المستودعات الخاصة أو المقيّدة.',
          },
          {
            q: 'كيف أثبّت Ollama على Android عبر Termux؟',
            a: 'ثبّت Termux من F-Droid أو GitHub (نسخة Google Play تجريبية). نفّذ <code>pkg update && pkg install ollama</code> ثم شغّل الخادم بـ <code>ollama serve &</code> ثم نفّذ <code>ollama run llama3.2:1b</code>. النماذج الأكبر تحتاج ذاكرة أكثر. تتضمن الحزمة واجهة Vulkan، لكن استخدام معالج الرسوم يعتمد على هاتفك.',
          },
          {
            q: 'أي تطبيق نماذج لغوية على Android أفضل للمبتدئين؟',
            a: 'في رأينا، PocketPal AI هو الأسهل للبدء. يُثبَّت من Google Play ويعرض نماذج للتنزيل داخل التطبيق ولا يحتاج إلى سطر أوامر. لواجهات محادثة أخرى راجع <a href="/ar/prompt-bites/best-frontend-for-ollama" class="text-primary hover:underline">دليل أفضل واجهات Ollama</a>.',
          },
          {
            q: 'ما النماذج التي يدعمها MLC Chat على Android؟',
            a: 'تسرد إعدادات البناء الحالية لنسخة Android في المشروع Phi-3.5 mini وQwen3 0.6B و1.7B وGemma 2 2B وLlama 3.2 3B وMistral 7B. وقد تعرض نسخة APK من 2024 قائمة مختلفة. وإضافة نماذج أخرى تتطلب بناء التطبيق بنفسك.',
          },
          {
            q: 'هل يمكنني تحميل أي نموذج GGUF في PocketPal AI؟',
            a: 'يمكنك إضافة ملفات GGUF من Hugging Face أو التخزين المحلي، ومن المستودعات المقيّدة باستخدام رمز الوصول. لكن يجب أن يتسع النموذج في الذاكرة وأن يدعمه llama.cpp، وعلى الهواتف المتوسطة ابدأ بـ Q4_K_M أو أصغر.',
          },
          {
            q: 'هل يمكنني تشغيل نماذج محلية غير خاضعة للرقابة على Android؟',
            a: 'التطبيقات التي تحمّل ملفات GGUF الخاصة بك، مثل PocketPal AI أو SmolChat أو Termux + Ollama، تتيح لك اختيار النموذج. وطريقة الإجابة تعتمد أساسًا على النموذج المختار. اقرأ رخصته وقواعد استخدامه أولًا.',
          },
          {
            q: 'هل يوجد تطبيق Ollama رسمي لنظام Android؟',
            a: 'لا. تقدم صفحة <a href="https://ollama.com/download" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">ollama.com/download</a> نسخ macOS وLinux وWindows. على Android استخدم حزمة <code>ollama</code> في Termux أو تطبيقًا مثل PocketPal AI.',
          },
          {
            q: 'هل يتوفر LM Studio على Android؟',
            a: 'لا. تطبيق LM Studio المحمول Locally مخصص لـ iPhone وiPad (<a href="https://lmstudio.ai/blog/locally-lm-link" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">lmstudio.ai</a>). على Android شغّل النماذج على الجهاز بتطبيق مثل PocketPal AI.',
          },
          {
            q: 'من أين أحصل على ملف APK لتطبيق نماذج محلية؟',
            a: 'PocketPal AI متوفر على Google Play وله ملف APK في إصداراته على GitHub. وGoogle AI Edge Gallery على Google Play وفي GitHub كملف APK. وMLC Chat ملف APK من إصدارات mlc-ai على GitHub. نزّل ملفات APK من صفحات المشاريع فقط.',
          },
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    title: 'Android에서 어떤 로컬 LLM 앱을 먼저 설치할까요?',
    seoTitle: 'Android 로컬 LLM 앱: 무엇을 먼저 설치할까',
    metaDescription: '짧은 답: PocketPal AI부터 시작하세요. Termux + Ollama는 명령줄용, MLC Chat은 2024년 이후 앱 업데이트가 없는 APK입니다. 설치, RAM, 업데이트 현황.',
    heroImage: '/images/best-local-llm-apps-android-app-comparison-hero-ko.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-26',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: '초급',
    audience: 'Android 기기에서 LLM을 실행하는 사용자',
    parentArticle: '/power-local-llm/best-local-llm-apps-android',
    siblingBites: ['best-frontend-for-ollama', 'jan-vs-lm-studio'],
    is_living_page: false,
    quickAnswerTop: {
      ko: {
        question: 'Android용 최고의 로컬 LLM 앱은 무엇입니까?',
        answer: `대부분의 사용자에게는 PocketPal AI로 시작하시기를 권합니다. Google Play에서 무료로 설치할 수 있고, 휴대폰에서 GGUF 모델을 실행하며, 모델을 내려받은 뒤에는 오프라인으로 작동합니다. Termux + Ollama는 휴대폰에서 Ollama 명령을 쓰려는 개발자에게 적합합니다. MLC Chat은 Google Play가 아닌 APK로 설치하며, ${formatDisplayDate('2024-09-26', 'ko')} 이후 앱 업데이트가 없습니다.`,
        bullets: [
          'PocketPal AI: Google Play에서 설치하고 Hugging Face의 GGUF 모델 추가',
          'Termux + Ollama: 터미널에서 Ollama 명령 사용, 설정이 가장 복잡함',
          `MLC Chat: APK 설치, ${formatDisplayDate('2024-09-26', 'ko')} 이후 업데이트 없음. 사용 전 확인 필요`,
        ],
        updatedDate: '2026-12-26',
      },
    },
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'Android에서 로컬 LLM을 실행하려면 대부분 PocketPal AI로 시작하고, 개발자는 Termux + Ollama를 선택하면 됩니다.',
      },
      {
        type: 'plain-terms',
        text: '로컬 LLM 앱은 인터넷 연결 없이 Android 스마트폰에서 AI 언어 모델을 직접 실행하는 애플리케이션입니다. PocketPal AI는 Google Play에서 설치해 Hugging Face의 GGUF 모델을 고를 수 있고, MLC Chat은 APK로 설치하며, Termux + Ollama는 개발자 수준의 완전한 제어를 제공합니다.',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Android용 최고의 로컬 LLM 앱은 무엇입니까?',
      description: 'Android에서 로컬 LLM을 실행하는 최고의 앱 비교: PocketPal AI, Termux + Ollama, MLC Chat.',
      inLanguage: 'ko',
      url: 'https://www.promptquorum.com/ko/prompt-bites/best-local-llm-apps-android',
      datePublished: '2026-05-18',
      dateModified: '2026-12-26',
      'proficiencyLevel': '초급',
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '홈',
          item: '[www.promptquorum.com/ko](https://www.promptquorum.com/ko)',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Prompt Bites',
          item: '[www.promptquorum.com/ko/prompt-bites](https://www.promptquorum.com/ko/prompt-bites)',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Android용 최고의 로컬 LLM 앱',
          item: '[www.promptquorum.com/ko/prompt-bites/best-local-llm-apps-android](https://www.promptquorum.com/ko/prompt-bites/best-local-llm-apps-android)',
        },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        callouts: [
          { type: 'warning', text: `⚠️ MLC Chat 앱은 ${formatDisplayDate('2024-09-26', 'ko')} 이후 업데이트가 없습니다. 유지 관리가 중단되었을 수 있으므로 사용 전에 확인하시기 바랍니다. 기반 엔진인 MLC LLM은 계속 개발되고 있습니다.` },
        ],
        items: [
          `PocketPal AI는 MIT 라이선스의 무료 앱으로, Google Play에서 설치하며 GGUF 모델을 오프라인으로 실행합니다. 최근 업데이트: ${formatDisplayDate('2026-12-22', 'ko')}.`,
          `Termux + Ollama는 휴대폰에서 Ollama 명령줄을 제공합니다. Termux <code>ollama</code> 패키지의 최근 업데이트: ${formatDisplayDate('2026-12-25', 'ko')}.`,
          `MLC Chat은 MLC의 GitHub 릴리스에서 APK로 받습니다. 공식 문서에는 Play 스토어 페이지가 안내되어 있지 않습니다. 앱 최근 업데이트: ${formatDisplayDate('2024-09-26', 'ko')}.`,
          'RAM 경험칙: 휴대폰 RAM 6GB 미만은 약 1.7B까지, 6GB부터 3B, 8GB부터 7B.',
        ],
      },
      body1: {
        title: '세 가지 선택지',
        content: [
          '<strong>기술적인 상세 분석이 필요하신가요?</strong> 각 앱의 문서를 바탕으로 한 6개 Android LLM 앱 비교, 칩셋 안내, Android 백그라운드 제한은 <a href="/ko/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">심층 Android LLM 기술 가이드</a>를 참조하세요. 이 페이지는 "어떤 앱을 설치할지" 빠른 답변을 제공합니다.',
          '**Android에서 로컬 LLM을 실행하는 실용적인 방법은 PocketPal AI, Termux + Ollama, MLC Chat의 세 가지입니다.** 모델을 내려받은 뒤에는 API 키나 인터넷 연결 없이 휴대폰에서 대화할 수 있습니다.',
          `<a href="https://github.com/a-ghorbani/pocketpal-ai" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">PocketPal AI</a>는 개발자 a-ghorbani의 오픈 소스(MIT) 앱이며 Hugging Face 제품이 아닙니다. llama.cpp로 GGUF 모델을 실행하고, Android에서는 GPU(Adreno의 OpenCL)와 Qualcomm Hexagon NPU 경로를 안내합니다. 모델은 Hugging Face나 내부 저장소에서 추가합니다. 선택형 일회성 구매인 PocketPal Plus는 핸즈프리 음성과 로컬 API 서버를 더합니다. 웹 검색이나 원격 서버를 켜면 데이터가 휴대폰 밖으로 전송됩니다. 최근 업데이트: ${formatDisplayDate('2026-12-22', 'ko')}.`,
          `<a href="https://github.com/termux/termux-app" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Termux</a>는 터미널 앱입니다. Google Play 버전은 실험적이고 기능이 빠져 있어 개발자들은 F-Droid나 GitHub를 권장합니다. Termux의 <code>ollama</code> 패키지는 Vulkan 백엔드로 빌드되지만, GPU 사용 여부는 칩과 드라이버에 따라 다르며 PromptQuorum은 이를 테스트하지 않았습니다. Termux 최근 업데이트: ${formatDisplayDate('2026-12-25', 'ko')}.`,
          `MLC Chat은 MLC AI 팀이 개발합니다. <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">MLC LLM Android 문서</a>는 데모 APK를 제공하며 Samsung S23(Snapdragon 8 Gen 2)용으로 빌드되었다고 안내합니다. 앱 최근 업데이트: ${formatDisplayDate('2024-09-26', 'ko')}.`,
        ],
        columns: ['앱', '설정 난이도', '모델 유연성', '최근 업데이트'],
        rows: [
          { '앱': 'PocketPal AI', '설정 난이도': '쉬움 (Google Play)', '모델 유연성': 'Hugging Face의 GGUF', '최근 업데이트': `${formatDisplayDate('2026-12-22', 'ko')}` },
          { '앱': 'Termux + Ollama', '설정 난이도': '고급 (CLI)', '모델 유연성': 'Ollama 라이브러리', '최근 업데이트': `${formatDisplayDate('2026-12-25', 'ko')}` },
          { '앱': 'MLC Chat', '설정 난이도': '중간 (APK 설치)', '모델 유연성': '앱에 포함된 모델', '최근 업데이트': `${formatDisplayDate('2024-09-26', 'ko')}` },
        ],
        image: '/images/best-local-llm-apps-android-app-comparison-hero-ko.webp',
        imageCaption: 'Android 로컬 LLM 앱: 설정 난이도와 모델 유연성',
      },
      body2: {
        title: '어떤 앱을 먼저 설치해야 합니까',
        content: [
          `**처음 설정하신다면 PocketPal AI로 시작하시기 바랍니다.** 명령, 스크립트, 로컬 API가 필요하면 Termux + Ollama로 넘어가십시오. MLC Chat은 APK 수동 설치와 ${formatDisplayDate('2024-09-26', 'ko')} 이후 업데이트가 없는 점을 받아들일 때만 선택하시기 바랍니다.`,
          '**휴대폰 RAM에 맞춰 모델을 고르십시오.** 경험칙은 RAM 6GB 미만이면 약 1.7B까지, 6GB부터 3B, 8GB부터 7B입니다. Ollama 다운로드 크기: qwen3:0.6b 0.52 GB, gemma3:1b 0.81 GB, llama3.2:1b 1.32 GB, qwen3:1.7b 1.36 GB, llama3.2:3b 2.02 GB.',
          '속도는 칩, 앱, 모델 크기에 따라 다르며, 오래 사용하면 배터리가 소모되고 휴대폰이 뜨거워집니다.',
          '칩셋(Snapdragon, MediaTek, Tensor) 안내, Android 백그라운드 제한, 모델 크기 기준은 <a href="/ko/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">심층 Android LLM 기술 가이드</a>를 참조하시기 바랍니다.',
          'Xperia와 AQUOS 기기를 포함한 일본용 앱 선택지는 <a href="/ko/prompt-bites/best-local-llm-apps-japan-android" class="text-primary hover:underline">일본 Android LLM 앱 가이드</a>를 참조하시기 바랍니다.',
          `그 밖의 무료 오픈 소스 선택지 두 가지가 있습니다. <a href="https://github.com/google-ai-edge/gallery" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Google AI Edge Gallery</a>는 Android 12 이상을 위한 Google의 실험적 베타로, 자체 모델 목록과 사용자 모델 불러오기를 지원합니다(최근 업데이트 ${formatDisplayDate('2026-12-18', 'ko')}). <a href="https://github.com/shubham0204/SmolChat-Android" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">SmolChat</a>은 GGUF 모델을 기기에서 실행합니다(최근 업데이트 ${formatDisplayDate('2026-12-23', 'ko')}). PromptQuorum은 이 페이지를 위해 SmolChat을 테스트하지 않았습니다.`,
        ],
        image: '/images/best-local-llm-apps-android-battery-ram-hero-ko.webp',
        imageCaption: '모델 크기별 RAM: Android 휴대폰에 필요한 용량',
      },
      faq: {
        id: 'faq',
        title: 'Android LLM 앱에 관한 자주 묻는 질문',
        faqs: [
          {
            q: 'MLC Chat은 모든 Android 휴대폰에서 작동합니까?',
            a: `반드시 그렇지는 않습니다. <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">MLC LLM Android 문서</a>에 따르면 데모 APK는 Samsung S23(Snapdragon 8 Gen 2)용으로 빌드되었고 모바일 GPU가 있는 실제 기기가 필요하며, 다른 테스트 기기는 안내되어 있지 않습니다. Adreno GPU에서는 이름이 _1로 끝나는 모델의 첫 응답이 느린 문제도 알려져 있습니다. 앱 최근 업데이트: ${formatDisplayDate('2024-09-26', 'ko')}.`,
          },
          {
            q: 'Hugging Face 계정 없이 Pocketpal을 사용할 수 있습니까?',
            a: '네, 가능합니다. Pocketpal AI는 계정 없이도 Hugging Face의 공개 저장소에서 GGUF 모델을 다운로드할 수 있습니다. Hugging Face 계정은 비공개 또는 제한된 저장소에 접근할 때만 필요합니다.',
          },
          {
            q: 'Termux를 통해 Android에 Ollama를 설치하려면 어떻게 합니까?',
            a: 'F-Droid나 GitHub에서 Termux를 설치하십시오(Google Play 버전은 실험적). <code>pkg update && pkg install ollama</code>를 실행하고 <code>ollama serve &</code>로 서버를 시작한 다음 <code>ollama run llama3.2:1b</code>를 실행합니다. 큰 모델일수록 RAM이 더 필요합니다. Vulkan 백엔드가 포함되지만 GPU 사용은 기기에 따라 다릅니다.',
          },
          {
            q: '초보자에게 가장 적합한 Android LLM 앱은 무엇입니까?',
            a: '저희 판단으로는 PocketPal AI가 시작하기 가장 쉽습니다. Google Play에서 설치하고 앱 안에서 모델을 내려받을 수 있으며 명령줄이 필요 없습니다. 다른 채팅 인터페이스는 <a href="/ko/prompt-bites/best-frontend-for-ollama" class="text-primary hover:underline">Ollama 프론트엔드 가이드</a>를 참조하시기 바랍니다.',
          },
          {
            q: 'MLC Chat은 Android에서 어떤 모델을 지원합니까?',
            a: '프로젝트의 현재 Android 빌드 설정에는 Phi-3.5 mini, Qwen3 0.6B와 1.7B, Gemma 2 2B, Llama 3.2 3B, Mistral 7B가 있습니다. 2024년 데모 APK에는 다른 목록이 보일 수 있습니다. 다른 모델을 추가하려면 앱을 직접 빌드해야 합니다.',
          },
          {
            q: 'Pocketpal AI에서 임의의 GGUF 모델을 로드할 수 있습니까?',
            a: 'Hugging Face나 내부 저장소의 GGUF 파일을 추가할 수 있고, 액세스 토큰이 있으면 제한 저장소도 사용할 수 있습니다. 다만 모델이 RAM에 들어가고 llama.cpp가 지원해야 합니다. 중급 기기에서는 Q4_K_M 이하부터 시작하시기 바랍니다.',
          },
          {
            q: 'Android에서 무검열 로컬 LLM을 실행할 수 있습니까?',
            a: 'PocketPal AI, SmolChat, Termux + Ollama처럼 직접 GGUF 파일을 불러오는 앱에서는 모델을 선택할 수 있습니다. 답변 방식은 주로 선택한 모델에 달려 있습니다. 먼저 라이선스와 이용 규칙을 확인하시기 바랍니다.',
          },
          {
            q: 'Android용 공식 Ollama 앱이 있습니까?',
            a: '없습니다. <a href="https://ollama.com/download" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">ollama.com/download</a>에서는 macOS, Linux, Windows를 제공합니다. Android에서는 Termux의 <code>ollama</code> 패키지나 PocketPal AI 같은 앱을 사용하시기 바랍니다.',
          },
          {
            q: 'Android용 LM Studio가 있습니까?',
            a: '없습니다. LM Studio의 모바일 앱 Locally는 iPhone과 iPad용입니다(<a href="https://lmstudio.ai/blog/locally-lm-link" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">lmstudio.ai</a>). Android에서는 PocketPal AI 같은 앱으로 기기에서 모델을 실행하시기 바랍니다.',
          },
          {
            q: '로컬 LLM 앱의 APK는 어디에서 받습니까?',
            a: 'PocketPal AI는 Google Play에 있으며 GitHub 릴리스에도 APK가 있습니다. Google AI Edge Gallery는 Google Play와 GitHub의 APK로 제공됩니다. MLC Chat은 mlc-ai GitHub 릴리스의 APK입니다. APK는 각 프로젝트의 공식 페이지에서만 받으십시오.',
          },
        ],
      },
      relatedReading: {
        title: '관련 자료',
        items: [
          '[Ollama 최고의 프론트엔드 비교](/ko/prompt-bites/best-frontend-for-ollama)',
          '[Jan vs LM Studio 비교](/ko/prompt-bites/jan-vs-lm-studio)',
          '[Android LLM 심층 기술 가이드 — 칩셋 안내, 6개 앱 비교](/ko/power-local-llm/best-local-llm-apps-android)',
        ],
      },
    },
  },
}
