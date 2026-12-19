
## 2026-12-18 (vs HEAD)
- AI Notebook review: free, open-source NotebookLM alternative for Mac and Windows with cited answers and local AI via Ollama. Not hands-on tested.
- AI Notebook review: open-source NotebookLM alternative for Mac and Windows with a local AI option. Price, privacy paths, limits and alternatives.
- **AI Notebook is a free, MIT-licensed Mac and Windows notebook that answers questions about your documents with citations; with Ollama, the README says, no AI calls leave your device.** It is an early one-developer project, not hands-on tested here.
- AI Notebook is a free, open-source desktop app that, per its README, answers questions over your own documents with citations and can run its AI models on your own computer through Ollama.
- English and Czech, per the README
- **Folder chat and context preview (0.15.0).** A folder can be added once and rescanned; chat can be limited to chosen folders, source sets or files, and a preview shows what the model will receive before you send.
- **More file types (0.15.0).** The release notes add Outlook .msg and .eml e-mail and macro-enabled .xlsm, .docm and .pptm files; macros are never read or run.
- **Languages.** Local detection covers Czech, Slovak, English and German. The 0.15.0 notes keep nomic-embed-text as the default embedding model and say the multilingual embedding benchmark has not been run yet, so test retrieval in your own language.
- Anthropic and OpenAI are available for chat, and OpenAI also for embeddings; those calls leave your device. The README lists the other outbound calls: web pages you add by URL, an optional once-a-day update check against api.github.com, and optional web search. For Windows the README lists Ollama as
- Setup needs the internet too: Ollama and its models are downloaded once (about 5 GB for the default pair), and the Windows installer adds Microsoft’s WebView2 runtime if it is missing. According to the source code, the optional web search sends your query to DuckDuckGo’s Instant Answer API.
- The maker’s website also states that no account is required.
- AI Notebook’s README says it was inspired by Open Notebook, which is not listed in the directory.
- No longer downloadable from official channels
- [SurfSense](/power-local-llm/surfsense-review)
- Windows, Apple Silicon Mac, Linux
- Free app, Apache 2.0; own web plugins paid
- Also produces slides, reports and podcasts
- [Open Notebook](https://github.com/lfnovo/open-notebook)
- Self-hosted, usually with Docker
- Research notebook in the browser
- Podcast generation; more setup
- **Anyone unwilling to run a local model server.** Without Ollama or another local OpenAI-compatible server, answers come from a remote provider you configure.
- How does it differ from Google NotebookLM (now Gemini Notebook)?
- Google renamed NotebookLM to Gemini Notebook on 16 July 2026; it remains a hosted Google service. AI Notebook’s README presents itself as a free, offline-capable desktop alternative that works with your own models. PromptQuorum did not compare features.
- Does AI Notebook create audio overviews or podcasts?
- Neither the README’s feature list nor the 0.15.0 release notes mention one. SurfSense and Open Notebook list podcast generation.
- Does a citation prove that an answer is correct?
- No. It shows which passage the app used; open it and check that it really supports the sentence. PromptQuorum did not test citation accuracy.
- [Google: NotebookLM → Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) — announcement of the new name, 16 July 2026.
- [Open Notebook](https://github.com/lfnovo/open-notebook) — README and MIT license of the project that inspired AI Notebook.
- [WebSearch.swift](https://github.com/lukoplt/AI-notebook/blob/main/Sources/AINotebookCore/Providers/WebSearch.swift) — the optional web search and the service it calls.
- [Hyperlink (Nexa AI) Review](/power-local-llm/hyperlink-nexa-review) — on-device file search that is no longer downloadable.
- [SurfSense Review](/power-local-llm/surfsense-review) — an open-source desktop research agent for your own files.
- AI Notebook Rezension: freie NotebookLM-Alternative für Mac und Windows mit Quellenangaben und lokaler KI über Ollama. Nicht selbst getestet.
- AI Notebook Rezension: Open-Source-Alternative zu NotebookLM für Mac und Windows mit lokaler KI als Option. Preis, Datenwege, Grenzen und Alternativen.
- **AI Notebook ist ein kostenloses, MIT-lizenziertes Notizbuch für Mac und Windows, das Fragen zu Ihren Dokumenten mit Quellenangaben beantwortet; mit Ollama verlassen laut README keine KI-Aufrufe Ihr Gerät.** Ein frühes Ein-Personen-Projekt, hier nicht selbst getestet.
- AI Notebook ist eine kostenlose Open-Source-Desktop-App, die laut README Fragen zu Ihren eigenen Dokumenten mit Quellenangaben beantwortet und ihre KI-Modelle über Ollama auf Ihrem eigenen Rechner ausführen kann.
- Laut README Englisch und Tschechisch
- **Ordner-Chat und Kontextvorschau (0.15.0).** Ein Ordner wird einmal hinzugefügt und lässt sich neu einlesen; der Chat kann auf ausgewählte Ordner, Quellensets oder Dateien begrenzt werden, und eine Vorschau zeigt vor dem Senden, was das Modell erhält.
- **Weitere Dateitypen (0.15.0).** Die Release-Hinweise ergänzen Outlook-E-Mails (.msg, .eml) und Dateien mit Makros (.xlsm, .docm, .pptm); Makros werden nie gelesen oder ausgeführt.
- **Sprachen.** Die lokale Spracherkennung umfasst Tschechisch, Slowakisch, Englisch und Deutsch. Laut den Hinweisen zu 0.15.0 bleibt nomic-embed-text das Standard-Embedding-Modell, und der mehrsprachige Embedding-Benchmark wurde noch nicht durchgeführt; prüfen Sie die Trefferqualität daher in Ihrer S
- Anthropic und OpenAI stehen für den Chat zur Verfügung, OpenAI auch für Embeddings; diese Aufrufe verlassen Ihr Gerät. Das README nennt die übrigen ausgehenden Aufrufe: per URL hinzugefügte Webseiten, eine optionale tägliche Update-Prüfung bei api.github.com und die optionale Websuche. Für Windows n
- Auch die Einrichtung braucht Internet: Ollama und seine Modelle werden einmal heruntergeladen (etwa 5 GB für das Standardpaar), und das Windows-Installationsprogramm ergänzt bei Bedarf Microsofts WebView2-Laufzeit. Laut Quellcode sendet die optionale Websuche Ihre Anfrage an die Instant Answer API v
- Laut Website des Herstellers ist außerdem kein Konto erforderlich.
- Laut README wurde AI Notebook von Open Notebook angeregt, das nicht im Verzeichnis steht.
- Nicht mehr über offizielle Kanäle herunterladbar
- [SurfSense](/de/power-local-llm/surfsense-review)
- Windows, Mac mit Apple Silicon, Linux
- Kostenlose App, Apache 2.0; eigene Web-Plugins kostenpflichtig
- Erstellt auch Folien, Berichte und Podcasts
- [Open Notebook](https://github.com/lfnovo/open-notebook)
- Selbst gehostet, meist mit Docker
- Recherche-Notizbuch im Browser
- Podcast-Erzeugung; mehr Einrichtung
- **Wer keinen lokalen Modellserver betreiben möchte.** Ohne Ollama oder einen anderen lokalen OpenAI-kompatiblen Server stammen Antworten von einem entfernten Anbieter, den Sie konfigurieren.
- Wie unterscheidet es sich von Google NotebookLM (jetzt Gemini Notebook)?
- Seit dem 16. Juli 2026 heißt NotebookLM bei Google Gemini Notebook; es bleibt ein gehosteter Google-Dienst. Das README stellt AI Notebook als kostenlose, offlinefähige Desktop-Alternative vor, die mit Ihren eigenen Modellen arbeitet. PromptQuorum hat die Funktionen nicht verglichen.
- Erstellt AI Notebook Audio-Zusammenfassungen oder Podcasts?
- Weder die Funktionsliste im README noch die Release-Hinweise zu 0.15.0 nennen so etwas. SurfSense und Open Notebook führen die Podcast-Erzeugung auf.
- Beweist eine Quellenangabe, dass die Antwort stimmt?
- Nein. Sie zeigt, welche Textstelle die App genutzt hat; öffnen Sie sie und prüfen Sie, ob sie den Satz wirklich stützt. PromptQuorum hat die Genauigkeit der Quellenangaben nicht getestet.
- [Google: NotebookLM → Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) — Ankündigung des neuen Namens vom 16. Juli 2026.
- [Open Notebook](https://github.com/lfnovo/open-notebook) — README und MIT-Lizenz des Projekts, das AI Notebook angeregt hat.
- [WebSearch.swift](https://github.com/lukoplt/AI-notebook/blob/main/Sources/AINotebookCore/Providers/WebSearch.swift) — die optionale Websuche und der aufgerufene Dienst.
- [Hyperlink (Nexa AI) Rezension](/de/power-local-llm/hyperlink-nexa-review) — Dateisuche auf dem Gerät, die nicht mehr herunterladbar ist.
- [SurfSense Rezension](/de/power-local-llm/surfsense-review) — ein quelloffener Desktop-Rechercheagent für eigene Dateien.
- Test d’AI Notebook : alternative libre à NotebookLM pour Mac et Windows, réponses avec citations et IA locale via Ollama. Non testé en pratique.
- Test d’AI Notebook : alternative libre à NotebookLM pour Mac et Windows avec option d’IA locale. Prix, flux de données, limites et alternatives.
- **AI Notebook est un carnet gratuit sous licence MIT pour Mac et Windows qui répond à vos questions sur vos documents avec des citations ; avec Ollama, selon le README, aucun appel d’IA ne quitte votre appareil.** Un projet précoce d’un seul développeur, non testé ici.
- AI Notebook est une application de bureau libre et gratuite qui, selon son README, répond à des questions sur vos propres documents avec des citations et peut exécuter ses modèles d’IA sur votre ordinateur avec Ollama.
- Anglais et tchèque, selon le README
- **Chat par dossiers et aperçu du contexte (0.15.0).** Un dossier s’ajoute une fois et peut être réanalysé ; le chat peut se limiter à des dossiers, ensembles de sources ou fichiers choisis, et un aperçu montre avant l’envoi ce que le modèle recevra.
- **Plus de types de fichiers (0.15.0).** Les notes de version ajoutent les e-mails Outlook .msg et .eml et les fichiers avec macros .xlsm, .docm et .pptm ; les macros ne sont jamais lues ni exécutées.
- **Langues.** La détection locale couvre le tchèque, le slovaque, l’anglais et l’allemand. Les notes de la 0.15.0 conservent nomic-embed-text comme modèle d’embeddings par défaut et indiquent que le banc d’essai multilingue n’a pas encore été exécuté : vérifiez la recherche dans votre langue.
- Anthropic et OpenAI sont disponibles pour le chat, et OpenAI aussi pour les embeddings ; ces appels quittent votre appareil. Le README liste les autres appels sortants : les pages web ajoutées par URL, une vérification de mise à jour facultative une fois par jour auprès d’api.github.com, et la reche
- L’installation demande aussi Internet : Ollama et ses modèles se téléchargent une fois (environ 5 Go pour le couple par défaut), et l’installateur Windows ajoute au besoin le composant WebView2 de Microsoft. D’après le code source, la recherche web facultative envoie votre requête à l’API Instant An
- Le site de l’éditeur indique aussi qu’aucun compte n’est nécessaire.
- Le README d’AI Notebook indique qu’il s’inspire d’Open Notebook, absent du répertoire.
- N’est plus téléchargeable par les canaux officiels
- [SurfSense](/fr/power-local-llm/surfsense-review)
- Windows, Mac Apple Silicon, Linux
- Application gratuite, Apache 2.0 ; ses plugins web sont payants
- Agent de recherche de bureau
- Produit aussi diapositives, rapports et podcasts
- [Open Notebook](https://github.com/lfnovo/open-notebook)
- Auto-hébergé, généralement avec Docker
- Carnet de recherche dans le navigateur
- Génération de podcasts ; installation plus lourde
- **Ceux qui ne veulent pas faire tourner un serveur de modèles local.** Sans Ollama ni autre serveur local compatible OpenAI, les réponses viennent d’un fournisseur distant que vous configurez.
- En quoi diffère-t-il de Google NotebookLM (devenu Gemini Notebook) ?
- Google a renommé NotebookLM en Gemini Notebook le 16 juillet 2026 ; cela reste un service hébergé par Google. Le README présente AI Notebook comme une alternative de bureau gratuite, utilisable hors ligne avec vos propres modèles. PromptQuorum n’a pas comparé les fonctions.
- AI Notebook crée-t-il des résumés audio ou des podcasts ?
- Ni la liste des fonctions du README ni les notes de la version 0.15.0 n’en mentionnent. SurfSense et Open Notebook annoncent la génération de podcasts.
- Une citation prouve-t-elle qu’une réponse est juste ?
- Non. Elle montre le passage utilisé par l’application ; ouvrez-le et vérifiez qu’il soutient bien la phrase. PromptQuorum n’a pas testé l’exactitude des citations.
- [Google: NotebookLM → Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) — annonce du nouveau nom, 16 juillet 2026.
- [Open Notebook](https://github.com/lfnovo/open-notebook) — README et licence MIT du projet qui a inspiré AI Notebook.
- [WebSearch.swift](https://github.com/lukoplt/AI-notebook/blob/main/Sources/AINotebookCore/Providers/WebSearch.swift) — la recherche web facultative et le service appelé.
- [Test de Hyperlink (Nexa AI)](/fr/power-local-llm/hyperlink-nexa-review) — recherche de fichiers sur l’appareil, qui n’est plus téléchargeable.
- [Test de SurfSense](/fr/power-local-llm/surfsense-review) — un agent de recherche libre pour vos propres fichiers.
- Reseña de AI Notebook: alternativa abierta a NotebookLM para Mac y Windows con respuestas citadas e IA local mediante Ollama. Sin probar en práctica.
- Reseña de AI Notebook: alternativa abierta a NotebookLM para Mac y Windows con opción de IA local. Precio, flujos de datos, límites y alternativas.
- **AI Notebook es un cuaderno gratuito con licencia MIT para Mac y Windows que responde preguntas sobre tus documentos con citas; con Ollama, según el README, ninguna llamada de IA sale de tu dispositivo.** Es un proyecto temprano de una persona, sin probar aquí.
- AI Notebook es una app de escritorio gratuita y de código abierto que, según su README, responde preguntas sobre tus propios documentos con citas y puede ejecutar sus modelos de IA en tu propio equipo con Ollama.
- Inglés y checo, según el README
- **Chat por carpetas y vista previa del contexto (0.15.0).** Una carpeta se añade una vez y se puede volver a analizar; el chat puede limitarse a carpetas, conjuntos de fuentes o archivos elegidos, y una vista previa muestra antes de enviar lo que recibirá el modelo.
- **Más tipos de archivo (0.15.0).** Las notas de versión añaden correos de Outlook .msg y .eml y archivos con macros .xlsm, .docm y .pptm; las macros nunca se leen ni se ejecutan.
- **Idiomas.** La detección local cubre checo, eslovaco, inglés y alemán. Las notas de la 0.15.0 mantienen nomic-embed-text como modelo de embeddings por defecto y dicen que la evaluación multilingüe aún no se ha ejecutado, así que comprueba la recuperación en tu idioma.
- Anthropic y OpenAI están disponibles para el chat, y OpenAI también para los embeddings; esas llamadas salen de tu dispositivo. El README enumera las demás llamadas salientes: páginas web que añades por URL, una comprobación de actualizaciones opcional una vez al día en api.github.com y la búsqueda 
- La instalación también necesita internet: Ollama y sus modelos se descargan una vez (unos 5 GB el par por defecto) y el instalador de Windows añade el componente WebView2 de Microsoft si falta. Según el código fuente, la búsqueda web opcional envía tu consulta a la API Instant Answer de DuckDuckGo.
- El sitio web del autor indica además que no se necesita cuenta.
- El README de AI Notebook dice que se inspiró en Open Notebook, que no figura en el directorio.
- Ya no se puede descargar por canales oficiales
- [SurfSense](/es/power-local-llm/surfsense-review)
- Windows, Mac con Apple Silicon, Linux
- App gratuita, Apache 2.0; sus plugins web son de pago
- Agente de investigación de escritorio
- También crea diapositivas, informes y pódcast
- [Open Notebook](https://github.com/lfnovo/open-notebook)
- Autoalojado, normalmente con Docker
- Cuaderno de investigación en el navegador
- Genera pódcast; más configuración
- **Quien no quiera ejecutar un servidor de modelos local.** Sin Ollama u otro servidor local compatible con OpenAI, las respuestas vienen de un proveedor remoto que tú configuras.
- ¿En qué se diferencia de Google NotebookLM (ahora Gemini Notebook)?
- Google cambió el nombre de NotebookLM a Gemini Notebook el 16 de julio de 2026; sigue siendo un servicio alojado por Google. El README presenta AI Notebook como una alternativa de escritorio gratuita que puede funcionar sin conexión con tus propios modelos. PromptQuorum no comparó las funciones.
- ¿AI Notebook crea resúmenes de audio o pódcast?
- Ni la lista de funciones del README ni las notas de la versión 0.15.0 lo mencionan. SurfSense y Open Notebook anuncian la generación de pódcast.
- ¿Una cita demuestra que la respuesta es correcta?
- No. Muestra qué pasaje usó la app; ábrelo y comprueba que de verdad respalda la frase. PromptQuorum no probó la precisión de las citas.
- [Google: NotebookLM → Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) — anuncio del nuevo nombre, 16 de julio de 2026.
- [Open Notebook](https://github.com/lfnovo/open-notebook) — README y licencia MIT del proyecto que inspiró AI Notebook.
- [WebSearch.swift](https://github.com/lukoplt/AI-notebook/blob/main/Sources/AINotebookCore/Providers/WebSearch.swift) — la búsqueda web opcional y el servicio al que llama.
- [Reseña de Hyperlink (Nexa AI)](/es/power-local-llm/hyperlink-nexa-review) — búsqueda de archivos en el dispositivo que ya no se puede descargar.
- [Reseña de SurfSense](/es/power-local-llm/surfsense-review) — un agente de investigación de código abierto para tus propios archivos.
- Análise do AI Notebook: alternativa aberta ao NotebookLM para Mac e Windows, com respostas citadas e IA local via Ollama. Não testado na prática.
- Análise do AI Notebook: alternativa aberta ao NotebookLM para Mac e Windows com opção de IA local. Preço, fluxos de dados, limites e alternativas.
- **O AI Notebook é um caderno gratuito com licença MIT para Mac e Windows que responde a perguntas sobre seus documentos com citações; com o Ollama, segundo o README, nenhuma chamada de IA sai do seu dispositivo.** É um projeto inicial de uma pessoa, não testado aqui.
- O AI Notebook é um app de desktop gratuito e de código aberto que, segundo o README, responde a perguntas sobre os seus próprios documentos com citações e pode rodar os modelos de IA no seu próprio computador com o Ollama.
- Inglês e tcheco, segundo o README
- **Chat por pastas e prévia do contexto (0.15.0).** Uma pasta é adicionada uma vez e pode ser verificada de novo; o chat pode se limitar a pastas, conjuntos de fontes ou arquivos escolhidos, e uma prévia mostra antes do envio o que o modelo vai receber.
- **Mais tipos de arquivo (0.15.0).** As notas de versão acrescentam e-mails do Outlook .msg e .eml e arquivos com macros .xlsm, .docm e .pptm; as macros nunca são lidas nem executadas.
- **Idiomas.** A detecção local cobre tcheco, eslovaco, inglês e alemão. As notas da 0.15.0 mantêm o nomic-embed-text como modelo de embeddings padrão e dizem que o benchmark multilíngue ainda não foi executado; teste a busca no seu idioma.
- A Anthropic e a OpenAI estão disponíveis para o chat, e a OpenAI também para embeddings; essas chamadas saem do seu dispositivo. O README lista as demais chamadas de saída: páginas da web adicionadas por URL, uma verificação de atualização opcional uma vez por dia em api.github.com e a busca na web 
- A instalação também precisa de internet: o Ollama e os modelos são baixados uma vez (cerca de 5 GB o par padrão), e o instalador do Windows adiciona o componente WebView2 da Microsoft se ele faltar. Segundo o código-fonte, a busca na web opcional envia sua consulta à API Instant Answer do DuckDuckGo
- O site do autor também informa que não é preciso ter conta.
- O README do AI Notebook diz que ele foi inspirado no Open Notebook, que não está no diretório.
- Não pode mais ser baixado pelos canais oficiais
- [SurfSense](/pt/power-local-llm/surfsense-review)
- Windows, Mac com Apple Silicon, Linux
- App gratuito, Apache 2.0; plugins web próprios são pagos
- Agente de pesquisa de desktop
- Também cria slides, relatórios e podcasts
- [Open Notebook](https://github.com/lfnovo/open-notebook)
- Auto-hospedado, em geral com Docker
- Caderno de pesquisa no navegador
- Gera podcasts; mais configuração
- **Quem não quer rodar um servidor de modelos local.** Sem o Ollama ou outro servidor local compatível com a OpenAI, as respostas vêm de um provedor remoto que você configura.
- Como ele difere do Google NotebookLM (agora Gemini Notebook)?
- O Google renomeou o NotebookLM para Gemini Notebook em 16 de julho de 2026; continua sendo um serviço hospedado pelo Google. O README apresenta o AI Notebook como uma alternativa de desktop gratuita, capaz de funcionar offline com os seus próprios modelos. A PromptQuorum não comparou os recursos.
- O AI Notebook cria resumos em áudio ou podcasts?
- Nem a lista de recursos do README nem as notas da versão 0.15.0 mencionam isso. SurfSense e Open Notebook anunciam geração de podcasts.
- Uma citação prova que a resposta está certa?
- Não. Ela mostra qual trecho o app usou; abra-o e confira se ele realmente sustenta a frase. A PromptQuorum não testou a precisão das citações.
- [Google: NotebookLM → Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) — anúncio do novo nome, 16 de julho de 2026.
- [Open Notebook](https://github.com/lfnovo/open-notebook) — README e licença MIT do projeto que inspirou o AI Notebook.
- [WebSearch.swift](https://github.com/lukoplt/AI-notebook/blob/main/Sources/AINotebookCore/Providers/WebSearch.swift) — a busca na web opcional e o serviço chamado.
- [Análise do Hyperlink (Nexa AI)](/pt/power-local-llm/hyperlink-nexa-review) — busca de arquivos no dispositivo que não pode mais ser baixada.
- [Análise do SurfSense](/pt/power-local-llm/surfsense-review) — um agente de pesquisa de código aberto para os seus arquivos.
- AI Notebookレビュー：Mac・Windows向けの無料NotebookLM代替。引用つき回答とOllamaによるローカルAIに対応。実機テストは未実施です。
- AI Notebookのレビュー。MacとWindows向けNotebookLM代替のオープンソース。ローカルAIの選択肢、価格、データの流れ、制限、代替ツール。
- **AI Notebookは、自分の文書への質問に引用つきで答えるMac・Windows向けの無料ノートブック（MIT）で、READMEによればOllama利用時はAI呼び出しがデバイス外に出ません。** 開発者1人の初期プロジェクトで、実機テストはしていません。
- AI Notebookは、READMEによれば、自分の文書への質問に引用つきで答え、Ollamaを使えばAIモデルを自分のPC上で動かせる無料のオープンソースのデスクトップアプリです。
- **フォルダーチャットとコンテキストのプレビュー（0.15.0）。** フォルダーは一度追加すれば再スキャンできます。チャットの対象を選んだフォルダー、ソースのセット、ファイルに絞れ、送信前にモデルが受け取る内容をプレビューできます。
- **対応ファイルの追加（0.15.0）。** リリースノートでは、Outlookの.msg・.emlメールと、マクロ有効の.xlsm・.docm・.pptmが追加されています。マクロは読み込みも実行もされません。
- **言語。** ローカルの言語判定はチェコ語、スロバキア語、英語、ドイツ語に対応します。0.15.0のノートによると、既定の埋め込みモデルはnomic-embed-textのままで、多言語の埋め込みベンチマークはまだ実施されていないため、日本語の検索精度は自分で確かめてください。
- AnthropicとOpenAIはチャットに使え、OpenAIは埋め込みにも使えます。これらの呼び出しはデバイスの外に出ます。READMEは他の外部通信も挙げています：URLで追加したWebページ、api.github.comへの任意の1日1回の更新確認、任意のWeb検索です。READMEはWindowsのローカルAIの要件としてOllamaを挙げていますが、プロバイダー表にはLM StudioなどのOpenAI互換サーバーも記載されています。
- 導入時にもインターネットが必要です。Ollamaとモデルは最初に一度ダウンロードし（既定の2モデルで約5 GB）、Windowsのインストーラーは必要に応じてMicrosoftのWebView2ランタイムを追加します。ソースコードによれば、任意のWeb検索は入力した検索語をDuckDuckGoのInstant Answer APIに送ります。
- 開発者のサイトには、アカウントは不要とも書かれています。
- AI NotebookのREADMEは、Open Notebookに着想を得たと記しています。Open Notebookはこのディレクトリには掲載されていません。
- 公式の配布元からはダウンロードできなくなっています
- [SurfSense](/ja/power-local-llm/surfsense-review)
- Windows、Apple Silicon搭載Mac、Linux
- アプリは無料、Apache 2.0。独自のWebプラグインは有料
- [Open Notebook](https://github.com/lfnovo/open-notebook)
- **ローカルのモデルサーバーを動かしたくない人。** Ollamaなどのローカルな OpenAI互換サーバーがなければ、回答は自分で設定したリモートのプロバイダーから返ります。
- Google NotebookLM（現Gemini Notebook）との違いは何ですか？
- Googleは2026年7月16日にNotebookLMをGemini Notebookに改称しました。引き続きGoogleがホストするサービスです。READMEはAI Notebookを、自分のモデルを使いオフラインでも動かせる無料のデスクトップ版の代替として紹介しています。PromptQuorumは機能を比較していません。
- AI Notebookは音声の概要やポッドキャストを作れますか？
- READMEの機能一覧にも0.15.0のリリースノートにも記載はありません。SurfSenseとOpen Notebookはポッドキャスト生成を掲げています。
- いいえ。引用はアプリが使った箇所を示すだけです。開いて、その文を本当に裏づけているか確認してください。PromptQuorumは引用の正確さをテストしていません。
- [Google: NotebookLM → Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) — 2026年7月16日の名称変更の発表。
- [Open Notebook](https://github.com/lfnovo/open-notebook) — AI Notebookの着想元プロジェクトのREADMEとMITライセンス。
- [WebSearch.swift](https://github.com/lukoplt/AI-notebook/blob/main/Sources/AINotebookCore/Providers/WebSearch.swift) — 任意のWeb検索と呼び出し先のサービス。
- [Hyperlink (Nexa AI)レビュー](/ja/power-local-llm/hyperlink-nexa-review) — 現在はダウンロードできない、端末内のファイル検索。
- [SurfSenseレビュー](/ja/power-local-llm/surfsense-review) — 自分のファイルを扱うオープンソースのデスクトップ調査エージェント。
- AI Notebook评测：面向Mac和Windows的免费开源NotebookLM替代品，回答附带引用，可借助Ollama运行本地AI。本站未做实际测试。
- AI Notebook评测：适用于Mac和Windows的开源NotebookLM替代，提供本地AI选项。价格、数据路径、局限与替代方案。
- **AI Notebook是一款面向Mac和Windows的免费笔记本应用（MIT许可证），带引用地回答关于你文档的问题；据README，使用Ollama时AI调用不会离开设备。** 它是一人开发的早期项目，本站未做实际测试。
- 据README，AI Notebook是一款免费开源的桌面应用，带引用地回答关于你自己文档的问题，并可通过Ollama在你自己的电脑上运行AI模型。
- **文件夹对话与上下文预览（0.15.0）。** 文件夹添加一次即可重新扫描；对话可限定在选定的文件夹、来源集或文件内，发送前还能预览模型将收到的内容。
- **更多文件类型（0.15.0）。** 发布说明新增Outlook的.msg和.eml邮件，以及启用宏的.xlsm、.docm和.pptm文件；宏从不会被读取或运行。
- **语言。** 本地语言识别支持捷克语、斯洛伐克语、英语和德语。0.15.0说明中默认嵌入模型仍是nomic-embed-text，多语言嵌入基准测试尚未运行，因此请自行检验中文检索效果。
- Anthropic和OpenAI可用于对话，OpenAI还可用于嵌入；这些调用会离开你的设备。README列出了其他对外调用：按URL添加的网页、对api.github.com的可选每日更新检查，以及可选的网页搜索。README把Ollama列为Windows上本地AI的要求，不过其提供商表格也列出了LM Studio等兼容OpenAI的服务器。
- 安装阶段也需要联网：Ollama及其模型需下载一次（默认两个模型约5 GB），Windows安装程序会在缺少时添加微软的WebView2运行时。根据源代码，可选的网页搜索会把你的查询发送到DuckDuckGo的Instant Answer API。
- AI Notebook的README称其灵感来自Open Notebook，该项目未收录在本目录中。
- [SurfSense](/zh/power-local-llm/surfsense-review)
- [Open Notebook](https://github.com/lfnovo/open-notebook)
- **不愿运行本地模型服务器的人。** 没有Ollama或其他本地的兼容OpenAI服务器时，回答来自你配置的远程提供商。
- 它与Google NotebookLM（现名Gemini Notebook）有何不同？
- Google于2026年7月16日把NotebookLM更名为Gemini Notebook，它仍是由Google托管的服务。README将AI Notebook描述为免费、可离线使用、搭配自有模型的桌面替代品。PromptQuorum没有对比功能。
- README的功能列表和0.15.0发布说明均未提及。SurfSense和Open Notebook标明支持生成播客。
- 不是。引用只显示应用使用了哪段原文；请打开核对它是否真的支持那句话。PromptQuorum没有测试引用的准确性。
- [Google: NotebookLM → Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) — 2026年7月16日发布的更名公告。
- [Open Notebook](https://github.com/lfnovo/open-notebook) — AI Notebook灵感来源项目的README和MIT许可证。
- [WebSearch.swift](https://github.com/lukoplt/AI-notebook/blob/main/Sources/AINotebookCore/Providers/WebSearch.swift) — 可选网页搜索及其调用的服务。
- [Hyperlink (Nexa AI)评测](/zh/power-local-llm/hyperlink-nexa-review) — 设备端文件搜索工具，现已无法下载。
- [SurfSense评测](/zh/power-local-llm/surfsense-review) — 处理个人文件的开源桌面研究智能体。
- AI Notebook 리뷰: Mac·Windows용 무료 NotebookLM 대안. 인용이 붙는 답변과 Ollama 로컬 AI를 지원합니다. 직접 테스트하지 않았습니다.
- AI Notebook 리뷰: Mac·Windows용 오픈소스 NotebookLM 대안, 로컬 AI 선택지. 가격, 데이터 경로, 한계, 대안.
- **AI Notebook은 내 문서에 대한 질문에 인용과 함께 답하는 Mac·Windows용 무료 노트북 앱(MIT)이며, README에 따르면 Ollama를 쓰면 AI 호출이 기기 밖으로 나가지 않습니다.** 개발자 한 명의 초기 프로젝트이며 직접 테스트하지 않았습니다.
- AI Notebook은 README에 따르면 내 문서에 대한 질문에 인용과 함께 답하고 Ollama를 통해 AI 모델을 내 컴퓨터에서 실행할 수 있는 무료 오픈소스 데스크톱 앱입니다.
- **폴더 채팅과 컨텍스트 미리보기(0.15.0).** 폴더는 한 번 추가하면 다시 검사할 수 있습니다. 채팅 범위를 선택한 폴더, 소스 묶음, 파일로 좁힐 수 있고, 보내기 전에 모델이 받을 내용을 미리 볼 수 있습니다.
- **지원 파일 추가(0.15.0).** 릴리스 노트에는 Outlook .msg·.eml 메일과 매크로 사용 .xlsm, .docm, .pptm 파일이 추가되었습니다. 매크로는 읽거나 실행하지 않습니다.
- **언어.** 로컬 언어 감지는 체코어, 슬로바키아어, 영어, 독일어를 지원합니다. 0.15.0 노트에 따르면 기본 임베딩 모델은 그대로 nomic-embed-text이며 다국어 임베딩 벤치마크는 아직 실행되지 않았으므로, 한국어 검색 품질은 직접 확인하세요.
- Anthropic과 OpenAI는 채팅에 쓸 수 있고 OpenAI는 임베딩에도 쓸 수 있으며, 이 호출은 기기 밖으로 나갑니다. README는 그 밖의 외부 호출도 나열합니다: URL로 추가한 웹 페이지, api.github.com에 대한 선택형 하루 한 번 업데이트 확인, 선택형 웹 검색입니다. README는 Windows의 로컬 AI 요구 사항으로 Ollama를 들지만, 제공자 표에는 LM Studio 같은 OpenAI 호환 서버도 나옵니다.
- 설치 과정에도 인터넷이 필요합니다. Ollama와 모델은 한 번 내려받아야 하며(기본 두 모델 약 5 GB), Windows 설치 프로그램은 없을 경우 Microsoft WebView2 런타임을 추가합니다. 소스 코드에 따르면 선택형 웹 검색은 검색어를 DuckDuckGo의 Instant Answer API로 보냅니다.
- 개발자 웹사이트는 계정이 필요 없다고도 밝힙니다.
- AI Notebook의 README는 Open Notebook에서 영감을 받았다고 밝힙니다. Open Notebook은 디렉터리에 없습니다.
- [SurfSense](/ko/power-local-llm/surfsense-review)
- Windows, Apple Silicon Mac, Linux
- 앱 무료, Apache 2.0; 자체 웹 플러그인은 유료
- [Open Notebook](https://github.com/lfnovo/open-notebook)
- **로컬 모델 서버를 실행하고 싶지 않은 사용자.** Ollama 같은 로컬 OpenAI 호환 서버가 없으면 답변은 직접 설정한 원격 제공자에게서 옵니다.
- Google NotebookLM(현 Gemini Notebook)과 무엇이 다른가요?
- Google은 2026년 7월 16일 NotebookLM의 이름을 Gemini Notebook으로 바꿨으며, 여전히 Google이 호스팅하는 서비스입니다. README는 AI Notebook을 내 모델로 오프라인에서도 쓸 수 있는 무료 데스크톱 대안으로 소개합니다. PromptQuorum은 기능을 비교하지 않았습니다.
- AI Notebook은 오디오 개요나 팟캐스트를 만드나요?
- README의 기능 목록과 0.15.0 릴리스 노트에는 그런 언급이 없습니다. SurfSense와 Open Notebook은 팟캐스트 생성을 내세웁니다.
- 아닙니다. 인용은 앱이 어떤 구절을 사용했는지 보여줄 뿐입니다. 열어서 그 문장을 실제로 뒷받침하는지 확인하세요. PromptQuorum은 인용 정확도를 테스트하지 않았습니다.
- [Google: NotebookLM → Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) — 2026년 7월 16일 이름 변경 발표.
- [Open Notebook](https://github.com/lfnovo/open-notebook) — AI Notebook에 영감을 준 프로젝트의 README와 MIT 라이선스.
- [WebSearch.swift](https://github.com/lukoplt/AI-notebook/blob/main/Sources/AINotebookCore/Providers/WebSearch.swift) — 선택형 웹 검색과 호출하는 서비스.
- [Hyperlink (Nexa AI) 리뷰](/ko/power-local-llm/hyperlink-nexa-review) — 지금은 내려받을 수 없는 온디바이스 파일 검색 도구.
- [SurfSense 리뷰](/ko/power-local-llm/surfsense-review) — 내 파일을 다루는 오픈소스 데스크톱 리서치 에이전트.
- مراجعة AI Notebook: بديل مفتوح المصدر لـ NotebookLM على Mac وWindows بإجابات موثّقة وذكاء اصطناعي محلي عبر Ollama. لم يُختبر عمليًا.
- مراجعة AI Notebook: بديل مفتوح المصدر لـ NotebookLM على Mac وWindows مع خيار ذكاء اصطناعي محلي. السعر ومسارات البيانات والقيود والبدائل.
- دفتر ملاحظات بذكاء اصطناعي محلي
- **AI Notebook دفتر مجاني بترخيص MIT لأجهزة Mac وWindows يجيب عن أسئلة مستنداتك مع استشهادات، وبحسب README لا تغادر استدعاءات الذكاء الاصطناعي جهازك عند استخدام Ollama.** مشروع مبكر لمطوّر واحد، ولم نختبره عمليًا.
- AI Notebook تطبيق سطح مكتب مجاني ومفتوح المصدر يجيب، بحسب README، عن الأسئلة حول مستنداتك الخاصة مع استشهادات، ويمكنه تشغيل نماذج الذكاء الاصطناعي على حاسوبك عبر Ollama.
- الإنجليزية والتشيكية بحسب README
- **الدردشة مع المجلدات ومعاينة السياق (0.15.0).** يُضاف المجلد مرة واحدة ويمكن إعادة فحصه، ويمكن حصر الدردشة في مجلدات أو مجموعات مصادر أو ملفات مختارة، وتُظهر معاينة قبل الإرسال ما سيتلقاه النموذج.
- **أنواع ملفات إضافية (0.15.0).** تضيف ملاحظات الإصدار رسائل Outlook بصيغتي .msg و.eml وملفات .xlsm و.docm و.pptm المزوّدة بوحدات ماكرو؛ ولا تُقرأ وحدات الماكرو ولا تُشغَّل أبدًا.
- **اللغات.** يغطي التعرف المحلي على اللغة التشيكية والسلوفاكية والإنجليزية والألمانية. وتُبقي ملاحظات الإصدار 0.15.0 النموذج nomic-embed-text نموذج التضمين الافتراضي وتذكر أن اختبار التضمين متعدد اللغات لم يُجرَ بعد، لذا تحقّق من جودة الاسترجاع بالعربية بنفسك.
- تتوفر Anthropic وOpenAI للدردشة، وOpenAI للتضمينات أيضًا؛ وتغادر هذه الاستدعاءات جهازك. ويسرد README الاستدعاءات الصادرة الأخرى: صفحات الويب التي تضيفها بعنوان URL، وفحص تحديث اختياري مرة يوميًا لدى api.github.com، والبحث الاختياري على الويب. ويذكر README أن Ollama هو متطلب الذكاء الاصطناعي المحلي ع
- ويحتاج الإعداد إلى الإنترنت أيضًا: يُنزَّل Ollama ونماذجه مرة واحدة (نحو 5 غيغابايت للنموذجين الافتراضيين)، ويضيف مثبّت Windows بيئة WebView2 من Microsoft إن لم تكن موجودة. وبحسب الشيفرة المصدرية، يرسل البحث الاختياري على الويب استعلامك إلى واجهة Instant Answer التابعة لـ DuckDuckGo.
- ويذكر موقع المطوّر كذلك أنه لا حاجة إلى حساب.
- يذكر README أن AI Notebook استُلهم من Open Notebook، وهو غير مدرج في الدليل.
- لم يعد متاحًا للتنزيل من القنوات الرسمية
- [SurfSense](/ar/power-local-llm/surfsense-review)
- Windows وMac بمعالج Apple Silicon وLinux
- التطبيق مجاني، Apache 2.0؛ وإضافاته الخاصة للويب مدفوعة
- ينشئ أيضًا شرائح وتقارير وبودكاست
- [Open Notebook](https://github.com/lfnovo/open-notebook)
- استضافة ذاتية، عادةً عبر Docker
- توليد البودكاست؛ إعداد أكثر
- **من لا يرغب في تشغيل خادم نماذج محلي.** دون Ollama أو خادم محلي آخر متوافق مع OpenAI تأتي الإجابات من مزوّد بعيد تضبطه بنفسك.
- بماذا يختلف عن Google NotebookLM (الذي صار Gemini Notebook)؟
- غيّرت Google اسم NotebookLM إلى Gemini Notebook في 16 يوليو 2026، وما زال خدمة تستضيفها Google. ويقدّم README تطبيق AI Notebook بديلًا مجانيًا لسطح المكتب يمكنه العمل دون اتصال مع نماذجك الخاصة. لم تقارن PromptQuorum الميزات.
- هل ينشئ AI Notebook ملخصات صوتية أو بودكاست؟
- لا تذكر قائمة الميزات في README ولا ملاحظات الإصدار 0.15.0 شيئًا من ذلك. ويعلن SurfSense وOpen Notebook عن توليد البودكاست.
- هل يثبت الاستشهاد أن الإجابة صحيحة؟
- لا. إنه يبيّن المقطع الذي استخدمه التطبيق فقط؛ افتحه وتأكد أنه يدعم الجملة فعلًا. لم تختبر PromptQuorum دقة الاستشهادات.
- [Google: NotebookLM → Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) — إعلان الاسم الجديد في 16 يوليو 2026.
- [Open Notebook](https://github.com/lfnovo/open-notebook) — README وترخيص MIT للمشروع الذي استُلهم منه AI Notebook.
- [WebSearch.swift](https://github.com/lukoplt/AI-notebook/blob/main/Sources/AINotebookCore/Providers/WebSearch.swift) — البحث الاختياري على الويب والخدمة التي يستدعيها.
- [مراجعة Hyperlink (Nexa AI)](/ar/power-local-llm/hyperlink-nexa-review) — بحث في الملفات على الجهاز لم يعد متاحًا للتنزيل.
- [مراجعة SurfSense](/ar/power-local-llm/surfsense-review) — وكيل بحث مفتوح المصدر لملفاتك الخاصة.

## Removed or replaced lines, 2026-12-18 (one justification per line)

1. [en] "AI Notebook review: free MIT-licensed Mac and Wind…": Replaced by a meta description that names the NotebookLM-alternative intent and local AI via Ollama; MIT/open-source, citations, platforms and the not-tested caveat are kept.
2. [en] "AI Notebook review: open-source NotebookLM alterna…": Replaced: same content, "on-device AI option" reworded to "local AI option" (wording rule).
3. [en] "**AI Notebook is a free, MIT-licensed notebook for…": Shortened for above-fold. Licence, platforms, citations, README attribution, one developer and not-tested stay; optional cloud providers are covered under Local vs. Cloud; version is in At a Glance.
4. [en] "AI Notebook is a free, open-source desktop app tha…": Replaced "fully offline" (model download, update check and web search use the network) with the narrower claim that the AI models run on your computer.
5. [en] "Anthropic and OpenAI are available for chat, and O…": Kept all outbound calls; the flat "Ollama is required on Windows" now states that the README lists it while its provider table also names OpenAI-compatible servers.
6. [en] "Searches your files in place, not a notebook of ch…": Outdated: Hyperlink is no longer downloadable from official channels, which matters more than the old feature difference.
7. [en] "**Anyone unwilling to run Ollama.** Without it, an…": Corrected: another local OpenAI-compatible server also works, and a configured remote provider need not be a cloud vendor.
8. [en] "The README presents it as a free, offline-capable …": Answer extended with the 16 July 2026 rename; README attribution and "did not compare features" are kept.
9. [en] "[Hyperlink (Nexa AI) Review](/power-local-llm/hype…": Link kept, annotated as no longer downloadable; a SurfSense link was added next to it.
10. [de] "AI Notebook Rezension: kostenloses Notizbuch (MIT)…": Replaced by a meta description that names the NotebookLM-alternative intent and local AI via Ollama; MIT/open-source, citations, platforms and the not-tested caveat are kept.
11. [de] "AI Notebook Rezension: Open-Source-Alternative zu …": Replaced: same content, "on-device AI option" reworded to "local AI option" (wording rule).
12. [de] "**AI Notebook ist ein kostenloses, MIT-lizenzierte…": Shortened for above-fold. Licence, platforms, citations, README attribution, one developer and not-tested stay; optional cloud providers are covered under Local vs. Cloud; version is in At a Glance.
13. [de] "AI Notebook ist eine kostenlose Open-Source-Deskto…": Replaced "fully offline" (model download, update check and web search use the network) with the narrower claim that the AI models run on your computer.
14. [de] "Anthropic und OpenAI stehen für den Chat zur Verfü…": Kept all outbound calls; the flat "Ollama is required on Windows" now states that the README lists it while its provider table also names OpenAI-compatible servers.
15. [de] "Durchsucht Ihre Dateien direkt, kein Notizbuch aus…": Outdated: Hyperlink is no longer downloadable from official channels, which matters more than the old feature difference.
16. [de] "**Wer Ollama nicht betreiben möchte.** Ohne Ollama…": Corrected: another local OpenAI-compatible server also works, and a configured remote provider need not be a cloud vendor.
17. [de] "Das README stellt es als kostenlose, offlinefähige…": Answer extended with the 16 July 2026 rename; README attribution and "did not compare features" are kept.
18. [de] "[Hyperlink (Nexa AI) Rezension](/de/power-local-ll…": Link kept, annotated as no longer downloadable; a SurfSense link was added next to it.
19. [fr] "Test d’AI Notebook : carnet gratuit (MIT) pour Mac…": Replaced by a meta description that names the NotebookLM-alternative intent and local AI via Ollama; MIT/open-source, citations, platforms and the not-tested caveat are kept.
20. [fr] "Test d’AI Notebook : alternative libre à NotebookL…": Replaced: same content, "on-device AI option" reworded to "local AI option" (wording rule).
21. [fr] "**AI Notebook est un carnet gratuit, sous licence …": Shortened for above-fold. Licence, platforms, citations, README attribution, one developer and not-tested stay; optional cloud providers are covered under Local vs. Cloud; version is in At a Glance.
22. [fr] "AI Notebook est une application de bureau libre et…": Replaced "fully offline" (model download, update check and web search use the network) with the narrower claim that the AI models run on your computer.
23. [fr] "Anthropic et OpenAI sont disponibles pour le chat,…": Kept all outbound calls; the flat "Ollama is required on Windows" now states that the README lists it while its provider table also names OpenAI-compatible servers.
24. [fr] "Cherche dans vos fichiers sur place, pas un carnet…": Outdated: Hyperlink is no longer downloadable from official channels, which matters more than the old feature difference.
25. [fr] "**Quiconque refuse de faire tourner Ollama.** Sans…": Corrected: another local OpenAI-compatible server also works, and a configured remote provider need not be a cloud vendor.
26. [fr] "Le README le présente comme une alternative de bur…": Answer extended with the 16 July 2026 rename; README attribution and "did not compare features" are kept.
27. [fr] "[Test de Hyperlink (Nexa AI)](/fr/power-local-llm/…": Link kept, annotated as no longer downloadable; a SurfSense link was added next to it.
28. [es] "Reseña de AI Notebook: cuaderno gratuito (MIT) par…": Replaced by a meta description that names the NotebookLM-alternative intent and local AI via Ollama; MIT/open-source, citations, platforms and the not-tested caveat are kept.
29. [es] "Reseña de AI Notebook: alternativa abierta a Noteb…": Replaced: same content, "on-device AI option" reworded to "local AI option" (wording rule).
30. [es] "**AI Notebook es un cuaderno gratuito, con licenci…": Shortened for above-fold. Licence, platforms, citations, README attribution, one developer and not-tested stay; optional cloud providers are covered under Local vs. Cloud; version is in At a Glance.
31. [es] "AI Notebook es una app de escritorio gratuita y de…": Replaced "fully offline" (model download, update check and web search use the network) with the narrower claim that the AI models run on your computer.
32. [es] "Anthropic y OpenAI están disponibles para el chat,…": Kept all outbound calls; the flat "Ollama is required on Windows" now states that the README lists it while its provider table also names OpenAI-compatible servers.
33. [es] "Busca en tus archivos tal cual, no es un cuaderno …": Outdated: Hyperlink is no longer downloadable from official channels, which matters more than the old feature difference.
34. [es] "**Quien no quiera ejecutar Ollama.** Sin él, las r…": Corrected: another local OpenAI-compatible server also works, and a configured remote provider need not be a cloud vendor.
35. [es] "El README lo presenta como una alternativa de escr…": Answer extended with the 16 July 2026 rename; README attribution and "did not compare features" are kept.
36. [es] "[Reseña de Hyperlink (Nexa AI)](/es/power-local-ll…": Link kept, annotated as no longer downloadable; a SurfSense link was added next to it.
37. [pt] "Análise do AI Notebook: caderno gratuito (MIT) par…": Replaced by a meta description that names the NotebookLM-alternative intent and local AI via Ollama; MIT/open-source, citations, platforms and the not-tested caveat are kept.
38. [pt] "Análise do AI Notebook: alternativa aberta ao Note…": Replaced: same content, "on-device AI option" reworded to "local AI option" (wording rule).
39. [pt] "**O AI Notebook é um caderno gratuito, com licença…": Shortened for above-fold. Licence, platforms, citations, README attribution, one developer and not-tested stay; optional cloud providers are covered under Local vs. Cloud; version is in At a Glance.
40. [pt] "O AI Notebook é um app de desktop gratuito e de có…": Replaced "fully offline" (model download, update check and web search use the network) with the narrower claim that the AI models run on your computer.
41. [pt] "A Anthropic e a OpenAI estão disponíveis para o ch…": Kept all outbound calls; the flat "Ollama is required on Windows" now states that the README lists it while its provider table also names OpenAI-compatible servers.
42. [pt] "Pesquisa seus arquivos no lugar, não é um caderno …": Outdated: Hyperlink is no longer downloadable from official channels, which matters more than the old feature difference.
43. [pt] "**Quem não quer executar o Ollama.** Sem ele, as r…": Corrected: another local OpenAI-compatible server also works, and a configured remote provider need not be a cloud vendor.
44. [pt] "O README o apresenta como uma alternativa de deskt…": Answer extended with the 16 July 2026 rename; README attribution and "did not compare features" are kept.
45. [pt] "[Análise do Hyperlink (Nexa AI)](/pt/power-local-l…": Link kept, annotated as no longer downloadable; a SurfSense link was added next to it.
46. [ja] "AI Notebookのレビュー。MacとWindows向けの無料ノートブック（MIT）で、文書への…": Replaced by a meta description that names the NotebookLM-alternative intent and local AI via Ollama; MIT/open-source, citations, platforms and the not-tested caveat are kept.
47. [ja] "AI Notebookのレビュー。MacとWindows向けNotebookLM代替のオープンソース…": Replaced: same content, "on-device AI option" reworded to "local AI option" (wording rule).
48. [ja] "**AI Notebookは、自分の文書への質問に引用つきで答えるMacとWindows向けの無料ノ…": Shortened for above-fold. Licence, platforms, citations, README attribution, one developer and not-tested stay; optional cloud providers are covered under Local vs. Cloud; version is in At a Glance.
49. [ja] "AI Notebookは、READMEによれば、自分の文書への質問に引用つきで答え、Ollamaで完…": Replaced "fully offline" (model download, update check and web search use the network) with the narrower claim that the AI models run on your computer.
50. [ja] "AnthropicとOpenAIはチャットに使え、OpenAIは埋め込みにも使えます。これらの呼び出…": Kept all outbound calls; the flat "Ollama is required on Windows" now states that the README lists it while its provider table also names OpenAI-compatible servers.
51. [ja] "選んだソースのノートブックではなく、ファイルをその場で検索する…": Outdated: Hyperlink is no longer downloadable from official channels, which matters more than the old feature difference.
52. [ja] "**Ollamaを動かしたくない人。** 使わない場合、回答は自分で設定したクラウドプロバイダーから…": Corrected: another local OpenAI-compatible server also works, and a configured remote provider need not be a cloud vendor.
53. [ja] "Google NotebookLMとの違いは何ですか？…": Question updated with the product's current name, Gemini Notebook.
54. [ja] "READMEは、自分のモデルで動かせるオフライン対応の無料デスクトップ代替として紹介しており、Not…": Answer extended with the 16 July 2026 rename; README attribution and "did not compare features" are kept.
55. [ja] "[Hyperlink (Nexa AI)レビュー](/ja/power-local-llm/hype…": Link kept, annotated as no longer downloadable; a SurfSense link was added next to it.
56. [zh] "AI Notebook评测：适用于Mac和Windows的免费笔记本（MIT），基于你的文档带引用地…": Replaced by a meta description that names the NotebookLM-alternative intent and local AI via Ollama; MIT/open-source, citations, platforms and the not-tested caveat are kept.
57. [zh] "AI Notebook评测：适用于Mac和Windows的开源NotebookLM替代，提供设备端A…": Replaced: same content, "on-device AI option" reworded to "local AI option" (wording rule).
58. [zh] "**AI Notebook是一款适用于Mac和Windows的免费笔记本应用（MIT许可证），带引用…": Shortened for above-fold. Licence, platforms, citations, README attribution, one developer and not-tested stay; optional cloud providers are covered under Local vs. Cloud; version is in At a Glance.
59. [zh] "据README，AI Notebook是一款免费开源的桌面应用，带引用地回答关于你自己文档的问题，并…": Replaced "fully offline" (model download, update check and web search use the network) with the narrower claim that the AI models run on your computer.
60. [zh] "Anthropic和OpenAI可用于对话，OpenAI还可用于嵌入；这些调用会离开你的设备。REA…": Kept all outbound calls; the flat "Ollama is required on Windows" now states that the README lists it while its provider table also names OpenAI-compatible servers.
61. [zh] "**不愿运行Ollama的人。** 不用Ollama时，回答来自你自己配置的云端提供商。…": Corrected: another local OpenAI-compatible server also works, and a configured remote provider need not be a cloud vendor.
62. [zh] "README把它介绍为免费、可离线、可使用你自己模型的桌面替代方案，而NotebookLM是Goog…": Answer extended with the 16 July 2026 rename; README attribution and "did not compare features" are kept.
63. [zh] "[Hyperlink (Nexa AI)评测](/zh/power-local-llm/hyperl…": Link kept, annotated as no longer downloadable; a SurfSense link was added next to it.
64. [ko] "AI Notebook 리뷰: Mac·Windows용 무료 노트북 앱(MIT)으로 내 문서에…": Replaced by a meta description that names the NotebookLM-alternative intent and local AI via Ollama; MIT/open-source, citations, platforms and the not-tested caveat are kept.
65. [ko] "AI Notebook 리뷰: Mac·Windows용 오픈소스 NotebookLM 대안, 온…": Replaced: same content, "on-device AI option" reworded to "local AI option" (wording rule).
66. [ko] "**AI Notebook은 내 문서에 대한 질문에 인용과 함께 답하는 Mac·Windows…": Shortened for above-fold. Licence, platforms, citations, README attribution, one developer and not-tested stay; optional cloud providers are covered under Local vs. Cloud; version is in At a Glance.
67. [ko] "AI Notebook은 README에 따르면 내 문서에 대한 질문에 인용과 함께 답하고 O…": Replaced "fully offline" (model download, update check and web search use the network) with the narrower claim that the AI models run on your computer.
68. [ko] "Anthropic과 OpenAI는 채팅에 쓸 수 있고 OpenAI는 임베딩에도 쓸 수 있으…": Kept all outbound calls; the flat "Ollama is required on Windows" now states that the README lists it while its provider table also names OpenAI-compatible servers.
69. [ko] "선택한 소스의 노트북이 아니라 파일을 그 자리에서 검색…": Outdated: Hyperlink is no longer downloadable from official channels, which matters more than the old feature difference.
70. [ko] "**Ollama를 실행하고 싶지 않은 사람.** 없으면 답변은 직접 설정한 클라우드 제공자…": Corrected: another local OpenAI-compatible server also works, and a configured remote provider need not be a cloud vendor.
71. [ko] "Google NotebookLM과 무엇이 다른가요?…": Question updated with the product's current name, Gemini Notebook.
72. [ko] "README는 내 모델로 오프라인에서도 쓸 수 있는 무료 데스크톱 대안으로 소개하며, No…": Answer extended with the 16 July 2026 rename; README attribution and "did not compare features" are kept.
73. [ko] "[Hyperlink (Nexa AI) 리뷰](/ko/power-local-llm/hyper…": Link kept, annotated as no longer downloadable; a SurfSense link was added next to it.
74. [ar] "مراجعة AI Notebook: دفتر ملاحظات مجاني (MIT) لأجهز…": Replaced by a meta description that names the NotebookLM-alternative intent and local AI via Ollama; MIT/open-source, citations, platforms and the not-tested caveat are kept.
75. [ar] "مراجعة AI Notebook: بديل مفتوح المصدر لـ NotebookL…": Replaced: same content, "on-device AI option" reworded to "local AI option" (wording rule).
76. [ar] "**AI Notebook دفتر ملاحظات مجاني بترخيص MIT لأجهزة…": Shortened for above-fold. Licence, platforms, citations, README attribution, one developer and not-tested stay; optional cloud providers are covered under Local vs. Cloud; version is in At a Glance.
77. [ar] "AI Notebook تطبيق سطح مكتب مجاني ومفتوح المصدر يجي…": Replaced "fully offline" (model download, update check and web search use the network) with the narrower claim that the AI models run on your computer.
78. [ar] "تتوفر Anthropic وOpenAI للدردشة، وOpenAI للتضمينات…": Kept all outbound calls; the flat "Ollama is required on Windows" now states that the README lists it while its provider table also names OpenAI-compatible servers.
79. [ar] "يبحث في ملفاتك في مكانها، وليس دفترًا لمصادر مختار…": Outdated: Hyperlink is no longer downloadable from official channels, which matters more than the old feature difference.
80. [ar] "**من لا يرغب في تشغيل Ollama.** بدونه تأتي الإجابا…": Corrected: another local OpenAI-compatible server also works, and a configured remote provider need not be a cloud vendor.
81. [ar] "يقدّمه README كبديل مجاني لسطح المكتب يعمل دون اتص…": Answer extended with the 16 July 2026 rename; README attribution and "did not compare features" are kept.
82. [ar] "[مراجعة Hyperlink (Nexa AI)](/ar/power-local-llm/h…": Link kept, annotated as no longer downloadable; a SurfSense link was added next to it.
83. [en] "By default the notebooks, sources and chats are st…": Kept word for word and extended: a remote provider that also creates embeddings receives document text during indexing.
84. [en] "**AI Notebook can run chat and embeddings on your …": Kept and extended: states that the OpenRouter, Groq, Mistral and Together presets are remote services.
85. [en] "Remote providers receive the text used for answers…": Narrower claim corrected: remote providers can receive documents to embed, not only the text used for answers.
86. [en] "Installers are unsigned; no Linux build found.…": Corrected: the Mac build is ad-hoc signed, so "unsigned" was wrong; the accurate point is the missing paid certificate. The Linux finding stays.
87. [en] "The caveats are maturity and verifiability: an ear…": Same verdict and caveats; only "unsigned installers" is replaced by "installers without a paid signing certificate".
88. [de] "Standardmäßig liegen Notizbücher, Quellen und Chat…": Kept word for word and extended: a remote provider that also creates embeddings receives document text during indexing.
89. [de] "**AI Notebook kann Chat und Embeddings auf Ihrem G…": Kept and extended: states that the OpenRouter, Groq, Mistral and Together presets are remote services.
90. [de] "Entfernte Anbieter erhalten den für Antworten genu…": Narrower claim corrected: remote providers can receive documents to embed, not only the text used for answers.
91. [de] "Installer sind unsigniert; ein Linux-Build wurde n…": Corrected: the Mac build is ad-hoc signed, so "unsigned" was wrong; the accurate point is the missing paid certificate. The Linux finding stays.
92. [de] "Die Einschränkungen sind Reife und Überprüfbarkeit…": Same verdict and caveats; only "unsigned installers" is replaced by "installers without a paid signing certificate".
93. [fr] "Par défaut, les carnets, les sources et les conver…": Kept word for word and extended: a remote provider that also creates embeddings receives document text during indexing.
94. [fr] "**AI Notebook peut exécuter le chat et les embeddi…": Kept and extended: states that the OpenRouter, Groq, Mistral and Together presets are remote services.
95. [fr] "Les fournisseurs distants reçoivent le texte utili…": Narrower claim corrected: remote providers can receive documents to embed, not only the text used for answers.
96. [fr] "Installateurs non signés ; aucune version Linux tr…": Corrected: the Mac build is ad-hoc signed, so "unsigned" was wrong; the accurate point is the missing paid certificate. The Linux finding stays.
97. [fr] "Les réserves sont la maturité et la vérifiabilité …": Same verdict and caveats; only "unsigned installers" is replaced by "installers without a paid signing certificate".
98. [es] "De forma predeterminada, los cuadernos, las fuente…": Kept word for word and extended: a remote provider that also creates embeddings receives document text during indexing.
99. [es] "**AI Notebook puede ejecutar el chat y los embeddi…": Kept and extended: states that the OpenRouter, Groq, Mistral and Together presets are remote services.
100. [es] "Los proveedores remotos reciben el texto usado par…": Narrower claim corrected: remote providers can receive documents to embed, not only the text used for answers.
101. [es] "Instaladores sin firmar; no se encontró versión pa…": Corrected: the Mac build is ad-hoc signed, so "unsigned" was wrong; the accurate point is the missing paid certificate. The Linux finding stays.
102. [es] "Las reservas son la madurez y la verificabilidad: …": Same verdict and caveats; only "unsigned installers" is replaced by "installers without a paid signing certificate".
103. [pt] "Por padrão, os cadernos, as fontes e os chats fica…": Kept word for word and extended: a remote provider that also creates embeddings receives document text during indexing.
104. [pt] "**O AI Notebook pode executar o chat e os embeddin…": Kept and extended: states that the OpenRouter, Groq, Mistral and Together presets are remote services.
105. [pt] "Provedores remotos recebem o texto usado nas respo…": Narrower claim corrected: remote providers can receive documents to embed, not only the text used for answers.
106. [pt] "Instaladores sem assinatura; nenhum build para Lin…": Corrected: the Mac build is ad-hoc signed, so "unsigned" was wrong; the accurate point is the missing paid certificate. The Linux finding stays.
107. [pt] "As ressalvas são maturidade e verificabilidade: ve…": Same verdict and caveats; only "unsigned installers" is replaced by "installers without a paid signing certificate".
108. [ja] "既定では、ノートブック、ソース、チャットは自分のPC上のローカルデータベースに保存されます。Anth…": Kept word for word and extended: a remote provider that also creates embeddings receives document text during indexing.
109. [ja] "**AI Notebookはチャットと埋め込みを自分のデバイス上で実行できますが、リモートのプロバイ…": Kept and extended: states that the OpenRouter, Groq, Mistral and Together presets are remote services.
110. [ja] "リモートのプロバイダーには回答に使うテキストが送られます。…": Narrower claim corrected: remote providers can receive documents to embed, not only the text used for answers.
111. [ja] "インストーラーは未署名で、Linux版は見つかりませんでした。…": Corrected: the Mac build is ad-hoc signed, so "unsigned" was wrong; the accurate point is the missing paid certificate. The Linux finding stays.
112. [ja] "注意点は成熟度と検証のしやすさです。開発者1人による初期バージョン、未署名のインストーラー、OCRな…": Same verdict and caveats; only "unsigned installers" is replaced by "installers without a paid signing certificate".
113. [zh] "默认情况下，笔记本、来源和对话保存在你电脑上的本地数据库中。如果你接入Anthropic、OpenA…": Kept word for word and extended: a remote provider that also creates embeddings receives document text during indexing.
114. [zh] "**AI Notebook可以在你的设备上运行对话和嵌入，但也支持远程提供商，因此隐私结果取决于你的…": Kept and extended: states that the OpenRouter, Groq, Mistral and Together presets are remote services.
115. [zh] "需要注意的是成熟度和可验证性：一名开发者的早期版本、未签名的安装包、没有OCR，以及PromptQu…": Same verdict and caveats; only "unsigned installers" is replaced by "installers without a paid signing certificate".
116. [ko] "기본적으로 노트북, 소스, 채팅은 내 컴퓨터의 로컬 데이터베이스에 저장됩니다. Anthro…": Kept word for word and extended: a remote provider that also creates embeddings receives document text during indexing.
117. [ko] "**AI Notebook은 채팅과 임베딩을 내 기기에서 실행할 수 있지만 원격 제공자도 지…": Kept and extended: states that the OpenRouter, Groq, Mistral and Together presets are remote services.
118. [ko] "원격 제공자는 답변에 쓰이는 텍스트를 받습니다.…": Narrower claim corrected: remote providers can receive documents to embed, not only the text used for answers.
119. [ko] "설치 파일은 서명되지 않았고 Linux 빌드는 찾지 못했습니다.…": Corrected: the Mac build is ad-hoc signed, so "unsigned" was wrong; the accurate point is the missing paid certificate. The Linux finding stays.
120. [ko] "유의할 점은 성숙도와 검증 가능성입니다. 개발자 한 명의 초기 버전, 서명되지 않은 설치 …": Same verdict and caveats; only "unsigned installers" is replaced by "installers without a paid signing certificate".
121. [ar] "افتراضيًا تُحفظ الدفاتر والمصادر والمحادثات في قاع…": Kept word for word and extended: a remote provider that also creates embeddings receives document text during indexing.
122. [ar] "**يمكن لـ AI Notebook تشغيل الدردشة والتضمينات على…": Kept and extended: states that the OpenRouter, Groq, Mistral and Together presets are remote services.
123. [ar] "يتلقى المزوّدون البعيدون النص المستخدم في الإجابات…": Narrower claim corrected: remote providers can receive documents to embed, not only the text used for answers.
124. [ar] "المثبّتات غير موقّعة؛ ولم يُعثر على إصدار لنظام Li…": Corrected: the Mac build is ad-hoc signed, so "unsigned" was wrong; the accurate point is the missing paid certificate. The Linux finding stays.
125. [ar] "التحفظات هي النضج وإمكانية التحقق: إصدار مبكر من م…": Same verdict and caveats; only "unsigned installers" is replaced by "installers without a paid signing certificate".

## 2026-12-19 (vs origin/main)
- Funktioniert AI Notebook mit deutschen Dokumenten?
- Die Oberfläche gibt es laut README nur auf Englisch und Tschechisch; die lokale Spracherkennung umfasst Deutsch. Meta führt Deutsch als offiziell unterstützte Sprache von Llama 3.2, der Familie des Standard-Chatmodells. Die Modellkarte von nomic-embed-text v1.5, dem Embedding-Modell hinter der Suche
- [Modellkarte Llama 3.2](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/MODEL_CARD.md) — offiziell unterstützte Sprachen (geprüft am 19. Dezember 2026).
- [Modellkarte nomic-embed-text v1.5](https://huggingface.co/nomic-ai/nomic-embed-text-v1.5) — Sprachangabe des Embedding-Modells (geprüft am 19. Dezember 2026).
- AI Notebookは日本語の文書で使えますか？
- そのままの設定で十分に使えるかは確認されていません。READMEによると画面は英語とチェコ語のみで、ローカルの言語判定にも日本語は含まれません。既定のチャットモデルが属するLlama 3.2について、Metaが公式サポートする言語に日本語はなく、検索を担う埋め込みモデルnomic-embed-text v1.5のモデルカードの言語表記は英語だけです（いずれも2026年12月19日確認）。READMEには入力欄のモデル切り替えと、別の埋め込みモデルでの再インデックスが記載されています。PromptQuorumは日本語でのテストをしていないため、答えを知っている質問で引用箇所を確認してください。
- [Llama 3.2モデルカード](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/MODEL_CARD.md) — 公式サポート言語（2026年12月19日確認）。
- [nomic-embed-text v1.5モデルカード](https://huggingface.co/nomic-ai/nomic-embed-text-v1.5) — 埋め込みモデルの言語表記（2026年12月19日確認）。
- AI Notebook을 한국어 문서에 쓸 수 있나요?
- 기본 설정만으로 충분한지는 확인되지 않았습니다. README에 따르면 인터페이스는 영어와 체코어뿐이며, 로컬 언어 감지 대상에도 한국어는 없습니다. 기본 채팅 모델 계열인 Llama 3.2의 Meta 공식 지원 언어에 한국어는 포함되지 않고, 검색에 쓰이는 임베딩 모델 nomic-embed-text v1.5의 모델 카드에는 언어가 영어로만 표시되어 있습니다(모두 2026년 12월 19일 확인). README에는 입력창의 모델 선택과 다른 임베딩 모델을 사용한 재색인이 안내되어 있습니다. PromptQuorum은 한국어를 테스트하지 
- [Llama 3.2 모델 카드](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/MODEL_CARD.md) — 공식 지원 언어 (2026년 12월 19일 확인).
- [nomic-embed-text v1.5 모델 카드](https://huggingface.co/nomic-ai/nomic-embed-text-v1.5) — 임베딩 모델의 언어 표시 (2026년 12월 19일 확인).
