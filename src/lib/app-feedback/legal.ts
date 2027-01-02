// Privacy section and content rules, 9 languages. Change all languages together.
import type { Lang } from './labels'

export const LEGAL: Record<Lang, { privacyTitle: string; privacy: string[]; rulesTitle: string; rules: string[] }> = {
 "en": {
  "privacyTitle": "App feedback",
  "privacy": [
   "When you send feedback about an app, we store your text, whether the app works for you and any optional details (system, memory, graphics chip, model, speed, language, whether you say you made the app) and, if you give one, a name or nickname. No account and no email address are needed.",
   "Approved feedback and messages to makers are public: they appear with date, hardware details and name, can be indexed by search engines and may remain in caches after deletion. We may pass them to the maker of the app. Do not include personal data about yourself or others, or health information. You must be at least 16 to give a name.",
   "Before your text is sent, an AI service from Anthropic checks it for spelling and grammar. You see the result and choose which version to send; this step saves nothing.",
   "An AI service from Anthropic checks whether your text is about the app, readable and specific; it does not judge whether your opinion is positive or negative. If it fails, you are told why and can change it or ask for a human review. A person approves every entry. Approved text is translated by the same service.",
   "Votes (\"runs on my machine\", \"I use this\") are stored with the app. To limit abuse and repeat votes we process a one-way hash of your IP address. We count, without identifying you, whether the form was opened, started and sent, and which field was touched last.",
   "Legal basis: publishing and translating, your consent (Art. 6(1)(a) GDPR); checking and abuse protection, our legitimate interest (Art. 6(1)(f) GDPR). Processors: Neon (database), Anthropic (check and translation), Vercel (hosting), Upstash (rate limiting); some are based in the United States.",
   "Unpublished feedback is deleted after 90 days and IP hashes of feedback after 30 days; published feedback stays until removed. Use your private deletion link or write to hello@promptquorum.com. The IP hash stored with a vote stays as long as the vote. You can withdraw consent at any time."
  ],
  "rulesTitle": "Content rules for app feedback",
  "rules": [
   "We publish feedback about the app on that page, based on your own use, with something concrete: what you did, what happened, on which hardware. Praise and criticism are treated alike.",
   "We do not publish insults, harassment or hate; accusations of crimes or dishonesty; personal data about others; advertising, links or paid or rewarded feedback; text about another product, or text that only says an app is great or bad.",
   "If you make, sell or are paid by the app you write about, or a competing one, say so. Only entries sent through a maker link are labelled \"From the maker\".",
   "An AI check runs first, then a person approves each entry. We do not verify that authors have used the app. Feedback does not change rankings.",
   "Translations are made by machine and can contain errors; the original counts. We may correct spelling and grammar; the meaning is never changed. You allow us to show, translate and quote it on PromptQuorum.",
   "We may refuse or remove entries that break these rules. To report an entry use \"Report\" or write to hello@promptquorum.com. We check reports. If your entry is removed or not published, you can ask us to look again."
  ]
 },
 "de": {
  "privacyTitle": "App-Feedback",
  "privacy": [
   "Wenn Sie Feedback zu einer App senden, speichern wir Ihren Text, ob die App bei Ihnen funktioniert, freiwillige Angaben (System, Arbeitsspeicher, Grafikchip, Modell, Geschwindigkeit, Sprache, ob Sie sich als Entwickler bezeichnen) und, falls angegeben, einen Namen oder Spitznamen. Ein Konto oder eine E-Mail-Adresse ist nicht nötig.",
   "Freigegebenes Feedback und Nachrichten an Entwickler sind öffentlich: Sie erscheinen mit Datum, Hardwareangaben und Name, können von Suchmaschinen erfasst werden und auch nach der Löschung in Zwischenspeichern bleiben. Wir können sie an den Entwickler der App weitergeben. Bitte keine personenbezogenen Daten über sich oder andere und keine Gesundheitsangaben. Für die Angabe eines Namens müssen Sie mindestens 16 Jahre alt sein.",
   "Vor dem Absenden prüft ein KI-Dienst von Anthropic Rechtschreibung und Grammatik Ihres Textes. Sie sehen das Ergebnis und wählen, welche Fassung gesendet wird; dieser Schritt speichert nichts.",
   "Ein KI-Dienst von Anthropic prüft, ob Ihr Text die App betrifft, verständlich und konkret ist; ob Ihre Meinung positiv oder negativ ist, bewertet er nicht. Bei Ablehnung erfahren Sie den Grund und können den Text ändern oder eine Prüfung durch einen Menschen verlangen. Jeder Beitrag wird von einem Menschen freigegeben. Freigegebene Texte übersetzt derselbe Dienst.",
   "Stimmen (\"läuft auf meinem Rechner\", \"nutze ich\") werden mit der App gespeichert. Gegen Missbrauch und Mehrfachstimmen verarbeiten wir einen Einweg-Hash Ihrer IP-Adresse. Ohne Sie zu identifizieren zählen wir, ob das Formular geöffnet, begonnen und abgesendet wurde und welches Feld zuletzt berührt wurde.",
   "Rechtsgrundlage: Veröffentlichung und Übersetzung mit Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO); Prüfung und Missbrauchsschutz aus berechtigtem Interesse (Art. 6 Abs. 1 lit. f DSGVO). Auftragsverarbeiter: Neon (Datenbank), Anthropic (Prüfung und Übersetzung), Vercel (Hosting), Upstash (Begrenzung der Zugriffe); einige haben ihren Sitz in den USA.",
   "Nicht veröffentlichtes Feedback wird nach 90 Tagen gelöscht, IP-Hashes zu Beiträgen nach 30 Tagen; veröffentlichtes Feedback bleibt bis zur Entfernung. Nutzen Sie Ihren persönlichen Löschlink oder schreiben Sie an hello@promptquorum.com. Der zu einer Stimme gespeicherte IP-Hash bleibt so lange wie die Stimme. Die Einwilligung können Sie jederzeit widerrufen."
  ],
  "rulesTitle": "Inhaltsregeln für App-Feedback",
  "rules": [
   "Wir veröffentlichen Feedback zur App der jeweiligen Seite, aus eigener Nutzung und mit etwas Konkretem: was Sie getan haben, was passiert ist, auf welcher Hardware. Lob und Kritik werden gleich behandelt.",
   "Nicht veröffentlicht werden Beleidigungen, Belästigung oder Hass; Vorwürfe von Straftaten oder Unehrlichkeit; personenbezogene Daten anderer; Werbung, Links oder bezahltes bzw. belohntes Feedback; Texte zu anderen Produkten oder Texte, die nur sagen, eine App sei toll oder schlecht.",
   "Wenn Sie die App, über die Sie schreiben, oder eine konkurrierende herstellen, verkaufen oder dafür bezahlt werden, sagen Sie es. Nur Beiträge über einen Entwicklerlink tragen die Kennzeichnung \"Vom Entwickler\".",
   "Zuerst prüft eine KI, dann gibt ein Mensch jeden Beitrag frei. Wir prüfen nicht, ob die Verfasser die App genutzt haben. Feedback ändert keine Rangfolge.",
   "Übersetzungen sind maschinell und können Fehler enthalten; maßgeblich ist das Original. Wir können Rechtschreibung und Grammatik korrigieren; der Sinn wird nie verändert. Sie erlauben uns, ihn auf PromptQuorum zu zeigen, zu übersetzen und zu zitieren.",
   "Beiträge, die gegen diese Regeln verstoßen, können wir ablehnen oder entfernen. Zum Melden nutzen Sie \"Melden\" oder schreiben Sie an hello@promptquorum.com. Wir prüfen Meldungen. Wird Ihr Beitrag entfernt oder nicht veröffentlicht, können Sie eine erneute Prüfung verlangen."
  ]
 },
 "fr": {
  "privacyTitle": "Avis sur les applications",
  "privacy": [
   "Quand vous envoyez un avis, nous enregistrons votre texte, si l'application fonctionne chez vous, les détails facultatifs (système, mémoire, puce graphique, modèle, vitesse, langue, si vous déclarez en être le créateur) et, si vous le donnez, un nom ou pseudo. Aucun compte ni adresse e-mail n'est requis.",
   "Les avis approuvés et les messages aux créateurs sont publics : ils apparaissent avec la date, le matériel et le nom, peuvent être indexés par les moteurs de recherche et rester en cache après suppression. Nous pouvons les transmettre au créateur de l'application. N'indiquez aucune donnée personnelle sur vous ou autrui ni information de santé. Il faut avoir au moins 16 ans pour indiquer un nom.",
   "Avant l’envoi, un service d’IA d’Anthropic vérifie l’orthographe et la grammaire du texte. Vous voyez le résultat et choisissez la version à envoyer ; cette étape n’enregistre rien.",
   "Un service d'IA d'Anthropic vérifie que le texte porte sur l'application, est lisible et précis ; il ne juge pas si l'opinion est positive ou négative. En cas de refus, vous en connaissez la raison et pouvez modifier le texte ou demander une relecture humaine. Une personne approuve chaque contribution. Les textes approuvés sont traduits par le même service.",
   "Les votes (\"fonctionne sur ma machine\", \"je l'utilise\") sont enregistrés avec l'application. Pour limiter les abus et les votes répétés, nous traitons une empreinte à sens unique de votre adresse IP. Sans vous identifier, nous comptons si le formulaire a été ouvert, commencé et envoyé, et le dernier champ touché.",
   "Base légale : publication et traduction, votre consentement (art. 6(1)(a) RGPD) ; contrôle et protection contre les abus, notre intérêt légitime (art. 6(1)(f)). Sous-traitants : Neon (base de données), Anthropic (contrôle et traduction), Vercel (hébergement), Upstash (limitation) ; certains sont établis aux États-Unis.",
   "Les avis non publiés sont supprimés après 90 jours et les empreintes IP des avis après 30 jours ; les avis publiés restent jusqu'à leur retrait. Utilisez votre lien de suppression privé ou écrivez à hello@promptquorum.com. L'empreinte IP enregistrée avec un vote est conservée aussi longtemps que le vote. Vous pouvez retirer votre consentement à tout moment."
  ],
  "rulesTitle": "Règles de contenu des avis",
  "rules": [
   "Nous publions des avis sur l'application de la page, fondés sur votre propre usage et concrets : ce que vous avez fait, ce qui s'est passé, sur quel matériel. Éloges et critiques sont traités de la même façon.",
   "Nous ne publions pas les insultes, le harcèlement ou la haine ; les accusations de délit ou de malhonnêteté ; les données personnelles d'autrui ; la publicité, les liens ou les avis payés ou récompensés ; les textes sur un autre produit ou qui disent seulement que c'est génial ou nul.",
   "Si vous créez, vendez ou êtes payé par l'application dont vous parlez, ou une concurrente, dites-le. Seuls les envois via un lien créateur portent la mention \"Du créateur\".",
   "Un contrôle par IA précède l'approbation par une personne. Nous ne vérifions pas que les auteurs ont utilisé l'application. Les avis ne changent pas les classements.",
   "Les traductions sont automatiques et peuvent contenir des erreurs ; l'original fait foi. Nous pouvons corriger l’orthographe et la grammaire ; le sens n’est jamais modifié. Vous nous autorisez à l'afficher, le traduire et le citer sur PromptQuorum.",
   "Nous pouvons refuser ou retirer les contributions contraires à ces règles. Pour en signaler une, utilisez \"Signaler\" ou écrivez à hello@promptquorum.com. Nous vérifions les signalements. En cas de retrait ou de refus, vous pouvez demander un nouvel examen."
  ]
 },
 "es": {
  "privacyTitle": "Opiniones sobre apps",
  "privacy": [
   "Cuando envías una opinión guardamos tu texto, si la app te funciona, los detalles opcionales (sistema, memoria, chip gráfico, modelo, velocidad, idioma, si dices ser el creador) y, si lo das, un nombre o apodo. No hace falta cuenta ni correo.",
   "Las opiniones aprobadas y los mensajes a creadores son públicos: aparecen con fecha, equipo y nombre, pueden indexarse en buscadores y permanecer en cachés tras borrarse. Podemos remitirlos al creador de la app. No incluyas datos personales tuyos o ajenos ni información de salud. Para dar un nombre debes tener al menos 16 años.",
   "Antes del envío, un servicio de IA de Anthropic revisa la ortografía y la gramática del texto. Ves el resultado y eliges qué versión enviar; este paso no guarda nada.",
   "Un servicio de IA de Anthropic comprueba que el texto trate de la app, se entienda y sea concreto; no juzga si la opinión es positiva o negativa. Si no pasa, sabrás por qué y podrás cambiarlo o pedir revisión humana. Una persona aprueba cada aportación. El mismo servicio traduce los textos aprobados.",
   "Los votos (\"funciona en mi equipo\", \"lo uso\") se guardan con la app. Para limitar abusos y votos repetidos tratamos un hash unidireccional de tu dirección IP. Sin identificarte, contamos si el formulario se abrió, se empezó y se envió, y el último campo tocado.",
   "Base jurídica: publicar y traducir, tu consentimiento (art. 6.1.a RGPD); revisar y evitar abusos, nuestro interés legítimo (art. 6.1.f). Encargados: Neon (base de datos), Anthropic (revisión y traducción), Vercel (alojamiento), Upstash (límites); algunos están en Estados Unidos.",
   "Lo no publicado se borra a los 90 días y los hashes de IP de las opiniones a los 30; lo publicado permanece hasta su retirada. Usa tu enlace privado de borrado o escribe a hello@promptquorum.com. El hash de IP guardado con un voto se conserva mientras exista el voto. Puedes retirar tu consentimiento en cualquier momento."
  ],
  "rulesTitle": "Normas de contenido para opiniones",
  "rules": [
   "Publicamos opiniones sobre la app de la página, basadas en tu propio uso y con algo concreto: qué hiciste, qué pasó y en qué equipo. Elogios y críticas se tratan igual.",
   "No publicamos insultos, acoso u odio; acusaciones de delito o deshonestidad; datos personales de terceros; publicidad, enlaces u opiniones pagadas o premiadas; textos sobre otro producto o que solo digan que es genial o mala.",
   "Si creas, vendes o te paga la app sobre la que escribes, o una competidora, dilo. Solo lo enviado con un enlace de creador lleva la etiqueta \"Del creador\".",
   "Primero revisa una IA y luego una persona aprueba cada aportación. No verificamos que los autores hayan usado la app. Las opiniones no cambian las clasificaciones.",
   "Las traducciones son automáticas y pueden tener errores; prevalece el original. Podemos corregir la ortografía y la gramática; el sentido nunca se cambia. Nos permites mostrarlo, traducirlo y citarlo en PromptQuorum.",
   "Podemos rechazar o retirar lo que incumpla estas normas. Para denunciar usa \"Denunciar\" o escribe a hello@promptquorum.com. Revisamos las denuncias. Si retiramos o no publicamos tu aportación, puedes pedir otra revisión."
  ]
 },
 "pt": {
  "privacyTitle": "Opiniões sobre apps",
  "privacy": [
   "Quando você envia uma opinião, guardamos seu texto, se o app funciona para você, detalhes opcionais (sistema, memória, chip gráfico, modelo, velocidade, idioma, se diz ser o criador) e, se informar, um nome ou apelido. Não é preciso conta nem e-mail.",
   "Opiniões aprovadas e mensagens a criadores são públicas: aparecem com data, hardware e nome, podem ser indexadas por buscadores e permanecer em cache após a exclusão. Podemos repassá-las ao criador do app. Não inclua dados pessoais seus ou de terceiros nem informações de saúde. Para informar um nome é preciso ter pelo menos 16 anos.",
   "Antes do envio, um serviço de IA da Anthropic verifica a ortografia e a gramática do texto. Você vê o resultado e escolhe qual versão enviar; essa etapa não salva nada.",
   "Um serviço de IA da Anthropic verifica se o texto trata do app, é legível e específico; não julga se a opinião é positiva ou negativa. Se não passar, você sabe o motivo e pode alterar ou pedir revisão humana. Uma pessoa aprova cada contribuição. O mesmo serviço traduz os textos aprovados.",
   "Votos (\"roda na minha máquina\", \"eu uso\") são guardados com o app. Para limitar abuso e votos repetidos, tratamos um hash unidirecional do seu endereço IP. Sem identificar você, contamos se o formulário foi aberto, iniciado e enviado, e o último campo tocado.",
   "Base legal: publicar e traduzir, seu consentimento (art. 6(1)(a) RGPD); verificação e proteção contra abuso, nosso legítimo interesse (art. 6(1)(f)). Operadores: Neon (banco de dados), Anthropic (verificação e tradução), Vercel (hospedagem), Upstash (limites); alguns ficam nos Estados Unidos.",
   "Opiniões não publicadas são excluídas após 90 dias e os hashes de IP das opiniões após 30; as publicadas ficam até a remoção. Use seu link privado de exclusão ou escreva para hello@promptquorum.com. O hash de IP guardado com um voto permanece enquanto o voto existir. Você pode retirar o consentimento a qualquer momento."
  ],
  "rulesTitle": "Regras de conteúdo para opiniões",
  "rules": [
   "Publicamos opiniões sobre o app da página, baseadas no seu próprio uso e com algo concreto: o que você fez, o que aconteceu, em qual hardware. Elogios e críticas são tratados da mesma forma.",
   "Não publicamos insultos, assédio ou ódio; acusações de crime ou desonestidade; dados pessoais de terceiros; publicidade, links ou opiniões pagas ou recompensadas; textos sobre outro produto ou que só digam que é ótimo ou ruim.",
   "Se você cria, vende ou é pago pelo app sobre o qual escreve, ou por um concorrente, diga. Apenas o que chega por um link de criador recebe o selo \"Do criador\".",
   "Primeiro uma IA verifica, depois uma pessoa aprova cada contribuição. Não verificamos se os autores usaram o app. Opiniões não mudam os rankings.",
   "As traduções são automáticas e podem conter erros; vale o original. Podemos corrigir ortografia e gramática; o sentido nunca é alterado. Você nos permite exibi-lo, traduzi-lo e citá-lo no PromptQuorum.",
   "Podemos recusar ou remover o que violar estas regras. Para denunciar use \"Denunciar\" ou escreva para hello@promptquorum.com. Analisamos as denúncias. Se sua contribuição for removida ou não publicada, você pode pedir nova análise."
  ]
 },
 "ja": {
  "privacyTitle": "アプリへのフィードバック",
  "privacy": [
   "フィードバックを送ると、本文、アプリが動作するか、任意の情報（OS、メモリ、GPU、モデル、速度、言語、開発者との自己申告）、入力された場合は名前またはニックネームを保存します。アカウントもメールアドレスも不要です。",
   "承認されたフィードバックと開発者へのメッセージは公開されます。日付、機器情報、名前とともに表示され、検索エンジンに登録されることがあり、削除後もキャッシュに残る場合があります。アプリの開発者に伝えることがあります。自分や他人の個人情報、健康情報は書かないでください。名前の記入は16歳以上に限ります。",
   "送信前に、AnthropicのAIサービスが本文の誤字と文法を確認します。結果をご覧のうえ、どちらの文章を送るかを選べます。この段階では何も保存しません。",
   "AnthropicのAIサービスが、本文がアプリに関するもので、読めて具体的かを確認します。意見が肯定的か否定的かは判断しません。不合格の場合は理由をお伝えし、修正するか人による確認を依頼できます。すべての投稿は人が承認します。承認された本文は同じサービスで翻訳します。",
   "投票（「自分の環境で動く」「使っている」）はアプリとともに保存します。不正や重複投票を防ぐため、IPアドレスの不可逆ハッシュを処理します。個人を特定せずに、フォームが開かれたか、入力されたか、送信されたか、最後に操作した項目を集計します。",
   "法的根拠：公開と翻訳は同意（GDPR第6条1項a）、確認と不正防止は正当な利益（同f）。委託先：Neon（データベース）、Anthropic（確認と翻訳）、Vercel（ホスティング）、Upstash（回数制限）。一部は米国に拠点があります。",
   "未公開のフィードバックは90日後、投稿のIPハッシュは30日後に削除します。公開されたものは削除されるまで掲載されます。専用の削除リンクを使うか hello@promptquorum.com へご連絡ください。投票とともに保存するIPハッシュは、その投票がある間保存します。同意はいつでも撤回できます。"
  ],
  "rulesTitle": "フィードバックのコンテンツ規約",
  "rules": [
   "そのページのアプリについて、ご自身の利用に基づく具体的な内容（何をし、何が起き、どんな機器か）を掲載します。称賛も批判も同じように扱います。",
   "侮辱・嫌がらせ・ヘイト、犯罪や不正の断定、他人の個人情報、広告・リンク・対価を得た投稿、別製品の話、「最高」「最悪」だけの文章は掲載しません。",
   "対象アプリや競合アプリの開発者・販売者・報酬を受ける方は、その旨を書いてください。開発者リンク経由の投稿だけに「開発者より」と表示します。",
   "まずAIが確認し、次に人が承認します。投稿者が実際に使ったかは確認していません。フィードバックは順位に影響しません。",
   "翻訳は機械翻訳で誤りがあり得ます。原文が正となります。誤字と文法を修正することがありますが、意味を変えることはありません。PromptQuorumでの掲載・翻訳・引用を許可していただきます。",
   "規約に反する投稿は掲載しない、または削除することがあります。通報は「報告」か hello@promptquorum.com へ。通報は確認します。削除・非掲載の場合は再確認を依頼できます。"
  ]
 },
 "zh": {
  "privacyTitle": "应用反馈",
  "privacy": [
   "当你提交反馈时，我们会保存你的内容、应用是否可用、选填信息（系统、内存、显卡芯片、模型、速度、语言、是否自称开发者），以及你填写的姓名或昵称。无需账户，也无需邮箱。",
   "审核通过的反馈和给开发者的留言是公开的：会连同日期、硬件信息和名称显示，可能被搜索引擎收录，删除后仍可能留在缓存中。我们可能将其转交给应用开发者。请勿填写你或他人的个人信息或健康信息。填写名称须年满 16 岁。",
   "发送前，Anthropic 的 AI 服务会检查内容的拼写和语法。你会看到结果，并选择发送哪个版本；这一步不保存任何内容。",
   "Anthropic 的 AI 服务会检查内容是否与该应用有关、是否可读且具体；不评判观点是正面还是负面。未通过时会告知原因，你可以修改或请求人工查看。每条内容都由人工审核。通过的内容由同一服务翻译。",
   "投票（\"能在我的电脑上运行\"\"我在用\"）与应用一起保存。为防滥用和重复投票，我们处理你 IP 地址的单向哈希。我们在不识别你身份的情况下统计表单是否被打开、开始填写和提交，以及最后操作的字段。",
   "法律依据：发布和翻译基于你的同意（GDPR 第 6(1)(a) 条）；审核与防滥用基于正当利益（第 6(1)(f) 条）。处理方：Neon（数据库）、Anthropic（审核与翻译）、Vercel（托管）、Upstash（限流），部分位于美国。",
   "未发布的反馈 90 天后删除，反馈的 IP 哈希 30 天后删除；已发布的内容保留至移除。可使用你的专属删除链接或发邮件至 hello@promptquorum.com。与投票一起保存的 IP 哈希与该投票保存期限相同。你可随时撤回同意。"
  ],
  "rulesTitle": "应用反馈内容规则",
  "rules": [
   "我们发布针对本页应用、基于你亲身使用且具体的反馈：做了什么、发生了什么、用什么硬件。好评与差评一视同仁。",
   "不发布：辱骂、骚扰或仇恨言论；指控他人犯罪或欺诈；他人的个人信息；广告、链接、付费或有奖反馈；与本产品无关的内容，或只说“很好”“很差”的内容。",
   "如果你开发、销售所评应用或其竞品，或从中获得报酬，请说明。只有通过开发者链接提交的内容才标注“开发者回复”。",
   "先由 AI 检查，再由人工审核。我们不核实作者是否用过该应用。反馈不影响排名。",
   "翻译由机器完成，可能有误，以原文为准。我们可能修正拼写和语法，但绝不改变原意。你允许我们在 PromptQuorum 上展示、翻译和引用。",
   "违反规则的内容我们可拒绝或删除。举报请点“举报”或发邮件至 hello@promptquorum.com，我们会核查。若你的内容被删除或未发布，可要求复核。"
  ]
 },
 "ko": {
  "privacyTitle": "앱 피드백",
  "privacy": [
   "피드백을 보내면 글, 앱 작동 여부, 선택 정보(운영체제, 메모리, 그래픽 칩, 모델, 속도, 언어, 개발자라고 밝혔는지)와 입력한 경우 이름 또는 별명을 저장합니다. 계정이나 이메일은 필요 없습니다.",
   "승인된 피드백과 개발자에게 보낸 메시지는 공개됩니다. 날짜, 하드웨어 정보, 이름과 함께 표시되고 검색엔진에 색인될 수 있으며 삭제 후에도 캐시에 남을 수 있습니다. 앱 개발자에게 전달할 수 있습니다. 본인이나 타인의 개인정보, 건강 정보는 쓰지 마세요. 이름을 적으려면 만 16세 이상이어야 합니다.",
   "보내기 전에 Anthropic의 AI 서비스가 글의 맞춤법과 문법을 확인합니다. 결과를 보고 어느 글을 보낼지 선택할 수 있으며, 이 단계에서는 아무것도 저장하지 않습니다.",
   "Anthropic의 AI 서비스가 글이 해당 앱에 관한 것인지, 읽을 수 있고 구체적인지 확인하며, 긍정인지 부정인지는 판단하지 않습니다. 통과하지 못하면 이유를 알려 드리고 수정하거나 사람의 검토를 요청할 수 있습니다. 모든 글은 사람이 승인합니다. 승인된 글은 같은 서비스로 번역합니다.",
   "투표('내 컴퓨터에서 작동', '사용 중')는 앱과 함께 저장됩니다. 악용과 중복 투표를 막기 위해 IP 주소의 단방향 해시를 처리합니다. 신원을 식별하지 않고 양식이 열렸는지, 작성이 시작되고 전송되었는지, 마지막으로 건드린 항목을 집계합니다.",
   "법적 근거: 게시와 번역은 동의(GDPR 제6조 1항 a), 검사와 악용 방지는 정당한 이익(같은 항 f). 수탁사: Neon(데이터베이스), Anthropic(검사·번역), Vercel(호스팅), Upstash(요청 제한). 일부는 미국에 있습니다.",
   "게시되지 않은 피드백은 90일 후, 피드백의 IP 해시는 30일 후 삭제하며, 게시된 글은 삭제 전까지 유지됩니다. 개인 삭제 링크를 사용하거나 hello@promptquorum.com으로 연락하세요. 투표와 함께 저장된 IP 해시는 투표가 유지되는 동안 보관합니다. 동의는 언제든 철회할 수 있습니다."
  ],
  "rulesTitle": "앱 피드백 콘텐츠 규칙",
  "rules": [
   "해당 페이지의 앱에 대해 직접 사용한 경험을 바탕으로 한 구체적인 피드백(무엇을 했고, 어떤 일이 있었고, 어떤 하드웨어인지)을 게시합니다. 칭찬과 비판을 똑같이 다룹니다.",
   "모욕·괴롭힘·혐오, 범죄나 부정직하다는 주장, 타인의 개인정보, 광고·링크·대가를 받은 글, 다른 제품 이야기, '최고'나 '별로'만 말하는 글은 게시하지 않습니다.",
   "글의 대상 앱 또는 경쟁 앱을 만들거나 판매하거나 대가를 받는다면 밝혀 주세요. 개발자 링크로 보낸 글에만 '개발자 답변' 표시가 붙습니다.",
   "먼저 AI가 검사하고 사람이 승인합니다. 작성자의 실제 사용 여부는 확인하지 않습니다. 피드백은 순위에 영향을 주지 않습니다.",
   "번역은 기계 번역이라 오류가 있을 수 있으며 원문이 기준입니다. 맞춤법과 문법은 고칠 수 있으나, 뜻은 절대 바꾸지 않습니다. PromptQuorum에서 표시·번역·인용하는 것을 허락합니다.",
   "규칙을 어긴 글은 거절하거나 삭제할 수 있습니다. 신고는 '신고' 버튼이나 hello@promptquorum.com으로 해 주세요. 신고는 확인합니다. 글이 삭제되거나 게시되지 않으면 재검토를 요청할 수 있습니다."
  ]
 },
 "ar": {
  "privacyTitle": "آراء حول التطبيقات",
  "privacy": [
   "عند إرسال رأيك نخزّن نصّك، وما إذا كان التطبيق يعمل لديك، والتفاصيل الاختيارية (النظام، الذاكرة، شريحة الرسوميات، النموذج، السرعة، اللغة، وما إذا كنت تقول إنك المطوّر)، والاسم أو اللقب إن ذكرته. لا يلزم حساب ولا بريد إلكتروني.",
   "الآراء المعتمدة والرسائل إلى المطوّرين علنية: تظهر مع التاريخ وبيانات العتاد والاسم، وقد تفهرسها محركات البحث وتبقى في الذاكرة المؤقتة بعد الحذف. قد ننقلها إلى مطوّر التطبيق. لا تذكر بيانات شخصية عنك أو عن غيرك ولا معلومات صحية. يجب ألا يقل عمرك عن 16 عامًا لذكر اسم.",
   "قبل الإرسال، تتحقق خدمة ذكاء اصطناعي من Anthropic من إملاء نصك وقواعده. ترى النتيجة وتختار النسخة التي تُرسل، ولا تحفظ هذه الخطوة شيئًا.",
   "تفحص خدمة ذكاء اصطناعي من Anthropic ما إذا كان النص عن التطبيق ومقروءًا ومحددًا، ولا تحكم إن كان رأيك إيجابيًا أو سلبيًا. إن لم يجتز الفحص نخبرك بالسبب ويمكنك تعديله أو طلب مراجعة بشرية. يوافق شخص على كل مشاركة. وتترجم الخدمة نفسها النصوص المعتمدة.",
   "تُخزَّن الأصوات («يعمل على جهازي»، «أستخدمه») مع التطبيق. وللحد من إساءة الاستخدام وتكرار التصويت نعالج بصمة أحادية الاتجاه لعنوان IP. ونحصي دون التعرف عليك ما إذا فُتح النموذج وبدأ ملؤه وأُرسل، وآخر حقل لُمس.",
   "الأساس القانوني: النشر والترجمة بموافقتك (المادة 6(1)(أ) من اللائحة العامة لحماية البيانات)، والفحص والحماية من الإساءة لمصلحتنا المشروعة (6(1)(و)). المعالجون: Neon (قاعدة البيانات)، وAnthropic (الفحص والترجمة)، وVercel (الاستضافة)، وUpstash (تحديد المعدل)، وبعضهم في الولايات المتحدة.",
   "تُحذف الآراء غير المنشورة بعد 90 يومًا وبصمات IP للآراء بعد 30 يومًا، وتبقى المنشورة حتى إزالتها. استخدم رابط الحذف الخاص بك أو راسل hello@promptquorum.com. تبقى بصمة IP المخزنة مع الصوت ما دام الصوت محفوظًا. يمكنك سحب موافقتك في أي وقت."
  ],
  "rulesTitle": "قواعد المحتوى لآراء التطبيقات",
  "rules": [
   "ننشر الآراء عن تطبيق الصفحة المبنية على استخدامك الشخصي وتتضمن شيئًا ملموسًا: ما فعلته وما حدث وعلى أي عتاد. يُعامَل المدح والنقد بالمثل.",
   "لا ننشر الإهانات أو المضايقة أو الكراهية، ولا اتهامات بجرائم أو عدم أمانة، ولا بيانات شخصية للآخرين، ولا الإعلانات أو الروابط أو الآراء المدفوعة أو المكافأة، ولا نصوصًا عن منتج آخر أو تكتفي بأن التطبيق رائع أو سيئ.",
   "إن كنت تطوّر أو تبيع التطبيق الذي تكتب عنه أو منافسًا له، أو تتقاضى أجرًا منه، فاذكر ذلك. وحدها المشاركات المرسلة عبر رابط المطوّر تحمل علامة «من المطوّر».",
   "يجري فحص آلي أولًا ثم يوافق شخص على كل مشاركة. لا نتحقق من أن الكتّاب استخدموا التطبيق. الآراء لا تغيّر الترتيب.",
   "الترجمات آلية وقد تحتوي أخطاء، والأصل هو المعتمد. قد نصحح الإملاء والقواعد، ولا نغيّر المعنى أبدًا. وتسمح لنا بعرضه وترجمته واقتباسه في PromptQuorum.",
   "يجوز لنا رفض أو إزالة ما يخالف القواعد. للإبلاغ استخدم «إبلاغ» أو راسل hello@promptquorum.com. نتحقق من البلاغات. وإن أُزيلت مشاركتك أو لم تُنشر يمكنك طلب إعادة النظر."
  ]
 }
}
