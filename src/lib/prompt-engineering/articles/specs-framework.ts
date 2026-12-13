// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: specs-framework
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";

export const article: Partial<Record<Language, PEArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    theme: 'Frameworks',
    designSkin: 'hub',
    heroImage: '/images/specs-framework-overview-hero-en.webp',
    title: 'The SPECS Framework',
    intro: 'The SPECS Framework is a prompt structure that turns vague requests into precise specifications so that large language models produce more predictable, parseable outputs. In PromptQuorum, the SPECS Framework is available as a built-in option that any user can select and apply directly in the app.',
    publishDate: '2026-03-24',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    readTime: '8 min read',
    seoTitle: 'SPECS Framework 2026: Scope, Purpose, Examples',
    metaDescription: 'SPECS: Scope, Purpose, Examples, Constraints, Steps. Detailed prompt structure. Guide and best practices for outputs.',
    educationalLevel: 'Intermediate',
    leadAnswerBlock: 'SPECS is a prompt framework with five parts: Scope, Purpose, Examples, Constraints and Steps. It writes a prompt as a short requirements document, for tasks where the output must follow a fixed structure, such as data extraction, reports or code changes.',
    sections: {
      keyTakeaways: {
        title: 'Key Takeaways',
        isTldr: true,
        items: [
          'SPECS stands for Scope, Purpose, Examples, Constraints, Steps.',
          'Use it when another person, script or system has to work with the output; skip it for quick one-off questions.',
          'Name the output format and the allowed values, and show at least one input and output example.',
          'A specification makes outputs more consistent but does not guarantee them, so test and validate the results.',
        ],
      },
      whatIsSPECS: {
        title: 'What the SPECS Framework Is',
        snippets: [
          { type: 'in-one-sentence', text: 'SPECS is a specification-first prompt pattern that treats each prompt as a small requirements document, for tasks where accuracy, structure and repeatability matter more than open-ended creativity.' },
          { type: 'in-plain-terms', text: 'Write the prompt the way you would write a ticket, not the way you would send a chat message. When several people or systems run the same prompt, a specification keeps their results close together; a casual request leaves much more room for differences.' },
        ],
        content: [
          '**The SPECS Framework is a specification-first prompt pattern that treats every prompt like a mini requirements document instead of a casual chat message.** It is designed for tasks where accuracy, structure, and repeatability matter more than open-ended creativity. The pattern does not depend on one model: you can use it with hosted models such as GPT-6.3 Astra, Claude Opus 5.5 or Google Gemini, and with local LLMs. It reduces ambiguity in your instructions.',
          'SPECS is especially useful when different people or systems must run the same prompt and get consistent results. By turning the prompt into a clear specification, you make it easier to debug issues, compare model behavior, and enforce standards across your workflows.',
        ],
      },
      fiveComponents: {
        title: 'The Five SPECS Components',
        content: [
          '**A strong SPECS prompt defines all five components so that the model knows exactly what to do, why, and how to format the answer.** Each component focuses on a different part of the instruction.',
          'Typical definitions are:',
        ],
        items: [
          'Scope: What the task covers and what it explicitly does not cover.',
          'Purpose: The underlying goal or decision the output should support.',
          'Examples: One or more sample inputs and outputs to anchor the model.',
          'Constraints: Hard rules such as length limits, formats, or banned behaviors.',
          'Steps: The internal sequence the model should follow to reach the output.',
        ],
      },
      whySPECSIsUseful: {
        title: 'Why the SPECS Framework Is Useful',
        content: [
          '**The SPECS Framework is useful for analytical, operational, and integration tasks where you need machine-usable results, not just readable prose.** It reduces hidden assumptions and makes every part of the prompt explicit, which is essential for production workflows.',
          'Common benefits include:',
        ],
        items: [
          'Easier debugging, because you can adjust or test individual components of the specification.',
          'More stable outputs across models and runs, thanks to constraints and examples.',
          'Better fit for downstream processing, since the structure is known in advance.',
        ],
      },
      badVsGoodExample: {
        title: 'Example: Bad vs Good SPECS Prompt',
        content: [
          '**The difference between an unstructured request and a SPECS-based request becomes obvious when you look at the same task written both ways.** Here is an example for extracting information from text.',
          '**[Bad Prompt]**',
          '"Read this customer email and summarize the main points."',
          '**[Good Prompt]**',
          '"Scope: Analyze a single customer support email and extract key information relevant to our support team. Ignore marketing or sales opportunities. Purpose: Produce a structured summary that can be logged in our ticketing system and used by agents to respond faster. Examples: Input: \'I tried to reset my password twice today and the link expired both times…\' Output: {\"issue_type\": \"password_reset\", \"urgency\": \"medium\", \"summary\": \"Password reset link expires before user can complete reset\"} Constraints: Output must be valid JSON with the keys `issue_type`, `urgency`, and `summary`. Do not add extra fields. `urgency` must be one of: low, medium, high. Steps: 1) Identify the main issue, 2) infer urgency based on impact and frustration, 3) write a concise summary under 25 words."',
          'The SPECS version defines exactly what the model should output, how it should think, and how the result will be used.',
        ],
      },
      template: {
        title: 'A SPECS Prompt Template to Copy',
        content: [
          '**Copy this template and replace the text in square brackets.** Keep all five labels, even when one section is only a single line.',
        ],
        codeBlock: 'Scope: [what the task covers]. Out of scope: [what to ignore].\nPurpose: [the decision or next step the output supports].\nExamples:\nInput: [sample input]\nOutput: [sample output in the exact format you want]\nConstraints: [format, length, allowed values, what to do when data is missing]\nSteps: 1) [first step] 2) [second step] 3) [check the result against the constraints]',
      },
      whenToUse: {
        title: 'When to Use the SPECS Framework',
        content: [
          '**You should use the SPECS Framework when your primary goal is structured, reliable output rather than exploratory brainstorming.** This often includes:',
        ],
        items: [
          'Data extraction from emails, chats, or documents into fixed schemas.',
          'Code transformation, documentation generation, and refactoring with strict rules.',
          'Report generation where section headings, metrics, and formats are predefined.',
          'Any workflow where AI output feeds directly into another system or script.',
        ],
      },
      howPQImplements: {
        title: 'How PromptQuorum Implements the SPECS Framework',
        content: [
          '**PromptQuorum is a multi-model AI dispatch tool that offers the SPECS Framework as one of its built-in prompt structures so users can design specification-style prompts without building them from scratch.** When you choose SPECS in PromptQuorum, the app exposes dedicated fields for Scope, Purpose, Examples, Constraints, and Steps and then assembles them into a single, well-structured instruction.',
          'Within PromptQuorum, the SPECS Framework lets you:',
        ],
        items: [
          'Capture each component in a separate field so the specification stays readable and easy to edit.',
          'Apply the same SPECS-based prompt to multiple models in parallel, making it easy to compare how different vendors handle strict formats.',
          'Save and share SPECS templates for recurring workflows such as ticket summaries, report generation, or code reviews.',
        ],
      },
      usingSpecsWithOthers: {
        title: 'Using SPECS with Other Frameworks',
        content: [
          '**You should position the SPECS Framework as the backbone for structured outputs and combine it with other frameworks for complementary tasks.** A practical pattern is:',
        ],
        items: [
          'Use SPECS for anything that must produce predictable structures or feed into tools.',
          'Use creative frameworks like CRAFT for marketing and copywriting.',
          'Use reasoning-oriented frameworks like Analyze–Plan–Execute (APE) when you want visible intermediate reasoning.',
          'Use single-step general frameworks for quick tasks that don\'t justify a full specification.',
        ],
      },
      howToStart: {
        title: 'How to Use the SPECS Framework',
        numberedItems: [
          '**Scope: Define what the task covers and what it explicitly excludes, including any environment or domain context.** Example: \'You are a data analyst at a healthcare company. Patient privacy is critical — all queries must comply with HIPAA. Analyze medication adherence only; do not recommend treatment changes.\'',
          '**Purpose: State the underlying goal or decision the output should support.** Example: \'Identify which patient cohorts show low medication adherence in the last 90 days so the care team can prioritize outreach calls.\'',
          '**Examples: Provide 2–3 concrete examples of good output.** For analysis, show a sample output table or findings. For code generation, show working code that matches your style.',
          '**Constraints: List hard rules and preferences.** Example: \'Use only SQL (no Python). Query must run in under 5 seconds. Output must be anonymized (no patient names).\'',
          '**Steps: Specify the internal sequence the model should follow to reach the output.** Example: \'1) Identify the relevant cohort, 2) calculate the adherence rate per patient, 3) flag patients below the 80% threshold, 4) return results as a ranked table.\'',
        ],
      },
      commonMistakes: {
        title: 'Common Mistakes in SPECS Prompts',
        items: [
          'Leaving out what is out of scope, so the model adds work you did not ask for.',
          'Giving one example that only covers the easy case. Add an edge case, such as missing or conflicting data.',
          'Writing constraints that contradict the examples, such as a 25-word limit next to a 60-word sample.',
          'Saying nothing about missing information. State whether the model should return null, ask a question or stop.',
          'Packing several unrelated tasks into one specification. Split them into separate prompts.',
          'Changing the prompt without re-running it on the same test inputs.',
        ],
      },
      faq: {
        title: 'SPECS Framework FAQ',
        faqs: [
          { q: 'What does SPECS stand for in prompt engineering?', a: 'SPECS stands for Scope, Purpose, Examples, Constraints and Steps. The acronym is not standardised: other sources use the same letters for different parts, so check which definition a guide means.' },
          { q: 'What are specs, and is SPECS the same thing?', a: '"Specs" is short for specifications: the technical data of a device, or a document that states what a product must do. The SPECS Framework borrows the second idea and applies it to a single prompt.' },
          { q: 'Is SPECS the same as spec-driven development or a testing framework?', a: 'No. Spec-driven development tools such as [Kiro](https://kiro.dev/docs/specs/) keep specification files that plan software features and bug fixes, and [specs2](https://specs2.org/) is a testing library for Scala. SPECS is a structure for writing one prompt.' },
          { q: 'How long should a SPECS prompt be?', a: 'As long as needed to remove open questions, and no longer. A simple extraction task fits in a few lines. If the prompt covers several independent tasks, split it into separate specifications.' },
          { q: 'How many examples should a SPECS prompt include?', a: 'One example shows the format; several varied ones show how to handle edge cases. For Claude models, [Anthropic recommends 3–5 examples](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).' },
          { q: 'Does a SPECS prompt guarantee valid JSON?', a: 'No. An instruction in a prompt does not guarantee the format. Where your provider offers [structured output or JSON mode](/prompt-engineering/structured-output-and-json-mode), use it, and validate the result in your code.' },
        ],
      },
      relatedReading: {
        title: 'Related Reading',
        items: [
          '[Which Prompt Framework Should You Use?](/prompt-engineering/which-prompt-framework-should-you-use)',
          '[CO-STAR Prompt Framework](/prompt-engineering/co-star-framework)',
          '[RISEN Framework](/prompt-engineering/risen-framework)',
          '[Build Your Own Prompt Framework](/prompt-engineering/build-your-own-prompt-framework)',
          '[APE Framework: Analyze, Plan, Execute](/prompt-engineering/ape-framework)',
          '[Structured Output and JSON Mode](/prompt-engineering/structured-output-and-json-mode)',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    theme: 'Frameworks',
    designSkin: 'hub',
    heroImage: '/images/specs-framework-overview-hero-de.webp',
    title: 'Das SPECS-Framework',
    intro: 'Das SPECS-Framework ist eine Prompt-Struktur, die vage Anfragen in präzise Spezifikationen verwandelt, damit große Sprachmodelle besser vorhersagbare, maschinell verwertbare Ausgaben erzeugen. In PromptQuorum steht das SPECS-Framework als integrierte Option zur Verfügung, die jeder Nutzer direkt in der App auswählen und anwenden kann.',
    publishDate: '2026-03-24',
    dateModified: '2026-12-13',
    readTime: '8 Min. Lesezeit',
    seoTitle: 'SPECS-Framework 2026: präzise Prompt-Struktur',
    metaDescription: 'SPECS: Scope, Purpose, Examples, Constraints, Steps. Detaillierte Prompt-Struktur mit Leitfaden und Best Practices für vorhersagbare Ausgaben.',
    educationalLevel: 'Intermediate',
    leadAnswerBlock: 'SPECS ist ein Prompt-Framework aus fünf Teilen: Scope, Purpose, Examples, Constraints und Steps. Es formuliert einen Prompt als kurzes Anforderungsdokument – für Aufgaben mit fester Ausgabestruktur wie Datenextraktion, Berichte oder Codeänderungen.',
    sections: {
      keyTakeaways: {
        title: 'Zusammenfassung',
        isTldr: true,
        items: [
          'SPECS steht für Scope, Purpose, Examples, Constraints, Steps.',
          'Nutzen Sie es, wenn eine andere Person, ein Skript oder ein System mit der Ausgabe weiterarbeitet; für kurze Einzelfragen ist es unnötig.',
          'Nennen Sie Ausgabeformat und erlaubte Werte und zeigen Sie mindestens ein Beispiel mit Eingabe und Ausgabe.',
          'Eine Spezifikation macht Ausgaben einheitlicher, garantiert sie aber nicht. Testen und validieren Sie die Ergebnisse.',
        ],
      },
      whatIsSPECS: {
        title: 'Was das SPECS-Framework ist',
        snippets: [
          { type: 'in-one-sentence', text: 'SPECS ist ein spezifikationsorientiertes Prompt-Muster, das jeden Prompt wie ein kleines Anforderungsdokument behandelt — für Aufgaben, bei denen Genauigkeit, Struktur und Wiederholbarkeit wichtiger sind als offene Kreativität.' },
          { type: 'in-plain-terms', text: 'Schreiben Sie den Prompt so, wie Sie ein Ticket schreiben würden, nicht wie eine Chatnachricht. Wenn mehrere Personen oder Systeme denselben Prompt ausführen, hält eine Spezifikation die Ergebnisse nah beieinander — eine lockere Anfrage lässt deutlich mehr Abweichungen zu.' },
        ],
        content: [
          '**Das SPECS-Framework ist ein spezifikationsorientiertes Prompt-Muster, das jeden Prompt wie ein kleines Anforderungsdokument behandelt statt wie eine beiläufige Chat-Nachricht.** Es ist für Aufgaben gedacht, bei denen Genauigkeit, Struktur und Wiederholbarkeit wichtiger sind als offene Kreativität. Das Muster hängt nicht von einem bestimmten Modell ab: Sie können es mit gehosteten Modellen wie GPT-6.3 Astra, Claude Opus 5.5 oder Google Gemini und mit lokalen LLMs einsetzen. Es verringert die Mehrdeutigkeit Ihrer Anweisungen.',
          'SPECS ist besonders nützlich, wenn verschiedene Personen oder Systeme denselben Prompt ausführen und konsistente Ergebnisse erhalten müssen. Indem Sie den Prompt in eine klare Spezifikation verwandeln, erleichtern Sie das Debuggen von Problemen, den Vergleich des Modellverhaltens und die Durchsetzung von Standards in Ihren Workflows.',
        ],
      },
      fiveComponents: {
        title: 'Die fünf SPECS-Komponenten',
        content: [
          '**Ein guter SPECS-Prompt definiert alle fünf Komponenten, damit das Modell genau weiß, was zu tun ist, warum und wie die Antwort zu formatieren ist.** Jede Komponente konzentriert sich auf einen anderen Teil der Anweisung.',
          'Typische Definitionen sind:',
        ],
        items: [
          'Scope (Umfang): Was die Aufgabe abdeckt und was ausdrücklich nicht.',
          'Purpose (Zweck): Das zugrunde liegende Ziel oder die Entscheidung, die die Ausgabe unterstützen soll.',
          'Examples (Beispiele): Ein oder mehrere Beispiel-Ein- und -Ausgaben, um das Modell zu verankern.',
          'Constraints (Einschränkungen): Harte Regeln wie Längenlimits, Formate oder verbotene Verhaltensweisen.',
          'Steps (Schritte): Die interne Abfolge, der das Modell folgen soll, um zur Ausgabe zu gelangen.',
        ],
      },
      whySPECSIsUseful: {
        title: 'Warum das SPECS-Framework nützlich ist',
        content: [
          '**Das SPECS-Framework ist nützlich für analytische, operative und Integrationsaufgaben, bei denen Sie maschinell verwertbare Ergebnisse benötigen, nicht nur lesbaren Text.** Es reduziert verborgene Annahmen und macht jeden Teil des Prompts explizit, was für Produktions-Workflows entscheidend ist.',
          'Häufige Vorteile sind:',
        ],
        items: [
          'Einfacheres Debuggen, da Sie einzelne Komponenten der Spezifikation anpassen oder testen können.',
          'Stabilere Ausgaben über Modelle und Durchläufe hinweg, dank Einschränkungen und Beispielen.',
          'Bessere Eignung für die Weiterverarbeitung, da die Struktur im Voraus bekannt ist.',
        ],
      },
      badVsGoodExample: {
        title: 'Beispiel: schlechter vs. guter SPECS-Prompt',
        content: [
          '**Der Unterschied zwischen einer unstrukturierten Anfrage und einer SPECS-basierten Anfrage wird deutlich, wenn Sie dieselbe Aufgabe in beiden Formen sehen.** Hier ein Beispiel für das Extrahieren von Informationen aus Text.',
          '**[Schlechter Prompt]**',
          '"Lies diese Kunden-E-Mail und fasse die wichtigsten Punkte zusammen."',
          '**[Guter Prompt]**',
          '"Scope: Analysiere eine einzelne Kundensupport-E-Mail und extrahiere die für unser Support-Team relevanten Schlüsselinformationen. Ignoriere Marketing- oder Verkaufschancen. Purpose: Erstelle eine strukturierte Zusammenfassung, die in unserem Ticketsystem protokolliert und von Agenten für schnellere Antworten genutzt werden kann. Examples: Eingabe: \'Ich habe heute zweimal versucht, mein Passwort zurückzusetzen, und der Link ist beide Male abgelaufen…\' Ausgabe: {"issue_type": "password_reset", "urgency": "medium", "summary": "Der Zurücksetzungs-Link läuft ab, bevor der Nutzer den Vorgang abschließt"} Constraints: Die Ausgabe muss gültiges JSON mit den Schlüsseln `issue_type`, `urgency` und `summary` sein. Füge keine zusätzlichen Felder hinzu. `urgency` muss einer von folgenden sein: low, medium, high. Steps: 1) Identifiziere das Hauptproblem, 2) leite die Dringlichkeit aus Auswirkung und Frustration ab, 3) schreibe eine prägnante Zusammenfassung unter 25 Wörtern."',
          'Die SPECS-Version definiert genau, was das Modell ausgeben soll, wie es denken soll und wie das Ergebnis verwendet wird.',
        ],
      },
      template: {
        title: 'SPECS-Prompt-Vorlage zum Kopieren',
        content: [
          '**Kopieren Sie diese Vorlage und ersetzen Sie den Text in eckigen Klammern.** Behalten Sie alle fünf Bezeichnungen bei, auch wenn ein Abschnitt nur eine Zeile umfasst.',
        ],
        codeBlock: 'Scope: [was die Aufgabe abdeckt]. Nicht Teil der Aufgabe: [was zu ignorieren ist].\nPurpose: [welche Entscheidung oder welchen nächsten Schritt die Ausgabe unterstützt].\nExamples:\nEingabe: [Beispieleingabe]\nAusgabe: [Beispielausgabe genau im gewünschten Format]\nConstraints: [Format, Länge, erlaubte Werte, Verhalten bei fehlenden Daten]\nSteps: 1) [erster Schritt] 2) [zweiter Schritt] 3) [Ergebnis gegen die Constraints prüfen]',
      },
      whenToUse: {
        title: 'Wann Sie das SPECS-Framework verwenden sollten',
        content: [
          '**Sie sollten das SPECS-Framework verwenden, wenn Ihr Hauptziel strukturierte, zuverlässige Ausgaben statt explorativem Brainstorming sind.** Das umfasst häufig:',
        ],
        items: [
          'Datenextraktion aus E-Mails, Chats oder Dokumenten in feste Schemas.',
          'Code-Transformation, Dokumentationserstellung und Refactoring mit strikten Regeln.',
          'Berichterstellung, bei der Überschriften, Kennzahlen und Formate vordefiniert sind.',
          'Jeden Workflow, bei dem die KI-Ausgabe direkt in ein anderes System oder Skript einfließt.',
        ],
      },
      howPQImplements: {
        title: 'Wie PromptQuorum das SPECS-Framework umsetzt',
        content: [
          '**PromptQuorum ist ein Multi-Model-AI-Dispatch-Tool, das das SPECS-Framework als eine seiner integrierten Prompt-Strukturen anbietet, damit Nutzer Spezifikations-Prompts entwerfen können, ohne sie von Grund auf neu zu erstellen.** Wenn Sie in PromptQuorum SPECS wählen, zeigt die App eigene Felder für Scope, Purpose, Examples, Constraints und Steps an und fügt sie zu einer einzigen, gut strukturierten Anweisung zusammen.',
          'Innerhalb von PromptQuorum ermöglicht Ihnen das SPECS-Framework:',
        ],
        items: [
          'Jede Komponente in einem separaten Feld zu erfassen, damit die Spezifikation lesbar und leicht zu bearbeiten bleibt.',
          'Denselben SPECS-basierten Prompt parallel auf mehrere Modelle anzuwenden, was den Vergleich erleichtert, wie verschiedene Anbieter strikte Formate handhaben.',
          'SPECS-Vorlagen für wiederkehrende Workflows wie Ticket-Zusammenfassungen, Berichterstellung oder Code-Reviews zu speichern und zu teilen.',
        ],
      },
      usingSpecsWithOthers: {
        title: 'SPECS mit anderen Frameworks kombinieren',
        content: [
          '**Sie sollten das SPECS-Framework als Rückgrat für strukturierte Ausgaben positionieren und es für ergänzende Aufgaben mit anderen Frameworks kombinieren.** Ein praktisches Muster ist:',
        ],
        items: [
          'Verwenden Sie SPECS für alles, was vorhersagbare Strukturen erzeugen oder in Tools einfließen muss.',
          'Verwenden Sie kreative Frameworks wie CRAFT für Marketing und Texterstellung.',
          'Verwenden Sie reasoning-orientierte Frameworks wie Analyze–Plan–Execute (APE), wenn Sie sichtbare Zwischenschritte wünschen.',
          'Verwenden Sie einfache Single-Step-Frameworks für schnelle Aufgaben, die keine vollständige Spezifikation rechtfertigen.',
        ],
      },
      howToStart: {
        title: 'So verwenden Sie das SPECS-Framework',
        numberedItems: [
          '**Scope: Definieren Sie, was die Aufgabe abdeckt und was ausdrücklich ausgeschlossen ist, einschließlich relevanter Umgebungs- oder Domänenaspekte.** Beispiel: \'Sie sind Datenanalyst in einem Gesundheitsunternehmen. Der Patientendatenschutz ist entscheidend — alle Abfragen müssen HIPAA entsprechen. Analysieren Sie ausschließlich die Medikamententreue; empfehlen Sie keine Behandlungsänderungen.\'',
          '**Purpose: Nennen Sie das Ziel oder die Entscheidung, die die Ausgabe unterstützen soll.** Beispiel: \'Identifizieren Sie, welche Patientenkohorten in den letzten 90 Tagen eine geringe Medikamententreue zeigen, damit das Behandlungsteam Anrufe priorisieren kann.\'',
          '**Examples: Geben Sie 2–3 konkrete Beispiele für gute Ausgaben.** Zeigen Sie für Analysen eine Beispieltabelle oder Befunde. Zeigen Sie für die Codegenerierung funktionierenden Code, der Ihrem Stil entspricht.',
          '**Constraints: Listen Sie harte Regeln und Präferenzen auf.** Beispiel: \'Verwenden Sie nur SQL (kein Python). Die Abfrage muss in unter 5 Sekunden laufen. Die Ausgabe muss anonymisiert sein (keine Patientennamen).\'',
          '**Steps: Legen Sie die interne Abfolge fest, der das Modell folgen soll, um zur Ausgabe zu gelangen.** Beispiel: \'1) Identifizieren Sie die relevante Kohorte, 2) berechnen Sie die Adhärenzrate pro Patient, 3) markieren Sie Patienten unter der 80-%-Schwelle, 4) geben Sie die Ergebnisse als Rangliste zurück.\'',
        ],
      },
      commonMistakes: {
        title: 'Häufige Fehler in SPECS-Prompts',
        items: [
          'Nicht angeben, was außerhalb des Umfangs liegt. Das Modell ergänzt dann Arbeit, die Sie nicht verlangt haben.',
          'Nur ein Beispiel für den einfachen Fall geben. Ergänzen Sie einen Sonderfall, etwa fehlende oder widersprüchliche Daten.',
          'Constraints schreiben, die den Beispielen widersprechen, etwa ein 25-Wörter-Limit neben einem Muster mit 60 Wörtern.',
          'Fehlende Informationen nicht regeln. Legen Sie fest, ob das Modell null zurückgeben, nachfragen oder abbrechen soll.',
          'Mehrere unabhängige Aufgaben in eine Spezifikation packen. Teilen Sie sie auf getrennte Prompts auf.',
          'Den Prompt ändern, ohne ihn erneut mit denselben Testeingaben laufen zu lassen.',
        ],
      },
      faq: {
        title: 'Häufige Fragen zum SPECS-Framework',
        faqs: [
          { q: 'Wofür steht SPECS beim Prompt Engineering?', a: 'SPECS steht für Scope, Purpose, Examples, Constraints und Steps. Das Akronym ist nicht genormt: Andere Quellen belegen dieselben Buchstaben anders. Prüfen Sie daher, welche Definition ein Leitfaden meint.' },
          { q: 'Was sind Specs, und ist SPECS dasselbe?', a: '„Specs“ ist die Kurzform von Spezifikationen: die technischen Daten eines Geräts oder ein Dokument, das festlegt, was ein Produkt leisten muss. Das SPECS-Framework übernimmt die zweite Idee und wendet sie auf einen einzelnen Prompt an.' },
          { q: 'Ist SPECS dasselbe wie Spec-driven Development oder ein Test-Framework?', a: 'Nein. Werkzeuge für Spec-driven Development wie [Kiro](https://kiro.dev/docs/specs/) führen Spezifikationsdateien zur Planung von Funktionen und Fehlerbehebungen, und [specs2](https://specs2.org/) ist eine Testbibliothek für Scala. SPECS ist eine Struktur für einen einzelnen Prompt.' },
          { q: 'Wie lang sollte ein SPECS-Prompt sein?', a: 'So lang, dass keine offenen Fragen bleiben, und nicht länger. Eine einfache Extraktion passt in wenige Zeilen. Enthält der Prompt mehrere unabhängige Aufgaben, teilen Sie ihn in getrennte Spezifikationen auf.' },
          { q: 'Wie viele Beispiele gehören in einen SPECS-Prompt?', a: 'Ein Beispiel zeigt das Format, mehrere unterschiedliche zeigen den Umgang mit Sonderfällen. Für Claude-Modelle [empfiehlt Anthropic 3–5 Beispiele](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).' },
          { q: 'Garantiert ein SPECS-Prompt gültiges JSON?', a: 'Nein. Eine Anweisung im Prompt garantiert das Format nicht. Wenn Ihr Anbieter [strukturierte Ausgaben oder einen JSON-Modus](/de/prompt-engineering/structured-output-and-json-mode) anbietet, nutzen Sie ihn und validieren Sie das Ergebnis im Code.' },
        ],
      },
      relatedReading: {
        title: 'Weiterführende Lektüre',
        items: [
          '[Welches Prompt-Framework sollten Sie verwenden?](/de/prompt-engineering/which-prompt-framework-should-you-use)',
          '[CO-STAR Prompt-Framework](/de/prompt-engineering/co-star-framework)',
          '[RISEN Framework](/de/prompt-engineering/risen-framework)',
          '[Eigenes Prompt-Framework erstellen](/de/prompt-engineering/build-your-own-prompt-framework)',
          '[APE-Framework: Analyze, Plan, Execute](/de/prompt-engineering/ape-framework)',
          '[Strukturierte Ausgaben und JSON-Modus](/de/prompt-engineering/structured-output-and-json-mode)',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    theme: 'Frameworks',
    designSkin: 'hub',
    heroImage: '/images/specs-framework-overview-hero-es.webp',
    title: 'El Framework SPECS',
    intro: 'El Framework SPECS es una estructura de prompts que convierte solicitudes vagas en especificaciones precisas para que los grandes modelos de lenguaje produzcan salidas más predecibles y procesables. En PromptQuorum, el Framework SPECS está disponible como una opción integrada que cualquier usuario puede seleccionar y aplicar directamente en la app.',
    publishDate: '2026-03-24',
    dateModified: '2026-12-13',
    readTime: '8 min de lectura',
    seoTitle: 'Framework SPECS 2026: estructura de prompts precisa',
    metaDescription: 'SPECS: Scope, Purpose, Examples, Constraints, Steps. Estructura de prompts detallada con guía y buenas prácticas para salidas predecibles.',
    educationalLevel: 'Intermediate',
    leadAnswerBlock: 'SPECS es un framework de prompts de cinco partes: Scope, Purpose, Examples, Constraints y Steps. Redacta el prompt como un breve documento de requisitos, para tareas con una estructura de salida fija, como extracción de datos, informes o cambios de código.',
    sections: {
      keyTakeaways: {
        title: 'Puntos clave',
        isTldr: true,
        items: [
          'SPECS significa Scope, Purpose, Examples, Constraints, Steps (alcance, propósito, ejemplos, restricciones y pasos).',
          'Úsalo cuando otra persona, un script o un sistema vaya a usar la salida; no hace falta para una pregunta puntual.',
          'Indica el formato de salida y los valores permitidos, y muestra al menos un ejemplo de entrada y salida.',
          'Una especificación hace las salidas más consistentes, pero no las garantiza: prueba y valida los resultados.',
        ],
      },
      whatIsSPECS: {
        title: 'Qué es el Framework SPECS',
        snippets: [
          { type: 'in-one-sentence', text: 'SPECS es un patrón de prompt orientado a la especificación que trata cada prompt como un pequeño documento de requisitos, para tareas donde la precisión, la estructura y la repetibilidad importan más que la creatividad abierta.' },
          { type: 'in-plain-terms', text: 'Escribe el prompt como escribirías un ticket, no como enviarías un mensaje de chat. Cuando varias personas o sistemas ejecutan el mismo prompt, una especificación mantiene sus resultados parecidos; una petición informal deja mucho más margen para las diferencias.' },
        ],
        content: [
          '**El Framework SPECS es un patrón de prompts orientado a la especificación que trata cada prompt como un mini documento de requisitos en lugar de un mensaje de chat informal.** Está diseñado para tareas donde la precisión, la estructura y la repetibilidad importan más que la creatividad abierta. El patrón no depende de un modelo concreto: puedes usarlo con modelos alojados como GPT-6.3 Astra, Claude Opus 5.5 o Google Gemini, y con LLM locales. Reduce la ambigüedad de tus instrucciones.',
          'SPECS es especialmente útil cuando distintas personas o sistemas deben ejecutar el mismo prompt y obtener resultados consistentes. Al convertir el prompt en una especificación clara, facilitas la depuración de problemas, la comparación del comportamiento de los modelos y el cumplimiento de estándares en tus flujos de trabajo.',
        ],
      },
      fiveComponents: {
        title: 'Los cinco componentes de SPECS',
        content: [
          '**Un buen prompt SPECS define los cinco componentes para que el modelo sepa exactamente qué hacer, por qué y cómo dar formato a la respuesta.** Cada componente se centra en una parte distinta de la instrucción.',
          'Las definiciones habituales son:',
        ],
        items: [
          'Scope (alcance): qué abarca la tarea y qué queda explícitamente fuera.',
          'Purpose (propósito): el objetivo o la decisión que debe respaldar la salida.',
          'Examples (ejemplos): una o más entradas y salidas de muestra para guiar al modelo.',
          'Constraints (restricciones): reglas estrictas como límites de longitud, formatos o comportamientos prohibidos.',
          'Steps (pasos): la secuencia interna que el modelo debe seguir para llegar a la salida.',
        ],
      },
      whySPECSIsUseful: {
        title: 'Por qué el Framework SPECS es útil',
        content: [
          '**El Framework SPECS es útil para tareas analíticas, operativas y de integración donde necesitas resultados utilizables por una máquina, no solo prosa legible.** Reduce las suposiciones ocultas y hace explícita cada parte del prompt, algo esencial para los flujos de trabajo en producción.',
          'Entre sus beneficios habituales están:',
        ],
        items: [
          'Depuración más sencilla, porque puedes ajustar o probar componentes individuales de la especificación.',
          'Salidas más estables entre modelos y ejecuciones, gracias a las restricciones y los ejemplos.',
          'Mejor encaje con el procesamiento posterior, ya que la estructura se conoce de antemano.',
        ],
      },
      badVsGoodExample: {
        title: 'Ejemplo: prompt SPECS malo vs bueno',
        content: [
          '**La diferencia entre una solicitud sin estructura y una basada en SPECS se hace evidente cuando ves la misma tarea escrita de ambas formas.** Aquí tienes un ejemplo para extraer información de un texto.',
          '**[Prompt malo]**',
          '"Lee este correo de un cliente y resume los puntos principales."',
          '**[Prompt bueno]**',
          '"Scope: Analiza un único correo de soporte al cliente y extrae la información clave relevante para nuestro equipo de soporte. Ignora oportunidades de marketing o ventas. Purpose: Produce un resumen estructurado que pueda registrarse en nuestro sistema de tickets y que ayude a los agentes a responder más rápido. Examples: Entrada: \'Intenté restablecer mi contraseña dos veces hoy y el enlace caducó las dos veces…\' Salida: {"issue_type": "password_reset", "urgency": "medium", "summary": "El enlace de restablecimiento caduca antes de que el usuario complete el proceso"} Constraints: La salida debe ser JSON válido con las claves `issue_type`, `urgency` y `summary`. No añadas campos adicionales. `urgency` debe ser uno de: low, medium, high. Steps: 1) Identifica el problema principal, 2) infiere la urgencia según el impacto y la frustración, 3) escribe un resumen conciso de menos de 25 palabras."',
          'La versión SPECS define exactamente qué debe producir el modelo, cómo debe razonar y cómo se usará el resultado.',
        ],
      },
      template: {
        title: 'Plantilla de prompt SPECS para copiar',
        content: [
          '**Copia esta plantilla y sustituye el texto entre corchetes.** Mantén las cinco etiquetas, aunque una sección sea de una sola línea.',
        ],
        codeBlock: 'Scope: [qué cubre la tarea]. Fuera de alcance: [qué ignorar].\nPurpose: [la decisión o el siguiente paso que respalda la salida].\nExamples:\nEntrada: [entrada de muestra]\nSalida: [salida de muestra en el formato exacto que quieres]\nConstraints: [formato, longitud, valores permitidos, qué hacer si faltan datos]\nSteps: 1) [primer paso] 2) [segundo paso] 3) [comprobar el resultado contra las restricciones]',
      },
      whenToUse: {
        title: 'Cuándo usar el Framework SPECS',
        content: [
          '**Deberías usar el Framework SPECS cuando tu objetivo principal es una salida estructurada y fiable, no la lluvia de ideas exploratoria.** Esto suele incluir:',
        ],
        items: [
          'Extracción de datos de correos, chats o documentos hacia esquemas fijos.',
          'Transformación de código, generación de documentación y refactorización con reglas estrictas.',
          'Generación de informes donde los encabezados, las métricas y los formatos están predefinidos.',
          'Cualquier flujo de trabajo donde la salida de la IA alimenta directamente a otro sistema o script.',
        ],
      },
      howPQImplements: {
        title: 'Cómo implementa PromptQuorum el Framework SPECS',
        content: [
          '**PromptQuorum es una herramienta de dispatch de IA multimodelo que ofrece el Framework SPECS como una de sus estructuras de prompts integradas, para que los usuarios diseñen prompts tipo especificación sin construirlos desde cero.** Cuando eliges SPECS en PromptQuorum, la app muestra campos dedicados para Scope, Purpose, Examples, Constraints y Steps y luego los ensambla en una única instrucción bien estructurada.',
          'Dentro de PromptQuorum, el Framework SPECS te permite:',
        ],
        items: [
          'Capturar cada componente en un campo aparte para que la especificación se mantenga legible y fácil de editar.',
          'Aplicar el mismo prompt basado en SPECS a varios modelos en paralelo, lo que facilita comparar cómo manejan los distintos proveedores los formatos estrictos.',
          'Guardar y compartir plantillas SPECS para flujos recurrentes como resúmenes de tickets, generación de informes o revisiones de código.',
        ],
      },
      usingSpecsWithOthers: {
        title: 'Usar SPECS con otros frameworks',
        content: [
          '**Deberías posicionar el Framework SPECS como la columna vertebral de las salidas estructuradas y combinarlo con otros frameworks para tareas complementarias.** Un patrón práctico es:',
        ],
        items: [
          'Usa SPECS para todo lo que deba producir estructuras predecibles o alimentar herramientas.',
          'Usa frameworks creativos como CRAFT para marketing y redacción publicitaria.',
          'Usa frameworks orientados al razonamiento como Analizar–Planificar–Ejecutar (APE) cuando quieras ver el razonamiento intermedio.',
          'Usa frameworks generales de un solo paso para tareas rápidas que no justifican una especificación completa.',
        ],
      },
      howToStart: {
        title: 'Cómo usar el Framework SPECS',
        numberedItems: [
          '**Scope: Define qué cubre la tarea y qué queda explícitamente excluido, incluyendo el entorno o dominio relevante.** Ejemplo: \'Eres un analista de datos en una empresa de salud. La privacidad del paciente es crítica — todas las consultas deben cumplir con HIPAA. Analiza únicamente la adherencia a la medicación; no recomiendes cambios de tratamiento.\'',
          '**Purpose: Indica el objetivo o la decisión subyacente que la salida debe respaldar.** Ejemplo: \'Identifica qué cohortes de pacientes muestran baja adherencia a la medicación en los últimos 90 días para que el equipo de atención priorice las llamadas de seguimiento.\'',
          '**Examples (ejemplos): Aporta 2–3 ejemplos concretos de buena salida.** Para análisis, muestra una tabla o hallazgos de muestra. Para generación de código, muestra código funcional que siga tu estilo.',
          '**Constraints (restricciones): Enumera reglas y preferencias estrictas.** Ejemplo: \'Usa solo SQL (nada de Python). La consulta debe ejecutarse en menos de 5 segundos. La salida debe estar anonimizada (sin nombres de pacientes).\'',
          '**Steps: Especifica la secuencia interna que el modelo debe seguir para llegar a la salida.** Ejemplo: \'1) Identifica la cohorte relevante, 2) calcula la tasa de adherencia por paciente, 3) marca a los pacientes por debajo del umbral del 80%, 4) devuelve los resultados como una tabla clasificada.\'',
        ],
      },
      commonMistakes: {
        title: 'Errores comunes en prompts SPECS',
        items: [
          'No decir qué queda fuera del alcance, con lo que el modelo añade trabajo que no pediste.',
          'Dar un solo ejemplo que cubre el caso fácil. Añade un caso límite, como datos ausentes o contradictorios.',
          'Escribir restricciones que contradicen los ejemplos, como un límite de 25 palabras junto a una muestra de 60.',
          'No decir nada sobre la información que falta. Indica si el modelo debe devolver null, preguntar o detenerse.',
          'Meter varias tareas sin relación en una sola especificación. Sepáralas en prompts distintos.',
          'Cambiar el prompt sin volver a probarlo con las mismas entradas.',
        ],
      },
      faq: {
        title: 'Preguntas frecuentes sobre SPECS',
        faqs: [
          { q: '¿Qué significa SPECS en prompt engineering?', a: 'SPECS significa Scope, Purpose, Examples, Constraints y Steps. El acrónimo no está normalizado: otras fuentes usan las mismas letras para partes distintas, así que comprueba qué definición sigue cada guía.' },
          { q: '¿Qué son las specs y qué relación tienen con SPECS?', a: '«Specs» es la abreviatura en inglés de especificaciones: las características técnicas de un dispositivo o un documento que indica qué debe hacer un producto. El framework SPECS toma esta segunda idea y la aplica a un solo prompt.' },
          { q: '¿Es SPECS lo mismo que el spec-driven development o un framework de pruebas?', a: 'No. Las herramientas de spec-driven development como [Kiro](https://kiro.dev/docs/specs/) mantienen archivos de especificación para planificar funciones y correcciones, y [specs2](https://specs2.org/) es una biblioteca de pruebas para Scala. SPECS es una estructura para escribir un prompt.' },
          { q: '¿Qué longitud debe tener un prompt SPECS?', a: 'La necesaria para no dejar preguntas abiertas, y no más. Una extracción sencilla cabe en pocas líneas. Si el prompt abarca varias tareas independientes, divídelo en especificaciones separadas.' },
          { q: '¿Cuántos ejemplos debe incluir un prompt SPECS?', a: 'Un ejemplo muestra el formato; varios distintos muestran cómo tratar los casos límite. Para los modelos Claude, [Anthropic recomienda entre 3 y 5 ejemplos](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).' },
          { q: '¿Un prompt SPECS garantiza un JSON válido?', a: 'No. Una instrucción en el prompt no garantiza el formato. Si tu proveedor ofrece [salida estructurada o modo JSON](/es/prompt-engineering/structured-output-and-json-mode), úsalo y valida el resultado en tu código.' },
        ],
      },
      relatedReading: {
        title: 'Lectura relacionada',
        items: [
          '[¿Qué framework de prompts deberías usar?](/es/prompt-engineering/which-prompt-framework-should-you-use)',
          '[CO-STAR Prompt Framework](/es/prompt-engineering/co-star-framework)',
          '[RISEN Framework](/es/prompt-engineering/risen-framework)',
          '[Construye tu propio framework de prompts](/es/prompt-engineering/build-your-own-prompt-framework)',
          '[Framework APE: analizar, planificar, ejecutar](/es/prompt-engineering/ape-framework)',
          '[Salida estructurada y modo JSON](/es/prompt-engineering/structured-output-and-json-mode)',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    theme: 'Frameworks',
    designSkin: 'hub',
    heroImage: '/images/specs-framework-overview-hero-zh.webp',
    title: 'SPECS 框架',
    intro: 'SPECS 框架是一种提示词结构，可将模糊的请求转化为精确的规范，使大语言模型产出更可预测、可解析的输出。在 PromptQuorum 中，SPECS 框架作为内置选项提供，任何用户都可以直接在应用中选择并应用它。',
    publishDate: '2026-03-24',
    dateModified: '2026-12-13',
    readTime: '8 分钟阅读',
    seoTitle: 'SPECS 框架 2026：精确的提示词结构',
    metaDescription: 'SPECS：Scope、Purpose、Examples、Constraints、Steps。详尽的提示词结构，附指南与最佳实践，助你获得可预测的输出。',
    educationalLevel: 'Intermediate',
    leadAnswerBlock: 'SPECS 是由五部分组成的提示词框架：Scope、Purpose、Examples、Constraints 和 Steps。它把提示词写成一份简短的需求文档，适用于数据提取、报告生成或代码修改等输出结构固定的任务。',
    sections: {
      keyTakeaways: {
        title: '核心要点',
        isTldr: true,
        items: [
          'SPECS 代表 Scope、Purpose、Examples、Constraints、Steps（范围、目的、示例、约束、步骤）。',
          '当他人、脚本或系统需要使用输出时采用它；一次性的简单提问无需使用。',
          '写明输出格式和允许的取值，并至少给出一组输入与输出示例。',
          '规范能让输出更一致，但不能保证结果，仍需测试和校验。',
        ],
      },
      whatIsSPECS: {
        title: '什么是 SPECS 框架',
        snippets: [
          { type: 'in-one-sentence', text: 'SPECS 是一种以规格说明为先的提示词模式，把每条提示词当作一份小型需求文档，适用于准确性、结构性和可重复性比开放式创意更重要的任务。' },
          { type: 'in-plain-terms', text: '把提示词当工单来写，而不是当聊天消息来发。当多个人或多个系统运行同一条提示词时，一份规格说明能让他们的结果比较接近；随口的请求则容易出现更大的差异。' },
        ],
        content: [
          '**SPECS 框架是一种面向规范的提示词模式，它将每个提示词视为一份微型需求文档，而不是随意的聊天消息。** 它专为那些精确性、结构性和可重复性比开放式创意更重要的任务而设计。该模式不依赖某个特定模型：它既可用于 GPT-6.3 Astra、Claude Opus 5.5 或 Google Gemini 等云端模型，也可用于本地 LLM。它能减少指令中的歧义。',
          '当不同的人或系统必须执行同一个提示词并获得一致的结果时，SPECS 尤其有用。通过将提示词转化为清晰的规范，你可以更轻松地排查问题、比较模型行为，并在工作流中保持标准一致。',
        ],
      },
      fiveComponents: {
        title: 'SPECS 的五个组成部分',
        content: [
          '**一个好的 SPECS 提示词会定义全部五个组成部分，使模型确切知道要做什么、为什么做，以及如何为回答设定格式。** 每个组成部分聚焦于指令的不同部分。',
          '常见的定义如下：',
        ],
        items: [
          'Scope（范围）：任务涵盖什么，以及明确排除什么。',
          'Purpose（目的）：输出应支持的目标或决策。',
          'Examples（示例）：一个或多个示例输入与输出，用于引导模型。',
          'Constraints（约束）：严格的规则，如长度限制、格式或禁止的行为。',
          'Steps（步骤）：模型为得出输出而应遵循的内部顺序。',
        ],
      },
      whySPECSIsUseful: {
        title: 'SPECS 框架为什么有用',
        content: [
          '**SPECS 框架适用于分析型、运营型和集成型任务，当你需要机器可用的结果而不仅仅是可读的文字时，它尤其有用。** 它减少了隐含假设，并使提示词的每个部分都明确化——这对生产环境的工作流至关重要。',
          '其常见的好处包括：',
        ],
        items: [
          '排查更简单，因为你可以单独调整或测试规范中的各个组成部分。',
          '得益于约束与示例，跨模型、跨运行的输出更稳定。',
          '与后续处理更契合，因为结构是事先已知的。',
        ],
      },
      badVsGoodExample: {
        title: '示例：糟糕的 SPECS 提示词 vs 优秀的 SPECS 提示词',
        content: [
          '**当你看到同一个任务用两种方式书写时，无结构请求与基于 SPECS 的请求之间的差异就一目了然。** 这里有一个从文本中提取信息的示例。',
          '**[糟糕的提示词]**',
          '"阅读这封客户邮件并总结要点。"',
          '**[优秀的提示词]**',
          '"Scope：分析单封客户支持邮件，提取与我们支持团队相关的关键信息。忽略营销或销售机会。Purpose：产出一份结构化摘要，可记录到我们的工单系统中，并帮助客服人员更快回复。Examples：输入：\'我今天尝试重置密码两次，链接两次都过期了……\' 输出：{"issue_type": "password_reset", "urgency": "medium", "summary": "重置链接在用户完成流程前就过期了"} Constraints：输出必须是有效的 JSON，包含 `issue_type`、`urgency` 和 `summary` 键。不要添加额外字段。`urgency` 必须为以下之一：low、medium、high。Steps：1) 识别主要问题，2) 根据影响和受挫程度推断紧急度，3) 写一份少于 25 个词的简明摘要。"',
          'SPECS 版本确切地定义了模型应产出什么、应如何推理，以及结果将如何被使用。',
        ],
      },
      template: {
        title: '可复制的 SPECS 提示词模板',
        content: [
          '**复制此模板并替换方括号中的内容。** 即使某一部分只有一行，也请保留全部五个标签。',
        ],
        codeBlock: 'Scope：[任务涵盖的内容]。不在范围内：[需要忽略的内容]。\nPurpose：[输出支持的决策或下一步]。\nExamples：\n输入：[示例输入]\n输出：[完全符合所需格式的示例输出]\nConstraints：[格式、长度、允许的取值、数据缺失时的处理方式]\nSteps：1) [第一步] 2) [第二步] 3) [对照约束检查结果]',
      },
      whenToUse: {
        title: '何时使用 SPECS 框架',
        content: [
          '**当你的主要目标是结构化、可靠的输出，而非探索性的头脑风暴时，你应当使用 SPECS 框架。** 这通常包括：',
        ],
        items: [
          '将邮件、聊天或文档中的数据提取到固定模式。',
          '带有严格规则的代码转换、文档生成与重构。',
          '标题、指标和格式均已预定义的报告生成。',
          '任何 AI 输出直接馈入另一个系统或脚本的工作流。',
        ],
      },
      howPQImplements: {
        title: 'PromptQuorum 如何实现 SPECS 框架',
        content: [
          '**PromptQuorum 是一款多模型 AI 调度工具，它将 SPECS 框架作为内置提示词结构之一提供，使用户无需从零构建即可设计规范式提示词。** 当你在 PromptQuorum 中选择 SPECS 时，应用会显示用于 Scope、Purpose、Examples、Constraints 和 Steps 的专用字段，然后将它们组装成一条结构良好的指令。',
          '在 PromptQuorum 中，SPECS 框架让你能够：',
        ],
        items: [
          '在各自独立的字段中捕获每个组成部分，使规范保持可读且易于编辑。',
          '将同一个基于 SPECS 的提示词并行应用于多个模型，便于比较不同供应商如何处理严格的格式。',
          '为工单摘要、报告生成或代码审查等重复性工作流保存和共享 SPECS 模板。',
        ],
      },
      usingSpecsWithOthers: {
        title: '将 SPECS 与其他框架搭配使用',
        content: [
          '**你应当将 SPECS 框架定位为结构化输出的主干，并为互补任务将其与其他框架结合。** 一种实用的模式是：',
        ],
        items: [
          '凡是必须产出可预测结构或馈入工具的内容，都使用 SPECS。',
          '将 CRAFT 等创意型框架用于营销与文案。',
          '当你想看到中间推理时，使用分析–规划–执行（APE）等面向推理的框架。',
          '对不值得编写完整规范的快速任务，使用通用的单步框架。',
        ],
      },
      howToStart: {
        title: '如何使用 SPECS 框架',
        numberedItems: [
          '**Scope（范围）：定义任务涵盖的内容以及明确排除的内容，包括相关的环境或领域背景。** 示例：\'你是一家医疗健康公司的数据分析师。患者隐私至关重要——所有查询都必须符合 HIPAA。仅分析用药依从性；不要建议治疗方案变更。\'',
          '**Purpose（目的）：说明输出应支持的根本目标或决策。** 示例：\'识别在过去 90 天内用药依从性较低的患者群组，以便医疗团队优先安排随访电话。\'',
          '**Examples（示例）：提供 2–3 个良好输出的具体示例。** 对于分析，展示一张表格或示例发现。对于代码生成，展示遵循你风格的可运行代码。',
          '**Constraints（约束）：列出严格的规则与偏好。** 示例：\'仅使用 SQL（不使用 Python）。查询必须在 5 秒内执行完毕。输出必须匿名化（不含患者姓名）。\'',
          '**Steps（步骤）：明确模型为得出输出应遵循的内部顺序。** 示例：\'1) 识别相关群组，2) 计算每位患者的依从率，3) 标记低于 80% 阈值的患者，4) 以排序表格形式返回结果。\'',
        ],
      },
      commonMistakes: {
        title: 'SPECS 提示词的常见错误',
        items: [
          '没有写明不在范围内的内容，模型因此做了你没要求的工作。',
          '只给一个简单情况的示例。应补充边界情况，例如数据缺失或相互矛盾。',
          '约束与示例冲突，例如限制 25 个词，示例却有 60 个词。',
          '没有说明信息缺失时怎么办。应指定返回 null、提问还是停止。',
          '把多个无关任务塞进同一份规范。应拆分成独立的提示词。',
          '修改提示词后没有用相同的测试输入重新运行。',
        ],
      },
      faq: {
        title: 'SPECS 框架常见问题',
        faqs: [
          { q: '提示词工程中的 SPECS 代表什么？', a: 'SPECS 代表 Scope、Purpose、Examples、Constraints 和 Steps。这个缩写并无统一标准，其他资料可能用相同字母表示不同内容，请先确认其定义。' },
          { q: '“specs”是什么意思？和 SPECS 框架一样吗？', a: '“specs”是 specifications（规格）的缩写，指设备的技术参数，或规定产品必须做什么的文档。SPECS 框架借用后一种含义，并将其用于单条提示词。' },
          { q: 'SPECS 等同于规范驱动开发或测试框架吗？', a: '不是。[Kiro](https://kiro.dev/docs/specs/) 这类规范驱动开发工具用规范文件规划功能和缺陷修复，[specs2](https://specs2.org/) 则是 Scala 的测试库。SPECS 是编写单条提示词的结构。' },
          { q: 'SPECS 提示词应该多长？', a: '长到没有悬而未决的问题即可，不必更长。简单的提取任务几行就够。如果包含多个独立任务，应拆分为多份规范。' },
          { q: 'SPECS 提示词应包含几个示例？', a: '一个示例能说明格式，多个不同的示例能说明如何处理边界情况。对于 Claude 模型，[Anthropic 建议提供 3–5 个示例](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)。' },
          { q: 'SPECS 提示词能保证输出有效的 JSON 吗？', a: '不能。提示词中的指令无法保证格式。如果服务商提供[结构化输出或 JSON 模式](/zh/prompt-engineering/structured-output-and-json-mode)，请使用它，并在代码中校验结果。' },
        ],
      },
      relatedReading: {
        title: '相关阅读',
        items: [
          '[应该使用哪种提示框架？](/zh/prompt-engineering/which-prompt-framework-should-you-use)',
          '[CO-STAR 提示框架](/zh/prompt-engineering/co-star-framework)',
          '[RISEN 框架](/zh/prompt-engineering/risen-framework)',
          '[构建自己的提示框架](/zh/prompt-engineering/build-your-own-prompt-framework)',
          '[APE 框架：分析、规划、执行](/zh/prompt-engineering/ape-framework)',
          '[结构化输出与 JSON 模式](/zh/prompt-engineering/structured-output-and-json-mode)',
        ],
      },
    },
  },
  pt: {
    theme: 'Frameworks',
    designSkin: 'hub',
    heroImage: '/images/specs-framework-overview-hero-pt.webp',
    title: 'O Framework SPECS',
    intro: 'O Framework SPECS é uma estrutura de prompts que transforma solicitações vagas em especificações precisas para que os grandes modelos de linguagem produzam resultados mais previsíveis e processáveis por máquinas. No PromptQuorum, o Framework SPECS está disponível como uma opção integrada que qualquer usuário pode selecionar e aplicar diretamente no aplicativo.',
    publishDate: '2026-03-24',
    dateModified: '2026-12-13',
    readTime: '8 min de leitura',
    seoTitle: 'Framework SPECS 2026: estrutura de prompts precisa',
    metaDescription: 'SPECS: Scope, Purpose, Examples, Constraints, Steps. Estrutura detalhada de prompts com guia e boas práticas para resultados previsíveis.',
    educationalLevel: 'Intermediate',
    leadAnswerBlock: 'SPECS é um framework de prompts com cinco partes: Scope, Purpose, Examples, Constraints e Steps. Ele escreve o prompt como um breve documento de requisitos, para tarefas com estrutura de saída fixa, como extração de dados, relatórios ou alterações de código.',
    sections: {
      keyTakeaways: {
        title: 'Pontos principais',
        isTldr: true,
        items: [
          'SPECS significa Scope, Purpose, Examples, Constraints, Steps (escopo, propósito, exemplos, restrições e passos).',
          'Use quando outra pessoa, um script ou um sistema for usar a saída; não é necessário para uma pergunta rápida.',
          'Informe o formato de saída e os valores permitidos, e mostre pelo menos um exemplo de entrada e saída.',
          'Uma especificação deixa as saídas mais consistentes, mas não as garante: teste e valide os resultados.',
        ],
      },
      whatIsSPECS: {
        title: 'O que é o Framework SPECS',
        snippets: [
          { type: 'in-one-sentence', text: 'O SPECS é um padrão de prompt orientado a especificação que trata cada prompt como um pequeno documento de requisitos, para tarefas em que precisão, estrutura e repetibilidade pesam mais do que criatividade aberta.' },
          { type: 'in-plain-terms', text: 'Escreva o prompt como você escreveria um ticket, não como mandaria uma mensagem de chat. Quando várias pessoas ou sistemas rodam o mesmo prompt, uma especificação mantém os resultados próximos; um pedido informal deixa muito mais espaço para diferenças.' },
        ],
        content: [
          '**O Framework SPECS é um padrão de prompts orientado à especificação que trata cada prompt como um mini documento de requisitos, e não como uma mensagem casual de chat.** É projetado para tarefas em que precisão, estrutura e repetibilidade importam mais do que criatividade aberta. O padrão não depende de um modelo específico: você pode usá-lo com modelos hospedados como GPT-6.3 Astra, Claude Opus 5.5 ou Google Gemini, e com LLMs locais. Ele reduz a ambiguidade das suas instruções.',
          'O SPECS é especialmente útil quando diferentes pessoas ou sistemas precisam executar o mesmo prompt e obter resultados consistentes. Ao transformar o prompt em uma especificação clara, você facilita a depuração de problemas, a comparação do comportamento dos modelos e a aplicação de padrões nos seus fluxos de trabalho.',
        ],
      },
      fiveComponents: {
        title: 'Os cinco componentes do SPECS',
        content: [
          '**Um bom prompt SPECS define todos os cinco componentes para que o modelo saiba exatamente o que fazer, por quê e como formatar a resposta.** Cada componente foca em uma parte diferente da instrução.',
          'As definições típicas são:',
        ],
        items: [
          'Scope (escopo): o que a tarefa abrange e o que explicitamente não abrange.',
          'Purpose (propósito): o objetivo subjacente ou a decisão que o resultado deve apoiar.',
          'Examples (exemplos): uma ou mais entradas e saídas de exemplo para ancorar o modelo.',
          'Constraints (restrições): regras rígidas como limites de tamanho, formatos ou comportamentos proibidos.',
          'Steps (passos): a sequência interna que o modelo deve seguir para chegar ao resultado.',
        ],
      },
      whySPECSIsUseful: {
        title: 'Por que o Framework SPECS é útil',
        content: [
          '**O Framework SPECS é útil para tarefas analíticas, operacionais e de integração em que você precisa de resultados utilizáveis por máquinas, não apenas de texto legível.** Ele reduz suposições ocultas e torna explícita cada parte do prompt — algo essencial para fluxos de trabalho em produção.',
          'Os benefícios comuns incluem:',
        ],
        items: [
          'Depuração mais fácil, pois você pode ajustar ou testar componentes individuais da especificação.',
          'Resultados mais estáveis entre modelos e execuções, graças às restrições e aos exemplos.',
          'Melhor adequação ao processamento posterior, já que a estrutura é conhecida com antecedência.',
        ],
      },
      badVsGoodExample: {
        title: 'Exemplo: prompt SPECS ruim vs bom',
        content: [
          '**A diferença entre uma solicitação sem estrutura e uma baseada em SPECS fica evidente quando você vê a mesma tarefa escrita das duas formas.** Aqui está um exemplo de extração de informações de um texto.',
          '**[Prompt ruim]**',
          '"Leia este e-mail de um cliente e resuma os pontos principais."',
          '**[Prompt bom]**',
          '"Scope: Analise um único e-mail de suporte ao cliente e extraia as informações-chave relevantes para nossa equipe de suporte. Ignore oportunidades de marketing ou vendas. Purpose: Produza um resumo estruturado que possa ser registrado no nosso sistema de tickets e usado pelos agentes para responder mais rapidamente. Examples: Entrada: \'Tentei redefinir minha senha duas vezes hoje e o link expirou nas duas tentativas…\' Saída: {"issue_type": "password_reset", "urgency": "medium", "summary": "Link de redefinição expira antes de o usuário concluir o processo"} Constraints: O resultado deve ser JSON válido com as chaves `issue_type`, `urgency` e `summary`. Não adicione campos extras. `urgency` deve ser um dos seguintes: low, medium, high. Steps: 1) Identifique o problema principal, 2) infira a urgência com base no impacto e na frustração, 3) escreva um resumo conciso com menos de 25 palavras."',
          'A versão SPECS define exatamente o que o modelo deve produzir, como deve raciocinar e como o resultado será utilizado.',
        ],
      },
      template: {
        title: 'Modelo de prompt SPECS para copiar',
        content: [
          '**Copie este modelo e substitua o texto entre colchetes.** Mantenha os cinco rótulos, mesmo que uma seção tenha só uma linha.',
        ],
        codeBlock: 'Scope: [o que a tarefa cobre]. Fora do escopo: [o que ignorar].\nPurpose: [a decisão ou o próximo passo que o resultado apoia].\nExamples:\nEntrada: [entrada de exemplo]\nSaída: [saída de exemplo no formato exato desejado]\nConstraints: [formato, tamanho, valores permitidos, o que fazer se faltarem dados]\nSteps: 1) [primeiro passo] 2) [segundo passo] 3) [conferir o resultado com as restrições]',
      },
      whenToUse: {
        title: 'Quando usar o Framework SPECS',
        content: [
          '**Você deve usar o Framework SPECS quando seu principal objetivo é uma saída estruturada e confiável, não uma exploração criativa.** Isso frequentemente inclui:',
        ],
        items: [
          'Extração de dados de e-mails, chats ou documentos para esquemas fixos.',
          'Transformação de código, geração de documentação e refatoração com regras rígidas.',
          'Geração de relatórios em que cabeçalhos, métricas e formatos estão predefinidos.',
          'Qualquer fluxo de trabalho em que o resultado da IA alimenta diretamente outro sistema ou script.',
        ],
      },
      howPQImplements: {
        title: 'Como o PromptQuorum implementa o Framework SPECS',
        content: [
          '**O PromptQuorum é uma ferramenta de despacho de IA multi-modelo que oferece o Framework SPECS como uma de suas estruturas de prompts integradas, para que os usuários possam criar prompts no estilo de especificação sem precisar construí-los do zero.** Quando você escolhe SPECS no PromptQuorum, o aplicativo exibe campos dedicados para Scope, Purpose, Examples, Constraints e Steps e os monta em uma única instrução bem estruturada.',
          'No PromptQuorum, o Framework SPECS permite que você:',
        ],
        items: [
          'Capture cada componente em um campo separado para que a especificação permaneça legível e fácil de editar.',
          'Aplique o mesmo prompt baseado em SPECS a vários modelos em paralelo, facilitando a comparação de como diferentes fornecedores lidam com formatos rígidos.',
          'Salve e compartilhe templates SPECS para fluxos de trabalho recorrentes, como resumos de tickets, geração de relatórios ou revisões de código.',
        ],
      },
      usingSpecsWithOthers: {
        title: 'Usando SPECS com outros frameworks',
        content: [
          '**Você deve posicionar o Framework SPECS como a espinha dorsal para saídas estruturadas e combiná-lo com outros frameworks para tarefas complementares.** Um padrão prático é:',
        ],
        items: [
          'Use SPECS para tudo que precisa produzir estruturas previsíveis ou alimentar ferramentas.',
          'Use frameworks criativos como CRAFT para marketing e redação publicitária.',
          'Use frameworks orientados ao raciocínio como Analyze–Plan–Execute (APE) quando quiser raciocínio intermediário visível.',
          'Use frameworks gerais de passo único para tarefas rápidas que não justificam uma especificação completa.',
        ],
      },
      howToStart: {
        title: 'Como usar o Framework SPECS',
        numberedItems: [
          '**Scope (escopo): Defina o que a tarefa cobre e o que está explicitamente excluído, incluindo o ambiente ou domínio relevante.** Exemplo: \'Você é um analista de dados em uma empresa de saúde. A privacidade do paciente é crítica — todas as consultas devem estar em conformidade com a LGPD. Analise apenas a adesão à medicação; não recomende mudanças de tratamento.\'',
          '**Purpose (propósito): Declare o objetivo ou a decisão subjacente que o resultado deve apoiar.** Exemplo: \'Identifique quais coortes de pacientes apresentam baixa adesão à medicação nos últimos 90 dias para que a equipe de cuidado priorize as ligações de acompanhamento.\'',
          '**Examples (exemplos): Forneça 2–3 exemplos concretos de boa saída.** Para análises, mostre uma tabela de exemplo ou descobertas. Para geração de código, mostre um código funcional que corresponda ao seu estilo.',
          '**Constraints (restrições): Liste regras e preferências rígidas.** Exemplo: \'Use apenas SQL (sem Python). A consulta deve ser executada em menos de 5 segundos. O resultado deve ser anonimizado (sem nomes de pacientes).\'',
          '**Steps (etapas): Especifique a sequência interna que o modelo deve seguir para chegar ao resultado.** Exemplo: \'1) Identifique a coorte relevante, 2) calcule a taxa de adesão por paciente, 3) sinalize pacientes abaixo do limite de 80%, 4) retorne os resultados como uma tabela classificada.\'',
        ],
      },
      commonMistakes: {
        title: 'Erros comuns em prompts SPECS',
        items: [
          'Não dizer o que está fora do escopo, e o modelo acrescenta trabalho que você não pediu.',
          'Dar um único exemplo do caso fácil. Inclua um caso extremo, como dados ausentes ou contraditórios.',
          'Escrever restrições que contradizem os exemplos, como um limite de 25 palavras ao lado de um exemplo com 60.',
          'Não tratar informações ausentes. Diga se o modelo deve retornar null, perguntar ou parar.',
          'Colocar várias tarefas sem relação em uma única especificação. Separe-as em prompts distintos.',
          'Alterar o prompt sem testá-lo de novo com as mesmas entradas.',
        ],
      },
      faq: {
        title: 'Perguntas frequentes sobre o SPECS',
        faqs: [
          { q: 'O que significa SPECS em prompt engineering?', a: 'SPECS significa Scope, Purpose, Examples, Constraints e Steps. A sigla não é padronizada: outras fontes usam as mesmas letras para partes diferentes, então confira a definição adotada.' },
          { q: 'O que são "specs" e isso é o mesmo que SPECS?', a: '"Specs" é a abreviação em inglês de especificações: os dados técnicos de um aparelho ou um documento que define o que um produto deve fazer. O framework SPECS aproveita a segunda ideia e a aplica a um único prompt.' },
          { q: 'SPECS é o mesmo que spec-driven development ou um framework de testes?', a: 'Não. Ferramentas de spec-driven development como o [Kiro](https://kiro.dev/docs/specs/) mantêm arquivos de especificação para planejar funcionalidades e correções, e o [specs2](https://specs2.org/) é uma biblioteca de testes para Scala. SPECS é uma estrutura para escrever um prompt.' },
          { q: 'Qual deve ser o tamanho de um prompt SPECS?', a: 'O suficiente para não deixar perguntas em aberto, e não mais. Uma extração simples cabe em poucas linhas. Se o prompt cobrir várias tarefas independentes, divida-o em especificações separadas.' },
          { q: 'Quantos exemplos um prompt SPECS deve ter?', a: 'Um exemplo mostra o formato; vários exemplos diferentes mostram como tratar casos extremos. Para os modelos Claude, [a Anthropic recomenda de 3 a 5 exemplos](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).' },
          { q: 'Um prompt SPECS garante um JSON válido?', a: 'Não. Uma instrução no prompt não garante o formato. Se o seu fornecedor oferecer [saída estruturada ou modo JSON](/pt/prompt-engineering/structured-output-and-json-mode), use-o e valide o resultado no código.' },
        ],
      },
      relatedReading: {
        title: 'Leitura relacionada',
        items: [
          '[Qual framework de prompt você deve usar?](/pt/prompt-engineering/which-prompt-framework-should-you-use)',
          '[CO-STAR Prompt Framework](/pt/prompt-engineering/co-star-framework)',
          '[RISEN Framework](/pt/prompt-engineering/risen-framework)',
          '[Construa seu próprio framework de prompts](/pt/prompt-engineering/build-your-own-prompt-framework)',
          '[Framework APE: analisar, planejar, executar](/pt/prompt-engineering/ape-framework)',
          '[Saída estruturada e modo JSON](/pt/prompt-engineering/structured-output-and-json-mode)',
        ],
      },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    theme: 'Frameworks',
    designSkin: 'hub',
    heroImage: '/images/specs-framework-overview-hero-ar.webp',
    title: 'إطار ⁨SPECS⁩ لهندسة البرومبت: دليل عملي',
    intro: 'إطار ⁨SPECS⁩ هو بنية للبرومبت تُحوّل الطلبات الغامضة إلى مواصفات دقيقة، بحيث تُنتج نماذج اللغة الكبيرة مخرجات أسهل توقّعاً وتحليلاً آلياً. في ⁨PromptQuorum⁩، يتوفّر إطار ⁨SPECS⁩ كخيار مدمج يمكن لأي مستخدم اختياره وتطبيقه مباشرة داخل التطبيق.',
    publishDate: '2026-03-24',
    dateModified: '2026-12-13',
    readTime: '8 دقائق للقراءة',
    seoTitle: 'إطار ⁨SPECS⁩ لهندسة البرومبت: ⁨5⁩ مكوّنات عملية',
    metaDescription: '⁨5⁩ مكوّنات تُحوّل البرومبتات الغامضة إلى مواصفات دقيقة: ⁨Scope⁩ و⁨Purpose⁩ و⁨Examples⁩ و⁨Constraints⁩ و⁨Steps⁩. مقارنة برومبتات جيدة وضعيفة في ⁨PromptQuorum⁩.',
    educationalLevel: 'Intermediate',
    leadAnswerBlock: 'SPECS إطار برومبت من خمسة أجزاء: Scope وPurpose وExamples وConstraints وSteps. يصوغ البرومبت كوثيقة متطلبات قصيرة، للمهام ذات بنية المخرجات الثابتة مثل استخراج البيانات أو التقارير أو تعديل الأكواد.',
    sections: {
      keyTakeaways: {
        title: 'النقاط الرئيسية',
        isTldr: true,
        items: [
          'يرمز SPECS إلى Scope وPurpose وExamples وConstraints وSteps (النطاق، الهدف، الأمثلة، القيود، الخطوات).',
          'استخدمه حين يعتمد شخص آخر أو سكريبت أو نظام على المخرجات؛ ولا حاجة إليه لسؤال سريع.',
          'حدّد صيغة المخرجات والقيم المسموح بها، واعرض مثالاً واحداً على الأقل لمدخل ومخرج.',
          'تجعل المواصفة المخرجات أكثر اتساقاً لكنها لا تضمنها، لذا اختبر النتائج وتحقّق منها.',
        ],
      },
      whatIsSPECS: {
        title: 'ما هو إطار SPECS؟',
        snippets: [
          { type: 'in-one-sentence', text: 'إطار SPECS نمط برومبت قائم على المواصفات يتعامل مع كل برومبت بوصفه وثيقة متطلبات مصغّرة، وهو مخصص للمهام التي تفوق فيها أهمية الدقة والبنية وقابلية التكرار أهمية الإبداع المفتوح.' },
          { type: 'in-plain-terms', text: 'اكتب البرومبت كما تكتب تذكرة عمل، لا كما ترسل رسالة دردشة. حين يشغّل عدة أشخاص أو أنظمة البرومبت نفسه، تُبقي المواصفة نتائجهم متقاربة، بينما يترك الطلب العابر مجالاً أوسع بكثير للاختلاف.' },
        ],
        content: [
          '**إطار ⁨SPECS⁩ هو نمط برومبت يضع المواصفة أولاً، إذ يُعامل كل برومبت كوثيقة متطلبات مصغّرة بدلاً من رسالة محادثة عابرة.** صُمّم للمهام التي تكون فيها الدقة والبنية والقابلية للتكرار أهم من الإبداع المفتوح. لا يرتبط هذا النمط بنموذج بعينه: يمكنك استخدامه مع النماذج المستضافة مثل ⁨GPT-6.3 Astra⁩ و⁨Claude Opus 5.5⁩ و⁨Google Gemini⁩، ومع النماذج المحلية. وهو يقلّل الغموض في تعليماتك.',
          'يُعدّ SPECS مفيداً بشكل خاص حين يحتاج أشخاص أو أنظمة مختلفة إلى تشغيل البرومبت نفسه والحصول على نتائج متسقة. فبتحويل البرومبت إلى مواصفة واضحة، يسهُل تصحيح الأخطاء ومقارنة سلوك النماذج وفرض معايير موحّدة عبر سير العمل.',
        ],
      },
      fiveComponents: {
        title: 'المكوّنات الخمسة لإطار SPECS',
        content: [
          '**يُعرّف برومبت SPECS القوي جميع المكوّنات الخمسة كي يعرف النموذج بالضبط ماذا يفعل، ولماذا، وكيف يُنسّق الإجابة.** يركّز كل مكوّن على جزء مختلف من التعليمات.',
          'التعريفات النموذجية هي:',
        ],
        items: [
          '**⁨Scope⁩ (النطاق):** ما الذي تغطّيه المهمة وما الذي تستبعده صراحةً.',
          '**⁨Purpose⁩ (الهدف):** الغاية أو القرار الأساسي الذي ينبغي أن يدعمه الناتج.',
          '**⁨Examples⁩ (الأمثلة):** مثال واحد أو أكثر لمدخلات ومخرجات نموذجية لتثبيت سلوك النموذج.',
          '**⁨Constraints⁩ (القيود):** قواعد صارمة مثل حدود الطول أو التنسيقات أو السلوكيات المحظورة.',
          '**⁨Steps⁩ (الخطوات):** التسلسل الداخلي الذي ينبغي أن يتّبعه النموذج للوصول إلى الناتج.',
        ],
      },
      whySPECSIsUseful: {
        title: 'لماذا إطار SPECS مفيد؟',
        content: [
          '**إطار SPECS مفيد للمهام التحليلية والتشغيلية ومهام التكامل التي تحتاج فيها إلى نتائج تستطيع الآلة استخدامها، لا مجرد نص مقروء.** فهو يقلّل الافتراضات الخفية ويجعل كل جزء من البرومبت صريحاً، وهو أمر مهم لسير العمل في بيئة الإنتاج.',
          'من فوائده الشائعة:',
        ],
        items: [
          'تصحيح أسهل، لأنك تستطيع تعديل مكوّنات المواصفة أو اختبارها كلٌّ على حدة.',
          'مخرجات أكثر استقراراً بين النماذج ومرات التشغيل بفضل القيود والأمثلة.',
          'ملاءمة أفضل للمعالجة اللاحقة لأن البنية معروفة مسبقاً.',
        ],
      },
      badVsGoodExample: {
        title: 'مثال: برومبت ضعيف مقابل برومبت SPECS جيد',
        content: [
          '**يتّضح الفرق بين طلب غير منظّم وطلب قائم على SPECS حين ننظر إلى المهمة نفسها مكتوبة بالطريقتين.** إليك مثالاً لاستخراج معلومات من نص.',
          '**[برومبت ضعيف]**',
          '"اقرأ رسالة العميل هذه ولخّص النقاط الرئيسية."',
          '**[برومبت جيد]**',
          '"⁨Scope⁩: حلّل رسالة دعم عميل واحدة واستخرج المعلومات الرئيسية المتعلقة بفريق الدعم لدينا. تجاهل فرص التسويق أو المبيعات. ⁨Purpose⁩: أنتج ملخصاً مُهيكلاً يمكن تسجيله في نظام التذاكر لدينا واستخدامه من قِبل الوكلاء للرد بشكل أسرع. ⁨Examples⁩: المدخل: \'حاولت إعادة تعيين كلمة المرور مرتين اليوم وانتهت صلاحية الرابط في كلتا المرتين…\' المخرج: {"issue_type": "password_reset", "urgency": "medium", "summary": "ينتهي رابط إعادة تعيين كلمة المرور قبل أن يُكمل المستخدم العملية"} ⁨Constraints⁩: يجب أن يكون الناتج JSON صالحاً بالمفاتيح `issue_type` و`urgency` و`summary`. لا تُضف حقولاً إضافية. يجب أن تكون `urgency` واحدة من: low، medium، high. ⁨Steps⁩: 1) حدّد المشكلة الرئيسية، 2) استنتج الإلحاح بناءً على الأثر والإحباط، 3) اكتب ملخصاً موجزاً في أقل من 25 كلمة."',
          'تُحدّد نسخة SPECS بدقة ما ينبغي أن ينتجه النموذج، وكيف ينبغي أن يفكّر، وكيف سُتستخدم النتيجة.',
        ],
      },
      template: {
        title: 'قالب برومبت SPECS جاهز للنسخ',
        content: [
          '**انسخ هذا القالب واستبدل النص بين القوسين المربعين.** أبقِ العناوين الخمسة كلها حتى لو كان أحد الأقسام سطراً واحداً.',
        ],
        codeBlock: 'Scope: [ما تغطّيه المهمة]. خارج النطاق: [ما يجب تجاهله].\nPurpose: [القرار أو الخطوة التالية التي يدعمها الناتج].\nExamples:\nالمدخل: [مدخل نموذجي]\nالمخرج: [مخرج نموذجي بالصيغة المطلوبة تماماً]\nConstraints: [الصيغة، الطول، القيم المسموح بها، التصرف عند نقص البيانات]\nSteps: 1) [الخطوة الأولى] 2) [الخطوة الثانية] 3) [مراجعة النتيجة وفق القيود]',
      },
      whenToUse: {
        title: 'متى تستخدم إطار SPECS؟',
        content: [
          '**استخدم إطار SPECS حين يكون هدفك الأساسي ناتجاً مُهيكلاً وموثوقاً، لا عصفاً ذهنياً استكشافياً.** غالباً ما يشمل ذلك:',
        ],
        items: [
          'استخراج البيانات من رسائل البريد الإلكتروني أو المحادثات أو المستندات إلى مخططات ثابتة.',
          'تحويل الأكواد وتوليد التوثيق وإعادة الهيكلة وفق قواعد صارمة.',
          'توليد التقارير حين تكون عناوين الأقسام والمقاييس والتنسيقات محدّدة سلفاً.',
          'أي سير عمل يُغذّي فيه ناتج الذكاء الاصطناعي نظاماً أو سكريبتاً آخر مباشرةً.',
        ],
      },
      howPQImplements: {
        title: 'كيف يُطبّق ⁨PromptQuorum⁩ إطار SPECS؟',
        content: [
          '**⁨PromptQuorum⁩ أداة لإرسال البرومبتات إلى عدّة نماذج ذكاء اصطناعي في آنٍ واحد، وتُقدّم إطار SPECS كأحد الهياكل المدمجة التي تُمكّن المستخدمين من تصميم برومبتات بأسلوب المواصفات دون بنائها من الصفر.** حين تختار SPECS في ⁨PromptQuorum⁩، يعرض التطبيق حقولاً مخصّصة لـ ⁨Scope⁩ و⁨Purpose⁩ و⁨Examples⁩ و⁨Constraints⁩ و⁨Steps⁩، ثم يُجمّعها في تعليمة واحدة جيّدة البنية.',
          'داخل ⁨PromptQuorum⁩، يتيح لك إطار SPECS ما يلي:',
        ],
        items: [
          'تسجيل كل مكوّن في حقل منفصل حتى تبقى المواصفة واضحة وسهلة التعديل.',
          'تطبيق برومبت SPECS نفسه على عدّة نماذج بالتوازي، ما يُسهّل مقارنة كيفية تعامل كل مزوّد مع التنسيقات الصارمة.',
          'حفظ قوالب SPECS ومشاركتها لسير العمل المتكرر مثل ملخّصات التذاكر أو توليد التقارير أو مراجعات الأكواد.',
        ],
      },
      usingSpecsWithOthers: {
        title: 'استخدام SPECS مع أطر أخرى',
        content: [
          '**ينبغي أن تجعل إطار SPECS العمود الفقري للمخرجات المُهيكلة، وتدمجه مع أطر أخرى للمهام المكمّلة.** النمط العملي هو:',
        ],
        items: [
          'استخدم SPECS لأي مهمة يجب أن تُنتج بنى يمكن توقّعها أو تُغذّي أدوات أخرى.',
          'استخدم الأطر الإبداعية مثل CRAFT للتسويق وكتابة المحتوى.',
          'استخدم الأطر القائمة على الاستدلال مثل التحليل–التخطيط–التنفيذ (APE) حين تريد استدلالاً وسيطاً ظاهراً.',
          'استخدم الأطر العامة أحادية الخطوة للمهام السريعة التي لا تستدعي مواصفة كاملة.',
        ],
      },
      howToStart: {
        title: 'كيف تستخدم إطار SPECS',
        numberedItems: [
          '**⁨Scope⁩ (النطاق): حدّد ما تغطّيه المهمة وما تستبعده صراحةً، بما في ذلك سياق البيئة أو المجال ذي الصلة.** مثال: \'أنت محلّل بيانات في شركة رعاية صحية. خصوصية المريض أمر بالغ الأهمية — يجب أن تلتزم جميع الاستعلامات بمعيار ⁨HIPAA⁩. حلّل الالتزام الدوائي فقط؛ لا تُوصِ بتغيير العلاج.\'',
          '**⁨Purpose⁩ (الهدف): وضّح الغاية أو القرار الأساسي الذي ينبغي أن يدعمه الناتج.** مثال: \'حدّد فئات المرضى التي تُظهر التزاماً منخفضاً بالدواء خلال آخر 90 يوماً، حتى يتمكّن فريق الرعاية من إعطاء الأولوية لمكالمات المتابعة.\'',
          '**⁨Examples⁩ (الأمثلة): قدّم 2–3 أمثلة ملموسة لناتج جيد.** للتحليل، اعرض جدول ناتج نموذجي أو نتائج. لتوليد الأكواد، اعرض كوداً فعلياً يطابق أسلوبك.',
          '**⁨Constraints⁩ (القيود): اذكر القواعد الصارمة والتفضيلات.** مثال: \'استخدم SQL فقط (لا Python). يجب أن يُنفَّذ الاستعلام في أقل من 5 ثوانٍ. يجب أن يكون الناتج مجهول الهوية (بلا أسماء مرضى).\'',
          '**⁨Steps⁩ (الخطوات): حدّد التسلسل الداخلي الذي ينبغي أن يتّبعه النموذج للوصول إلى الناتج.** مثال: \'1) حدّد الفئة المعنية، 2) احسب معدّل الالتزام لكل مريض، 3) ضع علامة على المرضى دون عتبة 80%، 4) أعِد النتائج كجدول مُرتّب.\'',
        ],
      },
      commonMistakes: {
        title: 'أخطاء شائعة في برومبتات SPECS',
        items: [
          'عدم تحديد ما هو خارج النطاق، فيضيف النموذج عملاً لم تطلبه.',
          'تقديم مثال واحد للحالة السهلة فقط. أضف حالة حدّية مثل بيانات ناقصة أو متعارضة.',
          'كتابة قيود تناقض الأمثلة، مثل حدّ 25 كلمة مع عيّنة من 60 كلمة.',
          'إغفال المعلومات المفقودة. حدّد هل يعيد النموذج null أم يسأل أم يتوقف.',
          'حشر عدة مهام غير مترابطة في مواصفة واحدة. افصلها في برومبتات مستقلة.',
          'تعديل البرومبت دون إعادة تشغيله على مدخلات الاختبار نفسها.',
        ],
      },
      faq: {
        title: 'أسئلة شائعة حول إطار SPECS',
        faqs: [
          { q: 'إلام يرمز SPECS في هندسة البرومبت؟', a: 'يرمز SPECS إلى Scope وPurpose وExamples وConstraints وSteps. الاختصار غير موحّد، فقد تستخدم مصادر أخرى الأحرف نفسها لأجزاء مختلفة، لذا تأكّد من التعريف المقصود.' },
          { q: 'ما معنى "specs"، وهل هو نفسه إطار SPECS؟', a: '"specs" اختصار لكلمة specifications أي المواصفات: البيانات التقنية لجهاز، أو وثيقة تحدّد ما يجب أن يفعله منتج. يستعير إطار SPECS المعنى الثاني ويطبّقه على برومبت واحد.' },
          { q: 'هل SPECS هو التطوير المبني على المواصفات أو إطار اختبار؟', a: 'لا. أدوات التطوير المبني على المواصفات مثل [Kiro](https://kiro.dev/docs/specs/) تحتفظ بملفات مواصفات لتخطيط الميزات وإصلاح الأخطاء، و[specs2](https://specs2.org/) مكتبة اختبار للغة Scala. أما SPECS فبنية لكتابة برومبت واحد.' },
          { q: 'ما الطول المناسب لبرومبت SPECS؟', a: 'بالقدر الذي لا يترك أسئلة مفتوحة ولا أكثر. مهمة استخراج بسيطة تكفيها أسطر قليلة. وإن شمل البرومبت مهاماً مستقلة فقسّمه إلى مواصفات منفصلة.' },
          { q: 'كم مثالاً ينبغي أن يتضمّن برومبت SPECS؟', a: 'مثال واحد يوضّح الصيغة، وعدة أمثلة متنوعة توضّح التعامل مع الحالات الحدّية. ولنماذج Claude [توصي Anthropic بثلاثة إلى خمسة أمثلة](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).' },
          { q: 'هل يضمن برومبت SPECS مخرجات JSON صالحة؟', a: 'لا. التعليمات داخل البرومبت لا تضمن الصيغة. إذا كان مزوّدك يوفّر [مخرجات مُهيكلة أو وضع JSON](/ar/prompt-engineering/structured-output-and-json-mode) فاستخدمه، وتحقّق من النتيجة في شيفرتك.' },
        ],
      },
      relatedReading: {
        title: 'قراءة ذات صلة',
        items: [
          '[أي إطار طلب يجب استخدامه؟](/ar/prompt-engineering/which-prompt-framework-should-you-use)',
          '[إطار CO-STAR للطلبات](/ar/prompt-engineering/co-star-framework)',
          '[إطار RISEN](/ar/prompt-engineering/risen-framework)',
          '[بناء إطار طلباتك الخاص](/ar/prompt-engineering/build-your-own-prompt-framework)',
          '[إطار APE: التحليل والتخطيط والتنفيذ](/ar/prompt-engineering/ape-framework)',
          '[المخرجات المُهيكلة ووضع JSON](/ar/prompt-engineering/structured-output-and-json-mode)',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    theme: 'Frameworks',
    designSkin: 'hub',
    heroImage: '/images/specs-framework-overview-hero-ko.webp',
    title: 'SPECS 프레임워크',
    intro: 'SPECS 프레임워크는 모호한 요청을 정밀한 명세로 전환하여 대형 언어 모델이 더 예측 가능하고 파싱하기 쉬운 출력을 생성하도록 하는 프롬프트 구조입니다. PromptQuorum에서 SPECS 프레임워크는 사용자가 앱에서 직접 선택하고 적용할 수 있는 기본 제공 옵션으로 제공됩니다.',
    publishDate: '2026-03-24',
    dateModified: '2026-12-13',
    readTime: '8분 읽기',
    seoTitle: 'SPECS Framework 2026: 범위, 목적, 예시',
    metaDescription: 'SPECS: Scope, Purpose, Examples, Constraints, Steps. 세부 프롬프트 구조. 출력물을 위한 가이드 및 모범 사례.',
    educationalLevel: 'Intermediate',
    leadAnswerBlock: 'SPECS는 Scope, Purpose, Examples, Constraints, Steps의 다섯 부분으로 구성된 프롬프트 프레임워크입니다. 데이터 추출, 보고서, 코드 수정처럼 출력 구조가 정해진 작업에서 프롬프트를 짧은 요구사항 문서로 작성합니다.',
    sections: {
      keyTakeaways: {
        title: '핵심 내용',
        isTldr: true,
        items: [
          'SPECS는 Scope, Purpose, Examples, Constraints, Steps(범위, 목적, 예시, 제약, 단계)의 약자입니다.',
          '다른 사람이나 스크립트, 시스템이 출력을 사용할 때 적합합니다. 간단한 일회성 질문에는 필요하지 않습니다.',
          '출력 형식과 허용 값을 명시하고 입력과 출력 예시를 하나 이상 제시합니다.',
          '명세는 출력의 일관성을 높이지만 보장하지는 않으므로 결과를 테스트하고 검증해야 합니다.',
        ],
      },
      whatIsSPECS: {
        title: 'SPECS 프레임워크란 무엇인가',
        snippets: [
          { type: 'in-one-sentence', text: 'SPECS는 각 프롬프트를 작은 요구사항 문서처럼 다루는 명세 중심 프롬프트 패턴이며, 자유로운 창의성보다 정확성·구조·재현성이 중요한 작업에 적합합니다.' },
          { type: 'in-plain-terms', text: '채팅 메시지를 보내듯이 아니라 티켓을 작성하듯이 프롬프트를 쓰십시오. 여러 사람이나 시스템이 같은 프롬프트를 실행할 때, 명세가 있으면 결과가 비슷하게 유지되지만, 가벼운 요청은 차이가 훨씬 커질 수 있습니다.' },
        ],
        content: [
          '**SPECS 프레임워크는 모든 프롬프트를 일상적인 채팅 메시지가 아닌 소형 요구사항 문서처럼 취급하는 명세 우선 프롬프트 패턴입니다.** 개방형 창의성보다 정확성, 구조, 반복성이 더 중요한 작업을 위해 설계되었습니다. 이 패턴은 특정 모델에 의존하지 않습니다. GPT-6.3 Astra, Claude Opus 5.5, Google Gemini 같은 호스팅 모델은 물론 로컬 LLM에서도 사용할 수 있으며, 지시사항의 모호성을 줄여 줍니다.',
          'SPECS는 서로 다른 사람이나 시스템이 동일한 프롬프트를 실행하여 일관된 결과를 얻어야 할 때 특히 유용합니다. 프롬프트를 명확한 명세로 전환함으로써 문제를 디버깅하고, 모델 동작을 비교하며, 워크플로 전반에 걸쳐 표준을 적용하기가 더 쉬워집니다.',
        ],
      },
      fiveComponents: {
        title: 'SPECS의 다섯 가지 구성 요소',
        content: [
          '**강력한 SPECS 프롬프트는 다섯 가지 구성 요소를 모두 정의하여 모델이 무엇을, 왜, 어떤 형식으로 답변해야 하는지 정확히 알 수 있도록 합니다.** 각 구성 요소는 지시사항의 서로 다른 부분에 초점을 맞춥니다.',
          '일반적인 정의는 다음과 같습니다:',
        ],
        items: [
          'Scope: 작업이 다루는 범위와 명시적으로 제외되는 내용.',
          'Purpose: 출력물이 지원해야 하는 근본적인 목표 또는 의사결정.',
          'Examples: 모델을 고정하기 위한 하나 이상의 샘플 입력 및 출력.',
          'Constraints: 길이 제한, 형식, 또는 금지된 동작과 같은 엄격한 규칙.',
          'Steps: 모델이 출력에 도달하기 위해 따라야 하는 내부 순서.',
        ],
      },
      whySPECSIsUseful: {
        title: 'SPECS 프레임워크가 유용한 이유',
        content: [
          '**SPECS 프레임워크는 단순히 읽기 쉬운 산문이 아닌 기계가 사용할 수 있는 결과물이 필요한 분석, 운영, 통합 작업에 유용합니다.** 숨겨진 가정을 줄이고 프롬프트의 모든 부분을 명시적으로 만들어 프로덕션 워크플로에 필수적입니다.',
          '주요 이점은 다음과 같습니다:',
        ],
        items: [
          '명세의 개별 구성 요소를 조정하거나 테스트할 수 있어 디버깅이 더 쉬워집니다.',
          'Constraints와 Examples 덕분에 모델과 실행에 걸쳐 더 안정적인 출력물을 얻을 수 있습니다.',
          '구조가 미리 알려져 있으므로 다운스트림 처리에 더 잘 맞습니다.',
        ],
      },
      badVsGoodExample: {
        title: '예시: 나쁜 프롬프트 vs 좋은 SPECS 프롬프트',
        content: [
          '**비구조적 요청과 SPECS 기반 요청의 차이는 같은 작업을 두 가지 방식으로 작성해 보면 명확해집니다.** 텍스트에서 정보를 추출하는 예시를 살펴보겠습니다.',
          '**[나쁜 프롬프트]**',
          '"이 고객 이메일을 읽고 주요 내용을 요약해 주세요."',
          '**[좋은 프롬프트]**',
          '"Scope: 단일 고객 지원 이메일을 분석하여 지원팀과 관련된 핵심 정보를 추출하십시오. 마케팅이나 영업 기회는 무시하십시오. Purpose: 티켓팅 시스템에 기록하고 상담원이 더 빠르게 응답하는 데 사용할 수 있는 구조화된 요약을 생성하십시오. Examples: 입력: \'오늘 비밀번호를 두 번 재설정하려고 했는데 링크가 두 번 다 만료되었습니다…\' 출력: {\"issue_type\": \"password_reset\", \"urgency\": \"medium\", \"summary\": \"사용자가 재설정을 완료하기 전에 비밀번호 재설정 링크가 만료됨\"} Constraints: 출력은 `issue_type`, `urgency`, `summary` 키를 가진 유효한 JSON이어야 합니다. 추가 필드를 더하지 마십시오. `urgency`는 low, medium, high 중 하나여야 합니다. Steps: 1) 주요 문제를 파악하고, 2) 영향과 불편함을 바탕으로 긴급도를 추론하며, 3) 25단어 이내의 간결한 요약을 작성하십시오."',
          'SPECS 버전은 모델이 출력해야 하는 내용, 사고 방식, 결과가 어떻게 사용될지를 정확히 정의합니다.',
        ],
      },
      template: {
        title: '복사해서 쓰는 SPECS 프롬프트 템플릿',
        content: [
          '**이 템플릿을 복사한 뒤 대괄호 안의 내용을 바꾸십시오.** 한 줄로 끝나는 항목이 있어도 다섯 개의 레이블은 모두 유지합니다.',
        ],
        codeBlock: 'Scope: [작업이 다루는 내용]. 범위 밖: [무시할 내용].\nPurpose: [출력이 지원하는 의사결정 또는 다음 단계].\nExamples:\n입력: [입력 예시]\n출력: [원하는 형식 그대로의 출력 예시]\nConstraints: [형식, 길이, 허용 값, 데이터가 없을 때의 처리]\nSteps: 1) [첫 번째 단계] 2) [두 번째 단계] 3) [제약 조건에 맞는지 결과 확인]',
      },
      whenToUse: {
        title: 'SPECS 프레임워크를 사용해야 할 때',
        content: [
          '**탐색적 브레인스토밍보다 구조화되고 신뢰할 수 있는 출력이 주요 목표일 때 SPECS 프레임워크를 사용해야 합니다.** 주요 사례는 다음과 같습니다:',
        ],
        items: [
          '이메일, 채팅, 또는 문서에서 고정된 스키마로의 데이터 추출.',
          '엄격한 규칙이 있는 코드 변환, 문서 생성, 리팩토링.',
          '섹션 제목, 지표, 형식이 미리 정해진 보고서 생성.',
          'AI 출력물이 다른 시스템이나 스크립트에 직접 입력되는 모든 워크플로.',
        ],
      },
      howPQImplements: {
        title: 'PromptQuorum이 SPECS 프레임워크를 구현하는 방법',
        content: [
          '**PromptQuorum은 사용자가 처음부터 직접 만들지 않고도 명세 스타일의 프롬프트를 설계할 수 있도록 SPECS 프레임워크를 기본 제공 프롬프트 구조 중 하나로 제공하는 멀티모델 AI 디스패치 도구입니다.** PromptQuorum에서 SPECS를 선택하면 앱이 Scope, Purpose, Examples, Constraints, Steps에 대한 전용 필드를 표시하고 이를 하나의 잘 구조화된 지시사항으로 조합합니다.',
          'PromptQuorum 내에서 SPECS 프레임워크를 사용하면:',
        ],
        items: [
          '각 구성 요소를 별도의 필드에 입력하여 명세를 읽기 쉽고 편집하기 쉬운 상태로 유지할 수 있습니다.',
          '동일한 SPECS 기반 프롬프트를 여러 모델에 병렬로 적용하여 서로 다른 공급업체가 엄격한 형식을 어떻게 처리하는지 쉽게 비교할 수 있습니다.',
          '티켓 요약, 보고서 생성, 코드 리뷰 등 반복적인 워크플로를 위한 SPECS 템플릿을 저장하고 공유할 수 있습니다.',
        ],
      },
      usingSpecsWithOthers: {
        title: '다른 프레임워크와 SPECS 함께 사용하기',
        content: [
          '**SPECS 프레임워크는 구조화된 출력의 근간으로 활용하고, 보완적인 작업을 위해 다른 프레임워크와 결합해야 합니다.** 실용적인 패턴은 다음과 같습니다:',
        ],
        items: [
          '예측 가능한 구조를 생성하거나 도구에 입력되어야 하는 모든 작업에는 SPECS를 사용하십시오.',
          '마케팅 및 카피라이팅에는 CRAFT와 같은 창의적 프레임워크를 사용하십시오.',
          '가시적인 중간 추론을 원할 때는 Analyze–Plan–Execute (APE)와 같은 추론 지향 프레임워크를 사용하십시오.',
          '전체 명세를 작성할 필요가 없는 빠른 작업에는 단일 단계의 일반 프레임워크를 사용하십시오.',
        ],
      },
      howToStart: {
        title: 'SPECS 프레임워크 사용 방법',
        numberedItems: [
          '**Scope: 작업이 다루는 범위와 명시적으로 제외되는 내용을 정의하십시오. 관련 환경이나 도메인 맥락도 포함합니다.** 예시: \'당신은 의료 회사의 데이터 분석가입니다. 환자 개인 정보 보호가 매우 중요합니다 — 모든 쿼리는 HIPAA를 준수해야 합니다. 약물 복용 순응도만 분석하고, 치료 변경은 권고하지 마십시오.\'',
          '**Purpose: 출력물이 지원해야 하는 근본적인 목표 또는 의사결정을 명시하십시오.** 예시: \'지난 90일 동안 약물 복용 순응도가 낮은 환자 코호트를 파악하여 진료팀이 후속 연락을 우선순위화할 수 있도록 하십시오.\'',
          '**Examples: 좋은 출력의 구체적인 예시를 2–3개 제공하십시오.** 분석의 경우 샘플 출력 테이블이나 결과를 보여주십시오. 코드 생성의 경우 스타일에 맞는 작동하는 코드를 보여주십시오.',
          '**Constraints: 엄격한 규칙과 선호사항을 나열하십시오.** 예시: \'SQL만 사용하십시오 (Python 불가). 쿼리는 5초 이내에 실행되어야 합니다. 출력물은 익명화되어야 합니다 (환자 이름 불가).\'',
          '**Steps: 모델이 출력에 도달하기 위해 따라야 하는 내부 순서를 명시하십시오.** 예시: \'1) 관련 코호트를 식별하고, 2) 환자별 순응률을 계산하며, 3) 80% 임계값 미만인 환자를 표시하고, 4) 결과를 순위표로 반환하십시오.\'',
        ],
      },
      commonMistakes: {
        title: 'SPECS 프롬프트의 흔한 실수',
        items: [
          '범위 밖의 내용을 적지 않아 모델이 요청하지 않은 작업을 추가합니다.',
          '쉬운 경우의 예시 하나만 제공합니다. 데이터 누락이나 모순 같은 예외 사례도 추가하십시오.',
          '예시와 충돌하는 제약을 작성합니다. 예를 들어 25단어 제한인데 예시는 60단어입니다.',
          '누락된 정보의 처리를 정하지 않습니다. null 반환, 질문, 중단 중 무엇인지 지정하십시오.',
          '서로 무관한 여러 작업을 하나의 명세에 넣습니다. 별도 프롬프트로 나누십시오.',
          '같은 테스트 입력으로 다시 실행하지 않고 프롬프트를 수정합니다.',
        ],
      },
      faq: {
        title: 'SPECS 프레임워크 자주 묻는 질문',
        faqs: [
          { q: '프롬프트 엔지니어링에서 SPECS는 무엇의 약자입니까?', a: 'Scope, Purpose, Examples, Constraints, Steps의 약자입니다. 표준화된 약어가 아니어서 다른 자료는 같은 글자를 다른 항목에 사용할 수 있으므로 정의를 확인하십시오.' },
          { q: '"specs"는 무슨 뜻이며 SPECS와 같습니까?', a: '"specs"는 specifications(사양, 명세)의 줄임말로, 기기의 기술 사양이나 제품이 해야 할 일을 정한 문서를 뜻합니다. SPECS 프레임워크는 두 번째 개념을 하나의 프롬프트에 적용한 것입니다.' },
          { q: 'SPECS는 명세 주도 개발이나 테스트 프레임워크와 같습니까?', a: '아닙니다. [Kiro](https://kiro.dev/docs/specs/) 같은 명세 주도 개발 도구는 기능과 버그 수정을 계획하는 명세 파일을 관리하고, [specs2](https://specs2.org/)는 Scala 테스트 라이브러리입니다. SPECS는 프롬프트 하나를 작성하는 구조입니다.' },
          { q: 'SPECS 프롬프트는 얼마나 길어야 합니까?', a: '남는 의문이 없을 만큼이면 충분합니다. 단순한 추출 작업은 몇 줄이면 됩니다. 독립된 작업이 여러 개라면 명세를 나누십시오.' },
          { q: 'SPECS 프롬프트에는 예시를 몇 개 넣어야 합니까?', a: '예시 하나는 형식을 보여주고, 서로 다른 여러 예시는 예외 처리 방법까지 보여줍니다. Claude 모델의 경우 [Anthropic은 3~5개의 예시를 권장합니다](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).' },
          { q: 'SPECS 프롬프트를 쓰면 유효한 JSON이 보장됩니까?', a: '아닙니다. 프롬프트의 지시만으로 형식이 보장되지는 않습니다. 제공업체가 [구조화 출력이나 JSON 모드](/ko/prompt-engineering/structured-output-and-json-mode)를 지원하면 사용하고, 코드에서도 결과를 검증하십시오.' },
        ],
      },
      relatedReading: {
        title: '관련 자료',
        items: [
          '[어떤 프롬프트 프레임워크를 사용해야 합니까?](/ko/prompt-engineering/which-prompt-framework-should-you-use)',
          '[CO-STAR 프롬프트 프레임워크](/ko/prompt-engineering/co-star-framework)',
          '[RISEN 프레임워크](/ko/prompt-engineering/risen-framework)',
          '[나만의 프롬프트 프레임워크 만들기](/ko/prompt-engineering/build-your-own-prompt-framework)',
          '[APE 프레임워크: 분석, 계획, 실행](/ko/prompt-engineering/ape-framework)',
          '[구조화 출력과 JSON 모드](/ko/prompt-engineering/structured-output-and-json-mode)',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    theme: 'Frameworks',
    designSkin: 'hub',
    heroImage: '/images/specs-framework-overview-hero-fr.webp',
    title: 'Le Framework SPECS',
    intro: 'Le Framework SPECS est une structure de prompt qui transforme des demandes vagues en spécifications précises, afin que les grands modèles de langage produisent des sorties plus prévisibles et exploitables. Dans PromptQuorum, le Framework SPECS est proposé comme option intégrée que tout utilisateur peut sélectionner et appliquer directement dans l\'application.',
    publishDate: '2026-03-24',
    dateModified: '2026-12-13',
    readTime: '8 min de lecture',
    seoTitle: 'Framework SPECS 2026 : structure de prompt précise',
    metaDescription: 'SPECS : Scope, Purpose, Examples, Constraints, Steps. Structure de prompt détaillée avec guide et bonnes pratiques pour des sorties prévisibles.',
    educationalLevel: 'Intermediate',
    leadAnswerBlock: 'SPECS est un framework de prompt en cinq parties : Scope, Purpose, Examples, Constraints et Steps. Il formule le prompt comme un court cahier des charges, pour les tâches à structure de sortie fixe : extraction de données, rapports ou modifications de code.',
    sections: {
      keyTakeaways: {
        title: 'Points clés',
        isTldr: true,
        items: [
          'SPECS signifie Scope, Purpose, Examples, Constraints, Steps (portée, objectif, exemples, contraintes, étapes).',
          'Utilisez-le quand une autre personne, un script ou un système exploite la sortie ; il est inutile pour une question ponctuelle.',
          'Précisez le format de sortie et les valeurs autorisées, et montrez au moins un exemple d\'entrée et de sortie.',
          'Une spécification rend les sorties plus cohérentes sans les garantir : testez et validez les résultats.',
        ],
      },
      whatIsSPECS: {
        title: 'Ce qu\'est le Framework SPECS',
        snippets: [
          { type: 'in-one-sentence', text: 'SPECS est un modèle de prompt orienté spécification qui traite chaque prompt comme un petit document d\'exigences, pour les tâches où la précision, la structure et la reproductibilité comptent plus que la créativité libre.' },
          { type: 'in-plain-terms', text: 'Rédigez le prompt comme un ticket, pas comme un message de chat. Quand plusieurs personnes ou systèmes exécutent le même prompt, une spécification garde leurs résultats proches ; une demande informelle laisse bien plus de place aux écarts.' },
        ],
        content: [
          '**Le Framework SPECS est un modèle de prompt axé sur la spécification, qui traite chaque prompt comme un mini cahier des charges plutôt que comme un message de chat informel.** Il est conçu pour les tâches où la précision, la structure et la reproductibilité comptent davantage que la créativité libre. Le modèle de prompt ne dépend pas d\'un LLM particulier : vous pouvez l\'utiliser avec des modèles hébergés comme GPT-6.3 Astra, Claude Opus 5.5 ou Google Gemini, et avec des LLM locaux. Il réduit l\'ambiguïté de vos instructions.',
          'SPECS est particulièrement utile lorsque différentes personnes ou différents systèmes doivent exécuter le même prompt et obtenir des résultats cohérents. En transformant le prompt en une spécification claire, vous facilitez le débogage, la comparaison du comportement des modèles et l\'application de standards dans vos workflows.',
        ],
      },
      fiveComponents: {
        title: 'Les cinq composants de SPECS',
        content: [
          '**Un bon prompt SPECS définit les cinq composants, afin que le modèle sache exactement quoi faire, pourquoi et comment formater la réponse.** Chaque composant porte sur une partie différente de l\'instruction.',
          'Les définitions habituelles sont :',
        ],
        items: [
          'Scope (portée) : ce que la tâche couvre et ce qu\'elle exclut explicitement.',
          'Purpose (objectif) : le but sous-jacent ou la décision que la sortie doit soutenir.',
          'Examples (exemples) : une ou plusieurs paires entrée-sortie pour ancrer le modèle.',
          'Constraints (contraintes) : règles strictes comme les limites de longueur, les formats ou les comportements interdits.',
          'Steps (étapes) : la séquence interne que le modèle doit suivre pour aboutir à la sortie.',
        ],
      },
      whySPECSIsUseful: {
        title: 'Pourquoi le Framework SPECS est utile',
        content: [
          '**Le Framework SPECS est utile pour les tâches analytiques, opérationnelles et d\'intégration, où vous avez besoin de résultats exploitables par une machine, et pas seulement de texte lisible.** Il réduit les hypothèses implicites et rend explicite chaque partie du prompt, ce qui est essentiel pour les workflows en production.',
          'Ses avantages courants sont :',
        ],
        items: [
          'Un débogage plus simple, car vous pouvez ajuster ou tester des composants individuels de la spécification.',
          'Des sorties plus stables d\'un modèle et d\'une exécution à l\'autre, grâce aux contraintes et aux exemples.',
          'Une meilleure adéquation au traitement en aval, puisque la structure est connue à l\'avance.',
        ],
      },
      badVsGoodExample: {
        title: 'Exemple : mauvais vs bon prompt SPECS',
        content: [
          '**La différence entre une demande non structurée et une demande fondée sur SPECS devient évidente lorsque vous voyez la même tâche rédigée des deux façons.** Voici un exemple d\'extraction d\'informations à partir d\'un texte.',
          '**[Mauvais prompt]**',
          '"Lisez cet e-mail client et résumez les points principaux."',
          '**[Bon prompt]**',
          '"Scope : Analysez un unique e-mail de support client et extrayez les informations clés pertinentes pour notre équipe de support. Ignorez les opportunités de marketing ou de vente. Purpose : Produisez un résumé structuré pouvant être consigné dans notre système de tickets et utilisé par les agents pour répondre plus vite. Examples : Entrée : \'J\'ai essayé de réinitialiser mon mot de passe deux fois aujourd\'hui et le lien a expiré à chaque fois…\' Sortie : {"issue_type": "password_reset", "urgency": "medium", "summary": "Le lien de réinitialisation expire avant que l\'utilisateur ne termine le processus"} Constraints : La sortie doit être un JSON valide avec les clés `issue_type`, `urgency` et `summary`. N\'ajoutez aucun champ supplémentaire. `urgency` doit être l\'une des valeurs : low, medium, high. Steps : 1) Identifiez le problème principal, 2) déduisez l\'urgence d\'après l\'impact et la frustration, 3) rédigez un résumé concis de moins de 25 mots."',
          'La version SPECS définit exactement ce que le modèle doit produire, comment il doit raisonner et comment le résultat sera utilisé.',
        ],
      },
      template: {
        title: 'Modèle de prompt SPECS à copier',
        content: [
          '**Copiez ce modèle et remplacez le texte entre crochets.** Gardez les cinq libellés, même si une section tient sur une seule ligne.',
        ],
        codeBlock: 'Scope : [ce que couvre la tâche]. Hors périmètre : [ce qu\'il faut ignorer].\nPurpose : [la décision ou l\'étape suivante que la sortie soutient].\nExamples :\nEntrée : [exemple d\'entrée]\nSortie : [exemple de sortie dans le format exact voulu]\nConstraints : [format, longueur, valeurs autorisées, conduite si des données manquent]\nSteps : 1) [première étape] 2) [deuxième étape] 3) [vérifier le résultat par rapport aux contraintes]',
      },
      whenToUse: {
        title: 'Quand utiliser le Framework SPECS',
        content: [
          '**Vous devriez utiliser le Framework SPECS lorsque votre objectif premier est une sortie structurée et fiable, plutôt qu\'un brainstorming exploratoire.** Cela inclut souvent :',
        ],
        items: [
          'L\'extraction de données à partir d\'e-mails, de chats ou de documents vers des schémas fixes.',
          'La transformation de code, la génération de documentation et le refactoring avec des règles strictes.',
          'La génération de rapports où les titres de section, les métriques et les formats sont prédéfinis.',
          'Tout workflow où la sortie de l\'IA alimente directement un autre système ou script.',
        ],
      },
      howPQImplements: {
        title: 'Comment PromptQuorum met en œuvre le Framework SPECS',
        content: [
          '**PromptQuorum est un outil de dispatch d\'IA multi-modèle qui propose le Framework SPECS comme l\'une de ses structures de prompt intégrées, afin que les utilisateurs conçoivent des prompts de type spécification sans les construire de zéro.** Lorsque vous choisissez SPECS dans PromptQuorum, l\'application affiche des champs dédiés pour Scope, Purpose, Examples, Constraints et Steps, puis les assemble en une seule instruction bien structurée.',
          'Au sein de PromptQuorum, le Framework SPECS vous permet de :',
        ],
        items: [
          'Saisir chaque composant dans un champ distinct, pour que la spécification reste lisible et facile à modifier.',
          'Appliquer le même prompt fondé sur SPECS à plusieurs modèles en parallèle, ce qui facilite la comparaison de la façon dont les différents fournisseurs gèrent les formats stricts.',
          'Enregistrer et partager des modèles SPECS pour des workflows récurrents comme les résumés de tickets, la génération de rapports ou les revues de code.',
        ],
      },
      usingSpecsWithOthers: {
        title: 'Combiner SPECS avec d\'autres frameworks',
        content: [
          '**Vous devriez positionner le Framework SPECS comme l\'ossature des sorties structurées et le combiner avec d\'autres frameworks pour les tâches complémentaires.** Un schéma pratique est :',
        ],
        items: [
          'Utilisez SPECS pour tout ce qui doit produire des structures prévisibles ou alimenter des outils.',
          'Utilisez des frameworks créatifs comme CRAFT pour le marketing et la rédaction publicitaire.',
          'Utilisez des frameworks orientés raisonnement comme Analyze–Plan–Execute (APE) lorsque vous voulez un raisonnement intermédiaire visible.',
          'Utilisez des frameworks généralistes en une seule étape pour les tâches rapides qui ne justifient pas une spécification complète.',
        ],
      },
      howToStart: {
        title: 'Comment utiliser le Framework SPECS',
        numberedItems: [
          '**Scope (portée) : Définissez ce que la tâche couvre et ce qui est explicitement exclu, y compris le contexte d\'environnement ou de domaine pertinent.** Exemple : \'Vous êtes analyste de données dans une entreprise de santé. La confidentialité des patients est critique — toutes les requêtes doivent respecter la HIPAA. Analysez uniquement l\'observance médicamenteuse ; ne recommandez pas de changements de traitement.\'',
          '**Purpose (objectif) : Formulez l\'objectif ou la décision sous-jacente que la sortie doit soutenir.** Exemple : \'Identifiez les cohortes de patients présentant une faible observance médicamenteuse sur les 90 derniers jours afin que l\'équipe soignante priorise les appels de suivi.\'',
          '**Examples (exemples) : Fournissez 2–3 exemples concrets de bonne sortie.** Pour une analyse, montrez un tableau ou des résultats d\'exemple. Pour la génération de code, montrez du code fonctionnel conforme à votre style.',
          '**Constraints (contraintes) : Listez les règles strictes et les préférences.** Exemple : \'Utilisez uniquement SQL (pas de Python). La requête doit s\'exécuter en moins de 5 secondes. La sortie doit être anonymisée (aucun nom de patient).\'',
          '**Steps (étapes) : Précisez la séquence interne que le modèle doit suivre pour parvenir à la sortie.** Exemple : \'1) Identifiez la cohorte concernée, 2) calculez le taux d\'observance par patient, 3) signalez les patients sous le seuil de 80 %, 4) renvoyez les résultats sous forme de tableau classé.\'',
        ],
      },
      commonMistakes: {
        title: 'Erreurs fréquentes dans les prompts SPECS',
        items: [
          'Ne pas indiquer ce qui est hors périmètre : le modèle ajoute alors un travail non demandé.',
          'Donner un seul exemple couvrant le cas facile. Ajoutez un cas limite, comme des données manquantes ou contradictoires.',
          'Écrire des contraintes qui contredisent les exemples, comme une limite de 25 mots à côté d\'un modèle de 60.',
          'Ne rien dire des informations manquantes. Indiquez si le modèle doit renvoyer null, poser une question ou s\'arrêter.',
          'Mettre plusieurs tâches sans lien dans une seule spécification. Séparez-les en prompts distincts.',
          'Modifier le prompt sans le relancer sur les mêmes entrées de test.',
        ],
      },
      faq: {
        title: 'Questions fréquentes sur SPECS',
        faqs: [
          { q: 'Que signifie SPECS en prompt engineering ?', a: 'SPECS signifie Scope, Purpose, Examples, Constraints et Steps. L\'acronyme n\'est pas normalisé : d\'autres sources attribuent ces lettres à d\'autres parties, vérifiez donc la définition utilisée.' },
          { q: 'Que sont les « specs », et est-ce la même chose que SPECS ?', a: '« Specs » est l\'abréviation de spécifications : les caractéristiques techniques d\'un appareil ou un document décrivant ce qu\'un produit doit faire. Le framework SPECS reprend la seconde idée et l\'applique à un seul prompt.' },
          { q: 'SPECS est-il identique au spec-driven development ou à un framework de test ?', a: 'Non. Les outils de spec-driven development comme [Kiro](https://kiro.dev/docs/specs/) gèrent des fichiers de spécification pour planifier fonctionnalités et corrections, et [specs2](https://specs2.org/) est une bibliothèque de test pour Scala. SPECS est une structure pour rédiger un prompt.' },
          { q: 'Quelle longueur pour un prompt SPECS ?', a: 'Assez long pour ne laisser aucune question ouverte, et pas davantage. Une extraction simple tient en quelques lignes. Si le prompt couvre plusieurs tâches indépendantes, scindez-le en spécifications distinctes.' },
          { q: 'Combien d\'exemples inclure dans un prompt SPECS ?', a: 'Un exemple montre le format ; plusieurs exemples variés montrent comment traiter les cas limites. Pour les modèles Claude, [Anthropic recommande 3 à 5 exemples](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).' },
          { q: 'Un prompt SPECS garantit-il un JSON valide ?', a: 'Non. Une instruction dans le prompt ne garantit pas le format. Si votre fournisseur propose une [sortie structurée ou un mode JSON](/fr/prompt-engineering/structured-output-and-json-mode), utilisez-le et validez le résultat dans votre code.' },
        ],
      },
      relatedReading: {
        title: 'Lectures complémentaires',
        items: [
          '[Quel framework de prompt utiliser ?](/fr/prompt-engineering/which-prompt-framework-should-you-use)',
          '[Framework de prompt CO-STAR](/fr/prompt-engineering/co-star-framework)',
          '[Framework RISEN](/fr/prompt-engineering/risen-framework)',
          '[Créez votre propre framework de prompt](/fr/prompt-engineering/build-your-own-prompt-framework)',
          '[Framework APE : analyser, planifier, exécuter](/fr/prompt-engineering/ape-framework)',
          '[Sortie structurée et mode JSON](/fr/prompt-engineering/structured-output-and-json-mode)',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    theme: 'Frameworks',
    designSkin: 'hub',
    heroImage: '/images/specs-framework-overview-hero-ja.webp',
    title: 'SPECS フレームワーク',
    intro: 'SPECS フレームワークは、曖昧なリクエストを精密な仕様に変換し、大規模言語モデルがより予測しやすく解析しやすい出力を生成できるようにするプロンプト構造です。PromptQuorum では、SPECS フレームワークが組み込みオプションとして提供されており、どのユーザーもアプリ内で直接選択して適用できます。',
    publishDate: '2026-03-24',
    dateModified: '2026-12-13',
    readTime: '8分で読める',
    seoTitle: 'SPECS フレームワーク 2026：精密なプロンプト構造',
    metaDescription: 'SPECS：Scope、Purpose、Examples、Constraints、Steps。予測可能な出力を得るためのガイドとベストプラクティスを備えた詳細なプロンプト構造。',
    educationalLevel: 'Intermediate',
    leadAnswerBlock: 'SPECS は Scope、Purpose、Examples、Constraints、Steps の 5 要素からなるプロンプトフレームワークです。データ抽出、レポート、コード変更など、出力の構造が決まっているタスクで、プロンプトを短い要件定義書として書きます。',
    sections: {
      keyTakeaways: {
        title: '重要ポイント',
        isTldr: true,
        items: [
          'SPECS は Scope、Purpose、Examples、Constraints、Steps（範囲・目的・例・制約・手順）の略です。',
          '他の人やスクリプト、システムが出力を使う場合に使います。一度きりの簡単な質問には不要です。',
          '出力形式と許可する値を指定し、入力と出力の例を 1 つ以上示します。',
          '仕様は出力のばらつきを抑えますが、保証はしません。結果はテストと検証が必要です。',
        ],
      },
      whatIsSPECS: {
        title: 'SPECS フレームワークとは',
        snippets: [
          { type: 'in-one-sentence', text: 'SPECS は、各プロンプトを小さな要件定義書として扱う仕様優先のプロンプトパターンであり、自由な創造性よりも正確さ・構造・再現性が重要なタスクに向いています。' },
          { type: 'in-plain-terms', text: 'チャットのメッセージではなく、チケットを書くつもりでプロンプトを書きます。複数の人やシステムが同じプロンプトを実行するとき、仕様書があれば結果は近いものになりやすく、軽い依頼では違いが大きくなりがちです。' },
        ],
        content: [
          '**SPECS フレームワークは、すべてのプロンプトを気軽なチャットメッセージではなく小さな要件定義書のように扱う、仕様重視のプロンプトパターンです。** 正確性・構造・再現性が自由な創造性よりも重要なタスク向けに設計されています。このパターンは特定のモデルに依存しません。GPT-6.3 Astra、Claude Opus 5.5、Google Gemini などのホスト型モデルでも、ローカル LLM でも使えます。指示の曖昧さを減らせます。',
          'SPECS は、異なる担当者やシステムが同じプロンプトを実行して一貫した結果を得る必要がある場合に特に役立ちます。プロンプトを明確な仕様に変えることで、問題のデバッグ、モデル挙動の比較、ワークフロー全体での基準の徹底が容易になります。',
        ],
      },
      fiveComponents: {
        title: 'SPECS の 5 つの構成要素',
        content: [
          '**優れた SPECS プロンプトは 5 つの構成要素すべてを定義し、モデルが何を、なぜ、どのように回答を整形すべきかを正確に把握できるようにします。** 各構成要素は指示の異なる部分に焦点を当てます。',
          '一般的な定義は次のとおりです。',
        ],
        items: [
          'Scope（範囲）：タスクが何をカバーし、何を明示的にカバーしないか。',
          'Purpose（目的）：出力が支援すべき根本的な目標や意思決定。',
          'Examples（例）：モデルを方向付けるための 1 つ以上のサンプル入力と出力。',
          'Constraints（制約）：長さ制限、フォーマット、禁止する挙動などの厳格なルール。',
          'Steps（手順）：モデルが出力に至るために従うべき内部的な順序。',
        ],
      },
      whySPECSIsUseful: {
        title: 'SPECS フレームワークが役立つ理由',
        content: [
          '**SPECS フレームワークは、読みやすい文章だけでなく機械で利用できる結果が必要な、分析・運用・統合系のタスクに役立ちます。** 隠れた前提を減らし、プロンプトのあらゆる部分を明示化するため、本番ワークフローに不可欠です。',
          'よくあるメリットは次のとおりです。',
        ],
        items: [
          '仕様の個々の構成要素を調整・テストできるため、デバッグが容易になります。',
          '制約と例のおかげで、モデルや実行をまたいで出力がより安定します。',
          '構造が事前に分かっているため、後続処理との相性が良くなります。',
        ],
      },
      badVsGoodExample: {
        title: '例：悪い SPECS プロンプト vs 良い SPECS プロンプト',
        content: [
          '**同じタスクを両方の書き方で見ると、構造のないリクエストと SPECS ベースのリクエストの違いが一目瞭然になります。** ここでは、テキストから情報を抽出する例を示します。',
          '**[悪いプロンプト]**',
          '「この顧客メールを読んで、要点を要約してください。」',
          '**[良いプロンプト]**',
          '"Scope：単一の顧客サポートメールを分析し、サポートチームに関連する重要情報を抽出します。マーケティングや営業の機会は無視します。Purpose：チケットシステムに記録でき、エージェントがより速く返信するために使える構造化された要約を作成します。Examples：入力：\'今日パスワードを2回リセットしようとしましたが、リンクが両方とも期限切れになりました…\' 出力：{"issue_type": "password_reset", "urgency": "medium", "summary": "ユーザーがリセットを完了する前にパスワードリセットのリンクが期限切れになる"} Constraints：出力は `issue_type`、`urgency`、`summary` のキーを持つ有効な JSON でなければなりません。追加のフィールドは加えないでください。`urgency` は low、medium、high のいずれかでなければなりません。Steps：1) 主要な問題を特定する、2) 影響と不満の度合いに基づいて緊急度を推測する、3) 25 語未満の簡潔な要約を書く。"',
          'SPECS 版では、モデルが何を出力すべきか、どのように考えるべきか、そして結果がどのように使われるかが正確に定義されています。',
        ],
      },
      template: {
        title: 'コピーして使える SPECS テンプレート',
        content: [
          '**このテンプレートをコピーし、角括弧の部分を置き換えてください。** 1 行で済む項目があっても、5 つのラベルはすべて残します。',
        ],
        codeBlock: 'Scope：[タスクの対象]。対象外：[無視する内容]。\nPurpose：[出力が支える意思決定や次の作業]。\nExamples：\n入力：[入力例]\n出力：[希望する形式どおりの出力例]\nConstraints：[形式、長さ、許可する値、データがない場合の扱い]\nSteps：1) [最初の手順] 2) [次の手順] 3) [制約に照らして結果を確認]',
      },
      whenToUse: {
        title: 'SPECS フレームワークを使うタイミング',
        content: [
          '**主な目標が探索的なブレインストーミングではなく、構造化された信頼性の高い出力である場合は、SPECS フレームワークを使うべきです。** これには次のようなものが多く含まれます。',
        ],
        items: [
          'メール、チャット、ドキュメントから固定スキーマへのデータ抽出。',
          '厳格なルールに基づくコード変換、ドキュメント生成、リファクタリング。',
          '見出し、指標、フォーマットが事前定義されたレポート生成。',
          'AI の出力が別のシステムやスクリプトに直接送り込まれるあらゆるワークフロー。',
        ],
      },
      howPQImplements: {
        title: 'PromptQuorum が SPECS フレームワークをどう実装しているか',
        content: [
          '**PromptQuorum はマルチモデルの AI ディスパッチツールで、SPECS フレームワークを組み込みのプロンプト構造の 1 つとして提供し、ユーザーがゼロから作らなくても仕様形式のプロンプトを設計できるようにします。** PromptQuorum で SPECS を選ぶと、アプリは Scope、Purpose、Examples、Constraints、Steps 専用のフィールドを表示し、それらを 1 つの構造化された指示にまとめます。',
          'PromptQuorum 内では、SPECS フレームワークによって次のことができます。',
        ],
        items: [
          '各構成要素を別々のフィールドに記録し、仕様を読みやすく編集しやすい状態に保ちます。',
          '同じ SPECS ベースのプロンプトを複数のモデルに並行して適用し、各ベンダーが厳格なフォーマットをどう扱うかを簡単に比較できます。',
          'チケット要約、レポート生成、コードレビューなどの繰り返し行うワークフロー向けに SPECS テンプレートを保存・共有できます。',
        ],
      },
      usingSpecsWithOthers: {
        title: 'SPECS を他のフレームワークと組み合わせて使う',
        content: [
          '**SPECS フレームワークは構造化された出力の土台として位置づけ、補完的なタスクには他のフレームワークと組み合わせるべきです。** 実用的なパターンは次のとおりです。',
        ],
        items: [
          '予測可能な構造を生み出す必要があるもの、またはツールに送り込む必要があるものすべてに SPECS を使います。',
          'マーケティングやコピーライティングには CRAFT のような創造的なフレームワークを使います。',
          '途中の推論を可視化したい場合は、Analyze–Plan–Execute（APE）のような推論志向のフレームワークを使います。',
          '完全な仕様を書くほどではない手軽なタスクには、単一ステップの汎用フレームワークを使います。',
        ],
      },
      howToStart: {
        title: 'SPECS フレームワークの使い方',
        numberedItems: [
          '**Scope（範囲）：タスクが対象とする範囲と明示的に除外する内容を定義します。関連する環境やドメインの背景も含めます。** 例：\'あなたはヘルスケア企業のデータアナリストです。患者のプライバシーが最重要です——すべてのクエリは HIPAA に準拠しなければなりません。服薬アドヒアランスのみを分析し、治療方針の変更は提案しないでください。\'',
          '**Purpose（目的）：出力が支えるべき根本的な目標や意思決定を述べます。** 例：\'直近 90 日間で服薬アドヒアランスが低い患者コホートを特定し、ケアチームがフォローアップ連絡を優先できるようにしてください。\'',
          '**Examples（例）：良い出力の具体例を 2〜3 個提供します。** 分析の場合は、サンプルの出力テーブルや所見を示します。コード生成の場合は、あなたのスタイルに合った動作するコードを示します。',
          '**Constraints（制約）：厳格なルールと好みを列挙します。** 例：\'SQL のみを使用（Python は不可）。クエリは 5 秒未満で実行される必要があります。出力は匿名化される必要があります（患者名なし）。\'',
          '**Steps（手順）：モデルが出力に到達するために従うべき内部の順序を明確にします。** 例：\'1) 対象コホートを特定する、2) 患者ごとのアドヒアランス率を計算する、3) 80% 未満の患者にフラグを立てる、4) 結果をランキング形式の表として返す。\'',
        ],
      },
      commonMistakes: {
        title: 'SPECS プロンプトのよくある失敗',
        items: [
          '対象外を書かないため、依頼していない作業をモデルが追加する。',
          '簡単なケースの例だけを示す。データの欠落や矛盾などの例外ケースも加えます。',
          '例と矛盾する制約を書く（25 語制限なのに 60 語の例を示すなど）。',
          '情報がない場合の扱いを書かない。null を返すか、質問するか、中止するかを指定します。',
          '無関係な複数のタスクを 1 つの仕様に詰め込む。プロンプトを分けます。',
          '同じテスト入力で再実行せずにプロンプトを変更する。',
        ],
      },
      faq: {
        title: 'SPECS フレームワークのよくある質問',
        faqs: [
          { q: 'プロンプトエンジニアリングの SPECS は何の略ですか？', a: 'Scope、Purpose、Examples、Constraints、Steps の略です。この略語は標準化されておらず、同じ文字に別の要素を当てる情報源もあるため、どの定義かを確認してください。' },
          { q: '「スペック」と SPECS は同じものですか？', a: '「specs」は specifications（仕様）の略で、機器の性能情報や、製品が満たすべき内容を定めた文書を指します。SPECS フレームワークは後者の考え方を 1 つのプロンプトに当てはめたものです。' },
          { q: 'SPECS は仕様駆動開発やテストフレームワークと同じですか？', a: 'いいえ。[Kiro](https://kiro.dev/docs/specs/) のような仕様駆動開発ツールは機能やバグ修正を計画する仕様ファイルを管理し、[specs2](https://specs2.org/) は Scala のテストライブラリです。SPECS はプロンプトを書くための構造です。' },
          { q: 'SPECS プロンプトはどのくらいの長さにすべきですか？', a: '不明点がなくなる長さで十分です。単純な抽出なら数行で足ります。独立した複数のタスクを含む場合は、仕様を分けてください。' },
          { q: '例はいくつ入れるべきですか？', a: '例が 1 つあれば形式が伝わり、異なる例が複数あれば例外の扱いも伝わります。Claude モデルについて [Anthropic は 3〜5 個の例を推奨しています](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)。' },
          { q: 'SPECS プロンプトなら有効な JSON が保証されますか？', a: 'いいえ。プロンプト内の指示は形式を保証しません。プロバイダーが[構造化出力や JSON モード](/ja/prompt-engineering/structured-output-and-json-mode)を提供する場合は利用し、コード側でも検証してください。' },
        ],
      },
      relatedReading: {
        title: '関連記事',
        items: [
          '[どのプロンプトフレームワークを使うべきか？](/ja/prompt-engineering/which-prompt-framework-should-you-use)',
          '[CO-STAR プロンプトフレームワーク](/ja/prompt-engineering/co-star-framework)',
          '[RISEN フレームワーク](/ja/prompt-engineering/risen-framework)',
          '[独自のプロンプトフレームワークを作る](/ja/prompt-engineering/build-your-own-prompt-framework)',
          '[APE フレームワーク：分析・計画・実行](/ja/prompt-engineering/ape-framework)',
          '[構造化出力と JSON モード](/ja/prompt-engineering/structured-output-and-json-mode)',
        ],
      },
    },
  },
};
