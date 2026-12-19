
## 2026-12-18 (vs 89b4b9726)
- **A home digital twin is a live, combined model of your home\'s state: entities, sensor readings and derived signals that an automation or local LLM can query together.** It is a still-emerging pattern you build on Home Assistant, not a product you buy.
- Current State and History
- Right now, your smart home has dozens of separate pieces of information — is the door locked, is the living room occupied, what\'s the temperature. A digital twin is the idea of combining all of that into one live picture of your home, so a local AI assistant can answer a question like "is everythin
- Home Assistant\'s state machine already holds the current state of every entity — the twin concept is largely about aggregating and querying that data together, not creating new source data.
- **Home Assistant\'s official MCP Server integration (introduced in 2025.2) already provides part of the plumbing. It has two built-in sets of AI tools: Device control, which reads and controls only the entities you expose to voice assistants, and Home Assistant, which reads all entities, logs and hi
- With default settings, the main URL (/api/mcp) offers every set of AI tools and requires an administrator account. A client connected there is not limited to your Assist exposure list and can change things. Older installations may differ, so check Settings > System > AI. Home Assistant\'s tools do n
- To limit a client to exposed entities, connect it to the Device control URL (/api/mcp/assist). It can still control those devices. Sign the client in with a separate account without administrator rights: the URL alone is not a permission boundary, and an administrator sign-in can also use the other 
- When a URL exposes Device control, the server also offers homeassistant://assist/context-snapshot, a read-only snapshot of the current state of your exposed entities — the closest first-party equivalent to the unified state this article describes.
- Review the [exposed entities](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/) first: by default, Assist gets new entities of common kinds automatically, including garage doors and motion or presence sensors. Locks and alarm panels are not exposed automatically. Lock status 
- A cloud-hosted AI app needs your instance to be reachable from the internet, and what it reads is sent to that provider. To keep the data at home, run the AI model and the client on your own network.
- What the Twin Remembers: Current State and History
- **A current-state snapshot cannot tell you what changed since you left. That needs history, which Home Assistant records separately from current states.**
- By default, the Recorder keeps the detailed history of your entities for 10 days and then purges it.
- Sensors with a state class of measurement, total or total_increasing also get long-term statistics: hourly values that are not purged automatically.
- The context snapshot covers current state only. The History panel shows past values, and the Home Assistant tool set can read logs and history. Its history tool returns statistics, not individual changes such as a door opening.
- History can show when people were home and when doors opened, so treat it as sensitive: exclude entities you do not need from the Recorder and protect your backups.
- [History documentation](https://www.home-assistant.io/integrations/history/) and [Recorder documentation](https://www.home-assistant.io/integrations/recorder/) — the sources for this section.
- **The practical benefit is answering or automating around whole-home questions — "is everything normal," "what changed since I left" — that require synthesizing many entities together, rather than checking one at a time.** Questions about what changed need stored history, not only the current state.
- We know of no established product that delivers the combined state model described here. This article describes an architecture pattern you assemble from existing pieces (Home Assistant, sensor fusion, a local LLM), not a specific SKU.
- No — this article covers a data-model concept (combining live state), not a visual/spatial representation, which is a separate and different idea sometimes also called a "digital twin." Apps offered under that name can be 3D views: the Homey app [Digital Twin](https://homey.app/en-us/app/eu.paulkok.
- Partly. When a URL of Home Assistant\'s MCP Server exposes Device control, it offers a read-only context snapshot of your exposed entities. It covers current state only, with no history or prediction.
- Do I need sensor fusion to have a digital twin?
- Not strictly, but sensor fusion (see that guide) provides some of the derived-signal layer that makes a combined model more useful than raw individual entity states alone.
- No — this article covers a data-model concept (combining live state), not a visual/spatial representation, which is a separate and different idea sometimes also called a "digital twin." Apps offered under that name can be 3D views: the Homey app Digital Twin, for example, shows device states in a 3D
- Yes — a local LLM with access to your entity list can already answer some combined, whole-home questions directly, which is a basic version of the pattern described here.
- Is this worth building for a typical smart home?
- It\'s more relevant for advanced setups with many entities and existing sensor fusion, where combining data manually would be tedious. For a smaller setup, checking a few entities directly may be simpler than building this pattern.
- Partly. When a URL of Home Assistant\'s MCP Server exposes Device control, it offers a read-only context snapshot of your exposed entities. It covers current state only, with no history or prediction.
- **Ein Home Digital Twin ist ein kombiniertes Live-Modell deines Zuhauses: Entitäten, Sensorwerte und abgeleitete Signale, die eine Automatisierung oder ein lokales LLM gemeinsam abfragen kann.** Du baust dieses noch junge Muster auf Home Assistant auf; es ist kein Produkt, das du kaufst.
- Gerade jetzt hat dein Smart Home Dutzende getrennter Informationsteile — ist die Tür verschlossen, ist das Wohnzimmer belegt, wie ist die Temperatur. Ein Digital Twin ist die Idee, all das zu einem live aktualisierten Gesamtbild deines Zuhauses zusammenzuführen, sodass ein lokaler KI-Assistent eine 
- Die State Machine von Home Assistant hält bereits den aktuellen Zustand jeder Entität — beim Twin-Konzept geht es größtenteils darum, diese Daten zu aggregieren und gemeinsam abzufragen, nicht darum, neue Quelldaten zu erzeugen.
- **Die offizielle MCP-Server-Integration von Home Assistant (eingeführt in 2025.2) liefert bereits einen Teil der Infrastruktur. Sie hat zwei eingebaute Sätze von KI-Werkzeugen: „Device control“ liest und steuert nur die Entitäten, die du für Sprachassistenten freigibst, „Home Assistant“ liest alle E
- Mit den Standardeinstellungen bietet die Haupt-URL (/api/mcp) alle Werkzeugsätze an und verlangt ein Administratorkonto. Ein dort verbundener Client ist nicht auf deine Assist-Freigabeliste beschränkt und kann Dinge verändern. Ältere Installationen können abweichen, prüfe daher Einstellungen > Syste
- Um einen Client auf freigegebene Entitäten zu beschränken, verbinde ihn mit der URL für Device control (/api/mcp/assist). Er kann diese Geräte weiterhin steuern. Melde den Client mit einem eigenen Konto ohne Administratorrechte an: Die URL allein ist keine Berechtigungsgrenze, und eine Administrator
- Wenn eine URL Device control bereitstellt, bietet der Server außerdem homeassistant://assist/context-snapshot an, einen schreibgeschützten Schnappschuss des aktuellen Zustands deiner freigegebenen Entitäten — das nächstliegende Erstanbieter-Gegenstück zum einheitlichen Zustand, den dieser Artikel be
- Prüfe zuerst die [freigegebenen Entitäten](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/): Standardmäßig bekommt Assist neue Entitäten gängiger Arten automatisch, darunter Garagentore sowie Bewegungs- und Anwesenheitssensoren. Schlösser und Alarmzentralen werden nicht auto
- Eine in der Cloud gehostete KI-App braucht eine aus dem Internet erreichbare Instanz, und was sie liest, geht an diesen Anbieter. Damit die Daten zu Hause bleiben, betreibe KI-Modell und Client in deinem eigenen Netzwerk.
- Was sich der Twin merkt: aktueller Zustand und Verlauf
- **Ein Schnappschuss des aktuellen Zustands kann dir nicht sagen, was sich geändert hat, seit du weg bist. Dafür braucht es den Verlauf, den Home Assistant getrennt von den aktuellen Zuständen aufzeichnet.**
- Standardmäßig speichert der Recorder den detaillierten Verlauf deiner Entitäten 10 Tage lang und löscht ihn dann.
- Sensoren mit der Zustandsklasse measurement, total oder total_increasing erhalten zusätzlich Langzeitstatistiken: Stundenwerte, die nicht automatisch gelöscht werden.
- Der Kontext-Schnappschuss umfasst nur den aktuellen Zustand. Das Verlaufs-Panel zeigt frühere Werte, und der Werkzeugsatz „Home Assistant“ kann Protokolle und Verlauf lesen. Sein Verlaufswerkzeug liefert Statistiken, keine einzelnen Änderungen wie das Öffnen einer Tür.
- Der Verlauf kann zeigen, wann jemand zu Hause war und wann Türen geöffnet wurden. Behandle ihn deshalb als sensibel: Schließe nicht benötigte Entitäten vom Recorder aus und schütze deine Backups.
- [Dokumentation zum Verlauf](https://www.home-assistant.io/integrations/history/) und [Dokumentation zum Recorder](https://www.home-assistant.io/integrations/recorder/) — die Quellen dieses Abschnitts.
- **Der praktische Nutzen liegt darin, Ganzhaus-Fragen zu beantworten oder zu automatisieren — "ist alles normal", "was hat sich geändert, seit ich weg bin" — die eine Synthese vieler Entitäten zusammen erfordern, statt eine nach der anderen zu prüfen.** Fragen danach, was sich geändert hat, brauchen 
- Uns ist kein etabliertes Produkt bekannt, das das hier beschriebene kombinierte Zustandsmodell liefert. Dieser Artikel beschreibt ein Architekturmuster, das du aus bestehenden Bausteinen zusammensetzt (Home Assistant, Sensorfusion, ein lokales LLM), keine konkrete Produktnummer.
- Nein — dieser Artikel behandelt ein Datenmodell-Konzept (Kombination von Live-Zustand), keine visuelle/räumliche Darstellung, was eine separate, andere Idee ist, die manchmal ebenfalls "Digital Twin" genannt wird. Apps, die unter diesem Namen angeboten werden, können 3D-Ansichten sein: Die Homey-App
- Teilweise. Wenn eine URL des MCP-Servers von Home Assistant Device control bereitstellt, bietet er einen schreibgeschützten Kontext-Schnappschuss deiner freigegebenen Entitäten an. Er umfasst nur den aktuellen Zustand, ohne Verlauf oder Vorhersage.
- Brauche ich Sensorfusion, um einen Digital Twin zu haben?
- Nicht zwingend, aber Sensorfusion (siehe diesen Leitfaden) liefert einen Teil der Schicht abgeleiteter Signale, die ein kombiniertes Modell nützlicher machen als reine einzelne Entitätszustände allein.
- Nein — dieser Artikel behandelt ein Datenmodell-Konzept (Kombination von Live-Zustand), keine visuelle/räumliche Darstellung, was eine separate, andere Idee ist, die manchmal ebenfalls "Digital Twin" genannt wird. Apps, die unter diesem Namen angeboten werden, können 3D-Ansichten sein: Die Homey-App
- Ja — ein lokales LLM mit Zugriff auf deine Entitätsliste kann bereits einige kombinierte Ganzhaus-Fragen direkt beantworten, was eine grundlegende Version des hier beschriebenen Musters ist.
- Lohnt sich das für ein typisches Smart Home?
- Es ist relevanter für fortgeschrittene Setups mit vielen Entitäten und bestehender Sensorfusion, wo das manuelle Kombinieren von Daten mühsam wäre. Für ein kleineres Setup kann das direkte Prüfen einiger Entitäten einfacher sein, als dieses Muster aufzubauen.
- Teilweise. Wenn eine URL des MCP-Servers von Home Assistant Device control bereitstellt, bietet er einen schreibgeschützten Kontext-Schnappschuss deiner freigegebenen Entitäten an. Er umfasst nur den aktuellen Zustand, ohne Verlauf oder Vorhersage.
- **Un jumeau numérique de la maison est un modèle combiné et en direct de son état : entités, relevés de capteurs et signaux dérivés qu\'une automatisation ou un LLM local peut interroger ensemble.** C\'est un schéma encore émergent que vous construisez sur Home Assistant, pas un produit que vous ach
- État actuel et historique
- En ce moment, votre maison connectée dispose de dizaines d'informations séparées — la porte est-elle verrouillée, le salon est-il occupé, quelle est la température. Un jumeau numérique est l'idée de combiner tout cela en une seule image en temps réel de votre maison, afin qu'un assistant IA local pu
- La machine à états de Home Assistant contient déjà l\'état actuel de chaque entité — le concept de jumeau consiste largement à agréger et interroger ces données ensemble, pas à créer de nouvelles données sources.
- **L\'intégration officielle Serveur MCP de Home Assistant (introduite dans la version 2025.2) fournit déjà une partie de la tuyauterie. Elle comporte deux ensembles d\'outils IA intégrés : « Device control », qui lit et contrôle uniquement les entités que vous exposez aux assistants vocaux, et « Hom
- Avec les réglages par défaut, l\'URL principale (/api/mcp) propose tous les ensembles d\'outils et exige un compte administrateur. Un client connecté à cette adresse n\'est pas limité à votre liste d\'exposition Assist et peut modifier des choses. Les installations plus anciennes peuvent différer : 
- Pour limiter un client aux entités exposées, connectez-le à l\'URL Device control (/api/mcp/assist). Il peut toujours contrôler ces appareils. Connectez le client avec un compte distinct sans droits d\'administrateur : l\'URL seule n\'est pas une limite d\'autorisation, et une connexion administrate
- Lorsqu\'une URL expose Device control, le serveur propose aussi homeassistant://assist/context-snapshot, un instantané en lecture seule de l\'état actuel de vos entités exposées — l\'équivalent officiel le plus proche de l\'état unifié décrit dans cet article.
- Vérifiez d\'abord les [entités exposées](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/) : par défaut, Assist reçoit automatiquement les nouvelles entités de types courants, dont les portes de garage et les capteurs de mouvement ou de présence. Les serrures et les centrales
- Une application d\'IA hébergée dans le cloud exige que votre instance soit joignable depuis Internet, et ce qu\'elle lit est envoyé à ce fournisseur. Pour garder les données chez vous, exécutez le modèle d\'IA et le client sur votre propre réseau.
- Ce que le jumeau retient : état actuel et historique
- **Un instantané de l\'état actuel ne peut pas vous dire ce qui a changé depuis votre départ. Il faut pour cela un historique, que Home Assistant enregistre à part des états actuels.**
- Par défaut, le Recorder conserve l\'historique détaillé de vos entités pendant 10 jours, puis le purge.
- Les capteurs dont la classe d\'état est measurement, total ou total_increasing ont aussi des statistiques à long terme : des valeurs horaires qui ne sont pas purgées automatiquement.
- L\'instantané de contexte ne couvre que l\'état actuel. Le panneau Historique montre les valeurs passées, et l\'ensemble d\'outils « Home Assistant » peut lire les journaux et l\'historique. Son outil d\'historique renvoie des statistiques, pas les changements individuels comme l\'ouverture d\'une p
- L\'historique peut révéler quand des personnes étaient chez elles et quand des portes ont été ouvertes. Traitez-le comme une donnée sensible : excluez du Recorder les entités inutiles et protégez vos sauvegardes.
- [Documentation de l\'historique](https://www.home-assistant.io/integrations/history/) et [documentation du Recorder](https://www.home-assistant.io/integrations/recorder/) — les sources de cette section.
- **L'avantage pratique est de répondre à des questions ou d'automatiser autour de questions concernant la maison entière — « est-ce que tout est normal », « qu'est-ce qui a changé depuis mon départ » — qui nécessitent de synthétiser de nombreuses entités ensemble, plutôt que de les vérifier une par u
- Nous ne connaissons aucun produit établi qui fournisse le modèle d\'état combiné décrit ici. Cet article décrit un modèle d\'architecture que vous assemblez à partir d\'éléments existants (Home Assistant, fusion de capteurs, un LLM local), pas une référence produit spécifique.
- Non — cet article couvre un concept de modèle de données (combiner l\'état en temps réel), pas une représentation visuelle/spatiale, qui est une idée différente et séparée, parfois également appelée « jumeau numérique ». Des applications proposées sous ce nom peuvent être des vues 3D : l\'applicatio
- En partie. Lorsqu\'une URL du serveur MCP de Home Assistant expose Device control, il propose un instantané de contexte en lecture seule de vos entités exposées. Il ne couvre que l\'état actuel, sans historique ni prédiction.
- Ai-je besoin de la fusion de capteurs pour avoir un jumeau numérique ?
- Pas strictement, mais la fusion de capteurs (voir ce guide) fournit une partie de la couche de signal dérivé qui rend un modèle combiné plus utile que de simples états d\'entités individuelles bruts.
- Non — cet article couvre un concept de modèle de données (combiner l\'état en temps réel), pas une représentation visuelle/spatiale, qui est une idée différente et séparée, parfois également appelée « jumeau numérique ». Des applications proposées sous ce nom peuvent être des vues 3D : l\'applicatio
- Oui — un LLM local ayant accès à votre liste d\'entités peut déjà répondre directement à certaines questions combinées sur la maison entière, ce qui constitue une version basique du modèle décrit ici.
- Est-ce que cela vaut la peine à construire pour une maison connectée typique ?
- C\'est plus pertinent pour des installations avancées avec de nombreuses entités et une fusion de capteurs déjà en place, où combiner les données manuellement serait fastidieux. Pour une installation plus petite, vérifier directement quelques entités peut être plus simple que de construire ce modèle
- En partie. Lorsqu\'une URL du serveur MCP de Home Assistant expose Device control, il propose un instantané de contexte en lecture seule de vos entités exposées. Il ne couvre que l\'état actuel, sans historique ni prédiction.
- **ホームデジタルツインは、エンティティ、センサー値、派生信号をまとめ、自動化やローカルLLMが一括で参照できる家のライブな状態モデルです。**購入する製品ではなく、Home Assistant上に組み立てる、まだ新興のパターンです。
- 今、あなたのスマートホームには何十もの個別の情報がバラバラに存在しています — ドアは施錠されているか、リビングには人がいるか、温度はどうか。デジタルツインとは、それらすべてを家のライブな一枚の全体像にまとめるという発想で、ローカルAIアシスタントが「今すべて正常か」といった質問に対し、あなたやオートメーションが一つひとつ個別に確認する代わりに、全体像を一度に見て答えられるようにするものです。
- Home Assistantのステートマシンは、すでにすべてのエンティティの現在の状態を保持しています — ツインの概念は、その大部分がこのデータを集約してまとめて問い合わせることであり、新しい元データを作り出すことではありません。
- **Home Assistant公式のMCPサーバー統合（2025.2で導入）は、すでに仕組みの一部を提供しています。組み込みのAIツールセットは2つあります。「Device control」は音声アシスタントに公開したエンティティだけを読み取り・操作し、「Home Assistant」はすべてのエンティティ、ログ、履歴を読み取り、あらゆる操作を実行できます（管理者のみ）。**
- 既定の設定では、メインURL（/api/mcp）はすべてのツールセットを提供し、管理者アカウントを必要とします。そこに接続したクライアントはAssistの公開リストに制限されず、変更操作もできます。以前から導入している環境では異なる場合があるため、設定 > システム > AI で確認してください。Home Assistantのツール自体は確認を求めないため、クライアント側の承認確認はオンのままにしてください。
- クライアントを公開済みエンティティに限定するには、Device controlのURL（/api/mcp/assist）に接続します。この場合も公開した機器は操作できます。クライアントは管理者権限のない専用アカウントでサインインさせてください。URLだけでは権限の境界にならず、管理者としてサインインすると他のURLも利用できます。読み取り専用にするには、メインURLで「Expose all AI tools」をオフにし、Device controlだけを選び、「Read-only」をオンにします。そのアカウントでメインURLを使うには、設定 > システム > AI で「Main URL」の横に
- URLがDevice controlを公開している場合、サーバーは homeassistant://assist/context-snapshot も提供します。これは公開済みエンティティの現在の状態をまとめた読み取り専用のスナップショットで、本記事が説明する統合された状態に最も近い公式の仕組みです。
- 最初に[公開済みエンティティ](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)を確認してください。既定では、一般的な種類の新しいエンティティはAssistに自動で公開され、ガレージドアや動体・在室センサーも含まれます。錠やアラームパネルは自動では公開されません。ただし、錠の状態を示すセンサーは自動で公開されます。
- クラウドで提供されるAIアプリを使うにはインスタンスをインターネットから到達可能にする必要があり、読み取った内容はその事業者に送られます。データを自宅に留めるには、AIモデルとクライアントを自分のネットワーク内で実行してください。
- **現在の状態のスナップショットでは、外出してから何が変わったかは分かりません。それには履歴が必要で、Home Assistantは現在の状態とは別に記録します。**
- 既定では、Recorderはエンティティの詳細な履歴を10日間保持し、その後削除します。
- 状態クラスが measurement、total、total_increasing のセンサーには長期統計もあります。1時間ごとの値で、自動では削除されません。
- コンテキストスナップショットの対象は現在の状態のみです。過去の値は履歴パネルで確認でき、「Home Assistant」ツールセットはログと履歴を読み取れます。ただし、その履歴ツールが返すのは統計であり、ドアの開閉のような個々の変化ではありません。
- 履歴からは在宅していた時間やドアが開いた時間が分かるため、機密情報として扱ってください。不要なエンティティはRecorderの対象から外し、バックアップを保護します。
- [履歴のドキュメント](https://www.home-assistant.io/integrations/history/)と[Recorderのドキュメント](https://www.home-assistant.io/integrations/recorder/) — このセクションの出典です。
- **実用的なメリットは、「すべて正常か」「外出してから何が変わったか」といった、多数のエンティティを一つずつ確認するのではなくまとめて統合する必要がある家全体に関する質問に答えたり、それを中心に自動化したりできることです。**何が変わったかという質問には、現在の状態だけでなく保存された履歴が必要です。
- **これは新興のパターンであり、成熟した製品カテゴリではありません — 洗練された既製の「デジタルツイン」機能を見つけるのではなく、既存のHome AssistantデータとLLMの統合から自分で構築することを想定してください。**
- ここで説明する統合状態モデルを提供する確立された製品は、確認できていません。この記事は特定の製品名ではなく、既存の要素（Home Assistant、センサーフュージョン、ローカルLLM）から組み立てるアーキテクチャパターンを説明しています。
- いいえ — この記事はデータモデルの概念（ライブ状態の組み合わせ）を扱っており、視覚的・空間的な表現（時に「デジタルツイン」とも呼ばれる別個の異なる考え方）ではありません。この名前で提供されるアプリが3D表示の場合もあります。たとえばHomeyアプリの[Digital Twin](https://homey.app/en-us/app/eu.paulkok.digitaltwin/)は、家の3Dモデル上に機器の状態を表示します。
- 一部あります。Home AssistantのMCPサーバーのURLがDevice controlを公開している場合、公開済みエンティティの読み取り専用コンテキストスナップショットが提供されます。対象は現在の状態のみで、履歴や予測は含まれません。
- デジタルツインを持つにはセンサーフュージョンが必要ですか？
- 厳密には必須ではありませんが、センサーフュージョン（そのガイドを参照）は、個々のエンティティの生の状態だけよりも組み合わせたモデルを有用にする派生信号層の一部を提供します。
- いいえ — この記事はデータモデルの概念（ライブ状態の組み合わせ）を扱っており、視覚的・空間的な表現（時に「デジタルツイン」とも呼ばれる別個の異なる考え方）ではありません。この名前で提供されるアプリが3D表示の場合もあります。たとえばHomeyアプリのDigital Twinは、家の3Dモデル上に機器の状態を表示します。
- はい — あなたのエンティティ一覧にアクセスできるローカルLLMは、すでにいくつかの統合的な家全体の質問に直接答えられます。これはここで説明したパターンの基本版です。
- 典型的なスマートホームにとって構築する価値はありますか？
- 多数のエンティティと既存のセンサーフュージョンを持つ高度な設定でより関連性が高く、そこでは手動でデータを組み合わせるのが面倒になります。より小規模な設定では、いくつかのエンティティを直接確認する方が、このパターンを構築するより簡単な場合があります。
- 一部あります。Home AssistantのMCPサーバーのURLがDevice controlを公開している場合、公開済みエンティティの読み取り専用コンテキストスナップショットが提供されます。対象は現在の状態のみで、履歴や予測は含まれません。
- **家庭数字孪生是一个实时合并的全屋状态模型：实体、传感器读数和衍生信号可由自动化或本地LLM一起查询。**它是在Home Assistant之上搭建的新兴模式，而不是可以购买的产品。
- 现在，你的智能家居有数十条分散的独立信息——门锁了吗，客厅有人吗，温度是多少。数字孪生的理念是把所有这些整合成你家的一幅实时全景图，这样本地AI助手就能通过一次性查看整幅图景来回答"现在一切正常吗"这样的问题，而不是由你或某个自动化逐一检查每一项。
- Home Assistant的状态机已经保存着每个实体的当前状态——数字孪生的概念很大程度上是关于聚合并一起查询这些数据，而不是创建新的源数据。
- **Home Assistant官方的MCP服务器集成（2025.2版本引入）已经提供了部分底层能力。它有两个内置的AI工具集：“Device control”只能读取和控制你向语音助手开放的实体；“Home Assistant”可以读取所有实体、日志和历史记录，并能执行任何操作（仅限管理员）。**
- 在默认设置下，主URL（/api/mcp）提供所有工具集，并要求使用管理员账户。连接到该地址的客户端不受Assist开放列表限制，而且可以做出更改。较早安装的系统可能不同，请在 设置 > 系统 > AI 中核对。Home Assistant的工具本身不会要求确认，请保持客户端的授权提示开启。
- 若要把客户端限制在已开放的实体上，请连接Device control的URL（/api/mcp/assist）。它仍然可以控制这些设备。请让客户端使用单独的非管理员账户登录：仅靠URL并不构成权限边界，以管理员身份登录还可以使用其他URL。若只需只读访问，请在主URL上关闭“Expose all AI tools”，只选择Device control，并开启“Read-only”。若要让该账户使用主URL，还需在 设置 > 系统 > AI 中点击“Main URL”旁的“Configure”，并关闭“Require an administrator account”。
- 当某个URL开放Device control时，服务器还会提供 homeassistant://assist/context-snapshot，即已开放实体当前状态的只读快照——也是与本文所述统一状态最接近的官方机制。
- 请先检查[已开放的实体](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)：默认情况下，常见类型的新实体会自动向Assist开放，其中包括车库门以及运动或存在传感器。门锁和报警面板不会自动开放。但门锁状态传感器会自动开放。
- 云端托管的AI应用需要你的实例可从互联网访问，它读取的内容会发送给该服务商。要让数据留在家中，请在自己的网络内运行AI模型和客户端。
- **当前状态的快照无法告诉你离开后发生了什么变化。这需要历史记录，而Home Assistant将其与当前状态分开记录。**
- 默认情况下，Recorder会保留实体的详细历史记录10天，之后清除。
- 状态类别为 measurement、total 或 total_increasing 的传感器还有长期统计：按小时保存的数值，不会自动清除。
- 上下文快照只涵盖当前状态。过去的数值可在历史面板中查看，“Home Assistant”工具集可以读取日志和历史记录。但其历史工具返回的是统计数据，而不是开门这类单次变化。
- 历史记录可能显示家中何时有人、门何时被打开，因此应视为敏感信息：在Recorder中排除不需要的实体，并保护好备份。
- [历史记录文档](https://www.home-assistant.io/integrations/history/)和[Recorder文档](https://www.home-assistant.io/integrations/recorder/)——本节的来源。
- **实际的好处在于回答或围绕全屋级别的问题进行自动化——"一切正常吗""我离开后有什么变化"——这些问题需要综合多个实体一起分析，而不是逐个检查。**关于发生了什么变化的问题需要已保存的历史记录，而不仅是当前状态。
- 据我们所知，目前没有成熟的产品能提供本文所述的合并状态模型。本文描述的是一种由现有组件（Home Assistant、传感器融合、本地LLM）组装而成的架构模式，而不是某个具体的产品型号。
- 不是——本文讨论的是一个数据模型概念（组合实时状态），而不是视觉/空间表示，后者是一个有时也被称为"数字孪生"的、不同的独立概念。以这个名称提供的应用也可能只是3D视图：例如Homey应用[Digital Twin](https://homey.app/en-us/app/eu.paulkok.digitaltwin/)会在房屋的3D模型中显示设备状态。
- 部分有。当Home Assistant MCP服务器的某个URL开放Device control时，它会提供已开放实体的只读上下文快照。它只涵盖当前状态，没有历史记录或预测。
- 严格来说不是必需的，但传感器融合（参见该指南）提供了部分衍生信号层，使组合模型比单纯的原始单个实体状态更有用。
- 不是——本文讨论的是一个数据模型概念（组合实时状态），而不是视觉/空间表示，后者是一个有时也被称为"数字孪生"的、不同的独立概念。以这个名称提供的应用也可能只是3D视图：例如Homey应用Digital Twin会在房屋的3D模型中显示设备状态。
- 是的——一个能够访问你实体列表的本地LLM已经可以直接回答一些组合性的全屋问题，这是这里所描述模式的一个基础版本。
- 对于拥有大量实体和现有传感器融合的高级配置来说更有意义，在这种情况下手动组合数据会很繁琐。对于较小的配置，直接检查几个实体可能比构建这种模式更简单。
- 部分有。当Home Assistant MCP服务器的某个URL开放Device control时，它会提供已开放实体的只读上下文快照。它只涵盖当前状态，没有历史记录或预测。
- **Un gemelo digital del hogar es un modelo combinado y en vivo del estado de tu casa: entidades, lecturas de sensores y señales derivadas que una automatización o un LLM local pueden consultar juntos.** Es un patrón aún emergente que construyes sobre Home Assistant, no un producto que compras.
- Estado actual e historial
- Ahora mismo, tu hogar inteligente tiene docenas de piezas de información separadas — si la puerta está cerrada, si el salón está ocupado, cuál es la temperatura. Un gemelo digital es la idea de combinar todo eso en una sola imagen en vivo de tu casa, de modo que un asistente de IA local pueda respon
- La máquina de estados de Home Assistant ya guarda el estado actual de cada entidad — el concepto de gemelo consiste en gran medida en agregar y consultar esos datos juntos, no en crear nuevos datos de origen.
- **La integración oficial Servidor MCP de Home Assistant (introducida en la versión 2025.2) ya aporta parte de la infraestructura. Tiene dos conjuntos de herramientas de IA integrados: «Device control», que lee y controla solo las entidades que expones a los asistentes de voz, y «Home Assistant», que
- Con los ajustes por defecto, la URL principal (/api/mcp) ofrece todos los conjuntos de herramientas y exige una cuenta de administrador. Un cliente conectado ahí no está limitado a tu lista de exposición de Assist y puede cambiar cosas. Las instalaciones antiguas pueden ser distintas, así que revisa
- Para limitar un cliente a las entidades expuestas, conéctalo a la URL de Device control (/api/mcp/assist). Seguirá pudiendo controlar esos dispositivos. Inicia sesión en el cliente con una cuenta aparte sin permisos de administrador: la URL por sí sola no es un límite de permisos, y una sesión de ad
- Cuando una URL expone Device control, el servidor también ofrece homeassistant://assist/context-snapshot, una instantánea de solo lectura del estado actual de tus entidades expuestas: el equivalente oficial más cercano al estado unificado que describe este artículo.
- Revisa primero las [entidades expuestas](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/): por defecto, Assist recibe automáticamente las entidades nuevas de tipos comunes, incluidas las puertas de garaje y los sensores de movimiento o presencia. Las cerraduras y las central
- Una aplicación de IA alojada en la nube necesita que tu instancia sea accesible desde internet, y lo que lee se envía a ese proveedor. Para que los datos se queden en casa, ejecuta el modelo de IA y el cliente en tu propia red.
- Qué recuerda el gemelo: estado actual e historial
- **Una instantánea del estado actual no puede decirte qué cambió desde que saliste. Para eso hace falta un historial, que Home Assistant registra aparte de los estados actuales.**
- Por defecto, el Recorder conserva el historial detallado de tus entidades durante 10 días y después lo purga.
- Los sensores con clase de estado measurement, total o total_increasing tienen además estadísticas a largo plazo: valores por hora que no se purgan automáticamente.
- La instantánea de contexto solo cubre el estado actual. El panel Historial muestra valores pasados, y el conjunto de herramientas «Home Assistant» puede leer registros e historial. Su herramienta de historial devuelve estadísticas, no cambios individuales como la apertura de una puerta.
- El historial puede revelar cuándo había gente en casa y cuándo se abrieron puertas, así que trátalo como información sensible: excluye del Recorder las entidades que no necesites y protege tus copias de seguridad.
- [Documentación del historial](https://www.home-assistant.io/integrations/history/) y [documentación del Recorder](https://www.home-assistant.io/integrations/recorder/): las fuentes de esta sección.
- **El beneficio práctico es responder o automatizar en torno a preguntas de toda la casa — "¿está todo normal?", "¿qué cambió desde que salí?" — que requieren sintetizar muchas entidades juntas, en lugar de comprobarlas una a una.** Las preguntas sobre qué cambió necesitan el historial guardado, no s
- No conocemos ningún producto consolidado que ofrezca el modelo de estado combinado que se describe aquí. Este artículo describe un patrón de arquitectura que ensamblas a partir de piezas existentes (Home Assistant, fusión de sensores, un LLM local), no una referencia de producto específica.
- No — este artículo cubre un concepto de modelo de datos (combinar el estado en vivo), no una representación visual/espacial, que es una idea distinta y separada a veces también llamada "gemelo digital". Las aplicaciones que se ofrecen con ese nombre pueden ser vistas 3D: la app de Homey [Digital Twi
- En parte. Cuando una URL del servidor MCP de Home Assistant expone Device control, ofrece una instantánea de contexto de solo lectura de tus entidades expuestas. Solo cubre el estado actual, sin historial ni predicción.
- ¿Necesito fusión de sensores para tener un gemelo digital?
- No estrictamente, pero la fusión de sensores (ver esa guía) proporciona parte de la capa de señal derivada que hace que un modelo combinado sea más útil que los estados brutos de entidades individuales por sí solos.
- No — este artículo cubre un concepto de modelo de datos (combinar el estado en vivo), no una representación visual/espacial, que es una idea distinta y separada a veces también llamada "gemelo digital". Las aplicaciones que se ofrecen con ese nombre pueden ser vistas 3D: la app de Homey Digital Twin
- Sí — un LLM local con acceso a tu lista de entidades ya puede responder directamente algunas preguntas combinadas sobre toda la casa, lo cual es una versión básica del patrón descrito aquí.
- ¿Vale la pena construir esto para un hogar inteligente típico?
- Es más relevante para configuraciones avanzadas con muchas entidades y fusión de sensores existente, donde combinar datos manualmente sería tedioso. Para una configuración más pequeña, comprobar directamente unas pocas entidades puede ser más simple que construir este patrón.
- En parte. Cuando una URL del servidor MCP de Home Assistant expone Device control, ofrece una instantánea de contexto de solo lectura de tus entidades expuestas. Solo cubre el estado actual, sin historial ni predicción.
- **Um gêmeo digital da casa é um modelo combinado e ao vivo do estado dela: entidades, leituras de sensores e sinais derivados que uma automação ou um LLM local podem consultar em conjunto.** É um padrão emergente que você monta sobre o Home Assistant, não um produto que se compra.
- Agora mesmo, sua casa inteligente tem dezenas de pedaços de informação separados — a porta está trancada, a sala está ocupada, qual é a temperatura. Um gêmeo digital é a ideia de combinar tudo isso em uma única imagem ao vivo da sua casa, para que um assistente de IA local possa responder a uma perg
- A máquina de estados do Home Assistant já guarda o estado atual de cada entidade — o conceito de gêmeo trata em grande parte de agregar e consultar esses dados juntos, não de criar novos dados de origem.
- **A integração oficial Servidor MCP do Home Assistant (introduzida na versão 2025.2) já fornece parte da infraestrutura. Ela tem dois conjuntos de ferramentas de IA integrados: “Device control”, que lê e controla apenas as entidades que você expõe aos assistentes de voz, e “Home Assistant”, que lê t
- Com as configurações padrão, a URL principal (/api/mcp) oferece todos os conjuntos de ferramentas e exige uma conta de administrador. Um cliente conectado ali não fica limitado à sua lista de exposição do Assist e pode alterar coisas. Instalações antigas podem ser diferentes, então confira em Config
- Para limitar um cliente às entidades expostas, conecte-o à URL do Device control (/api/mcp/assist). Ele ainda pode controlar esses dispositivos. Entre no cliente com uma conta separada sem direitos de administrador: a URL sozinha não é um limite de permissão, e um login de administrador também pode 
- Quando uma URL expõe o Device control, o servidor também oferece homeassistant://assist/context-snapshot, um instantâneo somente leitura do estado atual das entidades expostas — o equivalente oficial mais próximo do estado unificado descrito neste artigo.
- Revise primeiro as [entidades expostas](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/): por padrão, o Assist recebe automaticamente as entidades novas de tipos comuns, incluindo portões de garagem e sensores de movimento ou presença. Fechaduras e centrais de alarme não são
- Um aplicativo de IA hospedado na nuvem exige que sua instância seja acessível pela internet, e o que ele lê é enviado a esse provedor. Para manter os dados em casa, execute o modelo de IA e o cliente na sua própria rede.
- O que o gêmeo lembra: estado atual e histórico
- **Um instantâneo do estado atual não diz o que mudou desde que você saiu. Para isso é preciso histórico, que o Home Assistant registra separadamente dos estados atuais.**
- Por padrão, o Recorder mantém o histórico detalhado das entidades por 10 dias e depois o apaga.
- Sensores com classe de estado measurement, total ou total_increasing também têm estatísticas de longo prazo: valores por hora que não são apagados automaticamente.
- O instantâneo de contexto cobre apenas o estado atual. O painel Histórico mostra valores passados, e o conjunto de ferramentas “Home Assistant” pode ler registros e histórico. A ferramenta de histórico dele retorna estatísticas, não mudanças individuais como a abertura de uma porta.
- O histórico pode mostrar quando havia pessoas em casa e quando portas foram abertas, por isso trate-o como dado sensível: exclua do Recorder as entidades desnecessárias e proteja seus backups.
- [Documentação do histórico](https://www.home-assistant.io/integrations/history/) e [documentação do Recorder](https://www.home-assistant.io/integrations/recorder/) — as fontes desta seção.
- **O benefício prático é responder ou automatizar em torno de perguntas sobre a casa inteira — "está tudo normal", "o que mudou desde que eu saí" — que exigem sintetizar muitas entidades em conjunto, em vez de verificá-las uma de cada vez.** Perguntas sobre o que mudou precisam do histórico armazenad
- Não conhecemos nenhum produto consolidado que entregue o modelo de estado combinado descrito aqui. Este artigo descreve um padrão de arquitetura que você monta a partir de peças já existentes (Home Assistant, fusão de sensores, um LLM local), não uma referência de produto específica.
- Não — este artigo trata de um conceito de modelo de dados (combinar o estado ao vivo), não uma representação visual/espacial, que é uma ideia diferente e separada, às vezes também chamada de "gêmeo digital". Aplicativos oferecidos com esse nome podem ser visões 3D: o app da Homey [Digital Twin](http
- Em parte. Quando uma URL do servidor MCP do Home Assistant expõe o Device control, ele oferece um instantâneo de contexto somente leitura das entidades expostas. Cobre apenas o estado atual, sem histórico nem previsão.
- Preciso de fusão de sensores para ter um gêmeo digital?
- Não estritamente, mas a fusão de sensores (veja esse guia) fornece parte da camada de sinal derivado que torna um modelo combinado mais útil do que apenas os estados brutos de entidades individuais.
- Não — este artigo trata de um conceito de modelo de dados (combinar o estado ao vivo), não uma representação visual/espacial, que é uma ideia diferente e separada, às vezes também chamada de "gêmeo digital". Aplicativos oferecidos com esse nome podem ser visões 3D: o app da Homey Digital Twin, por e
- Sim — um LLM local com acesso à sua lista de entidades já pode responder diretamente a algumas perguntas combinadas sobre a casa inteira, o que é uma versão básica do padrão descrito aqui.
- Vale a pena construir isso para uma casa inteligente típica?
- É mais relevante para configurações avançadas com muitas entidades e fusão de sensores já existente, onde combinar dados manualmente seria tedioso. Para uma configuração menor, verificar diretamente algumas entidades pode ser mais simples do que construir esse padrão.
- Em parte. Quando uma URL do servidor MCP do Home Assistant expõe o Device control, ele oferece um instantâneo de contexto somente leitura das entidades expostas. Cobre apenas o estado atual, sem histórico nem previsão.
- **التوأم الرقمي للمنزل نموذج حي ومجمّع لحالة منزلك: كيانات وقراءات حساسات وإشارات مشتقة يمكن لأتمتة أو نموذج لغوي محلي الاستعلام عنها معًا.** إنه نمط ناشئ تبنيه فوق Home Assistant، وليس منتجًا تشتريه.
- الآن، يحتوي منزلك الذكي على عشرات المعلومات المنفصلة — هل الباب مقفل، هل غرفة المعيشة مشغولة، ما هي درجة الحرارة. التوأم الرقمي هو فكرة دمج كل ذلك في صورة حية واحدة لمنزلك، بحيث يمكن لمساعد ذكاء اصطناعي محلي الإجابة على سؤال مثل "هل كل شيء طبيعي الآن" من خلال النظر إلى الصورة الكاملة دفعة واحدة، بدل
- تحتفظ آلة الحالات في Home Assistant بالفعل بالحالة الحالية لكل كيان — مفهوم التوأم يتعلق إلى حد كبير بتجميع تلك البيانات والاستعلام عنها معًا، وليس بإنشاء بيانات مصدرية جديدة.
- **يوفّر تكامل MCP Server الرسمي في Home Assistant (أُدخل في الإصدار 2025.2) جزءًا من البنية التحتية بالفعل. وفيه مجموعتان مدمجتان من أدوات الذكاء الاصطناعي: «Device control» التي تقرأ وتتحكم فقط في الكيانات التي تتيحها للمساعدات الصوتية، و«Home Assistant» التي تقرأ جميع الكيانات والسجلات والتاريخ وي
- بالإعدادات الافتراضية يقدّم الرابط الرئيسي (/api/mcp) جميع مجموعات الأدوات ويشترط حساب مسؤول. والعميل المتصل به لا يقتصر على قائمة الإتاحة في Assist ويمكنه إجراء تغييرات. قد تختلف التثبيتات الأقدم، فتحقق من الإعدادات > النظام > الذكاء الاصطناعي. أدوات Home Assistant لا تطلب التأكيد بنفسها، فأبقِ طلب
- لقصر العميل على الكيانات المتاحة، صِله برابط Device control (/api/mcp/assist). ويبقى قادرًا على التحكم في تلك الأجهزة. سجّل دخول العميل بحساب منفصل دون صلاحيات المسؤول: الرابط وحده ليس حدًّا للصلاحيات، ودخول المسؤول يمكنه استخدام الروابط الأخرى أيضًا. وللوصول للقراءة فقط، استخدم الرابط الرئيسي مع إي
- عندما يتيح رابطٌ مجموعة Device control، يوفّر الخادم أيضًا homeassistant://assist/context-snapshot، وهي لقطة للقراءة فقط للحالة الحالية لكياناتك المتاحة — وأقرب مكافئ رسمي للحالة الموحّدة التي يصفها هذا المقال.
- راجع أولًا [الكيانات المتاحة](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/): افتراضيًا تُتاح لـ Assist تلقائيًا الكيانات الجديدة من الأنواع الشائعة، ومنها أبواب المرآب وحساسات الحركة أو الوجود. أما الأقفال ولوحات الإنذار فلا تُتاح تلقائيًا. أما حساسات حالة القفل فتُتاح تل
- يحتاج تطبيق الذكاء الاصطناعي المستضاف في السحابة إلى أن يكون نظامك قابلًا للوصول من الإنترنت، وما يقرؤه يُرسل إلى ذلك المزوّد. ولإبقاء البيانات في المنزل، شغّل نموذج الذكاء الاصطناعي والعميل داخل شبكتك.
- ما يتذكره التوأم: الحالة الحالية والسجل
- **لا يمكن للقطة الحالة الحالية أن تخبرك بما تغير منذ أن غادرت. يتطلب ذلك سجلًا يدوّنه Home Assistant منفصلًا عن الحالات الحالية.**
- افتراضيًا يحتفظ Recorder بالسجل المفصل لكياناتك لمدة 10 أيام ثم يحذفه.
- الحساسات ذات فئة الحالة measurement أو total أو total_increasing لها أيضًا إحصاءات طويلة المدى: قيم لكل ساعة لا تُحذف تلقائيًا.
- لقطة السياق تغطي الحالة الحالية فقط. تعرض لوحة السجل القيم السابقة، ويمكن لمجموعة أدوات «Home Assistant» قراءة السجلات والتاريخ. لكن أداة السجل فيها تُرجع إحصاءات، لا تغييرات فردية مثل فتح باب.
- قد يكشف السجل متى كان أحد في المنزل ومتى فُتحت الأبواب، فتعامل معه كبيانات حساسة: استبعد من Recorder الكيانات التي لا تحتاجها واحمِ نسخك الاحتياطية.
- [وثائق السجل](https://www.home-assistant.io/integrations/history/) و[وثائق Recorder](https://www.home-assistant.io/integrations/recorder/) — مصدرا هذا القسم.
- **الفائدة العملية هي الإجابة على أسئلة تخص المنزل بأكمله أو الأتمتة حولها — "هل كل شيء طبيعي"، "ما الذي تغير منذ أن غادرت" — وهي أسئلة تتطلب توليف العديد من الكيانات معًا، بدلاً من التحقق منها واحدة تلو الأخرى.** الأسئلة عمّا تغير تحتاج إلى سجل محفوظ، لا إلى الحالة الحالية وحدها.
- لا نعرف منتجًا راسخًا يقدّم نموذج الحالة المجمّعة الموصوف هنا. يصف هذا المقال نمط بنية معمارية تجمعه من قطع موجودة (Home Assistant، دمج الحساسات، نموذج لغوي محلي كبير)، وليس رقم منتج محدد.
- لا — يغطي هذا المقال مفهوم نموذج بيانات (تجميع الحالة الحية)، وليس تمثيلاً مرئيًا/مكانيًا، وهو فكرة مختلفة ومنفصلة تُسمى أحيانًا أيضًا "توأمًا رقميًا". وقد تكون التطبيقات المطروحة بهذا الاسم عروضًا ثلاثية الأبعاد: فتطبيق Homey المسمى [Digital Twin](https://homey.app/en-us/app/eu.paulkok.digitaltwin/
- جزئيًا. عندما يتيح رابط من خادم MCP في Home Assistant مجموعة Device control، فإنه يقدّم لقطة سياق للقراءة فقط لكياناتك المتاحة. وهي تغطي الحالة الحالية فقط، دون سجل أو تنبؤ.
- هل أحتاج إلى دمج الحساسات لامتلاك توأم رقمي؟
- ليس بالضرورة، لكن دمج الحساسات (راجع ذلك الدليل) يوفر جزءًا من طبقة الإشارة المشتقة التي تجعل النموذج المجمّع أكثر فائدة من مجرد حالات الكيانات الفردية الخام وحدها.
- لا — يغطي هذا المقال مفهوم نموذج بيانات (تجميع الحالة الحية)، وليس تمثيلاً مرئيًا/مكانيًا، وهو فكرة مختلفة ومنفصلة تُسمى أحيانًا أيضًا "توأمًا رقميًا". وقد تكون التطبيقات المطروحة بهذا الاسم عروضًا ثلاثية الأبعاد: فتطبيق Homey المسمى Digital Twin مثلًا يعرض حالات الأجهزة داخل نموذج ثلاثي الأبعاد لمن
- نعم — يمكن لنموذج لغوي محلي كبير لديه وصول إلى قائمة كياناتك أن يجيب بالفعل بشكل مباشر على بعض الأسئلة المجمّعة الخاصة بالمنزل بأكمله، وهي نسخة أساسية من النمط الموصوف هنا.
- هل يستحق بناء هذا لمنزل ذكي نموذجي؟
- إنه أكثر أهمية للإعدادات المتقدمة التي تضم العديد من الكيانات ودمج حساسات قائم بالفعل، حيث سيكون دمج البيانات يدويًا مملاً. بالنسبة لإعداد أصغر، قد يكون التحقق مباشرة من بضعة كيانات أبسط من بناء هذا النمط.
- جزئيًا. عندما يتيح رابط من خادم MCP في Home Assistant مجموعة Device control، فإنه يقدّم لقطة سياق للقراءة فقط لكياناتك المتاحة. وهي تغطي الحالة الحالية فقط، دون سجل أو تنبؤ.
- **홈 디지털 트윈은 엔티티, 센서 값, 파생 신호를 결합해 자동화나 로컬 LLM이 함께 조회할 수 있게 만든 실시간 집 상태 모델입니다.** 구매하는 제품이 아니라 Home Assistant 위에 직접 구성하는 신흥 패턴입니다.
- 지금 당신의 스마트홈에는 문이 잠겼는지, 거실에 사람이 있는지, 온도가 몇 도인지 등 수십 개의 개별 정보가 흩어져 있습니다. 디지털 트윈이란 이 모든 것을 집의 하나의 실시간 그림으로 결합한다는 아이디어로, 로컬 AI 어시스턴트가 "지금 모든 게 정상인가"와 같은 질문에 당신이나 자동화가 각 항목을 개별적으로 확인하는 대신 전체 그림을 한 번에 보고 답할 수 있게 합니다.
- Home Assistant의 상태 머신은 이미 모든 엔티티의 현재 상태를 보관합니다 — 트윈 개념은 대체로 새로운 소스 데이터를 만드는 것이 아니라 이 데이터를 함께 집계하고 조회하는 것입니다.
- **Home Assistant의 공식 MCP 서버 통합(2025.2에서 도입)은 이미 기반 기능의 일부를 제공합니다. 기본 제공 AI 도구 세트는 두 가지입니다. "Device control"은 음성 어시스턴트에 노출한 엔티티만 읽고 제어하며, "Home Assistant"는 모든 엔티티, 로그, 기록을 읽고 어떤 동작이든 수행할 수 있습니다(관리자 전용).**
- 기본 설정에서 메인 URL(/api/mcp)은 모든 도구 세트를 제공하며 관리자 계정이 필요합니다. 여기에 연결한 클라이언트는 Assist 노출 목록에 제한되지 않고 변경도 할 수 있습니다. 예전에 설치한 환경은 다를 수 있으니 설정 > 시스템 > AI에서 확인하세요. Home Assistant 도구 자체는 확인을 요청하지 않으므로 클라이언트의 승인 요청을 켜 두세요.
- 클라이언트를 노출된 엔티티로 제한하려면 Device control URL(/api/mcp/assist)에 연결하세요. 이 경우에도 해당 기기는 제어할 수 있습니다. 클라이언트는 관리자 권한이 없는 별도 계정으로 로그인하세요. URL만으로는 권한 경계가 되지 않으며, 관리자 로그인은 다른 URL도 사용할 수 있습니다. 읽기 전용으로 쓰려면 메인 URL에서 "Expose all AI tools"를 끄고 Device control만 선택한 뒤 "Read-only"를 켜세요. 그 계정이 메인 URL을 사용하려면 설정 > 시스템 > AI에서
- URL이 Device control을 노출하면 서버는 homeassistant://assist/context-snapshot 도 제공합니다. 노출된 엔티티의 현재 상태를 담은 읽기 전용 스냅샷으로, 이 글이 설명하는 통합 상태에 가장 가까운 공식 기능입니다.
- 먼저 [노출된 엔티티](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)를 점검하세요. 기본적으로 흔한 종류의 새 엔티티는 Assist에 자동으로 노출되며, 차고 문과 동작·재실 센서도 포함됩니다. 도어록과 경보 패널은 자동으로 노출되지 않습니다. 다만 잠금 상태 센서는 자동으로 노출됩니다.
- 클라우드에서 호스팅되는 AI 앱을 쓰려면 인스턴스가 인터넷에서 접근 가능해야 하며, 앱이 읽은 내용은 해당 업체로 전송됩니다. 데이터를 집 안에 두려면 AI 모델과 클라이언트를 자신의 네트워크에서 실행하세요.
- **현재 상태 스냅샷만으로는 외출한 뒤 무엇이 바뀌었는지 알 수 없습니다. 그러려면 기록이 필요하며, Home Assistant는 이를 현재 상태와 별도로 저장합니다.**
- 기본적으로 Recorder는 엔티티의 상세 기록을 10일 동안 보관한 뒤 삭제합니다.
- 상태 클래스가 measurement, total, total_increasing인 센서에는 장기 통계도 있습니다. 시간 단위 값이며 자동으로 삭제되지 않습니다.
- 컨텍스트 스냅샷은 현재 상태만 다룹니다. 과거 값은 기록 패널에서 볼 수 있고, "Home Assistant" 도구 세트는 로그와 기록을 읽을 수 있습니다. 다만 기록 도구는 통계를 반환하며, 문 열림 같은 개별 변화는 반환하지 않습니다.
- 기록에는 사람이 집에 있던 시간과 문이 열린 시간이 드러날 수 있으므로 민감한 정보로 다루세요. 필요 없는 엔티티는 Recorder에서 제외하고 백업을 보호하세요.
- [기록 문서](https://www.home-assistant.io/integrations/history/)와 [Recorder 문서](https://www.home-assistant.io/integrations/recorder/) — 이 섹션의 출처입니다.
- **실질적인 이점은 "모든 게 정상인가", "내가 나간 뒤 무엇이 바뀌었나"처럼 여러 엔티티를 하나씩 확인하는 대신 함께 종합해야 하는 집 전체 질문에 답하거나 이를 중심으로 자동화하는 것입니다.** 무엇이 바뀌었는지 묻는 질문에는 현재 상태뿐 아니라 저장된 기록이 필요합니다.
- 이 글에서 설명하는 통합 상태 모델을 제공하는 확립된 제품은 알려진 바가 없습니다. 이 글은 특정 제품 번호가 아니라 기존 요소(Home Assistant, 센서 퓨전, 로컬 LLM)로 조립하는 아키텍처 패턴을 설명합니다.
- 아니요 — 이 글은 데이터 모델 개념(실시간 상태 결합)을 다루며, 때때로 마찬가지로 "디지털 트윈"이라 불리는 별개의 다른 개념인 시각적/공간적 표현이 아닙니다. 이 이름으로 제공되는 앱은 3D 보기일 수도 있습니다. 예를 들어 Homey 앱 [Digital Twin](https://homey.app/ko-kr/app/eu.paulkok.digitaltwin/)은 집의 3D 모델에 기기 상태를 표시합니다.
- 부분적으로 있습니다. Home Assistant MCP 서버의 URL이 Device control을 노출하면, 노출된 엔티티의 읽기 전용 컨텍스트 스냅샷을 제공합니다. 현재 상태만 다루며 기록이나 예측은 없습니다.
- 디지털 트윈을 가지려면 센서 퓨전이 필요한가요?
- 엄격히 필수는 아니지만, 센서 퓨전(해당 가이드 참고)은 결합 모델을 개별 엔티티 상태 원본만보다 더 유용하게 만드는 파생 신호 계층의 일부를 제공합니다.
- 아니요 — 이 글은 데이터 모델 개념(실시간 상태 결합)을 다루며, 때때로 마찬가지로 "디지털 트윈"이라 불리는 별개의 다른 개념인 시각적/공간적 표현이 아닙니다. 이 이름으로 제공되는 앱은 3D 보기일 수도 있습니다. 예를 들어 Homey 앱 Digital Twin은 집의 3D 모델에 기기 상태를 표시합니다.
- 네 — 엔티티 목록에 접근할 수 있는 로컬 LLM은 이미 일부 결합된 집 전체 질문에 직접 답할 수 있으며, 이는 여기서 설명한 패턴의 기본 버전입니다.
- 일반적인 스마트홈에 이것을 구축할 가치가 있나요?
- 엔티티가 많고 기존 센서 퓨전이 있는 고급 설정에서 더 관련성이 높으며, 그런 경우 데이터를 수동으로 결합하는 것은 번거롭습니다. 더 작은 설정에서는 몇 개의 엔티티를 직접 확인하는 것이 이 패턴을 구축하는 것보다 더 간단할 수 있습니다.
- 부분적으로 있습니다. Home Assistant MCP 서버의 URL이 Device control을 노출하면, 노출된 엔티티의 읽기 전용 컨텍스트 스냅샷을 제공합니다. 현재 상태만 다루며 기록이나 예측은 없습니다.

## Removed or replaced lines (refresh 2026-12-18, one justification per line)

Titles, meta descriptions and lead answers of the earlier draft were restored after review (the earlier lead text is the last item of the definition section). Japanese and Chinese Organization author objects were also replaced by authorPerson() (too short for the script to list).

1. "Right now, your smart home has dozens of separate pieces of " - Plain-terms sentence: "AI assistant" corrected to "local AI assistant" (local AI wording rule).
2. "Home Assistant\'s entity registry already represents every d" - Wrong fact: current states are held by the state machine, not the entity registry (developers.home-assistant.io).
3. "**Home Assistant's official MCP Server integration (introduc" - Outdated: the MCP page now describes two built-in tool sets; the Home Assistant set reads all entities.
4. "Per Home Assistant's documentation, a connected client can o" - Safety/fact fix: with default settings the main URL is not limited to the Assist exposure list.
5. "When the configured LLM API includes GetLiveContext, the MCP" - Outdated condition: the snapshot depends on the URL exposing Device control, not on an LLM API including GetLiveContext.
6. "By default only administrator accounts can use the endpoint," - Safety/fact fix: admin requirement and URLs restated with how to restrict a client; cloud and local-client advice kept.
7. "There isn\'t yet an established, dedicated "home digital twi" - Qualified claim: apps named "digital twin" exist, so "no product" is narrowed to the combined state model.
8. "Partly — Home Assistant's MCP Server integration can offer a" - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
9. "https://www.linkedin.com/in/hanskuepper/" - Owner author gate: inline author object replaced by authorPerson() from src/lib/author.ts.
10. "No — this covers a data-model concept, not a visual/spatial " - Schema-only short answer now carries the full visible answer (FAQ parity); nothing lost.
11. "Partly — Home Assistant's MCP Server integration can offer a" - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
12. "Gerade jetzt hat dein Smart Home Dutzende getrennter Informa" - Plain-terms sentence: "AI assistant" corrected to "local AI assistant" (local AI wording rule).
13. "Das Entitätsregister von Home Assistant stellt bereits den a" - Wrong fact: current states are held by the state machine, not the entity registry (developers.home-assistant.io).
14. "**Die offizielle MCP-Server-Integration von Home Assistant (" - Outdated: the MCP page now describes two built-in tool sets; the Home Assistant set reads all entities.
15. "Laut der Dokumentation von Home Assistant kann ein verbunden" - Safety/fact fix: with default settings the main URL is not limited to the Assist exposure list.
16. "Wenn die konfigurierte LLM-API GetLiveContext enthält, biete" - Outdated condition: the snapshot depends on the URL exposing Device control, not on an LLM API including GetLiveContext.
17. "Standardmäßig können nur Administratorkonten den Endpunkt nu" - Safety/fact fix: admin requirement and URLs restated with how to restrict a client; cloud and local-client advice kept.
18. "Es gibt noch kein etabliertes, dediziertes "Home Digital Twi" - Qualified claim: apps named "digital twin" exist, so "no product" is narrowed to the combined state model.
19. "Teilweise — die MCP-Server-Integration von Home Assistant ka" - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
20. "https://www.linkedin.com/in/hanskuepper/" - Owner author gate: inline author object replaced by authorPerson() from src/lib/author.ts.
21. "Nein — das behandelt ein Datenmodell-Konzept, keine visuelle" - Schema-only short answer now carries the full visible answer (FAQ parity); nothing lost.
22. "Teilweise — die MCP-Server-Integration von Home Assistant ka" - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
23. "En ce moment, votre maison connectée dispose de dizaines d'i" - Plain-terms sentence: "AI assistant" corrected to "local AI assistant" (local AI wording rule).
24. "Le registre d'entités de Home Assistant représente déjà l'ét" - Wrong fact: current states are held by the state machine, not the entity registry (developers.home-assistant.io).
25. "**L'intégration officielle Serveur MCP de Home Assistant (in" - Outdated: the MCP page now describes two built-in tool sets; the Home Assistant set reads all entities.
26. "D'après la documentation de Home Assistant, un client connec" - Safety/fact fix: with default settings the main URL is not limited to the Assist exposure list.
27. "Lorsque l'API LLM configurée inclut GetLiveContext, le serve" - Outdated condition: the snapshot depends on the URL exposing Device control, not on an LLM API including GetLiveContext.
28. "Par défaut, seuls les comptes administrateurs peuvent utilis" - Safety/fact fix: admin requirement and URLs restated with how to restrict a client; cloud and local-client advice kept.
29. "Il n'existe pas encore de produit « jumeau numérique de la m" - Qualified claim: apps named "digital twin" exist, so "no product" is narrowed to the combined state model.
30. "En partie — l'intégration Serveur MCP de Home Assistant peut" - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
31. "https://www.linkedin.com/in/hanskuepper/" - Owner author gate: inline author object replaced by authorPerson() from src/lib/author.ts.
32. "Non — cela couvre un concept de modèle de données, pas une r" - Schema-only short answer now carries the full visible answer (FAQ parity); nothing lost.
33. "En partie — l'intégration Serveur MCP de Home Assistant peut" - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
34. "今、あなたのスマートホームには何十もの個別の情報がバラバラに存在しています — ドアは施錠されているか、リビングには人が" - Plain-terms sentence: "AI assistant" corrected to "local AI assistant" (local AI wording rule).
35. "Home Assistantのエンティティレジストリは、すでにあらゆるデバイスとセンサーの現在状態を表しています — ツ" - Wrong fact: current states are held by the state machine, not the entity registry (developers.home-assistant.io).
36. "**Home Assistant 公式の MCP サーバー統合（2025.2 で導入）と Assist の LLM AP" - Outdated: the MCP page now describes two built-in tool sets; the Home Assistant set reads all entities.
37. "Home Assistant のドキュメントによると、接続したクライアントが読み取りや操作をできるのは Assist に" - Safety/fact fix: with default settings the main URL is not limited to the Assist exposure list.
38. "設定した LLM API に GetLiveContext が含まれる場合、MCP サーバーは読み取り専用のリソース h" - Outdated condition: the snapshot depends on the URL exposing Device control, not on an LLM API including GetLiveContext.
39. "既定ではエンドポイントを使えるのは管理者アカウントのみで、クラウド上で動くエージェントを使うにはインスタンスをインターネ" - Safety/fact fix: admin requirement and URLs restated with how to restrict a client; cloud and local-client advice kept.
40. "**これは新興のパターンであり、成熟した製品カテゴリではありません — 洗練された既製の「デジタルツイン」機能を見つける" - Broken sentence ("local and integration") restored to "LLM integration" as in EN.
41. "購入できる確立された専用の「ホームデジタルツイン」製品はまだ存在しません — この記事は特定の製品名ではなく、既存の要素" - Qualified claim: apps named "digital twin" exist, so "no product" is narrowed to the combined state model.
42. "一部あります。設定した LLM API に GetLiveContext が含まれる場合、Home Assistant " - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
43. "いいえ — これはデータモデルの概念を扱っており、視覚的・空間的な表現ではありません。" - Schema-only short answer now carries the full visible answer (FAQ parity); nothing lost.
44. "一部あります。設定した LLM API に GetLiveContext が含まれる場合、Home Assistant " - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
45. "现在，你的智能家居有数十条分散的独立信息——门锁了吗，客厅有人吗，温度是多少。数字孪生的理念是把所有这些整合成你家的一幅" - Plain-terms sentence: "AI assistant" corrected to "local AI assistant" (local AI wording rule).
46. "Home Assistant的实体注册表已经表示了每个设备和传感器的当前状态——数字孪生的概念很大程度上是关于聚合并一起" - Wrong fact: current states are held by the state machine, not the entity registry (developers.home-assistant.io).
47. "**Home Assistant 官方的 MCP 服务器集成（2025.2 版本引入）及其 Assist LLM API" - Outdated: the MCP page now describes two built-in tool sets; the Home Assistant set reads all entities.
48. "根据 Home Assistant 文档，已连接的客户端只能读取或控制已向 Assist 开放的实体——因此你的 Ass" - Safety/fact fix: with default settings the main URL is not limited to the Assist exposure list.
49. "当所配置的 LLM API 包含 GetLiveContext 时，MCP 服务器还会提供一个只读资源 homeassi" - Outdated condition: the snapshot depends on the URL exposing Device control, not on an LLM API including GetLiveContext.
50. "默认情况下只有管理员账户可以使用该端点，云端托管的智能体则需要你的实例可从互联网访问——若以隐私优先，请在自己的网络内本" - Safety/fact fix: admin requirement and URLs restated with how to restrict a client; cloud and local-client advice kept.
51. "目前还没有可以购买的成熟、专门的"家庭数字孪生"产品——本文描述的是一种由现有组件（Home Assistant、传感器" - Qualified claim: apps named "digital twin" exist, so "no product" is narrowed to the combined state model.
52. "部分有——当所配置的 LLM API 包含 GetLiveContext 时，Home Assistant 的 MCP " - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
53. "不是——这讨论的是一个数据模型概念，而不是视觉/空间表示。" - Schema-only short answer now carries the full visible answer (FAQ parity); nothing lost.
54. "部分有——当所配置的 LLM API 包含 GetLiveContext 时，Home Assistant 的 MCP " - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
55. "Ahora mismo, tu hogar inteligente tiene docenas de piezas de" - Plain-terms sentence: "AI assistant" corrected to "local AI assistant" (local AI wording rule).
56. "El registro de entidades de Home Assistant ya representa el " - Wrong fact: current states are held by the state machine, not the entity registry (developers.home-assistant.io).
57. "**La integración oficial Servidor MCP de Home Assistant (int" - Outdated: the MCP page now describes two built-in tool sets; the Home Assistant set reads all entities.
58. "Según la documentación de Home Assistant, un cliente conecta" - Safety/fact fix: with default settings the main URL is not limited to the Assist exposure list.
59. "Cuando la API de LLM configurada incluye GetLiveContext, el " - Outdated condition: the snapshot depends on the URL exposing Device control, not on an LLM API including GetLiveContext.
60. "Por defecto, solo las cuentas de administrador pueden usar e" - Safety/fact fix: admin requirement and URLs restated with how to restrict a client; cloud and local-client advice kept.
61. "Todavía no existe un producto "gemelo digital del hogar" est" - Qualified claim: apps named "digital twin" exist, so "no product" is narrowed to the combined state model.
62. "En parte: la integración Servidor MCP de Home Assistant pued" - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
63. "https://www.linkedin.com/in/hanskuepper/" - Owner author gate: inline author object replaced by authorPerson() from src/lib/author.ts.
64. "No — esto cubre un concepto de modelo de datos, no una repre" - Schema-only short answer now carries the full visible answer (FAQ parity); nothing lost.
65. "En parte: la integración Servidor MCP de Home Assistant pued" - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
66. "Agora mesmo, sua casa inteligente tem dezenas de pedaços de " - Plain-terms sentence: "AI assistant" corrected to "local AI assistant" (local AI wording rule).
67. "O registro de entidades do Home Assistant já representa o es" - Wrong fact: current states are held by the state machine, not the entity registry (developers.home-assistant.io).
68. "**A integração oficial Servidor MCP do Home Assistant (intro" - Outdated: the MCP page now describes two built-in tool sets; the Home Assistant set reads all entities.
69. "Segundo a documentação do Home Assistant, um cliente conecta" - Safety/fact fix: with default settings the main URL is not limited to the Assist exposure list.
70. "Quando a API de LLM configurada inclui GetLiveContext, o ser" - Outdated condition: the snapshot depends on the URL exposing Device control, not on an LLM API including GetLiveContext.
71. "Por padrão, apenas contas de administrador podem usar o endp" - Safety/fact fix: admin requirement and URLs restated with how to restrict a client; cloud and local-client advice kept.
72. "Ainda não existe um produto "gêmeo digital da casa" estabele" - Qualified claim: apps named "digital twin" exist, so "no product" is narrowed to the combined state model.
73. "Em parte — a integração Servidor MCP do Home Assistant pode " - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
74. "https://www.linkedin.com/in/hanskuepper/" - Owner author gate: inline author object replaced by authorPerson() from src/lib/author.ts.
75. "Não — isso trata de um conceito de modelo de dados, não uma " - Schema-only short answer now carries the full visible answer (FAQ parity); nothing lost.
76. "Em parte — a integração Servidor MCP do Home Assistant pode " - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
77. "الآن، يحتوي منزلك الذكي على عشرات المعلومات المنفصلة — هل ال" - Plain-terms sentence: "AI assistant" corrected to "local AI assistant" (local AI wording rule).
78. "سجل الكيانات في Home Assistant يمثل بالفعل الحالة الحالية لك" - Wrong fact: current states are held by the state machine, not the entity registry (developers.home-assistant.io).
79. "**يوفّر تكامل MCP Server الرسمي في Home Assistant (أُدخل في " - Outdated: the MCP page now describes two built-in tool sets; the Home Assistant set reads all entities.
80. "وفق وثائق Home Assistant، لا يستطيع العميل المتصل قراءة أو ا" - Safety/fact fix: with default settings the main URL is not limited to the Assist exposure list.
81. "عندما تتضمن واجهة LLM API المُهيَّأة الأداة GetLiveContext، " - Outdated condition: the snapshot depends on the URL exposing Device control, not on an LLM API including GetLiveContext.
82. "افتراضيًا لا يستطيع استخدام نقطة النهاية إلا حسابات المسؤولي" - Safety/fact fix: admin requirement and URLs restated with how to restrict a client; cloud and local-client advice kept.
83. "لا يوجد بعد منتج "توأم رقمي للمنزل" راسخ ومخصص يمكن شراؤه — " - Qualified claim: apps named "digital twin" exist, so "no product" is narrowed to the combined state model.
84. "جزئيًا — يستطيع تكامل MCP Server في Home Assistant تقديم لقط" - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
85. "https://www.linkedin.com/in/hanskuepper/" - Owner author gate: inline author object replaced by authorPerson() from src/lib/author.ts.
86. "لا — يغطي هذا مفهوم نموذج بيانات، وليس تمثيلاً مرئيًا/مكانيً" - Schema-only short answer now carries the full visible answer (FAQ parity); nothing lost.
87. "جزئيًا — يستطيع تكامل MCP Server في Home Assistant تقديم لقط" - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
88. "지금 당신의 스마트홈에는 문이 잠겼는지, 거실에 사람이 있는지, 온도가 몇 도인지 등 수십 개의 개별 정보가" - Plain-terms sentence: "AI assistant" corrected to "local AI assistant" (local AI wording rule).
89. "Home Assistant의 엔티티 레지스트리는 이미 모든 기기와 센서의 현재 상태를 나타냅니다 — 트윈 개" - Wrong fact: current states are held by the state machine, not the entity registry (developers.home-assistant.io).
90. "**Home Assistant의 공식 MCP 서버 통합(2025.2에서 도입)과 Assist LLM API는" - Outdated: the MCP page now describes two built-in tool sets; the Home Assistant set reads all entities.
91. "Home Assistant 문서에 따르면 연결된 클라이언트는 Assist에 노출된 엔티티만 읽거나 제어할 수" - Safety/fact fix: with default settings the main URL is not limited to the Assist exposure list.
92. "설정된 LLM API에 GetLiveContext가 포함되어 있으면 MCP 서버는 읽기 전용 리소스 home" - Outdated condition: the snapshot depends on the URL exposing Device control, not on an LLM API including GetLiveContext.
93. "기본적으로 관리자 계정만 엔드포인트를 사용할 수 있으며, 클라우드에서 호스팅되는 에이전트는 인스턴스가 인터넷" - Safety/fact fix: admin requirement and URLs restated with how to restrict a client; cloud and local-client advice kept.
94. "아직 구매할 수 있는 확립된 전용 "홈 디지털 트윈" 제품은 없습니다 — 이 글은 특정 제품 번호가 아니라 " - Qualified claim: apps named "digital twin" exist, so "no product" is narrowed to the combined state model.
95. "부분적으로 있습니다. 설정된 LLM API에 GetLiveContext가 포함되어 있으면 Home Assis" - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.
96. "https://www.linkedin.com/in/hanskuepper/" - Owner author gate: inline author object replaced by authorPerson() from src/lib/author.ts.
97. "아니요 — 이는 데이터 모델 개념을 다루며, 시각적/공간적 표현이 아닙니다." - Schema-only short answer now carries the full visible answer (FAQ parity); nothing lost.
98. "네 — 엔티티 목록에 접근할 수 있는 로컬 LLM은 이미 일부 결합된 집 전체 질문에 직접 답할 수 있습니다" - Schema-only short answer now carries the full visible answer (FAQ parity); nothing lost.
99. "부분적으로 있습니다. 설정된 LLM API에 GetLiveContext가 포함되어 있으면 Home Assis" - FAQ answer (visible or schema): same outdated snapshot condition corrected; caveat kept.

## Over-budget replacements (PAGE_UPDATER meta budgets are a mandatory gate; in-budget originals left alone; "over budget" means outside the locale range, too long or too short)

- [en] title: "Home Digital Twin Explained (2026)" (34) -> "Home Digital Twin (2026): What Home Assistant Provides" (54) - over budget
- [en] seoTitle: "Home Digital Twin Explained (2026)" (34) -> "Home Digital Twin (2026): What Home Assistant Provides" (54) - over budget
- [en] headline (follows title): "Home Digital Twin Explained (2026)" (34) -> "Home Digital Twin (2026): What Home Assistant Provides" (54) - over budget
- [en] metaDescription: "Home digital twin explained: a live, unified model of your home\'s state that automations and a local LLM can reason over, built on existing Home Assistant data." (161) -> "A home digital twin is a live model of your home\'s state. What Home Assistant already provides, where its limits are, and what to restrict first." (146) - over budget
- [de] title: "Home Digital Twin erklärt (2026)" (32) -> "Home Digital Twin (2026): Was Home Assistant schon kann" (55) - over budget
- [de] seoTitle: "Home Digital Twin erklärt (2026)" (32) -> "Home Digital Twin (2026): Was Home Assistant schon kann" (55) - over budget
- [de] headline (follows title): "Home Digital Twin erklärt (2026)" (32) -> "Home Digital Twin (2026): Was Home Assistant schon kann" (55) - over budget
- [de] metaDescription: "Home Digital Twin erklärt: ein live aktualisiertes, einheitliches Modell des Zustands deines Zuhauses, über das Automatisierungen und ein lokales LLM nachdenken können, aufbauend auf bestehenden Home-Assistant-Daten." (216) -> "Ein Home Digital Twin ist ein Live-Modell deines Zuhauses. Was Home Assistant schon mitbringt, wo Grenzen liegen und was du einschränken solltest." (146) - over budget
- [fr] title: "Jumeau numérique de la maison expliqué (2026)" (45) -> "Jumeau numérique de la maison avec Home Assistant (2026)" (56) - over budget
- [fr] seoTitle: "Jumeau numérique de la maison expliqué (2026)" (45) -> "Jumeau numérique de la maison avec Home Assistant (2026)" (56) - over budget
- [fr] headline (follows title): "Jumeau numérique de la maison expliqué (2026)" (45) -> "Jumeau numérique de la maison avec Home Assistant (2026)" (56) - over budget
- [fr] metaDescription: "Jumeau numérique de la maison expliqué : un modèle unifié et en temps réel de l'état de votre maison, que les automatisations et un LLM local peuvent exploiter, construit sur les données Home Assistant existantes." (213) -> "Un jumeau numérique de la maison est un modèle en direct de son état. Ce que Home Assistant fournit déjà, ses limites et les accès à restreindre." (145) - over budget
- [ja] title: "ホームデジタルツインを解説（2026年）" (20) -> "ホームデジタルツインとHome Assistant（2026年）" (32) - over budget
- [ja] seoTitle: "ホームデジタルツインを解説（2026年）" (20) -> "ホームデジタルツインとHome Assistant（2026年）" (32) - over budget
- [ja] headline (follows title): "ホームデジタルツインを解説（2026年）" (20) -> "ホームデジタルツインとHome Assistant（2026年）" (32) - over budget
- [zh] title: "家庭数字孪生详解（2026年）" (15) -> "家庭数字孪生：Home Assistant能做什么（2026年）" (32) - over budget
- [zh] seoTitle: "家庭数字孪生详解（2026年）" (15) -> "家庭数字孪生：Home Assistant能做什么（2026年）" (32) - over budget
- [zh] headline (follows title): "家庭数字孪生详解（2026年）" (15) -> "家庭数字孪生：Home Assistant能做什么（2026年）" (32) - over budget
- [zh] metaDescription: "家庭数字孪生详解：一个实时统一的家庭状态模型，自动化和本地LLM可以据此推理，建立在现有的Home Assistant数据之上。" (64) -> "家庭数字孪生是一个实时的全屋状态模型。本文说明Home Assistant目前已经提供哪些基础功能、它的局限在哪里，以及接入AI客户端之前应当先限制哪些访问权限。" (81) - over budget
- [es] title: "Gemelo digital del hogar explicado (2026)" (41) -> "Gemelo digital del hogar (2026) con Home Assistant" (50) - over budget
- [es] seoTitle: "Gemelo digital del hogar explicado (2026)" (41) -> "Gemelo digital del hogar (2026) con Home Assistant" (50) - over budget
- [es] headline (follows title): "Gemelo digital del hogar explicado (2026)" (41) -> "Gemelo digital del hogar (2026) con Home Assistant" (50) - over budget
- [es] metaDescription: "Gemelo digital del hogar explicado: un modelo unificado y en vivo del estado de tu casa sobre el que las automatizaciones y un LLM local pueden razonar, construido sobre datos existentes de Home Assistant." (205) -> "Un gemelo digital del hogar es un modelo en vivo del estado de tu casa. Qué aporta ya Home Assistant, dónde están sus límites y qué restringir primero." (151) - over budget
- [pt] title: "Gêmeo digital da casa explicado (2026)" (38) -> "Gêmeo digital da casa (2026) com o Home Assistant" (49) - over budget
- [pt] seoTitle: "Gêmeo digital da casa explicado (2026)" (38) -> "Gêmeo digital da casa (2026) com o Home Assistant" (49) - over budget
- [pt] headline (follows title): "Gêmeo digital da casa explicado (2026)" (38) -> "Gêmeo digital da casa (2026) com o Home Assistant" (49) - over budget
- [pt] metaDescription: "Gêmeo digital da casa explicado: um modelo unificado e ao vivo do estado da sua casa sobre o qual automações e um LLM local podem raciocinar, construído sobre dados já existentes do Home Assistant." (197) -> "Um gêmeo digital da casa é um modelo ao vivo do estado do imóvel. O que o Home Assistant já oferece, onde estão os limites e o que restringir primeiro." (151) - over budget
- [ar] title: "شرح التوأم الرقمي للمنزل (⁨2026⁩)" (33) -> "التوأم الرقمي للمنزل مع Home Assistant (⁨2026⁩)" (47) - over budget
- [ar] seoTitle: "شرح التوأم الرقمي للمنزل (⁨2026⁩)" (33) -> "التوأم الرقمي للمنزل مع Home Assistant (⁨2026⁩)" (47) - over budget
- [ar] headline (follows title): "شرح التوأم الرقمي للمنزل (⁨2026⁩)" (33) -> "التوأم الرقمي للمنزل مع Home Assistant (⁨2026⁩)" (47) - over budget
- [ko] title: "홈 디지털 트윈 해설 (2026년)" (19) -> "홈 디지털 트윈과 Home Assistant (2026년)" (32) - over budget
- [ko] seoTitle: "홈 디지털 트윈 해설 (2026년)" (19) -> "홈 디지털 트윈과 Home Assistant (2026년)" (32) - over budget
- [ko] headline (follows title): "홈 디지털 트윈 해설 (2026년)" (19) -> "홈 디지털 트윈과 Home Assistant (2026년)" (32) - over budget

## Read time (all 9 locales)

- "6 min read" - read time updated for the longer article (7 min).
- "6 Min. Lesezeit" - read time updated for the longer article (7 min).
- "6 min de lecture" - read time updated for the longer article (7 min).
- "読了時間6分" - read time updated for the longer article (7 min).
- "阅读需6分钟" - read time updated for the longer article (7 min).
- "6 min de lectura" - read time updated for the longer article (7 min).
- "6 min de leitura" - read time updated for the longer article (7 min).
- "6 دقائق للقراءة" - read time updated for the longer article (7 min).
- "6분 소요" - read time updated for the longer article (7 min).

## 2026-12-19 (vs origin/main)
- Wie bekomme ich meinen Grundriss in Home Assistant angezeigt?
- Das ist die Ansichtsebene, die auf denselben Entitäten aufsetzt. Ohne Zusatzsoftware platziert die eingebaute [Picture-Elements-Karte](https://www.home-assistant.io/dashboards/picture-elements/) Symbole, Texte und Schaltflächen nach Koordinaten auf einem Bild, etwa deinem Grundriss. Aus der Communit
- Wie bekomme ich meinen Grundriss in Home Assistant angezeigt?
- Das ist die Ansichtsebene, die auf denselben Entitäten aufsetzt. Ohne Zusatzsoftware platziert die eingebaute Picture-Elements-Karte Symbole, Texte und Schaltflächen nach Koordinaten auf einem Bild, etwa deinem Grundriss. Aus der Community kommen ha-floorplan, das Entitäten mit Objekten einer SVG-Ze
- Home Assistantで自宅の間取り図に機器を表示するには？
- 間取り表示は、同じエンティティの上に載せる「見た目」の層です。追加ソフトなしなら、標準の[Picture elementsカード](https://www.home-assistant.io/dashboards/picture-elements/)で、間取り図などの画像の上に座標を指定してアイコン、文字、ボタンを配置できます。コミュニティ製では、SVG図面の要素にエンティティを割り当てる[ha-floorplan](https://github.com/ExperienceLovelace/ha-floorplan)や、部屋を描いて3Dで表示する[NextFloor](https://git
- Home Assistantで自宅の間取り図に機器を表示するには？
- 間取り表示は、同じエンティティの上に載せる「見た目」の層です。追加ソフトなしなら、標準のPicture elementsカードで、間取り図などの画像の上に座標を指定してアイコン、文字、ボタンを配置できます。コミュニティ製では、SVG図面の要素にエンティティを割り当てるha-floorplanや、部屋を描いて3Dで表示するNextFloorとDioramaがあります。GitHub上の最終更新日（2026年12月19日確認）は、NextFloorが2026年12月16日、Dioramaが2026年12月2日、ha-floorplanが2026年9月13日（3か月以上前）です。この3つは第三者製のた
- Home Assistant에서 우리 집 평면도에 기기를 표시하려면 어떻게 하나요?
- 평면도 화면은 같은 엔티티 위에 얹는 보기 계층입니다. 추가 소프트웨어 없이는 기본 제공 [Picture elements 카드](https://www.home-assistant.io/dashboards/picture-elements/)로 평면도 같은 이미지 위에 좌표를 지정해 아이콘, 글자, 버튼을 배치할 수 있습니다. 커뮤니티 프로젝트로는 SVG 도면의 객체에 엔티티를 연결하는 [ha-floorplan](https://github.com/ExperienceLovelace/ha-floorplan), 방을 직접 그려 3D로 보는 [N
- 삼성 SmartThings 맵 뷰나 LG ThinQ 3D 홈뷰가 홈 디지털 트윈인가요?
- 두 기능은 평면도 위에서 기기를 보고 다루는 제조사 앱 화면이며, 이 글이 말하는 "자동화나 로컬 LLM이 조회하는 상태 모델"과는 초점이 다릅니다. [삼성 영국 지원 페이지](https://www.samsung.com/uk/support/apps-services/what-is-the-smartthings-map-view/)(2024년 12월 10일 갱신)에 따르면 SmartThings 맵 뷰는 평면도를 가상 이미지로 만들어 연결 기기를 모아 실시간으로 보여주며, 휴대폰은 Android 10 이상(RAM 6GB 이상) 또는 iOS 
- Home Assistant에서 우리 집 평면도에 기기를 표시하려면 어떻게 하나요?
- 평면도 화면은 같은 엔티티 위에 얹는 보기 계층입니다. 추가 소프트웨어 없이는 기본 제공 Picture elements 카드로 평면도 같은 이미지 위에 좌표를 지정해 아이콘, 글자, 버튼을 배치할 수 있습니다. 커뮤니티 프로젝트로는 SVG 도면의 객체에 엔티티를 연결하는 ha-floorplan, 방을 직접 그려 3D로 보는 NextFloor와 Diorama가 있습니다. GitHub 기준 마지막 업데이트(2026년 12월 19일 확인)는 NextFloor 2026년 12월 16일, Diorama 2026년 12월 2일, ha-floo
- 삼성 SmartThings 맵 뷰나 LG ThinQ 3D 홈뷰가 홈 디지털 트윈인가요?
- 두 기능은 평면도 위에서 기기를 보고 다루는 제조사 앱 화면이며, 이 글이 말하는 "자동화나 로컬 LLM이 조회하는 상태 모델"과는 초점이 다릅니다. 삼성 영국 지원 페이지(2024년 12월 10일 갱신)에 따르면 SmartThings 맵 뷰는 평면도를 가상 이미지로 만들어 연결 기기를 모아 실시간으로 보여주며, 휴대폰은 Android 10 이상(RAM 6GB 이상) 또는 iOS 16 이상(RAM 3GB 이상, A12 Bionic 이상) 등의 조건이 있습니다. LG ThinQ의 3D 홈뷰는 2024년 8월 27일 출시 안내 기준으로
