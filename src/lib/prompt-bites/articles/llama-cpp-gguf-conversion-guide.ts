import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/llama-cpp-gguf-conversion-guide-overview-hero-en.webp',
    title: 'How Do You Convert a Model to GGUF With llama.cpp?',
    seoTitle: 'Convert Safetensors to GGUF With llama.cpp | Prompt Bites',
    metaDescription: 'How to convert safetensors or a Hugging Face model to GGUF with llama.cpp: convert_hf_to_gguf.py, f16/bf16/q8_0 output types, llama-quantize, and common errors.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Developers converting a model to GGUF format for local inference',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'convert-ollama-model-to-mlx'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Convert a model to GGUF with llama.cpp\'s convert_hf_to_gguf.py script, which reads a source model\'s weights and metadata and writes them into the single-file GGUF format.</strong> Run the script against a Hugging Face-format model directory with a full-precision output type (f16 or bf16), optionally quantize the result with llama-quantize, and the .gguf file loads in llama.cpp, Ollama, or LM Studio.',
    quickAnswerTop: {
      en: {
        question: 'How do you convert a model to GGUF format with llama.cpp?',
        answer: 'Run llama.cpp\'s convert_hf_to_gguf.py against a Hugging Face-format model directory with an output type such as f16 or bf16 (full precision). The script itself only quantizes to q8_0, so for levels like Q4_K_M run llama-quantize on the resulting file afterward. The .gguf output loads directly in llama.cpp, Ollama, or LM Studio. llama.cpp itself loads GGUF files, not safetensors.',
        bullets: [
          'Source model must be in Hugging Face format (safetensors or PyTorch checkpoint) before conversion',
          'Output types the conversion script accepts: f32, f16, bf16, q8_0, tq1_0, tq2_0, or auto (the default, which picks the highest-fidelity 16-bit type)',
          'Quantize to Q4_K_M, Q5_K_M and other levels with llama-quantize, starting from the f16 or bf16 file — not during conversion',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'GGUF conversion reads a Hugging Face-format model\'s weights and metadata and writes them into a single portable .gguf file',
          'Convert to f16/f32 first if you plan to try multiple quantization levels — quantizing from an already-quantized conversion loses more quality than quantizing from full precision',
          'The output type you choose at conversion time determines both file size and inference quality — there is no free lunch between the two',
          'If a conversion fails, check the source model folder and the supported-architecture list first',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Converting a model to GGUF means running llama.cpp\'s conversion script against a Hugging Face-format source model to produce a single portable .gguf file.' },
          { type: 'plain-terms', text: 'In plain terms: GGUF conversion repackages a model\'s files into one file that local tools like llama.cpp, Ollama, and LM Studio can load directly.' },
        ],
      },
      runSafetensors: {
        id: 'run-safetensors',
        title: 'Can llama.cpp Run Safetensors Directly?',
        content: [
          'No. llama.cpp runs GGUF files, so a safetensors model has to be converted first. A [pull request to add safetensors loading](https://github.com/ggml-org/llama.cpp/pull/17580) was closed without being merged.',
          'The conversion script does read safetensors directly, so no intermediate format is needed between the download and the GGUF file.',
        ],
      },
      conversionSteps: {
        id: 'conversion-steps',
        title: 'The Conversion Process',
        content: [
          'Conversion has three practical steps: prepare the source model, run the conversion script with an output type, and — if you converted to full precision — quantize afterward.',
          'The commands follow the llama.cpp documentation; PromptQuorum has not tested them on every operating system.',
          'The [llama.cpp quantize documentation](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) lists example disk and memory sizes by model size. Keep room for the source files, the full-precision GGUF and the quantized file at the same time.',
        ],
        items: [
          '**1. Prepare the source model:** the conversion script expects a Hugging Face-format folder with the weight files (safetensors, or PyTorch .bin if no safetensors are present) plus the config and tokenizer files. Download the whole repository, not only the weights: missing tokenizer or config files stop the conversion.',
          '**2. Run the conversion script with an output type:** python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16 produces a full-precision GGUF file; install the Python dependencies from the repository\'s requirements.txt first. The accepted output types are f32, f16, bf16, q8_0, tq1_0, tq2_0 and auto (the default, which picks the highest-fidelity 16-bit type). Only q8_0 is a conventional quantization, so quantizing during conversion gives you less control than converting to f16 or bf16 first.',
          '**3. Quantize separately for more control (optional but recommended):** starting from the f16 or bf16 GGUF file, run llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M to produce a quantized variant. Repeat with other types (Q5_K_M, Q6_K, Q8_0) from the same full-precision file to compare quality/size tradeoffs without re-running the conversion. An optional --imatrix file can reduce the accuracy loss at low bit widths. New to the type names? See [what Q4_K_M means](/prompt-bites/what-is-q4-k-m-quantization).',
          '**Windows:** activate the environment with .venv\\Scripts\\activate instead of the source line. You do not have to compile llama-quantize: the [prebuilt Windows archives](https://github.com/ggml-org/llama.cpp/releases) include llama-quantize.exe.',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npython3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt\npython3 convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16\ncmake -B build\ncmake --build build --config Release\n./build/bin/llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n./build/bin/llama cli -m model-Q4_K_M.gguf',
      },
      commonErrors: {
        id: 'common-errors',
        title: 'Common Conversion Errors',
        content: [
          'Check these causes first when a conversion stops with an error.',
        ],
        items: [
          '**Unrecognized architecture:** the script supports a fixed list of model architectures. Run python3 convert_hf_to_gguf.py --print-supported-models to see it, and update your llama.cpp copy for newer models.',
          '**Missing tokenizer files:** conversion needs the tokenizer configuration alongside the weights. A model directory with only weight files and no tokenizer files will fail partway through conversion.',
          '**Legacy PyTorch .bin checkpoints:** the script reads pytorch_model .bin files when a folder has no safetensors. Because .bin files are pickle-based, only convert files from a source you trust, and prefer safetensors.',
          '**Process killed for lack of memory:** the script computes tensors lazily by default. If it still runs out of memory, add --use-temp-file. llama-quantize loads models fully into memory, so plan RAM and disk for that step.',
          '**Unsupported --outtype:** passing Q4_K_M or another K-quant type to convert_hf_to_gguf.py is rejected as an invalid choice. Convert to f16 or bf16 first, then quantize the result with llama-quantize.',
          '**Tokenizer class TokenizersBackend does not exist:** llama.cpp\'s requirements install Transformers 4, while some newer models were saved with Transformers 5. The llama.cpp docs say you can upgrade with pip install -U transformers.',
        ],
      },
      otherRoutes: {
        id: 'other-routes',
        title: 'Online, Without a Full Download, Ollama, and Back',
        content: [
        ],
        items: [
          '**Convert online:** the [GGUF-my-repo space](https://huggingface.co/spaces/ggml-org/gguf-my-repo) converts and quantizes a model from the Hugging Face Hub without local setup. It runs on Hugging Face, not on your machine.',
          '**Without downloading the weights first:** the script has an experimental --remote flag. Pass a Hugging Face repository name instead of a folder; gated repositories need an HF_TOKEN.',
          '**Load the result in Ollama:** create a Modelfile with the line FROM /path/to/model-Q4_K_M.gguf, then run ollama create my-model. Ollama also documents [importing a safetensors folder directly](https://github.com/ollama/ollama/blob/main/docs/import.mdx), but it does not quantize GGUF files during import.',
          '**GGUF back to safetensors:** llama.cpp has no script for this direction. [Hugging Face Transformers](https://huggingface.co/docs/transformers/v4.57.6/en/gguf) can load supported GGUF files with the gguf_file argument and save them with save_pretrained(); precision lost in quantization does not come back.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Should I quantize during conversion or convert to full precision first?',
            a: 'Convert to f16 or bf16 first if you want to compare several quantization levels. The conversion script only offers a few output types, while llama-quantize offers many more, and you can create several variants from one full-precision file without converting again.',
          },
          {
            q: 'Why does my converted GGUF file fail to load in Ollama or LM Studio even though conversion succeeded?',
            a: 'A successful conversion doesn\'t guarantee the loading tool supports that specific architecture or GGUF version. GGUF format and architecture support both evolve over time, and an older tool version may not recognize a file produced by a newer conversion script — keep both tools updated together.',
          },
          {
            q: 'How much disk space does conversion need?',
            a: 'Budget for the source model\'s full size plus the output GGUF file\'s size simultaneously — for a full-precision conversion, that roughly doubles the model\'s footprint during the process. Quantized output files are smaller, but you still need the source files present until conversion finishes.',
          },
          {
            q: 'Can I convert a model that\'s already been fine-tuned?',
            a: 'Yes — the conversion process works the same way on a fine-tuned model as a base model, as long as the fine-tuned weights are saved in a standard Hugging Face-compatible format. If the fine-tune used adapter weights (like LoRA) rather than full weights, merge the adapter into the base model first, then convert the merged result.',
          },
          {
            q: 'How do I convert safetensors to GGUF?',
            a: 'Download the complete model repository so the folder holds the .safetensors weight files plus config.json and the tokenizer files, then run python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16. The script reads safetensors directly, so no intermediate format is needed. Run llama-quantize on the result if you want a smaller file.',
          },
          {
            q: 'Should I use f16 or bf16 as the output type?',
            a: 'Use bf16 when the source model was published in bfloat16, because it keeps that format\'s numeric range; f16 is the usual choice otherwise. The default, auto, picks the highest-fidelity 16-bit type for you, so omitting --outtype is often fine.',
          },
          {
            q: 'How long does GGUF conversion take and what does it cost?',
            a: 'Conversion is free: llama.cpp is open source and the script runs locally, so the only costs are disk space and RAM. There is no fixed duration — the script reads and rewrites the weights, so time depends on model size and disk speed, and quantizing with llama-quantize is a second pass on top.',
          },
          {
            q: 'Can llama.cpp run safetensors files directly?',
            a: 'No. llama.cpp loads GGUF files. Convert the Hugging Face folder with convert_hf_to_gguf.py, then run the resulting .gguf file.',
          },
          {
            q: 'Can I convert safetensors to GGUF online?',
            a: 'Yes. The ggml-org GGUF-my-repo space on Hugging Face converts and quantizes models from the Hub without local setup. The work runs on Hugging Face, so use local conversion for files that must stay on your machine.',
          },
          {
            q: 'How do I convert safetensors to GGUF on Windows?',
            a: 'Clone llama.cpp, create a Python virtual environment, activate it with .venv\\Scripts\\activate, install requirements.txt and run convert_hf_to_gguf.py. The prebuilt Windows archive from the llama.cpp releases page includes llama-quantize.exe for quantizing.',
          },
          {
            q: 'Can I convert a GGUF file back to safetensors?',
            a: 'Partly. Hugging Face Transformers can load supported GGUF files and save them with save_pretrained(). Precision removed by quantization is not restored, so keep the original safetensors files.',
          },
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/llama-cpp-gguf-conversion-guide-overview-hero-de.webp',
    title: 'Wie konvertiert man ein Modell mit llama.cpp in GGUF?',
    seoTitle: 'Safetensors in GGUF konvertieren mit llama.cpp | Prompt Bites',
    metaDescription: 'So konvertieren Sie safetensors oder ein Hugging-Face-Modell mit llama.cpp in GGUF: convert_hf_to_gguf.py, Ausgabetypen f16/bf16/q8_0, llama-quantize und häufige Fehler.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Entwickler, die ein Modell für lokale Inferenz ins GGUF-Format konvertieren',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'convert-ollama-model-to-mlx'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Konvertieren Sie ein Modell mit dem Skript convert_hf_to_gguf.py von llama.cpp ins GGUF-Format. Es liest die Gewichte und Metadaten eines Quellmodells ein und schreibt sie in das einzeldateibasierte GGUF-Format.</strong> Führen Sie das Skript gegen ein Modellverzeichnis im Hugging-Face-Format mit einem Ausgabetyp in voller Präzision (f16 oder bf16) aus, quantisieren Sie das Ergebnis optional mit llama-quantize, und die .gguf-Datei lässt sich in llama.cpp, Ollama oder LM Studio laden.',
    quickAnswerTop: {
      de: {
        question: 'Wie konvertiert man ein Modell mit llama.cpp ins GGUF-Format?',
        answer: 'Führen Sie convert_hf_to_gguf.py von llama.cpp gegen ein Modellverzeichnis im Hugging-Face-Format mit einem Ausgabetyp wie f16 oder bf16 (volle Präzision) aus. Das Skript selbst quantisiert nur nach q8_0; für Stufen wie Q4_K_M führen Sie anschließend llama-quantize auf der entstandenen Datei aus. Die .gguf-Ausgabe lässt sich direkt in llama.cpp, Ollama oder LM Studio laden. llama.cpp selbst lädt GGUF-Dateien, keine safetensors.',
        bullets: [
          'Das Quellmodell muss vor der Konvertierung im Hugging-Face-Format vorliegen (safetensors oder PyTorch-Checkpoint)',
          'Ausgabetypen des Konvertierungsskripts: f32, f16, bf16, q8_0, tq1_0, tq2_0 oder auto (Standard, wählt den 16-Bit-Typ mit der höchsten Genauigkeit)',
          'Quantisieren Sie mit llama-quantize auf Q4_K_M, Q5_K_M und weitere Stufen, ausgehend von der f16- oder bf16-Datei — nicht während der Konvertierung',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Die GGUF-Konvertierung liest die Gewichte und Metadaten eines Modells im Hugging-Face-Format ein und schreibt sie in eine einzelne portable .gguf-Datei',
          'Konvertieren Sie zunächst zu f16/f32, wenn Sie mehrere Quantisierungsstufen ausprobieren möchten — das Quantisieren einer bereits quantisierten Konvertierung verliert mehr Qualität als das Quantisieren aus voller Präzision',
          'Der bei der Konvertierung gewählte Ausgabetyp bestimmt sowohl die Dateigröße als auch die Inferenzqualität — hier gibt es kein kostenloses Mittagessen',
          'Wenn eine Konvertierung fehlschlägt, prüfen Sie zuerst den Quellmodellordner und die Liste der unterstützten Architekturen',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ein Modell in GGUF zu konvertieren bedeutet, das Konvertierungsskript von llama.cpp gegen ein Quellmodell im Hugging-Face-Format auszuführen, um eine einzelne portable .gguf-Datei zu erzeugen.' },
          { type: 'plain-terms', text: 'Einfach gesagt: Die GGUF-Konvertierung verpackt die Dateien eines Modells in eine einzige Datei, die lokale Werkzeuge wie llama.cpp, Ollama und LM Studio direkt laden können.' },
        ],
      },
      runSafetensors: {
        id: 'run-safetensors',
        title: 'Kann llama.cpp safetensors direkt ausführen?',
        content: [
          'Nein. llama.cpp führt GGUF-Dateien aus, ein safetensors-Modell muss also zuerst konvertiert werden. Ein [Pull Request für das Laden von safetensors](https://github.com/ggml-org/llama.cpp/pull/17580) wurde geschlossen, ohne übernommen zu werden.',
          'Das Konvertierungsskript liest safetensors jedoch direkt, zwischen Download und GGUF-Datei ist kein Zwischenformat nötig.',
        ],
      },
      conversionSteps: {
        id: 'conversion-steps',
        title: 'Der Konvertierungsprozess',
        content: [
          'Die Konvertierung umfasst drei praktische Schritte: das Quellmodell vorbereiten, das Konvertierungsskript mit einem Ausgabetyp ausführen und — falls Sie zu voller Präzision konvertiert haben — anschließend quantisieren.',
          'Die Befehle folgen der llama.cpp-Dokumentation; PromptQuorum hat sie nicht auf jedem Betriebssystem getestet.',
          'Die [Quantisierungs-Dokumentation von llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) nennt Beispielwerte für Speicherplatz und Arbeitsspeicher nach Modellgröße. Halten Sie gleichzeitig Platz für die Quelldateien, die GGUF-Datei in voller Präzision und die quantisierte Datei frei.',
        ],
        items: [
          '**1. Quellmodell vorbereiten:** Das Konvertierungsskript erwartet einen Ordner im Hugging-Face-Format mit den Gewichtsdateien (safetensors, oder PyTorch-.bin, wenn keine safetensors vorhanden sind) sowie den Konfigurations- und Tokenizer-Dateien. Laden Sie das ganze Repository herunter, nicht nur die Gewichte: Fehlende Tokenizer- oder Konfigurationsdateien brechen die Konvertierung ab.',
          '**2. Konvertierungsskript mit einem Ausgabetyp ausführen:** python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16 erzeugt eine GGUF-Datei in voller Präzision; installieren Sie zuvor die Python-Abhängigkeiten aus der requirements.txt des Repositorys. Zulässige Ausgabetypen sind f32, f16, bf16, q8_0, tq1_0, tq2_0 und auto (Standard, wählt den 16-Bit-Typ mit der höchsten Genauigkeit). Nur q8_0 ist eine herkömmliche Quantisierung; das Quantisieren während der Konvertierung gibt Ihnen daher weniger Kontrolle, als zunächst zu f16 oder bf16 zu konvertieren.',
          '**3. Separat quantisieren für mehr Kontrolle (optional, aber empfohlen):** Führen Sie ausgehend von der f16- oder bf16-GGUF-Datei llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M aus, um eine quantisierte Variante zu erzeugen. Wiederholen Sie dies mit weiteren Typen (Q5_K_M, Q6_K, Q8_0) aus derselben Datei in voller Präzision, um Qualitäts-/Größen-Kompromisse zu vergleichen, ohne die Konvertierung erneut auszuführen. Eine optionale --imatrix-Datei kann den Genauigkeitsverlust bei niedrigen Bitbreiten verringern. Die Typnamen sind neu für Sie? Lesen Sie, [was Q4_K_M bedeutet](/prompt-bites/what-is-q4-k-m-quantization).',
          '**Windows:** Aktivieren Sie die Umgebung mit .venv\\Scripts\\activate statt mit der source-Zeile. llama-quantize müssen Sie nicht selbst kompilieren: Die [fertigen Windows-Archive](https://github.com/ggml-org/llama.cpp/releases) enthalten llama-quantize.exe.',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npython3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt\npython3 convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16\ncmake -B build\ncmake --build build --config Release\n./build/bin/llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n./build/bin/llama cli -m model-Q4_K_M.gguf',
      },
      commonErrors: {
        id: 'common-errors',
        title: 'Häufige Konvertierungsfehler',
        content: [
          'Prüfen Sie zuerst diese Ursachen, wenn eine Konvertierung mit einem Fehler abbricht.',
        ],
        items: [
          '**Nicht erkannte Architektur:** Das Skript unterstützt eine feste Liste von Modellarchitekturen. Mit python3 convert_hf_to_gguf.py --print-supported-models zeigen Sie sie an; für neuere Modelle aktualisieren Sie Ihre llama.cpp-Kopie.',
          '**Fehlende Tokenizer-Dateien:** Die Konvertierung benötigt die Tokenizer-Konfiguration zusätzlich zu den Gewichten. Ein Modellverzeichnis mit nur Gewichtsdateien und ohne Tokenizer-Dateien schlägt mitten in der Konvertierung fehl.',
          '**Ältere PyTorch-.bin-Checkpoints:** Das Skript liest pytorch_model-.bin-Dateien, wenn ein Ordner keine safetensors enthält. Da .bin-Dateien auf Pickle basieren, konvertieren Sie nur Dateien aus vertrauenswürdiger Quelle und bevorzugen Sie safetensors.',
          '**Prozess wegen Speichermangel beendet:** Das Skript berechnet Tensoren standardmäßig verzögert (lazy). Reicht der Speicher trotzdem nicht, ergänzen Sie --use-temp-file. llama-quantize lädt Modelle vollständig in den Arbeitsspeicher; planen Sie RAM und Speicherplatz für diesen Schritt ein.',
          '**Nicht unterstützter --outtype:** Die Übergabe von Q4_K_M oder einem anderen K-Quant-Typ an convert_hf_to_gguf.py wird als ungültige Auswahl abgelehnt. Konvertieren Sie zuerst zu f16 oder bf16 und quantisieren Sie das Ergebnis dann mit llama-quantize.',
          '**Tokenizer class TokenizersBackend does not exist:** Die Abhängigkeiten von llama.cpp installieren Transformers 4, manche neuere Modelle wurden jedoch mit Transformers 5 gespeichert. Laut llama.cpp-Dokumentation können Sie mit pip install -U transformers aktualisieren.',
        ],
      },
      otherRoutes: {
        id: 'other-routes',
        title: 'Online, ohne vollen Download, Ollama und zurück',
        content: [
        ],
        items: [
          '**Online konvertieren:** Der [Space GGUF-my-repo](https://huggingface.co/spaces/ggml-org/gguf-my-repo) konvertiert und quantisiert ein Modell vom Hugging Face Hub ohne lokale Einrichtung. Er läuft bei Hugging Face, nicht auf Ihrem Rechner.',
          '**Ohne die Gewichte vorher herunterzuladen:** Das Skript hat die experimentelle Option --remote. Geben Sie statt eines Ordners den Namen eines Hugging-Face-Repositorys an; für zugangsbeschränkte Repositorys ist ein HF_TOKEN nötig.',
          '**Ergebnis in Ollama laden:** Legen Sie ein Modelfile mit der Zeile FROM /path/to/model-Q4_K_M.gguf an und führen Sie ollama create my-model aus. Ollama dokumentiert auch den [direkten Import eines safetensors-Ordners](https://github.com/ollama/ollama/blob/main/docs/import.mdx), quantisiert GGUF-Dateien beim Import aber nicht.',
          '**GGUF zurück nach safetensors:** llama.cpp hat dafür kein Skript. [Hugging Face Transformers](https://huggingface.co/docs/transformers/v4.57.6/en/gguf) kann unterstützte GGUF-Dateien mit dem Argument gguf_file laden und mit save_pretrained() speichern; durch Quantisierung verlorene Genauigkeit kommt nicht zurück.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Sollte ich während der Konvertierung quantisieren oder zunächst in voller Präzision konvertieren?',
            a: 'Konvertieren Sie zuerst zu f16 oder bf16, wenn Sie mehrere Quantisierungsstufen vergleichen möchten. Das Konvertierungsskript bietet nur wenige Ausgabetypen, llama-quantize deutlich mehr, und aus einer Datei in voller Präzision erzeugen Sie mehrere Varianten, ohne erneut zu konvertieren.',
          },
          {
            q: 'Warum lässt sich meine konvertierte GGUF-Datei nicht in Ollama oder LM Studio laden, obwohl die Konvertierung erfolgreich war?',
            a: 'Eine erfolgreiche Konvertierung garantiert nicht, dass das Ladewerkzeug diese spezifische Architektur oder GGUF-Version unterstützt. Prüfen Sie, ob die Version Ihres Ladewerkzeugs aktuell ist — sowohl das GGUF-Format als auch die Architekturunterstützung entwickeln sich weiter, und eine ältere Werkzeugversion erkennt möglicherweise eine von einem neueren Konvertierungsskript erzeugte Datei nicht.',
          },
          {
            q: 'Wie viel Speicherplatz benötigt die Konvertierung?',
            a: 'Kalkulieren Sie mit der vollen Größe des Quellmodells plus der Größe der Ausgabe-GGUF-Datei gleichzeitig — bei einer Konvertierung in voller Präzision verdoppelt sich der Speicherbedarf des Modells während des Vorgangs ungefähr. Quantisierte Ausgabedateien sind kleiner, aber die Quelldateien müssen bis zum Abschluss der Konvertierung vorhanden bleiben.',
          },
          {
            q: 'Kann ich ein bereits feinabgestimmtes Modell konvertieren?',
            a: 'Ja — der Konvertierungsprozess funktioniert bei einem feinabgestimmten Modell genauso wie bei einem Basismodell, solange die feinabgestimmten Gewichte in einem standardmäßigen, mit Hugging Face kompatiblen Format gespeichert sind. Wenn beim Fine-Tuning Adapter-Gewichte (wie LoRA) statt vollständiger Gewichte verwendet wurden, führen Sie den Adapter zunächst mit dem Basismodell zusammen und konvertieren Sie dann das zusammengeführte Ergebnis.',
          },
          {
            q: 'Wie konvertiere ich safetensors in GGUF?',
            a: 'Laden Sie das vollständige Modell-Repository herunter, sodass der Ordner die .safetensors-Gewichtsdateien sowie config.json und die Tokenizer-Dateien enthält, und führen Sie dann python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16 aus. Das Skript liest safetensors direkt ein, ein Zwischenformat ist nicht nötig. Führen Sie auf dem Ergebnis llama-quantize aus, wenn Sie eine kleinere Datei möchten.',
          },
          {
            q: 'Sollte ich f16 oder bf16 als Ausgabetyp verwenden?',
            a: 'Verwenden Sie bf16, wenn das Quellmodell in bfloat16 veröffentlicht wurde, da es den Zahlenbereich dieses Formats beibehält; andernfalls ist f16 die übliche Wahl. Der Standardwert auto wählt automatisch den 16-Bit-Typ mit der höchsten Genauigkeit, daher ist es oft in Ordnung, --outtype wegzulassen.',
          },
          {
            q: 'Wie lange dauert die GGUF-Konvertierung und was kostet sie?',
            a: 'Die Konvertierung ist kostenlos: llama.cpp ist Open Source und das Skript läuft lokal, sodass nur Speicherplatz und Arbeitsspeicher anfallen. Eine feste Dauer gibt es nicht — das Skript liest und schreibt die Gewichte neu, die Zeit hängt also von Modellgröße und Festplattengeschwindigkeit ab; das Quantisieren mit llama-quantize ist ein zusätzlicher zweiter Durchlauf.',
          },
          {
            q: 'Kann llama.cpp safetensors-Dateien direkt ausführen?',
            a: 'Nein. llama.cpp lädt GGUF-Dateien. Konvertieren Sie den Hugging-Face-Ordner mit convert_hf_to_gguf.py und starten Sie dann die erzeugte .gguf-Datei.',
          },
          {
            q: 'Kann ich safetensors online in GGUF konvertieren?',
            a: 'Ja. Der Space GGUF-my-repo von ggml-org auf Hugging Face konvertiert und quantisiert Modelle aus dem Hub ohne lokale Einrichtung. Die Verarbeitung läuft bei Hugging Face; für Dateien, die auf Ihrem Rechner bleiben müssen, konvertieren Sie lokal.',
          },
          {
            q: 'Wie konvertiere ich safetensors unter Windows in GGUF?',
            a: 'Klonen Sie llama.cpp, legen Sie eine virtuelle Python-Umgebung an, aktivieren Sie sie mit .venv\\Scripts\\activate, installieren Sie requirements.txt und führen Sie convert_hf_to_gguf.py aus. Das fertige Windows-Archiv von der Release-Seite von llama.cpp enthält llama-quantize.exe zum Quantisieren.',
          },
          {
            q: 'Kann ich eine GGUF-Datei zurück in safetensors konvertieren?',
            a: 'Teilweise. Hugging Face Transformers kann unterstützte GGUF-Dateien laden und mit save_pretrained() speichern. Durch Quantisierung entfernte Genauigkeit wird nicht wiederhergestellt, behalten Sie also die ursprünglichen safetensors-Dateien.',
          },
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/llama-cpp-gguf-conversion-guide-overview-hero-fr.webp',
    title: 'Comment convertir un modèle en GGUF avec llama.cpp ?',
    seoTitle: 'Convertir safetensors en GGUF avec llama.cpp | Prompt Bites',
    metaDescription: 'Comment convertir safetensors ou un modèle Hugging Face en GGUF avec llama.cpp : convert_hf_to_gguf.py, types de sortie f16/bf16/q8_0, llama-quantize et erreurs courantes.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Développeurs convertissant un modèle au format GGUF pour de l\'inférence locale',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'convert-ollama-model-to-mlx'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Convertissez un modèle en GGUF avec le script convert_hf_to_gguf.py de llama.cpp, qui lit les poids et les métadonnées d\'un modèle source et les écrit dans le format GGUF à fichier unique.</strong> Exécutez le script sur un répertoire de modèle au format Hugging Face avec un type de sortie en pleine précision (f16 ou bf16), quantifiez ensuite le résultat avec llama-quantize si besoin, et le fichier .gguf se charge dans llama.cpp, Ollama ou LM Studio.',
    quickAnswerTop: {
      fr: {
        question: 'Comment convertir un modèle au format GGUF avec llama.cpp ?',
        answer: 'Exécutez convert_hf_to_gguf.py de llama.cpp sur un répertoire de modèle au format Hugging Face avec un type de sortie tel que f16 ou bf16 (pleine précision). Le script ne quantifie lui-même qu\'en q8_0 ; pour des niveaux comme Q4_K_M, exécutez ensuite llama-quantize sur le fichier obtenu. Le fichier .gguf se charge directement dans llama.cpp, Ollama ou LM Studio. llama.cpp charge des fichiers GGUF, pas des safetensors.',
        bullets: [
          'Le modèle source doit être au format Hugging Face (safetensors ou checkpoint PyTorch) avant la conversion',
          'Types de sortie acceptés par le script de conversion : f32, f16, bf16, q8_0, tq1_0, tq2_0 ou auto (valeur par défaut, qui choisit le type 16 bits de plus haute fidélité)',
          'Quantifiez en Q4_K_M, Q5_K_M et d\'autres niveaux avec llama-quantize, à partir du fichier f16 ou bf16 — et non pendant la conversion',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'La conversion GGUF lit les poids et métadonnées d\'un modèle au format Hugging Face et les écrit dans un seul fichier .gguf portable',
          'Convertissez d\'abord en f16/f32 si vous prévoyez d\'essayer plusieurs niveaux de quantification — quantifier à partir d\'une conversion déjà quantifiée fait perdre plus de qualité que de quantifier à partir de la pleine précision',
          'Le type de sortie choisi au moment de la conversion détermine à la fois la taille du fichier et la qualité d\'inférence — il n\'y a pas de repas gratuit entre les deux',
          'Si une conversion échoue, vérifiez d\'abord le dossier du modèle source et la liste des architectures prises en charge',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Convertir un modèle en GGUF consiste à exécuter le script de conversion de llama.cpp sur un modèle source au format Hugging Face pour produire un seul fichier .gguf portable.' },
          { type: 'plain-terms', text: 'En clair : la conversion GGUF regroupe les fichiers d\'un modèle en un seul fichier que des outils locaux comme llama.cpp, Ollama et LM Studio peuvent charger directement.' },
        ],
      },
      runSafetensors: {
        id: 'run-safetensors',
        title: 'llama.cpp peut-il exécuter des safetensors ?',
        content: [
          'Non. llama.cpp exécute des fichiers GGUF, un modèle safetensors doit donc d\'abord être converti. Une [pull request ajoutant le chargement des safetensors](https://github.com/ggml-org/llama.cpp/pull/17580) a été fermée sans être intégrée.',
          'Le script de conversion lit en revanche les safetensors directement : aucun format intermédiaire n\'est nécessaire entre le téléchargement et le fichier GGUF.',
        ],
      },
      conversionSteps: {
        id: 'conversion-steps',
        title: 'Le processus de conversion',
        content: [
          'La conversion comprend trois étapes pratiques : préparer le modèle source, exécuter le script de conversion avec un type de sortie et — si vous avez converti en pleine précision — quantifier ensuite.',
          'Les commandes suivent la documentation de llama.cpp ; PromptQuorum ne les a pas testées sur tous les systèmes d\'exploitation.',
          'La [documentation de quantification de llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) donne des exemples d\'espace disque et de mémoire selon la taille du modèle. Gardez de la place à la fois pour les fichiers source, le GGUF en pleine précision et le fichier quantifié.',
        ],
        items: [
          '**1. Préparer le modèle source :** le script de conversion attend un dossier au format Hugging Face avec les fichiers de poids (safetensors, ou .bin PyTorch en l\'absence de safetensors) ainsi que les fichiers de configuration et de tokenizer. Téléchargez tout le dépôt, pas seulement les poids : un fichier de tokenizer ou de configuration manquant interrompt la conversion.',
          '**2. Exécuter le script de conversion avec un type de sortie :** python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16 produit un fichier GGUF en pleine précision ; installez d\'abord les dépendances Python listées dans le requirements.txt du dépôt. Les types de sortie acceptés sont f32, f16, bf16, q8_0, tq1_0, tq2_0 et auto (valeur par défaut, qui choisit le type 16 bits de plus haute fidélité). Seul q8_0 est une quantification classique : quantifier pendant la conversion offre donc moins de contrôle que de convertir d\'abord en f16 ou bf16.',
          '**3. Quantifier séparément pour plus de contrôle (facultatif mais recommandé) :** à partir du fichier GGUF f16 ou bf16, exécutez llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M pour produire une variante quantifiée. Répétez avec d\'autres types (Q5_K_M, Q6_K, Q8_0) à partir du même fichier en pleine précision pour comparer les compromis qualité/taille sans relancer la conversion. Un fichier --imatrix facultatif peut réduire la perte de précision aux faibles largeurs de bits. Les noms de types vous sont inconnus ? Voyez [ce que signifie Q4_K_M](/prompt-bites/what-is-q4-k-m-quantization).',
          '**Windows :** activez l\'environnement avec .venv\\Scripts\\activate à la place de la ligne source. Vous n\'avez pas à compiler llama-quantize : les [archives Windows précompilées](https://github.com/ggml-org/llama.cpp/releases) contiennent llama-quantize.exe.',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npython3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt\npython3 convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16\ncmake -B build\ncmake --build build --config Release\n./build/bin/llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n./build/bin/llama cli -m model-Q4_K_M.gguf',
      },
      commonErrors: {
        id: 'common-errors',
        title: 'Erreurs de conversion courantes',
        content: [
          'Vérifiez d\'abord ces causes lorsqu\'une conversion s\'arrête sur une erreur.',
        ],
        items: [
          '**Architecture non reconnue :** le script prend en charge une liste définie d\'architectures. Affichez-la avec python3 convert_hf_to_gguf.py --print-supported-models et mettez à jour votre copie de llama.cpp pour les modèles récents.',
          '**Fichiers de tokenizer manquants :** la conversion a besoin de la configuration du tokenizer en plus des poids. Un répertoire de modèle contenant uniquement les fichiers de poids, sans fichiers de tokenizer, échouera en cours de conversion.',
          '**Anciens checkpoints PyTorch .bin :** le script lit les fichiers pytorch_model .bin quand un dossier ne contient pas de safetensors. Les fichiers .bin reposant sur pickle, ne convertissez que des fichiers de source fiable et préférez safetensors.',
          '**Processus tué par manque de mémoire :** le script calcule les tenseurs de façon différée par défaut. Si la mémoire manque encore, ajoutez --use-temp-file. llama-quantize charge les modèles entièrement en mémoire : prévoyez la RAM et le disque pour cette étape.',
          '**--outtype non pris en charge :** passer Q4_K_M ou un autre type K-quant à convert_hf_to_gguf.py est rejeté comme choix invalide. Convertissez d\'abord en f16 ou bf16, puis quantifiez le résultat avec llama-quantize.',
          '**Tokenizer class TokenizersBackend does not exist :** les dépendances de llama.cpp installent Transformers 4, alors que certains modèles récents ont été enregistrés avec Transformers 5. La documentation de llama.cpp indique que vous pouvez mettre à jour avec pip install -U transformers.',
        ],
      },
      otherRoutes: {
        id: 'other-routes',
        title: 'En ligne, sans tout télécharger, Ollama et retour',
        content: [
        ],
        items: [
          '**Convertir en ligne :** l\'[espace GGUF-my-repo](https://huggingface.co/spaces/ggml-org/gguf-my-repo) convertit et quantifie un modèle du Hugging Face Hub sans installation locale. Il s\'exécute chez Hugging Face, pas sur votre machine.',
          '**Sans télécharger les poids au préalable :** le script propose l\'option expérimentale --remote. Indiquez un nom de dépôt Hugging Face à la place d\'un dossier ; les dépôts à accès restreint exigent un HF_TOKEN.',
          '**Charger le résultat dans Ollama :** créez un Modelfile avec la ligne FROM /path/to/model-Q4_K_M.gguf, puis lancez ollama create my-model. Ollama documente aussi l\'[import direct d\'un dossier safetensors](https://github.com/ollama/ollama/blob/main/docs/import.mdx), mais ne quantifie pas les fichiers GGUF à l\'import.',
          '**De GGUF vers safetensors :** llama.cpp n\'a pas de script pour ce sens. [Hugging Face Transformers](https://huggingface.co/docs/transformers/v4.57.6/en/gguf) peut charger les fichiers GGUF pris en charge avec l\'argument gguf_file et les enregistrer avec save_pretrained() ; la précision perdue à la quantification ne revient pas.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Dois-je quantifier pendant la conversion ou convertir d\'abord en pleine précision ?',
            a: 'Convertissez d\'abord en f16 ou bf16 si vous voulez comparer plusieurs niveaux de quantification. Le script de conversion ne propose que quelques types de sortie, llama-quantize bien davantage, et vous créez plusieurs variantes à partir d\'un seul fichier en pleine précision sans reconvertir.',
          },
          {
            q: 'Pourquoi mon fichier GGUF converti ne se charge-t-il pas dans Ollama ou LM Studio alors que la conversion a réussi ?',
            a: 'Une conversion réussie ne garantit pas que l\'outil de chargement prend en charge cette architecture ou cette version de GGUF spécifique. Vérifiez que la version de votre outil de chargement est à jour — le format GGUF et la prise en charge des architectures évoluent tous deux, et une version d\'outil plus ancienne peut ne pas reconnaître un fichier produit par un script de conversion plus récent.',
          },
          {
            q: 'De combien d\'espace disque la conversion a-t-elle besoin ?',
            a: 'Prévoyez la taille complète du modèle source plus la taille du fichier GGUF de sortie simultanément — pour une conversion en pleine précision, cela double approximativement l\'empreinte du modèle pendant le processus. Les fichiers de sortie quantifiés sont plus petits, mais les fichiers source doivent rester présents jusqu\'à la fin de la conversion.',
          },
          {
            q: 'Puis-je convertir un modèle déjà affiné (fine-tuné) ?',
            a: 'Oui — le processus de conversion fonctionne de la même façon sur un modèle affiné que sur un modèle de base, tant que les poids affinés sont enregistrés dans un format standard compatible avec Hugging Face. Si l\'affinage a utilisé des poids d\'adaptateur (comme LoRA) plutôt que des poids complets, fusionnez d\'abord l\'adaptateur avec le modèle de base, puis convertissez le résultat fusionné.',
          },
          {
            q: 'Comment convertir safetensors en GGUF ?',
            a: 'Téléchargez le dépôt complet du modèle afin que le dossier contienne les fichiers de poids .safetensors ainsi que config.json et les fichiers du tokenizer, puis exécutez python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16. Le script lit directement les safetensors, aucun format intermédiaire n\'est nécessaire. Exécutez llama-quantize sur le résultat si vous voulez un fichier plus petit.',
          },
          {
            q: 'Faut-il utiliser f16 ou bf16 comme type de sortie ?',
            a: 'Utilisez bf16 lorsque le modèle source a été publié en bfloat16, car il conserve la plage numérique de ce format ; f16 est le choix habituel dans les autres cas. La valeur par défaut, auto, choisit pour vous le type 16 bits de plus haute fidélité, donc omettre --outtype convient souvent.',
          },
          {
            q: 'Combien de temps dure la conversion GGUF et combien coûte-t-elle ?',
            a: 'La conversion est gratuite : llama.cpp est open source et le script s\'exécute en local, les seuls coûts sont donc l\'espace disque et la RAM. Il n\'y a pas de durée fixe — le script lit et réécrit les poids, donc le temps dépend de la taille du modèle et de la vitesse du disque ; la quantification avec llama-quantize est une seconde passe en plus.',
          },
          {
            q: 'llama.cpp peut-il exécuter directement des fichiers safetensors ?',
            a: 'Non. llama.cpp charge des fichiers GGUF. Convertissez le dossier Hugging Face avec convert_hf_to_gguf.py, puis exécutez le fichier .gguf obtenu.',
          },
          {
            q: 'Peut-on convertir safetensors en GGUF en ligne ?',
            a: 'Oui. L\'espace GGUF-my-repo de ggml-org sur Hugging Face convertit et quantifie des modèles du Hub sans installation locale. Le traitement se fait chez Hugging Face : convertissez en local les fichiers qui doivent rester sur votre machine.',
          },
          {
            q: 'Comment convertir safetensors en GGUF sous Windows ?',
            a: 'Clonez llama.cpp, créez un environnement virtuel Python, activez-le avec .venv\\Scripts\\activate, installez requirements.txt et lancez convert_hf_to_gguf.py. L\'archive Windows précompilée de la page des versions de llama.cpp contient llama-quantize.exe pour quantifier.',
          },
          {
            q: 'Peut-on reconvertir un fichier GGUF en safetensors ?',
            a: 'En partie. Hugging Face Transformers peut charger les fichiers GGUF pris en charge et les enregistrer avec save_pretrained(). La précision retirée par la quantification n\'est pas restaurée : conservez les fichiers safetensors d\'origine.',
          },
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/llama-cpp-gguf-conversion-guide-overview-hero-ja.webp',
    title: 'llama.cppでモデルをGGUFに変換するにはどうすればよいですか?',
    seoTitle: 'llama.cppでsafetensorsをGGUFに変換 | Prompt Bites',
    metaDescription: 'llama.cppでsafetensorsやHugging Face形式のモデルをGGUFに変換する方法を解説。convert_hf_to_gguf.py、f16/bf16/q8_0の出力タイプ、llama-quantize、よくあるエラーを紹介します。',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'ローカル推論のためにモデルをGGUF形式に変換する開発者',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'convert-ollama-model-to-mlx'],
    is_living_page: false,
    leadAnswerBlock: '<strong>llama.cppのconvert_hf_to_gguf.pyスクリプトでモデルをGGUFに変換します。このスクリプトは変換元モデルの重みとメタデータを読み込み、単一ファイル形式のGGUFに書き出します。</strong> Hugging Face形式のモデルディレクトリに対してフル精度の出力タイプ(f16またはbf16)でスクリプトを実行し、必要に応じて結果をllama-quantizeで量子化すると、llama.cpp、Ollama、LM Studioで読み込める.ggufファイルが得られます。',
    quickAnswerTop: {
      ja: {
        question: 'llama.cppでモデルをGGUF形式に変換するにはどうすればよいですか?',
        answer: 'Hugging Face形式のモデルディレクトリに対して、llama.cppのconvert_hf_to_gguf.pyをf16やbf16(フル精度)などの出力タイプで実行します。スクリプト自体が量子化できるのはq8_0のみなので、Q4_K_Mのようなレベルが必要な場合は、生成されたファイルに対して続けてllama-quantizeを実行します。出力された.ggufファイルは、llama.cpp、Ollama、LM Studioで直接読み込めます。llama.cpp本体が読み込むのはGGUFファイルで、safetensorsは読み込みません。',
        bullets: [
          '変換前に、変換元モデルはHugging Face形式(safetensorsまたはPyTorchチェックポイント)である必要があります',
          '変換スクリプトが受け付ける出力タイプ: f32、f16、bf16、q8_0、tq1_0、tq2_0、auto(デフォルト。最も忠実度の高い16ビット型を自動選択)',
          'Q4_K_MやQ5_K_Mなどへの量子化は、変換時ではなく、f16またはbf16ファイルを起点にllama-quantizeで行います',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'GGUF変換は、Hugging Face形式のモデルの重みとメタデータを読み込み、単一の可搬性の高い.ggufファイルに書き出す処理です',
          '複数の量子化レベルを試す予定がある場合は、まずf16/f32に変換してください。すでに量子化された変換結果からさらに量子化すると、フル精度から量子化するよりも品質の低下が大きくなります',
          '変換時に選ぶ出力タイプによって、ファイルサイズと推論品質の両方が決まります。どちらも同時に良くすることはできません',
          '変換に失敗した場合は、まず変換元モデルのフォルダと対応アーキテクチャの一覧を確認してください',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'モデルをGGUFに変換するとは、Hugging Face形式の変換元モデルに対してllama.cppの変換スクリプトを実行し、単一の可搬性の高い.ggufファイルを生成することです。' },
          { type: 'plain-terms', text: '簡単に言うと、GGUF変換はモデルのファイル群を1つのファイルにまとめ直し、llama.cpp、Ollama、LM Studioのようなローカルツールが直接読み込めるようにする処理です。' },
        ],
      },
      runSafetensors: {
        id: 'run-safetensors',
        title: 'llama.cppはsafetensorsを直接実行できますか?',
        content: [
          'できません。llama.cppが実行するのはGGUFファイルのため、safetensors形式のモデルは先に変換する必要があります。[safetensors読み込みを追加するプルリクエスト](https://github.com/ggml-org/llama.cpp/pull/17580)は、マージされずにクローズされました。',
          '一方、変換スクリプトはsafetensorsを直接読み込むため、ダウンロードからGGUFまでの間に中間形式は不要です。',
        ],
      },
      conversionSteps: {
        id: 'conversion-steps',
        title: '変換プロセス',
        content: [
          '変換には実務上3つのステップがあります。変換元モデルを準備し、出力タイプを指定して変換スクリプトを実行し、フル精度に変換した場合はその後で量子化します。',
          'コマンドはllama.cppの公式ドキュメントに沿っています。PromptQuorumはすべてのOSで検証したわけではありません。',
          '[llama.cppの量子化ドキュメント](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md)には、モデル規模ごとのディスク容量とメモリの例が掲載されています。変換元ファイル、フル精度のGGUF、量子化後のファイルを同時に置ける容量を確保してください。',
        ],
        items: [
          '**1. 変換元モデルを準備する:** 変換スクリプトには、重みファイル(safetensors。safetensorsがない場合はPyTorchの.bin)と設定ファイル、トークナイザーファイルがそろったHugging Face形式のフォルダが必要です。重みだけでなくリポジトリ全体をダウンロードしてください。トークナイザーや設定ファイルが欠けていると変換は止まります。',
          '**2. 出力タイプを指定して変換スクリプトを実行する:** python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16 はフル精度のGGUFファイルを生成します。事前に、リポジトリのrequirements.txtにあるPython依存パッケージをインストールしてください。指定できる出力タイプはf32、f16、bf16、q8_0、tq1_0、tq2_0、auto(デフォルト。最も忠実度の高い16ビット型を自動選択)です。一般的な量子化はq8_0のみのため、変換時に量子化するよりも、先にf16またはbf16に変換するほうが細かい制御ができます。',
          '**3. より細かい制御のために別途量子化する(任意だが推奨):** f16またはbf16のGGUFファイルを起点に、llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M を実行して量子化バリアントを生成します。同じフル精度ファイルから他のタイプ(Q5_K_M、Q6_K、Q8_0)でも繰り返せば、変換をやり直すことなく品質とサイズのトレードオフを比較できます。任意の--imatrixファイルを使うと、低ビット幅での精度低下を抑えられる場合があります。型の名前になじみがない場合は、[Q4_K_Mの意味](/prompt-bites/what-is-q4-k-m-quantization)をご覧ください。',
          '**Windows:** sourceの行の代わりに.venv\\Scripts\\activateで仮想環境を有効にします。llama-quantizeを自分でビルドする必要はありません。[ビルド済みのWindows用アーカイブ](https://github.com/ggml-org/llama.cpp/releases)にllama-quantize.exeが含まれています。',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npython3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt\npython3 convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16\ncmake -B build\ncmake --build build --config Release\n./build/bin/llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n./build/bin/llama cli -m model-Q4_K_M.gguf',
      },
      commonErrors: {
        id: 'common-errors',
        title: 'よくある変換エラー',
        content: [
          '変換がエラーで止まった場合は、まず次の原因を確認してください。',
        ],
        items: [
          '**認識されないアーキテクチャ:** スクリプトが対応するアーキテクチャは決まっています。python3 convert_hf_to_gguf.py --print-supported-modelsで一覧を表示し、新しいモデルにはllama.cppを更新してください。',
          '**トークナイザーファイルの不足:** 変換には重みに加えてトークナイザーの設定が必要です。重みファイルのみでトークナイザーファイルがないモデルディレクトリは、変換の途中で失敗します。',
          '**旧式のPyTorch .binチェックポイント:** フォルダにsafetensorsがない場合、スクリプトはpytorch_modelの.binファイルを読み込みます。.binはpickle形式のため、信頼できる入手元のファイルだけを変換し、safetensorsを優先してください。',
          '**メモリ不足でプロセスが強制終了:** スクリプトは既定でテンソルを遅延計算します。それでも不足する場合は--use-temp-fileを追加してください。llama-quantizeはモデル全体をメモリに読み込むため、この工程のRAMとディスク容量を見込んでください。',
          '**非対応の--outtype:** convert_hf_to_gguf.pyにQ4_K_MなどのK-quantタイプを渡すと、無効な選択肢として拒否されます。先にf16またはbf16へ変換し、その結果をllama-quantizeで量子化してください。',
          '**Tokenizer class TokenizersBackend does not exist:** llama.cppの依存関係はTransformers 4をインストールしますが、新しいモデルにはTransformers 5で保存されたものがあります。llama.cppのドキュメントでは、pip install -U transformersで更新できるとされています。',
        ],
      },
      otherRoutes: {
        id: 'other-routes',
        title: 'オンライン変換、--remote、Ollama、逆変換',
        content: [
        ],
        items: [
          '**オンラインで変換:** [GGUF-my-repo](https://huggingface.co/spaces/ggml-org/gguf-my-repo)は、Hugging Face Hubのモデルをローカル環境の準備なしで変換・量子化します。処理はお使いのマシンではなくHugging Face上で行われます。',
          '**重みを先にダウンロードしない方法:** 実験的な--remoteオプションがあります。フォルダの代わりにHugging Faceのリポジトリ名を指定します。アクセス制限付きリポジトリにはHF_TOKENが必要です。',
          '**Ollamaで読み込む:** FROM /path/to/model-Q4_K_M.ggufという行を書いたModelfileを作り、ollama create my-modelを実行します。Ollamaは[safetensorsフォルダの直接インポート](https://github.com/ollama/ollama/blob/main/docs/import.mdx)も案内していますが、GGUFファイルはインポート時に量子化しません。',
          '**GGUFからsafetensorsへ戻す:** llama.cppにこの方向のスクリプトはありません。[Hugging Face Transformers](https://huggingface.co/docs/transformers/v4.57.6/en/gguf)は対応するGGUFファイルをgguf_file引数で読み込み、save_pretrained()で保存できます。量子化で失われた精度は戻りません。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '変換時に量子化すべきですか、それとも先にフル精度に変換すべきですか?',
            a: '複数の量子化レベルを比較したい場合は、先にf16かbf16に変換してください。変換スクリプトの出力タイプは少数ですが、llama-quantizeにははるかに多くのタイプがあり、1つのフル精度ファイルから変換をやり直さずに複数のバリアントを作れます。',
          },
          {
            q: '変換が成功したのに、変換済みのGGUFファイルがOllamaやLM Studioで読み込めないのはなぜですか?',
            a: '変換が成功したからといって、読み込みツールがその特定のアーキテクチャやGGUFバージョンに対応しているとは限りません。読み込みツールのバージョンが最新かどうかを確認してください。GGUF形式とアーキテクチャ対応はどちらも進化しており、古いバージョンのツールでは、新しい変換スクリプトで生成されたファイルを認識できないことがあります。',
          },
          {
            q: '変換にはどれくらいのディスク容量が必要ですか?',
            a: '変換元モデルのフルサイズと出力GGUFファイルのサイズを同時に見込んでおいてください。フル精度への変換の場合、処理中はモデルの容量がおおよそ倍になります。量子化された出力ファイルは小さくなりますが、変換が完了するまでは変換元ファイルも存在している必要があります。',
          },
          {
            q: 'すでにファインチューニングされたモデルを変換できますか?',
            a: 'はい。ファインチューニング済みの重みが標準的なHugging Face互換形式で保存されている限り、変換プロセスはベースモデルの場合と同じように機能します。ファインチューニングでLoRAのようなアダプター重みを使用し、フルの重みでない場合は、まずアダプターをベースモデルにマージしてから、マージ後の結果を変換してください。',
          },
          {
            q: 'safetensorsをGGUFに変換するにはどうすればよいですか?',
            a: '.safetensorsの重みファイルに加えてconfig.jsonとトークナイザーファイルがフォルダに揃うよう、モデルのリポジトリ全体をダウンロードし、python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16 を実行します。スクリプトはsafetensorsを直接読み込むため、中間形式は不要です。ファイルを小さくしたい場合は、結果にllama-quantizeを実行してください。',
          },
          {
            q: '出力タイプはf16とbf16のどちらを使うべきですか?',
            a: '変換元モデルがbfloat16で公開されている場合はbf16を使うと、その形式の数値範囲を保てます。それ以外では通常f16が選ばれます。デフォルトのautoは最も忠実度の高い16ビット型を自動で選ぶため、--outtypeを省略しても問題ないことが多いです。',
          },
          {
            q: 'GGUF変換にはどれくらい時間がかかり、費用はいくらですか?',
            a: '変換は無料です。llama.cppはオープンソースで、スクリプトはローカルで動作するため、かかるのはディスク容量とRAMだけです。所要時間は一定ではなく、スクリプトが重みを読み込んで書き直す処理のため、モデルサイズとディスク速度によって変わります。llama-quantizeによる量子化は、それに加わる2回目の処理です。',
          },
          {
            q: 'llama.cppはsafetensorsファイルを直接実行できますか?',
            a: 'できません。llama.cppが読み込むのはGGUFファイルです。Hugging Face形式のフォルダをconvert_hf_to_gguf.pyで変換し、できた.ggufファイルを実行してください。',
          },
          {
            q: 'safetensorsをオンラインでGGUFに変換できますか?',
            a: 'できます。Hugging Face上のggml-orgのGGUF-my-repoスペースは、Hubのモデルをローカル準備なしで変換・量子化します。処理はHugging Face上で行われるため、手元のマシンから出せないファイルはローカルで変換してください。',
          },
          {
            q: 'WindowsでsafetensorsをGGUFに変換するには?',
            a: 'llama.cppをクローンし、Pythonの仮想環境を作って.venv\\Scripts\\activateで有効にし、requirements.txtをインストールしてconvert_hf_to_gguf.pyを実行します。llama.cppのリリースページにあるビルド済みWindows用アーカイブには、量子化用のllama-quantize.exeが含まれます。',
          },
          {
            q: 'GGUFファイルをsafetensorsに戻せますか?',
            a: '部分的に可能です。Hugging Face Transformersは対応するGGUFファイルを読み込み、save_pretrained()で保存できます。量子化で削られた精度は復元されないため、元のsafetensorsファイルは保管してください。',
          },
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/llama-cpp-gguf-conversion-guide-overview-hero-zh.webp',
    title: '如何用llama.cpp将模型转换为GGUF格式?',
    seoTitle: '用 llama.cpp 将 safetensors 转换为 GGUF | Prompt Bites',
    metaDescription: '如何用 llama.cpp 将 safetensors 或 Hugging Face 模型转换为 GGUF:convert_hf_to_gguf.py、f16/bf16/q8_0 输出类型、llama-quantize 以及常见错误。',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '为本地推理将模型转换为GGUF格式的开发者',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'convert-ollama-model-to-mlx'],
    is_living_page: false,
    leadAnswerBlock: '<strong>使用 llama.cpp 的 convert_hf_to_gguf.py 脚本将模型转换为 GGUF。该脚本读取源模型的权重和元数据,并将其写入单文件的 GGUF 格式。</strong> 对 Hugging Face 格式的模型目录运行脚本并选择全精度输出类型(f16 或 bf16),可再用 llama-quantize 对结果进行量化,得到的 .gguf 文件即可在 llama.cpp、Ollama 或 LM Studio 中加载。',
    quickAnswerTop: {
      zh: {
        question: '如何用llama.cpp将模型转换为GGUF格式?',
        answer: '对 Hugging Face 格式的模型目录运行 llama.cpp 的 convert_hf_to_gguf.py,并指定 f16 或 bf16(全精度)等输出类型。脚本本身只能量化为 q8_0,因此若需要 Q4_K_M 等级别,请在转换后对生成的文件运行 llama-quantize。输出的 .gguf 文件可直接在 llama.cpp、Ollama 或 LM Studio 中加载。llama.cpp本身加载的是GGUF文件,而不是safetensors。',
        bullets: [
          '转换前,源模型必须是Hugging Face格式(safetensors或PyTorch检查点)',
          '转换脚本接受的输出类型:f32、f16、bf16、q8_0、tq1_0、tq2_0 或 auto(默认值,自动选择保真度最高的 16 位类型)',
          '要量化为 Q4_K_M、Q5_K_M 等级别,请从 f16 或 bf16 文件出发使用 llama-quantize,而不是在转换过程中量化',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'GGUF转换会读取Hugging Face格式模型的权重和元数据,并将其写入单个可移植的.gguf文件',
          '如果你打算尝试多个量化级别,请先转换为f16/f32——从已经量化过的转换结果再量化,比从全精度量化会损失更多质量',
          '转换时选择的输出类型同时决定了文件大小和推理质量,两者之间没有免费午餐',
          '转换失败时,先检查源模型文件夹和支持的架构列表',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '将模型转换为GGUF,是指针对Hugging Face格式的源模型运行llama.cpp的转换脚本,生成一个单独的可移植.gguf文件。' },
          { type: 'plain-terms', text: '通俗地说:GGUF转换会把模型的多个文件重新打包成一个文件,像llama.cpp、Ollama和LM Studio这样的本地工具可以直接加载它。' },
        ],
      },
      runSafetensors: {
        id: 'run-safetensors',
        title: 'llama.cpp能直接运行safetensors吗?',
        content: [
          '不能。llama.cpp运行的是GGUF文件,因此safetensors模型需要先转换。一个[添加safetensors加载功能的拉取请求](https://github.com/ggml-org/llama.cpp/pull/17580)已关闭且未合并。',
          '不过转换脚本可以直接读取safetensors,从下载到生成GGUF之间不需要任何中间格式。',
        ],
      },
      conversionSteps: {
        id: 'conversion-steps',
        title: '转换流程',
        content: [
          '转换在实践中分三步:准备源模型,使用指定的输出类型运行转换脚本,如果转换为全精度,之后再进行量化。',
          '这些命令依据llama.cpp文档编写;PromptQuorum并未在所有操作系统上测试过。',
          '[llama.cpp的量化文档](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md)按模型规模列出了磁盘和内存占用示例。请同时为源文件、全精度GGUF和量化后的文件预留空间。',
        ],
        items: [
          '**1. 准备源模型:** 转换脚本需要一个Hugging Face格式的文件夹,包含权重文件(safetensors;没有safetensors时为PyTorch的.bin)以及配置和分词器文件。请下载整个仓库,而不只是权重:缺少分词器或配置文件会使转换中断。',
          '**2. 指定输出类型并运行转换脚本:** python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16 会生成全精度的 GGUF 文件;请先安装仓库 requirements.txt 中列出的 Python 依赖。可接受的输出类型有 f32、f16、bf16、q8_0、tq1_0、tq2_0 和 auto(默认值,自动选择保真度最高的 16 位类型)。只有 q8_0 属于常规量化,因此在转换时量化的可控性不如先转换为 f16 或 bf16。',
          '**3. 单独量化以获得更多控制(可选但推荐):** 从 f16 或 bf16 的 GGUF 文件出发,运行 llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M 生成量化版本。可用同一份全精度文件重复生成其他类型(Q5_K_M、Q6_K、Q8_0),无需重新转换即可比较质量与体积的取舍。可选的 --imatrix 文件有助于降低低比特宽度下的精度损失。不熟悉这些类型名称?请看[Q4_K_M是什么意思](/prompt-bites/what-is-q4-k-m-quantization)。',
          '**Windows:** 用.venv\\Scripts\\activate激活环境,代替source那一行。无需自己编译llama-quantize:[预编译的Windows压缩包](https://github.com/ggml-org/llama.cpp/releases)已包含llama-quantize.exe。',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npython3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt\npython3 convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16\ncmake -B build\ncmake --build build --config Release\n./build/bin/llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n./build/bin/llama cli -m model-Q4_K_M.gguf',
      },
      commonErrors: {
        id: 'common-errors',
        title: '常见转换错误',
        content: [
          '当转换因错误停止时,请先检查以下原因。',
        ],
        items: [
          '**无法识别的架构:** 脚本只支持固定列表中的模型架构。运行python3 convert_hf_to_gguf.py --print-supported-models查看列表;较新的模型请先更新llama.cpp。',
          '**缺少分词器文件:** 转换除了权重之外还需要分词器配置。只有权重文件而没有分词器文件的模型目录,会在转换过程中途失败。',
          '**旧版PyTorch .bin检查点:** 当文件夹中没有safetensors时,脚本会读取pytorch_model的.bin文件。.bin基于pickle,因此只转换来源可信的文件,并优先使用safetensors。',
          '**进程因内存不足被终止:** 脚本默认以惰性方式计算张量。如果内存仍不够,请加上--use-temp-file。llama-quantize会把模型完整载入内存,请为这一步预留内存和磁盘空间。',
          '**不支持的 --outtype:** 向 convert_hf_to_gguf.py 传入 Q4_K_M 或其他 K-quant 类型会因选项无效而被拒绝。请先转换为 f16 或 bf16,再用 llama-quantize 对结果进行量化。',
          '**Tokenizer class TokenizersBackend does not exist:** llama.cpp的依赖安装的是Transformers 4,而一些较新的模型是用Transformers 5保存的。llama.cpp文档指出可以用pip install -U transformers升级。',
        ],
      },
      otherRoutes: {
        id: 'other-routes',
        title: '在线转换、免完整下载、Ollama与反向转换',
        content: [
        ],
        items: [
          '**在线转换:** [GGUF-my-repo空间](https://huggingface.co/spaces/ggml-org/gguf-my-repo)可转换并量化Hugging Face Hub上的模型,无需本地配置。处理在Hugging Face上进行,而不是在你的电脑上。',
          '**无需先下载权重:** 脚本提供实验性的--remote参数。传入Hugging Face仓库名称代替文件夹;受限仓库需要HF_TOKEN。',
          '**在Ollama中加载结果:** 创建一个包含FROM /path/to/model-Q4_K_M.gguf这一行的Modelfile,然后运行ollama create my-model。Ollama文档也说明可以[直接导入safetensors文件夹](https://github.com/ollama/ollama/blob/main/docs/import.mdx),但导入GGUF文件时不会进行量化。',
          '**GGUF转回safetensors:** llama.cpp没有这个方向的脚本。[Hugging Face Transformers](https://huggingface.co/docs/transformers/v4.57.6/en/gguf)可以用gguf_file参数加载受支持的GGUF文件,再用save_pretrained()保存;量化中丢失的精度无法找回。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '我应该在转换时量化,还是先转换为全精度?',
            a: '如果想比较多个量化级别,请先转换为f16或bf16。转换脚本只提供少数几种输出类型,llama-quantize提供的类型多得多,而且可以从同一个全精度文件生成多个版本,无需重新转换。',
          },
          {
            q: '转换成功了,为什么转换后的GGUF文件无法在Ollama或LM Studio中加载?',
            a: '转换成功并不保证加载工具支持该特定架构或GGUF版本。请检查你的加载工具版本是否为最新——GGUF格式和架构支持都在不断演进,较旧版本的工具可能无法识别由更新的转换脚本生成的文件。',
          },
          {
            q: '转换需要多少磁盘空间?',
            a: '需要同时预留源模型的完整大小和输出GGUF文件的大小——对于全精度转换,这大致会在过程中使模型的占用空间翻倍。量化后的输出文件更小,但在转换完成之前,源文件仍需保留。',
          },
          {
            q: '我可以转换一个已经微调过的模型吗?',
            a: '可以——只要微调后的权重以标准的、与Hugging Face兼容的格式保存,转换流程在微调模型上的工作方式与在基础模型上完全相同。如果微调使用的是适配器权重(如LoRA)而不是完整权重,请先将适配器合并到基础模型中,再转换合并后的结果。',
          },
          {
            q: '如何将 safetensors 转换为 GGUF?',
            a: '下载完整的模型仓库,使文件夹中包含 .safetensors 权重文件以及 config.json 和分词器文件,然后运行 python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16。脚本直接读取 safetensors,无需中间格式。若想得到更小的文件,请对结果运行 llama-quantize。',
          },
          {
            q: '输出类型应该选 f16 还是 bf16?',
            a: '如果源模型以 bfloat16 发布,请使用 bf16,它能保留该格式的数值范围;其他情况下通常选择 f16。默认值 auto 会自动选择保真度最高的 16 位类型,因此省略 --outtype 往往也可以。',
          },
          {
            q: 'GGUF 转换需要多长时间,费用是多少?',
            a: '转换是免费的:llama.cpp 是开源的,脚本在本地运行,因此只占用磁盘空间和内存。耗时没有固定值——脚本需要读取并重写权重,所以取决于模型大小和磁盘速度;使用 llama-quantize 量化则是额外的第二次处理。',
          },
          {
            q: 'llama.cpp能直接运行safetensors文件吗?',
            a: '不能。llama.cpp加载的是GGUF文件。请用convert_hf_to_gguf.py转换Hugging Face文件夹,再运行生成的.gguf文件。',
          },
          {
            q: '可以在线把safetensors转换为GGUF吗?',
            a: '可以。Hugging Face上ggml-org的GGUF-my-repo空间可转换并量化Hub上的模型,无需本地配置。处理在Hugging Face上进行,必须留在本机的文件请在本地转换。',
          },
          {
            q: '如何在Windows上把safetensors转换为GGUF?',
            a: '克隆llama.cpp,创建Python虚拟环境,用.venv\\Scripts\\activate激活,安装requirements.txt,然后运行convert_hf_to_gguf.py。llama.cpp发布页面的预编译Windows压缩包包含用于量化的llama-quantize.exe。',
          },
          {
            q: '能把GGUF文件转回safetensors吗?',
            a: '部分可以。Hugging Face Transformers可以加载受支持的GGUF文件,并用save_pretrained()保存。量化去掉的精度不会恢复,因此请保留原始safetensors文件。',
          },
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/llama-cpp-gguf-conversion-guide-overview-hero-es.webp',
    title: '¿Cómo convertir un modelo a GGUF con llama.cpp?',
    seoTitle: 'Convertir safetensors a GGUF con llama.cpp | Prompt Bites',
    metaDescription: 'Cómo convertir safetensors o un modelo de Hugging Face a GGUF con llama.cpp: convert_hf_to_gguf.py, tipos de salida f16/bf16/q8_0, llama-quantize y errores comunes.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores que convierten un modelo a formato GGUF para inferencia local',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'convert-ollama-model-to-mlx'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Convierte un modelo a GGUF con el script convert_hf_to_gguf.py de llama.cpp, que lee los pesos y los metadatos de un modelo de origen y los escribe en el formato GGUF de un solo archivo.</strong> Ejecuta el script sobre un directorio de modelo en formato Hugging Face con un tipo de salida de precisión completa (f16 o bf16), cuantiza el resultado con llama-quantize si lo necesitas, y el archivo .gguf se carga en llama.cpp, Ollama o LM Studio.',
    quickAnswerTop: {
      es: {
        question: '¿Cómo se convierte un modelo a formato GGUF con llama.cpp?',
        answer: 'Ejecuta convert_hf_to_gguf.py de llama.cpp sobre un directorio de modelo en formato Hugging Face con un tipo de salida como f16 o bf16 (precisión completa). El propio script solo cuantiza a q8_0; para niveles como Q4_K_M, ejecuta después llama-quantize sobre el archivo resultante. El archivo .gguf se carga directamente en llama.cpp, Ollama o LM Studio. llama.cpp carga archivos GGUF, no safetensors.',
        bullets: [
          'El modelo de origen debe estar en formato Hugging Face (safetensors o checkpoint de PyTorch) antes de la conversión',
          'Tipos de salida que acepta el script de conversión: f32, f16, bf16, q8_0, tq1_0, tq2_0 o auto (valor predeterminado, que elige el tipo de 16 bits de mayor fidelidad)',
          'Cuantiza a Q4_K_M, Q5_K_M y otros niveles con llama-quantize, partiendo del archivo f16 o bf16, no durante la conversión',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'La conversión a GGUF lee los pesos y metadatos de un modelo en formato Hugging Face y los escribe en un único archivo .gguf portátil',
          'Convierte primero a f16/f32 si planeas probar varios niveles de cuantización — cuantizar a partir de una conversión ya cuantizada pierde más calidad que cuantizar desde precisión completa',
          'El tipo de salida que elijas al convertir determina tanto el tamaño del archivo como la calidad de inferencia — no hay almuerzo gratis entre ambos',
          'Si una conversión falla, revisa primero la carpeta del modelo de origen y la lista de arquitecturas compatibles',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Convertir un modelo a GGUF significa ejecutar el script de conversión de llama.cpp sobre un modelo de origen en formato Hugging Face para producir un único archivo .gguf portátil.' },
          { type: 'plain-terms', text: 'En términos simples: la conversión a GGUF reempaqueta los archivos de un modelo en un solo archivo que herramientas locales como llama.cpp, Ollama y LM Studio pueden cargar directamente.' },
        ],
      },
      runSafetensors: {
        id: 'run-safetensors',
        title: '¿Puede llama.cpp ejecutar safetensors?',
        content: [
          'No. llama.cpp ejecuta archivos GGUF, así que un modelo safetensors debe convertirse primero. Una [pull request para añadir la carga de safetensors](https://github.com/ggml-org/llama.cpp/pull/17580) se cerró sin fusionarse.',
          'El script de conversión sí lee safetensors directamente, por lo que no hace falta ningún formato intermedio entre la descarga y el archivo GGUF.',
        ],
      },
      conversionSteps: {
        id: 'conversion-steps',
        title: 'El proceso de conversión',
        content: [
          'La conversión tiene tres pasos prácticos: preparar el modelo de origen, ejecutar el script de conversión con un tipo de salida y, si convertiste a precisión completa, cuantizar después.',
          'Los comandos siguen la documentación de llama.cpp; PromptQuorum no los ha probado en todos los sistemas operativos.',
          'La [documentación de cuantización de llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) da ejemplos de disco y memoria según el tamaño del modelo. Reserva espacio a la vez para los archivos de origen, el GGUF en precisión completa y el archivo cuantizado.',
        ],
        items: [
          '**1. Prepara el modelo de origen:** el script de conversión espera una carpeta en formato Hugging Face con los archivos de pesos (safetensors, o .bin de PyTorch si no hay safetensors) más los archivos de configuración y del tokenizador. Descarga el repositorio completo, no solo los pesos: si faltan archivos del tokenizador o de configuración, la conversión se detiene.',
          '**2. Ejecutar el script de conversión con un tipo de salida:** python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16 produce un archivo GGUF de precisión completa; instala antes las dependencias de Python del requirements.txt del repositorio. Los tipos de salida aceptados son f32, f16, bf16, q8_0, tq1_0, tq2_0 y auto (valor predeterminado, que elige el tipo de 16 bits de mayor fidelidad). Solo q8_0 es una cuantización convencional, así que cuantizar durante la conversión ofrece menos control que convertir primero a f16 o bf16.',
          '**3. Cuantizar por separado para tener más control (opcional pero recomendado):** a partir del archivo GGUF f16 o bf16, ejecuta llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M para producir una variante cuantizada. Repite con otros tipos (Q5_K_M, Q6_K, Q8_0) desde el mismo archivo de precisión completa para comparar el equilibrio entre calidad y tamaño sin repetir la conversión. Un archivo --imatrix opcional puede reducir la pérdida de precisión con pocos bits. ¿No conoces los nombres de los tipos? Consulta [qué significa Q4_K_M](/prompt-bites/what-is-q4-k-m-quantization).',
          '**Windows:** activa el entorno con .venv\\Scripts\\activate en lugar de la línea source. No tienes que compilar llama-quantize: los [archivos precompilados para Windows](https://github.com/ggml-org/llama.cpp/releases) incluyen llama-quantize.exe.',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npython3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt\npython3 convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16\ncmake -B build\ncmake --build build --config Release\n./build/bin/llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n./build/bin/llama cli -m model-Q4_K_M.gguf',
      },
      commonErrors: {
        id: 'common-errors',
        title: 'Errores de conversión comunes',
        content: [
          'Revisa primero estas causas cuando una conversión se detenga con un error.',
        ],
        items: [
          '**Arquitectura no reconocida:** el script admite una lista fija de arquitecturas. Muéstrala con python3 convert_hf_to_gguf.py --print-supported-models y actualiza tu copia de llama.cpp para modelos recientes.',
          '**Faltan archivos de tokenizer:** la conversión necesita la configuración del tokenizer además de los pesos. Un directorio de modelo que solo tenga archivos de pesos y no archivos de tokenizer fallará a mitad de la conversión.',
          '**Checkpoints .bin antiguos de PyTorch:** el script lee archivos pytorch_model .bin cuando la carpeta no tiene safetensors. Como los .bin usan pickle, convierte solo archivos de una fuente de confianza y prefiere safetensors.',
          '**Proceso terminado por falta de memoria:** el script calcula los tensores de forma diferida por defecto. Si aun así falta memoria, añade --use-temp-file. llama-quantize carga los modelos completos en memoria, así que prevé RAM y disco para ese paso.',
          '**--outtype no admitido:** pasar Q4_K_M u otro tipo K-quant a convert_hf_to_gguf.py se rechaza como opción no válida. Convierte primero a f16 o bf16 y cuantiza después el resultado con llama-quantize.',
          '**Tokenizer class TokenizersBackend does not exist:** los requisitos de llama.cpp instalan Transformers 4, pero algunos modelos recientes se guardaron con Transformers 5. La documentación de llama.cpp indica que puedes actualizar con pip install -U transformers.',
        ],
      },
      otherRoutes: {
        id: 'other-routes',
        title: 'En línea, sin descargar todo, Ollama y vuelta',
        content: [
        ],
        items: [
          '**Convertir en línea:** el [espacio GGUF-my-repo](https://huggingface.co/spaces/ggml-org/gguf-my-repo) convierte y cuantiza un modelo del Hugging Face Hub sin instalación local. Se ejecuta en Hugging Face, no en tu equipo.',
          '**Sin descargar antes los pesos:** el script tiene la opción experimental --remote. Indica el nombre de un repositorio de Hugging Face en lugar de una carpeta; los repositorios restringidos necesitan un HF_TOKEN.',
          '**Cargar el resultado en Ollama:** crea un Modelfile con la línea FROM /path/to/model-Q4_K_M.gguf y ejecuta ollama create my-model. Ollama también documenta la [importación directa de una carpeta safetensors](https://github.com/ollama/ollama/blob/main/docs/import.mdx), pero no cuantiza archivos GGUF al importarlos.',
          '**De GGUF a safetensors:** llama.cpp no tiene script para este sentido. [Hugging Face Transformers](https://huggingface.co/docs/transformers/v4.57.6/en/gguf) puede cargar archivos GGUF compatibles con el argumento gguf_file y guardarlos con save_pretrained(); la precisión perdida al cuantizar no se recupera.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Debo cuantizar durante la conversión o convertir primero a precisión completa?',
            a: 'Convierte primero a f16 o bf16 si quieres comparar varios niveles de cuantización. El script de conversión ofrece pocos tipos de salida, llama-quantize muchos más, y puedes crear varias variantes a partir de un solo archivo en precisión completa sin volver a convertir.',
          },
          {
            q: '¿Por qué mi archivo GGUF convertido no carga en Ollama o LM Studio aunque la conversión fue exitosa?',
            a: 'Una conversión exitosa no garantiza que la herramienta de carga sea compatible con esa arquitectura o versión de GGUF específica. Comprueba que la versión de tu herramienta de carga esté actualizada — tanto el formato GGUF como el soporte de arquitecturas evolucionan, y una versión de herramienta más antigua puede no reconocer un archivo producido por un script de conversión más reciente.',
          },
          {
            q: '¿Cuánto espacio en disco necesita la conversión?',
            a: 'Calcula el tamaño completo del modelo de origen más el tamaño del archivo GGUF de salida al mismo tiempo — para una conversión en precisión completa, eso aproximadamente duplica el espacio ocupado por el modelo durante el proceso. Los archivos de salida cuantizados son más pequeños, pero necesitas que los archivos de origen sigan presentes hasta que termine la conversión.',
          },
          {
            q: '¿Puedo convertir un modelo que ya ha sido afinado (fine-tuned)?',
            a: 'Sí — el proceso de conversión funciona igual con un modelo afinado que con un modelo base, siempre que los pesos afinados estén guardados en un formato estándar compatible con Hugging Face. Si el ajuste fino usó pesos de adaptador (como LoRA) en lugar de pesos completos, primero fusiona el adaptador con el modelo base y luego convierte el resultado fusionado.',
          },
          {
            q: '¿Cómo convierto safetensors a GGUF?',
            a: 'Descarga el repositorio completo del modelo para que la carpeta contenga los archivos de pesos .safetensors junto con config.json y los archivos del tokenizador, y ejecuta python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16. El script lee safetensors directamente, por lo que no hace falta un formato intermedio. Ejecuta llama-quantize sobre el resultado si quieres un archivo más pequeño.',
          },
          {
            q: '¿Debo usar f16 o bf16 como tipo de salida?',
            a: 'Usa bf16 cuando el modelo de origen se publicó en bfloat16, porque conserva el rango numérico de ese formato; f16 es la opción habitual en los demás casos. El valor predeterminado, auto, elige por ti el tipo de 16 bits de mayor fidelidad, así que omitir --outtype suele ser suficiente.',
          },
          {
            q: '¿Cuánto tarda la conversión a GGUF y cuánto cuesta?',
            a: 'La conversión es gratuita: llama.cpp es de código abierto y el script se ejecuta en local, por lo que los únicos costes son el espacio en disco y la RAM. No hay una duración fija: el script lee y reescribe los pesos, así que el tiempo depende del tamaño del modelo y de la velocidad del disco; cuantizar con llama-quantize es una segunda pasada adicional.',
          },
          {
            q: '¿Puede llama.cpp ejecutar archivos safetensors directamente?',
            a: 'No. llama.cpp carga archivos GGUF. Convierte la carpeta de Hugging Face con convert_hf_to_gguf.py y ejecuta el archivo .gguf resultante.',
          },
          {
            q: '¿Puedo convertir safetensors a GGUF en línea?',
            a: 'Sí. El espacio GGUF-my-repo de ggml-org en Hugging Face convierte y cuantiza modelos del Hub sin instalación local. El trabajo se ejecuta en Hugging Face; convierte en local los archivos que deban quedarse en tu equipo.',
          },
          {
            q: '¿Cómo convierto safetensors a GGUF en Windows?',
            a: 'Clona llama.cpp, crea un entorno virtual de Python, actívalo con .venv\\Scripts\\activate, instala requirements.txt y ejecuta convert_hf_to_gguf.py. El archivo precompilado para Windows de la página de versiones de llama.cpp incluye llama-quantize.exe para cuantizar.',
          },
          {
            q: '¿Puedo convertir un archivo GGUF de vuelta a safetensors?',
            a: 'En parte. Hugging Face Transformers puede cargar archivos GGUF compatibles y guardarlos con save_pretrained(). La precisión eliminada al cuantizar no se restaura, así que conserva los archivos safetensors originales.',
          },
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/llama-cpp-gguf-conversion-guide-overview-hero-pt.webp',
    title: 'Como converter um modelo para GGUF com o llama.cpp?',
    seoTitle: 'Converter safetensors para GGUF com llama.cpp | Prompt Bites',
    metaDescription: 'Como converter safetensors ou um modelo do Hugging Face para GGUF com o llama.cpp: convert_hf_to_gguf.py, tipos de saída f16/bf16/q8_0, llama-quantize e erros comuns.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores convertendo um modelo para o formato GGUF para inferência local',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'convert-ollama-model-to-mlx'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Converta um modelo para GGUF com o script convert_hf_to_gguf.py do llama.cpp, que lê os pesos e os metadados de um modelo de origem e os grava no formato GGUF de arquivo único.</strong> Execute o script em um diretório de modelo no formato Hugging Face com um tipo de saída de precisão total (f16 ou bf16), quantize o resultado com o llama-quantize se quiser, e o arquivo .gguf carrega no llama.cpp, no Ollama ou no LM Studio.',
    quickAnswerTop: {
      pt: {
        question: 'Como converter um modelo para o formato GGUF com o llama.cpp?',
        answer: 'Execute o convert_hf_to_gguf.py do llama.cpp em um diretório de modelo no formato Hugging Face com um tipo de saída como f16 ou bf16 (precisão total). O próprio script só quantiza para q8_0; para níveis como Q4_K_M, execute o llama-quantize no arquivo gerado em seguida. O arquivo .gguf carrega diretamente no llama.cpp, no Ollama ou no LM Studio. O llama.cpp carrega arquivos GGUF, não safetensors.',
        bullets: [
          'O modelo de origem precisa estar no formato Hugging Face (safetensors ou checkpoint do PyTorch) antes da conversão',
          'Tipos de saída aceitos pelo script de conversão: f32, f16, bf16, q8_0, tq1_0, tq2_0 ou auto (padrão, que escolhe o tipo de 16 bits de maior fidelidade)',
          'Quantize para Q4_K_M, Q5_K_M e outros níveis com o llama-quantize, partindo do arquivo f16 ou bf16 — não durante a conversão',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'A conversão para GGUF lê os pesos e metadados de um modelo no formato Hugging Face e os grava em um único arquivo .gguf portátil',
          'Converta primeiro para f16/f32 se planeja testar vários níveis de quantização — quantizar a partir de uma conversão já quantizada perde mais qualidade do que quantizar a partir da precisão total',
          'O tipo de saída escolhido no momento da conversão determina tanto o tamanho do arquivo quanto a qualidade da inferência — não existe almoço grátis entre os dois',
          'Se uma conversão falhar, confira primeiro a pasta do modelo de origem e a lista de arquiteturas compatíveis',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Converter um modelo para GGUF significa executar o script de conversão do llama.cpp em um modelo de origem no formato Hugging Face para produzir um único arquivo .gguf portátil.' },
          { type: 'plain-terms', text: 'Em termos simples: a conversão para GGUF reempacota os arquivos de um modelo em um único arquivo que ferramentas locais como llama.cpp, Ollama e LM Studio conseguem carregar diretamente.' },
        ],
      },
      runSafetensors: {
        id: 'run-safetensors',
        title: 'O llama.cpp executa safetensors diretamente?',
        content: [
          'Não. O llama.cpp executa arquivos GGUF, então um modelo safetensors precisa ser convertido antes. Um [pull request para carregar safetensors](https://github.com/ggml-org/llama.cpp/pull/17580) foi fechado sem ser incorporado.',
          'Já o script de conversão lê safetensors diretamente, sem formato intermediário entre o download e o arquivo GGUF.',
        ],
      },
      conversionSteps: {
        id: 'conversion-steps',
        title: 'O processo de conversão',
        content: [
          'A conversão tem três etapas práticas: preparar o modelo de origem, executar o script de conversão com um tipo de saída e — se você converteu para precisão total — quantizar depois.',
          'Os comandos seguem a documentação do llama.cpp; a PromptQuorum não os testou em todos os sistemas operacionais.',
          'A [documentação de quantização do llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) traz exemplos de disco e memória por tamanho de modelo. Reserve espaço ao mesmo tempo para os arquivos de origem, o GGUF em precisão total e o arquivo quantizado.',
        ],
        items: [
          '**1. Prepare o modelo de origem:** o script de conversão espera uma pasta no formato Hugging Face com os arquivos de pesos (safetensors, ou .bin do PyTorch se não houver safetensors), além dos arquivos de configuração e do tokenizador. Baixe o repositório inteiro, não só os pesos: arquivos de tokenizador ou de configuração ausentes interrompem a conversão.',
          '**2. Executar o script de conversão com um tipo de saída:** python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16 produz um arquivo GGUF de precisão total; instale antes as dependências Python do requirements.txt do repositório. Os tipos de saída aceitos são f32, f16, bf16, q8_0, tq1_0, tq2_0 e auto (padrão, que escolhe o tipo de 16 bits de maior fidelidade). Apenas q8_0 é uma quantização convencional, então quantizar durante a conversão dá menos controle do que converter primeiro para f16 ou bf16.',
          '**3. Quantizar separadamente para ter mais controle (opcional, mas recomendado):** a partir do arquivo GGUF f16 ou bf16, execute llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M para produzir uma variante quantizada. Repita com outros tipos (Q5_K_M, Q6_K, Q8_0) a partir do mesmo arquivo de precisão total para comparar o equilíbrio entre qualidade e tamanho sem refazer a conversão. Um arquivo --imatrix opcional pode reduzir a perda de precisão em larguras de bits baixas. Não conhece os nomes dos tipos? Veja [o que significa Q4_K_M](/prompt-bites/what-is-q4-k-m-quantization).',
          '**Windows:** ative o ambiente com .venv\\Scripts\\activate no lugar da linha source. Você não precisa compilar o llama-quantize: os [pacotes prontos para Windows](https://github.com/ggml-org/llama.cpp/releases) incluem o llama-quantize.exe.',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npython3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt\npython3 convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16\ncmake -B build\ncmake --build build --config Release\n./build/bin/llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n./build/bin/llama cli -m model-Q4_K_M.gguf',
      },
      commonErrors: {
        id: 'common-errors',
        title: 'Erros comuns de conversão',
        content: [
          'Confira primeiro estas causas quando uma conversão parar com erro.',
        ],
        items: [
          '**Arquitetura não reconhecida:** o script aceita uma lista fixa de arquiteturas. Veja-a com python3 convert_hf_to_gguf.py --print-supported-models e atualize sua cópia do llama.cpp para modelos recentes.',
          '**Arquivos de tokenizer ausentes:** a conversão precisa da configuração do tokenizer além dos pesos. Um diretório de modelo com apenas arquivos de pesos e sem arquivos de tokenizer falhará no meio da conversão.',
          '**Checkpoints .bin antigos do PyTorch:** o script lê arquivos pytorch_model .bin quando a pasta não tem safetensors. Como os .bin usam pickle, converta apenas arquivos de fonte confiável e prefira safetensors.',
          '**Processo encerrado por falta de memória:** o script calcula os tensores de forma adiada por padrão. Se ainda faltar memória, adicione --use-temp-file. O llama-quantize carrega os modelos inteiros na memória, então reserve RAM e disco para essa etapa.',
          '**--outtype não suportado:** passar Q4_K_M ou outro tipo K-quant para o convert_hf_to_gguf.py é rejeitado como escolha inválida. Converta primeiro para f16 ou bf16 e depois quantize o resultado com o llama-quantize.',
          '**Tokenizer class TokenizersBackend does not exist:** os requisitos do llama.cpp instalam o Transformers 4, mas alguns modelos recentes foram salvos com o Transformers 5. A documentação do llama.cpp informa que você pode atualizar com pip install -U transformers.',
        ],
      },
      otherRoutes: {
        id: 'other-routes',
        title: 'Online, sem baixar tudo, Ollama e o caminho de volta',
        content: [
        ],
        items: [
          '**Converter online:** o [espaço GGUF-my-repo](https://huggingface.co/spaces/ggml-org/gguf-my-repo) converte e quantiza um modelo do Hugging Face Hub sem instalação local. Ele roda no Hugging Face, não no seu computador.',
          '**Sem baixar os pesos antes:** o script tem a opção experimental --remote. Informe o nome de um repositório do Hugging Face em vez de uma pasta; repositórios restritos exigem um HF_TOKEN.',
          '**Carregar o resultado no Ollama:** crie um Modelfile com a linha FROM /path/to/model-Q4_K_M.gguf e execute ollama create my-model. O Ollama também documenta a [importação direta de uma pasta safetensors](https://github.com/ollama/ollama/blob/main/docs/import.mdx), mas não quantiza arquivos GGUF na importação.',
          '**De GGUF para safetensors:** o llama.cpp não tem script para esse sentido. O [Hugging Face Transformers](https://huggingface.co/docs/transformers/v4.57.6/en/gguf) pode carregar arquivos GGUF compatíveis com o argumento gguf_file e salvá-los com save_pretrained(); a precisão perdida na quantização não volta.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Devo quantizar durante a conversão ou converter primeiro para precisão total?',
            a: 'Converta primeiro para f16 ou bf16 se quiser comparar vários níveis de quantização. O script de conversão oferece poucos tipos de saída, o llama-quantize muitos mais, e você cria várias variantes a partir de um único arquivo em precisão total sem converter de novo.',
          },
          {
            q: 'Por que meu arquivo GGUF convertido não carrega no Ollama ou no LM Studio mesmo com a conversão bem-sucedida?',
            a: 'Uma conversão bem-sucedida não garante que a ferramenta de carregamento suporte aquela arquitetura ou versão específica do GGUF. Verifique se a versão da sua ferramenta de carregamento está atualizada — tanto o formato GGUF quanto o suporte a arquiteturas evoluem, e uma versão mais antiga da ferramenta pode não reconhecer um arquivo produzido por um script de conversão mais recente.',
          },
          {
            q: 'Quanto espaço em disco a conversão precisa?',
            a: 'Reserve o tamanho total do modelo de origem mais o tamanho do arquivo GGUF de saída simultaneamente — para uma conversão em precisão total, isso praticamente dobra o espaço ocupado pelo modelo durante o processo. Os arquivos de saída quantizados são menores, mas os arquivos de origem precisam permanecer presentes até a conversão terminar.',
          },
          {
            q: 'Posso converter um modelo que já passou por fine-tuning?',
            a: 'Sim — o processo de conversão funciona da mesma forma em um modelo ajustado (fine-tuned) e em um modelo base, desde que os pesos ajustados estejam salvos em um formato padrão compatível com o Hugging Face. Se o fine-tuning usou pesos de adaptador (como LoRA) em vez de pesos completos, mescle primeiro o adaptador ao modelo base e depois converta o resultado mesclado.',
          },
          {
            q: 'Como converto safetensors para GGUF?',
            a: 'Baixe o repositório completo do modelo para que a pasta contenha os arquivos de pesos .safetensors junto com o config.json e os arquivos do tokenizador, e então execute python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16. O script lê safetensors diretamente, então não é preciso um formato intermediário. Execute o llama-quantize no resultado se quiser um arquivo menor.',
          },
          {
            q: 'Devo usar f16 ou bf16 como tipo de saída?',
            a: 'Use bf16 quando o modelo de origem foi publicado em bfloat16, pois ele preserva o intervalo numérico desse formato; f16 é a escolha usual nos demais casos. O padrão, auto, escolhe por você o tipo de 16 bits de maior fidelidade, então omitir --outtype costuma ser suficiente.',
          },
          {
            q: 'Quanto tempo leva a conversão para GGUF e quanto ela custa?',
            a: 'A conversão é gratuita: o llama.cpp é de código aberto e o script roda localmente, então os únicos custos são espaço em disco e RAM. Não há duração fixa — o script lê e reescreve os pesos, então o tempo depende do tamanho do modelo e da velocidade do disco; quantizar com o llama-quantize é uma segunda passagem adicional.',
          },
          {
            q: 'O llama.cpp executa arquivos safetensors diretamente?',
            a: 'Não. O llama.cpp carrega arquivos GGUF. Converta a pasta do Hugging Face com convert_hf_to_gguf.py e execute o arquivo .gguf gerado.',
          },
          {
            q: 'Posso converter safetensors para GGUF online?',
            a: 'Sim. O espaço GGUF-my-repo da ggml-org no Hugging Face converte e quantiza modelos do Hub sem instalação local. O processamento acontece no Hugging Face; converta localmente os arquivos que precisam ficar no seu computador.',
          },
          {
            q: 'Como converter safetensors para GGUF no Windows?',
            a: 'Clone o llama.cpp, crie um ambiente virtual Python, ative-o com .venv\\Scripts\\activate, instale o requirements.txt e execute convert_hf_to_gguf.py. O pacote pronto para Windows na página de versões do llama.cpp inclui o llama-quantize.exe para quantizar.',
          },
          {
            q: 'Posso converter um arquivo GGUF de volta para safetensors?',
            a: 'Em parte. O Hugging Face Transformers pode carregar arquivos GGUF compatíveis e salvá-los com save_pretrained(). A precisão removida pela quantização não é restaurada, por isso guarde os safetensors originais.',
          },
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/llama-cpp-gguf-conversion-guide-overview-hero-ar.webp',
    title: 'كيف تحوّل نموذجًا إلى صيغة GGUF باستخدام llama.cpp؟',
    seoTitle: 'تحويل safetensors إلى GGUF باستخدام llama.cpp | Prompt Bites',
    metaDescription: 'كيف تحوّل safetensors أو نموذج Hugging Face إلى GGUF باستخدام llama.cpp: convert_hf_to_gguf.py وأنواع الإخراج f16/bf16/q8_0 وllama-quantize والأخطاء الشائعة.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'المطورون الذين يحوّلون نموذجًا إلى صيغة GGUF للاستدلال المحلي',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'convert-ollama-model-to-mlx'],
    is_living_page: false,
    leadAnswerBlock: '<strong>حوّل نموذجًا إلى GGUF باستخدام سكربت convert_hf_to_gguf.py في llama.cpp، الذي يقرأ أوزان النموذج المصدر وبياناته الوصفية ويكتبها في صيغة GGUF ذات الملف الواحد.</strong> شغّل السكربت على مجلد نموذج بصيغة Hugging Face مع نوع إخراج كامل الدقة (f16 أو bf16)، ثم كمِّم الناتج عند الحاجة باستخدام llama-quantize، فيُحمَّل ملف .gguf في llama.cpp أو Ollama أو LM Studio.',
    quickAnswerTop: {
      ar: {
        question: 'كيف تحوّل نموذجًا إلى صيغة GGUF باستخدام llama.cpp؟',
        answer: 'شغّل convert_hf_to_gguf.py من llama.cpp على مجلد نموذج بصيغة Hugging Face مع نوع إخراج مثل f16 أو bf16 (دقة كاملة). السكربت نفسه لا يكمّم إلا إلى q8_0، لذا لمستويات مثل Q4_K_M شغّل llama-quantize على الملف الناتج بعد ذلك. يُحمَّل ملف .gguf الناتج مباشرة في llama.cpp أو Ollama أو LM Studio. أما llama.cpp نفسه فيحمّل ملفات GGUF لا ملفات safetensors.',
        bullets: [
          'يجب أن يكون النموذج المصدر بصيغة Hugging Face (safetensors أو نقطة تفتيش PyTorch) قبل التحويل',
          'أنواع الإخراج التي يقبلها سكربت التحويل: f32 وf16 وbf16 وq8_0 وtq1_0 وtq2_0 أو auto (الافتراضي، ويختار نوع 16 بت الأعلى دقة)',
          'كمِّم إلى Q4_K_M وQ5_K_M ومستويات أخرى باستخدام llama-quantize انطلاقًا من ملف f16 أو bf16، لا أثناء التحويل',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'يقرأ التحويل إلى GGUF أوزان وبيانات وصفية نموذج بصيغة Hugging Face ويكتبها في ملف .gguf واحد قابل للنقل',
          'حوّل أولًا إلى f16/f32 إذا كنت تخطط لتجربة عدة مستويات تكميم — فالتكميم من تحويل مُكمَّم بالفعل يفقد جودة أكبر من التكميم من الدقة الكاملة',
          'يحدد نوع الإخراج الذي تختاره وقت التحويل حجم الملف وجودة الاستدلال معًا — لا توجد وجبة مجانية بينهما',
          'إذا فشل التحويل، فتحقق أولًا من مجلد النموذج المصدر ومن قائمة البنى المدعومة',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'تحويل نموذج إلى GGUF يعني تشغيل نص التحويل البرمجي لـ llama.cpp على نموذج مصدر بصيغة Hugging Face لإنتاج ملف .gguf واحد قابل للنقل.' },
          { type: 'plain-terms', text: 'بعبارة بسيطة: يعيد تحويل GGUF تعبئة ملفات النموذج في ملف واحد يمكن لأدوات محلية مثل llama.cpp وOllama وLM Studio تحميله مباشرة.' },
        ],
      },
      runSafetensors: {
        id: 'run-safetensors',
        title: 'هل يشغّل llama.cpp ملفات safetensors مباشرة؟',
        content: [
          'لا. يشغّل llama.cpp ملفات GGUF، لذا يجب تحويل نموذج safetensors أولًا. وقد أُغلق [طلب دمج لإضافة تحميل safetensors](https://github.com/ggml-org/llama.cpp/pull/17580) دون دمجه.',
          'لكن سكربت التحويل يقرأ safetensors مباشرة، فلا حاجة إلى صيغة وسيطة بين التنزيل وملف GGUF.',
        ],
      },
      conversionSteps: {
        id: 'conversion-steps',
        title: 'عملية التحويل',
        content: [
          'يتكون التحويل من ثلاث خطوات عملية: تحضير النموذج المصدر، تشغيل نص التحويل البرمجي بنوع إخراج محدد، ثم — إن حوّلت إلى الدقة الكاملة — التكميم لاحقًا.',
          'تتبع الأوامر توثيق llama.cpp، ولم تختبرها PromptQuorum على كل أنظمة التشغيل.',
          'يعرض [توثيق التكميم في llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) أمثلة لمساحة القرص والذاكرة حسب حجم النموذج. وفّر مساحة تتسع معًا لملفات المصدر وملف GGUF كامل الدقة والملف المكمَّم.',
        ],
        items: [
          '**1. جهّز النموذج المصدر:** يتوقع سكربت التحويل مجلدًا بصيغة Hugging Face يضم ملفات الأوزان (safetensors، أو ملفات .bin من PyTorch إن لم توجد safetensors) إضافة إلى ملفات الإعداد والمرمّز (tokenizer). نزّل المستودع كاملًا لا الأوزان وحدها، فغياب ملفات المرمّز أو الإعداد يوقف التحويل.',
          '**2. تشغيل سكربت التحويل مع نوع إخراج:** الأمر python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16 ينتج ملف GGUF كامل الدقة؛ ثبّت أولًا اعتماديات Python الواردة في ملف requirements.txt الخاص بالمستودع. أنواع الإخراج المقبولة هي f32 وf16 وbf16 وq8_0 وtq1_0 وtq2_0 وauto (الافتراضي، ويختار نوع 16 بت الأعلى دقة). وحده q8_0 تكميم تقليدي، لذا فالتكميم أثناء التحويل يمنحك تحكمًا أقل من التحويل إلى f16 أو bf16 أولًا.',
          '**3. التكميم بشكل منفصل لتحكم أكبر (اختياري لكنه موصى به):** انطلاقًا من ملف GGUF بصيغة f16 أو bf16، شغّل llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M لإنتاج نسخة مكمّمة. كرّر ذلك بأنواع أخرى (Q5_K_M وQ6_K وQ8_0) من الملف كامل الدقة نفسه لمقارنة المفاضلة بين الجودة والحجم دون إعادة التحويل. ويمكن لملف --imatrix الاختياري أن يقلل فقدان الدقة عند عروض البت المنخفضة. لا تعرف أسماء الأنواع؟ اطّلع على [معنى Q4_K_M](/prompt-bites/what-is-q4-k-m-quantization).',
          '**Windows:** فعّل البيئة بالأمر .venv\\Scripts\\activate بدل سطر source. لا تحتاج إلى بناء llama-quantize بنفسك، إذ تتضمن [حزم Windows الجاهزة](https://github.com/ggml-org/llama.cpp/releases) الملف llama-quantize.exe.',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npython3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt\npython3 convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16\ncmake -B build\ncmake --build build --config Release\n./build/bin/llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n./build/bin/llama cli -m model-Q4_K_M.gguf',
      },
      commonErrors: {
        id: 'common-errors',
        title: 'أخطاء التحويل الشائعة',
        content: [
          'تحقق من هذه الأسباب أولًا عندما يتوقف التحويل بخطأ.',
        ],
        items: [
          '**بنية غير معروفة:** يدعم السكربت قائمة محددة من بنى النماذج. اعرضها بالأمر python3 convert_hf_to_gguf.py --print-supported-models، وحدّث نسخة llama.cpp للنماذج الأحدث.',
          '**ملفات المُجزِّئ اللغوي مفقودة:** يحتاج التحويل إلى إعدادات المُجزِّئ اللغوي إلى جانب الأوزان. دليل نموذج يحتوي على ملفات الأوزان فقط دون ملفات المُجزِّئ اللغوي سيفشل في منتصف التحويل.',
          '**ملفات .bin القديمة من PyTorch:** يقرأ السكربت ملفات pytorch_model من نوع .bin عندما يخلو المجلد من safetensors. ولأن هذه الملفات تعتمد على pickle، فلا تحوّل إلا ملفات من مصدر موثوق، وفضّل safetensors.',
          '**إنهاء العملية بسبب نقص الذاكرة:** يحسب السكربت الموترات حسابًا مؤجلًا افتراضيًا. وإذا ظلت الذاكرة غير كافية فأضف --use-temp-file. يحمّل llama-quantize النماذج كاملة في الذاكرة، فخطط للذاكرة والقرص لهذه الخطوة.',
          '**قيمة --outtype غير مدعومة:** تمرير Q4_K_M أو أي نوع K-quant آخر إلى convert_hf_to_gguf.py يُرفض بوصفه خيارًا غير صالح. حوّل أولًا إلى f16 أو bf16، ثم كمِّم الناتج باستخدام llama-quantize.',
          '**Tokenizer class TokenizersBackend does not exist:** تثبّت متطلبات llama.cpp الإصدار 4 من Transformers، بينما حُفظت بعض النماذج الأحدث بالإصدار 5. ويذكر توثيق llama.cpp أنه يمكنك الترقية بالأمر pip install -U transformers.',
        ],
      },
      otherRoutes: {
        id: 'other-routes',
        title: 'التحويل عبر الإنترنت وOllama والعودة',
        content: [
        ],
        items: [
          '**التحويل عبر الإنترنت:** تحوّل [مساحة GGUF-my-repo](https://huggingface.co/spaces/ggml-org/gguf-my-repo) نموذجًا من Hugging Face Hub وتكمّمه دون إعداد محلي. وهي تعمل على Hugging Face لا على جهازك.',
          '**دون تنزيل الأوزان أولًا:** يوفّر السكربت خيارًا تجريبيًا هو --remote. مرّر اسم مستودع على Hugging Face بدل المجلد، وتتطلب المستودعات المقيّدة HF_TOKEN.',
          '**تحميل الناتج في Ollama:** أنشئ ملف Modelfile يحوي السطر FROM /path/to/model-Q4_K_M.gguf ثم نفّذ ollama create my-model. ويوثّق Ollama أيضًا [استيراد مجلد safetensors مباشرة](https://github.com/ollama/ollama/blob/main/docs/import.mdx)، لكنه لا يكمّم ملفات GGUF أثناء الاستيراد.',
          '**من GGUF إلى safetensors:** لا يتضمن llama.cpp سكربتًا لهذا الاتجاه. يستطيع [Hugging Face Transformers](https://huggingface.co/docs/transformers/v4.57.6/en/gguf) تحميل ملفات GGUF المدعومة بالوسيط gguf_file وحفظها بالدالة save_pretrained()، لكن الدقة المفقودة في التكميم لا تعود.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يجب أن أُكمِّم أثناء التحويل أم أحوّل إلى الدقة الكاملة أولًا؟',
            a: 'حوّل أولًا إلى f16 أو bf16 إذا أردت مقارنة عدة مستويات تكميم. لا يوفّر سكربت التحويل سوى أنواع إخراج قليلة، بينما يوفّر llama-quantize أنواعًا أكثر بكثير، ويمكنك إنشاء عدة نسخ من ملف واحد كامل الدقة دون إعادة التحويل.',
          },
          {
            q: 'لماذا يفشل ملف GGUF المُحوَّل في التحميل على Ollama أو LM Studio رغم نجاح التحويل؟',
            a: 'نجاح التحويل لا يضمن أن أداة التحميل تدعم تلك البنية أو إصدار GGUF المحدد. تحقق من أن إصدار أداة التحميل لديك محدَّث — فصيغة GGUF ودعم البنى يتطوران معًا، وقد لا يتعرف إصدار أقدم من الأداة على ملف أنتجه نص تحويل برمجي أحدث.',
          },
          {
            q: 'كم مساحة قرص يحتاجها التحويل؟',
            a: 'خصص مساحة تعادل الحجم الكامل للنموذج المصدر بالإضافة إلى حجم ملف GGUF الناتج في الوقت نفسه — بالنسبة للتحويل بدقة كاملة، يضاعف ذلك تقريبًا المساحة التي يشغلها النموذج أثناء العملية. ملفات الإخراج المكممة أصغر حجمًا، لكنك تحتاج إلى بقاء الملفات المصدر موجودة حتى انتهاء التحويل.',
          },
          {
            q: 'هل يمكنني تحويل نموذج خضع بالفعل لضبط دقيق (fine-tuning)؟',
            a: 'نعم — تعمل عملية التحويل بنفس الطريقة على نموذج خضع لضبط دقيق كما تعمل على نموذج أساسي، طالما أن الأوزان المضبوطة محفوظة بصيغة قياسية متوافقة مع Hugging Face. إذا استخدم الضبط الدقيق أوزان محول (adapter) مثل LoRA بدلًا من الأوزان الكاملة، فادمج المحول مع النموذج الأساسي أولًا، ثم حوّل النتيجة المدمجة.',
          },
          {
            q: 'كيف أحوّل safetensors إلى GGUF؟',
            a: 'نزّل مستودع النموذج كاملًا بحيث يحتوي المجلد على ملفات الأوزان .safetensors إضافة إلى config.json وملفات المحلّل اللغوي (tokenizer)، ثم شغّل python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16. يقرأ السكربت safetensors مباشرة، فلا حاجة إلى صيغة وسيطة. شغّل llama-quantize على الناتج إذا أردت ملفًا أصغر.',
          },
          {
            q: 'هل أستخدم f16 أم bf16 نوعًا للإخراج؟',
            a: 'استخدم bf16 عندما يكون النموذج المصدر منشورًا بصيغة bfloat16 لأنه يحافظ على المدى العددي لتلك الصيغة؛ أما في غير ذلك فـ f16 هو الخيار المعتاد. القيمة الافتراضية auto تختار لك نوع 16 بت الأعلى دقة، لذا فحذف --outtype كثيرًا ما يكفي.',
          },
          {
            q: 'كم تستغرق عملية التحويل إلى GGUF وكم تكلّف؟',
            a: 'التحويل مجاني: llama.cpp مفتوح المصدر والسكربت يعمل محليًا، فلا تتحمل سوى مساحة القرص والذاكرة العشوائية. لا توجد مدة ثابتة — فالسكربت يقرأ الأوزان ويعيد كتابتها، لذا يعتمد الوقت على حجم النموذج وسرعة القرص؛ أما التكميم باستخدام llama-quantize فمرحلة ثانية إضافية.',
          },
          {
            q: 'هل يشغّل llama.cpp ملفات safetensors مباشرة؟',
            a: 'لا. يحمّل llama.cpp ملفات GGUF. حوّل مجلد Hugging Face بالسكربت convert_hf_to_gguf.py ثم شغّل ملف .gguf الناتج.',
          },
          {
            q: 'هل يمكنني تحويل safetensors إلى GGUF عبر الإنترنت؟',
            a: 'نعم. تحوّل مساحة GGUF-my-repo التابعة لـ ggml-org على Hugging Face نماذج Hub وتكمّمها دون إعداد محلي. تجري المعالجة على Hugging Face، فحوّل محليًا الملفات التي يجب أن تبقى على جهازك.',
          },
          {
            q: 'كيف أحوّل safetensors إلى GGUF على Windows؟',
            a: 'انسخ مستودع llama.cpp، وأنشئ بيئة Python افتراضية، وفعّلها بالأمر .venv\\Scripts\\activate، وثبّت requirements.txt، ثم شغّل convert_hf_to_gguf.py. تتضمن حزمة Windows الجاهزة في صفحة إصدارات llama.cpp الملف llama-quantize.exe للتكميم.',
          },
          {
            q: 'هل يمكنني إعادة تحويل ملف GGUF إلى safetensors؟',
            a: 'جزئيًا. يستطيع Hugging Face Transformers تحميل ملفات GGUF المدعومة وحفظها بالدالة save_pretrained(). ولا تُستعاد الدقة التي أزالها التكميم، لذا احتفظ بملفات safetensors الأصلية.',
          },
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Technique & Concept Explainers',
    heroImage: '/images/llama-cpp-gguf-conversion-guide-overview-hero-ko.webp',
    title: 'llama.cpp로 모델을 GGUF로 변환하는 방법은 무엇입니까?',
    seoTitle: 'llama.cpp로 safetensors를 GGUF로 변환 | Prompt Bites',
    metaDescription: 'llama.cpp로 safetensors 또는 Hugging Face 모델을 GGUF로 변환하는 방법: convert_hf_to_gguf.py, f16/bf16/q8_0 출력 유형, llama-quantize, 흔한 오류.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '로컬 추론을 위해 모델을 GGUF 형식으로 변환하는 개발자',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'convert-ollama-model-to-mlx'],
    is_living_page: false,
    leadAnswerBlock: '<strong>llama.cpp의 convert_hf_to_gguf.py 스크립트로 모델을 GGUF로 변환합니다. 이 스크립트는 원본 모델의 가중치와 메타데이터를 읽어 단일 파일 형식인 GGUF로 기록합니다.</strong> Hugging Face 형식의 모델 디렉터리에 전체 정밀도 출력 유형(f16 또는 bf16)으로 스크립트를 실행하고, 필요하면 결과를 llama-quantize로 양자화하면 llama.cpp, Ollama, LM Studio에서 불러올 수 있는 .gguf 파일이 만들어집니다.',
    quickAnswerTop: {
      ko: {
        question: 'llama.cpp로 모델을 GGUF 형식으로 변환하는 방법은 무엇입니까?',
        answer: 'Hugging Face 형식의 모델 디렉터리에 대해 llama.cpp의 convert_hf_to_gguf.py를 f16 또는 bf16(전체 정밀도) 같은 출력 유형으로 실행합니다. 스크립트 자체가 양자화할 수 있는 것은 q8_0뿐이므로, Q4_K_M 같은 수준이 필요하면 생성된 파일에 이어서 llama-quantize를 실행합니다. 출력된 .gguf 파일은 llama.cpp, Ollama, LM Studio에서 바로 불러올 수 있습니다. llama.cpp 자체는 safetensors가 아니라 GGUF 파일을 불러옵니다.',
        bullets: [
          '변환 전에 원본 모델은 Hugging Face 형식(safetensors 또는 PyTorch 체크포인트)이어야 합니다',
          '변환 스크립트가 허용하는 출력 유형: f32, f16, bf16, q8_0, tq1_0, tq2_0 또는 auto(기본값, 충실도가 가장 높은 16비트 유형을 자동 선택)',
          'Q4_K_M, Q5_K_M 등으로의 양자화는 변환 중이 아니라 f16 또는 bf16 파일에서 시작해 llama-quantize로 수행합니다',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'GGUF 변환은 Hugging Face 형식 모델의 가중치와 메타데이터를 읽어 이식성이 높은 단일 .gguf 파일로 기록하는 작업입니다',
          '여러 양자화 수준을 시도할 계획이라면 먼저 f16/f32로 변환하십시오. 이미 양자화된 변환 결과에서 다시 양자화하면 완전 정밀도에서 양자화하는 것보다 품질 손실이 더 큽니다',
          '변환 시 선택한 출력 유형이 파일 크기와 추론 품질을 동시에 결정합니다. 둘 다 얻을 수는 없습니다',
          '변환에 실패하면 먼저 원본 모델 폴더와 지원 아키텍처 목록을 확인하십시오',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '모델을 GGUF로 변환한다는 것은 Hugging Face 형식의 원본 모델에 대해 llama.cpp의 변환 스크립트를 실행하여 이식성이 높은 단일 .gguf 파일을 생성하는 것을 의미합니다.' },
          { type: 'plain-terms', text: '쉽게 말해, GGUF 변환은 모델의 여러 파일을 하나의 파일로 다시 묶어, llama.cpp, Ollama, LM Studio 같은 로컬 도구가 바로 불러올 수 있게 하는 작업입니다.' },
        ],
      },
      runSafetensors: {
        id: 'run-safetensors',
        title: 'llama.cpp가 safetensors를 직접 실행합니까?',
        content: [
          '아닙니다. llama.cpp는 GGUF 파일을 실행하므로 safetensors 모델은 먼저 변환해야 합니다. [safetensors 로딩을 추가하려던 풀 리퀘스트](https://github.com/ggml-org/llama.cpp/pull/17580)는 병합되지 않고 닫혔습니다.',
          '다만 변환 스크립트는 safetensors를 직접 읽으므로 다운로드와 GGUF 파일 사이에 중간 형식이 필요 없습니다.',
        ],
      },
      conversionSteps: {
        id: 'conversion-steps',
        title: '변환 과정',
        content: [
          '변환은 실무적으로 세 단계로 이루어집니다. 원본 모델을 준비하고, 출력 유형을 지정해 변환 스크립트를 실행하고, 완전 정밀도로 변환했다면 이후 양자화를 진행합니다.',
          '명령어는 llama.cpp 문서를 따른 것이며, PromptQuorum이 모든 운영체제에서 테스트하지는 않았습니다.',
          '[llama.cpp 양자화 문서](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md)는 모델 규모별 디스크 및 메모리 예시를 제시합니다. 원본 파일, 전체 정밀도 GGUF, 양자화 파일을 동시에 둘 공간을 확보하십시오.',
        ],
        items: [
          '**1. 원본 모델 준비:** 변환 스크립트에는 가중치 파일(safetensors, safetensors가 없으면 PyTorch .bin)과 설정 파일, 토크나이저 파일이 있는 Hugging Face 형식 폴더가 필요합니다. 가중치만이 아니라 저장소 전체를 내려받으십시오. 토크나이저나 설정 파일이 없으면 변환이 중단됩니다.',
          '**2. 출력 유형을 지정해 변환 스크립트 실행:** python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16은 전체 정밀도 GGUF 파일을 생성합니다. 먼저 저장소의 requirements.txt에 있는 Python 의존성을 설치하세요. 허용되는 출력 유형은 f32, f16, bf16, q8_0, tq1_0, tq2_0, auto(기본값, 충실도가 가장 높은 16비트 유형을 자동 선택)입니다. 일반적인 양자화는 q8_0뿐이므로, 변환 중에 양자화하면 먼저 f16 또는 bf16으로 변환하는 것보다 제어 폭이 좁아집니다.',
          '**3. 더 세밀한 제어를 위해 따로 양자화(선택 사항이지만 권장):** f16 또는 bf16 GGUF 파일에서 시작해 llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M를 실행하면 양자화된 변형이 만들어집니다. 같은 전체 정밀도 파일에서 다른 유형(Q5_K_M, Q6_K, Q8_0)으로도 반복하면 변환을 다시 하지 않고도 품질과 크기의 트레이드오프를 비교할 수 있습니다. 선택 사항인 --imatrix 파일은 낮은 비트 폭에서의 정확도 손실을 줄이는 데 도움이 될 수 있습니다. 타입 이름이 낯설다면 [Q4_K_M의 의미](/prompt-bites/what-is-q4-k-m-quantization)를 확인하십시오.',
          '**Windows:** source 줄 대신 .venv\\Scripts\\activate로 가상 환경을 활성화합니다. llama-quantize를 직접 빌드할 필요는 없습니다. [미리 빌드된 Windows 압축 파일](https://github.com/ggml-org/llama.cpp/releases)에 llama-quantize.exe가 들어 있습니다.',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npython3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt\npython3 convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16\ncmake -B build\ncmake --build build --config Release\n./build/bin/llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n./build/bin/llama cli -m model-Q4_K_M.gguf',
      },
      commonErrors: {
        id: 'common-errors',
        title: '자주 발생하는 변환 오류',
        content: [
          '변환이 오류로 멈추면 먼저 다음 원인을 확인하십시오.',
        ],
        items: [
          '**인식할 수 없는 아키텍처:** 스크립트는 정해진 모델 아키텍처 목록만 지원합니다. python3 convert_hf_to_gguf.py --print-supported-models로 목록을 확인하고, 최신 모델은 llama.cpp를 업데이트한 뒤 변환하십시오.',
          '**토크나이저 파일 누락:** 변환에는 가중치 외에 토크나이저 설정도 필요합니다. 가중치 파일만 있고 토크나이저 파일이 없는 모델 디렉터리는 변환 도중에 실패합니다.',
          '**구형 PyTorch .bin 체크포인트:** 폴더에 safetensors가 없으면 스크립트는 pytorch_model .bin 파일을 읽습니다. .bin은 pickle 기반이므로 신뢰할 수 있는 출처의 파일만 변환하고 safetensors를 우선하십시오.',
          '**메모리 부족으로 프로세스 종료:** 스크립트는 기본적으로 텐서를 지연 계산합니다. 그래도 메모리가 부족하면 --use-temp-file을 추가하십시오. llama-quantize는 모델 전체를 메모리에 올리므로 이 단계의 RAM과 디스크를 확보하십시오.',
          '**지원되지 않는 --outtype:** convert_hf_to_gguf.py에 Q4_K_M 같은 K-quant 유형을 전달하면 잘못된 선택지로 거부됩니다. 먼저 f16 또는 bf16으로 변환한 다음 결과를 llama-quantize로 양자화하세요.',
          '**Tokenizer class TokenizersBackend does not exist:** llama.cpp의 요구 사항은 Transformers 4를 설치하지만, 일부 최신 모델은 Transformers 5로 저장되었습니다. llama.cpp 문서에 따르면 pip install -U transformers로 업그레이드할 수 있습니다.',
        ],
      },
      otherRoutes: {
        id: 'other-routes',
        title: '온라인 변환, 부분 다운로드, Ollama, 역변환',
        content: [
        ],
        items: [
          '**온라인 변환:** [GGUF-my-repo 스페이스](https://huggingface.co/spaces/ggml-org/gguf-my-repo)는 로컬 설정 없이 Hugging Face Hub의 모델을 변환하고 양자화합니다. 사용자의 컴퓨터가 아니라 Hugging Face에서 실행됩니다.',
          '**가중치를 먼저 내려받지 않기:** 스크립트에는 실험적 옵션 --remote가 있습니다. 폴더 대신 Hugging Face 저장소 이름을 지정하며, 접근 제한 저장소에는 HF_TOKEN이 필요합니다.',
          '**Ollama에서 불러오기:** FROM /path/to/model-Q4_K_M.gguf 줄이 있는 Modelfile을 만들고 ollama create my-model을 실행합니다. Ollama는 [safetensors 폴더 직접 가져오기](https://github.com/ollama/ollama/blob/main/docs/import.mdx)도 문서화하고 있지만, GGUF 파일은 가져올 때 양자화하지 않습니다.',
          '**GGUF를 safetensors로 되돌리기:** llama.cpp에는 이 방향의 스크립트가 없습니다. [Hugging Face Transformers](https://huggingface.co/docs/transformers/v4.57.6/en/gguf)는 지원되는 GGUF 파일을 gguf_file 인자로 불러와 save_pretrained()로 저장할 수 있습니다. 양자화로 잃은 정밀도는 돌아오지 않습니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '변환 중에 양자화해야 합니까, 아니면 먼저 완전 정밀도로 변환해야 합니까?',
            a: '여러 양자화 수준을 비교하려면 먼저 f16 또는 bf16으로 변환하십시오. 변환 스크립트의 출력 타입은 몇 가지뿐이지만 llama-quantize는 훨씬 많은 타입을 제공하며, 전체 정밀도 파일 하나로 다시 변환하지 않고 여러 버전을 만들 수 있습니다.',
          },
          {
            q: '변환은 성공했는데 변환된 GGUF 파일이 Ollama나 LM Studio에서 로드되지 않는 이유는 무엇입니까?',
            a: '변환이 성공했다고 해서 로드 도구가 해당 아키텍처나 GGUF 버전을 지원한다는 보장은 없습니다. 로드 도구의 버전이 최신인지 확인하십시오. GGUF 형식과 아키텍처 지원은 계속 발전하므로, 오래된 버전의 도구는 더 최신 변환 스크립트로 생성된 파일을 인식하지 못할 수 있습니다.',
          },
          {
            q: '변환에는 디스크 공간이 얼마나 필요합니까?',
            a: '원본 모델의 전체 크기와 출력 GGUF 파일의 크기를 동시에 확보해야 합니다. 완전 정밀도 변환의 경우, 진행 중에는 모델이 차지하는 공간이 대략 두 배가 됩니다. 양자화된 출력 파일은 더 작지만, 변환이 끝날 때까지는 원본 파일도 유지되어야 합니다.',
          },
          {
            q: '이미 파인튜닝된 모델도 변환할 수 있습니까?',
            a: '가능합니다. 파인튜닝된 가중치가 Hugging Face와 호환되는 표준 형식으로 저장되어 있다면, 변환 과정은 베이스 모델과 동일하게 파인튜닝된 모델에도 적용됩니다. 파인튜닝에 LoRA와 같은 어댑터 가중치를 사용하고 전체 가중치를 사용하지 않았다면, 먼저 어댑터를 베이스 모델에 병합한 다음 병합된 결과를 변환하십시오.',
          },
          {
            q: 'safetensors를 GGUF로 변환하려면 어떻게 하나요?',
            a: '폴더에 .safetensors 가중치 파일과 config.json, 토크나이저 파일이 모두 들어 있도록 모델 저장소 전체를 내려받은 뒤 python convert_hf_to_gguf.py ../my-model --outfile model-f16.gguf --outtype f16를 실행합니다. 스크립트가 safetensors를 직접 읽으므로 중간 형식이 필요 없습니다. 더 작은 파일이 필요하면 결과에 llama-quantize를 실행하세요.',
          },
          {
            q: '출력 유형으로 f16과 bf16 중 무엇을 써야 하나요?',
            a: '원본 모델이 bfloat16으로 공개되었다면 해당 형식의 수치 범위를 유지하는 bf16을 사용하고, 그 외에는 보통 f16을 선택합니다. 기본값 auto는 충실도가 가장 높은 16비트 유형을 알아서 고르므로 --outtype을 생략해도 괜찮은 경우가 많습니다.',
          },
          {
            q: 'GGUF 변환에는 시간이 얼마나 걸리고 비용은 얼마인가요?',
            a: '변환은 무료입니다. llama.cpp는 오픈 소스이고 스크립트는 로컬에서 실행되므로 드는 것은 디스크 공간과 RAM뿐입니다. 정해진 소요 시간은 없습니다. 스크립트가 가중치를 읽고 다시 쓰기 때문에 모델 크기와 디스크 속도에 따라 달라지며, llama-quantize로 양자화하는 것은 그 위에 더해지는 두 번째 단계입니다.',
          },
          {
            q: 'llama.cpp가 safetensors 파일을 직접 실행할 수 있습니까?',
            a: '아닙니다. llama.cpp는 GGUF 파일을 불러옵니다. convert_hf_to_gguf.py로 Hugging Face 폴더를 변환한 뒤 생성된 .gguf 파일을 실행하십시오.',
          },
          {
            q: 'safetensors를 온라인에서 GGUF로 변환할 수 있습니까?',
            a: '가능합니다. Hugging Face의 ggml-org GGUF-my-repo 스페이스는 로컬 설정 없이 Hub 모델을 변환하고 양자화합니다. 작업은 Hugging Face에서 실행되므로 내 컴퓨터에만 두어야 하는 파일은 로컬에서 변환하십시오.',
          },
          {
            q: 'Windows에서 safetensors를 GGUF로 어떻게 변환합니까?',
            a: 'llama.cpp를 클론하고 Python 가상 환경을 만든 뒤 .venv\\Scripts\\activate로 활성화하고 requirements.txt를 설치한 다음 convert_hf_to_gguf.py를 실행합니다. llama.cpp 릴리스 페이지의 Windows용 압축 파일에는 양자화용 llama-quantize.exe가 있습니다.',
          },
          {
            q: 'GGUF 파일을 safetensors로 되돌릴 수 있습니까?',
            a: '부분적으로 가능합니다. Hugging Face Transformers는 지원되는 GGUF 파일을 불러와 save_pretrained()로 저장할 수 있습니다. 양자화로 제거된 정밀도는 복원되지 않으므로 원본 safetensors 파일을 보관하십시오.',
          },
        ],
      },
    },
  },
}
