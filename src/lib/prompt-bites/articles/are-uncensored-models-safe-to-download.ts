import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    originalSource: 'none',
    nugget: 'none-found',
    designSkin: 'hub',
    theme: 'Privacy & Security',
    title: 'Are Uncensored AI Models Safe to Download? 5 Checks',
    seoTitle: 'Are Uncensored AI Models Safe to Download? 5 Checks',
    metaDescription: '"Uncensored" in a name says nothing about file safety. Check the publisher, file format, model card, licence and scans. Quick answer from PromptQuorum.',
    publishDate: '2026-12-29',
    dateModified: '2026-12-29',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-29',
    last_full_refresh: '2026-12-29',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Local AI users who download community models from Hugging Face or similar hosts',
    parentArticle: '/local-llms/local-llm-security-privacy-checklist',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Are uncensored AI models safe to download?',
        answer: '"Uncensored" in a model name says nothing about whether the file is safe. Check who published it, the file format (safetensors or GGUF rather than pickle-based files), the model card and base model, the licence, and the scan and checksum information. No single check is a full guarantee.',
        bullets: [
          'Prefer safetensors or GGUF over pickle-based .bin or .pt files',
          'Hugging Face malware scanning covers files under 2 GB only',
          'Compare the SHA-256 hash where the publisher lists one',
          'Run any model with tools or file access in a sandbox',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'The word "uncensored" describes how a model answers, not whether its file is safe; the same download risks apply to every community model',
          'Safetensors was built to store tensors safely, as opposed to pickle, which can run code when loaded',
          'Hugging Face scans files under 2 GB for malware and says its pickle scan is "not 100% foolproof"',
          'llama.cpp says to run untrusted models in a sandbox and to confirm the hash of downloaded files',
        ],
      },
      body1: {
        title: 'Five Checks Before You Download Any Community Model',
        content: [
          '**"Uncensored" in a name says nothing about whether the file is safe.** Anyone can upload a model, so judge the file and the publisher, not the label. The table lists five checks, in the order to do them.',
        ],
        columns: ['Check', 'What to look for', 'Basis'],
        rows: [
          { 'Check': '1. Publisher', 'What to look for': 'Known organisation or quantizer, long history, signed commits', 'Basis': 'Hugging Face docs' },
          { 'Check': '2. File format', 'What to look for': 'safetensors or GGUF, not .bin, .pt or .pkl', 'Basis': 'Hugging Face docs' },
          { 'Check': '3. Model card', 'What to look for': 'Names the base model and how it was changed', 'Basis': 'Editorial advice' },
          { 'Check': '4. Licence', 'What to look for': 'Licence tag matches the base model terms', 'Basis': 'Editorial advice' },
          { 'Check': '5. Scans and hash', 'What to look for': 'Scan badge, imports list, matching SHA-256', 'Basis': 'Hugging Face, llama.cpp' },
        ],
      },
      body2: {
        title: 'No Format or Scan Is a Full Guarantee',
        content: [
          'Pickle files can run code when you load them. [Hugging Face](https://huggingface.co/docs/hub/security-pickle) warns of "dangerous arbitrary code execution attacks" and says its pickle scan "is not 100% foolproof". [Safetensors](https://huggingface.co/docs/safetensors/index) is a format for storing tensors safely, as opposed to pickle.',
          'GGUF files avoid pickle, but the programs that read them have had bugs. The National Vulnerability Database lists [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847) (a buffer overflow from a crafted GGUF vocabulary, fixed in llama.cpp build b5662) and [CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940) (an integer overflow, fixed in b8146). Keep llama.cpp, Ollama and LM Studio updated.',
          'Hugging Face [malware scanning](https://huggingface.co/docs/hub/security-malware) runs files "smaller than 2 GB" through ClamAV, so most large model files are outside it. For those, check the publisher and compare the hash. The [llama.cpp security policy](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) says to confirm the hash of any downloaded artifact against a known-good value.',
          'For the full local setup, see the [local LLM security and privacy checklist](/local-llms/local-llm-security-privacy-checklist).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'If a model is connected to tools, files or a shell, run it in a sandbox and require approval for each action. The llama.cpp policy says to run untrusted models in an isolated environment and that no reliable method detects malicious models.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Downloading Uncensored Models',
        faqs: [
          {
            q: 'Is a .safetensors file always safe?',
            a: 'No. Safetensors avoids pickle code execution, but it does not vouch for the publisher or the model\'s behaviour. Still check who uploaded it and read the model card.',
          },
          {
            q: 'Does Hugging Face scan every model file?',
            a: 'No. Its malware scan covers files under 2 GB and its pickle scan is best effort, so larger GGUF files rely on the publisher and your own hash check. See the [GGUF format comparison](/prompt-bites/gguf-vs-gptq-vs-awq).',
          },
          {
            q: 'Are uncensored models riskier to download than other models?',
            a: 'Not because of the name. The file checks are the same for every community model; "uncensored" only describes how the model answers, so read the card before you use it.',
          },
        ],
      },
      relatedReading: {
        title: 'Related Guides',
        items: [
          '[Local LLM Security and Privacy Checklist](/local-llms/local-llm-security-privacy-checklist) -- the full checklist for a local setup',
          '[GGUF vs GPTQ vs AWQ](/prompt-bites/gguf-vs-gptq-vs-awq) -- how the common model formats differ',
          '[llama.cpp GGUF conversion guide](/prompt-bites/llama-cpp-gguf-conversion-guide) -- how GGUF files are made',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[Hugging Face: Pickle Scanning](https://huggingface.co/docs/hub/security-pickle) — code-execution risk, import listing, "not 100% foolproof", signed commits; read 29 December 2026.',
          '[Hugging Face: Malware Scanning](https://huggingface.co/docs/hub/security-malware) — ClamAV scan of files smaller than 2 GB, ok or infected badge; read 29 December 2026.',
          '[Safetensors documentation](https://huggingface.co/docs/safetensors/index) — a format for storing tensors safely, as opposed to pickle; read 29 December 2026.',
          '[llama.cpp security policy](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) — untrusted models, sandboxing, hash confirmation; read 29 December 2026.',
          'NVD records [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847) and [CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940), read through the NVD API on 29 December 2026 (publication dates 17 June 2025 and 12 March 2026).',
          'PromptQuorum did not test any model files. Checks 3 and 4 are editorial advice, not tool output.',
        ],
      },
    },
  },
  de: {
    originalSource: 'none',
    nugget: 'none-found',
    designSkin: 'hub',
    theme: 'Privacy & Security',
    title: 'Sind unzensierte KI-Modelle sicher herunterzuladen? 5 Prüfungen',
    seoTitle: 'Unzensierte KI-Modelle sicher herunterladen? 5 Prüfungen',
    metaDescription: '„Uncensored“ im Namen sagt nichts über die Dateisicherheit. Prüfen Sie Herausgeber, Dateiformat, Model Card, Lizenz und Scans. Kurzantwort von PromptQuorum.',
    publishDate: '2026-12-29',
    dateModified: '2026-12-29',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-29',
    last_full_refresh: '2026-12-29',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Nutzer lokaler KI, die Community-Modelle von Hugging Face oder ähnlichen Plattformen herunterladen',
    parentArticle: '/local-llms/local-llm-security-privacy-checklist',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    quickAnswerTop: {
      de: {
        question: 'Sind unzensierte KI-Modelle sicher herunterzuladen?',
        answer: '„Uncensored“ im Modellnamen sagt nichts darüber, ob die Datei sicher ist. Prüfen Sie, wer sie veröffentlicht hat, das Dateiformat (Safetensors oder GGUF statt Pickle-basierter Dateien), Model Card und Basismodell, die Lizenz sowie Scan- und Prüfsummen-Angaben. Keine einzelne Prüfung ist eine volle Garantie.',
        bullets: [
          'Safetensors oder GGUF bevorzugen, nicht Pickle-basierte .bin- oder .pt-Dateien',
          'Der Malware-Scan von Hugging Face erfasst nur Dateien unter 2 GB',
          'SHA-256-Prüfsumme vergleichen, wenn der Herausgeber eine nennt',
          'Modelle mit Tool- oder Dateizugriff nur in einer Sandbox ausführen',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Das Wort „uncensored“ beschreibt, wie ein Modell antwortet, nicht ob seine Datei sicher ist; für jedes Community-Modell gelten dieselben Download-Risiken',
          'Safetensors wurde entwickelt, um Tensoren sicher zu speichern, im Gegensatz zu Pickle, das beim Laden Code ausführen kann',
          'Hugging Face scannt Dateien unter 2 GB auf Malware und nennt seinen Pickle-Scan „nicht zu 100 % narrensicher“',
          'llama.cpp empfiehlt, nicht vertrauenswürdige Modelle in einer Sandbox auszuführen und den Hash heruntergeladener Dateien zu bestätigen',
        ],
      },
      body1: {
        title: 'Fünf Prüfungen vor dem Download eines Community-Modells',
        content: [
          '**„Uncensored“ im Namen sagt nichts darüber, ob die Datei sicher ist.** Jeder kann ein Modell hochladen, also beurteilen Sie Datei und Herausgeber, nicht das Etikett. Die Tabelle zeigt fünf Prüfungen in der Reihenfolge, in der Sie sie durchführen.',
        ],
        columns: ['Prüfung', 'Worauf achten', 'Grundlage'],
        rows: [
          { 'Prüfung': '1. Herausgeber', 'Worauf achten': 'Bekannte Organisation oder Quantisierer, lange Historie, signierte Commits', 'Grundlage': 'Hugging-Face-Doku' },
          { 'Prüfung': '2. Dateiformat', 'Worauf achten': 'Safetensors oder GGUF, nicht .bin, .pt oder .pkl', 'Grundlage': 'Hugging-Face-Doku' },
          { 'Prüfung': '3. Model Card', 'Worauf achten': 'Nennt das Basismodell und die vorgenommenen Änderungen', 'Grundlage': 'Redaktionelle Empfehlung' },
          { 'Prüfung': '4. Lizenz', 'Worauf achten': 'Lizenz-Tag passt zu den Bedingungen des Basismodells', 'Grundlage': 'Redaktionelle Empfehlung' },
          { 'Prüfung': '5. Scans und Hash', 'Worauf achten': 'Scan-Badge, Importliste, passende SHA-256', 'Grundlage': 'Hugging Face, llama.cpp' },
        ],
      },
      body2: {
        title: 'Kein Format und kein Scan ist eine volle Garantie',
        content: [
          'Pickle-Dateien können beim Laden Code ausführen. [Hugging Face](https://huggingface.co/docs/hub/security-pickle) warnt vor „dangerous arbitrary code execution attacks“ und schreibt, der Pickle-Scan sei „not 100% foolproof“. [Safetensors](https://huggingface.co/docs/safetensors/index) ist ein Format, das Tensoren sicher speichert, im Gegensatz zu Pickle.',
          'GGUF-Dateien kommen ohne Pickle aus, doch die Programme, die sie lesen, hatten Fehler. Die National Vulnerability Database führt [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847) (Pufferüberlauf durch ein präpariertes GGUF-Vokabular, behoben in llama.cpp Build b5662) und [CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940) (Ganzzahlüberlauf, behoben in b8146). Halten Sie llama.cpp, Ollama und LM Studio aktuell.',
          'Der [Malware-Scan](https://huggingface.co/docs/hub/security-malware) von Hugging Face prüft Dateien „smaller than 2 GB“ mit ClamAV, die meisten großen Modelldateien liegen also außerhalb. Prüfen Sie dort den Herausgeber und vergleichen Sie den Hash. Die [Sicherheitsrichtlinie von llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) empfiehlt, den Hash jedes heruntergeladenen Artefakts mit einem bekannten guten Wert abzugleichen.',
          'Das vollständige lokale Setup finden Sie in der [Sicherheits- und Datenschutz-Checkliste für lokale LLMs](/de/local-llms/local-llm-security-privacy-checklist).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ist ein Modell mit Tools, Dateien oder einer Shell verbunden, führen Sie es in einer Sandbox aus und verlangen Sie für jede Aktion eine Freigabe. Die llama.cpp-Richtlinie empfiehlt, nicht vertrauenswürdige Modelle in einer isolierten Umgebung auszuführen, und nennt keine zuverlässige Methode, bösartige Modelle zu erkennen.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Kurze Antworten zum Download unzensierter Modelle',
        faqs: [
          {
            q: 'Ist eine .safetensors-Datei immer sicher?',
            a: 'Nein. Safetensors vermeidet die Codeausführung von Pickle, bürgt aber weder für den Herausgeber noch für das Verhalten des Modells. Prüfen Sie trotzdem, wer es hochgeladen hat, und lesen Sie die Model Card.',
          },
          {
            q: 'Scannt Hugging Face jede Modelldatei?',
            a: 'Nein. Der Malware-Scan erfasst Dateien unter 2 GB, der Pickle-Scan arbeitet nach bestem Bemühen; größere GGUF-Dateien hängen daher vom Herausgeber und Ihrer eigenen Hash-Prüfung ab. Siehe den [Vergleich der GGUF-Formate](/de/prompt-bites/gguf-vs-gptq-vs-awq).',
          },
          {
            q: 'Ist der Download unzensierter Modelle riskanter als bei anderen Modellen?',
            a: 'Nicht wegen des Namens. Die Dateiprüfungen sind für jedes Community-Modell dieselben; „uncensored“ beschreibt nur, wie das Modell antwortet. Lesen Sie die Model Card, bevor Sie es nutzen.',
          },
        ],
      },
      relatedReading: {
        title: 'Verwandte Leitfäden',
        items: [
          '[Sicherheits- und Datenschutz-Checkliste für lokale LLMs](/de/local-llms/local-llm-security-privacy-checklist) -- die vollständige Checkliste für ein lokales Setup',
          '[GGUF vs. GPTQ vs. AWQ](/de/prompt-bites/gguf-vs-gptq-vs-awq) -- wie sich die gängigen Modellformate unterscheiden',
          '[llama.cpp: GGUF-Konvertierung](/de/prompt-bites/llama-cpp-gguf-conversion-guide) -- wie GGUF-Dateien entstehen',
        ],
      },
      sources: {
        title: 'Quellen',
        items: [
          '[Hugging Face: Pickle Scanning](https://huggingface.co/docs/hub/security-pickle) — Risiko der Codeausführung, Importliste, „not 100% foolproof“, signierte Commits; gelesen am 29. Dezember 2026.',
          '[Hugging Face: Malware Scanning](https://huggingface.co/docs/hub/security-malware) — ClamAV-Scan von Dateien unter 2 GB, Badge „ok“ oder „infected“; gelesen am 29. Dezember 2026.',
          '[Safetensors-Dokumentation](https://huggingface.co/docs/safetensors/index) — ein Format zum sicheren Speichern von Tensoren, im Gegensatz zu Pickle; gelesen am 29. Dezember 2026.',
          '[Sicherheitsrichtlinie von llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) — nicht vertrauenswürdige Modelle, Sandbox, Hash-Bestätigung; gelesen am 29. Dezember 2026.',
          'NVD-Einträge [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847) und [CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940), am 29. Dezember 2026 über die NVD-API gelesen (Veröffentlichung 17. Juni 2025 und 12. März 2026).',
          'PromptQuorum hat keine Modelldateien getestet. Prüfung 3 und 4 sind redaktionelle Empfehlungen, keine Tool-Ausgabe.',
        ],
      },
    },
  },
  fr: {
    originalSource: 'none',
    nugget: 'none-found',
    designSkin: 'hub',
    theme: 'Privacy & Security',
    title: 'Modèles d\'IA « uncensored » : sûrs à télécharger ? 5 contrôles',
    seoTitle: 'Modèles d\'IA « uncensored » sûrs à télécharger ? 5 contrôles',
    metaDescription: '« Uncensored » dans un nom ne dit rien de la sécurité du fichier. Vérifiez l\'éditeur, le format, la model card, la licence et les scans. Réponse rapide.',
    publishDate: '2026-12-29',
    dateModified: '2026-12-29',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-29',
    last_full_refresh: '2026-12-29',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Utilisateurs d\'IA locale qui téléchargent des modèles communautaires sur Hugging Face ou des hébergeurs similaires',
    parentArticle: '/local-llms/local-llm-security-privacy-checklist',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    quickAnswerTop: {
      fr: {
        question: 'Les modèles d\'IA « uncensored » sont-ils sûrs à télécharger ?',
        answer: '« Uncensored » dans le nom d\'un modèle ne dit rien de la sécurité du fichier. Vérifiez qui l\'a publié, le format (safetensors ou GGUF plutôt que des fichiers basés sur pickle), la model card et le modèle de base, la licence, ainsi que les informations de scan et de somme de contrôle. Aucun contrôle seul n\'est une garantie complète.',
        bullets: [
          'Préférez safetensors ou GGUF aux fichiers .bin ou .pt basés sur pickle',
          'L\'analyse antimalware de Hugging Face ne couvre que les fichiers de moins de 2 Go',
          'Comparez le hash SHA-256 quand l\'éditeur en fournit un',
          'Exécutez tout modèle ayant des outils ou un accès aux fichiers dans un bac à sable',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Le mot « uncensored » décrit la façon dont un modèle répond, pas la sécurité de son fichier ; les mêmes risques de téléchargement valent pour tout modèle communautaire',
          'Safetensors a été conçu pour stocker les tenseurs en sécurité, contrairement à pickle, qui peut exécuter du code au chargement',
          'Hugging Face analyse les fichiers de moins de 2 Go à la recherche de malwares et juge son analyse pickle « not 100% foolproof » (non infaillible à 100 %)',
          'llama.cpp recommande d\'exécuter les modèles non fiables dans un bac à sable et de confirmer le hash des fichiers téléchargés',
        ],
      },
      body1: {
        title: 'Cinq contrôles avant de télécharger un modèle communautaire',
        content: [
          '**« Uncensored » dans un nom ne dit rien de la sécurité du fichier.** N\'importe qui peut mettre en ligne un modèle : jugez le fichier et l\'éditeur, pas l\'étiquette. Le tableau liste cinq contrôles, dans l\'ordre où les faire.',
        ],
        columns: ['Contrôle', 'À vérifier', 'Source'],
        rows: [
          { 'Contrôle': '1. Éditeur', 'À vérifier': 'Organisation ou quantificateur connu, long historique, commits signés', 'Source': 'Docs Hugging Face' },
          { 'Contrôle': '2. Format', 'À vérifier': 'safetensors ou GGUF, pas .bin, .pt ou .pkl', 'Source': 'Docs Hugging Face' },
          { 'Contrôle': '3. Model card', 'À vérifier': 'Nomme le modèle de base et les modifications', 'Source': 'Conseil éditorial' },
          { 'Contrôle': '4. Licence', 'À vérifier': 'Le tag de licence correspond aux conditions du modèle de base', 'Source': 'Conseil éditorial' },
          { 'Contrôle': '5. Scans et hash', 'À vérifier': 'Badge de scan, liste d\'imports, SHA-256 identique', 'Source': 'Hugging Face, llama.cpp' },
        ],
      },
      body2: {
        title: 'Aucun format ni scan n\'est une garantie complète',
        content: [
          'Les fichiers pickle peuvent exécuter du code au chargement. [Hugging Face](https://huggingface.co/docs/hub/security-pickle) met en garde contre des « dangerous arbitrary code execution attacks » et indique que son analyse pickle « is not 100% foolproof ». [Safetensors](https://huggingface.co/docs/safetensors/index) est un format qui stocke les tenseurs en sécurité, contrairement à pickle.',
          'Les fichiers GGUF évitent pickle, mais les programmes qui les lisent ont eu des failles. La National Vulnerability Database recense [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847) (dépassement de tampon via un vocabulaire GGUF forgé, corrigé dans la build b5662 de llama.cpp) et [CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940) (dépassement d\'entier, corrigé dans b8146). Gardez llama.cpp, Ollama et LM Studio à jour.',
          'L\'[analyse antimalware](https://huggingface.co/docs/hub/security-malware) de Hugging Face fait passer par ClamAV les fichiers « smaller than 2 GB » : la plupart des gros fichiers de modèle y échappent. Pour ceux-là, vérifiez l\'éditeur et comparez le hash. La [politique de sécurité de llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) demande de confirmer le hash de tout artefact téléchargé par rapport à une valeur connue et fiable.',
          'Pour la configuration locale complète, voir la [liste de contrôle sécurité et confidentialité des LLM locaux](/fr/local-llms/local-llm-security-privacy-checklist).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Si un modèle est relié à des outils, à des fichiers ou à un shell, exécutez-le dans un bac à sable et exigez une validation pour chaque action. La politique de llama.cpp demande d\'exécuter les modèles non fiables dans un environnement isolé et indique qu\'aucune méthode fiable ne détecte les modèles malveillants.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur le téléchargement de modèles « uncensored »',
        faqs: [
          {
            q: 'Un fichier .safetensors est-il toujours sûr ?',
            a: 'Non. Safetensors évite l\'exécution de code propre à pickle, mais ne garantit ni l\'éditeur ni le comportement du modèle. Vérifiez quand même qui l\'a mis en ligne et lisez la model card.',
          },
          {
            q: 'Hugging Face analyse-t-il chaque fichier de modèle ?',
            a: 'Non. Son analyse antimalware couvre les fichiers de moins de 2 Go et l\'analyse pickle se fait au mieux ; les gros fichiers GGUF dépendent donc de l\'éditeur et de votre propre vérification du hash. Voir la [comparaison des formats GGUF](/fr/prompt-bites/gguf-vs-gptq-vs-awq).',
          },
          {
            q: 'Les modèles « uncensored » sont-ils plus risqués à télécharger que les autres ?',
            a: 'Pas à cause du nom. Les contrôles de fichier sont les mêmes pour tout modèle communautaire ; « uncensored » décrit seulement la façon dont le modèle répond. Lisez la model card avant de l\'utiliser.',
          },
        ],
      },
      relatedReading: {
        title: 'Guides associés',
        items: [
          '[Liste de contrôle sécurité et confidentialité des LLM locaux](/fr/local-llms/local-llm-security-privacy-checklist) -- la liste complète pour une installation locale',
          '[GGUF, GPTQ ou AWQ](/fr/prompt-bites/gguf-vs-gptq-vs-awq) -- en quoi les formats courants diffèrent',
          '[Guide de conversion GGUF avec llama.cpp](/fr/prompt-bites/llama-cpp-gguf-conversion-guide) -- comment les fichiers GGUF sont produits',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[Hugging Face : Pickle Scanning](https://huggingface.co/docs/hub/security-pickle) — risque d\'exécution de code, liste des imports, « not 100% foolproof », commits signés ; lu le 29 décembre 2026.',
          '[Hugging Face : Malware Scanning](https://huggingface.co/docs/hub/security-malware) — analyse ClamAV des fichiers de moins de 2 Go, badge ok ou infected ; lu le 29 décembre 2026.',
          '[Documentation Safetensors](https://huggingface.co/docs/safetensors/index) — un format pour stocker les tenseurs en sécurité, contrairement à pickle ; lu le 29 décembre 2026.',
          '[Politique de sécurité de llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) — modèles non fiables, bac à sable, confirmation du hash ; lu le 29 décembre 2026.',
          'Fiches NVD [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847) et [CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940), lues via l\'API NVD le 29 décembre 2026 (publiées le 17 juin 2025 et le 12 mars 2026).',
          'PromptQuorum n\'a testé aucun fichier de modèle. Les contrôles 3 et 4 sont des conseils éditoriaux, pas une sortie d\'outil.',
        ],
      },
    },
  },
  es: {
    originalSource: 'none',
    nugget: 'none-found',
    designSkin: 'hub',
    theme: 'Privacy & Security',
    title: '¿Es seguro descargar modelos de IA «uncensored»? 5 comprobaciones',
    seoTitle: '¿Es seguro descargar modelos de IA «uncensored»? 5 pasos',
    metaDescription: '«Uncensored» en un nombre no dice nada sobre la seguridad del archivo. Revisa publicador, formato, model card, licencia y análisis. Respuesta rápida.',
    publishDate: '2026-12-29',
    dateModified: '2026-12-29',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-29',
    last_full_refresh: '2026-12-29',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Usuarios de IA local que descargan modelos de la comunidad desde Hugging Face u otros alojamientos similares',
    parentArticle: '/local-llms/local-llm-security-privacy-checklist',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    quickAnswerTop: {
      es: {
        question: '¿Es seguro descargar modelos de IA «uncensored»?',
        answer: '«Uncensored» en el nombre de un modelo no dice nada sobre si el archivo es seguro. Comprueba quién lo publicó, el formato (safetensors o GGUF en lugar de archivos basados en pickle), la model card y el modelo base, la licencia y la información de análisis y suma de comprobación. Ninguna comprobación aislada es una garantía total.',
        bullets: [
          'Prefiere safetensors o GGUF frente a archivos .bin o .pt basados en pickle',
          'El análisis de malware de Hugging Face solo cubre archivos de menos de 2 GB',
          'Compara el hash SHA-256 cuando el publicador lo indique',
          'Ejecuta en un sandbox cualquier modelo con herramientas o acceso a archivos',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'La palabra «uncensored» describe cómo responde un modelo, no si su archivo es seguro; los mismos riesgos de descarga valen para cualquier modelo de la comunidad',
          'Safetensors se creó para guardar tensores de forma segura, a diferencia de pickle, que puede ejecutar código al cargarse',
          'Hugging Face analiza en busca de malware los archivos de menos de 2 GB y dice que su análisis de pickle «is not 100% foolproof» (no es infalible al 100 %)',
          'llama.cpp indica que se ejecuten los modelos no fiables en un sandbox y que se confirme el hash de lo descargado',
        ],
      },
      body1: {
        title: 'Cinco comprobaciones antes de descargar un modelo de la comunidad',
        content: [
          '**«Uncensored» en un nombre no dice nada sobre si el archivo es seguro.** Cualquiera puede subir un modelo, así que juzga el archivo y al publicador, no la etiqueta. La tabla lista cinco comprobaciones, en el orden en que conviene hacerlas.',
        ],
        columns: ['Comprobación', 'Qué buscar', 'Base'],
        rows: [
          { 'Comprobación': '1. Publicador', 'Qué buscar': 'Organización o cuantizador conocido, largo historial, commits firmados', 'Base': 'Docs de Hugging Face' },
          { 'Comprobación': '2. Formato', 'Qué buscar': 'safetensors o GGUF, no .bin, .pt ni .pkl', 'Base': 'Docs de Hugging Face' },
          { 'Comprobación': '3. Model card', 'Qué buscar': 'Nombra el modelo base y cómo se modificó', 'Base': 'Consejo editorial' },
          { 'Comprobación': '4. Licencia', 'Qué buscar': 'La etiqueta de licencia coincide con los términos del modelo base', 'Base': 'Consejo editorial' },
          { 'Comprobación': '5. Análisis y hash', 'Qué buscar': 'Insignia de análisis, lista de imports, SHA-256 coincidente', 'Base': 'Hugging Face, llama.cpp' },
        ],
      },
      body2: {
        title: 'Ningún formato ni análisis es una garantía total',
        content: [
          'Los archivos pickle pueden ejecutar código al cargarse. [Hugging Face](https://huggingface.co/docs/hub/security-pickle) advierte de «dangerous arbitrary code execution attacks» y dice que su análisis de pickle «is not 100% foolproof». [Safetensors](https://huggingface.co/docs/safetensors/index) es un formato para guardar tensores de forma segura, a diferencia de pickle.',
          'Los archivos GGUF evitan pickle, pero los programas que los leen han tenido fallos. La National Vulnerability Database recoge [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847) (desbordamiento de búfer por un vocabulario GGUF manipulado, corregido en la compilación b5662 de llama.cpp) y [CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940) (desbordamiento de entero, corregido en b8146). Mantén llama.cpp, Ollama y LM Studio actualizados.',
          'El [análisis de malware](https://huggingface.co/docs/hub/security-malware) de Hugging Face pasa por ClamAV los archivos «smaller than 2 GB», así que la mayoría de los archivos de modelo grandes quedan fuera. En esos casos, revisa al publicador y compara el hash. La [política de seguridad de llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) indica confirmar el hash de cualquier artefacto descargado con un valor conocido y fiable.',
          'Para la configuración local completa, consulta la [lista de comprobación de seguridad y privacidad de LLM locales](/es/local-llms/local-llm-security-privacy-checklist).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Si un modelo está conectado a herramientas, archivos o una shell, ejecútalo en un sandbox y exige aprobación para cada acción. La política de llama.cpp indica ejecutar los modelos no fiables en un entorno aislado y señala que ningún método fiable detecta modelos maliciosos.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre descargar modelos «uncensored»',
        faqs: [
          {
            q: '¿Un archivo .safetensors es siempre seguro?',
            a: 'No. Safetensors evita la ejecución de código propia de pickle, pero no avala al publicador ni el comportamiento del modelo. Aun así, comprueba quién lo subió y lee la model card.',
          },
          {
            q: '¿Hugging Face analiza todos los archivos de modelo?',
            a: 'No. Su análisis de malware cubre archivos de menos de 2 GB y el de pickle es de mejor esfuerzo, así que los GGUF grandes dependen del publicador y de tu propia comprobación del hash. Consulta la [comparativa de formatos GGUF](/es/prompt-bites/gguf-vs-gptq-vs-awq).',
          },
          {
            q: '¿Descargar modelos «uncensored» es más arriesgado que otros modelos?',
            a: 'No por el nombre. Las comprobaciones de archivo son las mismas para cualquier modelo de la comunidad; «uncensored» solo describe cómo responde el modelo. Lee la model card antes de usarlo.',
          },
        ],
      },
      relatedReading: {
        title: 'Guías relacionadas',
        items: [
          '[Lista de comprobación de seguridad y privacidad de LLM locales](/es/local-llms/local-llm-security-privacy-checklist) -- la lista completa para una instalación local',
          '[GGUF frente a GPTQ y AWQ](/es/prompt-bites/gguf-vs-gptq-vs-awq) -- en qué se diferencian los formatos habituales',
          '[Guía de conversión a GGUF con llama.cpp](/es/prompt-bites/llama-cpp-gguf-conversion-guide) -- cómo se crean los archivos GGUF',
        ],
      },
      sources: {
        title: 'Fuentes',
        items: [
          '[Hugging Face: Pickle Scanning](https://huggingface.co/docs/hub/security-pickle) — riesgo de ejecución de código, lista de imports, «not 100% foolproof», commits firmados; leído el 29 de diciembre de 2026.',
          '[Hugging Face: Malware Scanning](https://huggingface.co/docs/hub/security-malware) — análisis ClamAV de archivos de menos de 2 GB, insignia ok o infected; leído el 29 de diciembre de 2026.',
          '[Documentación de Safetensors](https://huggingface.co/docs/safetensors/index) — un formato para guardar tensores de forma segura, a diferencia de pickle; leído el 29 de diciembre de 2026.',
          '[Política de seguridad de llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) — modelos no fiables, sandbox, confirmación del hash; leído el 29 de diciembre de 2026.',
          'Registros de la NVD [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847) y [CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940), leídos mediante la API de la NVD el 29 de diciembre de 2026 (publicados el 17 de junio de 2025 y el 12 de marzo de 2026).',
          'PromptQuorum no probó ningún archivo de modelo. Las comprobaciones 3 y 4 son consejos editoriales, no resultados de una herramienta.',
        ],
      },
    },
  },
  pt: {
    originalSource: 'none',
    nugget: 'none-found',
    designSkin: 'hub',
    theme: 'Privacy & Security',
    title: 'Modelos de IA «uncensored» são seguros para baixar? 5 verificações',
    seoTitle: 'Modelos de IA «uncensored» são seguros para baixar?',
    metaDescription: '«Uncensored» no nome não diz nada sobre a segurança do arquivo. Verifique o publicador, o formato, o model card, a licença e as varreduras. Resposta rápida.',
    publishDate: '2026-12-29',
    dateModified: '2026-12-29',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-29',
    last_full_refresh: '2026-12-29',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Usuários de IA local que baixam modelos da comunidade do Hugging Face ou de hospedagens semelhantes',
    parentArticle: '/local-llms/local-llm-security-privacy-checklist',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    quickAnswerTop: {
      pt: {
        question: 'Modelos de IA «uncensored» são seguros para baixar?',
        answer: '«Uncensored» no nome de um modelo não diz nada sobre a segurança do arquivo. Verifique quem o publicou, o formato (safetensors ou GGUF em vez de arquivos baseados em pickle), o model card e o modelo base, a licença e as informações de varredura e checksum. Nenhuma verificação isolada é garantia total.',
        bullets: [
          'Prefira safetensors ou GGUF a arquivos .bin ou .pt baseados em pickle',
          'A varredura de malware do Hugging Face cobre só arquivos abaixo de 2 GB',
          'Compare o hash SHA-256 quando o publicador informar um',
          'Rode em sandbox qualquer modelo com ferramentas ou acesso a arquivos',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'A palavra «uncensored» descreve como um modelo responde, não se o arquivo é seguro; os mesmos riscos de download valem para qualquer modelo da comunidade',
          'O safetensors foi criado para armazenar tensores com segurança, ao contrário do pickle, que pode executar código ao ser carregado',
          'O Hugging Face varre em busca de malware os arquivos abaixo de 2 GB e diz que sua varredura de pickle «is not 100% foolproof» (não é 100% à prova de falhas)',
          'O llama.cpp orienta executar modelos não confiáveis em sandbox e confirmar o hash do que foi baixado',
        ],
      },
      body1: {
        title: 'Cinco verificações antes de baixar um modelo da comunidade',
        content: [
          '**«Uncensored» no nome não diz nada sobre a segurança do arquivo.** Qualquer pessoa pode enviar um modelo, então avalie o arquivo e o publicador, não o rótulo. A tabela traz cinco verificações, na ordem em que convém fazê-las.',
        ],
        columns: ['Verificação', 'O que procurar', 'Base'],
        rows: [
          { 'Verificação': '1. Publicador', 'O que procurar': 'Organização ou quantizador conhecido, longo histórico, commits assinados', 'Base': 'Docs do Hugging Face' },
          { 'Verificação': '2. Formato', 'O que procurar': 'safetensors ou GGUF, não .bin, .pt ou .pkl', 'Base': 'Docs do Hugging Face' },
          { 'Verificação': '3. Model card', 'O que procurar': 'Cita o modelo base e como foi alterado', 'Base': 'Conselho editorial' },
          { 'Verificação': '4. Licença', 'O que procurar': 'A tag de licença bate com os termos do modelo base', 'Base': 'Conselho editorial' },
          { 'Verificação': '5. Varreduras e hash', 'O que procurar': 'Selo de varredura, lista de imports, SHA-256 igual', 'Base': 'Hugging Face, llama.cpp' },
        ],
      },
      body2: {
        title: 'Nenhum formato ou varredura é garantia total',
        content: [
          'Arquivos pickle podem executar código ao serem carregados. O [Hugging Face](https://huggingface.co/docs/hub/security-pickle) alerta para «dangerous arbitrary code execution attacks» e diz que sua varredura de pickle «is not 100% foolproof». O [safetensors](https://huggingface.co/docs/safetensors/index) é um formato para armazenar tensores com segurança, ao contrário do pickle.',
          'Arquivos GGUF evitam o pickle, mas os programas que os leem já tiveram falhas. A National Vulnerability Database lista o [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847) (estouro de buffer por um vocabulário GGUF manipulado, corrigido na build b5662 do llama.cpp) e o [CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940) (estouro de inteiro, corrigido na b8146). Mantenha llama.cpp, Ollama e LM Studio atualizados.',
          'A [varredura de malware](https://huggingface.co/docs/hub/security-malware) do Hugging Face passa pelo ClamAV os arquivos «smaller than 2 GB», então a maioria dos arquivos de modelo grandes fica de fora. Nesses casos, confira o publicador e compare o hash. A [política de segurança do llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) manda confirmar o hash de qualquer artefato baixado com um valor conhecido e confiável.',
          'Para a configuração local completa, veja a [lista de verificação de segurança e privacidade de LLMs locais](/pt/local-llms/local-llm-security-privacy-checklist).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Se um modelo estiver ligado a ferramentas, arquivos ou um shell, rode-o em sandbox e exija aprovação para cada ação. A política do llama.cpp orienta executar modelos não confiáveis em ambiente isolado e diz que nenhum método confiável detecta modelos maliciosos.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre baixar modelos «uncensored»',
        faqs: [
          {
            q: 'Um arquivo .safetensors é sempre seguro?',
            a: 'Não. O safetensors evita a execução de código do pickle, mas não garante o publicador nem o comportamento do modelo. Mesmo assim, confira quem o enviou e leia o model card.',
          },
          {
            q: 'O Hugging Face varre todos os arquivos de modelo?',
            a: 'Não. A varredura de malware cobre arquivos abaixo de 2 GB e a de pickle é feita no melhor esforço, então GGUFs grandes dependem do publicador e da sua própria checagem de hash. Veja a [comparação de formatos GGUF](/pt/prompt-bites/gguf-vs-gptq-vs-awq).',
          },
          {
            q: 'Baixar modelos «uncensored» é mais arriscado do que baixar outros modelos?',
            a: 'Não por causa do nome. As verificações de arquivo são as mesmas para qualquer modelo da comunidade; «uncensored» só descreve como o modelo responde. Leia o model card antes de usar.',
          },
        ],
      },
      relatedReading: {
        title: 'Guias relacionados',
        items: [
          '[Lista de verificação de segurança e privacidade de LLMs locais](/pt/local-llms/local-llm-security-privacy-checklist) -- a lista completa para uma instalação local',
          '[GGUF, GPTQ ou AWQ](/pt/prompt-bites/gguf-vs-gptq-vs-awq) -- como os formatos mais comuns diferem',
          '[Guia de conversão para GGUF com llama.cpp](/pt/prompt-bites/llama-cpp-gguf-conversion-guide) -- como os arquivos GGUF são criados',
        ],
      },
      sources: {
        title: 'Fontes',
        items: [
          '[Hugging Face: Pickle Scanning](https://huggingface.co/docs/hub/security-pickle) — risco de execução de código, lista de imports, «not 100% foolproof», commits assinados; lido em 29 de dezembro de 2026.',
          '[Hugging Face: Malware Scanning](https://huggingface.co/docs/hub/security-malware) — varredura ClamAV de arquivos abaixo de 2 GB, selo ok ou infected; lido em 29 de dezembro de 2026.',
          '[Documentação do Safetensors](https://huggingface.co/docs/safetensors/index) — um formato para armazenar tensores com segurança, ao contrário do pickle; lido em 29 de dezembro de 2026.',
          '[Política de segurança do llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) — modelos não confiáveis, sandbox, confirmação do hash; lido em 29 de dezembro de 2026.',
          'Registros da NVD [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847) e [CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940), lidos pela API da NVD em 29 de dezembro de 2026 (publicados em 17 de junho de 2025 e 12 de março de 2026).',
          'A PromptQuorum não testou nenhum arquivo de modelo. As verificações 3 e 4 são conselhos editoriais, não saída de ferramenta.',
        ],
      },
    },
  },
  ja: {
    originalSource: 'none',
    nugget: 'none-found',
    designSkin: 'hub',
    theme: 'Privacy & Security',
    title: '無検閲AIモデルはダウンロードして安全？ 5つの確認',
    seoTitle: '無検閲AIモデルはダウンロードして安全？ 5つの確認',
    metaDescription: '名前に「uncensored」とあっても、ファイルの安全性は分かりません。公開元、形式、モデルカード、ライセンス、スキャン結果を確認。要点の回答です。',
    publishDate: '2026-12-29',
    dateModified: '2026-12-29',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-29',
    last_full_refresh: '2026-12-29',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Hugging Faceなどからコミュニティ製モデルをダウンロードするローカルAIの利用者',
    parentArticle: '/local-llms/local-llm-security-privacy-checklist',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    quickAnswerTop: {
      ja: {
        question: '無検閲AIモデルはダウンロードして安全ですか？',
        answer: 'モデル名の「uncensored」は、ファイルが安全かどうかを何も示しません。公開元、ファイル形式（pickleベースのファイルではなくsafetensorsまたはGGUF）、モデルカードとベースモデル、ライセンス、スキャン結果とチェックサムを確認してください。1つの確認だけで完全に保証されることはありません。',
        bullets: [
          'pickleベースの.bin・.ptより、safetensorsまたはGGUFを選ぶ',
          'Hugging Faceのマルウェアスキャンは2 GB未満のファイルが対象',
          '公開元がSHA-256ハッシュを載せていれば照合する',
          'ツールやファイルにアクセスできるモデルはサンドボックスで実行する',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '「uncensored」はモデルの応答の仕方を表す言葉で、ファイルの安全性は示しません。コミュニティ製モデルには同じダウンロードのリスクがあります',
          'safetensorsはテンソルを安全に保存するために作られた形式で、読み込み時にコードを実行し得るpickleとは異なります',
          'Hugging Faceは2 GB未満のファイルをマルウェアスキャンし、pickleスキャンは「not 100% foolproof」（100％確実ではない）としています',
          'llama.cppは、信頼できないモデルをサンドボックスで実行し、ダウンロードしたファイルのハッシュを確認するよう求めています',
        ],
      },
      body1: {
        title: 'コミュニティ製モデルをダウンロードする前の5つの確認',
        content: [
          '**名前に「uncensored」とあっても、ファイルが安全かどうかは分かりません。** 誰でもモデルを公開できるため、ラベルではなくファイルと公開元を見てください。表は確認する順に5項目を並べています。',
        ],
        columns: ['確認', '見るポイント', '根拠'],
        rows: [
          { '確認': '1. 公開元', '見るポイント': '知られた組織や量子化の公開者、長い実績、署名付きコミット', '根拠': 'Hugging Face公式ドキュメント' },
          { '確認': '2. ファイル形式', '見るポイント': 'safetensorsまたはGGUF。.bin・.pt・.pklは避ける', '根拠': 'Hugging Face公式ドキュメント' },
          { '確認': '3. モデルカード', '見るポイント': 'ベースモデルと変更内容が書かれている', '根拠': '編集部の助言' },
          { '確認': '4. ライセンス', '見るポイント': 'ライセンスタグがベースモデルの条件と合っている', '根拠': '編集部の助言' },
          { '確認': '5. スキャンとハッシュ', '見るポイント': 'スキャンのバッジ、インポート一覧、SHA-256の一致', '根拠': 'Hugging Face、llama.cpp' },
        ],
      },
      body2: {
        title: 'どの形式もスキャンも、完全な保証ではありません',
        content: [
          'pickleファイルは読み込み時にコードを実行し得ます。[Hugging Face](https://huggingface.co/docs/hub/security-pickle)は「dangerous arbitrary code execution attacks」に注意を促し、pickleスキャンは「not 100% foolproof」としています。[Safetensors](https://huggingface.co/docs/safetensors/index)は、pickleとは異なり、テンソルを安全に保存するための形式です。',
          'GGUFファイルはpickleを使いませんが、それを読み込むプログラムには不具合がありました。National Vulnerability Databaseには、[CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847)（細工されたGGUFの語彙によるバッファオーバーフロー。llama.cppビルドb5662で修正）と[CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940)（整数オーバーフロー。b8146で修正）が載っています。llama.cpp、Ollama、LM Studioは最新に保ってください。',
          'Hugging Faceの[マルウェアスキャン](https://huggingface.co/docs/hub/security-malware)は「smaller than 2 GB」のファイルをClamAVにかけるため、大きなモデルファイルの多くは対象外です。その場合は公開元を確認し、ハッシュを照合してください。[llama.cppのセキュリティポリシー](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md)は、ダウンロードした成果物のハッシュを既知の正しい値と照合するよう求めています。',
          'ローカル環境全体の設定は、[ローカルLLMのセキュリティとプライバシーのチェックリスト](/ja/local-llms/local-llm-security-privacy-checklist)をご覧ください。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'モデルにツール、ファイル、シェルを接続する場合は、サンドボックスで実行し、操作ごとに承認を求めてください。llama.cppのポリシーは、信頼できないモデルを隔離環境で実行するよう求め、悪意あるモデルを確実に見分ける方法はないとしています。',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '無検閲モデルのダウンロードに関するよくある質問',
        faqs: [
          {
            q: '.safetensorsファイルは必ず安全ですか？',
            a: 'いいえ。safetensorsはpickle特有のコード実行を避けますが、公開元やモデルの挙動までは保証しません。誰が公開したかを確認し、モデルカードも読んでください。',
          },
          {
            q: 'Hugging Faceはすべてのモデルファイルをスキャンしていますか？',
            a: 'いいえ。マルウェアスキャンは2 GB未満のファイルが対象で、pickleスキャンもベストエフォートです。大きなGGUFは公開元とご自身のハッシュ確認が頼りになります。[GGUF形式の比較](/ja/prompt-bites/gguf-vs-gptq-vs-awq)もご覧ください。',
          },
          {
            q: '無検閲モデルは、他のモデルよりダウンロードの危険が大きいですか？',
            a: '名前が理由ではありません。ファイルの確認はどのコミュニティ製モデルでも同じで、「uncensored」はモデルの応答の仕方を表すだけです。使う前にモデルカードを読んでください。',
          },
        ],
      },
      relatedReading: {
        title: '関連ガイド',
        items: [
          '[ローカルLLMのセキュリティとプライバシーのチェックリスト](/ja/local-llms/local-llm-security-privacy-checklist) -- ローカル環境向けの完全なチェックリスト',
          '[GGUF・GPTQ・AWQの違い](/ja/prompt-bites/gguf-vs-gptq-vs-awq) -- 主なモデル形式の違い',
          '[llama.cppでGGUFに変換する手順](/ja/prompt-bites/llama-cpp-gguf-conversion-guide) -- GGUFファイルの作られ方',
        ],
      },
      sources: {
        title: '出典',
        items: [
          '[Hugging Face: Pickle Scanning](https://huggingface.co/docs/hub/security-pickle) — コード実行のリスク、インポート一覧、「not 100% foolproof」、署名付きコミット。2026年12月29日に確認。',
          '[Hugging Face: Malware Scanning](https://huggingface.co/docs/hub/security-malware) — 2 GB未満のファイルのClamAVスキャン、okまたはinfectedのバッジ。2026年12月29日に確認。',
          '[Safetensorsのドキュメント](https://huggingface.co/docs/safetensors/index) — pickleとは異なり、テンソルを安全に保存する形式。2026年12月29日に確認。',
          '[llama.cppのセキュリティポリシー](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) — 信頼できないモデル、サンドボックス、ハッシュの確認。2026年12月29日に確認。',
          'NVDの[CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847)と[CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940)。2026年12月29日にNVD APIで確認（公開日は2025年6月17日と2026年3月12日）。',
          'PromptQuorumはモデルファイルを検証していません。確認3と4は編集部の助言であり、ツールの出力ではありません。',
        ],
      },
    },
  },
  zh: {
    originalSource: 'none',
    nugget: 'none-found',
    designSkin: 'hub',
    theme: 'Privacy & Security',
    title: '无审查 AI 模型下载安全吗？5 项检查',
    seoTitle: '无审查 AI 模型下载安全吗？5 项检查',
    metaDescription: '名称里带“uncensored”并不能说明文件是否安全。请检查发布者、文件格式、模型卡、许可证和扫描结果。快速解答。',
    publishDate: '2026-12-29',
    dateModified: '2026-12-29',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-29',
    last_full_refresh: '2026-12-29',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '从 Hugging Face 等平台下载社区模型的本地 AI 用户',
    parentArticle: '/local-llms/local-llm-security-privacy-checklist',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    quickAnswerTop: {
      zh: {
        question: '无审查 AI 模型下载安全吗？',
        answer: '模型名称里的“uncensored”并不能说明文件是否安全。请检查发布者是谁、文件格式（用 safetensors 或 GGUF，而不是基于 pickle 的文件）、模型卡和基础模型、许可证，以及扫描结果和校验和。任何单项检查都不是完整保证。',
        bullets: [
          '优先选 safetensors 或 GGUF，而非基于 pickle 的 .bin、.pt 文件',
          'Hugging Face 的恶意软件扫描只覆盖 2 GB 以下的文件',
          '发布者提供 SHA-256 哈希时，请核对',
          '带工具或文件访问权限的模型要在沙箱中运行',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '“uncensored”描述的是模型如何回答，而不是文件是否安全；所有社区模型都面临同样的下载风险',
          'Safetensors 的设计目的是安全地存储张量，与加载时可能执行代码的 pickle 不同',
          'Hugging Face 会对 2 GB 以下的文件做恶意软件扫描，并称其 pickle 扫描“not 100% foolproof”（并非百分之百可靠）',
          'llama.cpp 建议在沙箱中运行不可信模型，并核对所下载文件的哈希',
        ],
      },
      body1: {
        title: '下载社区模型前的五项检查',
        content: [
          '**名称里带“uncensored”并不能说明文件是否安全。** 任何人都能上传模型，所以要看文件和发布者，而不是标签。下表按建议的顺序列出五项检查。',
        ],
        columns: ['检查项', '要看什么', '依据'],
        rows: [
          { '检查项': '1. 发布者', '要看什么': '知名机构或量化发布者、长期记录、已签名提交', '依据': 'Hugging Face 文档' },
          { '检查项': '2. 文件格式', '要看什么': 'safetensors 或 GGUF，不要 .bin、.pt、.pkl', '依据': 'Hugging Face 文档' },
          { '检查项': '3. 模型卡', '要看什么': '写明基础模型及改动内容', '依据': '编辑建议' },
          { '检查项': '4. 许可证', '要看什么': '许可证标签与基础模型条款一致', '依据': '编辑建议' },
          { '检查项': '5. 扫描与哈希', '要看什么': '扫描标记、导入列表、SHA-256 一致', '依据': 'Hugging Face、llama.cpp' },
        ],
      },
      body2: {
        title: '没有哪种格式或扫描是完整保证',
        content: [
          'pickle 文件在加载时可能执行代码。[Hugging Face](https://huggingface.co/docs/hub/security-pickle) 警告存在“dangerous arbitrary code execution attacks”，并称其 pickle 扫描“is not 100% foolproof”。[Safetensors](https://huggingface.co/docs/safetensors/index) 是一种安全存储张量的格式，与 pickle 不同。',
          'GGUF 文件不使用 pickle，但读取它们的程序出现过漏洞。美国国家漏洞数据库收录了 [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847)（精心构造的 GGUF 词表导致缓冲区溢出，已在 llama.cpp 构建 b5662 中修复）和 [CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940)（整数溢出，已在 b8146 中修复）。请保持 llama.cpp、Ollama 和 LM Studio 为最新版本。',
          'Hugging Face 的[恶意软件扫描](https://huggingface.co/docs/hub/security-malware)只用 ClamAV 检查“smaller than 2 GB”的文件，因此大多数大型模型文件不在其范围内。对这些文件，请检查发布者并核对哈希。[llama.cpp 安全政策](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md)要求把所下载文件的哈希与已知可信的值核对。',
          '完整的本地部署设置，请见[本地大模型安全与隐私检查清单](/zh/local-llms/local-llm-security-privacy-checklist)。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '如果模型连接了工具、文件或 shell，请在沙箱中运行，并对每个操作要求批准。llama.cpp 的政策建议在隔离环境中运行不可信模型，并指出目前没有可靠的方法能识别恶意模型。',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '关于下载无审查模型的快速解答',
        faqs: [
          {
            q: '.safetensors 文件一定安全吗？',
            a: '不一定。Safetensors 避免了 pickle 的代码执行问题，但并不为发布者或模型行为背书。仍要查看是谁上传的，并阅读模型卡。',
          },
          {
            q: 'Hugging Face 会扫描每个模型文件吗？',
            a: '不会。其恶意软件扫描只覆盖 2 GB 以下的文件，pickle 扫描也只是尽力而为，所以较大的 GGUF 文件要靠发布者和你自己的哈希核对。参见 [GGUF 格式对比](/zh/prompt-bites/gguf-vs-gptq-vs-awq)。',
          },
          {
            q: '下载无审查模型比下载其他模型风险更大吗？',
            a: '不是因为名字。文件检查对所有社区模型都一样；“uncensored”只描述模型如何回答。使用前请先阅读模型卡。',
          },
        ],
      },
      relatedReading: {
        title: '相关指南',
        items: [
          '[本地大模型安全与隐私检查清单](/zh/local-llms/local-llm-security-privacy-checklist) -- 本地部署的完整清单',
          '[GGUF、GPTQ 与 AWQ 对比](/zh/prompt-bites/gguf-vs-gptq-vs-awq) -- 常见模型格式有何不同',
          '[用 llama.cpp 转换 GGUF 的指南](/zh/prompt-bites/llama-cpp-gguf-conversion-guide) -- GGUF 文件是如何生成的',
        ],
      },
      sources: {
        title: '来源',
        items: [
          '[Hugging Face：Pickle Scanning](https://huggingface.co/docs/hub/security-pickle) — 代码执行风险、导入列表、“not 100% foolproof”、已签名提交；2026 年 12 月 29 日查阅。',
          '[Hugging Face：Malware Scanning](https://huggingface.co/docs/hub/security-malware) — 对 2 GB 以下文件的 ClamAV 扫描，ok 或 infected 标记；2026 年 12 月 29 日查阅。',
          '[Safetensors 文档](https://huggingface.co/docs/safetensors/index) — 一种安全存储张量的格式，与 pickle 不同；2026 年 12 月 29 日查阅。',
          '[llama.cpp 安全政策](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) — 不可信模型、沙箱、哈希核对；2026 年 12 月 29 日查阅。',
          'NVD 记录 [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847) 和 [CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940)，2026 年 12 月 29 日通过 NVD API 查阅（发布日期为 2025 年 6 月 17 日和 2026 年 3 月 12 日）。',
          'PromptQuorum 没有测试任何模型文件。检查项 3 和 4 是编辑建议，不是工具输出。',
        ],
      },
    },
  },
  ar: {
    originalSource: 'none',
    nugget: 'none-found',
    designSkin: 'hub',
    theme: 'Privacy & Security',
    title: 'هل نماذج الذكاء الاصطناعي «غير المقيّدة» آمنة للتنزيل؟ 5 فحوصات',
    seoTitle: 'هل نماذج الذكاء الاصطناعي «غير المقيّدة» آمنة للتنزيل؟',
    metaDescription: 'كلمة «uncensored» في الاسم لا تدل على أمان الملف. افحص الناشر وصيغة الملف وبطاقة النموذج والترخيص ونتائج الفحص. إجابة سريعة من PromptQuorum.',
    publishDate: '2026-12-29',
    dateModified: '2026-12-29',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-29',
    last_full_refresh: '2026-12-29',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'مستخدمو الذكاء الاصطناعي المحلي الذين ينزّلون نماذج المجتمع من Hugging Face أو منصات مشابهة',
    parentArticle: '/local-llms/local-llm-security-privacy-checklist',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    quickAnswerTop: {
      ar: {
        question: 'هل نماذج الذكاء الاصطناعي «غير المقيّدة» آمنة للتنزيل؟',
        answer: 'كلمة «uncensored» في اسم النموذج لا تدل على أن الملف آمن. افحص من نشره، وصيغة الملف (safetensors أو GGUF بدلاً من الملفات المعتمدة على pickle)، وبطاقة النموذج والنموذج الأساسي، والترخيص، ومعلومات الفحص والمجموع الاختباري. لا يوجد فحص واحد يمثّل ضماناً كاملاً.',
        bullets: [
          'فضّل safetensors أو GGUF على ملفات .bin أو .pt المعتمدة على pickle',
          'فحص البرمجيات الخبيثة في Hugging Face يشمل الملفات الأصغر من 2 GB فقط',
          'قارن قيمة SHA-256 عندما يذكرها الناشر',
          'شغّل أي نموذج متصل بأدوات أو بملفات داخل بيئة معزولة (sandbox)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'كلمة «uncensored» تصف طريقة إجابة النموذج، لا أمان ملفه؛ وتنطبق مخاطر التنزيل نفسها على كل نموذج من المجتمع',
          'صُمّم safetensors لتخزين التنسورات بأمان، بخلاف pickle الذي قد ينفّذ شيفرة عند التحميل',
          'يفحص Hugging Face الملفات الأصغر من 2 GB بحثاً عن البرمجيات الخبيثة، ويصف فحص pickle لديه بأنه «not 100% foolproof» (ليس مضموناً بنسبة 100%)',
          'تنصح llama.cpp بتشغيل النماذج غير الموثوقة داخل بيئة معزولة وبالتأكد من قيمة التجزئة (hash) للملفات المنزّلة',
        ],
      },
      body1: {
        title: 'خمسة فحوصات قبل تنزيل أي نموذج من المجتمع',
        content: [
          '**كلمة «uncensored» في الاسم لا تدل على أمان الملف.** يستطيع أي شخص رفع نموذج، فاحكم على الملف وعلى الناشر لا على التسمية. يعرض الجدول خمسة فحوصات بالترتيب الذي يُفضَّل اتباعه.',
        ],
        columns: ['الفحص', 'ما الذي تبحث عنه', 'الأساس'],
        rows: [
          { 'الفحص': '1. الناشر', 'ما الذي تبحث عنه': 'جهة أو مُكمِّم معروف، سجل طويل، التزامات موقّعة', 'الأساس': 'وثائق Hugging Face' },
          { 'الفحص': '2. صيغة الملف', 'ما الذي تبحث عنه': 'safetensors أو GGUF، وليس .bin أو .pt أو .pkl', 'الأساس': 'وثائق Hugging Face' },
          { 'الفحص': '3. بطاقة النموذج', 'ما الذي تبحث عنه': 'تذكر النموذج الأساسي وما تغيّر فيه', 'الأساس': 'نصيحة تحريرية' },
          { 'الفحص': '4. الترخيص', 'ما الذي تبحث عنه': 'وسم الترخيص يطابق شروط النموذج الأساسي', 'الأساس': 'نصيحة تحريرية' },
          { 'الفحص': '5. الفحص والتجزئة', 'ما الذي تبحث عنه': 'شارة الفحص، قائمة الاستيرادات، تطابق SHA-256', 'الأساس': 'Hugging Face وllama.cpp' },
        ],
      },
      body2: {
        title: 'لا توجد صيغة ولا عملية فحص تمثّل ضماناً كاملاً',
        content: [
          'قد تنفّذ ملفات pickle شيفرة عند تحميلها. يحذّر [Hugging Face](https://huggingface.co/docs/hub/security-pickle) من «dangerous arbitrary code execution attacks» ويذكر أن فحص pickle لديه «is not 100% foolproof». أما [Safetensors](https://huggingface.co/docs/safetensors/index) فهو صيغة لتخزين التنسورات بأمان، بخلاف pickle.',
          'ملفات GGUF لا تستخدم pickle، لكن البرامج التي تقرأها شهدت أخطاء. تسرد قاعدة بيانات الثغرات الوطنية (NVD) الثغرتين [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847) (تجاوز سعة المخزن المؤقت بسبب مفردات GGUF مُعدّة خصيصاً، أُصلحت في إصدار llama.cpp رقم b5662) و[CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940) (تجاوز عدد صحيح، أُصلح في b8146). أبقِ llama.cpp وOllama وLM Studio محدّثة.',
          'يمرّر [فحص البرمجيات الخبيثة](https://huggingface.co/docs/hub/security-malware) في Hugging Face الملفات «smaller than 2 GB» عبر ClamAV، لذا تقع معظم ملفات النماذج الكبيرة خارج نطاقه. في هذه الحالة افحص الناشر وقارن قيمة التجزئة. وتنصح [سياسة الأمان في llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) بمطابقة تجزئة أي ملف منزّل مع قيمة معروفة وموثوقة.',
          'للإعداد المحلي الكامل، راجع [قائمة فحص الأمان والخصوصية للنماذج اللغوية المحلية](/ar/local-llms/local-llm-security-privacy-checklist).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'إذا كان النموذج متصلاً بأدوات أو ملفات أو سطر أوامر (shell)، فشغّله داخل بيئة معزولة واطلب موافقة على كل إجراء. تنصح سياسة llama.cpp بتشغيل النماذج غير الموثوقة في بيئة معزولة وتذكر أنه لا توجد طريقة موثوقة لاكتشاف النماذج الخبيثة.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول تنزيل النماذج «غير المقيّدة»',
        faqs: [
          {
            q: 'هل ملف .safetensors آمن دائماً؟',
            a: 'لا. يتجنب safetensors تنفيذ الشيفرة الخاص بـ pickle، لكنه لا يضمن الناشر ولا سلوك النموذج. تحقق مع ذلك ممن رفعه واقرأ بطاقة النموذج.',
          },
          {
            q: 'هل يفحص Hugging Face كل ملفات النماذج؟',
            a: 'لا. يغطي فحص البرمجيات الخبيثة الملفات الأصغر من 2 GB، وفحص pickle يتم بأقصى جهد ممكن، لذا تعتمد ملفات GGUF الكبيرة على الناشر وعلى فحصك للتجزئة. راجع [مقارنة صيغ GGUF](/ar/prompt-bites/gguf-vs-gptq-vs-awq).',
          },
          {
            q: 'هل تنزيل النماذج «غير المقيّدة» أخطر من غيرها؟',
            a: 'ليس بسبب الاسم. فحوصات الملف هي نفسها لكل نموذج من المجتمع؛ و«uncensored» تصف فقط طريقة إجابة النموذج. اقرأ بطاقة النموذج قبل استخدامه.',
          },
        ],
      },
      relatedReading: {
        title: 'أدلة ذات صلة',
        items: [
          '[قائمة فحص الأمان والخصوصية للنماذج اللغوية المحلية](/ar/local-llms/local-llm-security-privacy-checklist) -- القائمة الكاملة لإعداد محلي',
          '[GGUF مقابل GPTQ وAWQ](/ar/prompt-bites/gguf-vs-gptq-vs-awq) -- كيف تختلف الصيغ الشائعة للنماذج',
          '[دليل تحويل GGUF باستخدام llama.cpp](/ar/prompt-bites/llama-cpp-gguf-conversion-guide) -- كيف تُنشأ ملفات GGUF',
        ],
      },
      sources: {
        title: 'المصادر',
        items: [
          '[Hugging Face: Pickle Scanning](https://huggingface.co/docs/hub/security-pickle) — خطر تنفيذ الشيفرة، قائمة الاستيرادات، «not 100% foolproof»، الالتزامات الموقّعة؛ اطُّلع عليه في 29 ديسمبر 2026.',
          '[Hugging Face: Malware Scanning](https://huggingface.co/docs/hub/security-malware) — فحص ClamAV للملفات الأصغر من 2 GB، وشارة ok أو infected؛ اطُّلع عليه في 29 ديسمبر 2026.',
          '[وثائق Safetensors](https://huggingface.co/docs/safetensors/index) — صيغة لتخزين التنسورات بأمان، بخلاف pickle؛ اطُّلع عليها في 29 ديسمبر 2026.',
          '[سياسة الأمان في llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) — النماذج غير الموثوقة، البيئة المعزولة، التأكد من التجزئة؛ اطُّلع عليها في 29 ديسمبر 2026.',
          'سجلا NVD [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847) و[CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940)، قُرئا عبر واجهة NVD البرمجية في 29 ديسمبر 2026 (تاريخا النشر 17 يونيو 2025 و12 مارس 2026).',
          'لم تختبر PromptQuorum أي ملف نموذج. الفحصان 3 و4 نصيحة تحريرية وليسا مخرجات أداة.',
        ],
      },
    },
  },
  ko: {
    originalSource: 'none',
    nugget: 'none-found',
    designSkin: 'hub',
    theme: 'Privacy & Security',
    title: '무검열 AI 모델, 다운로드해도 안전할까? 5가지 확인',
    seoTitle: '무검열 AI 모델, 다운로드해도 안전할까? 5가지 확인',
    metaDescription: '이름에 "uncensored"가 있어도 파일 안전성은 알 수 없습니다. 배포자, 파일 형식, 모델 카드, 라이선스, 검사 결과를 확인하세요. 빠른 답변입니다.',
    publishDate: '2026-12-29',
    dateModified: '2026-12-29',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-29',
    last_full_refresh: '2026-12-29',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Hugging Face 등에서 커뮤니티 모델을 내려받는 로컬 AI 사용자',
    parentArticle: '/local-llms/local-llm-security-privacy-checklist',
    siblingBites: ['gguf-vs-gptq-vs-awq', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    quickAnswerTop: {
      ko: {
        question: '무검열 AI 모델은 다운로드해도 안전한가요?',
        answer: '모델 이름의 "uncensored"는 파일이 안전한지 아무것도 말해 주지 않습니다. 누가 배포했는지, 파일 형식(pickle 기반 파일이 아닌 safetensors 또는 GGUF), 모델 카드와 베이스 모델, 라이선스, 검사 결과와 체크섬을 확인하세요. 한 가지 확인만으로 완전히 보장되지는 않습니다.',
        bullets: [
          'pickle 기반 .bin·.pt 파일보다 safetensors 또는 GGUF를 고르세요',
          'Hugging Face의 악성코드 검사는 2 GB 미만 파일만 대상입니다',
          '배포자가 SHA-256 해시를 제공하면 대조하세요',
          '도구나 파일에 접근하는 모델은 샌드박스에서 실행하세요',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '"uncensored"는 모델이 답하는 방식을 가리킬 뿐 파일의 안전성을 뜻하지 않으며, 모든 커뮤니티 모델에 같은 다운로드 위험이 있습니다',
          'Safetensors는 텐서를 안전하게 저장하려고 만든 형식으로, 불러올 때 코드가 실행될 수 있는 pickle과 다릅니다',
          'Hugging Face는 2 GB 미만 파일을 악성코드 검사하며, pickle 검사는 "not 100% foolproof"(100% 확실하지 않음)라고 밝힙니다',
          'llama.cpp는 신뢰할 수 없는 모델을 샌드박스에서 실행하고 내려받은 파일의 해시를 확인하라고 안내합니다',
        ],
      },
      body1: {
        title: '커뮤니티 모델을 내려받기 전 5가지 확인',
        content: [
          '**이름에 "uncensored"가 있어도 파일이 안전한지는 알 수 없습니다.** 누구나 모델을 올릴 수 있으므로 라벨이 아니라 파일과 배포자를 판단하세요. 표는 권장 순서대로 다섯 가지 확인을 보여 줍니다.',
        ],
        columns: ['확인', '볼 내용', '근거'],
        rows: [
          { '확인': '1. 배포자', '볼 내용': '알려진 조직이나 양자화 배포자, 오랜 이력, 서명된 커밋', '근거': 'Hugging Face 문서' },
          { '확인': '2. 파일 형식', '볼 내용': 'safetensors 또는 GGUF, .bin·.pt·.pkl은 피함', '근거': 'Hugging Face 문서' },
          { '확인': '3. 모델 카드', '볼 내용': '베이스 모델과 변경 내용이 적혀 있음', '근거': '편집부 조언' },
          { '확인': '4. 라이선스', '볼 내용': '라이선스 태그가 베이스 모델 조건과 일치', '근거': '편집부 조언' },
          { '확인': '5. 검사와 해시', '볼 내용': '검사 배지, 임포트 목록, SHA-256 일치', '근거': 'Hugging Face, llama.cpp' },
        ],
      },
      body2: {
        title: '어떤 형식도, 어떤 검사도 완전한 보장은 아닙니다',
        content: [
          'pickle 파일은 불러올 때 코드를 실행할 수 있습니다. [Hugging Face](https://huggingface.co/docs/hub/security-pickle)는 "dangerous arbitrary code execution attacks"를 경고하며 pickle 검사가 "is not 100% foolproof"라고 밝힙니다. [Safetensors](https://huggingface.co/docs/safetensors/index)는 pickle과 달리 텐서를 안전하게 저장하는 형식입니다.',
          'GGUF 파일은 pickle을 쓰지 않지만, 이를 읽는 프로그램에는 버그가 있었습니다. National Vulnerability Database에는 [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847)(조작된 GGUF 어휘로 인한 버퍼 오버플로, llama.cpp 빌드 b5662에서 수정)과 [CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940)(정수 오버플로, b8146에서 수정)이 올라 있습니다. llama.cpp, Ollama, LM Studio를 최신으로 유지하세요.',
          'Hugging Face의 [악성코드 검사](https://huggingface.co/docs/hub/security-malware)는 "smaller than 2 GB" 파일만 ClamAV로 검사하므로 큰 모델 파일 대부분은 대상 밖입니다. 이런 파일은 배포자를 확인하고 해시를 대조하세요. [llama.cpp 보안 정책](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md)은 내려받은 파일의 해시를 알려진 정상 값과 대조하라고 안내합니다.',
          '로컬 환경 전체 설정은 [로컬 LLM 보안·개인정보 체크리스트](/ko/local-llms/local-llm-security-privacy-checklist)를 참고하세요.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '모델에 도구, 파일, 셸을 연결한다면 샌드박스에서 실행하고 모든 동작에 승인을 요구하세요. llama.cpp 정책은 신뢰할 수 없는 모델을 격리된 환경에서 실행하라고 하며, 악성 모델을 가려내는 확실한 방법은 없다고 밝힙니다.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '무검열 모델 다운로드에 관한 빠른 답변',
        faqs: [
          {
            q: '.safetensors 파일은 항상 안전한가요?',
            a: '아닙니다. Safetensors는 pickle 특유의 코드 실행을 피하지만 배포자나 모델의 동작까지 보증하지는 않습니다. 누가 올렸는지 확인하고 모델 카드를 읽으세요.',
          },
          {
            q: 'Hugging Face는 모든 모델 파일을 검사하나요?',
            a: '아닙니다. 악성코드 검사는 2 GB 미만 파일만 대상이고 pickle 검사도 최선의 노력 수준이라, 큰 GGUF 파일은 배포자와 직접 하는 해시 확인에 기댈 수밖에 없습니다. [GGUF 형식 비교](/ko/prompt-bites/gguf-vs-gptq-vs-awq)를 참고하세요.',
          },
          {
            q: '무검열 모델은 다른 모델보다 다운로드 위험이 더 큰가요?',
            a: '이름 때문은 아닙니다. 파일 확인은 모든 커뮤니티 모델에 똑같고, "uncensored"는 모델이 답하는 방식만 설명합니다. 사용하기 전에 모델 카드를 읽으세요.',
          },
        ],
      },
      relatedReading: {
        title: '관련 가이드',
        items: [
          '[로컬 LLM 보안·개인정보 체크리스트](/ko/local-llms/local-llm-security-privacy-checklist) -- 로컬 환경을 위한 전체 체크리스트',
          '[GGUF vs GPTQ vs AWQ](/ko/prompt-bites/gguf-vs-gptq-vs-awq) -- 주요 모델 형식의 차이',
          '[llama.cpp GGUF 변환 가이드](/ko/prompt-bites/llama-cpp-gguf-conversion-guide) -- GGUF 파일이 만들어지는 방법',
        ],
      },
      sources: {
        title: '출처',
        items: [
          '[Hugging Face: Pickle Scanning](https://huggingface.co/docs/hub/security-pickle) — 코드 실행 위험, 임포트 목록, "not 100% foolproof", 서명된 커밋. 2026년 12월 29일 확인.',
          '[Hugging Face: Malware Scanning](https://huggingface.co/docs/hub/security-malware) — 2 GB 미만 파일의 ClamAV 검사, ok 또는 infected 배지. 2026년 12월 29일 확인.',
          '[Safetensors 문서](https://huggingface.co/docs/safetensors/index) — pickle과 달리 텐서를 안전하게 저장하는 형식. 2026년 12월 29일 확인.',
          '[llama.cpp 보안 정책](https://github.com/ggml-org/llama.cpp/blob/master/SECURITY.md) — 신뢰할 수 없는 모델, 샌드박스, 해시 확인. 2026년 12월 29일 확인.',
          'NVD 항목 [CVE-2025-49847](https://nvd.nist.gov/vuln/detail/CVE-2025-49847)과 [CVE-2026-27940](https://nvd.nist.gov/vuln/detail/CVE-2026-27940). 2026년 12월 29일 NVD API로 확인(게시일 2025년 6월 17일, 2026년 3월 12일).',
          'PromptQuorum은 모델 파일을 테스트하지 않았습니다. 확인 3과 4는 편집부 조언이며 도구 출력이 아닙니다.',
        ],
      },
    },
  },
}
