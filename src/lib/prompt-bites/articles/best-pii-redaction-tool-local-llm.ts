import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-pii-redaction-tool-local-llm-overview-hero-en.webp',
    title: "Best Local PII Redaction Tool or Library for LLMs?",
    seoTitle: "Local PII Redaction Library for LLMs | Prompt Bites",
    metaDescription: "Which local redaction library to use for PII in LLM inputs and outputs, how to detect PII in model output, and where a local LLM fits. No cloud needed.",
    publishDate: '2026-07-15',
    dateModified: '2026-10-17',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Developers redacting personal information from local LLM inputs and outputs',
    affiliateDisclosure: true,
    affiliatePage: true,
    siblingBites: ['best-local-llm-legal-medical-privacy', 'can-local-llm-help-gdpr'],
    is_living_page: false,
    leadAnswerBlock: '<strong>For most local setups, a dedicated named-entity-recognition (NER) based redaction library run as a pre/post-processing step outperforms asking an LLM to redact its own input or output.</strong> Purpose-built redaction tools are trained specifically to detect names, addresses, and identifiers with high recall; an LLM asked to "remove personal information" as a prompt instruction is more prone to missing edge cases than a tool built for exactly that detection task.',
    quickAnswerTop: {
      en: {
        question: 'What is the best local tool for redacting PII from LLM inputs and outputs?',
        answer: 'A dedicated NER-based redaction library, run as a separate pre-processing step before text reaches the LLM (and optionally post-processing after), is more reliable than prompting an LLM to redact PII itself. These tools are purpose-built for entity detection and run entirely locally, with no data leaving your machine.',
        bullets: [
          'Dedicated NER-based redaction tools outperform prompt-based redaction on recall',
          'Run redaction as a separate pipeline step, not as an LLM instruction',
          'Fully local pipelines keep personal data from ever reaching a cloud API',
        ],
        updatedDate: '2026-10',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Purpose-built NER-based redaction tools detect names, addresses, and identifiers more reliably than asking an LLM to redact via a prompt instruction',
          'Structure redaction as a separate pipeline step — redact before the LLM sees sensitive text, not as part of the LLM\'s own task',
          'A fully local pipeline (local redaction tool + local LLM) ensures personal data never leaves your machine at any stage',
          'LLM-based redaction is acceptable as a fallback or secondary check, not as the primary detection method, given its lower recall on edge cases',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'A dedicated NER-based redaction tool run as a pre-processing step is more reliable for local PII redaction than prompting an LLM to redact.' },
          { type: 'plain-terms', text: 'In plain terms: use a tool built specifically to find names and personal details, and run it before the LLM ever sees the text — don\'t just ask the LLM to remove personal information itself.' },
        ],
      },
      whyNotJustPrompt: {
        id: 'why-not-just-prompt',
        title: 'Why Prompting an LLM to Redact Isn\'t Enough on Its Own',
        content: [
          '<strong>An LLM asked to redact personal information via a system prompt instruction is doing entity recognition as a side effect of general text generation — not as its trained specialty.</strong> This shows up as inconsistent recall: it may reliably catch obvious cases like full names and email addresses, but miss less common identifiers — a partial address, an employee ID embedded in a sentence, or a name that appears only once in an unusual context.',
          'Purpose-built NER-based redaction tools are trained specifically on entity-recognition data, and typically detect a wider range of identifier types with more consistent recall across edge cases. Running one as a dedicated pipeline step — separate from whatever the LLM is doing — decouples redaction reliability from prompt engineering, so a change to your LLM prompt can\'t accidentally weaken redaction coverage.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=16GB+VRAM+GPU',
            productName: '16GB VRAM Desktop GPU',
            productCategory: 'gpu',
            priceRange: '$450-500',
            label: 'Check 16GB VRAM GPU pricing on Amazon (for running local NER + LLM pipeline stages together)',
          },
        ],
      },
      pipelinePattern: {
        id: 'pipeline-pattern',
        title: 'A Practical Redaction Pipeline',
        items: [
          '**Step 1 — Redact before the LLM sees the text:** run the NER-based tool on incoming text first, replacing detected entities with placeholders before the LLM ever processes it. This is the strongest guarantee — the LLM literally cannot leak what it never received.',
          '**Step 2 — Optionally re-insert or reference the original values after generation:** if the LLM\'s task requires knowledge of the redacted values (e.g., addressing someone by name in a reply), map placeholders back to real values in a controlled step after the LLM\'s output is generated, outside the model\'s own processing.',
          '**Step 3 — Run a second redaction pass on the LLM\'s output as a safety net:** even with input redaction, an LLM can sometimes generate or infer identifying details on its own. A second redaction pass on the output catches this, treating LLM-based checks as a backstop rather than the primary defense.',
          '**Keep the entire pipeline local:** run the redaction tool, the LLM, and any placeholder-mapping step on the same local infrastructure — the moment any stage calls a cloud API, the local-only guarantee is broken for that stage.',
        ],
      },
      redactionLibraries: {
        id: 'redaction-libraries',
        title: "Local Redaction Libraries to Evaluate",
        content: [
          "<strong>Open-source redaction libraries that run on your own machine are the natural starting point for a local pipeline, because no text is sent to a cloud service.</strong> Three commonly used options take different approaches:",
          "**[Presidio](https://github.com/microsoft/presidio)** combines pattern-based recognizers (regular expressions and checksums) with a configurable NLP engine for names and locations, and includes an anonymizer that replaces detected spans with placeholders.",
          "**[GLiNER](https://github.com/urchade/GLiNER)-based PII models** are named-entity models that accept a list of entity labels and can serve as the detection engine inside a pipeline. Licenses differ between published PII fine-tunes, so check each model card before commercial use.",
          "**[scrubadub](https://github.com/LeapBeyond/scrubadub)** is a Python library with a pluggable pipeline of detectors and post-processors for free text.",
          "Whichever you choose, measure recall on a sample of your own data — including partial addresses and unusual identifiers — before relying on it.",
        ],
      },
      detectInOutput: {
        id: 'detect-pii-in-output',
        title: "How to Detect PII in LLM Output",
        items: [
          "**Scan every response with the same detector used on input:** run it before the output is stored, logged, or shown to a user.",
          "**Compare detected entities against your placeholder map:** a real-looking name or identifier that is not in the mapping you issued was generated or inferred by the model, and should be redacted.",
          "**Log redacted text only:** keep raw prompts and raw responses out of logs, since a log file is a second copy of the personal data.",
          "**Fail closed:** if the scanner errors or times out, withhold the output instead of passing it through unchecked.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I just ask a local LLM to redact PII in its system prompt?',
            a: 'You can, but recall will be inconsistent — it tends to catch obvious identifiers reliably but miss less common ones. Use it as a secondary safety check after a dedicated redaction tool, not as your primary redaction method.',
          },
          {
            q: 'Does redaction slow down a local LLM pipeline noticeably?',
            a: 'A dedicated NER-based redaction step typically runs in a small fraction of the time the LLM itself takes to process a request, so it adds relatively little end-to-end latency compared to the LLM inference step.',
          },
          {
            q: 'What types of personal information can these tools typically detect?',
            a: 'Common categories include names, email addresses, phone numbers, physical addresses, and various ID-number formats. Coverage varies by tool and language — verify a specific tool\'s supported entity types and language coverage against your actual data before relying on it.',
          },
          {
            q: 'Is redaction alone enough for regulatory compliance?',
            a: 'Redaction is one control among several a compliance program typically needs — it reduces exposure but doesn\'t by itself satisfy every requirement around data handling, retention, and processing basis. See our guide on whether local LLMs help with GDPR compliance for the broader picture beyond redaction alone.',
          },
          {
            q: "Which redaction software works without the cloud?",
            a: "Open-source libraries such as Presidio, scrubadub, and GLiNER-based models run on your own hardware. After the one-time download of their dependencies and models, they need no network connection — confirm this by running the pipeline with networking disabled.",
          },
          {
            q: "How do I detect PII in LLM output?",
            a: "Run the same detection tool you use on input over every model response, compare any detected entities with the placeholders you issued, and withhold the output if the scan fails. Treat LLM-based checks as a backstop, not the primary detector.",
          },
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-pii-redaction-tool-local-llm-overview-hero-de.webp',
    title: "Bestes lokales PII-Schwärzungs-Tool oder -Bibliothek für LLMs?",
    seoTitle: "Lokale PII-Schwärzungs-Bibliothek für LLMs | Prompt Bites",
    metaDescription: "Welche lokale Schwärzungs-Bibliothek für PII in LLM-Ein- und -Ausgaben, wie PII in Modellausgaben erkannt wird und wo ein lokales LLM passt. Ohne Cloud.",
    publishDate: '2026-07-15',
    dateModified: '2026-10-17',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Entwickler, die personenbezogene Daten aus lokalen LLM-Ein- und -Ausgaben schwärzen',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-legal-medical-privacy', 'can-local-llm-help-gdpr'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Für die meisten lokalen Setups übertrifft eine dedizierte, auf Named-Entity-Recognition (NER) basierende Schwärzungs-Bibliothek, die als Vor-/Nachverarbeitungsschritt läuft, die Bitte an ein LLM, seine eigene Ein- oder Ausgabe zu schwärzen.</strong> Speziell dafür gebaute Schwärzungs-Tools sind gezielt darauf trainiert, Namen, Adressen und Identifikatoren mit hoher Trefferquote zu erkennen; ein LLM, das per Prompt-Anweisung „personenbezogene Daten entfernen" soll, übersieht eher Randfälle als ein Tool, das genau für diese Erkennungsaufgabe gebaut wurde.',
    quickAnswerTop: {
      de: {
        question: 'Was ist das beste lokale Tool zur Schwärzung von PII aus LLM-Ein- und -Ausgaben?',
        answer: 'Eine dedizierte, auf NER basierende Schwärzungs-Bibliothek, die als separater Vorverarbeitungsschritt läuft, bevor Text das LLM erreicht (und optional als Nachverarbeitung danach), ist zuverlässiger, als ein LLM per Prompt zu bitten, PII selbst zu schwärzen. Diese Tools sind speziell für die Entitätserkennung gebaut und laufen vollständig lokal, ohne dass Daten Ihren Rechner verlassen.',
        bullets: [
          'Dedizierte, auf NER basierende Schwärzungs-Tools übertreffen prompt-basierte Schwärzung bei der Trefferquote',
          'Schwärzung als separaten Pipeline-Schritt strukturieren, nicht als LLM-Anweisung',
          'Vollständig lokale Pipelines verhindern, dass personenbezogene Daten je eine Cloud-API erreichen',
        ],
        updatedDate: '2026-10',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Speziell gebaute, auf NER basierende Schwärzungs-Tools erkennen Namen, Adressen und Identifikatoren zuverlässiger als die Bitte an ein LLM, per Prompt-Anweisung zu schwärzen',
          'Schwärzung als separaten Pipeline-Schritt strukturieren — schwärzen, bevor das LLM sensiblen Text sieht, nicht als Teil der eigentlichen LLM-Aufgabe',
          'Eine vollständig lokale Pipeline (lokales Schwärzungs-Tool + lokales LLM) stellt sicher, dass personenbezogene Daten Ihren Rechner in keiner Phase verlassen',
          'LLM-basierte Schwärzung ist als Rückfalllösung oder sekundäre Prüfung akzeptabel, nicht als primäre Erkennungsmethode, angesichts ihrer geringeren Trefferquote bei Randfällen',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ein dediziertes, auf NER basierendes Schwärzungs-Tool, das als Vorverarbeitungsschritt läuft, ist für lokale PII-Schwärzung zuverlässiger als ein LLM per Prompt zu bitten.' },
          { type: 'plain-terms', text: 'Einfach gesagt: Nutzen Sie ein Tool, das speziell dafür gebaut ist, Namen und persönliche Details zu finden, und lassen Sie es laufen, bevor das LLM den Text überhaupt sieht — bitten Sie das LLM nicht einfach selbst, personenbezogene Daten zu entfernen.' },
        ],
      },
      whyNotJustPrompt: {
        id: 'why-not-just-prompt',
        title: 'Warum ein LLM per Prompt zu bitten, allein nicht ausreicht',
        content: [
          '<strong>Ein LLM, das per System-Prompt-Anweisung personenbezogene Daten schwärzen soll, betreibt Entitätserkennung als Nebeneffekt der allgemeinen Textgenerierung — nicht als trainierte Spezialität.</strong> Das zeigt sich in einer uneinheitlichen Trefferquote: Offensichtliche Fälle wie vollständige Namen und E-Mail-Adressen werden meist zuverlässig erkannt, aber weniger häufige Identifikatoren übersehen — eine teilweise Adresse, eine in einen Satz eingebettete Mitarbeiter-ID oder ein Name, der nur einmal in einem ungewöhnlichen Kontext auftaucht.',
          'Speziell gebaute, auf NER basierende Schwärzungs-Tools sind gezielt auf Entitätserkennungs-Daten trainiert und erkennen typischerweise ein breiteres Spektrum an Identifikator-Typen mit konsistenterer Trefferquote über Randfälle hinweg. Ein solches Tool als dedizierten Pipeline-Schritt laufen zu lassen — getrennt von dem, was das LLM tut — entkoppelt die Zuverlässigkeit der Schwärzung vom Prompt-Engineering, sodass eine Änderung an Ihrem LLM-Prompt die Schwärzungsabdeckung nicht versehentlich schwächen kann.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=16GB+VRAM+GPU',
            productName: '16GB VRAM Desktop GPU',
            productCategory: 'gpu',
            priceRange: '$450-500',
            label: 'GPU-Preise mit 16 GB VRAM auf Amazon.de prüfen (für den gemeinsamen Betrieb lokaler NER- und LLM-Pipeline-Stufen)',
          },
        ],
      },
      pipelinePattern: {
        id: 'pipeline-pattern',
        title: 'Eine praktische Schwärzungs-Pipeline',
        items: [
          '**Schritt 1 — Vor dem LLM schwärzen:** Lassen Sie das NER-basierte Tool zuerst über eingehenden Text laufen und ersetzen Sie erkannte Entitäten durch Platzhalter, bevor das LLM den Text überhaupt verarbeitet. Das ist die stärkste Garantie — das LLM kann buchstäblich nicht leaken, was es nie erhalten hat.',
          '**Schritt 2 — Ursprüngliche Werte nach der Generierung optional wieder einsetzen oder referenzieren:** Wenn die Aufgabe des LLM Kenntnis der geschwärzten Werte erfordert (z. B. jemanden in einer Antwort namentlich anzusprechen), ordnen Sie Platzhalter in einem kontrollierten Schritt nach der Ausgabe des LLM wieder echten Werten zu — außerhalb der eigentlichen Verarbeitung des Modells.',
          '**Schritt 3 — Einen zweiten Schwärzungsdurchgang auf die LLM-Ausgabe als Sicherheitsnetz anwenden:** Selbst mit Eingabe-Schwärzung kann ein LLM gelegentlich identifizierende Details selbst generieren oder ableiten. Ein zweiter Schwärzungsdurchgang auf der Ausgabe fängt das ab und behandelt LLM-basierte Prüfungen als Rückfallebene, nicht als primäre Verteidigung.',
          '**Die gesamte Pipeline lokal halten:** Betreiben Sie das Schwärzungs-Tool, das LLM und jeden Platzhalter-Zuordnungsschritt auf derselben lokalen Infrastruktur — sobald eine Stufe eine Cloud-API aufruft, ist die Nur-lokal-Garantie für diese Stufe gebrochen.',
        ],
      },
      redactionLibraries: {
        id: 'redaction-libraries',
        title: "Lokale Schwärzungs-Bibliotheken zum Prüfen",
        content: [
          "<strong>Open-Source-Schwärzungs-Bibliotheken, die auf dem eigenen Rechner laufen, sind der natürliche Ausgangspunkt für eine lokale Pipeline, weil kein Text an einen Cloud-Dienst gesendet wird.</strong> Drei häufig genutzte Optionen verfolgen unterschiedliche Ansätze:",
          "**[Presidio](https://github.com/microsoft/presidio)** kombiniert musterbasierte Erkenner (reguläre Ausdrücke und Prüfsummen) mit einer konfigurierbaren NLP-Engine für Namen und Orte und enthält einen Anonymisierer, der erkannte Textstellen durch Platzhalter ersetzt.",
          "**[GLiNER](https://github.com/urchade/GLiNER)-basierte PII-Modelle** sind Entitätserkennungs-Modelle, die eine Liste von Entitätsbezeichnungen akzeptieren und in einer Pipeline als Erkennungs-Engine dienen können. Die Lizenzen veröffentlichter PII-Feintunings unterscheiden sich, prüfen Sie daher die jeweilige Model Card vor kommerzieller Nutzung.",
          "**[scrubadub](https://github.com/LeapBeyond/scrubadub)** ist eine Python-Bibliothek mit einer erweiterbaren Pipeline aus Detektoren und Nachbearbeitern für Freitext.",
          "Messen Sie unabhängig von Ihrer Wahl die Trefferquote an einer Stichprobe Ihrer eigenen Daten — einschließlich teilweiser Adressen und ungewöhnlicher Identifikatoren —, bevor Sie sich darauf verlassen.",
        ],
      },
      detectInOutput: {
        id: 'detect-pii-in-output',
        title: "So erkennen Sie PII in LLM-Ausgaben",
        items: [
          "**Jede Antwort mit demselben Detektor prüfen wie die Eingabe:** vor dem Speichern, Protokollieren oder Anzeigen der Ausgabe.",
          "**Erkannte Entitäten mit Ihrer Platzhalter-Zuordnung abgleichen:** Ein echt wirkender Name oder Identifikator, der nicht in Ihrer Zuordnung steht, wurde vom Modell erzeugt oder abgeleitet und sollte geschwärzt werden.",
          "**Nur geschwärzten Text protokollieren:** Rohe Prompts und Antworten gehören nicht in Logs, denn eine Logdatei ist eine zweite Kopie der personenbezogenen Daten.",
          "**Im Fehlerfall sperren:** Wenn der Scanner einen Fehler meldet oder in ein Timeout läuft, die Ausgabe zurückhalten, statt sie ungeprüft durchzureichen.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann ich ein lokales LLM nicht einfach per System-Prompt bitten, PII zu schwärzen?',
            a: 'Das können Sie, aber die Trefferquote wird uneinheitlich sein — offensichtliche Identifikatoren werden meist zuverlässig erkannt, weniger häufige aber übersehen. Nutzen Sie es als sekundäre Sicherheitsprüfung nach einem dedizierten Schwärzungs-Tool, nicht als primäre Schwärzungsmethode.',
          },
          {
            q: 'Verlangsamt Schwärzung eine lokale LLM-Pipeline spürbar?',
            a: 'Ein dedizierter, auf NER basierender Schwärzungsschritt läuft typischerweise in einem kleinen Bruchteil der Zeit, die das LLM selbst zur Verarbeitung einer Anfrage benötigt, sodass er im Vergleich zum LLM-Inferenzschritt relativ wenig zusätzliche Ende-zu-Ende-Latenz hinzufügt.',
          },
          {
            q: 'Welche Arten personenbezogener Daten können diese Tools typischerweise erkennen?',
            a: 'Zu den gängigen Kategorien gehören Namen, E-Mail-Adressen, Telefonnummern, physische Adressen und verschiedene ID-Nummernformate. Die Abdeckung variiert je nach Tool und Sprache — prüfen Sie die unterstützten Entitätstypen und die Sprachabdeckung eines bestimmten Tools anhand Ihrer tatsächlichen Daten, bevor Sie sich darauf verlassen.',
          },
          {
            q: 'Reicht Schwärzung allein für die regulatorische Compliance aus?',
            a: 'Schwärzung ist eine von mehreren Kontrollen, die ein Compliance-Programm typischerweise benötigt — sie reduziert die Exposition, erfüllt aber nicht allein jede Anforderung rund um Datenverarbeitung, Aufbewahrung und Verarbeitungsgrundlage. Unser Leitfaden dazu, ob lokale LLMs bei der DSGVO-Konformität helfen, gibt einen breiteren Überblick über die Schwärzung hinaus.',
          },
          {
            q: "Welche Schwärzungs-Software funktioniert ohne Cloud?",
            a: "Open-Source-Bibliotheken wie Presidio, scrubadub und GLiNER-basierte Modelle laufen auf Ihrer eigenen Hardware. Nach dem einmaligen Download ihrer Abhängigkeiten und Modelle benötigen sie keine Netzwerkverbindung — prüfen Sie das, indem Sie die Pipeline bei deaktiviertem Netzwerk ausführen.",
          },
          {
            q: "Wie erkenne ich PII in LLM-Ausgaben?",
            a: "Lassen Sie dasselbe Erkennungs-Tool wie bei der Eingabe über jede Modellantwort laufen, gleichen Sie erkannte Entitäten mit den ausgegebenen Platzhaltern ab und halten Sie die Ausgabe zurück, wenn der Scan fehlschlägt. Behandeln Sie LLM-basierte Prüfungen als Rückfallebene, nicht als primären Detektor.",
          },
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-pii-redaction-tool-local-llm-overview-hero-fr.webp',
    title: "Meilleur outil ou bibliothèque locale d'anonymisation des PII pour les LLM ?",
    seoTitle: "Bibliothèque locale d'anonymisation PII | Prompt Bites",
    metaDescription: "Quelle bibliothèque locale d'anonymisation pour les PII dans les entrées et sorties LLM, comment détecter les PII dans la sortie d'un modèle, et où placer un LLM local. Sans cloud.",
    publishDate: '2026-07-15',
    dateModified: '2026-10-17',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: "Développeurs anonymisant des informations personnelles dans les entrées et sorties de LLM locaux",
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-legal-medical-privacy', 'can-local-llm-help-gdpr'],
    is_living_page: false,
    leadAnswerBlock: "<strong>Pour la plupart des configurations locales, une bibliothèque d'anonymisation dédiée basée sur la reconnaissance d'entités nommées (NER), exécutée comme étape de pré/post-traitement, surpasse le fait de demander à un LLM d'anonymiser sa propre entrée ou sortie.</strong> Les outils d'anonymisation conçus spécifiquement pour cela sont entraînés à détecter noms, adresses et identifiants avec un rappel élevé ; un LLM à qui l'on demande, via une instruction de prompt, de « supprimer les informations personnelles » a davantage tendance à manquer des cas limites qu'un outil conçu précisément pour cette tâche de détection.",
    quickAnswerTop: {
      fr: {
        question: "Quel est le meilleur outil local pour anonymiser les PII dans les entrées et sorties LLM ?",
        answer: "Une bibliothèque d'anonymisation dédiée basée sur NER, exécutée comme étape de pré-traitement séparée avant que le texte n'atteigne le LLM (et éventuellement en post-traitement ensuite), est plus fiable que de demander à un LLM d'anonymiser les PII lui-même. Ces outils sont conçus spécifiquement pour la détection d'entités et fonctionnent entièrement en local, sans qu'aucune donnée ne quitte votre machine.",
        bullets: [
          "Les outils d'anonymisation dédiés basés sur NER surpassent l'anonymisation par prompt en matière de rappel",
          "Structurez l'anonymisation comme une étape de pipeline distincte, pas comme une instruction pour le LLM",
          "Les pipelines entièrement locaux évitent que des données personnelles n'atteignent jamais une API cloud",
        ],
        updatedDate: '2026-10',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "Les outils d'anonymisation dédiés basés sur NER détectent noms, adresses et identifiants de façon plus fiable que de demander à un LLM d'anonymiser via une instruction de prompt",
          "Structurez l'anonymisation comme une étape de pipeline distincte — anonymisez avant que le LLM ne voie le texte sensible, pas dans le cadre de la tâche du LLM lui-même",
          "Un pipeline entièrement local (outil d'anonymisation local + LLM local) garantit que les données personnelles ne quittent jamais votre machine, à aucune étape",
          "L'anonymisation basée sur un LLM est acceptable comme filet de sécurité ou vérification secondaire, pas comme méthode de détection principale, étant donné son rappel plus faible sur les cas limites",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "Un outil d'anonymisation dédié basé sur NER, exécuté comme étape de pré-traitement, est plus fiable pour l'anonymisation locale des PII que de demander à un LLM d'anonymiser." },
          { type: 'plain-terms', text: "En clair : utilisez un outil conçu spécifiquement pour repérer les noms et les détails personnels, et exécutez-le avant même que le LLM ne voie le texte — ne demandez pas simplement au LLM de supprimer lui-même les informations personnelles." },
        ],
      },
      whyNotJustPrompt: {
        id: 'why-not-just-prompt',
        title: "Pourquoi demander à un LLM d'anonymiser ne suffit pas à lui seul",
        content: [
          "<strong>Un LLM à qui l'on demande, via une instruction de system prompt, d'anonymiser des informations personnelles fait de la reconnaissance d'entités comme effet secondaire de la génération de texte générale — pas comme sa spécialité entraînée.</strong> Cela se traduit par un rappel incohérent : il peut repérer de manière fiable des cas évidents comme des noms complets et des adresses e-mail, mais manquer des identifiants moins courants — une adresse partielle, un identifiant employé intégré dans une phrase, ou un nom qui n'apparaît qu'une fois dans un contexte inhabituel.",
          "Les outils d'anonymisation dédiés basés sur NER sont entraînés spécifiquement sur des données de reconnaissance d'entités, et détectent généralement un éventail plus large de types d'identifiants avec un rappel plus cohérent sur les cas limites. Exécuter un tel outil comme étape de pipeline dédiée — séparée de ce que fait le LLM — découple la fiabilité de l'anonymisation du prompt engineering, de sorte qu'une modification de votre prompt LLM ne peut pas affaiblir accidentellement la couverture d'anonymisation.",
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=GPU+16+Go+VRAM',
            productName: 'GPU de bureau 16 Go VRAM',
            productCategory: 'gpu',
            priceRange: '$450-500',
            label: "Voir les prix des GPU 16 Go VRAM sur Amazon.fr (pour exécuter ensemble les étapes du pipeline NER local + LLM)",
          },
        ],
      },
      pipelinePattern: {
        id: 'pipeline-pattern',
        title: "Un pipeline d'anonymisation pratique",
        items: [
          "**Étape 1 — Anonymiser avant que le LLM ne voie le texte :** exécutez d'abord l'outil basé sur NER sur le texte entrant, en remplaçant les entités détectées par des espaces réservés avant que le LLM ne le traite. C'est la garantie la plus forte — le LLM ne peut littéralement pas divulguer ce qu'il n'a jamais reçu.",
          "**Étape 2 — Réinsérer ou référencer optionnellement les valeurs d'origine après la génération :** si la tâche du LLM nécessite de connaître les valeurs anonymisées (par exemple, s'adresser à quelqu'un par son nom dans une réponse), remappez les espaces réservés vers les valeurs réelles lors d'une étape contrôlée après la génération de la sortie du LLM, en dehors du traitement propre au modèle.",
          "**Étape 3 — Exécuter une seconde passe d'anonymisation sur la sortie du LLM comme filet de sécurité :** même avec l'anonymisation en entrée, un LLM peut parfois générer ou déduire lui-même des détails identifiants. Une seconde passe d'anonymisation sur la sortie rattrape cela, en traitant les vérifications basées sur le LLM comme un filet de secours plutôt que comme défense principale.",
          "**Gardez l'ensemble du pipeline en local :** exécutez l'outil d'anonymisation, le LLM et toute étape de remappage des espaces réservés sur la même infrastructure locale — dès qu'une étape appelle une API cloud, la garantie « tout local » est rompue pour cette étape.",
        ],
      },
      redactionLibraries: {
        id: 'redaction-libraries',
        title: "Bibliothèques locales d'anonymisation à évaluer",
        content: [
          "<strong>Les bibliothèques d'anonymisation open source qui s'exécutent sur votre propre machine sont le point de départ naturel d'un pipeline local, car aucun texte n'est envoyé à un service cloud.</strong> Trois options courantes adoptent des approches différentes :",
          "**[Presidio](https://github.com/microsoft/presidio)** associe des détecteurs à base de motifs (expressions régulières et sommes de contrôle) à un moteur NLP configurable pour les noms et les lieux, et inclut un anonymiseur qui remplace les passages détectés par des espaces réservés.",
          "**Les modèles PII basés sur [GLiNER](https://github.com/urchade/GLiNER)** sont des modèles de reconnaissance d'entités qui acceptent une liste d'étiquettes et peuvent servir de moteur de détection dans un pipeline. Les licences varient d'un fine-tuning PII publié à l'autre : vérifiez la fiche de chaque modèle avant tout usage commercial.",
          "**[scrubadub](https://github.com/LeapBeyond/scrubadub)** est une bibliothèque Python dotée d'un pipeline modulaire de détecteurs et de post-processeurs pour le texte libre.",
          "Quel que soit votre choix, mesurez le rappel sur un échantillon de vos propres données — y compris adresses partielles et identifiants inhabituels — avant de vous y fier.",
        ],
      },
      detectInOutput: {
        id: 'detect-pii-in-output',
        title: "Comment détecter les PII dans la sortie d'un LLM",
        items: [
          "**Analysez chaque réponse avec le même détecteur que pour l'entrée :** avant de la stocker, de la journaliser ou de l'afficher.",
          "**Comparez les entités détectées à votre table d'espaces réservés :** un nom ou identifiant d'apparence réelle absent de la table a été généré ou déduit par le modèle et doit être anonymisé.",
          "**Ne journalisez que du texte anonymisé :** gardez les prompts et réponses bruts hors des journaux, car un fichier de log est une seconde copie des données personnelles.",
          "**Échouez en mode fermé :** si l'analyseur plante ou expire, retenez la sortie au lieu de la laisser passer sans contrôle.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: "Puis-je simplement demander à un LLM local d'anonymiser les PII via son system prompt ?",
            a: "Vous le pouvez, mais le rappel sera incohérent — il a tendance à repérer les identifiants évidents de façon fiable mais à manquer les moins courants. Utilisez-le comme vérification de sécurité secondaire après un outil d'anonymisation dédié, pas comme méthode d'anonymisation principale.",
          },
          {
            q: "L'anonymisation ralentit-elle sensiblement un pipeline LLM local ?",
            a: "Une étape d'anonymisation dédiée basée sur NER s'exécute généralement en une petite fraction du temps que le LLM lui-même met à traiter une requête, elle ajoute donc relativement peu de latence de bout en bout comparée à l'étape d'inférence du LLM.",
          },
          {
            q: "Quels types d'informations personnelles ces outils peuvent-ils généralement détecter ?",
            a: "Les catégories courantes incluent les noms, adresses e-mail, numéros de téléphone, adresses physiques et divers formats de numéros d'identification. La couverture varie selon l'outil et la langue — vérifiez les types d'entités pris en charge et la couverture linguistique d'un outil donné par rapport à vos données réelles avant de vous y fier.",
          },
          {
            q: "L'anonymisation seule suffit-elle pour la conformité réglementaire ?",
            a: "L'anonymisation est l'un des contrôles parmi plusieurs qu'un programme de conformité nécessite généralement — elle réduit l'exposition mais ne satisfait pas à elle seule toutes les exigences liées au traitement, à la conservation et à la base légale des données. Consultez notre guide sur la question de savoir si les LLM locaux aident à la conformité RGPD pour une vue d'ensemble au-delà de la seule anonymisation.",
          },
          {
            q: "Quel logiciel d'anonymisation fonctionne sans cloud ?",
            a: "Des bibliothèques open source comme Presidio, scrubadub et les modèles basés sur GLiNER s'exécutent sur votre propre matériel. Après le téléchargement initial de leurs dépendances et modèles, elles n'exigent aucune connexion réseau — vérifiez-le en exécutant le pipeline avec le réseau désactivé.",
          },
          {
            q: "Comment détecter les PII dans la sortie d'un LLM ?",
            a: "Appliquez à chaque réponse du modèle le même outil de détection que pour l'entrée, comparez les entités détectées aux espaces réservés émis, et retenez la sortie si l'analyse échoue. Considérez les contrôles par LLM comme un filet de sécurité, pas comme le détecteur principal.",
          },
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-pii-redaction-tool-local-llm-overview-hero-ja.webp',
    title: "LLM向けのローカルPIIマスキングツール／ライブラリのおすすめは？",
    seoTitle: "LLM向けローカルPIIマスキングライブラリ | Prompt Bites",
    metaDescription: "LLMの入出力のPIIに使うローカルのマスキングライブラリの選び方、モデル出力でPIIを検出する方法、ローカルLLMの位置づけを解説。クラウド不要。",
    publishDate: '2026-07-15',
    dateModified: '2026-10-17',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'ローカルLLMの入出力から個人情報をマスキングする開発者',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-legal-medical-privacy', 'can-local-llm-help-gdpr'],
    is_living_page: false,
    leadAnswerBlock: '<strong>ほとんどのローカル環境では、前処理・後処理のステップとして動作する専用の固有表現認識（NER）ベースのマスキングライブラリのほうが、LLM自身に入力や出力のマスキングを依頼するより優れています。</strong>専用に作られたマスキングツールは、名前・住所・識別子を高い再現率で検出するよう訓練されています。「個人情報を削除して」というプロンプト指示だけをLLMに与えた場合、まさにその検出タスクのために作られたツールよりもエッジケースを見逃しやすくなります。',
    quickAnswerTop: {
      ja: {
        question: 'LLMの入出力からPIIをマスキングするのに最適なローカルツールは？',
        answer: 'テキストがLLMに渡る前の独立した前処理ステップとして動作する専用のNERベースのマスキングライブラリ（オプションで後処理も併用）は、LLM自身にPIIのマスキングをプロンプトで依頼するより信頼できます。これらのツールはエンティティ検出のために専用設計されており、完全にローカルで動作するため、データが端末の外に出ることはありません。',
        bullets: [
          '専用のNERベースのマスキングツールは、プロンプトベースのマスキングより再現率で上回る',
          'マスキングはLLMへの指示ではなく、独立したパイプラインのステップとして構成する',
          '完全にローカルなパイプラインなら、個人データがクラウドAPIに届くことは一切ない',
        ],
        updatedDate: '2026-10',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '専用に作られたNERベースのマスキングツールは、プロンプト指示でLLMにマスキングを依頼するより、名前・住所・識別子を確実に検出する',
          'マスキングは独立したパイプラインのステップとして構成する — LLMが機微なテキストを見る前にマスキングし、LLM自身のタスクの一部にはしない',
          '完全にローカルなパイプライン（ローカルのマスキングツール＋ローカルLLM）は、どの段階でも個人データが端末の外に出ないことを保証する',
          'LLMベースのマスキングは、エッジケースでの再現率が低いことを踏まえ、主たる検出手段ではなくフォールバックや二次チェックとして許容される',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '前処理ステップとして動作する専用のNERベースのマスキングツールは、LLMにマスキングをプロンプトで依頼するより、ローカルのPIIマスキングにおいて信頼性が高い。' },
          { type: 'plain-terms', text: '簡単に言うと、名前や個人情報を見つけるために作られた専用ツールを使い、LLMがテキストを見る前にそれを実行する — LLM自身に個人情報を削除させるだけでは不十分ということです。' },
        ],
      },
      whyNotJustPrompt: {
        id: 'why-not-just-prompt',
        title: 'LLMにマスキングを依頼するだけでは不十分な理由',
        content: [
          '<strong>システムプロンプトの指示で個人情報のマスキングを依頼されたLLMは、一般的なテキスト生成の副産物としてエンティティ認識を行っているのであって、訓練された専門タスクとして行っているわけではありません。</strong>これは再現率のばらつきとして表れます — フルネームやメールアドレスのような明白なケースは確実に捉える一方、部分的な住所、文中に埋め込まれた社員ID、不自然な文脈で一度だけ登場する名前など、あまり一般的でない識別子は見逃しやすくなります。',
          '専用に作られたNERベースのマスキングツールは、エンティティ認識用のデータで特別に訓練されており、通常はより幅広い種類の識別子を、エッジケースを含めてより一貫した再現率で検出します。これをLLMが行っていることとは切り離した専用のパイプラインステップとして実行することで、マスキングの信頼性がプロンプトエンジニアリングから切り離され、LLMプロンプトへの変更が意図せずマスキングの網羅性を弱めることを防げます。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=16GB+VRAM+GPU',
            productName: '16GB VRAM デスクトップGPU',
            productCategory: 'gpu',
            priceRange: '$450-500',
            label: 'Amazon.co.jpで16GB VRAM GPUの価格を確認（ローカルNER＋LLMパイプラインの各段階を一緒に動かす場合向け）',
          },
        ],
      },
      pipelinePattern: {
        id: 'pipeline-pattern',
        title: '実用的なマスキングパイプライン',
        items: [
          '**ステップ1 — LLMがテキストを見る前にマスキングする：**受信テキストにまずNERベースのツールを実行し、検出したエンティティをLLMが処理する前にプレースホルダーに置き換えます。これが最も強力な保証です — LLMは受け取っていないものを漏らしようがありません。',
          '**ステップ2 — 生成後、必要に応じて元の値を再挿入・参照する：**LLMのタスクがマスキングされた値の知識を必要とする場合（例：返信で相手を名前で呼びかけるなど）、LLMの出力が生成された後、モデル自体の処理の外側で、管理されたステップとしてプレースホルダーを実際の値に戻します。',
          '**ステップ3 — セーフティネットとしてLLM出力への二次マスキングを実行する：**入力側でマスキングしていても、LLMが自ら識別情報を生成・推測してしまうことがあります。出力への二次マスキングでこれを捉え、LLMベースのチェックを主たる防御ではなく最後の砦として扱います。',
          '**パイプライン全体をローカルに保つ：**マスキングツール、LLM、プレースホルダーの対応付けステップをすべて同じローカルインフラ上で実行します — いずれかの段階がクラウドAPIを呼び出した瞬間、その段階における「完全ローカル」の保証は失われます。',
        ],
      },
      redactionLibraries: {
        id: 'redaction-libraries',
        title: "検討したいローカルのマスキングライブラリ",
        content: [
          "<strong>自分のマシン上で動作するオープンソースのマスキングライブラリは、テキストをクラウドサービスに送らずに済むため、ローカルパイプラインの出発点として自然な選択肢です。</strong>よく使われる3つの選択肢は、アプローチが異なります。",
          "**[Presidio](https://github.com/microsoft/presidio)** は、パターンベースの検出器（正規表現とチェックサム）と、名前や場所向けに設定可能なNLPエンジンを組み合わせ、検出した箇所をプレースホルダーに置き換えるアノニマイザーも備えています。",
          "**[GLiNER](https://github.com/urchade/GLiNER)ベースのPIIモデル** は、エンティティラベルのリストを受け取る固有表現認識モデルで、パイプライン内の検出エンジンとして使えます。公開されているPIIファインチューニングモデルはライセンスが異なるため、商用利用の前に各モデルカードを確認してください。",
          "**[scrubadub](https://github.com/LeapBeyond/scrubadub)** は、自由記述テキスト向けに検出器と後処理器を差し替え可能なパイプラインとして組み合わせられるPythonライブラリです。",
          "どれを選ぶ場合でも、頼る前に、部分的な住所や珍しい識別子を含む自社データのサンプルで再現率を測定してください。",
        ],
      },
      detectInOutput: {
        id: 'detect-pii-in-output',
        title: "LLMの出力でPIIを検出する方法",
        items: [
          "**入力と同じ検出器ですべての応答をスキャンする：**出力を保存・ログ記録・表示する前に実行します。",
          "**検出したエンティティをプレースホルダー対応表と照合する：**対応表にない実在しそうな名前や識別子は、モデルが生成または推測したものなので、マスキングすべきです。",
          "**ログにはマスキング済みのテキストだけを残す：**ログファイルは個人データの二つ目のコピーになるため、生のプロンプトや応答は記録しないでください。",
          "**失敗時は出力を止める：**スキャナーがエラーやタイムアウトになった場合は、未チェックのまま通さず、出力を保留します。",
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ローカルLLMにシステムプロンプトでPIIのマスキングを頼むだけでよいですか？',
            a: '頼むこと自体は可能ですが、再現率にばらつきが出ます — 明白な識別子は確実に捉える一方、あまり一般的でないものは見逃しがちです。専用のマスキングツールの後段で二次的な安全確認として使うべきで、主たるマスキング手段にはしないでください。',
          },
          {
            q: 'マスキングはローカルLLMパイプラインを目に見えて遅くしますか？',
            a: '専用のNERベースのマスキングステップは、通常LLM自体がリクエストを処理する時間のごく一部で完了するため、LLMの推論ステップと比べて追加されるエンドツーエンドの遅延は比較的小さくなります。',
          },
          {
            q: 'これらのツールは通常どのような種類の個人情報を検出できますか？',
            a: '一般的なカテゴリには、氏名、メールアドレス、電話番号、住所、各種ID番号の形式などが含まれます。カバー範囲はツールと言語によって異なります — 依存する前に、対象ツールがサポートするエンティティの種類と言語カバー範囲を実際のデータで確認してください。',
          },
          {
            q: 'マスキングだけで規制上のコンプライアンスを満たせますか？',
            a: 'マスキングは、コンプライアンスプログラムが通常必要とする複数の管理策のうちの一つです — 露出は減らせますが、データの取り扱い・保持・処理根拠に関するすべての要件を単独で満たすわけではありません。マスキングを超えた全体像については、ローカルLLMがGDPR対応に役立つかどうかを解説した当サイトのガイドをご覧ください。',
          },
          {
            q: "クラウドを使わずに動くマスキングソフトは？",
            a: "Presidio、scrubadub、GLiNERベースのモデルなどのオープンソースライブラリは、自分のハードウェア上で動作します。依存関係とモデルを一度ダウンロードした後はネットワーク接続が不要です。ネットワークを無効にしてパイプラインを実行して確認してください。",
          },
          {
            q: "LLMの出力でPIIを検出するには？",
            a: "入力に使うのと同じ検出ツールをすべてのモデル応答に実行し、検出されたエンティティを発行したプレースホルダーと照合し、スキャンに失敗したら出力を保留します。LLMベースのチェックは主たる検出器ではなく、最後の砦として扱ってください。",
          },
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-pii-redaction-tool-local-llm-overview-hero-zh.webp',
    title: "适用于LLM的最佳本地PII脱敏工具或库是什么？",
    seoTitle: "适用于LLM的本地PII脱敏库 | Prompt Bites",
    metaDescription: "LLM输入输出中的PII应选哪个本地脱敏库、如何检测模型输出中的PII，以及本地LLM的定位。无需云端。",
    publishDate: '2026-07-15',
    dateModified: '2026-10-17',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '需要对本地LLM输入输出中的个人信息进行脱敏的开发者',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-legal-medical-privacy', 'can-local-llm-help-gdpr'],
    is_living_page: false,
    leadAnswerBlock: '<strong>对大多数本地部署来说，作为前置/后置处理步骤运行的专用命名实体识别（NER）脱敏库，效果优于让LLM自行脱敏输入或输出。</strong>专用脱敏工具经过专门训练，能以较高的召回率检测姓名、地址和标识信息；而仅通过提示词指示LLM"移除个人信息"，比起专门为该检测任务打造的工具，更容易遗漏边缘情况。',
    quickAnswerTop: {
      zh: {
        question: '对LLM输入输出进行PII脱敏，最好的本地工具是什么？',
        answer: '在文本到达LLM之前作为独立前置处理步骤运行的专用NER脱敏库（可选再配合后置处理），比让LLM自行脱敏PII更可靠。这些工具专为实体检测而设计，完全在本地运行，数据不会离开你的设备。',
        bullets: [
          '专用NER脱敏工具在召回率上优于基于提示词的脱敏',
          '把脱敏当作独立的流水线步骤，而不是LLM指令的一部分',
          '完全本地化的流水线能确保个人数据永远不会到达云端API',
        ],
        updatedDate: '2026-10',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '专用NER脱敏工具检测姓名、地址和标识信息的可靠性，高于通过提示词指示LLM进行脱敏',
          '把脱敏构建为独立的流水线步骤——在LLM看到敏感文本之前先脱敏，而不是作为LLM自身任务的一部分',
          '完全本地化的流水线（本地脱敏工具+本地LLM）能确保个人数据在任何阶段都不会离开你的设备',
          '基于LLM的脱敏可以作为后备或二次检查，但不适合作为主要检测方式，因为它在边缘情况上的召回率较低',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '作为前置处理步骤运行的专用NER脱敏工具，比让LLM自行脱敏更适合用于本地PII脱敏。' },
          { type: 'plain-terms', text: '简单来说：使用一个专门用来查找姓名和个人信息的工具，在LLM看到文本之前先运行它——不要只是让LLM自己去删除个人信息。' },
        ],
      },
      whyNotJustPrompt: {
        id: 'why-not-just-prompt',
        title: '为什么单靠提示词让LLM脱敏是不够的',
        content: [
          '<strong>当LLM通过系统提示词指令来脱敏个人信息时，实体识别只是通用文本生成的一个附带效果，而不是它经过专门训练的强项。</strong>这体现为召回率的不稳定：它也许能可靠地捕获完整姓名、邮箱地址这类明显情形，但会遗漏不太常见的标识信息——比如部分地址、嵌在句子中的员工编号，或只在不寻常语境中出现过一次的姓名。',
          '专用的NER脱敏工具是专门基于实体识别数据训练的，通常能检测更广泛的标识类型，在各种边缘情况下的召回率也更稳定。将其作为独立的流水线步骤运行——与LLM本身在做的事情分开——能让脱敏的可靠性与提示词工程解耦，这样对LLM提示词的修改就不会意外削弱脱敏的覆盖范围。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=16GB+VRAM+GPU',
            productName: '16GB VRAM 桌面GPU',
            productCategory: 'gpu',
            priceRange: '$450-500',
            label: '在Amazon查看16GB VRAM GPU价格（用于同时运行本地NER与LLM流水线各阶段）',
          },
        ],
      },
      pipelinePattern: {
        id: 'pipeline-pattern',
        title: '一个实用的脱敏流水线',
        items: [
          '**第1步——在LLM看到文本之前先脱敏：**先对传入文本运行基于NER的工具，在LLM处理之前，将检测到的实体替换为占位符。这是最强的保证——LLM根本不可能泄露它从未接收过的内容。',
          '**第2步——生成后可选地重新插入或引用原始值：**如果LLM的任务需要知道被脱敏的值（例如在回复中按姓名称呼某人），可以在LLM输出生成之后、模型自身处理流程之外，通过一个受控步骤把占位符映射回真实值。',
          '**第3步——对LLM输出运行第二轮脱敏作为安全网：**即使输入端已经脱敏，LLM有时仍可能自行生成或推断出可识别的信息。对输出再做一轮脱敏可以捕捉这种情况，把基于LLM的检查当作最后一道防线，而不是主要防御手段。',
          '**让整个流水线保持本地化：**将脱敏工具、LLM以及任何占位符映射步骤都运行在同一套本地基础设施上——一旦有任何环节调用了云端API，该环节的"纯本地"保证就被打破了。',
        ],
      },
      redactionLibraries: {
        id: 'redaction-libraries',
        title: "值得评估的本地脱敏库",
        content: [
          "<strong>在自己机器上运行的开源脱敏库是本地流水线的自然起点，因为不会有任何文本发送到云服务。</strong>三种常用选择采用不同的方法：",
          "**[Presidio](https://github.com/microsoft/presidio)** 将基于模式的识别器（正则表达式和校验和）与针对姓名和地点的可配置NLP引擎结合，并提供将检测到的片段替换为占位符的匿名化器。",
          "**基于[GLiNER](https://github.com/urchade/GLiNER)的PII模型** 是接受实体标签列表的命名实体识别模型，可作为流水线中的检测引擎。已发布的PII微调模型许可证各不相同，商用前请查看各模型卡。",
          "**[scrubadub](https://github.com/LeapBeyond/scrubadub)** 是一个Python库，为自由文本提供可插拔的检测器与后处理器流水线。",
          "无论选择哪一个，在依赖它之前，都应使用自己的数据样本（包括不完整的地址和不常见的标识符）测量召回率。",
        ],
      },
      detectInOutput: {
        id: 'detect-pii-in-output',
        title: "如何检测LLM输出中的PII",
        items: [
          "**用与输入相同的检测器扫描每条回复：**在输出被存储、记录或展示给用户之前运行。",
          "**将检测到的实体与占位符映射表比对：**映射表中没有的、看起来真实的姓名或标识符，是模型生成或推断出来的，应予脱敏。",
          "**只记录已脱敏的文本：**不要把原始提示词和原始回复写入日志，因为日志文件是个人数据的第二份副本。",
          "**失败时默认拦截：**如果扫描器报错或超时，应扣留输出，而不是未经检查就放行。",
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '我能不能直接在系统提示词里让本地LLM脱敏PII？',
            a: '可以，但召回率会不稳定——它往往能可靠捕获明显的标识信息，却容易遗漏不太常见的。可以把它作为专用脱敏工具之后的二次安全检查，而不是主要的脱敏方法。',
          },
          {
            q: '脱敏会明显拖慢本地LLM流水线吗？',
            a: '专用的NER脱敏步骤通常只需LLM本身处理一次请求所需时间的一小部分，因此相较于LLM推理步骤，它增加的端到端延迟相对较小。',
          },
          {
            q: '这些工具通常能检测哪些类型的个人信息？',
            a: '常见类别包括姓名、邮箱地址、电话号码、实体地址以及各种编号格式的证件号。覆盖范围因工具和语言而异——在依赖某个工具之前，请针对你的实际数据验证其支持的实体类型和语言覆盖情况。',
          },
          {
            q: '仅靠脱敏是否足以满足监管合规要求？',
            a: '脱敏只是合规项目通常需要的多项控制措施之一——它能降低暴露风险，但本身并不能满足数据处理、保留和处理依据方面的所有要求。关于脱敏之外更全面的内容，请参阅我们关于本地LLM是否有助于GDPR合规的指南。',
          },
          {
            q: "哪些脱敏软件无需云端即可运行？",
            a: "Presidio、scrubadub以及基于GLiNER的模型等开源库都在你自己的硬件上运行。一次性下载依赖和模型之后无需网络连接——可在禁用网络的情况下运行流水线加以确认。",
          },
          {
            q: "如何检测LLM输出中的PII？",
            a: "对每条模型回复运行与输入相同的检测工具，将检测到的实体与已发放的占位符比对，扫描失败时扣留输出。把基于LLM的检查当作后备手段，而不是主要检测器。",
          },
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-pii-redaction-tool-local-llm-overview-hero-es.webp',
    title: "¿Mejor herramienta o biblioteca local de redacción de PII para LLM?",
    seoTitle: "Biblioteca local de redacción de PII para LLM | Prompt Bites",
    metaDescription: "Qué biblioteca local de redacción usar para PII en entradas y salidas de LLM, cómo detectar PII en la salida del modelo y dónde encaja un LLM local. Sin nube.",
    publishDate: '2026-07-15',
    dateModified: '2026-10-17',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores que redactan información personal de las entradas y salidas de LLMs locales',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-legal-medical-privacy', 'can-local-llm-help-gdpr'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Para la mayoría de configuraciones locales, una biblioteca de redacción dedicada basada en reconocimiento de entidades nombradas (NER), ejecutada como paso de pre/post-procesamiento, supera a pedirle a un LLM que redacte su propia entrada o salida.</strong> Las herramientas de redacción diseñadas específicamente para esto están entrenadas para detectar nombres, direcciones e identificadores con alto recall; un LLM al que se le pide, mediante una instrucción de prompt, que "elimine información personal" es más propenso a pasar por alto casos límite que una herramienta construida exactamente para esa tarea de detección.',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la mejor herramienta local para redactar PII de las entradas y salidas de un LLM?',
        answer: 'Una biblioteca de redacción dedicada basada en NER, ejecutada como paso de preprocesamiento independiente antes de que el texto llegue al LLM (y opcionalmente en posprocesamiento después), es más fiable que pedirle a un LLM que redacte PII por sí mismo. Estas herramientas están diseñadas específicamente para la detección de entidades y se ejecutan totalmente en local, sin que ningún dato salga de tu máquina.',
        bullets: [
          'Las herramientas de redacción dedicadas basadas en NER superan a la redacción por prompt en recall',
          'Estructura la redacción como un paso de pipeline independiente, no como una instrucción para el LLM',
          'Los pipelines totalmente locales evitan que los datos personales lleguen jamás a una API en la nube',
        ],
        updatedDate: '2026-10',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Las herramientas de redacción dedicadas basadas en NER detectan nombres, direcciones e identificadores de forma más fiable que pedirle a un LLM que redacte mediante una instrucción de prompt',
          'Estructura la redacción como un paso de pipeline independiente — redacta antes de que el LLM vea el texto sensible, no como parte de la propia tarea del LLM',
          'Un pipeline totalmente local (herramienta de redacción local + LLM local) garantiza que los datos personales nunca salgan de tu máquina, en ninguna etapa',
          'La redacción basada en LLM es aceptable como respaldo o verificación secundaria, no como método de detección principal, dado su menor recall en casos límite',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Una herramienta de redacción dedicada basada en NER, ejecutada como paso de preprocesamiento, es más fiable para la redacción local de PII que pedirle a un LLM que redacte.' },
          { type: 'plain-terms', text: 'En términos simples: usa una herramienta construida específicamente para encontrar nombres y datos personales, y ejecútala antes de que el LLM vea el texto — no te limites a pedirle al LLM que elimine él mismo la información personal.' },
        ],
      },
      whyNotJustPrompt: {
        id: 'why-not-just-prompt',
        title: 'Por Qué Pedirle a un LLM que Redacte No Basta por Sí Solo',
        content: [
          '<strong>Un LLM al que se le pide, mediante una instrucción de system prompt, que redacte información personal está haciendo reconocimiento de entidades como efecto secundario de la generación de texto general, no como su especialidad entrenada.</strong> Esto se traduce en un recall inconsistente: puede capturar de forma fiable casos obvios como nombres completos y direcciones de correo, pero pasar por alto identificadores menos comunes — una dirección parcial, un ID de empleado incrustado en una frase, o un nombre que aparece solo una vez en un contexto inusual.',
          'Las herramientas de redacción dedicadas basadas en NER están entrenadas específicamente con datos de reconocimiento de entidades, y normalmente detectan una gama más amplia de tipos de identificadores con un recall más consistente en casos límite. Ejecutar una de ellas como paso de pipeline dedicado — separado de lo que esté haciendo el LLM — desacopla la fiabilidad de la redacción del prompt engineering, de modo que un cambio en tu prompt de LLM no pueda debilitar accidentalmente la cobertura de redacción.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.es/s?k=GPU+16GB+VRAM',
            productName: 'GPU de escritorio con 16 GB de VRAM',
            productCategory: 'gpu',
            priceRange: '$450-500',
            label: 'Ver precios de GPU con 16 GB de VRAM en Amazon.es (para ejecutar juntas las etapas del pipeline local de NER + LLM)',
          },
        ],
      },
      pipelinePattern: {
        id: 'pipeline-pattern',
        title: 'Un Pipeline de Redacción Práctico',
        items: [
          '**Paso 1 — Redacta antes de que el LLM vea el texto:** ejecuta primero la herramienta basada en NER sobre el texto entrante, reemplazando las entidades detectadas por marcadores de posición antes de que el LLM lo procese. Esta es la garantía más sólida — el LLM literalmente no puede filtrar lo que nunca recibió.',
          '**Paso 2 — Opcionalmente, reinserta o referencia los valores originales tras la generación:** si la tarea del LLM requiere conocer los valores redactados (por ejemplo, dirigirse a alguien por su nombre en una respuesta), mapea los marcadores de posición de vuelta a los valores reales en un paso controlado después de que se genere la salida del LLM, fuera del propio procesamiento del modelo.',
          '**Paso 3 — Ejecuta una segunda pasada de redacción sobre la salida del LLM como red de seguridad:** incluso con la redacción de entrada, un LLM a veces puede generar o inferir detalles identificativos por sí mismo. Una segunda pasada de redacción sobre la salida detecta esto, tratando las comprobaciones basadas en LLM como un respaldo y no como la defensa principal.',
          '**Mantén todo el pipeline en local:** ejecuta la herramienta de redacción, el LLM y cualquier paso de mapeo de marcadores de posición en la misma infraestructura local — en el momento en que cualquier etapa llame a una API en la nube, la garantía de "solo local" se rompe para esa etapa.',
        ],
      },
      redactionLibraries: {
        id: 'redaction-libraries',
        title: "Bibliotecas locales de redacción que conviene evaluar",
        content: [
          "<strong>Las bibliotecas de redacción de código abierto que se ejecutan en tu propio equipo son el punto de partida natural de un pipeline local, porque ningún texto se envía a un servicio en la nube.</strong> Tres opciones habituales siguen enfoques distintos:",
          "**[Presidio](https://github.com/microsoft/presidio)** combina reconocedores basados en patrones (expresiones regulares y sumas de verificación) con un motor de PLN configurable para nombres y ubicaciones, e incluye un anonimizador que sustituye los fragmentos detectados por marcadores de posición.",
          "**Los modelos de PII basados en [GLiNER](https://github.com/urchade/GLiNER)** son modelos de reconocimiento de entidades que aceptan una lista de etiquetas y pueden servir de motor de detección en un pipeline. Las licencias varían entre los ajustes finos de PII publicados, así que revisa la ficha de cada modelo antes de un uso comercial.",
          "**[scrubadub](https://github.com/LeapBeyond/scrubadub)** es una biblioteca de Python con un pipeline modular de detectores y posprocesadores para texto libre.",
          "Elijas la que elijas, mide la exhaustividad (recall) con una muestra de tus propios datos —incluidas direcciones parciales e identificadores poco comunes— antes de confiar en ella.",
        ],
      },
      detectInOutput: {
        id: 'detect-pii-in-output',
        title: "Cómo detectar PII en la salida de un LLM",
        items: [
          "**Analiza cada respuesta con el mismo detector que usas en la entrada:** antes de almacenarla, registrarla o mostrarla.",
          "**Compara las entidades detectadas con tu tabla de marcadores:** un nombre o identificador de apariencia real que no esté en la tabla fue generado o inferido por el modelo y debe redactarse.",
          "**Registra solo texto ya redactado:** mantén los prompts y respuestas sin procesar fuera de los registros, ya que un archivo de log es una segunda copia de los datos personales.",
          "**Falla en modo cerrado:** si el analizador da error o agota el tiempo, retén la salida en lugar de dejarla pasar sin revisar.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas Frecuentes',
        faqs: [
          {
            q: '¿Puedo simplemente pedirle a un LLM local que redacte PII en su system prompt?',
            a: 'Puedes, pero el recall será inconsistente — tiende a capturar identificadores obvios de forma fiable pero a pasar por alto los menos comunes. Úsalo como comprobación de seguridad secundaria después de una herramienta de redacción dedicada, no como tu método de redacción principal.',
          },
          {
            q: '¿La redacción ralentiza de forma notable un pipeline de LLM local?',
            a: 'Un paso de redacción dedicado basado en NER normalmente se ejecuta en una pequeña fracción del tiempo que el propio LLM tarda en procesar una solicitud, por lo que añade relativamente poca latencia de extremo a extremo en comparación con el paso de inferencia del LLM.',
          },
          {
            q: '¿Qué tipos de información personal pueden detectar normalmente estas herramientas?',
            a: 'Las categorías comunes incluyen nombres, direcciones de correo electrónico, números de teléfono, direcciones físicas y varios formatos de números de identificación. La cobertura varía según la herramienta y el idioma — verifica los tipos de entidad admitidos y la cobertura de idioma de una herramienta concreta contra tus datos reales antes de confiar en ella.',
          },
          {
            q: '¿Es la redacción por sí sola suficiente para el cumplimiento regulatorio?',
            a: 'La redacción es uno de varios controles que un programa de cumplimiento normalmente necesita — reduce la exposición pero no satisface por sí sola todos los requisitos en torno al tratamiento, la retención y la base de procesamiento de los datos. Consulta nuestra guía sobre si los LLMs locales ayudan con el cumplimiento del RGPD para una visión más amplia más allá de la redacción por sí sola.',
          },
          {
            q: "¿Qué software de redacción funciona sin la nube?",
            a: "Bibliotecas de código abierto como Presidio, scrubadub y los modelos basados en GLiNER se ejecutan en tu propio hardware. Tras la descarga única de sus dependencias y modelos, no necesitan conexión de red; compruébalo ejecutando el pipeline con la red desactivada.",
          },
          {
            q: "¿Cómo detecto PII en la salida de un LLM?",
            a: "Ejecuta la misma herramienta de detección que usas en la entrada sobre cada respuesta del modelo, compara las entidades detectadas con los marcadores emitidos y retén la salida si el análisis falla. Trata las comprobaciones basadas en LLM como respaldo, no como detector principal.",
          },
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-pii-redaction-tool-local-llm-overview-hero-pt.webp',
    title: "Melhor ferramenta ou biblioteca local de redação de PII para LLMs?",
    seoTitle: "Biblioteca local de redação de PII para LLMs | Prompt Bites",
    metaDescription: "Qual biblioteca local de redação usar para PII em entradas e saídas de LLMs, como detectar PII na saída do modelo e onde um LLM local se encaixa. Sem nuvem.",
    publishDate: '2026-07-15',
    dateModified: '2026-10-17',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores que redigem informações pessoais das entradas e saídas de LLMs locais',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-legal-medical-privacy', 'can-local-llm-help-gdpr'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Para a maioria das configurações locais, uma biblioteca de redação dedicada baseada em reconhecimento de entidades nomeadas (NER), executada como etapa de pré/pós-processamento, supera pedir a um LLM que redija sua própria entrada ou saída.</strong> Ferramentas de redação construídas especificamente para isso são treinadas para detectar nomes, endereços e identificadores com alto recall; um LLM instruído via prompt a "remover informações pessoais" tende mais a deixar passar casos extremos do que uma ferramenta construída exatamente para essa tarefa de detecção.',
    quickAnswerTop: {
      pt: {
        question: 'Qual é a melhor ferramenta local para redigir PII das entradas e saídas de um LLM?',
        answer: 'Uma biblioteca de redação dedicada baseada em NER, executada como uma etapa de pré-processamento separada antes que o texto chegue ao LLM (e, opcionalmente, com pós-processamento depois), é mais confiável do que pedir a um LLM para redigir a PII por conta própria. Essas ferramentas são feitas especificamente para detecção de entidades e rodam totalmente em local, sem que nenhum dado saia da sua máquina.',
        bullets: [
          'Ferramentas de redação dedicadas baseadas em NER superam a redação via prompt em recall',
          'Estruture a redação como uma etapa separada do pipeline, não como uma instrução para o LLM',
          'Pipelines totalmente locais impedem que dados pessoais cheguem a alguma API na nuvem',
        ],
        updatedDate: '2026-10',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ferramentas de redação dedicadas baseadas em NER detectam nomes, endereços e identificadores de forma mais confiável do que pedir a um LLM para redigir via instrução de prompt',
          'Estruture a redação como uma etapa separada do pipeline — redija antes de o LLM ver o texto sensível, não como parte da própria tarefa do LLM',
          'Um pipeline totalmente local (ferramenta de redação local + LLM local) garante que os dados pessoais nunca saiam da sua máquina, em nenhuma etapa',
          'A redação baseada em LLM é aceitável como reforço ou verificação secundária, não como método principal de detecção, dado seu recall mais baixo em casos extremos',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Uma ferramenta de redação dedicada baseada em NER, executada como etapa de pré-processamento, é mais confiável para redação local de PII do que pedir a um LLM para redigir.' },
          { type: 'plain-terms', text: 'Em termos simples: use uma ferramenta feita especificamente para encontrar nomes e detalhes pessoais, e execute-a antes de o LLM sequer ver o texto — não peça simplesmente ao LLM para remover ele mesmo as informações pessoais.' },
        ],
      },
      whyNotJustPrompt: {
        id: 'why-not-just-prompt',
        title: 'Por Que Apenas Pedir a um LLM que Redija Não É Suficiente',
        content: [
          '<strong>Um LLM instruído, via prompt de sistema, a redigir informações pessoais está fazendo reconhecimento de entidades como efeito colateral da geração geral de texto — não como sua especialidade treinada.</strong> Isso aparece como recall inconsistente: ele pode capturar de forma confiável casos óbvios, como nomes completos e endereços de e-mail, mas deixar passar identificadores menos comuns — um endereço parcial, um ID de funcionário embutido em uma frase, ou um nome que aparece apenas uma vez em um contexto incomum.',
          'Ferramentas de redação dedicadas baseadas em NER são treinadas especificamente em dados de reconhecimento de entidades e geralmente detectam uma gama mais ampla de tipos de identificadores com recall mais consistente em casos extremos. Executar uma delas como etapa dedicada do pipeline — separada do que o LLM está fazendo — desacopla a confiabilidade da redação da engenharia de prompt, de modo que uma mudança no seu prompt do LLM não consiga enfraquecer acidentalmente a cobertura de redação.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=16GB+VRAM+GPU',
            productName: 'GPU de Desktop com 16GB de VRAM',
            productCategory: 'gpu',
            priceRange: '$450-500',
            label: 'Ver preços de GPU com 16GB de VRAM na Amazon (para rodar juntas as etapas do pipeline local de NER + LLM)',
          },
        ],
      },
      pipelinePattern: {
        id: 'pipeline-pattern',
        title: 'Um Pipeline de Redação Prático',
        items: [
          '**Etapa 1 — Redija antes de o LLM ver o texto:** rode primeiro a ferramenta baseada em NER sobre o texto de entrada, substituindo as entidades detectadas por placeholders antes de o LLM processá-lo. Essa é a garantia mais forte — o LLM literalmente não pode vazar o que nunca recebeu.',
          '**Etapa 2 — Opcionalmente, reinsira ou referencie os valores originais após a geração:** se a tarefa do LLM exigir conhecer os valores redigidos (por exemplo, chamar alguém pelo nome em uma resposta), mapeie os placeholders de volta aos valores reais em uma etapa controlada, após a saída do LLM ser gerada, fora do próprio processamento do modelo.',
          '**Etapa 3 — Rode uma segunda passagem de redação na saída do LLM como rede de segurança:** mesmo com a redação de entrada, um LLM às vezes pode gerar ou inferir detalhes identificáveis por conta própria. Uma segunda passagem de redação na saída captura isso, tratando as verificações baseadas em LLM como um reforço, e não como a defesa principal.',
          '**Mantenha todo o pipeline local:** rode a ferramenta de redação, o LLM e qualquer etapa de mapeamento de placeholders na mesma infraestrutura local — no momento em que qualquer etapa chamar uma API na nuvem, a garantia de "somente local" é quebrada para aquela etapa.',
        ],
      },
      redactionLibraries: {
        id: 'redaction-libraries',
        title: "Bibliotecas locais de redação para avaliar",
        content: [
          "<strong>Bibliotecas de redação de código aberto que rodam na sua própria máquina são o ponto de partida natural para um pipeline local, pois nenhum texto é enviado a um serviço em nuvem.</strong> Três opções comuns seguem abordagens diferentes:",
          "**[Presidio](https://github.com/microsoft/presidio)** combina reconhecedores baseados em padrões (expressões regulares e somas de verificação) com um mecanismo de PLN configurável para nomes e locais, e inclui um anonimizador que substitui os trechos detectados por marcadores.",
          "**Os modelos de PII baseados em [GLiNER](https://github.com/urchade/GLiNER)** são modelos de reconhecimento de entidades que aceitam uma lista de rótulos e podem servir de mecanismo de detecção em um pipeline. As licenças variam entre os ajustes finos de PII publicados, então confira o model card de cada um antes de usar comercialmente.",
          "**[scrubadub](https://github.com/LeapBeyond/scrubadub)** é uma biblioteca Python com um pipeline modular de detectores e pós-processadores para texto livre.",
          "Qualquer que seja a escolha, meça o recall em uma amostra dos seus próprios dados — incluindo endereços parciais e identificadores incomuns — antes de confiar nela.",
        ],
      },
      detectInOutput: {
        id: 'detect-pii-in-output',
        title: "Como detectar PII na saída de um LLM",
        items: [
          "**Verifique cada resposta com o mesmo detector usado na entrada:** antes de armazená-la, registrá-la em log ou exibi-la.",
          "**Compare as entidades detectadas com a sua tabela de marcadores:** um nome ou identificador com aparência real que não esteja na tabela foi gerado ou inferido pelo modelo e deve ser redigido.",
          "**Registre apenas texto já redigido:** mantenha prompts e respostas brutos fora dos logs, pois um arquivo de log é uma segunda cópia dos dados pessoais.",
          "**Falhe de forma fechada:** se o scanner der erro ou estourar o tempo, retenha a saída em vez de deixá-la passar sem verificação.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas Frequentes',
        faqs: [
          {
            q: 'Posso simplesmente pedir a um LLM local para redigir PII no prompt de sistema?',
            a: 'Você pode, mas o recall será inconsistente — ele tende a capturar identificadores óbvios de forma confiável, mas deixa passar os menos comuns. Use-o como uma verificação de segurança secundária depois de uma ferramenta de redação dedicada, não como seu método principal de redação.',
          },
          {
            q: 'A redação torna um pipeline de LLM local perceptivelmente mais lento?',
            a: 'Uma etapa de redação dedicada baseada em NER normalmente roda em uma pequena fração do tempo que o próprio LLM leva para processar uma solicitação, então adiciona relativamente pouca latência de ponta a ponta em comparação com a etapa de inferência do LLM.',
          },
          {
            q: 'Que tipos de informações pessoais essas ferramentas costumam detectar?',
            a: 'Categorias comuns incluem nomes, endereços de e-mail, números de telefone, endereços físicos e vários formatos de números de identificação. A cobertura varia por ferramenta e idioma — verifique os tipos de entidade suportados e a cobertura de idioma de uma ferramenta específica em relação aos seus dados reais antes de confiar nela.',
          },
          {
            q: 'A redação sozinha é suficiente para a conformidade regulatória?',
            a: 'A redação é um dos vários controles que um programa de conformidade normalmente exige — ela reduz a exposição, mas não satisfaz sozinha todos os requisitos relacionados a tratamento, retenção e base legal de processamento de dados. Veja nosso guia sobre se LLMs locais ajudam na conformidade com a GDPR para um panorama mais amplo além da redação isolada.',
          },
          {
            q: "Qual software de redação funciona sem a nuvem?",
            a: "Bibliotecas de código aberto como Presidio, scrubadub e modelos baseados em GLiNER rodam no seu próprio hardware. Depois do download único de dependências e modelos, não precisam de conexão de rede — confirme executando o pipeline com a rede desativada.",
          },
          {
            q: "Como detectar PII na saída de um LLM?",
            a: "Execute a mesma ferramenta de detecção usada na entrada sobre cada resposta do modelo, compare as entidades detectadas com os marcadores emitidos e retenha a saída se a verificação falhar. Trate verificações baseadas em LLM como rede de segurança, não como detector principal.",
          },
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-pii-redaction-tool-local-llm-overview-hero-ar.webp',
    title: "ما أفضل أداة أو مكتبة محلية لحجب بيانات PII في نماذج LLM؟",
    seoTitle: "مكتبة محلية لحجب PII لنماذج LLM | Prompt Bites",
    metaDescription: "أي مكتبة حجب محلية تستخدم لبيانات PII في مدخلات ومخرجات LLM، وكيف تكتشف PII في مخرجات النموذج، وأين يناسب LLM المحلي. دون سحابة.",
    publishDate: '2026-07-15',
    dateModified: '2026-10-17',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'المطورون الذين يخفون المعلومات الشخصية من مدخلات ومخرجات نماذج LLM المحلية',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-legal-medical-privacy', 'can-local-llm-help-gdpr'],
    is_living_page: false,
    leadAnswerBlock: '<strong>بالنسبة لمعظم الإعدادات المحلية، تتفوق مكتبة إخفاء مخصصة قائمة على التعرف على الكيانات المسماة (NER) وتعمل كخطوة معالجة مسبقة/لاحقة على مطالبة LLM بإخفاء مدخلاته أو مخرجاته بنفسه.</strong> أدوات الإخفاء المبنية خصيصًا لهذا الغرض مدرَّبة على اكتشاف الأسماء والعناوين والمعرّفات بمعدل استرجاع عالٍ؛ أما LLM الذي يُطلب منه عبر تعليمة prompt "إزالة المعلومات الشخصية"، فهو أكثر عرضة لتفويت الحالات الحدّية من أداة مصمَّمة خصيصًا لمهمة الكشف تلك.',
    quickAnswerTop: {
      ar: {
        question: 'ما هي أفضل أداة محلية لإخفاء PII من مدخلات ومخرجات LLM؟',
        answer: 'مكتبة إخفاء مخصصة قائمة على NER تعمل كخطوة معالجة مسبقة منفصلة قبل وصول النص إلى LLM (مع إمكانية إضافة معالجة لاحقة اختيارية)، أكثر موثوقية من مطالبة LLM بإخفاء PII بنفسه. هذه الأدوات مصمَّمة خصيصًا لاكتشاف الكيانات وتعمل محليًا بالكامل، دون أن تغادر أي بيانات جهازك.',
        bullets: [
          'أدوات الإخفاء المخصصة القائمة على NER تتفوق على الإخفاء القائم على prompt من حيث معدل الاسترجاع',
          'هيكِل الإخفاء كخطوة منفصلة ضمن خط الأنابيب، وليس كتعليمة لـ LLM',
          'خطوط الأنابيب المحلية بالكامل تمنع وصول البيانات الشخصية إلى أي واجهة برمجية سحابية على الإطلاق',
        ],
        updatedDate: '2026-10',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'أدوات الإخفاء المخصصة القائمة على NER تكتشف الأسماء والعناوين والمعرّفات بشكل أكثر موثوقية من مطالبة LLM بالإخفاء عبر تعليمة prompt',
          'هيكِل الإخفاء كخطوة منفصلة ضمن خط الأنابيب — قم بالإخفاء قبل أن يرى LLM النص الحساس، وليس كجزء من مهمة LLM نفسه',
          'خط أنابيب محلي بالكامل (أداة إخفاء محلية + LLM محلي) يضمن ألا تغادر البيانات الشخصية جهازك في أي مرحلة',
          'الإخفاء القائم على LLM مقبول كإجراء احتياطي أو فحص ثانوي، وليس كطريقة الكشف الأساسية، نظرًا لانخفاض معدل استرجاعه في الحالات الحدّية',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'أداة إخفاء مخصصة قائمة على NER تعمل كخطوة معالجة مسبقة أكثر موثوقية للإخفاء المحلي لـ PII من مطالبة LLM بالإخفاء.' },
          { type: 'plain-terms', text: 'بعبارة أبسط: استخدم أداة مصمَّمة خصيصًا للعثور على الأسماء والتفاصيل الشخصية، وشغّلها قبل أن يرى LLM النص أصلاً — لا تكتفِ بمطالبة LLM بإزالة المعلومات الشخصية بنفسه.' },
        ],
      },
      whyNotJustPrompt: {
        id: 'why-not-just-prompt',
        title: 'لماذا لا تكفي مطالبة LLM بالإخفاء وحدها',
        content: [
          '<strong>عندما يُطلب من LLM عبر تعليمة system prompt إخفاء المعلومات الشخصية، فإنه يقوم بالتعرف على الكيانات كأثر جانبي لتوليد النص العام — وليس كتخصصه المدرَّب عليه.</strong> يظهر ذلك في شكل معدل استرجاع غير ثابت: قد يلتقط بشكل موثوق حالات واضحة مثل الأسماء الكاملة وعناوين البريد الإلكتروني، لكنه يفوّت المعرّفات الأقل شيوعًا — عنوانًا جزئيًا، أو معرّف موظف مضمَّنًا داخل جملة، أو اسمًا يظهر مرة واحدة فقط في سياق غير معتاد.',
          'أدوات الإخفاء المخصصة القائمة على NER مدرَّبة تحديدًا على بيانات التعرف على الكيانات، وعادة ما تكتشف نطاقًا أوسع من أنواع المعرّفات بمعدل استرجاع أكثر ثباتًا عبر الحالات الحدّية. تشغيل إحداها كخطوة مخصصة ضمن خط الأنابيب — منفصلة عمّا يقوم به LLM — يفصل موثوقية الإخفاء عن هندسة الـ prompt، بحيث لا يستطيع تغيير في prompt الخاص بـ LLM أن يُضعف تغطية الإخفاء عن غير قصد.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=16GB+VRAM+GPU',
            productName: 'بطاقة GPU مكتبية بذاكرة VRAM سعة 16 جيجابايت',
            productCategory: 'gpu',
            priceRange: '$450-500',
            label: 'تحقق من أسعار بطاقات GPU بذاكرة 16GB VRAM على أمازون (لتشغيل مراحل خط أنابيب NER وLLM المحلي معًا)',
          },
        ],
      },
      pipelinePattern: {
        id: 'pipeline-pattern',
        title: 'خط أنابيب عملي للإخفاء',
        items: [
          '**الخطوة 1 — الإخفاء قبل أن يرى LLM النص:** شغّل الأداة القائمة على NER أولاً على النص الوارد، مع استبدال الكيانات المكتشَفة بعناصر نائبة قبل أن يعالجه LLM على الإطلاق. هذا هو الضمان الأقوى — لا يمكن لـ LLM حرفيًا تسريب ما لم يستقبله قط.',
          '**الخطوة 2 — إعادة إدراج القيم الأصلية أو الإشارة إليها بعد التوليد (اختياريًا):** إذا كانت مهمة LLM تتطلب معرفة القيم المخفاة (مثل مخاطبة شخص باسمه في رد)، أعد ربط العناصر النائبة بالقيم الحقيقية في خطوة مضبوطة بعد توليد مخرجات LLM، خارج معالجة النموذج نفسه.',
          '**الخطوة 3 — تشغيل جولة إخفاء ثانية على مخرجات LLM كشبكة أمان:** حتى مع إخفاء المدخلات، قد يولّد LLM أو يستنتج أحيانًا تفاصيل تعريفية بنفسه. تلتقط جولة إخفاء ثانية على المخرجات هذا الأمر، وتُعامل الفحوصات القائمة على LLM كخط دفاع احتياطي وليس الدفاع الأساسي.',
          '**حافظ على خط الأنابيب بأكمله محليًا:** شغّل أداة الإخفاء وLLM وأي خطوة لربط العناصر النائبة على البنية التحتية المحلية نفسها — فبمجرد أن تستدعي أي مرحلة واجهة برمجية سحابية، يُكسر ضمان "المحلي فقط" لتلك المرحلة.',
        ],
      },
      redactionLibraries: {
        id: 'redaction-libraries',
        title: "مكتبات حجب محلية تستحق التقييم",
        content: [
          "<strong>مكتبات الحجب مفتوحة المصدر التي تعمل على جهازك هي نقطة البداية الطبيعية لخط معالجة محلي، لأن أي نص لا يُرسل إلى خدمة سحابية.</strong> هناك ثلاثة خيارات شائعة بأساليب مختلفة:",
          "**[Presidio](https://github.com/microsoft/presidio)** يجمع بين كواشف قائمة على الأنماط (التعبيرات النمطية وأرقام التحقق) ومحرك معالجة لغة قابل للضبط للأسماء والأماكن، ويتضمن أداة إخفاء هوية تستبدل المقاطع المكتشفة بعناصر نائبة.",
          "**نماذج PII المبنية على [GLiNER](https://github.com/urchade/GLiNER)** هي نماذج للتعرف على الكيانات تقبل قائمة بتسميات الكيانات ويمكن أن تعمل كمحرك كشف داخل خط المعالجة. تختلف التراخيص بين النماذج المضبوطة المنشورة لـ PII، لذا راجع بطاقة كل نموذج قبل الاستخدام التجاري.",
          "**[scrubadub](https://github.com/LeapBeyond/scrubadub)** مكتبة Python بخط معالجة قابل للتوصيل من الكواشف والمعالجات اللاحقة للنص الحر.",
          "أيًّا كان اختيارك، قِس معدل الاسترجاع (recall) على عينة من بياناتك الخاصة — بما فيها العناوين الجزئية والمعرّفات غير المعتادة — قبل الاعتماد عليها.",
        ],
      },
      detectInOutput: {
        id: 'detect-pii-in-output',
        title: "كيف تكتشف PII في مخرجات LLM",
        items: [
          "**افحص كل رد بالكاشف نفسه المستخدم على المدخلات:** قبل تخزينه أو تسجيله أو عرضه.",
          "**قارن الكيانات المكتشفة بجدول العناصر النائبة لديك:** اسم أو معرّف يبدو حقيقيًا وغير موجود في الجدول ولّده النموذج أو استنتجه، ويجب حجبه.",
          "**سجّل النص المحجوب فقط:** أبقِ المطالبات والردود الخام خارج السجلات، فملف السجل نسخة ثانية من البيانات الشخصية.",
          "**افشل بإغلاق آمن:** إذا تعطّل الفاحص أو انتهت مهلته، احجب المخرجات بدل تمريرها دون فحص.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكنني ببساطة مطالبة LLM محلي بإخفاء PII في system prompt الخاص به؟',
            a: 'يمكنك ذلك، لكن معدل الاسترجاع سيكون غير ثابت — إذ يميل إلى التقاط المعرّفات الواضحة بشكل موثوق مع تفويت الأقل شيوعًا منها. استخدمه كفحص أمان ثانوي بعد أداة إخفاء مخصصة، وليس كطريقتك الأساسية للإخفاء.',
          },
          {
            q: 'هل يبطئ الإخفاء خط أنابيب LLM المحلي بشكل ملحوظ؟',
            a: 'تعمل خطوة الإخفاء المخصصة القائمة على NER عادة في جزء صغير من الوقت الذي يستغرقه LLM نفسه لمعالجة الطلب، لذا فهي تضيف زمن استجابة إضافيًا ضئيلًا نسبيًا مقارنة بخطوة استدلال LLM.',
          },
          {
            q: 'ما أنواع المعلومات الشخصية التي يمكن لهذه الأدوات اكتشافها عادة؟',
            a: 'تشمل الفئات الشائعة الأسماء وعناوين البريد الإلكتروني وأرقام الهواتف والعناوين الفعلية ومختلف صيغ أرقام الهوية. تختلف التغطية حسب الأداة واللغة — تحقق من أنواع الكيانات المدعومة وتغطية اللغة لأداة معينة مقابل بياناتك الفعلية قبل الاعتماد عليها.',
          },
          {
            q: 'هل يكفي الإخفاء وحده لتحقيق الامتثال التنظيمي؟',
            a: 'الإخفاء هو أحد عدة ضوابط يحتاجها برنامج الامتثال عادةً — فهو يقلل من التعرّض لكنه لا يفي وحده بكل المتطلبات المتعلقة بمعالجة البيانات والاحتفاظ بها وأساس المعالجة. راجع دليلنا حول ما إذا كانت نماذج LLM المحلية تساعد في الامتثال لـ GDPR للحصول على صورة أوسع تتجاوز الإخفاء وحده.',
          },
          {
            q: "ما برامج الحجب التي تعمل دون سحابة؟",
            a: "تعمل المكتبات مفتوحة المصدر مثل Presidio وscrubadub والنماذج المبنية على GLiNER على أجهزتك الخاصة. وبعد التنزيل لمرة واحدة للتبعيات والنماذج لا تحتاج إلى اتصال بالشبكة — تحقق من ذلك بتشغيل خط المعالجة مع تعطيل الشبكة.",
          },
          {
            q: "كيف أكتشف PII في مخرجات LLM؟",
            a: "شغّل أداة الكشف نفسها المستخدمة على المدخلات على كل رد من النموذج، وقارن الكيانات المكتشفة بالعناصر النائبة التي أصدرتها، واحجب المخرجات إذا فشل الفحص. تعامل مع الفحوص المعتمدة على LLM كشبكة أمان لا ككاشف أساسي.",
          },
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-pii-redaction-tool-local-llm-overview-hero-ko.webp',
    title: "LLM용 최고의 로컬 PII 마스킹 도구 또는 라이브러리는?",
    seoTitle: "LLM용 로컬 PII 마스킹 라이브러리 | Prompt Bites",
    metaDescription: "LLM 입출력의 PII에 쓸 로컬 마스킹 라이브러리 선택법, 모델 출력에서 PII를 탐지하는 방법, 로컬 LLM의 위치를 설명합니다. 클라우드 불필요.",
    publishDate: '2026-07-15',
    dateModified: '2026-10-17',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '로컬 LLM의 입력과 출력에서 개인정보를 마스킹하는 개발자',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-legal-medical-privacy', 'can-local-llm-help-gdpr'],
    is_living_page: false,
    leadAnswerBlock: '<strong>대부분의 로컬 환경에서는 전처리/후처리 단계로 실행되는 전용 개체명 인식(NER) 기반 마스킹 라이브러리가, LLM 자신에게 입력이나 출력을 마스킹하도록 요청하는 것보다 더 우수합니다.</strong> 이러한 전용 마스킹 도구는 이름, 주소, 식별자를 높은 재현율로 탐지하도록 특별히 훈련되어 있습니다. 프롬프트 지시로 "개인정보를 제거하라"고 요청받은 LLM은, 바로 그 탐지 작업을 위해 만들어진 도구보다 예외 사례를 놓치기 쉽습니다.',
    quickAnswerTop: {
      ko: {
        question: 'LLM 입력과 출력에서 PII를 마스킹하는 데 가장 좋은 로컬 도구는 무엇입니까?',
        answer: '텍스트가 LLM에 도달하기 전에 별도의 전처리 단계로 실행되는(선택적으로 이후 후처리도 함께 사용하는) 전용 NER 기반 마스킹 라이브러리가, LLM에게 스스로 PII를 마스킹하도록 프롬프트로 요청하는 것보다 더 신뢰할 수 있습니다. 이러한 도구는 개체 탐지를 위해 전용으로 설계되었으며 완전히 로컬에서 실행되어, 데이터가 기기 밖으로 나가지 않습니다.',
        bullets: [
          '전용 NER 기반 마스킹 도구는 재현율 면에서 프롬프트 기반 마스킹보다 우수합니다',
          '마스킹을 LLM 지시가 아닌 별도의 파이프라인 단계로 구성하십시오',
          '완전히 로컬화된 파이프라인은 개인 데이터가 클라우드 API에 도달하지 않도록 보장합니다',
        ],
        updatedDate: '2026-10',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '전용으로 설계된 NER 기반 마스킹 도구는 프롬프트 지시로 LLM에 마스킹을 요청하는 것보다 이름, 주소, 식별자를 더 신뢰성 있게 탐지합니다',
          '마스킹을 별도의 파이프라인 단계로 구성하십시오 — LLM 자신의 작업 일부가 아니라, LLM이 민감한 텍스트를 보기 전에 마스킹하십시오',
          '완전히 로컬화된 파이프라인(로컬 마스킹 도구 + 로컬 LLM)은 어떤 단계에서도 개인 데이터가 기기를 벗어나지 않도록 보장합니다',
          'LLM 기반 마스킹은 예외 사례에 대한 재현율이 낮다는 점을 고려할 때, 주요 탐지 방법이 아니라 대체 수단이나 2차 점검으로 사용하는 것이 적절합니다',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '전처리 단계로 실행되는 전용 NER 기반 마스킹 도구는 LLM에 마스킹을 요청하는 것보다 로컬 PII 마스킹에 더 신뢰할 수 있습니다.' },
          { type: 'plain-terms', text: '쉽게 말해, 이름과 개인정보를 찾도록 특별히 만들어진 도구를 사용하고, LLM이 텍스트를 보기 전에 이를 실행하십시오 — LLM 스스로에게 개인정보를 제거하라고 요청하는 것만으로는 부족합니다.' },
        ],
      },
      whyNotJustPrompt: {
        id: 'why-not-just-prompt',
        title: 'LLM에게 마스킹을 요청하는 것만으로는 충분하지 않은 이유',
        content: [
          '<strong>시스템 프롬프트 지시를 통해 개인정보 마스킹을 요청받은 LLM은, 훈련된 전문 분야로서가 아니라 일반적인 텍스트 생성의 부수 효과로 개체 인식을 수행하는 것입니다.</strong> 이는 일관되지 않은 재현율로 나타납니다 — 전체 이름이나 이메일 주소처럼 명백한 사례는 안정적으로 포착할 수 있지만, 부분 주소, 문장에 포함된 직원 ID, 특이한 맥락에서 단 한 번만 등장하는 이름과 같이 흔하지 않은 식별자는 놓칠 수 있습니다.',
          '전용으로 설계된 NER 기반 마스킹 도구는 개체 인식 데이터로 특별히 훈련되어 있으며, 일반적으로 더 넓은 범위의 식별자 유형을 예외 사례 전반에 걸쳐 더 일관된 재현율로 탐지합니다. 이를 LLM이 하는 작업과 분리된 전용 파이프라인 단계로 실행하면, 마스킹의 신뢰성이 프롬프트 엔지니어링과 분리되어 LLM 프롬프트 변경이 실수로 마스킹 범위를 약화시키는 일을 막을 수 있습니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=16GB+VRAM+GPU',
            productName: '16GB VRAM 데스크톱 GPU',
            productCategory: 'gpu',
            priceRange: '$450-500',
            label: '아마존에서 16GB VRAM GPU 가격 확인하기(로컬 NER + LLM 파이프라인 단계를 함께 실행하기 위한 용도)',
          },
        ],
      },
      pipelinePattern: {
        id: 'pipeline-pattern',
        title: '실용적인 마스킹 파이프라인',
        items: [
          '**1단계 — LLM이 텍스트를 보기 전에 마스킹합니다:** 들어오는 텍스트에 먼저 NER 기반 도구를 실행하여, LLM이 처리하기 전에 탐지된 개체를 자리표시자(placeholder)로 대체합니다. 이것이 가장 강력한 보장입니다 — LLM은 받은 적 없는 정보를 유출할 수 없습니다.',
          '**2단계 — 생성 후 원래 값을 선택적으로 다시 삽입하거나 참조합니다:** LLM의 작업이 마스킹된 값을 알아야 하는 경우(예: 답변에서 이름으로 누군가를 부르는 경우), LLM의 출력이 생성된 후, 모델 자체의 처리 과정과는 별도로 통제된 단계에서 자리표시자를 실제 값으로 다시 매핑합니다.',
          '**3단계 — 안전망으로 LLM 출력에 2차 마스킹을 실행합니다:** 입력 마스킹을 거쳤더라도 LLM이 때때로 식별 가능한 세부 정보를 스스로 생성하거나 추론할 수 있습니다. 출력에 대한 2차 마스킹 단계가 이를 포착하며, LLM 기반 점검을 주된 방어 수단이 아니라 최후의 보루로 취급합니다.',
          '**전체 파이프라인을 로컬로 유지합니다:** 마스킹 도구, LLM, 자리표시자 매핑 단계를 모두 동일한 로컬 인프라에서 실행하십시오 — 어느 단계든 클라우드 API를 호출하는 순간, 해당 단계에 대한 "로컬 전용" 보장은 깨집니다.',
        ],
      },
      redactionLibraries: {
        id: 'redaction-libraries',
        title: "검토할 만한 로컬 마스킹 라이브러리",
        content: [
          "<strong>내 컴퓨터에서 실행되는 오픈소스 마스킹 라이브러리는 텍스트가 클라우드 서비스로 전송되지 않으므로 로컬 파이프라인의 자연스러운 출발점입니다.</strong> 흔히 쓰이는 세 가지 옵션은 접근 방식이 서로 다릅니다.",
          "**[Presidio](https://github.com/microsoft/presidio)** 는 패턴 기반 인식기(정규식과 체크섬)와 이름·장소용으로 설정 가능한 NLP 엔진을 결합하고, 탐지된 구간을 자리표시자로 바꾸는 익명화 도구를 포함합니다.",
          "**[GLiNER](https://github.com/urchade/GLiNER) 기반 PII 모델** 은 엔터티 라벨 목록을 받는 개체명 인식 모델로, 파이프라인의 탐지 엔진으로 쓸 수 있습니다. 공개된 PII 파인튜닝 모델마다 라이선스가 다르므로 상업적으로 사용하기 전에 각 모델 카드를 확인하세요.",
          "**[scrubadub](https://github.com/LeapBeyond/scrubadub)** 는 자유 형식 텍스트를 위해 탐지기와 후처리기를 플러그인 방식으로 구성하는 Python 라이브러리입니다.",
          "무엇을 선택하든, 의존하기 전에 부분 주소나 드문 식별자를 포함한 자체 데이터 샘플로 재현율을 측정하세요.",
        ],
      },
      detectInOutput: {
        id: 'detect-pii-in-output',
        title: "LLM 출력에서 PII를 탐지하는 방법",
        items: [
          "**입력에 쓴 것과 같은 탐지기로 모든 응답을 검사합니다:** 출력을 저장·로깅·표시하기 전에 실행하세요.",
          "**탐지된 엔터티를 자리표시자 매핑과 대조합니다:** 매핑에 없는데 실제처럼 보이는 이름이나 식별자는 모델이 생성하거나 추론한 것이므로 마스킹해야 합니다.",
          "**마스킹된 텍스트만 로그에 남깁니다:** 로그 파일은 개인정보의 두 번째 사본이므로 원본 프롬프트와 응답은 남기지 마세요.",
          "**실패 시 차단합니다:** 스캐너에 오류가 나거나 시간이 초과되면 검사 없이 통과시키지 말고 출력을 보류하세요.",
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '로컬 LLM에게 system prompt에서 PII를 마스킹하라고 요청하기만 하면 됩니까?',
            a: '요청할 수는 있지만 재현율이 일관되지 않습니다 — 명백한 식별자는 안정적으로 포착하는 경향이 있지만, 흔하지 않은 식별자는 놓치는 경향이 있습니다. 전용 마스킹 도구 이후의 2차 안전 점검으로 사용하고, 주된 마스킹 방법으로 사용하지 마십시오.',
          },
          {
            q: '마스킹이 로컬 LLM 파이프라인을 눈에 띄게 느리게 만듭니까?',
            a: '전용 NER 기반 마스킹 단계는 일반적으로 LLM 자체가 요청을 처리하는 시간의 작은 일부만 소요되므로, LLM 추론 단계와 비교할 때 종단 간(end-to-end) 지연 시간이 상대적으로 거의 추가되지 않습니다.',
          },
          {
            q: '이러한 도구는 일반적으로 어떤 유형의 개인정보를 탐지할 수 있습니까?',
            a: '일반적인 범주에는 이름, 이메일 주소, 전화번호, 실제 주소, 다양한 ID 번호 형식이 포함됩니다. 지원 범위는 도구와 언어에 따라 다릅니다 — 특정 도구의 지원 개체 유형과 언어 지원 범위를 실제 데이터에 대해 확인한 후 신뢰하십시오.',
          },
          {
            q: '마스킹만으로 규제 준수 요건을 충족하기에 충분합니까?',
            a: '마스킹은 준수 프로그램이 일반적으로 필요로 하는 여러 통제 수단 중 하나입니다 — 노출을 줄여주지만, 데이터 처리, 보존, 처리 근거와 관련된 모든 요건을 그것만으로 충족하지는 못합니다. 마스킹을 넘어선 전체 그림에 대해서는 로컬 LLM이 GDPR 준수에 도움이 되는지 다루는 저희 가이드를 참고하십시오.',
          },
          {
            q: "클라우드 없이 작동하는 마스킹 소프트웨어는?",
            a: "Presidio, scrubadub, GLiNER 기반 모델 같은 오픈소스 라이브러리는 내 하드웨어에서 실행됩니다. 의존성과 모델을 한 번 내려받은 뒤에는 네트워크 연결이 필요 없으며, 네트워크를 끄고 파이프라인을 실행해 확인할 수 있습니다.",
          },
          {
            q: "LLM 출력에서 PII를 어떻게 탐지하나요?",
            a: "입력에 쓰는 것과 같은 탐지 도구를 모든 모델 응답에 실행하고, 탐지된 엔터티를 발급한 자리표시자와 대조하며, 검사에 실패하면 출력을 보류하세요. LLM 기반 검사는 주된 탐지기가 아니라 안전망으로 취급하세요.",
          },
        ],
      },
    },
  },
}
