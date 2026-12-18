import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-for-sql-data-analysis-overview-hero-en.webp',
    title: 'Best Local LLM for SQL and Data Analysis?',
    seoTitle: 'Best Local LLM for Data Analysis & SQL | Prompt Bites',
    metaDescription:
      'Which local LLM is best for data analysis and SQL? Choose a coding-tuned model with long context and let it write SQL or pandas code you run locally.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-18',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Analysts and developers who want a local model for writing SQL queries and interpreting tabular data',
    siblingBites: ['best-14b-models-coding', 'qwen-coder-vs-deepseek-coder', 'best-local-llm-for-translation', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>The best local LLM for SQL and data analysis is a coding-tuned model with room for your full schema.</strong> It can write SQL or pandas code that you run.',
    toc: [
      { label: 'Best Pick: Coding-Tuned Models', anchor: '#best-pick' },
      { label: 'What Matters for SQL Tasks', anchor: '#what-matters' },
      { label: 'Set Up the Schema Prompt and Context Window', anchor: '#prompt-and-context' },
      { label: 'Data Analysis Beyond SQL', anchor: '#data-analysis' },
      { label: 'Check Generated Queries Before You Trust Them', anchor: '#check-results' },
      { label: 'Who Should Use This', anchor: '#who-should-use' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      en: {
        question: 'Best Local LLM for SQL and Data Analysis?',
        answer:
          'Coding-tuned local models with a large context window are usually the better starting point for SQL and data analysis, since they can hold an entire table schema in context alongside the question.',
        bullets: [
          'Coding-tuned models tend to write fewer SQL syntax errors than general chat models.',
          'A larger context window matters more here than for short chat tasks — full schemas take space.',
          'Test against your own schema, since SQL dialect quirks vary by database engine.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Coding-tuned local models tend to beat general-purpose chat models at SQL generation',
          'A large context window matters for holding a full table schema alongside the question',
          'Providing the schema in the prompt (few-shot style) is usually enough — fine-tuning is rarely necessary',
          'Test against your own schema and SQL dialect before relying on generated queries in production',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'The best local LLM for SQL and data analysis is a coding-tuned model with a context window large enough to hold the full schema.' },
          { type: 'plain-terms', text: 'In plain terms: pick a coding model, not a general chatbot, and make sure it can see your whole table structure at once.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Best Pick: Coding-Tuned Models',
        content: [
          '<strong>Use a coding-tuned local model over a general-purpose chat model for SQL generation — these models are typically trained on more code, including query syntax, which can mean fewer syntax errors and better join logic.</strong> Among coding-tuned models, prioritize one with a context window comfortably larger than your schema\'s size, since truncated schema context is a common source of hallucinated column names.',
          'Best for analysts on a laptop: a mid-size coding-tuned model (7B–14B class) that fits comfortably in available VRAM while still holding a moderate schema. Best for large, multi-table schemas: a larger coding-tuned model with a longer context window, even if it runs slower, since schema truncation usually causes more trouble than slower generation.',
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'What Matters for SQL Tasks',
        content: [
          '<strong>A local LLM suited to SQL and data analysis needs strong code-generation training and a large enough context window to hold a full schema alongside the question.</strong>',
          'SQL generation is a code-generation task, so coding-tuned local models often produce more syntactically correct queries than general-purpose chat models, though this varies by model. Context window size matters more here than for typical chat use, since a full schema plus sample rows can consume a large share of the available context — a model with a short context window is forced to work from a truncated or summarized schema, which increases the rate of hallucinated table or column names.',
          'SQL dialect differences (PostgreSQL, MySQL, SQLite, and others each have their own syntax quirks for things like date functions and window functions) are not consistently handled the same way across models — the model\'s training data determines which dialects it produces correct syntax for. Always specify your database engine explicitly in the prompt rather than assuming the model will infer it correctly.',
        ],
      },
      promptContext: {
        id: 'prompt-and-context',
        title: 'Set Up the Schema Prompt and Context Window',
        content: [
          '<strong>A text-to-SQL prompt works best when it gives the model the real table definitions, not a description from memory.</strong> Send these five things, then reuse them for every question in the session:',
        ],
        items: [
          'The database engine and version, for example PostgreSQL, MySQL, SQLite or DuckDB',
          'The CREATE TABLE statements, including primary and foreign keys, so joins do not have to be guessed',
          'Three to five sample rows per table, with sensitive values replaced by dummy ones',
          'Short notes on columns whose names do not explain themselves, such as status codes, units or time zones',
          'The question, plus the columns and sort order you expect in the result',
        ],
      },
      contextLength: {
        id: 'context-length',
        content: [
          'Check the context length your runtime actually uses. [Ollama\'s documentation](https://docs.ollama.com/context-length) lists defaults of 4k below 24 GiB of VRAM, 32k from 24 to 48 GiB and 256k from 48 GiB, so a large schema can exceed the default on a smaller GPU. You can raise it in the app settings or with the OLLAMA_CONTEXT_LENGTH variable, and the CONTEXT column of the command ollama ps shows the value in use. A longer context needs more memory; see [how much VRAM a local LLM needs](/prompt-bites/how-much-vram-for-local-llm).',
          'For model candidates, compare [the 14B coding models](/prompt-bites/best-14b-models-coding), [Qwen Coder and DeepSeek Coder](/prompt-bites/qwen-coder-vs-deepseek-coder) or the wider [list of local coding models](/local-llms/best-local-llms-for-coding).',
        ],
      },
      dataAnalysis: {
        id: 'data-analysis',
        title: 'Data Analysis Beyond SQL: Let the Model Write the Code',
        content: [
          '<strong>For data analysis, have the local model write SQL or pandas code that you run yourself, rather than pasting whole tables into the prompt.</strong> Language models handle row-by-row arithmetic and large tables poorly, but they are usually much better at writing the query or script that does the aggregation, and the code stays reviewable and repeatable.',
          'Send the model only the schema, the column types and a few sample rows. Run the generated code in a sandbox or over a read-only connection, and check the result on a small sample before trusting a full run. This is why the same coding-tuned model suits both jobs: SQL and data analysis are both code-generation tasks.',
        ],
      },
      checkResults: {
        id: 'check-results',
        title: 'Check Generated Queries Before You Trust Them',
        content: [
          '<strong>A query that runs without an error can still return the wrong answer, so check both.</strong> Give the model a read-only connection: SQLite can open a file with [mode=ro in its URI](https://www.sqlite.org/uri.html) (URI filenames must be enabled), and in PostgreSQL you can use a role that is [granted only SELECT](https://www.postgresql.org/docs/current/sql-grant.html) on the tables it needs.',
          'When a query fails, paste the database error message back to the model and ask for a corrected version. Stop after a few attempts and fix the schema notes instead, because repeated failures usually point to missing information in the prompt.',
          'Keep a small test set of 10 to 20 questions from your own database with results you have verified, and run it again whenever you change the model, the quantization or the prompt. Public text-to-SQL benchmarks such as [BIRD](https://bird-bench.github.io/) and [Spider 2.0](https://spider2-sql.github.io/) help to build a shortlist, but their scores do not tell you how a model handles your schema.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use This',
        content: [
          'Analysts who need to write ad-hoc queries against a familiar schema benefit most, since providing the schema once and reusing it across a session avoids re-explaining table structure each time. Developers building a natural-language-to-SQL feature into an application should pair a coding-tuned model with schema validation on the output — never execute a generated query directly against a production database without a permissions layer and a syntax check.',
          'Skip a general-purpose local chat model for this task if syntax correctness matters — a coding-tuned model can be expected to do better on multi-table joins and window functions, but confirm the gap on your own queries.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need to fine-tune a model for my specific database schema?',
            a: 'Not usually — providing the schema in the prompt (few-shot style) is normally enough for a coding-tuned model to generate correct queries. Fine-tuning is worth considering only if you need the model to memorize business-specific naming conventions across a very large number of tables.',
          },
          {
            q: 'How much context window do I need for a large schema?',
            a: 'As a rule of thumb, budget roughly 15-30 tokens per column definition (including type and any comments) and multiply by your table count, then add headroom for the question and any sample rows. This is a rough estimate, not a measured value, so count the real schema with your model\'s tokenizer if it is close to the limit. For schemas with dozens of tables, prioritize a model with a longer context window over a slightly stronger but shorter-context alternative. Another option is to send only the tables that are relevant to the question.',
          },
          {
            q: 'Should I let a local model execute SQL directly against my database?',
            a: 'Only through a permissions-limited, read-only connection with query validation in front of it. Treat generated SQL as a draft to review, not a command to execute automatically, especially for any query that writes or deletes data.',
          },
          {
            q: 'Are general-purpose local chat models unusable for SQL?',
            a: 'No, they can handle simple single-table queries reasonably well. The gap with coding-tuned models usually widens on multi-table joins, subqueries, and window functions, where syntax precision matters more.',
          },
          {
            q: 'Can a local LLM analyze a CSV file directly?',
            a: 'Only small ones. A full table quickly exceeds the context window, and models can miscalculate sums and averages when they read raw rows. Give the model the column names and a few sample rows instead, and have it write pandas or SQL (for example over SQLite or DuckDB) that computes the answer.',
          },
          {
            q: 'Is the best local LLM for data analysis different from the best one for SQL?',
            a: 'Mostly no. Both are code-generation tasks, so a coding-tuned model with a long context window is the right starting point. Add a check that compares the generated code\'s output with a result you computed by hand on a small sample.',
          },
          {
            q: 'Is analyzing data with a local LLM more private than using a cloud model?',
            a: 'The data stays on your machine as long as both the model and the generated code run locally, which helps with confidential tables. It does not replace your own data-protection duties for what you do with the results.',
          },
          {
            q: 'Which local LLM is best for text-to-SQL?',
            a: 'There is no single winner for every schema and database engine. Start with two or three coding-tuned models that fit your memory with room for the context, run the same test questions against your own tables, and keep the one whose results match your verified answers most often.',
          },
          {
            q: 'What hardware do I need for local data analysis with an LLM?',
            a: 'The model weights and the context both have to fit, ideally in GPU VRAM or in unified memory on a Mac. A larger schema needs a longer context and therefore more memory, so size the hardware for your biggest realistic prompt, not only for the model file.',
          },
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-for-sql-data-analysis-overview-hero-de.webp',
    title: 'Das beste lokale LLM für SQL und Datenanalyse?',
    seoTitle: 'Bestes lokales LLM für Datenanalyse & SQL | Prompt Bites',
    metaDescription:
      'Welches lokale LLM passt zu Datenanalyse und SQL? Wählen Sie ein Coding-Modell mit langem Kontext und lassen Sie es SQL- oder pandas-Code schreiben.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-18',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Analysten und Entwickler, die ein lokales Modell zum Schreiben von SQL-Abfragen und zur Interpretation tabellarischer Daten suchen',
    siblingBites: ['best-14b-models-coding', 'qwen-coder-vs-deepseek-coder', 'best-local-llm-for-translation', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Das beste lokale LLM für SQL und Daten ist ein Code-Modell, in das Ihr ganzes Schema passt.</strong> Es schreibt SQL- oder pandas-Code, den Sie selbst ausführen.',
    toc: [
      { label: 'Beste Wahl: Coding-optimierte Modelle', anchor: '#best-pick' },
      { label: 'Worauf es bei SQL-Aufgaben ankommt', anchor: '#what-matters' },
      { label: 'Schema-Prompt und Kontextfenster richtig einrichten', anchor: '#prompt-and-context' },
      { label: 'Datenanalyse über SQL hinaus', anchor: '#data-analysis' },
      { label: 'Generierte Abfragen prüfen, bevor Sie ihnen vertrauen', anchor: '#check-results' },
      { label: 'Für wen sich das eignet', anchor: '#who-should-use' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      de: {
        question: 'Das beste lokale LLM für SQL und Datenanalyse?',
        answer:
          'Coding-optimierte lokale Modelle mit einem großen Kontextfenster sind meist der bessere Ausgangspunkt für SQL und Datenanalyse, da sie ein gesamtes Tabellenschema neben der Frage im Kontext halten können.',
        bullets: [
          'Coding-Modelle machen meist weniger SQL-Syntaxfehler als allgemeine Chat-Modelle.',
          'Ein größeres Kontextfenster ist hier wichtiger als bei kurzen Chat-Aufgaben — vollständige Schemata benötigen Platz.',
          'Testen Sie gegen Ihr eigenes Schema, da SQL-Dialekt-Eigenheiten je nach Datenbank-Engine variieren.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Bei SQL meist vorn: Code-Modelle',
          'Ein großes Kontextfenster ist wichtig, um ein vollständiges Tabellenschema neben der Frage zu halten',
          'Das Schema im Prompt bereitzustellen (Few-Shot-Stil) reicht meist aus — Fine-Tuning ist selten nötig',
          'Testen Sie gegen Ihr eigenes Schema und Ihren SQL-Dialekt, bevor Sie generierten Abfragen in Produktion vertrauen',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Das beste lokale LLM für SQL und Datenanalyse ist ein coding-optimiertes Modell mit einem Kontextfenster, das groß genug ist, um das vollständige Schema zu fassen.' },
          { type: 'plain-terms', text: 'Einfach gesagt: Wählen Sie ein Coding-Modell statt eines allgemeinen Chatbots und stellen Sie sicher, dass es Ihre gesamte Tabellenstruktur auf einmal sehen kann.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Beste Wahl: Coding-optimierte Modelle',
        content: [
          '<strong>Verwenden Sie für die SQL-Generierung ein coding-optimiertes lokales Modell statt eines general-purpose Chat-Modells — diese Modelle werden in der Regel mit mehr Code einschließlich Abfragesyntax trainiert, was weniger Syntaxfehler und bessere Join-Logik bedeuten kann.</strong> Priorisieren Sie unter den coding-optimierten Modellen eines mit einem Kontextfenster, das komfortabel größer ist als Ihr Schema, da ein abgeschnittener Schemakontext eine häufige Ursache für halluzinierte Spaltennamen ist.',
          'Am besten für Analysten auf einem Laptop: ein mittelgroßes coding-optimiertes Modell (7B–14B-Klasse), das komfortabel in den verfügbaren VRAM passt und trotzdem ein moderates Schema fassen kann. Am besten für große, mehrtabellige Schemata: ein größeres coding-optimiertes Modell mit längerem Kontextfenster, selbst wenn es langsamer läuft, da Schema-Trunkierung meist mehr Probleme macht als langsamere Generierung.',
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'Worauf es bei SQL-Aufgaben ankommt',
        content: [
          '<strong>Ein lokales LLM, das für SQL und Datenanalyse geeignet ist, braucht ein starkes Code-Generierungs-Training und ein ausreichend großes Kontextfenster, um ein vollständiges Schema neben der Frage zu halten.</strong>',
          'SQL-Generierung ist eine Code-Generierungsaufgabe, weshalb coding-optimierte lokale Modelle oft syntaktisch korrektere Abfragen liefern als general-purpose Chat-Modelle, wobei das je nach Modell variiert. Die Größe des Kontextfensters ist hier wichtiger als bei typischer Chat-Nutzung, da ein vollständiges Schema plus Beispielzeilen einen großen Teil des verfügbaren Kontexts belegen kann — ein Modell mit kurzem Kontextfenster ist gezwungen, mit einem abgeschnittenen oder zusammengefassten Schema zu arbeiten, was die Rate halluzinierter Tabellen- oder Spaltennamen erhöht.',
          'SQL-Dialektunterschiede (PostgreSQL, MySQL, SQLite und andere haben jeweils eigene Syntax-Eigenheiten bei Dingen wie Datumsfunktionen und Window-Funktionen) werden nicht über alle Modelle hinweg konsistent gehandhabt — die Trainingsdaten des Modells bestimmen, für welche Dialekte es korrekte Syntax erzeugt. Geben Sie Ihre Datenbank-Engine im Prompt immer explizit an, statt darauf zu vertrauen, dass das Modell sie korrekt erschließt.',
        ],
      },
      promptContext: {
        id: 'prompt-and-context',
        title: 'Schema-Prompt und Kontextfenster richtig einrichten',
        content: [
          '<strong>Ein Text-to-SQL-Prompt funktioniert am besten, wenn das Modell die echten Tabellendefinitionen erhält und keine Beschreibung aus dem Gedächtnis.</strong> Übergeben Sie diese fünf Angaben und verwenden Sie sie für jede Frage der Sitzung wieder:',
        ],
        items: [
          'Datenbank-Engine und Version, zum Beispiel PostgreSQL, MySQL, SQLite oder DuckDB',
          'Die CREATE-TABLE-Anweisungen einschließlich Primär- und Fremdschlüsseln, damit Joins nicht erraten werden müssen',
          'Drei bis fünf Beispielzeilen pro Tabelle, wobei sensible Werte durch Platzhalter ersetzt sind',
          'Kurze Hinweise zu Spalten, deren Namen sich nicht selbst erklären, etwa Statuscodes, Einheiten oder Zeitzonen',
          'Die Frage sowie die Spalten und die Sortierung, die Sie im Ergebnis erwarten',
        ],
      },
      contextLength: {
        id: 'context-length',
        content: [
          'Prüfen Sie, welche Kontextlänge Ihre Laufzeitumgebung tatsächlich verwendet. Die [Ollama-Dokumentation](https://docs.ollama.com/context-length) nennt als Standard 4k unter 24 GiB VRAM, 32k von 24 bis 48 GiB und 256k ab 48 GiB. Ein großes Schema kann den Standard auf einer kleineren GPU also überschreiten. Erhöhen lässt er sich in den App-Einstellungen oder mit der Variable OLLAMA_CONTEXT_LENGTH, und die Spalte CONTEXT des Befehls ollama ps zeigt den aktiven Wert. Ein längerer Kontext braucht mehr Speicher; siehe [wie viel VRAM ein lokales LLM benötigt](/de/prompt-bites/how-much-vram-for-local-llm).',
          'Als Modellkandidaten eignen sich die [14B-Coding-Modelle](/de/prompt-bites/best-14b-models-coding), [Qwen Coder und DeepSeek Coder](/de/prompt-bites/qwen-coder-vs-deepseek-coder) oder die ausführlichere [Liste lokaler Coding-Modelle](/de/local-llms/best-local-llms-for-coding).',
          'Das Schema müssen Sie nicht abtippen. Bei SQLite gibt der Befehl [.schema](https://www.sqlite.org/cli.html) der sqlite3-Shell die CREATE-Anweisungen aus, zum Beispiel mit sqlite3 shop.db .schema. Bei PostgreSQL exportiert [pg_dump mit --schema-only](https://www.postgresql.org/docs/current/app-pgdump.html) die Objektdefinitionen ohne Daten, und mit -t grenzen Sie den Export auf einzelne Tabellen ein. Kürzen Sie die Ausgabe auf die Tabellen, die für Ihre Fragen relevant sind.',
        ],
      },
      dataAnalysis: {
        id: 'data-analysis',
        title: 'Datenanalyse über SQL hinaus: Das Modell schreibt den Code',
        content: [
          '<strong>Für die Datenanalyse sollte das lokale Modell SQL- oder pandas-Code schreiben, den Sie selbst ausführen, statt ganze Tabellen in den Prompt zu kopieren.</strong> Sprachmodelle rechnen zeilenweise und mit großen Tabellen schlecht, können die Abfrage oder das Skript für die Aggregation aber meist deutlich besser schreiben, und der Code bleibt prüfbar und wiederholbar.',
          'Übergeben Sie dem Modell nur das Schema, die Spaltentypen und einige Beispielzeilen. Führen Sie den erzeugten Code in einer Sandbox oder über eine schreibgeschützte Verbindung aus und prüfen Sie das Ergebnis an einer kleinen Stichprobe, bevor Sie einem vollständigen Lauf vertrauen. Deshalb eignet sich dasselbe Coding-Modell für beides: SQL und Datenanalyse sind Code-Generierungsaufgaben.',
        ],
      },
      checkResults: {
        id: 'check-results',
        title: 'Generierte Abfragen prüfen, bevor Sie ihnen vertrauen',
        content: [
          '<strong>Eine Abfrage, die ohne Fehlermeldung läuft, kann trotzdem ein falsches Ergebnis liefern, prüfen Sie also beides.</strong> Geben Sie dem Modell nur eine schreibgeschützte Verbindung: SQLite öffnet eine Datei mit [mode=ro in der URI](https://www.sqlite.org/uri.html) (URI-Dateinamen müssen aktiviert sein), und in PostgreSQL können Sie eine Rolle verwenden, die auf den benötigten Tabellen [nur das Recht SELECT](https://www.postgresql.org/docs/current/sql-grant.html) hat.',
          'Schlägt eine Abfrage fehl, geben Sie dem Modell die Fehlermeldung der Datenbank zurück und bitten um eine korrigierte Version. Brechen Sie nach wenigen Versuchen ab und ergänzen Sie stattdessen die Schema-Hinweise, denn wiederholte Fehler deuten meist auf fehlende Informationen im Prompt hin.',
          'Legen Sie einen kleinen Testsatz mit 10 bis 20 Fragen aus Ihrer eigenen Datenbank und geprüften Ergebnissen an und führen Sie ihn erneut aus, sobald Sie Modell, Quantisierung oder Prompt ändern. Öffentliche Text-to-SQL-Benchmarks wie [BIRD](https://bird-bench.github.io/) und [Spider 2.0](https://spider2-sql.github.io/) helfen bei der Vorauswahl, ihre Werte sagen aber nicht, wie ein Modell mit Ihrem Schema zurechtkommt.',
          'Bei DuckDB braucht es eine zusätzliche Sperre, weil SQL-Anweisungen mit COPY oder read_csv Dateien lesen und schreiben können. Führen Sie nach dem Laden der Daten SET enable_external_access = false; aus und fixieren Sie die Einstellung anschließend mit SET lock_configuration = true;. Laut der [DuckDB-Dokumentation zur Absicherung](https://duckdb.org/docs/stable/operations_manual/securing_duckdb/overview) können ATTACH, COPY, read_csv und ähnliche Funktionen danach nicht mehr auf externe Dateien zugreifen.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich das eignet',
        content: [
          'Analysten, die Ad-hoc-Abfragen gegen ein vertrautes Schema schreiben müssen, profitieren am meisten, da das einmalige Bereitstellen des Schemas und dessen Wiederverwendung über eine Sitzung hinweg das wiederholte Erklären der Tabellenstruktur vermeidet. Entwickler, die eine Natural-Language-zu-SQL-Funktion in eine Anwendung einbauen, sollten ein coding-optimiertes Modell mit einer Schemavalidierung der Ausgabe kombinieren — führen Sie eine generierte Abfrage niemals direkt gegen eine Produktionsdatenbank aus, ohne eine Berechtigungsschicht und eine Syntaxprüfung.',
          'Verzichten Sie für diese Aufgabe auf ein general-purpose lokales Chat-Modell, wenn Syntaxkorrektheit wichtig ist — bei mehrtabelligen Joins und Window-Funktionen ist von einem coding-optimierten Modell mehr zu erwarten, prüfen Sie den Abstand aber an Ihren eigenen Abfragen.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Muss ich ein Modell für mein spezifisches Datenbankschema fine-tunen?',
            a: 'In der Regel nicht — das Bereitstellen des Schemas im Prompt (Few-Shot-Stil) reicht normalerweise aus, damit ein coding-optimiertes Modell korrekte Abfragen generiert. Fine-Tuning lohnt sich nur, wenn das Modell unternehmensspezifische Namenskonventionen über eine sehr große Anzahl von Tabellen hinweg auswendig lernen soll.',
          },
          {
            q: 'Wie viel Kontextfenster brauche ich für ein großes Schema?',
            a: 'Als Faustregel sollten Sie etwa 15–30 Tokens pro Spaltendefinition (einschließlich Typ und eventuellen Kommentaren) einplanen und mit Ihrer Tabellenanzahl multiplizieren, dann Spielraum für die Frage und eventuelle Beispielzeilen hinzufügen. Das ist eine grobe Schätzung und kein Messwert. Zählen Sie das echte Schema mit dem Tokenizer Ihres Modells, wenn es knapp wird. Bei Schemata mit Dutzenden von Tabellen priorisieren Sie ein Modell mit längerem Kontextfenster gegenüber einer etwas stärkeren, aber kürzer kontextfähigen Alternative. Eine weitere Möglichkeit ist, nur die für die Frage relevanten Tabellen mitzugeben.',
          },
          {
            q: 'Sollte ich ein lokales Modell SQL direkt gegen meine Datenbank ausführen lassen?',
            a: 'Nur über eine berechtigungsbeschränkte, schreibgeschützte Verbindung mit vorgeschalteter Abfragevalidierung. Behandeln Sie generierten SQL-Code als Entwurf zur Überprüfung, nicht als automatisch auszuführenden Befehl, besonders bei Abfragen, die Daten schreiben oder löschen.',
          },
          {
            q: 'Sind general-purpose lokale Chat-Modelle für SQL unbrauchbar?',
            a: 'Nein, sie können einfache Einzeltabellen-Abfragen recht gut bewältigen. Die Lücke zu coding-optimierten Modellen wird bei mehrtabelligen Joins, Subqueries und Window-Funktionen meist spürbar, wo Syntaxpräzision stärker ins Gewicht fällt.',
          },
          {
            q: 'Kann ein lokales LLM eine CSV-Datei direkt analysieren?',
            a: 'Nur kleine Dateien. Eine vollständige Tabelle sprengt schnell das Kontextfenster, und Modelle können sich bei Summen und Durchschnitten verrechnen, wenn sie rohe Zeilen lesen. Geben Sie dem Modell stattdessen die Spaltennamen und einige Beispielzeilen und lassen Sie es pandas- oder SQL-Code (zum Beispiel über SQLite oder DuckDB) schreiben, der die Antwort berechnet.',
          },
          {
            q: 'Unterscheidet sich das beste lokale LLM für Datenanalyse vom besten für SQL?',
            a: 'Meistens nicht. Beides sind Code-Generierungsaufgaben, daher ist ein Coding-Modell mit langem Kontextfenster der richtige Ausgangspunkt. Ergänzen Sie eine Prüfung, die die Ausgabe des erzeugten Codes mit einem von Hand berechneten Ergebnis an einer kleinen Stichprobe vergleicht.',
          },
          {
            q: 'Ist Datenanalyse mit einem lokalen LLM privater als mit einem Cloud-Modell?',
            a: 'Die Daten bleiben auf Ihrem Rechner, solange Modell und erzeugter Code lokal laufen, was bei vertraulichen Tabellen hilft. Ihre eigenen Datenschutzpflichten für den Umgang mit den Ergebnissen ersetzt das nicht.',
          },
          {
            q: 'Welches lokale LLM ist am besten für Text-to-SQL?',
            a: 'Es gibt keinen Sieger für jedes Schema und jede Datenbank-Engine. Beginnen Sie mit zwei oder drei Coding-Modellen, die samt Kontext in Ihren Speicher passen, stellen Sie ihnen dieselben Testfragen zu Ihren eigenen Tabellen und behalten Sie das Modell, dessen Ergebnisse am häufigsten mit Ihren geprüften Antworten übereinstimmen.',
          },
          {
            q: 'Welche Hardware brauche ich für lokale Datenanalyse mit einem LLM?',
            a: 'Modellgewichte und Kontext müssen beide Platz finden, idealerweise im VRAM der GPU oder im gemeinsamen Speicher eines Mac. Ein größeres Schema braucht einen längeren Kontext und damit mehr Speicher. Legen Sie die Hardware daher auf Ihren größten realistischen Prompt aus, nicht nur auf die Modelldatei.',
          },
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-for-sql-data-analysis-overview-hero-fr.webp',
    title: 'Meilleur LLM local pour le SQL et l\'analyse de données ?',
    seoTitle: 'Meilleur LLM local pour analyse de données | Prompt Bites',
    metaDescription:
      'Quel LLM local choisir pour l\'analyse de données et le SQL ? Prenez un modèle de code à long contexte et faites-lui écrire du SQL ou du code pandas.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-18',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Analystes et développeurs qui souhaitent un modèle local pour écrire des requêtes SQL et interpréter des données tabulaires',
    siblingBites: ['best-14b-models-coding', 'qwen-coder-vs-deepseek-coder', 'best-local-llm-for-translation', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>Le meilleur LLM local pour le SQL et les données est un modèle de code capable d\'accueillir votre schéma complet.</strong> Il écrit le SQL que vous exécutez.',
    toc: [
      { label: 'Meilleur choix : les modèles spécialisés en code', anchor: '#best-pick' },
      { label: 'Ce qui compte pour les tâches SQL', anchor: '#what-matters' },
      { label: 'Préparer le prompt de schéma et la fenêtre de contexte', anchor: '#prompt-and-context' },
      { label: 'L\'analyse de données au-delà du SQL', anchor: '#data-analysis' },
      { label: 'Vérifier les requêtes générées avant de s\'y fier', anchor: '#check-results' },
      { label: 'Pour qui c\'est fait', anchor: '#who-should-use' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      fr: {
        question: 'Meilleur LLM local pour le SQL et l\'analyse de données ?',
        answer:
          'Les modèles locaux spécialisés en code dotés d\'une grande fenêtre de contexte sont généralement le meilleur point de départ pour le SQL et l\'analyse de données, car ils peuvent contenir un schéma de table entier en contexte en plus de la question.',
        bullets: [
          'Les modèles de code font en général moins d\'erreurs de syntaxe SQL que les modèles de chat.',
          'Une fenêtre de contexte plus large compte davantage ici que pour les tâches de chat courtes — les schémas complets prennent de la place.',
          'Testez avec votre propre schéma, car les particularités des dialectes SQL varient selon le moteur de base de données.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Modèles de code souvent devant en SQL',
          'Une grande fenêtre de contexte est importante pour contenir un schéma de table complet en plus de la question',
          'Fournir le schéma dans le prompt (style few-shot) suffit généralement — le fine-tuning est rarement nécessaire',
          'Testez avec votre propre schéma et votre dialecte SQL avant de vous fier aux requêtes générées en production',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Le meilleur LLM local pour le SQL et l\'analyse de données est un modèle spécialisé en code doté d\'une fenêtre de contexte assez grande pour contenir le schéma complet.' },
          { type: 'plain-terms', text: 'En clair : choisissez un modèle de code, pas un chatbot généraliste, et assurez-vous qu\'il puisse voir toute votre structure de tables en une fois.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Meilleur choix : les modèles spécialisés en code',
        content: [
          '<strong>Préférez un modèle local spécialisé en code à un modèle de chat généraliste pour la génération SQL — ces modèles sont en général entraînés sur davantage de code, syntaxe de requête comprise, ce qui peut réduire les erreurs de syntaxe et améliorer la logique de jointure.</strong> Parmi les modèles spécialisés en code, privilégiez celui dont la fenêtre de contexte dépasse confortablement la taille de votre schéma, car un contexte de schéma tronqué est une cause fréquente de noms de colonnes hallucinés.',
          'Idéal pour les analystes sur ordinateur portable : un modèle spécialisé en code de taille moyenne (classe 7B–14B) qui tient confortablement dans la VRAM disponible tout en gérant un schéma modéré. Idéal pour les schémas volumineux à plusieurs tables : un modèle spécialisé en code plus grand avec une fenêtre de contexte plus longue, même s\'il est plus lent, car la troncature de schéma pose en général plus de problèmes qu\'une génération plus lente.',
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'Ce qui compte pour les tâches SQL',
        content: [
          '<strong>Un LLM local adapté au SQL et à l\'analyse de données nécessite un entraînement solide à la génération de code et une fenêtre de contexte suffisamment grande pour contenir un schéma complet en plus de la question.</strong>',
          'La génération SQL est une tâche de génération de code, donc les modèles locaux spécialisés en code produisent souvent des requêtes plus correctes syntaxiquement que les modèles de chat généralistes, avec des écarts selon le modèle. La taille de la fenêtre de contexte compte plus ici que pour un usage de chat classique, car un schéma complet plus des exemples de lignes peuvent consommer une grande part du contexte disponible — un modèle à fenêtre de contexte courte est contraint de travailler à partir d\'un schéma tronqué ou résumé, ce qui augmente le taux de noms de tables ou de colonnes hallucinés.',
          'Les différences de dialecte SQL (PostgreSQL, MySQL, SQLite et autres ont chacun leurs particularités de syntaxe pour des éléments comme les fonctions de date et les fonctions de fenêtrage) ne sont pas gérées de façon homogène selon les modèles — les données d\'entraînement du modèle déterminent pour quels dialectes il produit une syntaxe correcte. Précisez toujours explicitement votre moteur de base de données dans le prompt plutôt que de supposer que le modèle l\'inférera correctement.',
        ],
      },
      promptContext: {
        id: 'prompt-and-context',
        title: 'Préparer le prompt de schéma et la fenêtre de contexte',
        content: [
          '<strong>Un prompt text-to-SQL fonctionne mieux quand le modèle reçoit les vraies définitions de tables plutôt qu\'une description de mémoire.</strong> Transmettez ces cinq éléments, puis réutilisez-les pour chaque question de la session :',
        ],
        items: [
          'Le moteur de base de données et sa version, par exemple PostgreSQL, MySQL, SQLite ou DuckDB',
          'Les instructions CREATE TABLE, clés primaires et étrangères comprises, pour que les jointures ne soient pas devinées',
          'Trois à cinq lignes d\'exemple par table, en remplaçant les valeurs sensibles par des valeurs fictives',
          'De courtes notes sur les colonnes dont le nom ne suffit pas, comme les codes de statut, les unités ou les fuseaux horaires',
          'La question, ainsi que les colonnes et le tri attendus dans le résultat',
        ],
      },
      contextLength: {
        id: 'context-length',
        content: [
          'Vérifiez la longueur de contexte réellement utilisée par votre moteur d\'exécution. La [documentation d\'Ollama](https://docs.ollama.com/context-length) indique par défaut 4k sous 24 GiB de VRAM, 32k de 24 à 48 GiB et 256k à partir de 48 GiB : un gros schéma peut donc dépasser la valeur par défaut sur un GPU plus modeste. Vous pouvez l\'augmenter dans les réglages de l\'application ou avec la variable OLLAMA_CONTEXT_LENGTH, et la colonne CONTEXT de la commande ollama ps affiche la valeur active. Un contexte plus long demande plus de mémoire ; voir [combien de VRAM un LLM local exige](/fr/prompt-bites/how-much-vram-for-local-llm).',
          'Pour choisir des modèles candidats, comparez les [modèles de code 14B](/fr/prompt-bites/best-14b-models-coding), [Qwen Coder et DeepSeek Coder](/fr/prompt-bites/qwen-coder-vs-deepseek-coder) ou la [liste plus large des modèles de code locaux](/fr/local-llms/best-local-llms-for-coding).',
        ],
      },
      dataAnalysis: {
        id: 'data-analysis',
        title: 'L\'analyse de données au-delà du SQL : laissez le modèle écrire le code',
        content: [
          '<strong>Pour l\'analyse de données, faites écrire au modèle local du code SQL ou pandas que vous exécutez vous-même, plutôt que de coller des tables entières dans le prompt.</strong> Les modèles de langage gèrent mal le calcul ligne par ligne et les grandes tables, mais ils s\'en sortent généralement bien mieux pour écrire la requête ou le script qui fait l\'agrégation, et le code reste vérifiable et reproductible.',
          'Ne transmettez au modèle que le schéma, les types de colonnes et quelques lignes d\'exemple. Exécutez le code généré dans un bac à sable ou via une connexion en lecture seule, et vérifiez le résultat sur un petit échantillon avant de vous fier à une exécution complète. C\'est pourquoi un même modèle spécialisé en code convient aux deux usages : le SQL et l\'analyse de données relèvent tous deux de la génération de code.',
        ],
      },
      checkResults: {
        id: 'check-results',
        title: 'Vérifier les requêtes générées avant de s\'y fier',
        content: [
          '<strong>Une requête qui s\'exécute sans erreur peut quand même renvoyer un résultat faux : vérifiez les deux.</strong> Donnez au modèle une connexion en lecture seule : SQLite peut ouvrir un fichier avec [mode=ro dans son URI](https://www.sqlite.org/uri.html) (les noms de fichiers URI doivent être activés), et sous PostgreSQL vous pouvez utiliser un rôle qui n\'a [que le droit SELECT](https://www.postgresql.org/docs/current/sql-grant.html) sur les tables nécessaires.',
          'Quand une requête échoue, recopiez le message d\'erreur de la base dans la conversation et demandez une version corrigée. Arrêtez-vous après quelques essais et complétez plutôt les notes de schéma, car des échecs répétés signalent le plus souvent une information absente du prompt.',
          'Conservez un petit jeu de 10 à 20 questions issues de votre base, avec des résultats vérifiés, et relancez-le dès que vous changez de modèle, de quantification ou de prompt. Les benchmarks text-to-SQL publics comme [BIRD](https://bird-bench.github.io/) et [Spider 2.0](https://spider2-sql.github.io/) aident à présélectionner, mais leurs scores ne disent pas comment un modèle traite votre schéma.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui c\'est fait',
        content: [
          'Les analystes qui doivent écrire des requêtes ad hoc sur un schéma familier en profitent le plus, car fournir le schéma une fois et le réutiliser au fil d\'une session évite de réexpliquer la structure des tables à chaque fois. Les développeurs qui intègrent une fonctionnalité de langage naturel vers SQL dans une application doivent associer un modèle spécialisé en code à une validation du schéma en sortie — n\'exécutez jamais une requête générée directement sur une base de données de production sans couche de permissions et vérification de syntaxe.',
          'Évitez un modèle de chat local généraliste pour cette tâche si la justesse syntaxique compte — on peut attendre mieux d\'un modèle de code sur les jointures multi-tables et les fonctions de fenêtrage, mais vérifiez l\'écart sur vos propres requêtes.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Dois-je fine-tuner un modèle pour mon schéma de base de données spécifique ?',
            a: 'Généralement non — fournir le schéma dans le prompt (style few-shot) suffit normalement pour qu\'un modèle spécialisé en code génère des requêtes correctes. Le fine-tuning n\'est à envisager que si vous avez besoin que le modèle mémorise des conventions de nommage propres à l\'entreprise sur un très grand nombre de tables.',
          },
          {
            q: 'De quelle taille de fenêtre de contexte ai-je besoin pour un schéma volumineux ?',
            a: 'En règle générale, prévoyez environ 15 à 30 tokens par définition de colonne (type et commentaires inclus) et multipliez par votre nombre de tables, puis ajoutez une marge pour la question et d\'éventuels exemples de lignes. C\'est une estimation grossière et non une mesure : comptez le schéma réel avec le tokenizer de votre modèle si la limite est proche. Pour les schémas comptant des dizaines de tables, privilégiez un modèle à fenêtre de contexte plus longue plutôt qu\'une alternative légèrement plus performante mais à contexte plus court. Une autre option consiste à n\'envoyer que les tables utiles à la question.',
          },
          {
            q: 'Dois-je laisser un modèle local exécuter du SQL directement sur ma base de données ?',
            a: 'Uniquement via une connexion en lecture seule limitée en permissions, avec une validation des requêtes en amont. Traitez le SQL généré comme un brouillon à examiner, pas comme une commande à exécuter automatiquement, surtout pour toute requête qui écrit ou supprime des données.',
          },
          {
            q: 'Les modèles de chat locaux généralistes sont-ils inutilisables pour le SQL ?',
            a: 'Non, ils peuvent gérer raisonnablement bien des requêtes simples sur une seule table. L\'écart avec les modèles spécialisés en code se creuse généralement sur les jointures multi-tables, les sous-requêtes et les fonctions de fenêtrage, où la précision syntaxique compte davantage.',
          },
          {
            q: 'Un LLM local peut-il analyser directement un fichier CSV ?',
            a: 'Seulement les petits. Une table complète dépasse vite la fenêtre de contexte, et les modèles peuvent se tromper dans les sommes et les moyennes quand ils lisent des lignes brutes. Donnez plutôt au modèle les noms de colonnes et quelques lignes d\'exemple, et demandez-lui d\'écrire du code pandas ou SQL (par exemple sur SQLite ou DuckDB) qui calcule la réponse.',
          },
          {
            q: 'Le meilleur LLM local pour l\'analyse de données diffère-t-il de celui pour le SQL ?',
            a: 'En général non. Les deux relèvent de la génération de code : un modèle spécialisé en code avec une longue fenêtre de contexte est le bon point de départ. Ajoutez un contrôle qui compare la sortie du code généré à un résultat calculé à la main sur un petit échantillon.',
          },
          {
            q: 'Analyser des données avec un LLM local est-il plus confidentiel qu\'avec un modèle cloud ?',
            a: 'Les données restent sur votre machine tant que le modèle et le code généré s\'exécutent en local, ce qui aide pour les tables confidentielles. Cela ne remplace pas vos propres obligations de protection des données pour l\'usage des résultats.',
          },
          {
            q: 'Quel LLM local est le meilleur pour le text-to-SQL ?',
            a: 'Aucun modèle ne l\'emporte pour tous les schémas et tous les moteurs. Commencez avec deux ou trois modèles de code qui tiennent dans votre mémoire avec le contexte, posez-leur les mêmes questions de test sur vos propres tables et gardez celui dont les résultats concordent le plus souvent avec vos réponses vérifiées.',
          },
          {
            q: 'Quel matériel faut-il pour analyser des données en local avec un LLM ?',
            a: 'Les poids du modèle et le contexte doivent tous deux tenir, idéalement dans la VRAM du GPU ou dans la mémoire unifiée d\'un Mac. Un schéma plus grand exige un contexte plus long, donc plus de mémoire : dimensionnez le matériel pour votre plus gros prompt réaliste, pas seulement pour le fichier du modèle.',
          },
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-for-sql-data-analysis-overview-hero-ja.webp',
    title: 'SQLとデータ分析に最適なローカルLLMは？',
    seoTitle: 'データ分析・SQLのローカルLLM | Prompt Bites',
    metaDescription:
      'データ分析とSQLに最適なローカルLLMは？長いコンテキストを持つコード特化モデルを選び、SQLやpandasのコードを書かせてローカルで実行する方法を解説します。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-18',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'SQLクエリの作成と表形式データの解釈にローカルモデルを使いたいアナリストや開発者',
    siblingBites: ['best-14b-models-coding', 'qwen-coder-vs-deepseek-coder', 'best-local-llm-for-translation', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>SQLとデータ分析に向くローカルLLMは、スキーマ全体を読み込めるコーディング特化モデルです。</strong>実行するSQLやpandasのコードを作成できます。',
    toc: [
      { label: 'ベストピック：コーディング特化モデル', anchor: '#best-pick' },
      { label: 'SQLタスクで重要なポイント', anchor: '#what-matters' },
      { label: 'スキーマ用プロンプトとコンテキスト長の設定', anchor: '#prompt-and-context' },
      { label: 'SQLを超えたデータ分析', anchor: '#data-analysis' },
      { label: '生成されたクエリは信頼する前に検証する', anchor: '#check-results' },
      { label: 'こんな人におすすめ', anchor: '#who-should-use' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    quickAnswerTop: {
      ja: {
        question: 'SQLとデータ分析に最適なローカルLLMは？',
        answer:
          'コーディング特化のローカルモデルで、かつ大きなコンテキストウィンドウを持つものが、SQL生成とデータ分析の出発点として通常は適しています。テーブルスキーマ全体を質問と一緒にコンテキストに保持できるためです。',
        bullets: [
          'コーディング特化モデルは汎用チャットモデルよりSQLの構文エラーが少ない傾向があります。',
          '短いチャットタスクよりもここではコンテキストウィンドウの大きさが重要です — 完全なスキーマはスペースを消費します。',
          'SQLの方言の癖はデータベースエンジンごとに異なるため、自分のスキーマでテストしてください。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'コーディング特化のローカルモデルは、SQL生成では汎用チャットモデルより優れる傾向があります',
          '質問と一緒に完全なテーブルスキーマを保持するには大きなコンテキストウィンドウが重要です',
          'プロンプトにスキーマを提供する（few-shot方式）だけで通常は十分で、ファインチューニングはほとんど不要です',
          '本番環境で生成されたクエリに頼る前に、自分のスキーマとSQL方言でテストしてください',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'SQLとデータ分析に最適なローカルLLMは、完全なスキーマを保持できるだけのコンテキストウィンドウを持つコーディング特化モデルです。' },
          { type: 'plain-terms', text: '簡単に言うと：汎用チャットボットではなくコーディングモデルを選び、テーブル構造全体を一度に把握できることを確認してください。' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'ベストピック：コーディング特化モデル',
        content: [
          '<strong>SQL生成には汎用チャットモデルよりコーディング特化のローカルモデルを使ってください — これらのモデルは一般にクエリ構文を含むより多くのコードで学習されており、構文エラーの減少やJOINロジックの向上が期待できます。</strong>コーディング特化モデルの中でも、スキーマのサイズより余裕を持って大きいコンテキストウィンドウを持つものを優先してください。スキーマコンテキストの切り詰めは、カラム名のハルシネーションの一般的な原因です。',
          'ノートPCを使うアナリストには、利用可能なVRAMに無理なく収まりつつ中程度のスキーマも保持できる中規模のコーディング特化モデル（7B〜14Bクラス）が最適です。大規模なマルチテーブルスキーマには、動作が遅くなってもより長いコンテキストウィンドウを持つ大規模なコーディング特化モデルが最適です。スキーマの切り詰めは通常、生成の遅さよりも大きな問題になるためです。',
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'SQLタスクで重要なポイント',
        content: [
          '<strong>SQLとデータ分析に適したローカルLLMには、強力なコード生成トレーニングと、質問と一緒に完全なスキーマを保持できる十分に大きなコンテキストウィンドウが必要です。</strong>',
          'SQL生成はコード生成タスクであるため、コーディング特化のローカルモデルは一般的なチャットモデルより構文的に正しいクエリを生成することが多いですが、モデルによって差があります。コンテキストウィンドウのサイズは通常のチャット利用時よりもここで重要です。完全なスキーマとサンプル行が利用可能なコンテキストの大部分を消費することがあり、コンテキストウィンドウが短いモデルは切り詰められた、あるいは要約されたスキーマで作業せざるを得ず、テーブル名やカラム名のハルシネーション率が高まります。',
          'SQLの方言の違い（PostgreSQL、MySQL、SQLiteなどはそれぞれ日付関数やウィンドウ関数などで独自の構文の癖を持っています）はモデルによって一貫して同じように扱われるわけではなく、どの方言で正しい構文を生成するかはモデルのトレーニングデータによって決まります。モデルが正しく推測することを前提にせず、プロンプトで常にデータベースエンジンを明示的に指定してください。',
        ],
      },
      promptContext: {
        id: 'prompt-and-context',
        title: 'スキーマ用プロンプトとコンテキスト長の設定',
        content: [
          '<strong>Text-to-SQLでは、記憶を頼りにした説明ではなく、実際のテーブル定義をモデルに渡すと精度が安定します。</strong>次の5点を渡し、同じセッション内の質問で使い回します。',
        ],
        items: [
          'データベースエンジンとバージョン（PostgreSQL、MySQL、SQLite、DuckDBなど）',
          '主キーと外部キーを含むCREATE TABLE文（結合条件を推測させないため）',
          'テーブルごとに3〜5行のサンプル（機密の値はダミーに置き換えます）',
          'ステータスコード、単位、タイムゾーンなど、名前だけでは意味が分からない列の短い説明',
          '質問と、結果に期待する列と並び順',
        ],
      },
      contextLength: {
        id: 'context-length',
        content: [
          'ランタイムが実際に使うコンテキスト長を確認してください。[Ollamaのドキュメント](https://docs.ollama.com/context-length)によると、既定値はVRAM 24 GiB未満で4k、24〜48 GiBで32k、48 GiB以上で256kです。そのため、小さめのGPUでは大きなスキーマが既定値を超えることがあります。アプリの設定か環境変数OLLAMA_CONTEXT_LENGTHで増やせます。使用中の値はollama psコマンドのCONTEXT列で確認できます。コンテキストを長くするほどメモリが必要です。詳しくは[ローカルLLMに必要なVRAM](/ja/prompt-bites/how-much-vram-for-local-llm)をご覧ください。',
          '候補モデルは、[14Bのコーディングモデル](/ja/prompt-bites/best-14b-models-coding)、[Qwen CoderとDeepSeek Coderの比較](/ja/prompt-bites/qwen-coder-vs-deepseek-coder)、[ローカル向けコーディングモデル一覧](/ja/local-llms/best-local-llms-for-coding)で比べられます。',
        ],
      },
      dataAnalysis: {
        id: 'data-analysis',
        title: 'SQLを超えたデータ分析：モデルにコードを書かせる',
        content: [
          '<strong>データ分析では、テーブル全体をプロンプトに貼り付けるのではなく、ローカルモデルにSQLやpandasのコードを書かせ、自分で実行しましょう。</strong>言語モデルは行ごとの計算や大きなテーブルが苦手ですが、集計を行うクエリやスクリプトを書くことは、通常ずっと得意です。コードなので確認も再実行もできます。',
          'モデルに渡すのはスキーマ、列の型、数行のサンプルだけにします。生成されたコードはサンドボックスまたは読み取り専用接続で実行し、全件を実行する前に小さなサンプルで結果を確認してください。SQLもデータ分析もコード生成タスクなので、同じコード特化モデルが両方に向いています。',
        ],
      },
      analysisPrompt: {
        id: 'analysis-prompt',
        content: [
          '<strong>データ分析用のプロンプトでは、列の意味、知りたいこと、出力の形を先に決めて伝えます。</strong>次の雛形の角括弧を自分のデータに置き換えて使ってください。',
        ],
        codeBlock: `あなたはデータ分析の担当者です。次の表を分析するpandasのコードを書いてください。

# データ
ファイル: [sales.csv]
列と型: [order_date: 日付, region: 文字列, amount: 整数(円・税込)]
サンプル行(値はダミー):
[2000-01-05, 東京, 12000]

# 知りたいこと
[地域ごとの月次売上と、前月からの増減率]

# 条件
- 数値を自分で計算せず、計算するコードを書く
- 欠損値と重複行の件数を最初に表示する
- 列の意味が不明な場合は、コードを書く前に質問する
- 出力: 地域、月、売上、増減率の表`,
      },
      checkResults: {
        id: 'check-results',
        title: '生成されたクエリは信頼する前に検証する',
        content: [
          '<strong>エラーなく実行できるクエリでも、結果が誤っていることがあります。両方を確認してください。</strong>モデルには読み取り専用の接続だけを渡します。SQLiteは[URIにmode=roを指定](https://www.sqlite.org/uri.html)してファイルを開けます（URI形式のファイル名を有効にする必要があります）。PostgreSQLでは、必要なテーブルに対して[SELECT権限だけを付与した](https://www.postgresql.org/docs/current/sql-grant.html)ロールを使えます。',
          'クエリが失敗したら、データベースのエラーメッセージをそのままモデルに返して修正を依頼します。数回で直らなければ打ち切り、スキーマの補足を見直してください。失敗が続く場合は、プロンプトに情報が足りないことがほとんどです。',
          '自分のデータベースに関する質問を10〜20件と、確認済みの正解を用意しておき、モデル、量子化、プロンプトを変えるたびに再実行します。[BIRD](https://bird-bench.github.io/)や[Spider 2.0](https://spider2-sql.github.io/)などの公開Text-to-SQLベンチマークは候補の絞り込みに役立ちますが、そのスコアから自分のスキーマでの性能は分かりません。',
          'DuckDBを使う場合は、もう一段の制限が必要です。SQL文からCOPYやread_csvでファイルを読み書きできるためです。データを読み込んだ後に SET enable_external_access = false; を実行し、続けて SET lock_configuration = true; で設定を固定してください。[DuckDBのセキュリティに関するドキュメント](https://duckdb.org/docs/stable/operations_manual/securing_duckdb/overview)によると、外部アクセスを無効にするとATTACH、COPY、read_csvなどは外部のファイルにアクセスできなくなります。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'こんな人におすすめ',
        content: [
          '慣れ親しんだスキーマに対してアドホックなクエリを書く必要があるアナリストが最も恩恵を受けます。スキーマを一度提供し、セッションを通じて再利用することで、毎回テーブル構造を説明し直す手間が省けるためです。自然言語からSQLへの機能をアプリケーションに組み込む開発者は、コーディング特化モデルと出力のスキーマ検証を組み合わせるべきです — 権限レイヤーと構文チェックなしに、生成されたクエリを本番データベースに直接実行してはいけません。',
          '構文の正確性が重要な場合は、このタスクに汎用のローカルチャットモデルを使うのは避けてください。マルチテーブルJOINやウィンドウ関数ではコーディング特化モデルのほうが良い結果を期待できますが、差は自分のクエリで確認してください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '特定のデータベーススキーマ用にモデルをファインチューニングする必要がありますか？',
            a: '通常は不要です — プロンプトにスキーマを提供する（few-shot方式）だけで、コーディング特化モデルが正しいクエリを生成するのに通常は十分です。ファインチューニングを検討する価値があるのは、非常に多くのテーブルにわたる企業固有の命名規則をモデルに記憶させる必要がある場合のみです。',
          },
          {
            q: '大規模なスキーマにはどれくらいのコンテキストウィンドウが必要ですか？',
            a: '目安として、カラム定義1つあたり約15〜30トークン（型やコメントを含む）を見積もり、テーブル数を掛け、さらに質問やサンプル行のための余裕を加えます。これは大まかな見積もりで実測値ではないため、上限に近い場合は使用モデルのトークナイザーで実際のスキーマを数えてください。数十のテーブルを持つスキーマでは、やや強力だがコンテキストが短い代替モデルより、コンテキストウィンドウが長いモデルを優先してください。質問に関係するテーブルだけを渡す方法もあります。',
          },
          {
            q: 'ローカルモデルにデータベースへ直接SQLを実行させてもよいですか？',
            a: '権限が制限された読み取り専用接続で、かつ手前にクエリ検証を挟んだ場合のみです。生成されたSQLは自動実行するコマンドではなく、レビューすべき下書きとして扱ってください。特にデータを書き込んだり削除したりするクエリでは特に注意が必要です。',
          },
          {
            q: '汎用のローカルチャットモデルはSQLには使えないのでしょうか？',
            a: 'いいえ、単純な単一テーブルのクエリであれば十分に対応できます。コーディング特化モデルとの差は、マルチテーブルJOIN、サブクエリ、ウィンドウ関数において広がる傾向があります。これらは構文の精度がより重要になる場面です。',
          },
          {
            q: 'ローカルLLMはCSVファイルを直接分析できますか？',
            a: '小さなファイルに限られます。テーブル全体はすぐにコンテキストウィンドウを超え、生の行を読ませると合計や平均の計算を間違えがちです。代わりに列名と数行のサンプルを渡し、答えを計算するpandasやSQL（SQLiteやDuckDBなど）のコードを書かせてください。',
          },
          {
            q: 'データ分析に最適なローカルLLMはSQL向けと違いますか？',
            a: 'ほとんど同じです。どちらもコード生成タスクなので、長いコンテキストを持つコード特化モデルが出発点になります。生成コードの出力を、小さなサンプルで手計算した結果と照合する確認を加えてください。',
          },
          {
            q: 'ローカルLLMでのデータ分析はクラウドモデルより安全ですか？',
            a: 'モデルと生成コードの両方がローカルで動く限りデータは手元のマシンに留まるため、機密性の高いテーブルに役立ちます。ただし、結果の扱いに関する自身のデータ保護上の義務がなくなるわけではありません。',
          },
          {
            q: 'Text-to-SQLに最適なローカルLLMはどれですか？',
            a: 'すべてのスキーマとデータベースエンジンで最良といえるモデルはありません。コンテキストを含めてメモリに収まるコーディング特化モデルを2〜3個選び、自分のテーブルに対して同じテスト質問を実行して、確認済みの正解と最も多く一致するモデルを残してください。',
          },
          {
            q: 'LLMでローカルにデータ分析するには、どんなハードウェアが必要ですか？',
            a: 'モデルの重みとコンテキストの両方が収まる必要があり、GPUのVRAMかMacのユニファイドメモリに載せるのが理想です。スキーマが大きいほど長いコンテキストとメモリが必要になるため、モデルファイルだけでなく、現実的に最も大きいプロンプトを基準に選んでください。',
          },
          {
            q: 'アンケートの自由記述もローカルLLMで分析できますか？',
            a: 'できます。表全体を一度に渡さず、スクリプトで1行ずつモデルに送り、あらかじめ決めたカテゴリ（例：価格、品質、サポート、その他）のどれかを返させて、件数の集計はpandasで行います。Ollamaでは[構造化出力](https://docs.ollama.com/capabilities/structured-outputs)でJSONスキーマを指定し、応答の形をそろえられます。分類は誤ることがあるので、一部の行を人が確認してください。',
          },
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-for-sql-data-analysis-overview-hero-zh.webp',
    title: '哪种本地LLM最适合SQL和数据分析？',
    seoTitle: '数据分析与SQL的最佳本地LLM | Prompt Bites',
    metaDescription:
      '数据分析和SQL用哪种本地LLM最好？选择支持长上下文的代码专精模型，让它编写SQL或pandas代码，再在本地运行，并先用小样本核对结果，避免直接信任输出。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-18',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '希望使用本地模型编写SQL查询并解读表格数据的分析师和开发者',
    siblingBites: ['best-14b-models-coding', 'qwen-coder-vs-deepseek-coder', 'best-local-llm-for-translation', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>最适合SQL和数据分析的本地LLM，是能装下完整表结构的代码专精模型。</strong>它可以编写供你运行的SQL或pandas代码。',
    toc: [
      { label: '最佳选择：代码专精模型', anchor: '#best-pick' },
      { label: 'SQL任务的关键要点', anchor: '#what-matters' },
      { label: '设置表结构提示词和上下文窗口', anchor: '#prompt-and-context' },
      { label: 'SQL之外的数据分析', anchor: '#data-analysis' },
      { label: '在信任生成的查询之前先做验证', anchor: '#check-results' },
      { label: '适用人群', anchor: '#who-should-use' },
      { label: '常见问题', anchor: '#faq' },
    ],
    quickAnswerTop: {
      zh: {
        question: '哪种本地LLM最适合SQL和数据分析？',
        answer:
          '拥有大上下文窗口的代码专精本地模型通常是SQL生成和数据分析更合适的起点，因为它们能将整个表结构与问题一起保留在上下文中。',
        bullets: [
          '代码专精模型的SQL语法错误往往少于通用聊天模型。',
          '这里的上下文窗口大小比短对话任务更重要——完整的表结构会占用大量空间。',
          '务必用自己的表结构测试，因为不同数据库引擎的SQL方言差异较大。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '在SQL生成方面，代码专精本地模型往往优于通用聊天模型',
          '大上下文窗口对于容纳完整表结构和问题很重要',
          '在提示中提供表结构（few-shot方式）通常就够了——很少需要微调',
          '在生产环境中依赖生成的查询前，先用自己的表结构和SQL方言测试',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '最适合SQL和数据分析的本地LLM是拥有足够大上下文窗口、能容纳完整表结构的代码专精模型。' },
          { type: 'plain-terms', text: '简单来说：选代码模型而不是通用聊天机器人，并确保它能一次性看到你的完整表结构。' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '最佳选择：代码专精模型',
        content: [
          '<strong>SQL生成应优先选择代码专精本地模型而不是通用聊天模型——这些模型通常用更多代码（包括查询语法）训练，可能带来更少的语法错误和更好的连接逻辑。</strong>在代码专精模型中，优先选择上下文窗口明显大于表结构规模的模型，因为表结构被截断是导致列名幻觉的常见原因。',
          '适合笔记本电脑上工作的分析师：中等规模的代码专精模型（7B–14B级别），能舒适地装入可用显存，同时容纳中等规模的表结构。适合大型多表结构：上下文窗口更长的大型代码专精模型，即使运行较慢也值得，因为表结构截断带来的问题通常比生成速度慢更严重。',
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'SQL任务的关键要点',
        content: [
          '<strong>适合SQL和数据分析的本地LLM需要强大的代码生成训练，以及足够大的上下文窗口来容纳完整的表结构和问题。</strong>',
          'SQL生成本质上是一项代码生成任务，因此代码专精本地模型往往比通用聊天模型产出语法更正确的查询，但因模型而异。这里上下文窗口大小比一般对话使用更关键，因为完整表结构加样本数据行会占用大量可用上下文——上下文窗口较短的模型被迫使用被截断或摘要过的表结构，这会提高表名或列名幻觉的比例。',
          'SQL方言差异（PostgreSQL、MySQL、SQLite等在日期函数、窗口函数等方面各有语法特点）在不同模型间的处理方式并不一致——模型的训练数据决定了它能为哪些方言生成正确语法。始终在提示中明确指定数据库引擎，不要假设模型能自行正确推断。',
        ],
      },
      promptContext: {
        id: 'prompt-and-context',
        title: '设置表结构提示词和上下文窗口',
        content: [
          '<strong>Text-to-SQL提示词应当向模型提供真实的表定义，而不是凭记忆写出的描述。</strong>请提供以下五项内容，并在同一会话的每个问题中重复使用：',
        ],
        items: [
          '数据库引擎及版本，例如PostgreSQL、MySQL、SQLite或DuckDB',
          '包含主键和外键的CREATE TABLE语句，避免模型猜测连接条件',
          '每张表3到5行示例数据，敏感值替换为虚拟值',
          '对名称无法自解释的列做简短说明，例如状态码、单位或时区',
          '问题本身，以及期望结果包含的列和排序方式',
        ],
      },
      contextLength: {
        id: 'context-length',
        content: [
          '请确认运行环境实际使用的上下文长度。[Ollama文档](https://docs.ollama.com/context-length)列出的默认值是：显存低于24 GiB为4k，24到48 GiB为32k，48 GiB及以上为256k。因此在较小的GPU上，大型表结构可能超出默认值。可以在应用设置中或通过环境变量OLLAMA_CONTEXT_LENGTH调高，命令ollama ps的CONTEXT列会显示当前值。上下文越长，占用内存越多，参见[本地LLM需要多少显存](/zh/prompt-bites/how-much-vram-for-local-llm)。',
          '挑选候选模型时，可以比较[14B代码模型](/zh/prompt-bites/best-14b-models-coding)、[Qwen Coder与DeepSeek Coder](/zh/prompt-bites/qwen-coder-vs-deepseek-coder)，或查看更完整的[本地代码模型清单](/zh/local-llms/best-local-llms-for-coding)。',
        ],
      },
      dataAnalysis: {
        id: 'data-analysis',
        title: 'SQL之外的数据分析：让模型编写代码',
        content: [
          '<strong>做数据分析时，应让本地模型编写SQL或pandas代码并由您自己运行，而不是把整张表粘贴进提示词。</strong>语言模型不擅长逐行运算和处理大表，但编写完成聚合的查询或脚本通常要擅长得多，而且代码可以审查、可以重复运行。',
          '只向模型提供表结构、列类型和少量示例行。在沙箱或只读连接中运行生成的代码，并先用小样本核对结果，再信任完整运行。这也是同一个代码专精模型同时适合两项工作的原因：SQL和数据分析都属于代码生成任务。',
        ],
      },
      checkResults: {
        id: 'check-results',
        title: '在信任生成的查询之前先做验证',
        content: [
          '<strong>能够无错误运行的查询，结果仍然可能是错的，因此两方面都要检查。</strong>只给模型只读连接：SQLite可以[在URI中使用mode=ro](https://www.sqlite.org/uri.html)打开文件（需启用URI文件名）；在PostgreSQL中，可以使用对所需表[仅授予SELECT权限](https://www.postgresql.org/docs/current/sql-grant.html)的角色。',
          '查询失败时，把数据库的错误信息原样贴给模型，请它给出修正版本。尝试几次仍不成功就停下来，改为补充表结构说明，因为反复失败通常意味着提示词里缺少信息。',
          '准备一个小型测试集：10到20个来自你自己数据库的问题，并附上经过核实的结果；每次更换模型、量化方式或提示词后重新运行。[BIRD](https://bird-bench.github.io/)和[Spider 2.0](https://spider2-sql.github.io/)等公开的Text-to-SQL基准有助于初步筛选，但分数并不能说明模型在你的表结构上表现如何。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适用人群',
        content: [
          '需要针对熟悉的表结构编写临时查询的分析师受益最大，因为一次性提供表结构并在会话中复用，可以避免每次都重新解释表结构。在应用中构建自然语言转SQL功能的开发者，应将代码专精模型与输出结果的表结构校验结合使用——绝不要在没有权限层和语法检查的情况下，直接对生产数据库执行生成的查询。',
          '如果语法正确性很重要，这类任务应避免使用通用本地聊天模型——在多表连接和窗口函数上，代码专精模型预计表现更好，但差距大小请用自己的查询确认。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '我需要针对自己的数据库表结构微调模型吗？',
            a: '通常不需要——在提示中提供表结构（few-shot方式）通常就足以让代码专精模型生成正确的查询。只有当你需要模型记住跨大量表的特定业务命名规范时，微调才值得考虑。',
          },
          {
            q: '大型表结构需要多大的上下文窗口？',
            a: '一个经验法则是：每个列定义（包括类型和任何注释）预留约15–30个token，再乘以表的数量，然后为问题和样本数据行留出余量。这只是粗略估算而非实测值，如果接近上限，请用所用模型的分词器统计真实表结构。对于包含几十张表的表结构，应优先选择上下文窗口更长的模型，而不是能力略强但上下文较短的替代模型。另一种做法是只发送与问题相关的表。',
          },
          {
            q: '应该让本地模型直接对我的数据库执行SQL吗？',
            a: '只应通过权限受限的只读连接，并在前端进行查询校验。将生成的SQL视为需要审查的草稿，而不是可自动执行的命令，尤其是对于会写入或删除数据的查询。',
          },
          {
            q: '通用本地聊天模型完全无法用于SQL吗？',
            a: '不是。它们能相当好地处理简单的单表查询。在多表连接、子查询和窗口函数方面，与代码专精模型的差距通常会扩大，这些场景下语法精确性更为重要。',
          },
          {
            q: '本地LLM可以直接分析CSV文件吗？',
            a: '只能处理很小的文件。完整的表很快会超出上下文窗口，而且模型在读取原始行时容易算错总和与平均值。更好的做法是只提供列名和少量示例行，让模型编写pandas或SQL代码（例如基于SQLite或DuckDB）来计算答案。',
          },
          {
            q: '数据分析的最佳本地LLM和SQL的最佳本地LLM不同吗？',
            a: '大体相同。两者都是代码生成任务，因此长上下文的代码专精模型是合适的起点。再增加一步检查：把生成代码的输出与小样本上手工计算的结果进行比对。',
          },
          {
            q: '用本地LLM分析数据比用云端模型更私密吗？',
            a: '只要模型和生成的代码都在本地运行，数据就留在您的设备上，这对机密表格有帮助。但这并不能取代您在处理分析结果时自身的数据保护义务。',
          },
          {
            q: '哪个本地LLM最适合Text-to-SQL？',
            a: '没有一个模型能在所有表结构和数据库引擎上都胜出。先选两三个连同上下文能装进内存的代码专精模型，用同一组测试问题查询你自己的表，保留结果与已核实答案吻合最多的那一个。',
          },
          {
            q: '用LLM做本地数据分析需要什么硬件？',
            a: '模型权重和上下文都要装得下，最好放在GPU显存或Mac的统一内存中。表结构越大，需要的上下文越长，占用的内存也越多，所以应按实际可能出现的最大提示词来选硬件，而不只看模型文件大小。',
          },
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-for-sql-data-analysis-overview-hero-es.webp',
    title: '¿Cuál es el mejor LLM local para SQL y análisis de datos?',
    seoTitle: 'Mejor LLM local: análisis de datos y SQL | Prompt Bites',
    metaDescription:
      '¿Qué LLM local elegir para SQL y análisis de datos? Usa un modelo de código con contexto largo y haz que escriba SQL o código pandas que ejecutas tú.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-18',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Analistas y desarrolladores que quieren un modelo local para escribir consultas SQL e interpretar datos tabulares',
    siblingBites: ['best-14b-models-coding', 'qwen-coder-vs-deepseek-coder', 'best-local-llm-for-translation', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>El mejor LLM local para SQL y datos es un modelo de código en el que cabe tu esquema.</strong> Él escribe el SQL y tú lo pruebas.',
    toc: [
      { label: 'Mejor opción: modelos especializados en código', anchor: '#best-pick' },
      { label: 'Qué importa para tareas de SQL', anchor: '#what-matters' },
      { label: 'Prepara el prompt del esquema y la ventana de contexto', anchor: '#prompt-and-context' },
      { label: 'Análisis de datos más allá del SQL', anchor: '#data-analysis' },
      { label: 'Verifica las consultas generadas antes de confiar en ellas', anchor: '#check-results' },
      { label: 'Para quién es esto', anchor: '#who-should-use' },
      { label: 'Preguntas frecuentes', anchor: '#faq' },
    ],
    quickAnswerTop: {
      es: {
        question: '¿Cuál es el mejor LLM local para SQL y análisis de datos?',
        answer:
          'Los modelos locales especializados en código con una ventana de contexto grande suelen ser el mejor punto de partida para SQL y análisis de datos, ya que pueden mantener un esquema de tabla completo en el contexto junto con la pregunta.',
        bullets: [
          'Los modelos de código suelen cometer menos errores de sintaxis SQL que los de chat.',
          'Una ventana de contexto más grande importa más aquí que en tareas de chat cortas — los esquemas completos ocupan espacio.',
          'Prueba con tu propio esquema, ya que las particularidades del dialecto SQL varían según el motor de base de datos.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Los modelos locales de código suelen superar a los de chat generales al generar SQL',
          'Una ventana de contexto grande importa para mantener un esquema de tabla completo junto con la pregunta',
          'Proporcionar el esquema en el prompt (estilo few-shot) suele ser suficiente — el fine-tuning rara vez es necesario',
          'Prueba con tu propio esquema y dialecto SQL antes de confiar en consultas generadas en producción',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'El mejor LLM local para SQL y análisis de datos es un modelo especializado en código con una ventana de contexto lo bastante grande para contener el esquema completo.' },
          { type: 'plain-terms', text: 'En términos simples: elige un modelo de código, no un chatbot general, y asegúrate de que pueda ver toda la estructura de tus tablas a la vez.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Mejor opción: modelos especializados en código',
        content: [
          '<strong>Usa un modelo local especializado en código en lugar de un modelo de chat general para la generación de SQL — estos modelos suelen entrenarse con más código, incluida la sintaxis de consultas, lo que puede traducirse en menos errores de sintaxis y mejor lógica de joins.</strong> Entre los modelos especializados en código, prioriza uno con una ventana de contexto claramente más grande que el tamaño de tu esquema, ya que un contexto de esquema truncado es una causa común de nombres de columna alucinados.',
          'Mejor para analistas en un portátil: un modelo especializado en código de tamaño medio (clase 7B–14B) que quepa cómodamente en la VRAM disponible y aún así maneje un esquema moderado. Mejor para esquemas grandes con muchas tablas: un modelo especializado en código más grande con una ventana de contexto más larga, aunque funcione más lento, ya que truncar el esquema suele dar más problemas que una generación más lenta.',
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'Qué importa para tareas de SQL',
        content: [
          '<strong>Un LLM local adecuado para SQL y análisis de datos necesita un entrenamiento sólido en generación de código y una ventana de contexto lo bastante grande para contener un esquema completo junto con la pregunta.</strong>',
          'La generación de SQL es una tarea de generación de código, por lo que los modelos locales especializados en código suelen producir consultas sintácticamente más correctas que los modelos de chat generales, aunque varía según el modelo. El tamaño de la ventana de contexto importa más aquí que en el uso típico de chat, ya que un esquema completo más filas de ejemplo puede consumir una gran parte del contexto disponible — un modelo con una ventana de contexto corta se ve obligado a trabajar con un esquema truncado o resumido, lo que aumenta la tasa de nombres de tabla o columna alucinados.',
          'Las diferencias de dialecto SQL (PostgreSQL, MySQL, SQLite y otros tienen sus propias particularidades de sintaxis para cosas como funciones de fecha y funciones de ventana) no se manejan de forma consistente entre modelos — los datos de entrenamiento del modelo determinan para qué dialectos produce sintaxis correcta. Especifica siempre explícitamente tu motor de base de datos en el prompt en lugar de asumir que el modelo lo inferirá correctamente.',
        ],
      },
      promptContext: {
        id: 'prompt-and-context',
        title: 'Prepara el prompt del esquema y la ventana de contexto',
        content: [
          '<strong>Un prompt de texto a SQL funciona mejor cuando el modelo recibe las definiciones reales de las tablas y no una descripción de memoria.</strong> Envía estos cinco elementos y reutilízalos en cada pregunta de la sesión:',
        ],
        items: [
          'El motor de base de datos y su versión, por ejemplo PostgreSQL, MySQL, SQLite o DuckDB',
          'Las sentencias CREATE TABLE, con claves primarias y foráneas, para que no tenga que adivinar los joins',
          'De tres a cinco filas de ejemplo por tabla, sustituyendo los valores sensibles por datos ficticios',
          'Notas breves sobre las columnas cuyo nombre no basta, como códigos de estado, unidades o zonas horarias',
          'La pregunta, junto con las columnas y el orden que esperas en el resultado',
        ],
      },
      contextLength: {
        id: 'context-length',
        content: [
          'Comprueba qué longitud de contexto usa realmente tu entorno de ejecución. La [documentación de Ollama](https://docs.ollama.com/context-length) indica como valores predeterminados 4k por debajo de 24 GiB de VRAM, 32k de 24 a 48 GiB y 256k a partir de 48 GiB, así que un esquema grande puede superar el valor predeterminado en una GPU más pequeña. Puedes aumentarlo en los ajustes de la aplicación o con la variable OLLAMA_CONTEXT_LENGTH, y la columna CONTEXT del comando ollama ps muestra el valor en uso. Un contexto más largo exige más memoria; consulta [cuánta VRAM necesita un LLM local](/es/prompt-bites/how-much-vram-for-local-llm).',
          'Para elegir candidatos, compara los [modelos de código de 14B](/es/prompt-bites/best-14b-models-coding), [Qwen Coder y DeepSeek Coder](/es/prompt-bites/qwen-coder-vs-deepseek-coder) o la [lista más amplia de modelos locales para programar](/es/local-llms/best-local-llms-for-coding).',
        ],
      },
      dataAnalysis: {
        id: 'data-analysis',
        title: 'Análisis de datos más allá del SQL: deja que el modelo escriba el código',
        content: [
          '<strong>Para el análisis de datos, haz que el modelo local escriba código SQL o pandas que ejecutes tú mismo, en lugar de pegar tablas enteras en el prompt.</strong> Los modelos de lenguaje manejan mal la aritmética fila por fila y las tablas grandes, pero se les suele dar mucho mejor escribir la consulta o el script que hace la agregación, y el código sigue siendo revisable y repetible.',
          'Envía al modelo solo el esquema, los tipos de columna y unas pocas filas de ejemplo. Ejecuta el código generado en un entorno aislado o con una conexión de solo lectura, y comprueba el resultado con una muestra pequeña antes de confiar en una ejecución completa. Por eso el mismo modelo especializado en código sirve para ambas tareas: SQL y análisis de datos son tareas de generación de código.',
        ],
      },
      checkResults: {
        id: 'check-results',
        title: 'Verifica las consultas generadas antes de confiar en ellas',
        content: [
          '<strong>Una consulta que se ejecuta sin errores puede devolver igualmente un resultado equivocado, así que revisa ambas cosas.</strong> Da al modelo una conexión de solo lectura: SQLite puede abrir un archivo con [mode=ro en su URI](https://www.sqlite.org/uri.html) (los nombres de archivo URI deben estar activados), y en PostgreSQL puedes usar un rol que [solo tenga permiso SELECT](https://www.postgresql.org/docs/current/sql-grant.html) sobre las tablas necesarias.',
          'Cuando una consulta falle, pega el mensaje de error de la base de datos y pide al modelo una versión corregida. Detente tras unos pocos intentos y completa las notas del esquema, porque los fallos repetidos suelen indicar que falta información en el prompt.',
          'Guarda un pequeño conjunto de 10 a 20 preguntas de tu propia base de datos con resultados verificados y ejecútalo de nuevo cada vez que cambies de modelo, cuantización o prompt. Los benchmarks públicos de texto a SQL como [BIRD](https://bird-bench.github.io/) y [Spider 2.0](https://spider2-sql.github.io/) ayudan a preseleccionar, pero sus puntuaciones no dicen cómo se comporta un modelo con tu esquema.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es esto',
        content: [
          'Los analistas que necesitan escribir consultas ad hoc contra un esquema conocido se benefician más, ya que proporcionar el esquema una vez y reutilizarlo a lo largo de una sesión evita tener que reexplicar la estructura de tablas cada vez. Los desarrolladores que integran una función de lenguaje natural a SQL en una aplicación deben combinar un modelo especializado en código con validación del esquema en la salida — nunca ejecutes una consulta generada directamente contra una base de datos de producción sin una capa de permisos y una verificación de sintaxis.',
          'Evita un modelo de chat local general para esta tarea si la corrección sintáctica importa — cabe esperar mejores resultados de un modelo de código en joins de múltiples tablas y funciones de ventana, pero comprueba la diferencia con tus propias consultas.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito hacer fine-tuning de un modelo para el esquema específico de mi base de datos?',
            a: 'Normalmente no — proporcionar el esquema en el prompt (estilo few-shot) suele ser suficiente para que un modelo especializado en código genere consultas correctas. Vale la pena considerar el fine-tuning solo si necesitas que el modelo memorice convenciones de nomenclatura específicas del negocio a través de un número muy grande de tablas.',
          },
          {
            q: '¿Cuánta ventana de contexto necesito para un esquema grande?',
            a: 'Como regla general, calcula unos 15-30 tokens por definición de columna (incluyendo tipo y cualquier comentario) y multiplica por tu número de tablas, luego añade margen para la pregunta y cualquier fila de ejemplo. Es una estimación aproximada y no una medición: cuenta el esquema real con el tokenizador de tu modelo si estás cerca del límite. Para esquemas con docenas de tablas, prioriza un modelo con una ventana de contexto más larga sobre una alternativa ligeramente más fuerte pero con contexto más corto. Otra opción es enviar solo las tablas relevantes para la pregunta.',
          },
          {
            q: '¿Debería dejar que un modelo local ejecute SQL directamente contra mi base de datos?',
            a: 'Solo a través de una conexión de solo lectura con permisos limitados y validación de consultas por delante. Trata el SQL generado como un borrador para revisar, no como un comando para ejecutar automáticamente, especialmente para cualquier consulta que escriba o elimine datos.',
          },
          {
            q: '¿Son inútiles los modelos de chat locales generales para SQL?',
            a: 'No, pueden manejar razonablemente bien consultas simples de una sola tabla. La brecha con los modelos especializados en código suele ampliarse en joins de múltiples tablas, subconsultas y funciones de ventana, donde la precisión sintáctica importa más.',
          },
          {
            q: '¿Puede un LLM local analizar un archivo CSV directamente?',
            a: 'Solo los pequeños. Una tabla completa supera enseguida la ventana de contexto, y los modelos pueden calcular mal sumas y promedios cuando leen filas en bruto. Dale en su lugar los nombres de columna y unas filas de ejemplo, y pídele que escriba código pandas o SQL (por ejemplo sobre SQLite o DuckDB) que calcule la respuesta.',
          },
          {
            q: '¿El mejor LLM local para análisis de datos es distinto del mejor para SQL?',
            a: 'En su mayoría no. Ambas son tareas de generación de código, así que un modelo especializado en código con ventana de contexto larga es el punto de partida. Añade una comprobación que compare la salida del código generado con un resultado calculado a mano sobre una muestra pequeña.',
          },
          {
            q: '¿Analizar datos con un LLM local es más privado que usar un modelo en la nube?',
            a: 'Los datos permanecen en tu equipo mientras el modelo y el código generado se ejecuten en local, lo que ayuda con tablas confidenciales. No sustituye tus propias obligaciones de protección de datos sobre el uso de los resultados.',
          },
          {
            q: '¿Qué LLM local es el mejor para texto a SQL?',
            a: 'No hay un ganador para todos los esquemas y motores de base de datos. Empieza con dos o tres modelos especializados en código que quepan en tu memoria junto con el contexto, hazles las mismas preguntas de prueba sobre tus tablas y quédate con el que más veces coincida con tus respuestas verificadas.',
          },
          {
            q: '¿Qué hardware necesito para analizar datos en local con un LLM?',
            a: 'Deben caber tanto los pesos del modelo como el contexto, idealmente en la VRAM de la GPU o en la memoria unificada de un Mac. Un esquema mayor necesita un contexto más largo y por tanto más memoria, así que dimensiona el equipo para tu prompt realista más grande y no solo para el archivo del modelo.',
          },
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-for-sql-data-analysis-overview-hero-pt.webp',
    title: 'Qual o melhor LLM local para SQL e análise de dados?',
    seoTitle: 'Melhor LLM local: análise de dados e SQL | Prompt Bites',
    metaDescription:
      'Qual LLM local escolher para SQL e análise de dados? Use um modelo de código com contexto longo e deixe que ele escreva o SQL ou o pandas que você executa.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-18',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Analistas e desenvolvedores que querem um modelo local para escrever consultas SQL e interpretar dados tabulares',
    siblingBites: ['best-14b-models-coding', 'qwen-coder-vs-deepseek-coder', 'best-local-llm-for-translation', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>O melhor LLM local para SQL e dados é um modelo de código onde caiba o seu schema.</strong> Ele gera o SQL ou pandas que você executa.',
    toc: [
      { label: 'Melhor escolha: modelos ajustados para código', anchor: '#best-pick' },
      { label: 'O que importa em tarefas de SQL', anchor: '#what-matters' },
      { label: 'Monte o prompt do schema e ajuste a janela de contexto', anchor: '#prompt-and-context' },
      { label: 'Análise de dados além do SQL', anchor: '#data-analysis' },
      { label: 'Confira as consultas geradas antes de confiar nelas', anchor: '#check-results' },
      { label: 'Para quem isso serve', anchor: '#who-should-use' },
      { label: 'Perguntas frequentes', anchor: '#faq' },
    ],
    quickAnswerTop: {
      pt: {
        question: 'Qual o melhor LLM local para SQL e análise de dados?',
        answer:
          'Modelos locais ajustados para código com uma janela de contexto grande costumam ser o melhor ponto de partida para SQL e análise de dados, já que conseguem manter um schema de tabela inteiro no contexto junto com a pergunta.',
        bullets: [
          'Modelos de código costumam errar menos a sintaxe SQL que modelos de chat gerais.',
          'Uma janela de contexto maior importa mais aqui do que em tarefas curtas de chat — schemas completos ocupam espaço.',
          'Teste com o seu próprio schema, já que peculiaridades de dialeto SQL variam conforme o motor de banco de dados.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Modelos locais de código costumam superar modelos de chat gerais na geração de SQL',
          'Uma janela de contexto grande importa para manter um schema de tabela completo junto com a pergunta',
          'Fornecer o schema no prompt (estilo few-shot) geralmente é suficiente — fine-tuning raramente é necessário',
          'Teste com o seu próprio schema e dialeto SQL antes de confiar em consultas geradas em produção',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'O melhor LLM local para SQL e análise de dados é um modelo ajustado para código com uma janela de contexto grande o suficiente para conter o schema completo.' },
          { type: 'plain-terms', text: 'Em termos simples: escolha um modelo de código, não um chatbot geral, e garanta que ele consiga ver toda a estrutura das suas tabelas de uma vez.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Melhor escolha: modelos ajustados para código',
        content: [
          '<strong>Use um modelo local ajustado para código em vez de um modelo de chat de propósito geral para geração de SQL — esses modelos costumam ser treinados com mais código, incluindo sintaxe de consultas, o que pode significar menos erros de sintaxe e melhor lógica de joins.</strong> Entre os modelos ajustados para código, priorize um com uma janela de contexto confortavelmente maior que o tamanho do seu schema, já que um contexto de schema truncado é uma causa comum de nomes de coluna alucinados.',
          'Melhor para analistas em um notebook: um modelo ajustado para código de tamanho médio (classe 7B–14B) que caiba confortavelmente na VRAM disponível e ainda consiga manter um schema moderado. Melhor para schemas grandes com múltiplas tabelas: um modelo ajustado para código maior com uma janela de contexto mais longa, mesmo que rode mais devagar, já que a truncagem de schema costuma causar mais problemas do que uma geração mais lenta.',
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'O que importa em tarefas de SQL',
        content: [
          '<strong>Um LLM local adequado para SQL e análise de dados precisa de um treinamento sólido em geração de código e uma janela de contexto grande o suficiente para conter um schema completo junto com a pergunta.</strong>',
          'A geração de SQL é uma tarefa de geração de código, então modelos locais ajustados para código costumam produzir consultas sintaticamente mais corretas do que modelos de chat de propósito geral, embora isso varie conforme o modelo. O tamanho da janela de contexto importa mais aqui do que no uso típico de chat, já que um schema completo mais linhas de exemplo pode consumir uma grande parte do contexto disponível — um modelo com janela de contexto curta é forçado a trabalhar com um schema truncado ou resumido, o que aumenta a taxa de nomes de tabela ou coluna alucinados.',
          'Diferenças de dialeto SQL (PostgreSQL, MySQL, SQLite e outros têm suas próprias peculiaridades de sintaxe para coisas como funções de data e funções de janela) não são tratadas de forma consistente entre modelos — os dados de treinamento do modelo determinam para quais dialetos ele produz sintaxe correta. Sempre especifique explicitamente o seu motor de banco de dados no prompt, em vez de assumir que o modelo vai inferir corretamente.',
        ],
      },
      promptContext: {
        id: 'prompt-and-context',
        title: 'Monte o prompt do schema e ajuste a janela de contexto',
        content: [
          '<strong>Um prompt de texto para SQL funciona melhor quando o modelo recebe as definições reais das tabelas, e não uma descrição de memória.</strong> Envie estes cinco itens e reutilize-os em cada pergunta da sessão:',
        ],
        items: [
          'O banco de dados e a versão, por exemplo PostgreSQL, MySQL, SQLite ou DuckDB',
          'Os comandos CREATE TABLE, com chaves primárias e estrangeiras, para que os joins não precisem ser adivinhados',
          'De três a cinco linhas de exemplo por tabela, trocando valores sensíveis por dados fictícios',
          'Observações curtas sobre colunas cujo nome não se explica, como códigos de status, unidades ou fusos horários',
          'A pergunta, junto com as colunas e a ordenação esperadas no resultado',
        ],
      },
      contextLength: {
        id: 'context-length',
        content: [
          'Verifique qual tamanho de contexto o seu ambiente de execução realmente usa. A [documentação do Ollama](https://docs.ollama.com/context-length) lista como padrão 4k abaixo de 24 GiB de VRAM, 32k de 24 a 48 GiB e 256k a partir de 48 GiB, portanto um schema grande pode ultrapassar o padrão em uma GPU menor. Você pode aumentar o valor nas configurações do aplicativo ou com a variável OLLAMA_CONTEXT_LENGTH, e a coluna CONTEXT do comando ollama ps mostra o valor em uso. Um contexto maior exige mais memória; veja [quanta VRAM um LLM local precisa](/pt/prompt-bites/how-much-vram-for-local-llm).',
          'Para escolher candidatos, compare os [modelos de código de 14B](/pt/prompt-bites/best-14b-models-coding), [Qwen Coder e DeepSeek Coder](/pt/prompt-bites/qwen-coder-vs-deepseek-coder) ou a [lista mais ampla de modelos locais para programação](/pt/local-llms/best-local-llms-for-coding).',
        ],
      },
      dataAnalysis: {
        id: 'data-analysis',
        title: 'Análise de dados além do SQL: deixe o modelo escrever o código',
        content: [
          '<strong>Para análise de dados, faça o modelo local escrever código SQL ou pandas que você mesmo executa, em vez de colar tabelas inteiras no prompt.</strong> Modelos de linguagem lidam mal com aritmética linha a linha e com tabelas grandes, mas costumam se sair bem melhor ao escrever a consulta ou o script que faz a agregação, e o código continua revisável e repetível.',
          'Envie ao modelo apenas o schema, os tipos das colunas e algumas linhas de exemplo. Execute o código gerado em um ambiente isolado ou com uma conexão somente leitura, e confira o resultado em uma amostra pequena antes de confiar em uma execução completa. Por isso o mesmo modelo ajustado para código serve para as duas tarefas: SQL e análise de dados são tarefas de geração de código.',
        ],
      },
      checkResults: {
        id: 'check-results',
        title: 'Confira as consultas geradas antes de confiar nelas',
        content: [
          '<strong>Uma consulta que roda sem erro ainda pode trazer o resultado errado, então verifique as duas coisas.</strong> Dê ao modelo uma conexão somente leitura: o SQLite pode abrir um arquivo com [mode=ro na URI](https://www.sqlite.org/uri.html) (os nomes de arquivo em URI precisam estar habilitados), e no PostgreSQL você pode usar um papel que tenha [apenas permissão SELECT](https://www.postgresql.org/docs/current/sql-grant.html) nas tabelas necessárias.',
          'Quando uma consulta falhar, cole a mensagem de erro do banco de dados e peça ao modelo uma versão corrigida. Pare depois de poucas tentativas e complete as observações do schema, porque falhas repetidas geralmente indicam que falta informação no prompt.',
          'Mantenha um pequeno conjunto de 10 a 20 perguntas do seu próprio banco com resultados conferidos e rode tudo de novo sempre que trocar o modelo, a quantização ou o prompt. Benchmarks públicos de texto para SQL, como [BIRD](https://bird-bench.github.io/) e [Spider 2.0](https://spider2-sql.github.io/), ajudam na pré-seleção, mas as notas não mostram como um modelo lida com o seu schema.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem isso serve',
        content: [
          'Analistas que precisam escrever consultas ad hoc contra um schema familiar se beneficiam mais, já que fornecer o schema uma vez e reutilizá-lo ao longo de uma sessão evita reexplicar a estrutura das tabelas a cada vez. Desenvolvedores construindo um recurso de linguagem natural para SQL em uma aplicação devem combinar um modelo ajustado para código com validação de schema na saída — nunca execute uma consulta gerada diretamente contra um banco de dados de produção sem uma camada de permissões e uma verificação de sintaxe.',
          'Evite um modelo de chat local de propósito geral para essa tarefa se a corretude sintática importa — espera-se um resultado melhor de um modelo de código em joins de múltiplas tabelas e funções de janela, mas confirme a diferença com as suas próprias consultas.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso fazer fine-tuning de um modelo para o schema específico do meu banco de dados?',
            a: 'Geralmente não — fornecer o schema no prompt (estilo few-shot) normalmente é suficiente para que um modelo ajustado para código gere consultas corretas. Vale a pena considerar o fine-tuning apenas se você precisar que o modelo memorize convenções de nomenclatura específicas do negócio em um número muito grande de tabelas.',
          },
          {
            q: 'Quanta janela de contexto eu preciso para um schema grande?',
            a: 'Como regra geral, estime cerca de 15-30 tokens por definição de coluna (incluindo tipo e quaisquer comentários) e multiplique pelo número de tabelas, depois adicione uma margem para a pergunta e quaisquer linhas de exemplo. É uma estimativa aproximada, não uma medição: conte o schema real com o tokenizador do seu modelo se estiver perto do limite. Para schemas com dezenas de tabelas, priorize um modelo com janela de contexto mais longa em vez de uma alternativa ligeiramente mais forte, mas com contexto mais curto. Outra opção é enviar apenas as tabelas relevantes para a pergunta.',
          },
          {
            q: 'Devo deixar um modelo local executar SQL diretamente contra o meu banco de dados?',
            a: 'Apenas por meio de uma conexão somente leitura com permissões limitadas e validação de consultas antes da execução. Trate o SQL gerado como um rascunho para revisão, não como um comando para executar automaticamente, especialmente para qualquer consulta que grave ou exclua dados.',
          },
          {
            q: 'Modelos de chat locais de propósito geral são inutilizáveis para SQL?',
            a: 'Não, eles conseguem lidar razoavelmente bem com consultas simples de uma única tabela. A diferença em relação a modelos ajustados para código costuma aumentar em joins de múltiplas tabelas, subconsultas e funções de janela, onde a precisão sintática importa mais.',
          },
          {
            q: 'Um LLM local consegue analisar um arquivo CSV diretamente?',
            a: 'Só os pequenos. Uma tabela completa logo excede a janela de contexto, e os modelos podem errar somas e médias quando leem linhas brutas. Em vez disso, forneça os nomes das colunas e algumas linhas de exemplo e peça que o modelo escreva código pandas ou SQL (por exemplo com SQLite ou DuckDB) que calcule a resposta.',
          },
          {
            q: 'O melhor LLM local para análise de dados é diferente do melhor para SQL?',
            a: 'Na maior parte, não. As duas são tarefas de geração de código, então um modelo ajustado para código com janela de contexto longa é o ponto de partida. Adicione uma verificação que compare a saída do código gerado com um resultado calculado à mão em uma amostra pequena.',
          },
          {
            q: 'Analisar dados com um LLM local é mais privado do que usar um modelo na nuvem?',
            a: 'Os dados ficam na sua máquina enquanto o modelo e o código gerado rodarem localmente, o que ajuda com tabelas confidenciais. Isso não substitui suas próprias obrigações de proteção de dados (como a LGPD) sobre o uso dos resultados.',
          },
          {
            q: 'Qual LLM local é o melhor para texto para SQL?',
            a: 'Não existe um vencedor para todos os schemas e bancos de dados. Comece com dois ou três modelos ajustados para código que caibam na sua memória junto com o contexto, faça as mesmas perguntas de teste sobre as suas tabelas e fique com aquele que mais vezes coincidir com as respostas conferidas.',
          },
          {
            q: 'Que hardware preciso para analisar dados localmente com um LLM?',
            a: 'Os pesos do modelo e o contexto precisam caber, de preferência na VRAM da GPU ou na memória unificada de um Mac. Um schema maior pede um contexto mais longo e, portanto, mais memória, então dimensione o equipamento para o maior prompt realista e não apenas para o arquivo do modelo.',
          },
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-for-sql-data-analysis-overview-hero-ar.webp',
    title: 'ما هو أفضل نموذج لغوي محلي لـ SQL وتحليل البيانات؟',
    seoTitle: 'أفضل LLM محلي لتحليل البيانات و SQL | Prompt Bites',
    metaDescription:
      'ما أفضل نموذج LLM محلي لتحليل البيانات وSQL؟ اختر نموذجًا متخصصًا في الأكواد بنافذة سياق طويلة ودعه يكتب كود SQL أو pandas الذي تشغّله محليًا.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-18',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'المحللون والمطورون الذين يريدون نموذجًا محليًا لكتابة استعلامات SQL وتفسير البيانات الجدولية',
    siblingBites: ['best-14b-models-coding', 'qwen-coder-vs-deepseek-coder', 'best-local-llm-for-translation', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>أفضل نموذج لغوي محلي لـ SQL وتحليل البيانات هو نموذج برمجة يتسع لمخططك كاملاً داخل السياق.</strong> ويكتب شيفرة SQL أو pandas التي تشغّلها بنفسك على جهازك.',
    toc: [
      { label: 'الخيار الأفضل: النماذج المتخصصة في الأكواد', anchor: '#best-pick' },
      { label: 'ما يهم في مهام SQL', anchor: '#what-matters' },
      { label: 'إعداد موجّه المخطط ونافذة السياق', anchor: '#prompt-and-context' },
      { label: 'تحليل البيانات إلى ما بعد SQL', anchor: '#data-analysis' },
      { label: 'تحقق من الاستعلامات المولَّدة قبل الوثوق بها', anchor: '#check-results' },
      { label: 'لمن يناسب هذا', anchor: '#who-should-use' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
    ],
    quickAnswerTop: {
      ar: {
        question: 'ما هو أفضل نموذج لغوي محلي لـ SQL وتحليل البيانات؟',
        answer:
          'النماذج المحلية المتخصصة في الأكواد ذات نافذة السياق الكبيرة تكون عادةً نقطة البداية الأفضل لتوليد SQL وتحليل البيانات، لأنها تستطيع الاحتفاظ بمخطط جدول كامل في السياق إلى جانب السؤال.',
        bullets: [
          'تميل نماذج البرمجة إلى أخطاء أقل في صياغة SQL من نماذج المحادثة العامة.',
          'حجم نافذة السياق الأكبر يهم هنا أكثر من مهام المحادثة القصيرة — المخططات الكاملة تشغل مساحة كبيرة.',
          'اختبر النموذج مقابل مخططك الخاص، لأن خصائص لهجات SQL تختلف حسب محرك قاعدة البيانات.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'النماذج المحلية المتخصصة في الأكواد تميل إلى التفوق على نماذج المحادثة في توليد SQL',
          'نافذة السياق الكبيرة مهمة للاحتفاظ بمخطط جدول كامل إلى جانب السؤال',
          'توفير المخطط ضمن الـ prompt (بأسلوب few-shot) يكفي عادة — الضبط الدقيق (fine-tuning) نادرًا ما يكون ضروريًا',
          'اختبر النموذج مقابل مخططك ولهجة SQL الخاصة بك قبل الاعتماد على الاستعلامات المولّدة في بيئة الإنتاج',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'أفضل نموذج LLM محلي لـ SQL وتحليل البيانات هو نموذج متخصص في الأكواد بنافذة سياق كبيرة بما يكفي لاستيعاب المخطط الكامل.' },
          { type: 'plain-terms', text: 'بعبارة بسيطة: اختر نموذج أكواد وليس روبوت محادثة عامًا، وتأكد من قدرته على رؤية بنية جداولك بالكامل دفعة واحدة.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'الخيار الأفضل: النماذج المتخصصة في الأكواد',
        content: [
          '<strong>استخدم نموذجًا محليًا متخصصًا في الأكواد بدلًا من نموذج محادثة عام لتوليد SQL — تُدرَّب هذه النماذج عادةً على قدر أكبر من الأكواد، ومنها صياغة الاستعلامات، ما قد يعني أخطاء صياغة أقل ومنطق ربط (join) أفضل.</strong> من بين النماذج المتخصصة في الأكواد، أعطِ الأولوية لنموذج ذي نافذة سياق أكبر بوضوح من حجم مخططك، لأن اقتطاع سياق المخطط سبب شائع لظهور أسماء أعمدة وهمية (hallucinated).',
          'الأفضل للمحللين على حاسوب محمول: نموذج متخصص في الأكواد متوسط الحجم (فئة 7B–14B) يناسب ذاكرة VRAM المتاحة بشكل مريح مع قدرته على استيعاب مخطط متوسط الحجم. الأفضل للمخططات الكبيرة متعددة الجداول: نموذج متخصص في الأكواد أكبر بنافذة سياق أطول، حتى لو كان أبطأ في التشغيل، لأن اقتطاع المخطط يسبب عادةً مشكلات أكثر من بطء التوليد.',
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'ما يهم في مهام SQL',
        content: [
          '<strong>يحتاج نموذج LLM محلي مناسب لـ SQL وتحليل البيانات إلى تدريب قوي على توليد الأكواد ونافذة سياق (context window) كبيرة بما يكفي لاستيعاب المخطط (schema) الكامل إلى جانب السؤال.</strong>',
          'توليد SQL هو مهمة توليد أكواد، لذا كثيرًا ما تنتج النماذج المحلية المتخصصة في الأكواد استعلامات أكثر صحة من الناحية النحوية مقارنة بنماذج المحادثة العامة، مع تفاوت بين النماذج. حجم نافذة السياق يهم هنا أكثر من الاستخدام النموذجي للمحادثة، لأن المخطط الكامل مع صفوف نموذجية قد يستهلك جزءًا كبيرًا من السياق المتاح — النموذج ذو نافذة السياق القصيرة يُضطر للعمل بمخطط مقتطع أو ملخّص، ما يزيد من معدل ظهور أسماء جداول أو أعمدة وهمية.',
          'اختلافات لهجات SQL (تمتلك PostgreSQL وMySQL وSQLite وغيرها خصائص صياغة خاصة بها لأمور مثل دوال التاريخ ودوال النوافذ) لا تُعالج بشكل متسق عبر النماذج — بيانات تدريب النموذج تحدد اللهجات التي ينتج لها صياغة صحيحة. حدد دائمًا محرك قاعدة البيانات الخاص بك بوضوح في الـ prompt بدلًا من افتراض أن النموذج سيستنتجه بشكل صحيح.',
        ],
      },
      promptContext: {
        id: 'prompt-and-context',
        title: 'إعداد موجّه المخطط ونافذة السياق',
        content: [
          '<strong>يعمل موجّه تحويل النص إلى SQL على أفضل وجه عندما يتلقى النموذج تعريفات الجداول الحقيقية لا وصفاً من الذاكرة.</strong> أرسل هذه العناصر الخمسة ثم أعد استخدامها مع كل سؤال في الجلسة:',
        ],
        items: [
          'محرك قاعدة البيانات وإصداره، مثل PostgreSQL أو MySQL أو SQLite أو DuckDB',
          'عبارات CREATE TABLE متضمنة المفاتيح الأساسية والأجنبية، حتى لا يضطر النموذج إلى تخمين عمليات الربط',
          'من ثلاثة إلى خمسة صفوف نموذجية لكل جدول، مع استبدال القيم الحساسة بقيم وهمية',
          'ملاحظات قصيرة عن الأعمدة التي لا تشرح أسماؤها معناها، مثل رموز الحالة أو وحدات القياس أو المناطق الزمنية',
          'السؤال، مع الأعمدة وترتيب الفرز المتوقع في النتيجة',
        ],
      },
      contextLength: {
        id: 'context-length',
        content: [
          'تحقق من طول السياق الذي تستخدمه بيئة التشغيل فعلياً. تذكر [وثائق Ollama](https://docs.ollama.com/context-length) قيماً افتراضية هي 4k عند أقل من 24 GiB من VRAM، و32k من 24 إلى 48 GiB، و256k من 48 GiB فأكثر، لذلك قد يتجاوز المخطط الكبير القيمة الافتراضية على معالج رسومي أصغر. يمكنك رفعها من إعدادات التطبيق أو عبر المتغير OLLAMA_CONTEXT_LENGTH، ويعرض العمود CONTEXT في الأمر ollama ps القيمة المستخدمة. يحتاج السياق الأطول إلى ذاكرة أكبر؛ انظر [مقدار VRAM الذي يحتاجه النموذج المحلي](/ar/prompt-bites/how-much-vram-for-local-llm).',
          'لاختيار النماذج المرشحة، قارن [نماذج البرمجة بحجم 14B](/ar/prompt-bites/best-14b-models-coding)، أو [Qwen Coder وDeepSeek Coder](/ar/prompt-bites/qwen-coder-vs-deepseek-coder)، أو [القائمة الأوسع لنماذج البرمجة المحلية](/ar/local-llms/best-local-llms-for-coding).',
        ],
      },
      dataAnalysis: {
        id: 'data-analysis',
        title: 'تحليل البيانات إلى ما بعد SQL: دع النموذج يكتب الكود',
        content: [
          '<strong>في تحليل البيانات، دع النموذج المحلي يكتب كود SQL أو pandas الذي تشغّله بنفسك بدلًا من لصق جداول كاملة في الموجّه.</strong> تتعامل النماذج اللغوية بشكل ضعيف مع الحسابات صفًا بصف ومع الجداول الكبيرة، لكنها تكون عادةً أفضل بكثير في كتابة الاستعلام أو السكربت الذي ينفّذ التجميع، ويبقى الكود قابلًا للمراجعة والإعادة.',
          'أرسل إلى النموذج المخطط وأنواع الأعمدة وبضعة صفوف نموذجية فقط. شغّل الكود المُولَّد في بيئة معزولة أو عبر اتصال للقراءة فقط، وتحقق من النتيجة على عينة صغيرة قبل الوثوق بتشغيل كامل. لهذا يناسب النموذج المتخصص في الأكواد نفسه المهمتين معًا: SQL وتحليل البيانات كلاهما من مهام توليد الأكواد.',
        ],
      },
      checkResults: {
        id: 'check-results',
        title: 'تحقق من الاستعلامات المولَّدة قبل الوثوق بها',
        content: [
          '<strong>قد يعمل الاستعلام دون أي خطأ ويعيد مع ذلك نتيجة خاطئة، لذا تحقق من الأمرين.</strong> امنح النموذج اتصالاً للقراءة فقط: يستطيع SQLite فتح الملف باستخدام [mode=ro في عنوان URI](https://www.sqlite.org/uri.html) (يجب تفعيل أسماء الملفات بصيغة URI)، وفي PostgreSQL يمكنك استخدام دور [مُنح صلاحية SELECT فقط](https://www.postgresql.org/docs/current/sql-grant.html) على الجداول المطلوبة.',
          'عندما يفشل استعلام، ألصق رسالة الخطأ الصادرة عن قاعدة البيانات للنموذج واطلب نسخة مصححة. توقف بعد محاولات قليلة وأكمل ملاحظات المخطط بدلاً من ذلك، لأن تكرار الفشل يشير غالباً إلى معلومات ناقصة في الموجّه.',
          'احتفظ بمجموعة اختبار صغيرة من 10 إلى 20 سؤالاً من قاعدة بياناتك مع نتائج تحققت منها، وأعد تشغيلها كلما غيّرت النموذج أو التكميم أو الموجّه. تساعد المعايير العامة لتحويل النص إلى SQL مثل [BIRD](https://bird-bench.github.io/) و[Spider 2.0](https://spider2-sql.github.io/) في إعداد قائمة أولية، لكن درجاتها لا تخبرك كيف يتعامل النموذج مع مخططك.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب هذا',
        content: [
          'يستفيد المحللون الذين يحتاجون إلى كتابة استعلامات مخصصة (ad-hoc) مقابل مخطط مألوف أكثر من غيرهم، لأن توفير المخطط مرة واحدة وإعادة استخدامه طوال الجلسة يتجنب إعادة شرح بنية الجداول في كل مرة. المطورون الذين يبنون ميزة تحويل اللغة الطبيعية إلى SQL داخل تطبيق يجب أن يقرنوا نموذجًا متخصصًا في الأكواد بتحقق من صحة المخطط على المخرجات — لا تنفذ أبدًا استعلامًا مولّدًا مباشرة مقابل قاعدة بيانات إنتاج بدون طبقة صلاحيات وفحص صياغة.',
          'تجنب استخدام نموذج محادثة محلي عام لهذه المهمة إذا كانت صحة الصياغة مهمة — يُنتظر من نموذج متخصص في الأكواد أداء أفضل في عمليات الربط متعددة الجداول ودوال النوافذ، لكن تحقق من الفارق باستعلاماتك.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى ضبط دقيق (fine-tuning) لنموذج خاص بمخطط قاعدة بياناتي المحدد؟',
            a: 'ليس عادةً — توفير المخطط ضمن الـ prompt (بأسلوب few-shot) يكفي عادة ليقوم نموذج متخصص في الأكواد بتوليد استعلامات صحيحة. يستحق الضبط الدقيق النظر فيه فقط إذا كنت بحاجة لأن يحفظ النموذج اصطلاحات تسمية خاصة بالعمل عبر عدد كبير جدًا من الجداول.',
          },
          {
            q: 'كم من نافذة السياق أحتاج لمخطط كبير؟',
            a: 'كقاعدة عامة، خصص حوالي 15-30 رمزًا (token) لكل تعريف عمود (بما في ذلك النوع وأي تعليقات) واضربه في عدد جداولك، ثم أضف هامشًا للسؤال وأي صفوف نموذجية. هذا تقدير تقريبي وليس قيمة مقاسة، لذا احسب المخطط الفعلي بمُرمِّز (tokenizer) نموذجك إذا اقتربت من الحد. بالنسبة للمخططات التي تحتوي على عشرات الجداول، أعطِ الأولوية لنموذج ذي نافذة سياق أطول على بديل أقوى قليلًا لكن بسياق أقصر. وهناك خيار آخر هو إرسال الجداول ذات الصلة بالسؤال فقط.',
          },
          {
            q: 'هل يجب أن أسمح لنموذج محلي بتنفيذ SQL مباشرة مقابل قاعدة بياناتي؟',
            a: 'فقط عبر اتصال محدود الصلاحيات وللقراءة فقط مع التحقق من صحة الاستعلام قبل التنفيذ. تعامل مع SQL المولّد كمسودة للمراجعة، وليس كأمر يُنفذ تلقائيًا، خاصة لأي استعلام يكتب أو يحذف بيانات.',
          },
          {
            q: 'هل نماذج المحادثة المحلية العامة غير قابلة للاستخدام في SQL؟',
            a: 'لا، يمكنها التعامل بشكل جيد نسبيًا مع استعلامات الجدول الواحد البسيطة. تتسع الفجوة مع النماذج المتخصصة في الأكواد عادةً في عمليات الربط متعددة الجداول والاستعلامات الفرعية ودوال النوافذ، حيث تهم دقة الصياغة أكثر.',
          },
          {
            q: 'هل يستطيع نموذج LLM محلي تحليل ملف CSV مباشرة؟',
            a: 'الملفات الصغيرة فقط. فالجدول الكامل يتجاوز نافذة السياق بسرعة، وقد تخطئ النماذج في المجاميع والمتوسطات عند قراءة الصفوف الخام. الأفضل أن تعطيه أسماء الأعمدة وبضعة صفوف نموذجية وتطلب منه كتابة كود pandas أو SQL (مثلًا فوق SQLite أو DuckDB) يحسب الإجابة.',
          },
          {
            q: 'هل يختلف أفضل نموذج محلي لتحليل البيانات عن الأفضل لـ SQL؟',
            a: 'في الغالب لا. كلاهما مهمة توليد أكواد، لذا فإن نموذجًا متخصصًا في الأكواد بنافذة سياق طويلة هو نقطة البداية الصحيحة. أضف فحصًا يقارن مخرجات الكود المُولَّد بنتيجة حسبتها يدويًا على عينة صغيرة.',
          },
          {
            q: 'هل تحليل البيانات بنموذج محلي أكثر خصوصية من النموذج السحابي؟',
            a: 'تبقى البيانات على جهازك ما دام النموذج والكود المُولَّد يعملان محليًا، وهذا يفيد مع الجداول السرية. لكنه لا يعفيك من التزاماتك الخاصة بحماية البيانات عند استخدام النتائج.',
          },
          {
            q: 'ما أفضل نموذج محلي لتحويل النص إلى SQL؟',
            a: 'لا يوجد نموذج يتفوق مع كل المخططات ومحركات قواعد البيانات. ابدأ بنموذجين أو ثلاثة متخصصة في البرمجة تتسع لها ذاكرتك مع السياق، واطرح عليها أسئلة الاختبار نفسها على جداولك، ثم احتفظ بالنموذج الذي تتطابق نتائجه أكثر مع الإجابات التي تحققت منها.',
          },
          {
            q: 'ما العتاد الذي أحتاجه لتحليل البيانات محلياً باستخدام نموذج لغوي؟',
            a: 'يجب أن تتسع الذاكرة لأوزان النموذج وللسياق معاً، والأفضل أن تكون ذاكرة VRAM للمعالج الرسومي أو الذاكرة الموحدة في أجهزة Mac. المخطط الأكبر يتطلب سياقاً أطول وبالتالي ذاكرة أكثر، لذا اختر العتاد بناءً على أكبر موجّه واقعي لديك لا على حجم ملف النموذج وحده.',
          },
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Model Capability Picks',
    heroImage: '/images/best-local-llm-for-sql-data-analysis-overview-hero-ko.webp',
    title: 'SQL 및 데이터 분석에 가장 적합한 로컬 LLM은 무엇입니까?',
    seoTitle: '데이터 분석·SQL에 최적인 로컬 LLM | Prompt Bites',
    metaDescription:
      '데이터 분석과 SQL에 가장 좋은 로컬 LLM은? 긴 컨텍스트의 코딩 특화 모델을 고르고, SQL이나 pandas 코드를 쓰게 한 뒤 로컬에서 실행하세요.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-18',
    freshness_tier: 'evergreen',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'SQL 쿼리 작성과 표 형식 데이터 해석을 위해 로컬 모델을 사용하려는 분석가와 개발자',
    siblingBites: ['best-14b-models-coding', 'qwen-coder-vs-deepseek-coder', 'best-local-llm-for-translation', 'best-structured-json-output-local-llm'],
    is_living_page: false,
    leadAnswerBlock:
      '<strong>SQL과 데이터 분석에 적합한 로컬 LLM은 전체 스키마를 담을 수 있는 코딩 특화 모델입니다.</strong> 직접 실행할 SQL이나 pandas 코드를 작성합니다.',
    toc: [
      { label: '최선의 선택: 코딩 특화 모델', anchor: '#best-pick' },
      { label: 'SQL 작업에서 중요한 요소', anchor: '#what-matters' },
      { label: '스키마 프롬프트와 컨텍스트 창 설정하기', anchor: '#prompt-and-context' },
      { label: 'SQL을 넘어선 데이터 분석', anchor: '#data-analysis' },
      { label: '생성된 쿼리는 믿기 전에 검증하기', anchor: '#check-results' },
      { label: '적합한 사용자', anchor: '#who-should-use' },
      { label: '자주 묻는 질문', anchor: '#faq' },
    ],
    quickAnswerTop: {
      ko: {
        question: 'SQL 및 데이터 분석에 가장 적합한 로컬 LLM은 무엇입니까?',
          answer:
          '큰 컨텍스트 윈도우를 갖춘 코딩 특화 로컬 모델이 SQL 생성과 데이터 분석의 출발점으로 대체로 더 적합합니다. 질문과 함께 테이블 스키마 전체를 컨텍스트에 담을 수 있기 때문입니다.',
        bullets: [
          '코딩 특화 모델은 범용 채팅 모델보다 SQL 구문 오류가 적은 편입니다.',
          '짧은 채팅 작업보다 여기서는 큰 컨텍스트 윈도우가 더 중요합니다 — 전체 스키마는 공간을 많이 차지합니다.',
          'SQL 방언의 특성은 데이터베이스 엔진마다 다르므로 반드시 자신의 스키마로 테스트하세요.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '코딩 특화 로컬 모델은 SQL 생성에서 범용 채팅 모델보다 나은 경향이 있습니다',
          '질문과 함께 전체 테이블 스키마를 담으려면 큰 컨텍스트 윈도우가 중요합니다',
          '프롬프트에 스키마를 제공하는 것(few-shot 방식)만으로 보통 충분하며, 파인튜닝이 필요한 경우는 드뭅니다',
          '프로덕션 환경에서 생성된 쿼리를 신뢰하기 전에 자신의 스키마와 SQL 방언으로 테스트하세요',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'SQL 및 데이터 분석에 가장 적합한 로컬 LLM은 전체 스키마를 담을 수 있을 만큼 충분히 큰 컨텍스트 윈도우를 갖춘 코딩 특화 모델입니다.' },
          { type: 'plain-terms', text: '쉽게 말하면, 범용 챗봇이 아닌 코딩 모델을 선택하고 테이블 구조 전체를 한 번에 볼 수 있는지 확인하세요.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '최선의 선택: 코딩 특화 모델',
        content: [
          '<strong>SQL 생성에는 범용 채팅 모델 대신 코딩 특화 로컬 모델을 사용하세요 — 이러한 모델은 보통 쿼리 문법을 포함한 더 많은 코드로 학습되어, 구문 오류가 줄고 조인(join) 로직이 나아질 수 있습니다.</strong> 코딩 특화 모델 중에서도 스키마 크기보다 여유 있게 큰 컨텍스트 윈도우를 가진 모델을 우선하세요. 스키마 컨텍스트가 잘리면 컬럼명이 환각(hallucination)되는 흔한 원인이 됩니다.',
          '노트북을 사용하는 분석가에게는 사용 가능한 VRAM에 무리 없이 맞으면서도 중간 규모의 스키마를 처리할 수 있는 중형 코딩 특화 모델(7B–14B급)이 가장 적합합니다. 대규모 다중 테이블 스키마에는 실행 속도가 느려지더라도 컨텍스트 윈도우가 더 긴 대형 코딩 특화 모델이 가장 적합합니다. 스키마 절단은 대체로 느린 생성보다 더 큰 문제가 되기 때문입니다.',
        ],
      },
      whatMatters: {
        id: 'what-matters',
        title: 'SQL 작업에서 중요한 요소',
        content: [
          '<strong>SQL 및 데이터 분석에 적합한 로컬 LLM은 강력한 코드 생성 학습과, 질문과 함께 전체 스키마를 담을 수 있을 만큼 충분히 큰 컨텍스트 윈도우가 필요합니다.</strong>',
          'SQL 생성은 코드 생성 작업이므로 코딩 특화 로컬 모델이 범용 채팅 모델보다 구문적으로 더 정확한 쿼리를 생성하는 경우가 많지만, 모델마다 차이가 있습니다. 컨텍스트 윈도우 크기는 일반적인 채팅 사용보다 여기서 더 중요합니다. 전체 스키마와 샘플 행이 사용 가능한 컨텍스트의 상당 부분을 차지할 수 있기 때문입니다 — 컨텍스트 윈도우가 짧은 모델은 잘리거나 요약된 스키마로 작업할 수밖에 없으며, 이는 테이블명이나 컬럼명의 환각 비율을 높입니다.',
          'SQL 방언 차이(PostgreSQL, MySQL, SQLite 등은 날짜 함수와 윈도우 함수 같은 요소에서 각각 고유한 구문 특성을 가짐)는 모델마다 일관되게 처리되지 않습니다 — 모델이 어떤 방언에 대해 올바른 구문을 생성하는지는 학습 데이터에 따라 결정됩니다. 모델이 알아서 올바르게 추론할 것이라고 가정하지 말고, 프롬프트에서 항상 데이터베이스 엔진을 명시적으로 지정하세요.',
        ],
      },
      promptContext: {
        id: 'prompt-and-context',
        title: '스키마 프롬프트와 컨텍스트 창 설정하기',
        content: [
          '<strong>Text-to-SQL 프롬프트는 기억에 의존한 설명이 아니라 실제 테이블 정의를 모델에 제공할 때 가장 잘 작동합니다.</strong> 다음 다섯 가지를 전달하고 같은 세션의 모든 질문에 다시 사용합니다.',
        ],
        items: [
          '데이터베이스 엔진과 버전(예: PostgreSQL, MySQL, SQLite, DuckDB)',
          '기본 키와 외래 키를 포함한 CREATE TABLE 문(조인 조건을 추측하지 않도록 합니다)',
          '테이블당 3~5개의 샘플 행(민감한 값은 가짜 값으로 바꿉니다)',
          '상태 코드, 단위, 시간대처럼 이름만으로 뜻을 알 수 없는 열에 대한 짧은 설명',
          '질문, 그리고 결과에 필요한 열과 정렬 순서',
        ],
      },
      contextLength: {
        id: 'context-length',
        content: [
          '실행 환경이 실제로 사용하는 컨텍스트 길이를 확인하십시오. [Ollama 문서](https://docs.ollama.com/context-length)에 따르면 기본값은 VRAM 24 GiB 미만에서 4k, 24~48 GiB에서 32k, 48 GiB 이상에서 256k입니다. 따라서 작은 GPU에서는 큰 스키마가 기본값을 넘을 수 있습니다. 앱 설정이나 OLLAMA_CONTEXT_LENGTH 변수로 늘릴 수 있으며, ollama ps 명령의 CONTEXT 열에 사용 중인 값이 표시됩니다. 컨텍스트가 길수록 메모리가 더 필요합니다. [로컬 LLM에 필요한 VRAM](/ko/prompt-bites/how-much-vram-for-local-llm)을 참고하십시오.',
          '후보 모델은 [14B 코딩 모델](/ko/prompt-bites/best-14b-models-coding), [Qwen Coder와 DeepSeek Coder](/ko/prompt-bites/qwen-coder-vs-deepseek-coder), 또는 더 넓은 [로컬 코딩 모델 목록](/ko/local-llms/best-local-llms-for-coding)에서 비교할 수 있습니다.',
        ],
      },
      dataAnalysis: {
        id: 'data-analysis',
        title: 'SQL을 넘어선 데이터 분석: 모델이 코드를 작성하게 하세요',
        content: [
          '<strong>데이터 분석에서는 테이블 전체를 프롬프트에 붙여 넣는 대신, 로컬 모델이 SQL이나 pandas 코드를 작성하고 사용자가 직접 실행하게 하세요.</strong> 언어 모델은 행 단위 계산과 큰 테이블을 잘 다루지 못하지만, 집계를 수행하는 쿼리나 스크립트를 작성하는 데는 대체로 훨씬 능숙하며, 코드는 검토와 재실행이 가능합니다.',
          '모델에는 스키마, 열 유형, 몇 개의 샘플 행만 전달하세요. 생성된 코드는 샌드박스나 읽기 전용 연결에서 실행하고, 전체 실행을 신뢰하기 전에 작은 샘플로 결과를 확인하세요. SQL과 데이터 분석은 모두 코드 생성 작업이므로 같은 코딩 특화 모델이 두 작업에 적합합니다.',
        ],
      },
      checkResults: {
        id: 'check-results',
        title: '생성된 쿼리는 믿기 전에 검증하기',
        content: [
          '<strong>오류 없이 실행되는 쿼리도 틀린 결과를 반환할 수 있으므로 두 가지를 모두 확인하십시오.</strong> 모델에는 읽기 전용 연결만 제공합니다. SQLite는 [URI에 mode=ro를 지정](https://www.sqlite.org/uri.html)해 파일을 열 수 있고(URI 파일 이름 기능을 활성화해야 합니다), PostgreSQL에서는 필요한 테이블에 [SELECT 권한만 부여한](https://www.postgresql.org/docs/current/sql-grant.html) 역할을 사용할 수 있습니다.',
          '쿼리가 실패하면 데이터베이스의 오류 메시지를 모델에 붙여 넣고 수정본을 요청하십시오. 몇 번 시도해도 해결되지 않으면 중단하고 스키마 설명을 보완하십시오. 실패가 반복되면 대개 프롬프트에 정보가 빠져 있기 때문입니다.',
          '자신의 데이터베이스에서 뽑은 10~20개의 질문과 검증한 정답으로 작은 테스트 세트를 만들고, 모델, 양자화, 프롬프트를 바꿀 때마다 다시 실행하십시오. [BIRD](https://bird-bench.github.io/)와 [Spider 2.0](https://spider2-sql.github.io/) 같은 공개 Text-to-SQL 벤치마크는 후보를 추리는 데 도움이 되지만, 그 점수로는 모델이 내 스키마를 어떻게 처리하는지 알 수 없습니다.',
          'DuckDB를 사용한다면 제한이 한 단계 더 필요합니다. SQL 문으로 COPY나 read_csv를 실행해 파일을 읽고 쓸 수 있기 때문입니다. 데이터를 불러온 뒤 SET enable_external_access = false; 를 실행하고, 이어서 SET lock_configuration = true; 로 설정을 잠그십시오. [DuckDB 보안 문서](https://duckdb.org/docs/stable/operations_manual/securing_duckdb/overview)에 따르면 외부 접근을 끄면 ATTACH, COPY, read_csv 등이 외부 파일에 접근할 수 없게 됩니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        content: [
          '익숙한 스키마에 대해 임시(ad-hoc) 쿼리를 작성해야 하는 분석가가 가장 큰 이점을 얻습니다. 스키마를 한 번 제공하고 세션 내내 재사용하면 매번 테이블 구조를 다시 설명할 필요가 없기 때문입니다. 애플리케이션에 자연어-SQL 변환 기능을 구축하는 개발자는 코딩 특화 모델과 출력에 대한 스키마 검증을 함께 사용해야 합니다 — 권한 계층과 구문 검사 없이 생성된 쿼리를 프로덕션 데이터베이스에 직접 실행해서는 안 됩니다.',
          '구문 정확성이 중요하다면 이 작업에는 범용 로컬 채팅 모델을 피하세요 — 다중 테이블 조인과 윈도우 함수에서는 코딩 특화 모델이 더 나을 것으로 기대되지만, 차이는 자신의 쿼리로 확인하세요.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '특정 데이터베이스 스키마에 맞춰 모델을 파인튜닝해야 합니까?',
            a: '보통은 그렇지 않습니다 — 프롬프트에 스키마를 제공하는 것(few-shot 방식)만으로 코딩 특화 모델이 올바른 쿼리를 생성하기에 충분한 경우가 대부분입니다. 파인튜닝은 매우 많은 수의 테이블에 걸쳐 비즈니스 고유의 명명 규칙을 모델이 암기해야 할 때만 고려할 가치가 있습니다.',
          },
          {
            q: '큰 스키마에는 얼마나 큰 컨텍스트 윈도우가 필요합니까?',
            a: '일반적인 기준으로 컬럼 정의 하나당(타입과 주석 포함) 약 15-30 토큰을 예상하고 테이블 수를 곱한 뒤, 질문과 샘플 행을 위한 여유분을 더하세요. 이는 실측값이 아닌 대략적인 추정치이므로, 한도에 가깝다면 사용하는 모델의 토크나이저로 실제 스키마를 세어 보세요. 수십 개의 테이블이 있는 스키마의 경우, 다소 더 강력하지만 컨텍스트가 짧은 대안보다 컨텍스트 윈도우가 더 긴 모델을 우선하세요. 질문과 관련된 테이블만 전달하는 방법도 있습니다.',
          },
          {
            q: '로컬 모델이 데이터베이스에 직접 SQL을 실행하도록 허용해도 됩니까?',
            a: '권한이 제한된 읽기 전용 연결과 앞단의 쿼리 검증을 거친 경우에만 허용해야 합니다. 생성된 SQL은 자동으로 실행할 명령이 아니라 검토가 필요한 초안으로 취급하세요. 특히 데이터를 쓰거나 삭제하는 쿼리에서는 더욱 주의해야 합니다.',
          },
          {
            q: '범용 로컬 채팅 모델은 SQL에 전혀 쓸 수 없습니까?',
            a: '아닙니다. 단순한 단일 테이블 쿼리는 상당히 잘 처리할 수 있습니다. 다중 테이블 조인, 서브쿼리, 윈도우 함수처럼 구문 정확성이 더 중요한 영역에서 코딩 특화 모델과의 격차가 대체로 벌어집니다.',
          },
          {
            q: '로컬 LLM이 CSV 파일을 직접 분석할 수 있습니까?',
            a: '작은 파일만 가능합니다. 전체 테이블은 컨텍스트 창을 금방 넘어서고, 원본 행을 읽을 때 모델이 합계와 평균을 잘못 계산하기도 합니다. 대신 열 이름과 몇 개의 샘플 행을 주고, 답을 계산하는 pandas나 SQL 코드(예: SQLite 또는 DuckDB 기반)를 작성하게 하세요.',
          },
          {
            q: '데이터 분석에 가장 좋은 로컬 LLM은 SQL용과 다릅니까?',
            a: '대체로 같습니다. 둘 다 코드 생성 작업이므로 긴 컨텍스트 창을 가진 코딩 특화 모델이 출발점입니다. 생성된 코드의 출력을 작은 샘플에서 직접 계산한 결과와 비교하는 확인 단계를 추가하세요.',
          },
          {
            q: '로컬 LLM으로 데이터를 분석하면 클라우드 모델보다 더 안전합니까?',
            a: '모델과 생성된 코드가 모두 로컬에서 실행되는 한 데이터가 내 기기에 남아 있어 기밀 테이블에 도움이 됩니다. 다만 결과를 다루는 데 따르는 본인의 데이터 보호 의무가 사라지는 것은 아닙니다.',
          },
          {
            q: 'Text-to-SQL에 가장 좋은 로컬 LLM은 무엇입니까?',
            a: '모든 스키마와 데이터베이스 엔진에서 가장 좋은 모델은 없습니다. 컨텍스트까지 메모리에 들어가는 코딩 특화 모델 두세 개로 시작해 자신의 테이블에 같은 테스트 질문을 실행하고, 검증한 정답과 가장 자주 일치하는 모델을 선택하십시오.',
          },
          {
            q: 'LLM으로 로컬에서 데이터를 분석하려면 어떤 하드웨어가 필요합니까?',
            a: '모델 가중치와 컨텍스트가 모두 들어가야 하며, GPU의 VRAM이나 Mac의 통합 메모리에 올리는 것이 가장 좋습니다. 스키마가 클수록 더 긴 컨텍스트와 더 많은 메모리가 필요하므로, 모델 파일 크기만이 아니라 실제로 가장 큰 프롬프트를 기준으로 하드웨어를 고르십시오.',
          },
        ],
      },
    },
  },
}
