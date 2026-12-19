import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/convert-ollama-model-to-mlx-overview-hero-en.webp',
    title: 'How to Convert Ollama Models to MLX Format',
    dateModified: '2026-12-18',
    seoTitle: 'Convert Ollama, GGUF or Safetensors to MLX (2026)',
    metaDescription: 'mlx-lm cannot convert Ollama or GGUF files directly. Get a ready model from mlx-community or convert Hugging Face safetensors with mlx_lm.convert.',
    publishDate: '2026-05-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-04-17',
    last_full_refresh: '2026-12-18',
    current_models_mentioned: ['Llama 3', 'Qwen3.5', 'Mistral', 'DeepSeek V4.1 Flash'],
    current_hardware_mentioned: ['Apple Silicon'],
    educationalLevel: 'Intermediate',
    audience: 'Mac developers wanting MLX-format models from the Ollama ecosystem',
    parentArticle: '/local-llms/apple-silicon-local-llm-guide-2026',
    siblingBites: ['mlx-vs-ollama-vs-llamacpp', 'ollama-mlx-apple-silicon', 'ollama-vs-lm-studio'],
    is_living_page: false,
    leadAnswerBlock: '<strong>mlx-lm cannot read the Ollama store.</strong> Get a ready MLX model from mlx-community, or convert the original safetensors from Hugging Face with mlx_lm.convert on a Mac.',
    quickAnswerTop: {
      en: {
        question: 'How do you convert an Ollama model to MLX format?',
        answer: 'You cannot point mlx-lm at an Ollama model. Find the same model on Hugging Face instead: download a pre-converted MLX version from the mlx-community organization, or convert the original safetensors weights with mlx_lm.convert. Popular families such as Llama 3, Qwen and Mistral already have MLX versions there.',
        bullets: [
          'You cannot convert Ollama models directly — the model format is different',
          'Pre-converted MLX models exist at huggingface.co/mlx-community for most popular models',
          'To convert yourself: run mlx_lm.convert on safetensors weights (GGUF files are not accepted)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'mlx-lm cannot read ~/.ollama/models',
          'The mlx-community organization on Hugging Face has pre-converted MLX versions of Llama 3, Qwen, Mistral, Phi, Gemma, DeepSeek, and many others — check there first before converting',
          'If a pre-converted version does not exist, take the repo ID of the original SafeTensors weights on Hugging Face and run mlx_lm.convert — add -q to quantize during conversion',
          'Ollama keeps models in its own store at ~/.ollama/models — mlx-lm cannot read it, even though Ollama 0.19 and later can run some models on MLX itself',
        ],
      },
      identify: {
        title: 'Before Step 1: Identify Your Ollama Model',
        content: [
          'Note the exact model before you search Hugging Face. <code>ollama ls</code> lists installed models, and <code>ollama show MODEL</code> prints details such as architecture, parameter count, quantization and, where the model ships one, the licence text.',
          'Search for the same family, size and variant (base or instruct). An Ollama tag is not a Hugging Face repo ID, so compare the names yourself.',
        ],
        codeBlock: 'ollama ls\nollama show llama3',
        codeLanguage: 'bash',
      },
      body1: {
        title: 'Step 1: Check for a Pre-Converted MLX Model',
        snippetBlocks: [
          { type: 'one-sentence', text: 'To get an Ollama model onto MLX, find the same model on Hugging Face and either download an mlx-community build or convert its safetensors weights with mlx_lm.convert.' },
          { type: 'plain-terms', text: 'In plain terms: you do not move Ollama\'s copy over; you fetch the model again in a form MLX can read.' },
        ],
        content: [
          'Before converting anything, visit <a href="https://huggingface.co/mlx-community" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'mlx-community\',source_page:window.location.pathname,language:\'en\'})}catch(e){}" class="text-primary hover:underline">huggingface.co/mlx-community</a>. The community maintains hundreds of models already converted and quantized for MLX. Search by model name — if it exists there, installing it takes one command and no conversion.',
          'If a pre-converted version exists, run the model directly with mlx-lm:',
          'mlx-lm runs on Apple Silicon. The example below is the base (non-chat) Llama 3 8B under the Meta Llama 3 Community License; for chat use, pick an instruct build such as <code>mlx-community/Meta-Llama-3-8B-Instruct-4bit</code>.',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.generate --model mlx-community/Meta-Llama-3-8B-4bit --prompt "Hello"',
        codeLanguage: 'bash',
      },
      body2: {
        title: 'Step 2: Convert a Model Yourself (if not pre-converted)',
        content: [
          'If the model you want is not in mlx-community, take the repo ID of the original SafeTensors weights on the model author\'s Hugging Face page (not from mlx-community) and run the converter. The <code>-q</code> flag applies 4-bit quantization during conversion:',
          'Conversion time depends on model size, download speed and your Mac. The output is a directory of .safetensors shards plus an mlx-compatible tokenizer config.',
          'The converter also accepts <code>--q-bits</code> (bits per weight, such as 8), <code>--q-group-size</code>, and <code>--q-mode</code> (<code>affine</code> by default; <code>mxfp4</code>, <code>nvfp4</code> and <code>mxfp8</code> are also available). Run <code>mlx_lm.convert --help</code> to list every option in your installed version of <a href="https://github.com/ml-explore/mlx-lm" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">mlx-lm</a>. These three take effect only together with <code>-q</code>, for example <code>-q --q-bits 8</code>.',
          '<code>--hf-path</code> accepts a Hugging Face repo ID or a local folder, so a separate download is not required. The <code>--mlx-path</code> folder must not exist yet. Test the result with <code>mlx_lm.generate --model ./converted-model --prompt &quot;Hello&quot;</code>.',
          'A converted copy stays under the original model\'s licence. Read the model card before you use it, and upload it with <code>--upload-repo</code> only if that licence allows redistribution. mlx-lm also points to the <a href="https://huggingface.co/spaces/mlx-community/mlx-my-repo" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">mlx-my-repo Space</a>, which converts Hub models on Hugging Face instead of on your Mac.',
          'These flags match mlx-lm 0.32.2 (Python 3.11 or later).',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.convert --hf-path original-org/model-name --mlx-path ./converted-model -q',
        codeLanguage: 'bash',
      },
      gguf: {
        title: 'Converting GGUF Files to MLX',
        content: [
          '<code>mlx_lm.convert</code> reads Hugging Face model folders with safetensors weights, not GGUF files. If the original weights are available, convert those: a GGUF file is often already quantized, and that quality loss carries over.',
          'For a model that exists only as GGUF, the third-party tool <a href="https://pypi.org/project/gguf2mlx/" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">gguf2mlx</a> (Apache-2.0) converts supported architectures into a folder mlx-lm can load, according to its developer. It is not part of mlx-lm, it rejects some architectures, and PromptQuorum has not tested it. PyPI lists it as beta. Its default output is unquantized FP16 or BF16, so plan disk space.',
        ],
        codeBlock: 'pip install gguf2mlx\ngguf2mlx --input model.gguf --output ./mlx-model',
        codeLanguage: 'bash',
      },
      errors: {
        title: 'Common Conversion Errors',
        items: [
          '<strong>No safetensors found:</strong> the repo or folder holds no safetensors weights, for example because it only contains GGUF files.',
          '<strong>Cannot save to the path, it already exists:</strong> remove the output folder or choose a new <code>--mlx-path</code>.',
          '<strong>Access denied on a gated model:</strong> accept the terms on the model page, then sign in with <code>hf auth login</code>.',
          '<strong>Model needs custom code:</strong> add <code>--trust-remote-code</code> only if you trust the repository, because this runs code from it.',
          '<strong>Architecture not supported:</strong> update with <code>pip install -U mlx-lm</code> and check that mlx-lm supports the model family.',
        ],
      },
      body3: {
        title: 'Ollama\'s MLX backend does not replace conversion',
        content: [
          'Ollama 0.19, announced on March 30, 2026, added an MLX-based engine for Apple Silicon. <a href="https://ollama.com/blog/mlx" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">Ollama\'s announcement</a> describes it as a preview for Macs with more than 32 GB of unified memory, launched with Qwen3.5-35B-A3B. Since <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">version 0.40</a> (September 25, 2026), Ollama\'s release notes say model architectures supported by the MLX runtime run on MLX automatically on Apple Silicon.',
          'Ollama does not document a way to export its stored models for mlx-lm. To get an MLX model for mlx-lm, the steps above still apply: use a pre-converted mlx-community upload or convert the original Hugging Face weights yourself.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About MLX Model Conversion',
        faqs: [
          {
            q: 'Can I export a model from Ollama and import it into MLX?',
            a: 'No. Ollama keeps downloaded models as hash-named blob files under ~/.ollama/models, while mlx_lm.convert expects a Hugging Face-style folder with safetensors weights. Download the original weights from Hugging Face instead.',
          },
          {
            q: 'Does mlx-lm support GGUF files as conversion input?',
            a: 'No. mlx_lm.convert loads safetensors weights, so a GGUF-only repo fails, with a missing config.json error or “No safetensors found”. Use the original safetensors weights from Hugging Face, or a third-party GGUF converter as described above.',
          },
          {
            q: 'Which models have pre-converted MLX versions?',
            a: 'The mlx-community organization covers most major models: Llama, Qwen, Mistral, Phi, Gemma, DeepSeek V4.1 Flash, and many fine-tunes. Both 4-bit and 8-bit quantized versions are usually available. Visit huggingface.co/mlx-community and search by model family name.',
          },
          {
            q: 'What quantization should I use when converting to MLX?',
            a: 'For 7B–8B models on 16 GB of unified memory and 14B models on 24 GB, 4-bit quantization (the default with the <code>-q</code> flag) is a sensible start. A 7B model then takes roughly 4 GB, which leaves room for macOS and other apps. Consider 8-bit (<code>-q --q-bits 8</code>) with 32 GB or more if you need higher output quality.',
          },
          {
            q: 'Does Ollama now run models on MLX?',
            a: 'Yes. Ollama 0.19, announced on March 30, 2026, added an MLX engine as a preview, and since version 0.40 (September 25, 2026) supported model architectures run on MLX automatically on Apple Silicon. This happens inside Ollama; Ollama does not document exporting its models for use with mlx-lm.',
          },
          {
            q: 'How do I convert safetensors to MLX?',
            a: 'Run mlx_lm.convert --hf-path with a Hugging Face repo ID, or with a local folder that holds config.json, the tokenizer files and the safetensors weights. Add --mlx-path for a new output folder and -q for 4-bit quantization.',
          },
        ],
      },
      relatedReading: {
        title: 'Related Guides',
        items: [
          '[Ollama + MLX on Apple Silicon](/prompt-bites/ollama-mlx-apple-silicon) -- Ollama + MLX on Apple Silicon',
          '[MLX vs Ollama vs llama.cpp on Mac](/prompt-bites/mlx-vs-ollama-vs-llamacpp) -- MLX vs Ollama vs llama.cpp on Mac',
          '[Convert a model to GGUF with llama.cpp](/prompt-bites/llama-cpp-gguf-conversion-guide)',
          '[Best Ollama Models CPU-Only](/prompt-bites/best-ollama-models-cpu-only) -- best Ollama models CPU-only',
          '[Best eGPU Setup for MacBook Local LLM 2026](/prompt-bites/best-egpu-setup-for-macbook-local-llm-2026) -- eGPU setup for MacBook',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[mlx-lm README — install, conversion and upload](https://github.com/ml-explore/mlx-lm/blob/main/README.md)',
          '[mlx-lm convert.py — command-line flags](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/convert.py)',
          '[mlx-lm releases](https://github.com/ml-explore/mlx-lm/releases)',
          '[Ollama: MLX preview announcement](https://ollama.com/blog/mlx)',
          '[Ollama 0.40.0 release notes](https://github.com/ollama/ollama/releases/tag/v0.40.0)',
          '[Ollama FAQ — where models are stored](https://docs.ollama.com/faq)',
          '[gguf2mlx on PyPI — the developer\'s description of the GGUF converter](https://pypi.org/project/gguf2mlx/)',
          '[Meta Llama 3 8B model card and licence](https://huggingface.co/meta-llama/Meta-Llama-3-8B)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/convert-ollama-model-to-mlx-overview-hero-de.webp',
    title: 'Ollama-Modelle in das MLX-Format konvertieren',
    seoTitle: 'Ollama, GGUF, Safetensors zu MLX konvertieren 2026',
    metaDescription: 'mlx-lm konvertiert Ollama- oder GGUF-Dateien nicht direkt. Laden Sie ein MLX-Modell von mlx-community oder wandeln Sie Safetensors mit mlx_lm.convert um.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-04-17',
    leadAnswerBlock: '<strong>mlx-lm liest den Ollama-Speicher nicht.</strong> Fertige MLX-Modelle gibt es bei mlx-community, oder Sie wandeln die originalen Safetensors von Hugging Face am Mac mit mlx_lm.convert um.',
    quickAnswerTop: {
      de: {
        question: 'Wie konvertiert man ein Ollama-Modell in das MLX-Format?',
        answer: 'Sie können mlx-lm nicht auf ein Ollama-Modell richten. Suchen Sie stattdessen dasselbe Modell auf Hugging Face: Laden Sie eine vorkonvertierte MLX-Version der Organisation mlx-community herunter oder konvertieren Sie die originalen Safetensors-Gewichte mit mlx_lm.convert. Gängige Familien wie Llama 3, Qwen und Mistral liegen dort bereits als MLX-Version vor.',
        bullets: [
          'Ollama-Modelle können nicht direkt konvertiert werden — das Modellformat ist unterschiedlich',
          'Vorkonvertierte MLX-Modelle sind auf huggingface.co/mlx-community für die meisten gängigen Modelle verfügbar',
          'Selbst konvertieren: mlx_lm.convert auf Safetensors-Gewichte anwenden (GGUF-Dateien werden nicht angenommen)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'mlx-lm liest ~/.ollama/models nicht',
          'Die mlx-community-Organisation auf Hugging Face bietet vorkonvertierte MLX-Versionen von Llama 3, Qwen, Mistral, Phi, Gemma, DeepSeek und vielen anderen — prüfen Sie dort zuerst, bevor Sie konvertieren',
          'Wenn keine vorkonvertierte Version existiert, nehmen Sie die Repo-ID der originalen SafeTensors-Gewichte auf Hugging Face und führen Sie mlx_lm.convert aus — mit -q wird während der Konvertierung quantisiert',
          'Ollama speichert Modelle in einem eigenen Speicher unter ~/.ollama/models — mlx-lm kann ihn nicht lesen, auch wenn Ollama 0.19 und neuer einige Modelle selbst über MLX ausführen kann',
        ],
      },
      identify: {
        title: 'Vor Schritt 1: Ihr Ollama-Modell bestimmen',
        content: [
          'Notieren Sie das genaue Modell, bevor Sie auf Hugging Face suchen. <code>ollama ls</code> listet installierte Modelle auf, und <code>ollama show MODEL</code> zeigt Details wie Architektur, Parameterzahl, Quantisierung und, sofern das Modell einen mitbringt, den Lizenztext.',
          'Suchen Sie nach derselben Familie, Größe und Variante (Base oder Instruct). Ein Ollama-Tag ist keine Hugging-Face-Repo-ID, vergleichen Sie die Namen also selbst.',
        ],
        codeBlock: 'ollama ls\nollama show llama3',
        codeLanguage: 'bash',
      },
      body1: {
        title: 'Schritt 1: Nach einem vorkonvertierten MLX-Modell suchen',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Um ein Ollama-Modell mit MLX zu nutzen, suchen Sie dasselbe Modell auf Hugging Face und laden entweder eine mlx-community-Version herunter oder konvertieren seine Safetensors-Gewichte mit mlx_lm.convert.' },
          { type: 'plain-terms', text: 'Einfach gesagt: Sie übertragen nicht die Kopie von Ollama, sondern holen das Modell erneut in einer Form, die MLX lesen kann.' },
        ],
        content: [
          'Besuchen Sie zunächst <a href="https://huggingface.co/mlx-community" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'mlx-community\',source_page:window.location.pathname,language:\'de\'})}catch(e){}" class="text-primary hover:underline">huggingface.co/mlx-community</a>, bevor Sie irgendetwas konvertieren. Die Community pflegt Hunderte von Modellen, die bereits für MLX konvertiert und quantisiert wurden. Suchen Sie nach dem Modellnamen — wenn es dort vorhanden ist, benötigen Sie nur einen Befehl ohne Konvertierung.',
          'Wenn eine vorkonvertierte Version existiert, führen Sie das Modell direkt mit mlx-lm aus:',
          'mlx-lm läuft auf Apple Silicon. Das Beispiel unten ist das Basismodell (ohne Chat-Training) Llama 3 8B unter der Meta Llama 3 Community License; für Chats wählen Sie eine Instruct-Version wie <code>mlx-community/Meta-Llama-3-8B-Instruct-4bit</code>.',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.generate --model mlx-community/Meta-Llama-3-8B-4bit --prompt "Hello"',
        codeLanguage: 'bash',
      },
      body2: {
        title: 'Schritt 2: Modell selbst konvertieren (falls nicht vorkonvertiert)',
        content: [
          'Wenn das gewünschte Modell nicht in mlx-community vorhanden ist, nehmen Sie die Repo-ID der originalen SafeTensors-Gewichte des Modellautors auf Hugging Face (nicht von mlx-community) und führen den Konverter aus. Das Flag <code>-q</code> wendet während der Konvertierung 4-Bit-Quantisierung an:',
          'Die Dauer der Konvertierung hängt von Modellgröße, Downloadgeschwindigkeit und Ihrem Mac ab. Das Ergebnis ist ein Verzeichnis mit .safetensors-Shards sowie einer mlx-kompatiblen Tokenizer-Konfiguration.',
          'Der Konverter akzeptiert außerdem <code>--q-bits</code> (Bits pro Gewicht, z. B. 8), <code>--q-group-size</code> und <code>--q-mode</code> (standardmäßig <code>affine</code>; zusätzlich verfügbar: <code>mxfp4</code>, <code>nvfp4</code> und <code>mxfp8</code>). Mit <code>mlx_lm.convert --help</code> sehen Sie alle Optionen Ihrer installierten Version von <a href="https://github.com/ml-explore/mlx-lm" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">mlx-lm</a>. Diese drei wirken nur zusammen mit <code>-q</code>, zum Beispiel <code>-q --q-bits 8</code>.',
          '<code>--hf-path</code> akzeptiert eine Hugging-Face-Repo-ID oder einen lokalen Ordner, ein separater Download ist also nicht nötig. Der Ordner für <code>--mlx-path</code> darf noch nicht existieren. Testen Sie das Ergebnis mit <code>mlx_lm.generate --model ./converted-model --prompt &quot;Hello&quot;</code>.',
          'Eine konvertierte Kopie bleibt unter der Lizenz des Originalmodells. Lesen Sie vor der Nutzung die Model Card und laden Sie das Ergebnis mit <code>--upload-repo</code> nur hoch, wenn die Lizenz die Weitergabe erlaubt. mlx-lm verweist außerdem auf den <a href="https://huggingface.co/spaces/mlx-community/mlx-my-repo" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">mlx-my-repo Space</a>, der Modelle aus dem Hub auf Hugging Face statt auf Ihrem Mac konvertiert.',
          'Diese Optionen entsprechen mlx-lm 0.32.2 (ab Python 3.11).',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.convert --hf-path original-org/model-name --mlx-path ./converted-model -q',
        codeLanguage: 'bash',
      },
      gguf: {
        title: 'GGUF-Dateien in MLX konvertieren',
        content: [
          '<code>mlx_lm.convert</code> liest Hugging-Face-Modellordner mit Safetensors-Gewichten, keine GGUF-Dateien. Sind die Originalgewichte verfügbar, konvertieren Sie diese: Eine GGUF-Datei ist oft bereits quantisiert, und dieser Qualitätsverlust bleibt erhalten.',
          'Für ein Modell, das nur als GGUF vorliegt, wandelt das Drittanbieter-Werkzeug <a href="https://pypi.org/project/gguf2mlx/" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">gguf2mlx</a> (Apache-2.0) laut seinem Entwickler unterstützte Architekturen in einen Ordner um, den mlx-lm laden kann. Es gehört nicht zu mlx-lm, lehnt manche Architekturen ab, und PromptQuorum hat es nicht getestet. Auf PyPI ist es als Beta eingestuft. Die Standardausgabe ist unquantisiertes FP16 oder BF16, planen Sie also Speicherplatz ein.',
        ],
        codeBlock: 'pip install gguf2mlx\ngguf2mlx --input model.gguf --output ./mlx-model',
        codeLanguage: 'bash',
      },
      errors: {
        title: 'Häufige Fehler bei der Konvertierung',
        items: [
          '<strong>No safetensors found:</strong> Das Repo oder der Ordner enthält keine Safetensors-Gewichte, zum Beispiel weil es nur GGUF-Dateien bietet.',
          '<strong>Der Ausgabepfad existiert bereits (Cannot save to the path):</strong> Entfernen Sie den Ausgabeordner oder wählen Sie einen neuen <code>--mlx-path</code>.',
          '<strong>Zugriff auf ein zugangsbeschränktes Modell verweigert:</strong> Akzeptieren Sie die Bedingungen auf der Modellseite und melden Sie sich mit <code>hf auth login</code> an.',
          '<strong>Das Modell benötigt eigenen Code:</strong> Setzen Sie <code>--trust-remote-code</code> nur, wenn Sie dem Repository vertrauen, denn dabei wird dessen Code ausgeführt.',
          '<strong>Architektur nicht unterstützt:</strong> Aktualisieren Sie mit <code>pip install -U mlx-lm</code> und prüfen Sie, ob mlx-lm die Modellfamilie unterstützt.',
          '<strong>pip findet keine passende Distribution (No matching distribution):</strong> Ursache kann ein nicht natives Python sein. Laut der MLX-Installationsanleitung läuft auf einem Mac mit Apple Silicon die x86-Variante, wenn <code>platform.processor()</code> den Wert <code>i386</code> statt <code>arm</code> liefert. Verwenden Sie ein natives arm-Python und deaktivieren Sie beim Terminal „Mit Rosetta öffnen“, falls die Option gesetzt ist.',
        ],
      },
      body3: {
        title: 'Das MLX-Backend von Ollama ersetzt die Konvertierung nicht',
        content: [
          'Ollama 0.19, angekündigt am 30. März 2026, brachte eine MLX-basierte Engine für Apple Silicon. <a href="https://ollama.com/blog/mlx" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">Die Ollama-Ankündigung</a> beschreibt sie als Preview für Macs mit mehr als 32 GB Unified Memory, gestartet mit Qwen3.5-35B-A3B. Seit <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">Version 0.40</a> (25. September 2026) laufen laut den Versionshinweisen von Ollama die von der MLX-Runtime unterstützten Modellarchitekturen auf Apple Silicon automatisch über MLX.',
          'Ollama dokumentiert keinen Weg, gespeicherte Modelle für mlx-lm zu exportieren. Für ein MLX-Modell zur Nutzung mit mlx-lm gelten weiterhin die obigen Schritte: ein vorkonvertiertes mlx-community-Modell verwenden oder die originalen Hugging-Face-Gewichte selbst konvertieren.',
          'Wenn Sie MLX nur innerhalb von Ollama nutzen möchten, ist eventuell keine Konvertierung nötig: In der Ollama-Bibliothek führt die <a href="https://ollama.com/library/gemma4/tags" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">Tag-Liste von gemma4</a> Tags mit <code>-mlx</code> im Namen, etwa <code>gemma4:12b-mlx</code> (Stand: 19. Dezember 2026). Diese Tags sind für Ollama bestimmt und werden getrennt von den Modellen der obigen mlx-lm-Schritte verwaltet.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zur MLX-Modellkonvertierung',
        faqs: [
          {
            q: 'Kann ich ein Modell aus Ollama exportieren und in MLX importieren?',
            a: 'Nein. Ollama legt heruntergeladene Modelle als nach Hash benannte Blob-Dateien unter ~/.ollama/models ab, während mlx_lm.convert einen Ordner im Hugging-Face-Format mit Safetensors-Gewichten erwartet. Laden Sie stattdessen die Originalgewichte von Hugging Face herunter.',
          },
          {
            q: 'Unterstützt mlx-lm GGUF-Dateien als Konvertierungseingabe?',
            a: 'Nein. mlx_lm.convert lädt Safetensors-Gewichte, daher scheitert ein reines GGUF-Repo, mit einem Fehler wegen fehlender config.json oder „No safetensors found“. Verwenden Sie die originalen Safetensors-Gewichte von Hugging Face oder einen GGUF-Konverter eines Drittanbieters wie oben beschrieben.',
          },
          {
            q: 'Welche Modelle haben vorkonvertierte MLX-Versionen?',
            a: 'Die mlx-community-Organisation deckt die meisten großen Modelle ab: Llama, Qwen, Mistral, Phi, Gemma, DeepSeek V4.1 Flash und viele Fine-Tunes. Sowohl 4-Bit- als auch 8-Bit-quantisierte Versionen sind in der Regel verfügbar. Besuchen Sie huggingface.co/mlx-community und suchen Sie nach dem Modellfamiliennamen.',
          },
          {
            q: 'Welche Quantisierung sollte ich bei der MLX-Konvertierung verwenden?',
            a: 'Für 7B–8B-Modelle mit 16 GB Unified Memory und 14B-Modelle mit 24 GB ist die 4-Bit-Quantisierung (Standard mit dem Flag <code>-q</code>) ein sinnvoller Einstieg. Ein 7B-Modell belegt dann rund 4 GB, sodass Platz für macOS und andere Programme bleibt. Erwägen Sie 8 Bit (<code>-q --q-bits 8</code>) ab 32 GB, wenn Sie höhere Ausgabequalität benötigen.',
          },
          {
            q: 'Führt Ollama Modelle inzwischen über MLX aus?',
            a: 'Ja. Ollama 0.19, angekündigt am 30. März 2026, brachte eine MLX-Engine als Preview, und seit Version 0.40 (25. September 2026) laufen unterstützte Modellarchitekturen auf Apple Silicon automatisch über MLX. Das geschieht innerhalb von Ollama; Ollama dokumentiert keinen Export seiner Modelle für mlx-lm.',
          },
          {
            q: 'Wie konvertiere ich Safetensors in MLX?',
            a: 'Starten Sie mlx_lm.convert --hf-path mit einer Hugging-Face-Repo-ID oder mit einem lokalen Ordner, der config.json, die Tokenizer-Dateien und die Safetensors-Gewichte enthält. Ergänzen Sie --mlx-path für einen neuen Ausgabeordner und -q für 4-Bit-Quantisierung.',
          },
        ],
      },
      relatedReading: {
        title: 'Verwandte Leitfäden',
        items: [
          '[Ollama + MLX auf Apple Silicon](/de/prompt-bites/ollama-mlx-apple-silicon) -- Ollama + MLX auf Apple Silicon',
          '[MLX vs Ollama vs llama.cpp auf dem Mac](/de/prompt-bites/mlx-vs-ollama-vs-llamacpp) -- MLX vs Ollama vs llama.cpp auf dem Mac',
          '[Modelle mit llama.cpp in GGUF konvertieren](/de/prompt-bites/llama-cpp-gguf-conversion-guide)',
          '[Beste Ollama-Modelle nur für CPU](/de/prompt-bites/best-ollama-models-cpu-only) -- Beste Ollama-Modelle nur für CPU',
          '[Beste eGPU-Einrichtung für MacBook Local LLM 2026](/de/prompt-bites/best-egpu-setup-for-macbook-local-llm-2026) -- eGPU-Einrichtung für MacBook',
        ],
      },
      sources: {
        title: 'Quellen',
        items: [
          '[mlx-lm README — Installation, Konvertierung und Upload](https://github.com/ml-explore/mlx-lm/blob/main/README.md)',
          '[mlx-lm convert.py — Befehlszeilenoptionen](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/convert.py)',
          '[mlx-lm-Releases](https://github.com/ml-explore/mlx-lm/releases)',
          '[Ollama: Ankündigung der MLX-Preview](https://ollama.com/blog/mlx)',
          '[Versionshinweise zu Ollama 0.40.0](https://github.com/ollama/ollama/releases/tag/v0.40.0)',
          '[Ollama-FAQ — Speicherort der Modelle](https://docs.ollama.com/faq)',
          '[gguf2mlx auf PyPI — Beschreibung des GGUF-Konverters durch den Entwickler](https://pypi.org/project/gguf2mlx/)',
          '[Model Card und Lizenz von Meta Llama 3 8B](https://huggingface.co/meta-llama/Meta-Llama-3-8B)',
          '[MLX-Installationsanleitung — natives Python und Rosetta](https://ml-explore.github.io/mlx/build/html/install.html)',
          '[Ollama-Bibliothek — Tags von gemma4](https://ollama.com/library/gemma4/tags)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/convert-ollama-model-to-mlx-overview-hero-fr.webp',
    title: 'Comment convertir des modèles Ollama au format MLX',
    seoTitle: 'Convertir Ollama, GGUF ou safetensors en MLX (2026)',
    metaDescription: 'mlx-lm ne convertit pas directement les fichiers Ollama ou GGUF. Prenez un modèle prêt sur mlx-community ou convertissez des safetensors Hugging Face.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-04-17',
    leadAnswerBlock: '<strong>mlx-lm ne lit pas le stockage d’Ollama.</strong> Prenez un modèle MLX prêt sur mlx-community, ou convertissez les safetensors d’origine de Hugging Face avec mlx_lm.convert sur Mac.',
    quickAnswerTop: {
      fr: {
        question: 'Comment convertir un modèle Ollama au format MLX ?',
        answer: 'Vous ne pouvez pas pointer mlx-lm vers un modèle Ollama. Cherchez plutôt le même modèle sur Hugging Face : téléchargez une version MLX pré-convertie de l’organisation mlx-community, ou convertissez les poids safetensors d’origine avec mlx_lm.convert. Les familles populaires comme Llama 3, Qwen et Mistral y disposent déjà de versions MLX.',
        bullets: [
          'Vous ne pouvez pas convertir les modèles Ollama directement — le format de modèle est différent',
          'Des modèles MLX pré-convertis existent sur huggingface.co/mlx-community pour la plupart des modèles populaires',
          'Pour convertir vous-même : lancez mlx_lm.convert sur des poids safetensors (les fichiers GGUF ne sont pas acceptés)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'mlx-lm ne lit pas ~/.ollama/models',
          'L\'organisation mlx-community sur Hugging Face dispose de versions MLX pré-converties de Llama 3, Qwen, Mistral, Phi, Gemma, DeepSeek et bien d\'autres — vérifiez-y d\'abord avant de convertir',
          'Si une version pré-convertie n\'existe pas, prenez l’identifiant du dépôt des poids SafeTensors originaux sur Hugging Face et exécutez mlx_lm.convert — ajoutez -q pour quantifier pendant la conversion',
          'Ollama conserve les modèles dans son propre stockage (~/.ollama/models) — mlx-lm ne peut pas le lire, même si Ollama 0.19 et les versions suivantes peuvent exécuter certains modèles via MLX',
        ],
      },
      identify: {
        title: 'Avant l’étape 1 : identifier votre modèle Ollama',
        content: [
          'Notez le modèle exact avant de chercher sur Hugging Face. <code>ollama ls</code> liste les modèles installés et <code>ollama show MODEL</code> affiche des détails comme l’architecture, le nombre de paramètres, la quantification et, lorsque le modèle en fournit un, le texte de la licence.',
          'Cherchez la même famille, la même taille et la même variante (base ou instruct). Un tag Ollama n’est pas un identifiant de dépôt Hugging Face : comparez les noms vous-même.',
        ],
        codeBlock: 'ollama ls\nollama show llama3',
        codeLanguage: 'bash',
      },
      body1: {
        title: 'Étape 1 : Chercher un modèle MLX pré-converti',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Pour utiliser un modèle Ollama avec MLX, trouvez le même modèle sur Hugging Face, puis téléchargez une version mlx-community ou convertissez ses poids safetensors avec mlx_lm.convert.' },
          { type: 'plain-terms', text: 'En clair : vous ne déplacez pas la copie d’Ollama, vous récupérez à nouveau le modèle sous une forme que MLX peut lire.' },
        ],
        content: [
          'Avant de convertir quoi que ce soit, visitez <a href="https://huggingface.co/mlx-community" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'mlx-community\',source_page:window.location.pathname,language:\'fr\'})}catch(e){}" class="text-primary hover:underline">huggingface.co/mlx-community</a>. La communauté maintient des centaines de modèles déjà convertis et quantifiés pour MLX. Recherchez par nom de modèle — s\'il existe là-bas, l\'installation ne prend qu\'une commande et aucune conversion.',
          'Si une version pré-convertie existe, exécutez le modèle directement avec mlx-lm :',
          'mlx-lm fonctionne sur Apple Silicon. L’exemple ci-dessous est le modèle de base (non conversationnel) Llama 3 8B sous Meta Llama 3 Community License ; pour discuter, choisissez une version instruct comme <code>mlx-community/Meta-Llama-3-8B-Instruct-4bit</code>.',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.generate --model mlx-community/Meta-Llama-3-8B-4bit --prompt "Hello"',
        codeLanguage: 'bash',
      },
      body2: {
        title: 'Étape 2 : Convertir un modèle vous-même (si non pré-converti)',
        content: [
          'Si le modèle que vous souhaitez n\'est pas dans mlx-community, prenez l’identifiant du dépôt Hugging Face où l’auteur du modèle publie les poids SafeTensors originaux (pas mlx-community), puis exécutez le convertisseur. Le flag <code>-q</code> applique une quantification en 4 bits lors de la conversion :',
          'La durée de conversion dépend de la taille du modèle, du débit de téléchargement et de votre Mac. Le résultat est un répertoire de fragments .safetensors accompagné d’une configuration de tokenizer compatible MLX.',
          'Le convertisseur accepte aussi <code>--q-bits</code> (bits par poids, par exemple 8), <code>--q-group-size</code> et <code>--q-mode</code> (<code>affine</code> par défaut ; <code>mxfp4</code>, <code>nvfp4</code> et <code>mxfp8</code> sont aussi disponibles). Exécutez <code>mlx_lm.convert --help</code> pour lister toutes les options de votre version installée de <a href="https://github.com/ml-explore/mlx-lm" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">mlx-lm</a>. Ces trois options n’agissent qu’avec <code>-q</code>, par exemple <code>-q --q-bits 8</code>.',
          '<code>--hf-path</code> accepte un identifiant de dépôt Hugging Face ou un dossier local : un téléchargement séparé n’est pas nécessaire. Le dossier indiqué par <code>--mlx-path</code> ne doit pas encore exister. Testez le résultat avec <code>mlx_lm.generate --model ./converted-model --prompt &quot;Hello&quot;</code>.',
          'Une copie convertie reste soumise à la licence du modèle d’origine. Lisez la fiche du modèle avant de l’utiliser et ne la publiez avec <code>--upload-repo</code> que si cette licence autorise la redistribution. mlx-lm renvoie aussi vers le <a href="https://huggingface.co/spaces/mlx-community/mlx-my-repo" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">Space mlx-my-repo</a>, qui convertit les modèles du Hub sur Hugging Face plutôt que sur votre Mac.',
          'Ces options correspondent à mlx-lm 0.32.2 (Python 3.11 ou plus).',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.convert --hf-path original-org/model-name --mlx-path ./converted-model -q',
        codeLanguage: 'bash',
      },
      gguf: {
        title: 'Convertir des fichiers GGUF en MLX',
        content: [
          '<code>mlx_lm.convert</code> lit des dossiers de modèles Hugging Face avec des poids safetensors, pas des fichiers GGUF. Si les poids d’origine sont disponibles, convertissez-les : un fichier GGUF est souvent déjà quantifié, et cette perte de qualité est conservée.',
          'Pour un modèle qui n’existe qu’en GGUF, l’outil tiers <a href="https://pypi.org/project/gguf2mlx/" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">gguf2mlx</a> (Apache-2.0) convertit les architectures prises en charge en un dossier que mlx-lm peut charger, selon son développeur. Il ne fait pas partie de mlx-lm, il refuse certaines architectures, et PromptQuorum ne l’a pas testé. PyPI le classe en bêta. Sa sortie par défaut est en FP16 ou BF16 non quantifié : prévoyez l’espace disque.',
        ],
        codeBlock: 'pip install gguf2mlx\ngguf2mlx --input model.gguf --output ./mlx-model',
        codeLanguage: 'bash',
      },
      errors: {
        title: 'Erreurs de conversion courantes',
        items: [
          '<strong>No safetensors found :</strong> le dépôt ou le dossier ne contient pas de poids safetensors, par exemple parce qu’il ne propose que des fichiers GGUF.',
          '<strong>Le chemin de sortie existe déjà (Cannot save to the path) :</strong> supprimez le dossier de sortie ou choisissez un nouveau <code>--mlx-path</code>.',
          '<strong>Accès refusé à un modèle à accès restreint :</strong> acceptez les conditions sur la page du modèle, puis connectez-vous avec <code>hf auth login</code>.',
          '<strong>Le modèle exige du code personnalisé :</strong> n’ajoutez <code>--trust-remote-code</code> que si vous faites confiance au dépôt, car son code est alors exécuté.',
          '<strong>Architecture non prise en charge :</strong> mettez à jour avec <code>pip install -U mlx-lm</code> et vérifiez que mlx-lm prend en charge la famille du modèle.',
        ],
      },
      body3: {
        title: 'Le backend MLX d\'Ollama ne remplace pas la conversion',
        content: [
          'Ollama 0.19, annoncé le 30 mars 2026, a ajouté un moteur basé sur MLX pour Apple Silicon. <a href="https://ollama.com/blog/mlx" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">L’annonce d’Ollama</a> le décrit comme une préversion pour les Mac avec plus de 32 Go de mémoire unifiée, lancée avec Qwen3.5-35B-A3B. Depuis la <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">version 0.40</a> (25 septembre 2026), les notes de version d’Ollama indiquent que les architectures prises en charge par le runtime MLX s’exécutent automatiquement sur MLX sur Apple Silicon.',
          'Ollama ne documente aucun moyen d\'exporter ses modèles stockés vers mlx-lm. Pour obtenir un modèle MLX utilisable avec mlx-lm, les étapes ci-dessus restent valables : utiliser un modèle pré-converti de mlx-community ou convertir vous-même les poids Hugging Face d\'origine.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur la conversion de modèles MLX',
        faqs: [
          {
            q: 'Puis-je exporter un modèle depuis Ollama et l\'importer dans MLX ?',
            a: 'Non. Ollama conserve les modèles téléchargés sous forme de fichiers blob nommés par leur hachage dans ~/.ollama/models, alors que mlx_lm.convert attend un dossier au format Hugging Face avec des poids safetensors. Téléchargez plutôt les poids d’origine depuis Hugging Face.',
          },
          {
            q: 'mlx-lm prend-il en charge les fichiers GGUF comme entrée de conversion ?',
            a: 'Non. mlx_lm.convert charge des poids safetensors : un dépôt contenant seulement du GGUF échoue, avec une erreur de config.json manquant ou « No safetensors found ». Utilisez les poids safetensors d’origine de Hugging Face ou un convertisseur GGUF tiers, comme décrit plus haut.',
          },
          {
            q: 'Quels modèles disposent de versions MLX pré-converties ?',
            a: 'L\'organisation mlx-community couvre la plupart des modèles majeurs : Llama, Qwen, Mistral, Phi, Gemma, DeepSeek V4.1 Flash et de nombreux fine-tunes. Des versions quantifiées en 4 bits et 8 bits sont généralement disponibles. Visitez huggingface.co/mlx-community et recherchez par nom de famille de modèle.',
          },
          {
            q: 'Quelle quantification utiliser lors de la conversion en MLX ?',
            a: 'Pour les modèles 7B–8B sur 16 Go de mémoire unifiée et les modèles 14B sur 24 Go, la quantification en 4 bits (par défaut avec le flag <code>-q</code>) est un bon point de départ. Un modèle 7B occupe alors environ 4 Go, ce qui laisse de la place à macOS et aux autres applications. Envisagez 8 bits (<code>-q --q-bits 8</code>) à partir de 32 Go si vous avez besoin d’une meilleure qualité de sortie.',
          },
          {
            q: 'Ollama exécute-t-il désormais des modèles via MLX ?',
            a: 'Oui. Ollama 0.19, annoncé le 30 mars 2026, a ajouté un moteur MLX en préversion et, depuis la version 0.40 (25 septembre 2026), les architectures prises en charge s’exécutent automatiquement sur MLX sur Apple Silicon. Cela se passe au sein d’Ollama ; Ollama ne documente pas d’export de ses modèles vers mlx-lm.',
          },
          {
            q: 'Comment convertir des safetensors en MLX ?',
            a: 'Lancez mlx_lm.convert --hf-path avec un identifiant de dépôt Hugging Face, ou avec un dossier local contenant config.json, les fichiers du tokenizer et les poids safetensors. Ajoutez --mlx-path pour un nouveau dossier de sortie et -q pour une quantification en 4 bits.',
          },
        ],
      },
      relatedReading: {
        title: 'Guides associés',
        items: [
          '[Ollama + MLX sur Apple Silicon](/fr/prompt-bites/ollama-mlx-apple-silicon) -- Ollama + MLX sur Apple Silicon',
          '[MLX vs Ollama vs llama.cpp sur Mac](/fr/prompt-bites/mlx-vs-ollama-vs-llamacpp) -- MLX vs Ollama vs llama.cpp sur Mac',
          '[Convertir un modèle en GGUF avec llama.cpp](/fr/prompt-bites/llama-cpp-gguf-conversion-guide)',
          '[Meilleurs modèles Ollama en mode CPU uniquement](/fr/prompt-bites/best-ollama-models-cpu-only) -- meilleurs modèles Ollama sur CPU seul',
          '[Meilleure configuration eGPU pour MacBook LLM local 2026](/fr/prompt-bites/best-egpu-setup-for-macbook-local-llm-2026) -- configuration eGPU pour MacBook',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[README de mlx-lm — installation, conversion et envoi](https://github.com/ml-explore/mlx-lm/blob/main/README.md)',
          '[convert.py de mlx-lm — options de ligne de commande](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/convert.py)',
          '[Versions de mlx-lm](https://github.com/ml-explore/mlx-lm/releases)',
          '[Ollama : annonce de la préversion MLX](https://ollama.com/blog/mlx)',
          '[Notes de version d’Ollama 0.40.0](https://github.com/ollama/ollama/releases/tag/v0.40.0)',
          '[FAQ d’Ollama — emplacement des modèles](https://docs.ollama.com/faq)',
          '[gguf2mlx sur PyPI — description du convertisseur GGUF par son développeur](https://pypi.org/project/gguf2mlx/)',
          '[Fiche et licence du modèle Meta Llama 3 8B](https://huggingface.co/meta-llama/Meta-Llama-3-8B)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/convert-ollama-model-to-mlx-overview-hero-ja.webp',
    title: 'OllamaモデルをMLX形式に変換する方法',
    seoTitle: 'Ollama・GGUFをMLXに変換する方法 2026',
    metaDescription: 'mlx-lmはOllamaやGGUFのファイルを直接変換できません。mlx-communityの変換済みモデルを使うか、Hugging Faceのsafetensorsをmlx_lm.convertで変換します。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-04-17',
    leadAnswerBlock: '<strong>mlx-lmはOllamaの保存領域を読めません。</strong>mlx-communityの変換済みモデルを使うか、Hugging Faceの元のsafetensorsをMac上のmlx_lm.convertで変換します。',
    quickAnswerTop: {
      ja: {
        question: 'OllamaモデルをMLX形式に変換するにはどうすればよいですか？',
        answer: 'mlx-lmにOllamaのモデルを直接指定することはできません。代わりにHugging Faceで同じモデルを探してください。mlx-communityオーガニゼーションの事前変換済みMLXバージョンをダウンロードするか、元のsafetensors重みをmlx_lm.convertで変換します。Llama 3、Qwen、Mistralなどの人気ファミリーには、すでにMLXバージョンがあります。',
        bullets: [
          'Ollamaモデルは直接変換できません — モデル形式が異なります',
          '事前変換済みMLXモデルはhuggingface.co/mlx-communityで人気モデルのほとんどが公開されています',
          '自分で変換する場合：safetensorsの重みにmlx_lm.convertを実行（GGUFファイルは受け付けません）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'mlx-lmは~/.ollama/modelsを読めません',
          'Hugging Faceのmlx-communityオーガニゼーションには、Llama 3、Qwen、Mistral、Phi、Gemma、DeepSeekなど多数の事前変換済みMLXバージョンがあります。変換する前にまずそこを確認してください',
          '事前変換済みバージョンが存在しない場合は、Hugging FaceにあるオリジナルのSafeTensorsの重みのリポジトリIDを指定してmlx_lm.convertを実行してください — -qを付けると変換中に量子化されます',
          'Ollamaはモデルを独自のストア（~/.ollama/models）に保存しており、mlx-lmでは読み込めません。Ollama 0.19以降は一部のモデルをMLXで実行できますが、これは変わりません',
        ],
      },
      identify: {
        title: 'ステップ1の前に：Ollamaのモデルを特定する',
        content: [
          'Hugging Faceで検索する前に、正確なモデルを控えてください。<code>ollama ls</code>はインストール済みモデルを一覧表示し、<code>ollama show MODEL</code>はアーキテクチャ、パラメータ数、量子化、モデルに含まれる場合はライセンス文などを表示します。',
          '同じファミリー、サイズ、種類（baseかinstruct）を検索してください。OllamaのタグはHugging FaceのリポジトリIDではないため、名前は自分で照合する必要があります。',
        ],
        codeBlock: 'ollama ls\nollama show llama3',
        codeLanguage: 'bash',
      },
      body1: {
        title: 'ステップ1：事前変換済みMLXモデルを確認する',
        snippetBlocks: [
          { type: 'one-sentence', text: 'OllamaのモデルをMLXで使うには、Hugging Faceで同じモデルを探し、mlx-community版をダウンロードするか、safetensorsの重みをmlx_lm.convertで変換します。' },
          { type: 'plain-terms', text: '簡単に言うと、Ollamaのコピーを移すのではなく、MLXが読める形でモデルを取り直すということです。' },
        ],
        content: [
          '何かを変換する前に、<a href="https://huggingface.co/mlx-community" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'mlx-community\',source_page:window.location.pathname,language:\'ja\'})}catch(e){}" class="text-primary hover:underline">huggingface.co/mlx-community</a>を訪問してください。このコミュニティは、MLX向けにすでに変換・量子化された数百のモデルを管理しています。モデル名で検索してください — そこに存在すれば、インストールはコマンド1つで変換も不要です。',
          '事前変換済みバージョンが存在する場合は、mlx-lmで直接モデルを実行してください：',
          'mlx-lmはApple Siliconで動作します。下の例はMeta Llama 3 Community Licenseのベースモデル（チャット向けではない）Llama 3 8Bです。チャットには<code>mlx-community/Meta-Llama-3-8B-Instruct-4bit</code>のようなinstruct版を選んでください。',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.generate --model mlx-community/Meta-Llama-3-8B-4bit --prompt "Hello"',
        codeLanguage: 'bash',
      },
      body2: {
        title: 'ステップ2：自分でモデルを変換する（事前変換済みがない場合）',
        content: [
          '希望するモデルがmlx-communityにない場合は、モデル作成者がオリジナルのSafeTensorsの重みを公開しているHugging Faceリポジトリ（mlx-communityではなく）のリポジトリIDを指定して、コンバーターを実行してください。<code>-q</code>フラグは変換中に4ビット量子化を適用します：',
          '変換にかかる時間は、モデルのサイズ、ダウンロード速度、Macによって変わります。出力は.safetensorsシャードのディレクトリと、mlx互換のトークナイザー設定です。',
          'コンバーターは <code>--q-bits</code>（重み1つあたりのビット数。例：8）、<code>--q-group-size</code>、<code>--q-mode</code>（デフォルトは <code>affine</code>。<code>mxfp4</code>、<code>nvfp4</code>、<code>mxfp8</code> も利用可能）にも対応しています。インストール済みの <a href="https://github.com/ml-explore/mlx-lm" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">mlx-lm</a> で使えるオプションは <code>mlx_lm.convert --help</code> で確認できます。この3つは<code>-q</code>と併用した場合にのみ有効です（例：<code>-q --q-bits 8</code>）。',
          '<code>--hf-path</code>にはHugging FaceのリポジトリIDかローカルフォルダーを指定できるため、別途ダウンロードする必要はありません。<code>--mlx-path</code>のフォルダーは、まだ存在しないものにしてください。結果は<code>mlx_lm.generate --model ./converted-model --prompt &quot;Hello&quot;</code>で確認できます。',
          '変換したコピーにも元のモデルのライセンスが適用されます。使う前にモデルカードを読み、<code>--upload-repo</code>でのアップロードはライセンスが再配布を認める場合に限ってください。mlx-lmは<a href="https://huggingface.co/spaces/mlx-community/mlx-my-repo" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">mlx-my-repo Space</a>も案内しています。こちらはMacではなくHugging Face上でHubのモデルを変換します。',
          'これらのオプションはmlx-lm 0.32.2（Python 3.11以降）に対応しています。',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.convert --hf-path original-org/model-name --mlx-path ./converted-model -q',
        codeLanguage: 'bash',
      },
      gguf: {
        title: 'GGUFファイルをMLXに変換する',
        content: [
          '<code>mlx_lm.convert</code>が読み込むのはsafetensors重みを持つHugging Faceのモデルフォルダーで、GGUFファイルではありません。元の重みがあればそちらを変換してください。GGUFファイルは量子化済みであることが多く、その品質の低下は引き継がれます。',
          'GGUFしかないモデルには、サードパーティ製ツールの<a href="https://pypi.org/project/gguf2mlx/" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">gguf2mlx</a>（Apache-2.0）があります。開発者によると、対応アーキテクチャをmlx-lmで読み込めるフォルダーに変換します。mlx-lmの一部ではなく、受け付けないアーキテクチャもあり、PromptQuorumは動作を検証していません。PyPIではベータ版とされています。既定の出力は量子化していないFP16またはBF16なので、ディスク容量を確保してください。',
        ],
        codeBlock: 'pip install gguf2mlx\ngguf2mlx --input model.gguf --output ./mlx-model',
        codeLanguage: 'bash',
      },
      errors: {
        title: 'よくある変換エラー',
        items: [
          '<strong>No safetensors found：</strong>リポジトリやフォルダーにsafetensorsの重みがありません。GGUFファイルしかない場合などです。',
          '<strong>出力先がすでに存在する（Cannot save to the path）：</strong>出力フォルダーを削除するか、新しい<code>--mlx-path</code>を指定してください。',
          '<strong>アクセス制限のあるモデルで拒否される：</strong>モデルページで規約に同意し、<code>hf auth login</code>でサインインしてください。',
          '<strong>モデルに独自コードが必要：</strong>リポジトリのコードが実行されるため、信頼できる場合にのみ<code>--trust-remote-code</code>を追加してください。',
          '<strong>アーキテクチャが未対応：</strong><code>pip install -U mlx-lm</code>で更新し、mlx-lmがそのモデルファミリーに対応しているか確認してください。',
          '<strong>pipで対応するパッケージが見つからない（No matching distribution）：</strong>ネイティブでないPythonが原因の可能性があります。MLXのインストール手順によると、Apple Silicon Macで<code>platform.processor()</code>が<code>arm</code>ではなく<code>i386</code>を返す場合はx86版です。ネイティブのarm版Pythonを使い、ターミナルで「Rosettaを使用して開く」が有効ならオフにしてください。',
        ],
      },
      body3: {
        title: 'OllamaのMLXバックエンドは変換の代わりにはならない',
        content: [
          '2026年3月30日に発表されたOllama 0.19で、Apple Silicon向けのMLXベースのエンジンが追加されました。<a href="https://ollama.com/blog/mlx" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">Ollamaの公式発表</a>では、32 GBを超えるユニファイドメモリを搭載したMac向けのプレビューとして説明されており、Qwen3.5-35B-A3Bで開始されました。<a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">バージョン0.40</a>（2026年9月25日）以降は、Ollamaのリリースノートによると、MLXランタイムが対応するモデルアーキテクチャはApple Silicon上で自動的にMLXで動作します。',
          'Ollamaは、保存済みモデルをmlx-lm向けにエクスポートする方法を公開していません。mlx-lmで使うMLXモデルが必要な場合は、上記の手順が引き続き当てはまります。mlx-communityの事前変換済みモデルを使うか、元のHugging Faceの重みを自分で変換してください。',
          'Ollama内でMLXを使いたいだけなら、変換が不要な場合があります。2026年12月19日に確認した時点で、Ollamaライブラリの<a href="https://ollama.com/library/gemma4/tags" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">gemma4のタグ一覧</a>には、<code>gemma4:12b-mlx</code>のように名前に<code>-mlx</code>が付くタグがあります。これらはOllama用で、上記のmlx-lmの手順で使うモデルとは別に管理されます。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'MLXモデル変換に関するよくある質問',
        faqs: [
          {
            q: 'OllamaからモデルをエクスポートしてMLXにインポートできますか？',
            a: 'いいえ。Ollamaはダウンロードしたモデルを~/.ollama/models内にハッシュ名のblobファイルとして保存しますが、mlx_lm.convertはsafetensors重みを含むHugging Face形式のフォルダーを必要とします。元の重みをHugging Faceからダウンロードしてください。',
          },
          {
            q: 'mlx-lmはGGUFファイルを変換入力としてサポートしていますか？',
            a: 'いいえ。mlx_lm.convertはsafetensorsの重みを読み込むため、GGUFだけのリポジトリでは失敗し、config.jsonがないというエラー、または「No safetensors found」が表示されます。Hugging Faceの元のsafetensors重みを使うか、上で説明したサードパーティ製のGGUF変換ツールを使ってください。',
          },
          {
            q: '事前変換済みMLXバージョンがあるモデルはどれですか？',
            a: 'mlx-communityオーガニゼーションは、Llama、Qwen、Mistral、Phi、Gemma、DeepSeek V4.1 Flash などの最近のリリース、および多くのファインチューンを含む主要モデルのほとんどをカバーしています。4ビットと8ビットの量子化バージョンの両方が通常利用可能です。huggingface.co/mlx-communityにアクセスし、モデルファミリー名で検索してください。',
          },
          {
            q: 'MLXに変換する際にどの量子化を使用すべきですか？',
            a: '16 GBのユニファイドメモリで7B〜8Bモデル、24 GBで14Bモデルを使うなら、4ビット量子化（<code>-q</code>フラグの既定値）から始めるのが妥当です。7Bモデルは約4 GBになり、macOSやほかのアプリの分も残ります。より高い出力品質が必要で32 GB以上ある場合は、8ビット（<code>-q --q-bits 8</code>）を検討してください。',
          },
          {
            q: 'OllamaはすでにMLXでモデルを実行できますか？',
            a: 'はい。2026年3月30日に発表されたOllama 0.19でMLXエンジンがプレビューとして追加され、バージョン0.40（2026年9月25日）以降は対応アーキテクチャがApple Silicon上で自動的にMLXで動作します。これはOllama内部の動作で、Ollamaはモデルをmlx-lm向けにエクスポートする方法を公開していません。',
          },
          {
            q: 'safetensorsをMLXに変換するにはどうすればよいですか？',
            a: 'Hugging FaceのリポジトリID、またはconfig.json、トークナイザーファイル、safetensors重みを含むローカルフォルダーを指定してmlx_lm.convert --hf-pathを実行します。新しい出力先は--mlx-pathで指定し、4ビット量子化には-qを付けます。',
          },
        ],
      },
      relatedReading: {
        title: '関連ガイド',
        items: [
          '[Apple SiliconでのOllama + MLX](/ja/prompt-bites/ollama-mlx-apple-silicon) -- Apple SiliconでのOllama + MLX',
          '[Mac上のMLX vs Ollama vs llama.cpp](/ja/prompt-bites/mlx-vs-ollama-vs-llamacpp) -- Mac上のMLX、Ollama、llama.cppの比較',
          '[llama.cppでモデルをGGUFに変換する](/ja/prompt-bites/llama-cpp-gguf-conversion-guide)',
          '[CPUのみで使うおすすめOllamaモデル](/ja/prompt-bites/best-ollama-models-cpu-only) -- CPUのみで使うOllamaモデル',
          '[MacBook ローカルLLM 最適eGPUセットアップ 2026](/ja/prompt-bites/best-egpu-setup-for-macbook-local-llm-2026) -- MacBook向けeGPUセットアップ',
        ],
      },
      sources: {
        title: '出典',
        items: [
          '[mlx-lm README — インストール、変換、アップロード](https://github.com/ml-explore/mlx-lm/blob/main/README.md)',
          '[mlx-lm convert.py — コマンドラインオプション](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/convert.py)',
          '[mlx-lmのリリース](https://github.com/ml-explore/mlx-lm/releases)',
          '[Ollama：MLXプレビューの発表](https://ollama.com/blog/mlx)',
          '[Ollama 0.40.0 リリースノート](https://github.com/ollama/ollama/releases/tag/v0.40.0)',
          '[Ollama FAQ — モデルの保存場所](https://docs.ollama.com/faq)',
          '[PyPIのgguf2mlx — 開発者によるGGUF変換ツールの説明](https://pypi.org/project/gguf2mlx/)',
          '[Meta Llama 3 8Bのモデルカードとライセンス](https://huggingface.co/meta-llama/Meta-Llama-3-8B)',
          '[MLXのインストール手順 — ネイティブPythonとRosetta](https://ml-explore.github.io/mlx/build/html/install.html)',
          '[Ollamaライブラリ — gemma4のタグ一覧](https://ollama.com/library/gemma4/tags)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/convert-ollama-model-to-mlx-overview-hero-zh.webp',
    title: '如何将 Ollama 模型转换为 MLX 格式',
    seoTitle: '将 Ollama、GGUF 模型转换为 MLX（2026）',
    metaDescription: 'mlx-lm 无法直接转换 Ollama 或 GGUF 文件。可从 mlx-community 下载现成的 MLX 模型，或用 mlx_lm.convert 转换 safetensors 权重。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-04-17',
    leadAnswerBlock: '<strong>mlx-lm 无法读取 Ollama 的模型存储。</strong>请从 mlx-community 下载现成的 MLX 模型，或在 Mac 上用 mlx_lm.convert 转换 Hugging Face 上的原始 safetensors 权重。',
    quickAnswerTop: {
      zh: {
        question: '如何将 Ollama 模型转换为 MLX 格式？',
        answer: '无法让 mlx-lm 直接读取 Ollama 模型。请在 Hugging Face 上查找同一个模型：下载 mlx-community 组织提供的预转换 MLX 版本，或用 mlx_lm.convert 转换原始 safetensors 权重。Llama 3、Qwen、Mistral 等热门系列在那里已有 MLX 版本。',
        bullets: [
          '无法直接转换 Ollama 模型——模型格式不同',
          '大多数流行模型的预转换 MLX 版本可在 huggingface.co/mlx-community 获取',
          '自行转换：对 safetensors 权重运行 mlx_lm.convert（不接受 GGUF 文件）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'mlx-lm 读不了 ~/.ollama/models',
          'Hugging Face 的 mlx-community 组织提供了 Llama 3、Qwen、Mistral、Phi、Gemma、DeepSeek 等众多模型的预转换 MLX 版本——转换前请先在那里查找',
          '如果不存在预转换版本，请使用 Hugging Face 上原始 SafeTensors 权重的仓库 ID 运行 mlx_lm.convert——添加 -q 即可在转换时量化',
          'Ollama 将模型保存在自己的存储（~/.ollama/models）中，mlx-lm 无法读取——即使 Ollama 0.19 及更高版本已能通过 MLX 运行部分模型',
        ],
      },
      identify: {
        title: '第一步之前：确认你的 Ollama 模型',
        content: [
          '在 Hugging Face 上搜索之前，先记下确切的模型。<code>ollama ls</code> 列出已安装的模型，<code>ollama show MODEL</code> 显示架构、参数量、量化方式等信息，模型附带许可证时还会显示许可证文本。',
          '请查找同一系列、同一规模和同一类型（base 或 instruct）的模型。Ollama 标签并不是 Hugging Face 仓库 ID，需要自行核对名称。',
        ],
        codeBlock: 'ollama ls\nollama show llama3',
        codeLanguage: 'bash',
      },
      body1: {
        title: '第一步：查找预转换的 MLX 模型',
        snippetBlocks: [
          { type: 'one-sentence', text: '要在 MLX 上使用 Ollama 里的模型，请在 Hugging Face 上找到同一个模型，然后下载 mlx-community 版本，或用 mlx_lm.convert 转换其 safetensors 权重。' },
          { type: 'plain-terms', text: '简单来说：不是把 Ollama 的那份拷贝搬过去，而是以 MLX 能读取的形式重新获取模型。' },
        ],
        content: [
          '在转换任何内容之前，请先访问 <a href="https://huggingface.co/mlx-community" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'mlx-community\',source_page:window.location.pathname,language:\'zh\'})}catch(e){}" class="text-primary hover:underline">huggingface.co/mlx-community</a>。该社区维护了数百个已为 MLX 转换和量化的模型。按模型名称搜索——如果那里已有该模型，安装只需一条命令，无需转换。',
          '如果预转换版本存在，直接使用 mlx-lm 运行该模型：',
          'mlx-lm 运行于 Apple Silicon。下面的示例是基础模型（未针对对话调优）Llama 3 8B，采用 Meta Llama 3 Community License；如需对话，请选择 instruct 版本，例如 <code>mlx-community/Meta-Llama-3-8B-Instruct-4bit</code>。',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.generate --model mlx-community/Meta-Llama-3-8B-4bit --prompt "Hello"',
        codeLanguage: 'bash',
      },
      body2: {
        title: '第二步：自行转换模型（如无预转换版本）',
        content: [
          '如果您想要的模型不在 mlx-community 中，请使用模型作者发布原始 SafeTensors 权重的 Hugging Face 仓库 ID（而非 mlx-community），然后运行转换器。<code>-q</code> 标志会在转换过程中应用 4 位量化：',
          '转换耗时取决于模型大小、下载速度和你的 Mac。输出是一个包含 .safetensors 分片的目录，以及与 MLX 兼容的分词器配置。',
          '转换器还支持 <code>--q-bits</code>（每个权重的位数，例如 8）、<code>--q-group-size</code> 和 <code>--q-mode</code>（默认为 <code>affine</code>；另有 <code>mxfp4</code>、<code>nvfp4</code> 和 <code>mxfp8</code> 可用）。运行 <code>mlx_lm.convert --help</code> 可列出您已安装版本的 <a href="https://github.com/ml-explore/mlx-lm" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">mlx-lm</a> 的全部选项。这三个选项只有与 <code>-q</code> 一起使用时才生效，例如 <code>-q --q-bits 8</code>。',
          '<code>--hf-path</code> 接受 Hugging Face 仓库 ID 或本地文件夹，因此无需单独下载。<code>--mlx-path</code> 指定的文件夹必须尚不存在。可用 <code>mlx_lm.generate --model ./converted-model --prompt &quot;Hello&quot;</code> 测试结果。',
          '转换后的副本仍受原模型许可证约束。使用前请阅读模型卡，只有在许可证允许再分发时，才用 <code>--upload-repo</code> 上传。mlx-lm 还提到 <a href="https://huggingface.co/spaces/mlx-community/mlx-my-repo" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">mlx-my-repo Space</a>，它在 Hugging Face 上而不是在你的 Mac 上转换 Hub 模型。',
          '上述选项对应 mlx-lm 0.32.2（需 Python 3.11 及以上）。',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.convert --hf-path original-org/model-name --mlx-path ./converted-model -q',
        codeLanguage: 'bash',
      },
      gguf: {
        title: '将 GGUF 文件转换为 MLX',
        content: [
          '<code>mlx_lm.convert</code> 读取带有 safetensors 权重的 Hugging Face 模型文件夹，而不是 GGUF 文件。如果能获得原始权重，请转换原始权重：GGUF 文件往往已经量化过，这部分质量损失会保留下来。',
          '对于只有 GGUF 版本的模型，第三方工具 <a href="https://pypi.org/project/gguf2mlx/" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">gguf2mlx</a>（Apache-2.0）可将受支持的架构转换为 mlx-lm 能加载的文件夹（据其开发者介绍）。它不属于 mlx-lm，会拒绝部分架构，PromptQuorum 也没有测试过它。PyPI 将其标记为测试版（Beta）。其默认输出是未量化的 FP16 或 BF16，请预留磁盘空间。',
        ],
        codeBlock: 'pip install gguf2mlx\ngguf2mlx --input model.gguf --output ./mlx-model',
        codeLanguage: 'bash',
      },
      errors: {
        title: '常见转换错误',
        items: [
          '<strong>No safetensors found：</strong>仓库或文件夹中没有 safetensors 权重，例如只提供 GGUF 文件。',
          '<strong>输出路径已存在（Cannot save to the path）：</strong>删除输出文件夹，或指定新的 <code>--mlx-path</code>。',
          '<strong>访问受限模型被拒绝：</strong>先在模型页面接受条款，再用 <code>hf auth login</code> 登录。',
          '<strong>模型需要自定义代码：</strong>仅在信任该仓库时添加 <code>--trust-remote-code</code>，因为这会运行仓库中的代码。',
          '<strong>架构不受支持：</strong>用 <code>pip install -U mlx-lm</code> 更新，并确认 mlx-lm 支持该模型系列。',
        ],
      },
      body3: {
        title: 'Ollama 的 MLX 后端不能取代转换',
        content: [
          '2026 年 3 月 30 日公布的 Ollama 0.19 为 Apple Silicon 增加了基于 MLX 的引擎。<a href="https://ollama.com/blog/mlx" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">Ollama 的官方公告</a>将其描述为面向统一内存超过 32 GB 的 Mac 的预览版，首发支持 Qwen3.5-35B-A3B。据 Ollama 的版本说明，自 <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">0.40 版</a>（2026 年 9 月 25 日）起，MLX 运行时支持的模型架构会在 Apple Silicon 上自动通过 MLX 运行。',
          'Ollama 没有公布将其已存储模型导出给 mlx-lm 使用的方法。若要获得可供 mlx-lm 使用的 MLX 模型，上述步骤依然适用：使用 mlx-community 上已转换的模型，或自行转换 Hugging Face 上的原始权重。',
        ],
      },
      faq: {
        id: 'faq',
        title: '关于 MLX 模型转换的快速解答',
        faqs: [
          {
            q: '我可以从 Ollama 导出模型并导入 MLX 吗？',
            a: '不可以。Ollama 将下载的模型以哈希命名的 blob 文件保存在 ~/.ollama/models 中，而 mlx_lm.convert 需要包含 safetensors 权重的 Hugging Face 格式文件夹。请改从 Hugging Face 下载原始权重。',
          },
          {
            q: 'mlx-lm 支持 GGUF 文件作为转换输入吗？',
            a: '不支持。mlx_lm.convert 加载的是 safetensors 权重，只含 GGUF 的仓库会失败，提示缺少 config.json 或“No safetensors found”。请使用 Hugging Face 上的原始 safetensors 权重，或按上文所述使用第三方 GGUF 转换工具。',
          },
          {
            q: '哪些模型有预转换的 MLX 版本？',
            a: 'mlx-community 组织涵盖了大多数主要模型：Llama、Qwen、Mistral、Phi、Gemma、DeepSeek V4.1 Flash 等近期发布的模型以及许多微调版本。4 位和 8 位量化版本通常均可获得。访问 huggingface.co/mlx-community 并按模型系列名称搜索。',
          },
          {
            q: '转换为 MLX 时应使用哪种量化方式？',
            a: '在 16 GB 统一内存上运行 7B–8B 模型、在 24 GB 上运行 14B 模型时，建议从 4 位量化（<code>-q</code> 标志的默认值）开始。7B 模型此时约占 4 GB，可为 macOS 和其他应用留出空间。如果有 32 GB 或以上内存且需要更高输出质量，可考虑 8 位（<code>-q --q-bits 8</code>）。',
          },
          {
            q: 'Ollama 现在能通过 MLX 运行模型吗？',
            a: '可以。2026 年 3 月 30 日公布的 Ollama 0.19 以预览版形式加入了 MLX 引擎，自 0.40 版（2026 年 9 月 25 日）起，受支持的模型架构会在 Apple Silicon 上自动通过 MLX 运行。这一过程在 Ollama 内部完成；Ollama 没有公布将其模型导出给 mlx-lm 的方法。',
          },
          {
            q: '如何将 safetensors 转换为 MLX？',
            a: '运行 mlx_lm.convert --hf-path，参数为 Hugging Face 仓库 ID，或包含 config.json、分词器文件和 safetensors 权重的本地文件夹。用 --mlx-path 指定新的输出文件夹，用 -q 进行 4 位量化。',
          },
        ],
      },
      relatedReading: {
        title: '相关指南',
        items: [
          '[Apple Silicon上的Ollama + MLX](/zh/prompt-bites/ollama-mlx-apple-silicon) -- Apple Silicon 上的 Ollama + MLX',
          '[Mac上MLX vs Ollama vs llama.cpp](/zh/prompt-bites/mlx-vs-ollama-vs-llamacpp) -- Mac 上 MLX、Ollama、llama.cpp 对比',
          '[用 llama.cpp 将模型转换为 GGUF](/zh/prompt-bites/llama-cpp-gguf-conversion-guide)',
          '[纯CPU最佳Ollama模型](/zh/prompt-bites/best-ollama-models-cpu-only) -- 纯 CPU 运行的 Ollama 模型',
          '[MacBook本地LLM最佳eGPU设置2026](/zh/prompt-bites/best-egpu-setup-for-macbook-local-llm-2026) -- MacBook 的 eGPU 设置',
        ],
      },
      sources: {
        title: '来源',
        items: [
          '[mlx-lm README — 安装、转换与上传](https://github.com/ml-explore/mlx-lm/blob/main/README.md)',
          '[mlx-lm convert.py — 命令行选项](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/convert.py)',
          '[mlx-lm 版本发布](https://github.com/ml-explore/mlx-lm/releases)',
          '[Ollama：MLX 预览版公告](https://ollama.com/blog/mlx)',
          '[Ollama 0.40.0 版本说明](https://github.com/ollama/ollama/releases/tag/v0.40.0)',
          '[Ollama 常见问题 — 模型存储位置](https://docs.ollama.com/faq)',
          '[PyPI 上的 gguf2mlx — 开发者对 GGUF 转换工具的说明](https://pypi.org/project/gguf2mlx/)',
          '[Meta Llama 3 8B 模型卡与许可证](https://huggingface.co/meta-llama/Meta-Llama-3-8B)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/convert-ollama-model-to-mlx-overview-hero-pt.webp',
    title: 'Como converter modelos do Ollama para o formato MLX',
    seoTitle: 'Converter Ollama, GGUF ou safetensors em MLX (2026)',
    metaDescription: 'O mlx-lm não converte arquivos do Ollama ou GGUF diretamente. Use um modelo pronto da mlx-community ou converta safetensors do Hugging Face.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-04-17',
    current_models_mentioned: ['Llama 3', 'Qwen3.5', 'Mistral', 'DeepSeek V4.1 Flash'],
    current_hardware_mentioned: ['Apple Silicon'],
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores Mac que querem modelos no formato MLX do ecossistema Ollama',
    parentArticle: '/local-llms/apple-silicon-local-llm-guide-2026',
    siblingBites: ['mlx-vs-ollama-vs-llamacpp', 'ollama-mlx-apple-silicon', 'ollama-vs-lm-studio'],
    is_living_page: false,
    leadAnswerBlock: '<strong>O mlx-lm não lê a pasta do Ollama.</strong> Baixe um modelo MLX pronto da mlx-community ou converta os safetensors originais do Hugging Face com mlx_lm.convert no Mac.',
    quickAnswerTop: {
      pt: {
        question: 'Como você converte um modelo do Ollama para o formato MLX?',
        answer: 'Você não pode apontar o mlx-lm para um modelo do Ollama. Procure o mesmo modelo no Hugging Face: baixe uma versão MLX pré-convertida da organização mlx-community ou converta os pesos safetensors originais com mlx_lm.convert. Famílias populares como Llama 3, Qwen e Mistral já têm versões MLX lá.',
        bullets: [
          'Você não pode converter modelos do Ollama diretamente — o formato do modelo é diferente',
          'Modelos MLX pré-convertidos existem em huggingface.co/mlx-community para a maioria dos modelos populares',
          'Para converter você mesmo: execute mlx_lm.convert em pesos safetensors (arquivos GGUF não são aceitos)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'O mlx-lm não lê ~/.ollama/models',
          'A organização mlx-community no Hugging Face tem versões MLX pré-convertidas de Llama, Qwen, Mistral, Phi, Gemma, DeepSeek e muitos outros — verifique lá antes de converter',
          'Se não existir versão pré-convertida, use o ID do repositório dos pesos SafeTensors originais no Hugging Face e execute mlx_lm.convert — adicione -q para quantizar durante a conversão',
          'O Ollama guarda os modelos em seu próprio armazenamento em ~/.ollama/models — o mlx-lm não consegue lê-lo, mesmo que o Ollama 0.19 e posteriores executem alguns modelos via MLX',
        ],
      },
      identify: {
        title: 'Antes do passo 1: identifique seu modelo do Ollama',
        content: [
          'Anote o modelo exato antes de pesquisar no Hugging Face. <code>ollama ls</code> lista os modelos instalados e <code>ollama show MODEL</code> exibe detalhes como arquitetura, número de parâmetros, quantização e, quando o modelo traz um, o texto da licença.',
          'Procure a mesma família, tamanho e variante (base ou instruct). Uma tag do Ollama não é um ID de repositório do Hugging Face, então compare os nomes você mesmo.',
        ],
        codeBlock: 'ollama ls\nollama show llama3',
        codeLanguage: 'bash',
      },
      body1: {
        title: 'Passo 1: verifique se existe um modelo MLX pré-convertido',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Para usar um modelo do Ollama com MLX, encontre o mesmo modelo no Hugging Face e baixe uma versão da mlx-community ou converta os pesos safetensors com mlx_lm.convert.' },
          { type: 'plain-terms', text: 'Em outras palavras: você não move a cópia do Ollama; você obtém o modelo novamente em um formato que o MLX consegue ler.' },
        ],
        content: [
          'Antes de converter qualquer coisa, visite <a href="https://huggingface.co/mlx-community" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">huggingface.co/mlx-community</a>. A comunidade mantém centenas de modelos já convertidos e quantizados para MLX. Pesquise pelo nome do modelo — se ele existir lá, a instalação leva um comando e nenhuma conversão.',
          'Se existir uma versão pré-convertida, execute o modelo diretamente com o mlx-lm:',
          'O mlx-lm roda em Apple Silicon. O exemplo abaixo é o modelo base (sem ajuste para chat) Llama 3 8B sob a Meta Llama 3 Community License; para conversar, escolha uma versão instruct como <code>mlx-community/Meta-Llama-3-8B-Instruct-4bit</code>.',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.generate --model mlx-community/Meta-Llama-3-8B-4bit --prompt "Hello"',
        codeLanguage: 'bash',
      },
      body2: {
        title: 'Passo 2: converta o modelo você mesmo (se não houver versão pré-convertida)',
        content: [
          'Se o modelo desejado não estiver na mlx-community, use o ID do repositório em que o autor publica os pesos SafeTensors originais no Hugging Face (não o da mlx-community) e execute o conversor. A flag <code>-q</code> aplica quantização de 4 bits durante a conversão:',
          'O tempo de conversão depende do tamanho do modelo, da velocidade de download e do seu Mac. O resultado é um diretório com shards .safetensors e uma configuração de tokenizer compatível com MLX.',
          'O conversor também aceita <code>--q-bits</code> (bits por peso, como 8), <code>--q-group-size</code> e <code>--q-mode</code> (<code>affine</code> por padrão; <code>mxfp4</code>, <code>nvfp4</code> e <code>mxfp8</code> também estão disponíveis). Execute <code>mlx_lm.convert --help</code> para listar todas as opções da sua versão instalada do <a href="https://github.com/ml-explore/mlx-lm" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">mlx-lm</a>. Essas três só têm efeito junto com <code>-q</code>, por exemplo <code>-q --q-bits 8</code>.',
          '<code>--hf-path</code> aceita um ID de repositório do Hugging Face ou uma pasta local, então não é preciso baixar separadamente. A pasta de <code>--mlx-path</code> ainda não pode existir. Teste o resultado com <code>mlx_lm.generate --model ./converted-model --prompt &quot;Hello&quot;</code>.',
          'Uma cópia convertida continua sob a licença do modelo original. Leia o model card antes de usar e envie com <code>--upload-repo</code> somente se a licença permitir redistribuição. O mlx-lm também indica o <a href="https://huggingface.co/spaces/mlx-community/mlx-my-repo" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">Space mlx-my-repo</a>, que converte modelos do Hub no Hugging Face em vez de no seu Mac.',
          'Essas opções correspondem ao mlx-lm 0.32.2 (Python 3.11 ou superior).',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.convert --hf-path original-org/model-name --mlx-path ./converted-model -q',
        codeLanguage: 'bash',
      },
      gguf: {
        title: 'Converter arquivos GGUF para MLX',
        content: [
          'O <code>mlx_lm.convert</code> lê pastas de modelos do Hugging Face com pesos safetensors, não arquivos GGUF. Se os pesos originais estiverem disponíveis, converta esses: um arquivo GGUF muitas vezes já está quantizado, e essa perda de qualidade permanece.',
          'Para um modelo que só existe em GGUF, a ferramenta de terceiros <a href="https://pypi.org/project/gguf2mlx/" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">gguf2mlx</a> (Apache-2.0) converte as arquiteturas compatíveis em uma pasta que o mlx-lm consegue carregar, segundo o desenvolvedor. Ela não faz parte do mlx-lm, recusa algumas arquiteturas e o PromptQuorum não a testou. O PyPI a classifica como beta. A saída padrão é FP16 ou BF16 sem quantização, então reserve espaço em disco.',
        ],
        codeBlock: 'pip install gguf2mlx\ngguf2mlx --input model.gguf --output ./mlx-model',
        codeLanguage: 'bash',
      },
      errors: {
        title: 'Erros comuns na conversão',
        items: [
          '<strong>No safetensors found:</strong> o repositório ou a pasta não tem pesos safetensors, por exemplo porque só oferece arquivos GGUF.',
          '<strong>O caminho de saída já existe (Cannot save to the path):</strong> remova a pasta de saída ou escolha um novo <code>--mlx-path</code>.',
          '<strong>Acesso negado a um modelo restrito:</strong> aceite os termos na página do modelo e faça login com <code>hf auth login</code>.',
          '<strong>O modelo exige código próprio:</strong> adicione <code>--trust-remote-code</code> somente se confiar no repositório, pois o código dele é executado.',
          '<strong>Arquitetura não suportada:</strong> atualize com <code>pip install -U mlx-lm</code> e confira se o mlx-lm suporta a família do modelo.',
        ],
      },
      body3: {
        title: 'O backend MLX do Ollama não substitui a conversão',
        content: [
          'O Ollama 0.19, anunciado em 30 de março de 2026, adicionou um mecanismo baseado em MLX para Apple Silicon. <a href="https://ollama.com/blog/mlx" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">O anúncio do Ollama</a> o descreve como uma prévia para Macs com mais de 32 GB de memória unificada, lançada com o Qwen3.5-35B-A3B. Desde a <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">versão 0.40</a> (25 de setembro de 2026), as notas de versão do Ollama informam que as arquiteturas suportadas pelo runtime MLX rodam automaticamente em MLX no Apple Silicon.',
          'O Ollama não documenta uma forma de exportar seus modelos armazenados para o mlx-lm. Para obter um modelo MLX para o mlx-lm, os passos acima continuam valendo: use um modelo pré-convertido da mlx-community ou converta você mesmo os pesos originais do Hugging Face.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre a conversão de modelos para MLX',
        faqs: [
          {
            q: 'Posso exportar um modelo do Ollama e importá-lo no MLX?',
            a: 'Não. O Ollama guarda os modelos baixados como arquivos blob nomeados por hash em ~/.ollama/models, enquanto o mlx_lm.convert espera uma pasta no formato Hugging Face com pesos safetensors. Baixe os pesos originais no Hugging Face.',
          },
          {
            q: 'O mlx-lm aceita arquivos GGUF como entrada de conversão?',
            a: 'Não. O mlx_lm.convert carrega pesos safetensors, então um repositório apenas com GGUF falha, com um erro de config.json ausente ou “No safetensors found”. Use os pesos safetensors originais do Hugging Face ou um conversor GGUF de terceiros, como descrito acima.',
          },
          {
            q: 'Quais modelos têm versões MLX pré-convertidas?',
            a: 'A mlx-community cobre a maioria das famílias de pesos abertos, incluindo lançamentos recentes como DeepSeek V4.1 Flash, além de Llama, Qwen, Mistral, Phi e Gemma. Versões quantizadas em 4 e 8 bits costumam estar disponíveis. Acesse huggingface.co/mlx-community e pesquise pelo nome da família.',
          },
          {
            q: 'Qual quantização devo usar ao converter para MLX?',
            a: 'Para modelos de 7B a 8B com 16 GB de memória unificada e modelos de 14B com 24 GB, a quantização de 4 bits (o padrão com a flag <code>-q</code>) é um bom começo. Um modelo de 7B ocupa então cerca de 4 GB, o que deixa espaço para o macOS e outros aplicativos. Considere 8 bits (<code>-q --q-bits 8</code>) com 32 GB ou mais se precisar de maior qualidade de saída.',
          },
          {
            q: 'O Ollama já executa modelos via MLX?',
            a: 'Sim. O Ollama 0.19, anunciado em 30 de março de 2026, adicionou um mecanismo MLX como prévia e, desde a versão 0.40 (25 de setembro de 2026), as arquiteturas suportadas rodam automaticamente em MLX no Apple Silicon. Isso acontece dentro do Ollama; o Ollama não documenta a exportação de seus modelos para o mlx-lm.',
          },
          {
            q: 'Como converto safetensors para MLX?',
            a: 'Execute mlx_lm.convert --hf-path com um ID de repositório do Hugging Face ou com uma pasta local que contenha config.json, os arquivos do tokenizer e os pesos safetensors. Adicione --mlx-path para uma nova pasta de saída e -q para quantização de 4 bits.',
          },
        ],
      },
      relatedReading: {
        title: 'Guias relacionados',
        items: [
          '[Ollama + MLX no Apple Silicon](/pt/prompt-bites/ollama-mlx-apple-silicon) -- Ollama + MLX no Apple Silicon',
          '[MLX vs Ollama vs llama.cpp no Mac](/pt/prompt-bites/mlx-vs-ollama-vs-llamacpp) -- MLX vs Ollama vs llama.cpp no Mac',
          '[Converter um modelo para GGUF com llama.cpp](/pt/prompt-bites/llama-cpp-gguf-conversion-guide)',
          '[Melhores modelos Ollama somente para CPU](/pt/prompt-bites/best-ollama-models-cpu-only) -- melhores modelos Ollama somente para CPU',
          '[Melhor configuração eGPU para MacBook LLM local 2026](/pt/prompt-bites/best-egpu-setup-for-macbook-local-llm-2026) -- configuração de eGPU para MacBook',
        ],
      },
      sources: {
        title: 'Fontes',
        items: [
          '[README do mlx-lm — instalação, conversão e envio](https://github.com/ml-explore/mlx-lm/blob/main/README.md)',
          '[convert.py do mlx-lm — opções de linha de comando](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/convert.py)',
          '[Versões do mlx-lm](https://github.com/ml-explore/mlx-lm/releases)',
          '[Ollama: anúncio da prévia com MLX](https://ollama.com/blog/mlx)',
          '[Notas da versão Ollama 0.40.0](https://github.com/ollama/ollama/releases/tag/v0.40.0)',
          '[FAQ do Ollama — onde os modelos ficam](https://docs.ollama.com/faq)',
          '[gguf2mlx no PyPI — descrição do conversor GGUF pelo desenvolvedor](https://pypi.org/project/gguf2mlx/)',
          '[Model card e licença do Meta Llama 3 8B](https://huggingface.co/meta-llama/Meta-Llama-3-8B)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/convert-ollama-model-to-mlx-overview-hero-es.webp',
    title: 'Cómo convertir modelos de Ollama a formato MLX',
    seoTitle: 'Convertir Ollama, GGUF o safetensors a MLX (2026)',
    metaDescription: 'mlx-lm no convierte directamente archivos de Ollama o GGUF. Usa un modelo listo de mlx-community o convierte safetensors de Hugging Face a MLX.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-04-17',
    current_models_mentioned: ['Llama 3', 'Qwen3.5', 'Mistral', 'DeepSeek V4.1 Flash'],
    current_hardware_mentioned: ['Apple Silicon'],
    educationalLevel: 'Intermedio',
    audience: 'Desarrolladores Mac queriendo modelos en formato MLX del ecosistema Ollama',
    parentArticle: '/local-llms/apple-silicon-local-llm-guide-2026',
    siblingBites: ['mlx-vs-ollama-vs-llamacpp', 'ollama-mlx-apple-silicon', 'ollama-vs-lm-studio'],
    is_living_page: false,
    leadAnswerBlock: '<strong>mlx-lm no lee el almacén de Ollama.</strong> Descarga un modelo MLX listo de mlx-community o convierte los safetensors originales de Hugging Face con mlx_lm.convert en Mac.',
    quickAnswerTop: {
      es: {
        question: '¿Cómo conviertes un modelo de Ollama a formato MLX?',
        answer: 'No puedes apuntar mlx-lm a un modelo de Ollama. Busca el mismo modelo en Hugging Face: descarga una versión MLX preconvertida de la organización mlx-community o convierte los pesos safetensors originales con mlx_lm.convert. Las familias populares como Llama 3, Qwen y Mistral ya tienen allí versiones MLX.',
        bullets: [
          'No puedes convertir modelos de Ollama directamente — el formato de modelo es diferente',
          'Modelos MLX preconvertidos existen en huggingface.co/mlx-community para la mayoría de modelos populares',
          'Para convertir tú mismo: ejecuta mlx_lm.convert sobre pesos safetensors (no admite archivos GGUF)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'mlx-lm no lee ~/.ollama/models',
          'La organización mlx-community en Hugging Face tiene versiones MLX preconvertidas de Llama, Qwen, Mistral, Phi, Gemma, DeepSeek y muchos otros — compruébalo allí antes de convertir',
          'Si no existe una versión preconvertida, usa el identificador del repositorio de los pesos SafeTensors originales en Hugging Face y ejecuta mlx_lm.convert — añade -q para cuantizar durante la conversión',
          'Ollama guarda los modelos en su propio almacenamiento en ~/.ollama/models — mlx-lm no puede leerlo, aunque Ollama 0.19 y posteriores ejecutan algunos modelos mediante MLX',
        ],
      },
      identify: {
        title: 'Antes del paso 1: identifica tu modelo de Ollama',
        content: [
          'Anota el modelo exacto antes de buscar en Hugging Face. <code>ollama ls</code> muestra los modelos instalados y <code>ollama show MODEL</code> enseña detalles como la arquitectura, el número de parámetros, la cuantización y, si el modelo lo incluye, el texto de la licencia.',
          'Busca la misma familia, tamaño y variante (base o instruct). Una etiqueta de Ollama no es un identificador de repositorio de Hugging Face, así que compara los nombres tú mismo.',
        ],
        codeBlock: 'ollama ls\nollama show llama3',
        codeLanguage: 'bash',
      },
      body1: {
        title: 'Paso 1: comprueba si existe un modelo MLX preconvertido',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Para usar un modelo de Ollama con MLX, busca el mismo modelo en Hugging Face y descarga una versión de mlx-community o convierte sus pesos safetensors con mlx_lm.convert.' },
          { type: 'plain-terms', text: 'En pocas palabras: no trasladas la copia de Ollama, sino que vuelves a obtener el modelo en un formato que MLX puede leer.' },
        ],
        content: [
          'Antes de convertir nada, visita <a href="https://huggingface.co/mlx-community" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">huggingface.co/mlx-community</a>. La comunidad mantiene cientos de modelos ya convertidos y cuantizados para MLX. Busca por el nombre del modelo — si existe allí, instalarlo requiere un solo comando y ninguna conversión.',
          'Si existe una versión preconvertida, ejecuta el modelo directamente con mlx-lm:',
          'mlx-lm funciona en Apple Silicon. El ejemplo siguiente es el modelo base (no conversacional) Llama 3 8B bajo la Meta Llama 3 Community License; para chatear, elige una versión instruct como <code>mlx-community/Meta-Llama-3-8B-Instruct-4bit</code>.',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.generate --model mlx-community/Meta-Llama-3-8B-4bit --prompt "Hello"',
        codeLanguage: 'bash',
      },
      body2: {
        title: 'Paso 2: convierte el modelo tú mismo (si no está preconvertido)',
        content: [
          'Si el modelo que quieres no está en mlx-community, usa el identificador del repositorio donde el autor publica los pesos SafeTensors originales en Hugging Face (no el de mlx-community) y ejecuta el conversor. La opción <code>-q</code> aplica cuantización de 4 bits durante la conversión:',
          'El tiempo de conversión depende del tamaño del modelo, la velocidad de descarga y tu Mac. El resultado es un directorio con fragmentos .safetensors y una configuración de tokenizer compatible con MLX.',
          'El conversor también acepta <code>--q-bits</code> (bits por peso, por ejemplo 8), <code>--q-group-size</code> y <code>--q-mode</code> (<code>affine</code> por defecto; también están disponibles <code>mxfp4</code>, <code>nvfp4</code> y <code>mxfp8</code>). Ejecuta <code>mlx_lm.convert --help</code> para ver todas las opciones de tu versión instalada de <a href="https://github.com/ml-explore/mlx-lm" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">mlx-lm</a>. Estas tres solo tienen efecto junto con <code>-q</code>, por ejemplo <code>-q --q-bits 8</code>.',
          '<code>--hf-path</code> acepta un identificador de repositorio de Hugging Face o una carpeta local, así que no hace falta una descarga aparte. La carpeta de <code>--mlx-path</code> no debe existir todavía. Prueba el resultado con <code>mlx_lm.generate --model ./converted-model --prompt &quot;Hello&quot;</code>.',
          'Una copia convertida sigue bajo la licencia del modelo original. Lee la ficha del modelo antes de usarlo y súbelo con <code>--upload-repo</code> solo si la licencia permite redistribuirlo. mlx-lm también remite al <a href="https://huggingface.co/spaces/mlx-community/mlx-my-repo" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">Space mlx-my-repo</a>, que convierte modelos del Hub en Hugging Face en lugar de en tu Mac.',
          'Estas opciones corresponden a mlx-lm 0.32.2 (Python 3.11 o posterior).',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.convert --hf-path original-org/model-name --mlx-path ./converted-model -q',
        codeLanguage: 'bash',
      },
      gguf: {
        title: 'Convertir archivos GGUF a MLX',
        content: [
          '<code>mlx_lm.convert</code> lee carpetas de modelos de Hugging Face con pesos safetensors, no archivos GGUF. Si los pesos originales están disponibles, convierte esos: un archivo GGUF suele estar ya cuantizado y esa pérdida de calidad se arrastra.',
          'Para un modelo que solo existe en GGUF, la herramienta de terceros <a href="https://pypi.org/project/gguf2mlx/" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">gguf2mlx</a> (Apache-2.0) convierte las arquitecturas compatibles en una carpeta que mlx-lm puede cargar, según su desarrollador. No forma parte de mlx-lm, rechaza algunas arquitecturas y PromptQuorum no la ha probado. PyPI la clasifica como beta. Su salida por defecto es FP16 o BF16 sin cuantizar, así que prevé espacio en disco.',
        ],
        codeBlock: 'pip install gguf2mlx\ngguf2mlx --input model.gguf --output ./mlx-model',
        codeLanguage: 'bash',
      },
      errors: {
        title: 'Errores de conversión habituales',
        items: [
          '<strong>No safetensors found:</strong> el repositorio o la carpeta no contiene pesos safetensors, por ejemplo porque solo ofrece archivos GGUF.',
          '<strong>La ruta de salida ya existe (Cannot save to the path):</strong> elimina la carpeta de salida o elige un nuevo <code>--mlx-path</code>.',
          '<strong>Acceso denegado a un modelo restringido:</strong> acepta las condiciones en la página del modelo e inicia sesión con <code>hf auth login</code>.',
          '<strong>El modelo necesita código propio:</strong> añade <code>--trust-remote-code</code> solo si confías en el repositorio, porque se ejecuta su código.',
          '<strong>Arquitectura no compatible:</strong> actualiza con <code>pip install -U mlx-lm</code> y comprueba que mlx-lm admita la familia del modelo.',
        ],
      },
      body3: {
        title: 'El backend MLX de Ollama no sustituye la conversión',
        content: [
          'Ollama 0.19, anunciado el 30 de marzo de 2026, añadió un motor basado en MLX para Apple Silicon. <a href="https://ollama.com/blog/mlx" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">El anuncio de Ollama</a> lo describe como una versión preliminar para Mac con más de 32 GB de memoria unificada, lanzada con Qwen3.5-35B-A3B. Desde la <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">versión 0.40</a> (25 de septiembre de 2026), las notas de la versión de Ollama indican que las arquitecturas compatibles con el runtime MLX se ejecutan automáticamente con MLX en Apple Silicon.',
          'Ollama no documenta una forma de exportar sus modelos almacenados a mlx-lm. Para obtener un modelo MLX para mlx-lm, los pasos anteriores siguen siendo válidos: usa un modelo preconvertido de mlx-community o convierte tú mismo los pesos originales de Hugging Face.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre la conversión de modelos a MLX',
        faqs: [
          {
            q: '¿Puedo exportar un modelo de Ollama e importarlo en MLX?',
            a: 'No. Ollama guarda los modelos descargados como archivos blob con nombre de hash en ~/.ollama/models, mientras que mlx_lm.convert espera una carpeta con formato Hugging Face y pesos safetensors. Descarga los pesos originales de Hugging Face.',
          },
          {
            q: '¿Admite mlx-lm archivos GGUF como entrada de conversión?',
            a: 'No. mlx_lm.convert carga pesos safetensors, por lo que un repositorio que solo tiene GGUF falla, con un error por falta de config.json o «No safetensors found». Usa los pesos safetensors originales de Hugging Face o un conversor de GGUF de terceros, como se describe arriba.',
          },
          {
            q: '¿Qué modelos tienen versiones MLX preconvertidas?',
            a: 'mlx-community cubre la mayoría de las familias de pesos abiertos, incluidos lanzamientos recientes como DeepSeek V4.1 Flash, además de Llama, Qwen, Mistral, Phi y Gemma. Suelen estar disponibles versiones cuantizadas de 4 y 8 bits. Visita huggingface.co/mlx-community y busca por nombre de familia.',
          },
          {
            q: '¿Qué cuantización debo usar al convertir a MLX?',
            a: 'Para modelos de 7B a 8B con 16 GB de memoria unificada y modelos de 14B con 24 GB, la cuantización de 4 bits (el valor por defecto con la opción <code>-q</code>) es un buen punto de partida. Un modelo de 7B ocupa entonces unos 4 GB, lo que deja sitio para macOS y otras aplicaciones. Plantéate 8 bits (<code>-q --q-bits 8</code>) con 32 GB o más si necesitas mayor calidad de salida.',
          },
          {
            q: '¿Ejecuta ya Ollama modelos mediante MLX?',
            a: 'Sí. Ollama 0.19, anunciado el 30 de marzo de 2026, añadió un motor MLX como versión preliminar y, desde la versión 0.40 (25 de septiembre de 2026), las arquitecturas compatibles se ejecutan automáticamente con MLX en Apple Silicon. Esto ocurre dentro de Ollama; Ollama no documenta la exportación de sus modelos a mlx-lm.',
          },
          {
            q: '¿Cómo convierto safetensors a MLX?',
            a: 'Ejecuta mlx_lm.convert --hf-path con un identificador de repositorio de Hugging Face o con una carpeta local que contenga config.json, los archivos del tokenizer y los pesos safetensors. Añade --mlx-path para una carpeta de salida nueva y -q para cuantizar a 4 bits.',
          },
        ],
      },
      relatedReading: {
        title: 'Guías relacionadas',
        items: [
          '[Ollama + MLX en Apple Silicon](/es/prompt-bites/ollama-mlx-apple-silicon) -- Ollama + MLX en Apple Silicon',
          '[MLX vs Ollama vs llama.cpp en Mac](/es/prompt-bites/mlx-vs-ollama-vs-llamacpp) -- MLX vs Ollama vs llama.cpp en Mac',
          '[Convertir un modelo a GGUF con llama.cpp](/es/prompt-bites/llama-cpp-gguf-conversion-guide)',
          '[Mejores modelos Ollama solo para CPU](/es/prompt-bites/best-ollama-models-cpu-only) -- mejores modelos Ollama solo para CPU',
          '[Mejor configuración eGPU para MacBook LLM local 2026](/es/prompt-bites/best-egpu-setup-for-macbook-local-llm-2026) -- configuración de eGPU para MacBook',
        ],
      },
      sources: {
        title: 'Fuentes',
        items: [
          '[README de mlx-lm — instalación, conversión y subida](https://github.com/ml-explore/mlx-lm/blob/main/README.md)',
          '[convert.py de mlx-lm — opciones de línea de comandos](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/convert.py)',
          '[Versiones de mlx-lm](https://github.com/ml-explore/mlx-lm/releases)',
          '[Ollama: anuncio de la versión preliminar de MLX](https://ollama.com/blog/mlx)',
          '[Notas de la versión Ollama 0.40.0](https://github.com/ollama/ollama/releases/tag/v0.40.0)',
          '[Preguntas frecuentes de Ollama — dónde se guardan los modelos](https://docs.ollama.com/faq)',
          '[gguf2mlx en PyPI — descripción del conversor GGUF por su desarrollador](https://pypi.org/project/gguf2mlx/)',
          '[Ficha y licencia del modelo Meta Llama 3 8B](https://huggingface.co/meta-llama/Meta-Llama-3-8B)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/convert-ollama-model-to-mlx-overview-hero-ar.webp',
    title: 'كيفية تحويل نماذج ⁨Ollama⁩ إلى صيغة ⁨MLX⁩',
    seoTitle: 'تحويل نماذج Ollama وGGUF إلى MLX على Mac (2026)',
    metaDescription: 'لا يحوّل mlx-lm ملفات Ollama أو GGUF مباشرةً. نزّل نموذج MLX جاهزًا من mlx-community أو حوّل أوزان safetensors من Hugging Face بالأمر mlx_lm.convert.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-04-17',
    current_models_mentioned: ['Llama 3', 'Qwen3.5', 'Mistral', 'DeepSeek V4.1 Flash'],
    current_hardware_mentioned: ['Apple Silicon'],
    educationalLevel: 'Intermediate',
    audience: 'مطورو Mac الراغبون في نماذج بصيغة MLX من منظومة Ollama',
    parentArticle: '/local-llms/apple-silicon-local-llm-guide-2026',
    siblingBites: ['mlx-vs-ollama-vs-llamacpp', 'ollama-mlx-apple-silicon', 'ollama-vs-lm-studio'],
    is_living_page: false,
    leadAnswerBlock: '<strong>لا يستطيع mlx-lm قراءة مخزن نماذج Ollama.</strong> نزّل نموذج MLX جاهزًا من mlx-community، أو حوّل أوزان safetensors الأصلية من Hugging Face بالأمر mlx_lm.convert على Mac.',
    quickAnswerTop: {
      ar: {
        question: 'كيف تحوّل نموذج Ollama إلى صيغة MLX؟',
        answer: 'لا يمكنك توجيه mlx-lm إلى نموذج Ollama. ابحث بدلًا من ذلك عن النموذج نفسه على Hugging Face: نزّل نسخة MLX محوَّلة مسبقًا من منظمة mlx-community، أو حوّل أوزان safetensors الأصلية بالأمر mlx_lm.convert. وللعائلات الشائعة مثل Llama 3 وQwen وMistral نسخ MLX هناك بالفعل.',
        bullets: [
          'لا يمكن تحويل نماذج Ollama مباشرةً — صيغة النموذج مختلفة',
          'نماذج MLX محوَّلة مسبقًا متوفرة على huggingface.co/mlx-community لمعظم النماذج الشائعة',
          'للتحويل بنفسك: نفّذ mlx_lm.convert على أوزان safetensors (لا يقبل ملفات GGUF)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'لا يقرأ mlx-lm المجلد ~/.ollama/models',
          'تضم منظمة mlx-community على Hugging Face نسخ MLX محوَّلة مسبقًا من Llama وQwen وMistral وPhi وGemma وDeepSeek وغيرها — تحقق منها أولًا قبل التحويل',
          'إذا لم توجد نسخة محوَّلة مسبقًا، استخدم معرّف مستودع أوزان SafeTensors الأصلية على Hugging Face ثم نفّذ mlx_lm.convert — أضف -q للتكميم أثناء التحويل',
          'يحتفظ Ollama بالنماذج في مخزنه الخاص ضمن ~/.ollama/models — ولا يستطيع mlx-lm قراءته، رغم أن Ollama 0.19 وما بعده يشغّلان بعض النماذج عبر MLX',
        ],
      },
      identify: {
        title: 'قبل الخطوة 1: حدِّد نموذج Ollama لديك',
        content: [
          'دوّن اسم النموذج بدقة قبل البحث على Hugging Face. يعرض الأمر <code>ollama ls</code> النماذج المثبّتة، ويعرض الأمر <code>ollama show MODEL</code> تفاصيل مثل البنية وعدد المعاملات والتكميم، ونص الترخيص إن كان مرفقًا بالنموذج.',
          'ابحث عن العائلة والحجم والنوع نفسه (base أو instruct). وسم Ollama ليس معرّف مستودع على Hugging Face، لذا قارن الأسماء بنفسك.',
        ],
        codeBlock: 'ollama ls\nollama show llama3',
        codeLanguage: 'bash',
      },
      body1: {
        title: 'الخطوة 1: تحقق من وجود نموذج MLX محوَّل مسبقًا',
        snippetBlocks: [
          { type: 'one-sentence', text: 'لاستخدام نموذج من Ollama مع MLX، ابحث عن النموذج نفسه على Hugging Face ثم نزّل نسخة mlx-community أو حوّل أوزان safetensors بالأمر mlx_lm.convert.' },
          { type: 'plain-terms', text: 'بعبارة بسيطة: أنت لا تنقل نسخة Ollama، بل تجلب النموذج من جديد بصيغة يستطيع MLX قراءتها.' },
        ],
        content: [
          'قبل تحويل أي شيء، زر <a href="https://huggingface.co/mlx-community" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">huggingface.co/mlx-community</a>. يحتفظ المجتمع بمئات النماذج المحوَّلة والمُكمَّمة لـ MLX. ابحث باسم النموذج — إذا كان موجودًا هناك، فتثبيته يتطلب أمرًا واحدًا ولا يحتاج إلى تحويل.',
          'إذا وُجدت نسخة محوَّلة مسبقًا، شغّل النموذج مباشرةً باستخدام mlx-lm:',
          'يعمل mlx-lm على Apple Silicon. المثال أدناه هو النموذج الأساسي (غير المخصص للمحادثة) Llama 3 8B الخاضع لترخيص Meta Llama 3 Community License؛ وللمحادثة اختر نسخة instruct مثل <code>mlx-community/Meta-Llama-3-8B-Instruct-4bit</code>.',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.generate --model mlx-community/Meta-Llama-3-8B-4bit --prompt "Hello"',
        codeLanguage: 'bash',
      },
      body2: {
        title: 'الخطوة 2: حوّل النموذج بنفسك (إذا لم يكن محوَّلًا مسبقًا)',
        content: [
          'إذا لم يكن النموذج الذي تريده في mlx-community، فاستخدم معرّف المستودع الذي ينشر فيه مؤلف النموذج أوزان SafeTensors الأصلية على Hugging Face (وليس mlx-community) ثم شغّل المحوّل. يطبّق الخيار <code>-q</code> تكميم 4 بت أثناء التحويل:',
          'تعتمد مدة التحويل على حجم النموذج وسرعة التنزيل وجهازك. والناتج مجلد يحتوي على أجزاء .safetensors وإعدادات tokenizer متوافقة مع MLX.',
          'يقبل المحوّل أيضًا <code>--q-bits</code> (عدد البتات لكل وزن، مثل 8) و<code>--q-group-size</code> و<code>--q-mode</code> (الافتراضي <code>affine</code>؛ وتتوفر أيضًا <code>mxfp4</code> و<code>nvfp4</code> و<code>mxfp8</code>). نفّذ <code>mlx_lm.convert --help</code> لعرض جميع الخيارات في إصدارك المثبّت من <a href="https://github.com/ml-explore/mlx-lm" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">mlx-lm</a>. لا تعمل هذه الخيارات الثلاثة إلا مع <code>-q</code>، مثل <code>-q --q-bits 8</code>.',
          'يقبل الخيار <code>--hf-path</code> معرّف مستودع على Hugging Face أو مجلدًا محليًا، فلا حاجة إلى تنزيل منفصل. ويجب ألا يكون مجلد <code>--mlx-path</code> موجودًا مسبقًا. اختبر النتيجة بالأمر <code>mlx_lm.generate --model ./converted-model --prompt &quot;Hello&quot;</code>.',
          'تبقى النسخة المحوَّلة خاضعة لترخيص النموذج الأصلي. اقرأ بطاقة النموذج قبل استخدامه، ولا ترفعه بالخيار <code>--upload-repo</code> إلا إذا كان الترخيص يسمح بإعادة التوزيع. ويشير mlx-lm أيضًا إلى <a href="https://huggingface.co/spaces/mlx-community/mlx-my-repo" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">مساحة mlx-my-repo</a> التي تحوّل نماذج Hub على Hugging Face بدلًا من جهازك.',
          'تتوافق هذه الخيارات مع mlx-lm 0.32.2 (يتطلب Python 3.11 أو أحدث).',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.convert --hf-path original-org/model-name --mlx-path ./converted-model -q',
        codeLanguage: 'bash',
      },
      gguf: {
        title: 'تحويل ملفات GGUF إلى MLX',
        content: [
          'يقرأ الأمر <code>mlx_lm.convert</code> مجلدات نماذج Hugging Face التي تحتوي على أوزان safetensors، لا ملفات GGUF. إذا كانت الأوزان الأصلية متاحة فحوّلها هي: فملف GGUF يكون غالبًا مكمَّمًا مسبقًا، ويبقى فقدان الجودة هذا بعد التحويل.',
          'للنموذج المتوفر بصيغة GGUF فقط، تحوّل أداة الطرف الثالث <a href="https://pypi.org/project/gguf2mlx/" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">gguf2mlx</a> (ترخيص Apache-2.0) البنى المدعومة إلى مجلد يستطيع mlx-lm تحميله، وفقًا لمطوّرها. وهي ليست جزءًا من mlx-lm، وترفض بعض البنى، ولم يختبرها PromptQuorum. وهي مصنّفة على PyPI كإصدار تجريبي (Beta). ومخرجها الافتراضي FP16 أو BF16 غير مكمَّم، فخصّص مساحة كافية على القرص.',
        ],
        codeBlock: 'pip install gguf2mlx\ngguf2mlx --input model.gguf --output ./mlx-model',
        codeLanguage: 'bash',
      },
      errors: {
        title: 'أخطاء التحويل الشائعة',
        items: [
          '<strong>No safetensors found:</strong> لا يحتوي المستودع أو المجلد على أوزان safetensors، مثلًا لأنه يوفّر ملفات GGUF فقط.',
          '<strong>مسار الإخراج موجود مسبقًا (Cannot save to the path):</strong> احذف مجلد الإخراج أو اختر قيمة جديدة للخيار <code>--mlx-path</code>.',
          '<strong>رفض الوصول إلى نموذج مقيَّد:</strong> وافق على الشروط في صفحة النموذج ثم سجّل الدخول بالأمر <code>hf auth login</code>.',
          '<strong>النموذج يتطلب شيفرة مخصصة:</strong> لا تضف <code>--trust-remote-code</code> إلا إذا كنت تثق بالمستودع، لأن ذلك يشغّل شيفرته.',
          '<strong>البنية غير مدعومة:</strong> حدّث بالأمر <code>pip install -U mlx-lm</code> وتحقق من أن mlx-lm يدعم عائلة النموذج.',
        ],
      },
      body3: {
        title: 'واجهة MLX في Ollama لا تغني عن التحويل',
        content: [
          'أضاف Ollama 0.19، المعلن عنه في 30 مارس 2026، محركًا مبنيًا على MLX لأجهزة Apple Silicon. ويصفه <a href="https://ollama.com/blog/mlx" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">إعلان Ollama</a> بأنه معاينة لأجهزة Mac ذات ذاكرة موحّدة تتجاوز 32 GB، وأُطلق مع Qwen3.5-35B-A3B. ومنذ <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">الإصدار 0.40</a> (25 سبتمبر 2026)، تذكر ملاحظات إصدار Ollama أن بنى النماذج التي يدعمها وقت تشغيل MLX تعمل تلقائيًا عبر MLX على Apple Silicon.',
          'لا يوثّق Ollama طريقةً لتصدير نماذجه المخزّنة إلى mlx-lm. وللحصول على نموذج MLX يعمل مع mlx-lm تبقى الخطوات أعلاه سارية: استخدم نموذجًا محوَّلًا مسبقًا من mlx-community أو حوّل أوزان Hugging Face الأصلية بنفسك.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول تحويل النماذج إلى MLX',
        faqs: [
          {
            q: 'هل يمكنني تصدير نموذج من Ollama واستيراده إلى MLX؟',
            a: 'لا. يحفظ Ollama النماذج المنزَّلة ملفاتِ blob مسمّاة بقيمة التجزئة ضمن ~/.ollama/models، بينما يتوقع mlx_lm.convert مجلدًا بصيغة Hugging Face يحتوي على أوزان safetensors. نزّل الأوزان الأصلية من Hugging Face.',
          },
          {
            q: 'هل يدعم mlx-lm ملفات GGUF كمدخل للتحويل؟',
            a: 'لا. يحمّل mlx_lm.convert أوزان safetensors، لذا يفشل مع مستودع لا يحتوي إلا على GGUF، بخطأ يفيد بغياب config.json أو برسالة "No safetensors found". استخدم أوزان safetensors الأصلية من Hugging Face أو محوّل GGUF من طرف ثالث كما هو موضح أعلاه.',
          },
          {
            q: 'ما النماذج التي لها نسخ MLX محوَّلة مسبقًا؟',
            a: 'تغطي mlx-community معظم عائلات النماذج مفتوحة الأوزان، بما فيها إصدارات حديثة مثل DeepSeek V4.1 Flash، إضافةً إلى Llama وQwen وMistral وPhi وGemma. تتوفر عادةً نسخ مُكمَّمة بـ 4 و8 بت. زر huggingface.co/mlx-community وابحث باسم العائلة.',
          },
          {
            q: 'ما مستوى التكميم المناسب عند التحويل إلى MLX؟',
            a: 'لنماذج 7B–8B على ذاكرة موحّدة 16 GB ونماذج 14B على 24 GB، يُعد تكميم 4 بت (الافتراضي مع الخيار <code>-q</code>) بداية مناسبة. يشغل نموذج 7B عندئذ نحو 4 GB، فتبقى مساحة لنظام macOS والتطبيقات الأخرى. وفكّر في 8 بت (<code>-q --q-bits 8</code>) مع 32 GB أو أكثر إذا احتجت إلى جودة إخراج أعلى.',
          },
          {
            q: 'هل يشغّل Ollama النماذج عبر MLX الآن؟',
            a: 'نعم. أضاف Ollama 0.19، المعلن عنه في 30 مارس 2026، محرك MLX كمعاينة، ومنذ الإصدار 0.40 (25 سبتمبر 2026) تعمل البنى المدعومة تلقائيًا عبر MLX على Apple Silicon. يحدث ذلك داخل Ollama؛ ولا يوثّق Ollama تصدير نماذجه لاستخدامها مع mlx-lm.',
          },
          {
            q: 'كيف أحوّل safetensors إلى MLX؟',
            a: 'نفّذ mlx_lm.convert --hf-path مع معرّف مستودع على Hugging Face، أو مع مجلد محلي يحتوي على config.json وملفات tokenizer وأوزان safetensors. أضف --mlx-path لمجلد إخراج جديد و-q لتكميم 4 بت.',
          },
        ],
      },
      relatedReading: {
        title: 'أدلة ذات صلة',
        items: [
          '[Ollama + MLX على Apple Silicon](/ar/prompt-bites/ollama-mlx-apple-silicon) -- Ollama + MLX على Apple Silicon',
          '[MLX مقابل Ollama مقابل llama.cpp على Mac](/ar/prompt-bites/mlx-vs-ollama-vs-llamacpp) -- مقارنة MLX وOllama وllama.cpp على Mac',
          '[تحويل نموذج إلى GGUF باستخدام llama.cpp](/ar/prompt-bites/llama-cpp-gguf-conversion-guide)',
          '[أفضل نماذج Ollama لـCPU فقط](/ar/prompt-bites/best-ollama-models-cpu-only) -- نماذج Ollama للتشغيل على CPU فقط',
          '[أفضل إعداد eGPU لـMacBook LLM محلي 2026](/ar/prompt-bites/best-egpu-setup-for-macbook-local-llm-2026) -- إعداد eGPU لأجهزة MacBook',
        ],
      },
      sources: {
        title: 'المصادر',
        items: [
          '[ملف README لمشروع mlx-lm — التثبيت والتحويل والرفع](https://github.com/ml-explore/mlx-lm/blob/main/README.md)',
          '[ملف convert.py في mlx-lm — خيارات سطر الأوامر](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/convert.py)',
          '[إصدارات mlx-lm](https://github.com/ml-explore/mlx-lm/releases)',
          '[Ollama: إعلان معاينة MLX](https://ollama.com/blog/mlx)',
          '[ملاحظات إصدار Ollama 0.40.0](https://github.com/ollama/ollama/releases/tag/v0.40.0)',
          '[الأسئلة الشائعة في Ollama — مكان حفظ النماذج](https://docs.ollama.com/faq)',
          '[gguf2mlx على PyPI — وصف المطوّر لمحوّل GGUF](https://pypi.org/project/gguf2mlx/)',
          '[بطاقة نموذج Meta Llama 3 8B وترخيصه](https://huggingface.co/meta-llama/Meta-Llama-3-8B)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/convert-ollama-model-to-mlx-overview-hero-ko.webp',
    title: 'Ollama 모델을 MLX 형식으로 변환하는 방법',
    seoTitle: 'Ollama·GGUF 모델 MLX 변환 방법 (2026)',
    metaDescription: 'mlx-lm은 Ollama·GGUF 파일을 직접 변환하지 못합니다. mlx-community 모델을 쓰거나 safetensors를 변환하십시오.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-04-17',
    current_models_mentioned: ['Llama 3', 'Qwen3.5', 'Mistral', 'DeepSeek V4.1 Flash'],
    current_hardware_mentioned: ['Apple Silicon'],
    educationalLevel: '중급',
    audience: 'Ollama 생태계에서 MLX 형식 모델을 원하는 Mac 개발자',
    parentArticle: '/local-llms/apple-silicon-local-llm-guide-2026',
    siblingBites: ['mlx-vs-ollama-vs-llamacpp', 'ollama-mlx-apple-silicon', 'ollama-vs-lm-studio'],
    is_living_page: false,
    leadAnswerBlock: '<strong>mlx-lm은 Ollama 저장소를 읽지 못합니다.</strong> mlx-community의 준비된 MLX 모델을 내려받거나 Hugging Face의 원본 safetensors를 Mac에서 mlx_lm.convert로 변환하십시오.',
    quickAnswerTop: {
      ko: {
        question: 'Ollama 모델을 MLX 형식으로 어떻게 변환합니까?',
        answer: 'mlx-lm이 Ollama 모델을 직접 읽게 할 수는 없습니다. 대신 Hugging Face에서 같은 모델을 찾으십시오. mlx-community 조직의 사전 변환 MLX 버전을 내려받거나 원본 safetensors 가중치를 mlx_lm.convert로 변환하면 됩니다. Llama 3, Qwen, Mistral 같은 인기 계열은 이미 MLX 버전이 있습니다.',
        bullets: [
          'Ollama 모델은 직접 변환할 수 없습니다 — 모델 형식이 다릅니다',
          '사전 변환된 MLX 모델이 대부분의 인기 모델에 대해 huggingface.co/mlx-community에 존재합니다',
          '직접 변환하려면: safetensors 가중치에 mlx_lm.convert를 실행하십시오(GGUF 파일은 받지 않습니다)',
        ],
        updatedDate: '2026-12',
      },
    },
    targetKeywords: [
      'Ollama MLX 변환',
      'Ollama 모델 MLX 형식',
      'mlx-lm convert 사용법',
      'Hugging Face MLX 모델 다운로드',
      'Apple Silicon 로컬 LLM',
    ],
    readTime: '3분 분량',
    schema: {
      inLanguage: 'ko',
      url: 'https://www.promptquorum.com/ko/prompt-bites/convert-ollama-model-to-mlx',
      'proficiencyLevel': '중급',
    },
    breadcrumbSchema: {
      items: [
        { position: 1, name: '홈', url: 'https://www.promptquorum.com/ko' },
        { position: 2, name: 'Prompt Bites', url: 'https://www.promptquorum.com/ko/prompt-bites' },
        { position: 3, name: 'Ollama 모델을 MLX 형식으로 변환하는 방법', url: 'https://www.promptquorum.com/ko/prompt-bites/convert-ollama-model-to-mlx' },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'mlx-lm은 ~/.ollama/models를 못 읽습니다',
          'Hugging Face의 mlx-community 조직에는 Llama, Qwen, Mistral, Phi, Gemma, DeepSeek 등 많은 모델의 사전 변환된 MLX 버전이 있습니다 — 변환하기 전에 먼저 확인하십시오',
          '사전 변환된 버전이 없다면 Hugging Face에 있는 원본 SafeTensors 가중치의 저장소 ID를 지정해 mlx_lm.convert를 실행하십시오 — -q를 붙이면 변환 중에 양자화됩니다',
          'Ollama는 모델을 자체 저장소(~/.ollama/models)에 보관하며 mlx-lm은 이를 읽을 수 없습니다. Ollama 0.19 이후 버전이 일부 모델을 MLX로 실행할 수 있어도 마찬가지입니다',
        ],
      },
      identify: {
        title: '1단계 전에: Ollama 모델 확인하기',
        content: [
          'Hugging Face에서 검색하기 전에 정확한 모델을 적어 두십시오. <code>ollama ls</code>는 설치된 모델을 나열하고, <code>ollama show MODEL</code>은 아키텍처, 파라미터 수, 양자화, 그리고 모델에 포함된 경우 라이선스 본문 같은 정보를 보여 줍니다.',
          '같은 계열, 크기, 유형(base 또는 instruct)을 검색하십시오. Ollama 태그는 Hugging Face 저장소 ID가 아니므로 이름을 직접 대조해야 합니다.',
        ],
        codeBlock: 'ollama ls\nollama show llama3',
        codeLanguage: 'bash',
      },
      body1: {
        title: '1단계: 사전 변환된 MLX 모델이 있는지 확인',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama 모델을 MLX에서 사용하려면 Hugging Face에서 같은 모델을 찾아 mlx-community 버전을 내려받거나 safetensors 가중치를 mlx_lm.convert로 변환하십시오.' },
          { type: 'plain-terms', text: '쉽게 말해 Ollama의 사본을 옮기는 것이 아니라, MLX가 읽을 수 있는 형태로 모델을 다시 받는 것입니다.' },
        ],
        content: [
          '무언가를 변환하기 전에 <a href="https://huggingface.co/mlx-community" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">huggingface.co/mlx-community</a>를 방문하십시오. 커뮤니티가 MLX용으로 이미 변환하고 양자화한 모델을 수백 개 관리하고 있습니다. 모델 이름으로 검색하십시오 — 거기에 있다면 변환 없이 명령 하나로 설치할 수 있습니다.',
          '사전 변환된 버전이 있다면 mlx-lm으로 모델을 바로 실행하십시오:',
          'mlx-lm은 Apple Silicon에서 실행됩니다. 아래 예시는 Meta Llama 3 Community License가 적용되는 기본 모델(대화용 아님) Llama 3 8B입니다. 대화에는 <code>mlx-community/Meta-Llama-3-8B-Instruct-4bit</code> 같은 instruct 버전을 선택하십시오.',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.generate --model mlx-community/Meta-Llama-3-8B-4bit --prompt "Hello"',
        codeLanguage: 'bash',
      },
      body2: {
        title: '2단계: 직접 모델 변환 (사전 변환본이 없는 경우)',
        content: [
          '원하는 모델이 mlx-community에 없다면, 모델 작성자가 원본 SafeTensors 가중치를 올린 Hugging Face 저장소(mlx-community가 아님)의 저장소 ID를 지정해 변환기를 실행하십시오. <code>-q</code> 플래그는 변환 중 4비트 양자화를 적용합니다:',
          '변환 시간은 모델 크기, 다운로드 속도, Mac 사양에 따라 달라집니다. 결과물은 .safetensors 샤드와 MLX 호환 토크나이저 설정이 담긴 디렉터리입니다.',
          '변환기는 <code>--q-bits</code>(가중치당 비트 수, 예: 8), <code>--q-group-size</code>, <code>--q-mode</code>(기본값은 <code>affine</code>이며 <code>mxfp4</code>, <code>nvfp4</code>, <code>mxfp8</code>도 사용 가능)도 지원합니다. 설치된 <a href="https://github.com/ml-explore/mlx-lm" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">mlx-lm</a> 버전의 모든 옵션은 <code>mlx_lm.convert --help</code>로 확인하십시오. 이 세 옵션은 <code>-q</code>와 함께 써야 적용됩니다. 예: <code>-q --q-bits 8</code>.',
          '<code>--hf-path</code>에는 Hugging Face 저장소 ID나 로컬 폴더를 지정할 수 있으므로 따로 내려받을 필요가 없습니다. <code>--mlx-path</code> 폴더는 아직 없어야 합니다. <code>mlx_lm.generate --model ./converted-model --prompt &quot;Hello&quot;</code>로 결과를 확인하십시오.',
          '변환한 사본에도 원본 모델의 라이선스가 적용됩니다. 사용 전에 모델 카드를 읽고, 라이선스가 재배포를 허용하는 경우에만 <code>--upload-repo</code>로 업로드하십시오. mlx-lm은 <a href="https://huggingface.co/spaces/mlx-community/mlx-my-repo" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">mlx-my-repo Space</a>도 안내하는데, 이곳은 Mac이 아니라 Hugging Face에서 Hub 모델을 변환합니다.',
          '이 옵션들은 mlx-lm 0.32.2 기준입니다(Python 3.11 이상).',
        ],
        codeBlock: 'pip install mlx-lm\nmlx_lm.convert --hf-path original-org/model-name --mlx-path ./converted-model -q',
        codeLanguage: 'bash',
      },
      gguf: {
        title: 'GGUF 파일을 MLX로 변환하기',
        content: [
          '<code>mlx_lm.convert</code>는 safetensors 가중치가 있는 Hugging Face 모델 폴더를 읽으며 GGUF 파일은 읽지 않습니다. 원본 가중치를 구할 수 있으면 그것을 변환하십시오. GGUF 파일은 이미 양자화된 경우가 많고, 그 품질 손실이 그대로 남습니다.',
          'GGUF로만 존재하는 모델에는 서드파티 도구 <a href="https://pypi.org/project/gguf2mlx/" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">gguf2mlx</a>(Apache-2.0)가 있습니다. 개발자에 따르면 지원 아키텍처를 mlx-lm이 불러올 수 있는 폴더로 변환합니다. mlx-lm의 일부가 아니며 일부 아키텍처는 거부하고, PromptQuorum은 테스트하지 않았습니다. PyPI에는 베타로 표시되어 있습니다. 기본 출력은 양자화하지 않은 FP16 또는 BF16이므로 디스크 공간을 확보하십시오.',
        ],
        codeBlock: 'pip install gguf2mlx\ngguf2mlx --input model.gguf --output ./mlx-model',
        codeLanguage: 'bash',
      },
      errors: {
        title: '자주 발생하는 변환 오류',
        items: [
          '<strong>No safetensors found:</strong> 저장소나 폴더에 safetensors 가중치가 없습니다. 예를 들어 GGUF 파일만 제공하는 경우입니다.',
          '<strong>출력 경로가 이미 있음(Cannot save to the path):</strong> 출력 폴더를 삭제하거나 새 <code>--mlx-path</code>를 지정하십시오.',
          '<strong>접근 제한 모델에서 거부됨:</strong> 모델 페이지에서 약관에 동의한 뒤 <code>hf auth login</code>으로 로그인하십시오.',
          '<strong>모델에 자체 코드가 필요함:</strong> 저장소의 코드가 실행되므로 신뢰하는 경우에만 <code>--trust-remote-code</code>를 추가하십시오.',
          '<strong>지원하지 않는 아키텍처:</strong> <code>pip install -U mlx-lm</code>으로 업데이트하고 mlx-lm이 해당 모델 계열을 지원하는지 확인하십시오.',
          '<strong>pip에서 맞는 배포판을 찾지 못함(No matching distribution):</strong> 네이티브가 아닌 Python이 원인일 수 있습니다. MLX 설치 문서에 따르면 Apple Silicon Mac에서 <code>platform.processor()</code>가 <code>arm</code>이 아니라 <code>i386</code>을 반환하면 x86용 Python입니다. 네이티브 arm Python을 사용하고, 터미널에 \'Rosetta를 사용하여 열기\'가 켜져 있으면 끄십시오.',
        ],
      },
      body3: {
        title: 'Ollama의 MLX 백엔드는 변환을 대체하지 않습니다',
        content: [
          '2026년 3월 30일에 발표된 Ollama 0.19는 Apple Silicon용 MLX 기반 엔진을 추가했습니다. <a href="https://ollama.com/blog/mlx" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">Ollama 공지</a>는 이를 통합 메모리 32 GB 초과 Mac을 위한 프리뷰로 설명하며, Qwen3.5-35B-A3B로 시작되었습니다. Ollama 릴리스 노트에 따르면 <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">0.40 버전</a>(2026년 9월 25일)부터는 MLX 런타임이 지원하는 모델 아키텍처가 Apple Silicon에서 자동으로 MLX로 실행됩니다.',
          'Ollama는 저장된 모델을 mlx-lm용으로 내보내는 방법을 문서화하지 않았습니다. mlx-lm에서 사용할 MLX 모델이 필요하다면 위 단계가 그대로 적용됩니다. mlx-community의 사전 변환 모델을 사용하거나 원본 Hugging Face 가중치를 직접 변환하십시오.',
          'Ollama 안에서 MLX를 쓰는 것이 목적이라면 변환이 필요 없을 수 있습니다. 2026년 12월 19일 확인 기준, Ollama 라이브러리의 <a href="https://ollama.com/library/gemma4/tags" rel="noopener noreferrer" target="_blank" class="text-primary hover:underline">gemma4 태그 목록</a>에는 <code>gemma4:12b-mlx</code>처럼 이름에 <code>-mlx</code>가 붙은 태그가 있습니다. 이 태그는 Ollama용이며, 위의 mlx-lm 절차에서 쓰는 모델과는 따로 관리됩니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'MLX 모델 변환에 대한 빠른 답변',
        faqs: [
          {
            q: 'Ollama에서 모델을 내보내 MLX로 가져올 수 있습니까?',
            a: '아니요. Ollama는 내려받은 모델을 ~/.ollama/models에 해시 이름의 blob 파일로 저장하지만, mlx_lm.convert는 safetensors 가중치가 있는 Hugging Face 형식 폴더를 요구합니다. Hugging Face에서 원본 가중치를 내려받으십시오.',
          },
          {
            q: 'mlx-lm은 GGUF 파일을 변환 입력으로 지원합니까?',
            a: '아니요. mlx_lm.convert는 safetensors 가중치를 불러오므로 GGUF만 있는 저장소에서는 실패하며, config.json이 없다는 오류나 "No safetensors found"가 표시됩니다. Hugging Face의 원본 safetensors 가중치를 사용하거나 위에서 설명한 서드파티 GGUF 변환 도구를 사용하십시오.',
          },
          {
            q: '어떤 모델에 사전 변환된 MLX 버전이 있습니까?',
            a: 'mlx-community는 DeepSeek V4.1 Flash 같은 최신 출시작을 포함해 대부분의 오픈 웨이트 계열을 다루며, Llama, Qwen, Mistral, Phi, Gemma도 있습니다. 4비트와 8비트 양자화 버전이 보통 제공됩니다. huggingface.co/mlx-community에서 계열 이름으로 검색하십시오.',
          },
          {
            q: 'MLX로 변환할 때 어떤 양자화를 사용해야 합니까?',
            a: '통합 메모리 16 GB에서 7B~8B 모델, 24 GB에서 14B 모델을 쓴다면 4비트 양자화(<code>-q</code> 플래그의 기본값)로 시작하는 것이 적절합니다. 7B 모델은 약 4 GB가 되어 macOS와 다른 앱이 쓸 공간이 남습니다. 32 GB 이상이면서 더 높은 출력 품질이 필요하면 8비트(<code>-q --q-bits 8</code>)를 고려하십시오.',
          },
          {
            q: 'Ollama는 이제 MLX로 모델을 실행합니까?',
            a: '예. 2026년 3월 30일에 발표된 Ollama 0.19는 MLX 엔진을 프리뷰로 추가했고, 0.40 버전(2026년 9월 25일)부터는 지원 아키텍처가 Apple Silicon에서 자동으로 MLX로 실행됩니다. 이는 Ollama 내부에서 일어나며, Ollama는 모델을 mlx-lm용으로 내보내는 방법을 문서화하지 않았습니다.',
          },
          {
            q: 'safetensors를 MLX로 어떻게 변환합니까?',
            a: 'Hugging Face 저장소 ID, 또는 config.json, 토크나이저 파일, safetensors 가중치가 들어 있는 로컬 폴더를 지정해 mlx_lm.convert --hf-path를 실행하십시오. 새 출력 폴더는 --mlx-path로 지정하고, 4비트 양자화에는 -q를 붙입니다.',
          },
        ],
      },
      relatedReading: {
        title: '관련 읽을거리',
        items: [
          '[MLX vs Ollama vs llama.cpp 비교](/ko/prompt-bites/mlx-vs-ollama-vs-llamacpp)',
          '[Apple Silicon에서 Ollama와 MLX 함께 사용하기](/ko/prompt-bites/ollama-mlx-apple-silicon)',
          '[llama.cpp로 모델을 GGUF로 변환하기](/ko/prompt-bites/llama-cpp-gguf-conversion-guide)',
          '[Ollama vs LM Studio 비교](/ko/prompt-bites/ollama-vs-lm-studio)',
          '[Apple Silicon 로컬 LLM 가이드 2026](/ko/local-llms/apple-silicon-local-llm-guide-2026)',
          '[CPU 전용 최고의 Ollama 모델](/ko/prompt-bites/best-ollama-models-cpu-only) -- CPU 전용 Ollama 모델',
          '[MacBook 로컬 LLM 최고의 eGPU 설정 2026](/ko/prompt-bites/best-egpu-setup-for-macbook-local-llm-2026) -- MacBook용 eGPU 설정',
        ],
      },
      sources: {
        title: '출처',
        items: [
          '[mlx-lm README — 설치, 변환, 업로드](https://github.com/ml-explore/mlx-lm/blob/main/README.md)',
          '[mlx-lm convert.py — 명령줄 옵션](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/convert.py)',
          '[mlx-lm 릴리스](https://github.com/ml-explore/mlx-lm/releases)',
          '[Ollama: MLX 프리뷰 공지](https://ollama.com/blog/mlx)',
          '[Ollama 0.40.0 릴리스 노트](https://github.com/ollama/ollama/releases/tag/v0.40.0)',
          '[Ollama FAQ — 모델 저장 위치](https://docs.ollama.com/faq)',
          '[PyPI의 gguf2mlx — 개발자의 GGUF 변환 도구 설명](https://pypi.org/project/gguf2mlx/)',
          '[Meta Llama 3 8B 모델 카드와 라이선스](https://huggingface.co/meta-llama/Meta-Llama-3-8B)',
          '[MLX 설치 문서 — 네이티브 Python과 Rosetta](https://ml-explore.github.io/mlx/build/html/install.html)',
          '[Ollama 라이브러리 — gemma4 태그 목록](https://ollama.com/library/gemma4/tags)',
        ],
      },
    },
  },
}
