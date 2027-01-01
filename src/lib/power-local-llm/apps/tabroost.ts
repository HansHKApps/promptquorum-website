// Local AI App Directory — Tabroost: tab suspender with a Windows helper that frees browser RAM for local AI (layer: MCP servers)
// Added 2027-01-01 after an email from the maker (Ohteq) to hello@promptquorum.com. Facts read 2027-01-01 from the Chrome Web Store listing
// (version 0.1.7, updated 2026-12-20) and ohteq.com (tabroost, tabroost/ai-tools, privacy updated 2026-12-15, terms updated 2026-11-25). No hands-on test.
// HQ GB: privacy, terms and the store listing name MSELIM LTD, 128 City Road, London (company 16637465, England and Wales).
// Locality local: unloading runs in the browser; a random trial ID (helper) and weekly licence checks (paid) go to the maker.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tabroost',
  name: 'Tabroost',
  categories: ['mcp-servers-skills'],
  interfaces: ['plugin', 'desktop'],
  locality: 'local',
  platforms: ['win', 'mac', 'linux'], // extension; the helper (AI mode, MCP) is Windows only. ChromeOS also named by the maker
  worksWith: ['MCP', 'Claude Code', 'Ollama', 'LM Studio', 'ComfyUI'],
  engine: 'external', // no AI model included
  license: 'Proprietary', // no source repository or open-source licence found 2027-01-01
  price: 'freemium', // free unloading; Pro $5/month or $50/year, Premium $10/$100, 30-day pass $15
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: null,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['agent'],
  url: 'ohteq.com/tabroost',
  storeLinks: { web: 'https://ohteq.com/tabroost/' },
  installEffort: 'installer',
  installEvidence: 'On 2027-01-01 the Chrome Web Store offered extension 0.1.7 and ohteq.com/tabroost offered Tabroost-Setup-0.7.0.exe (1.07 MB) for the optional Windows helper.',
  tagline: {
    en: 'Unloads idle browser tabs to free RAM, and on Windows does it automatically when Ollama, LM Studio or ComfyUI starts',
    de: 'Entlädt ungenutzte Browser-Tabs und gibt RAM frei, unter Windows auch automatisch beim Start von Ollama, LM Studio oder ComfyUI',
    fr: 'Décharge les onglets inactifs pour libérer de la RAM, et le fait automatiquement sous Windows au lancement d’Ollama, LM Studio ou ComfyUI',
    ja: '使っていないタブを解放してRAMを空けます。WindowsではOllama、LM Studio、ComfyUIの起動時に自動で実行します',
    zh: '卸载闲置标签页释放内存；在 Windows 上，Ollama、LM Studio 或 ComfyUI 启动时可自动执行',
    es: 'Descarga las pestañas inactivas para liberar RAM y en Windows lo hace automáticamente al arrancar Ollama, LM Studio o ComfyUI',
    pt: 'Descarrega abas ociosas para liberar RAM e, no Windows, faz isso automaticamente quando Ollama, LM Studio ou ComfyUI iniciam',
    ar: 'يفرّغ ألسنة التبويب الخاملة لتحرير الذاكرة، وعلى Windows يفعل ذلك تلقائياً عند تشغيل Ollama أو LM Studio أو ComfyUI',
    ko: '쓰지 않는 탭을 내려 RAM을 확보하며, Windows에서는 Ollama, LM Studio, ComfyUI가 시작되면 자동으로 실행합니다',
  },
  mcpSupport: true,
  reviewSlug: 'tabroost-review',
  compare: { mcpServer: true },
  pqReview: { date: '2027-01-01', version: '0.1.7', versionSourceUrl: 'https://chromewebstore.google.com/detail/agpdfekmcnjhpbeoojalackglhikbeko' },
  founderReviewedDate: '2027-01-01', // maker read the page the same day: facts correct, nothing to change (first round)
  founder: {
    who: {
      en: "The Ohteq team, maker of Tabroost",
      de: "Das Ohteq-Team, Entwickler von Tabroost",
      fr: "L’équipe Ohteq, développeur de Tabroost",
      es: "El equipo de Ohteq, creador de Tabroost",
      pt: "A equipe Ohteq, desenvolvedora do Tabroost",
      ja: "Ohteqチーム、Tabroost開発元",
      zh: "Ohteq 团队，Tabroost 开发者",
      ar: "فريق Ohteq، مطوّر Tabroost",
      ko: "Ohteq 팀, Tabroost 개발사",
    },
    providedDate: '2027-01-01',
    why: {
      en: "We built Tabroost because our own PC kept running out of RAM when we loaded a local model with many browser tabs open. Closing tabs by hand each time was not a real answer.",
      de: "Wir haben Tabroost gebaut, weil unserem eigenen PC immer wieder der Arbeitsspeicher ausging, wenn wir ein lokales Modell bei vielen offenen Browser-Tabs geladen haben. Die Tabs jedes Mal von Hand zu schließen, war keine echte Lösung.",
      fr: "Nous avons créé Tabroost parce que notre propre PC manquait sans cesse de RAM lorsque nous chargions un modèle local avec de nombreux onglets ouverts. Fermer les onglets à la main à chaque fois n’était pas une vraie réponse.",
      es: "Creamos Tabroost porque nuestro propio PC se quedaba una y otra vez sin RAM al cargar un modelo local con muchas pestañas abiertas. Cerrar pestañas a mano cada vez no era una solución de verdad.",
      pt: "Criamos o Tabroost porque o nosso próprio PC ficava sem RAM sempre que carregávamos um modelo local com muitas abas abertas no navegador. Fechar abas à mão toda vez não era uma solução de verdade.",
      ja: "私たちがTabroostを作ったのは、ブラウザのタブをたくさん開いたままローカルモデルを読み込むと、自分たちのPCのRAMが何度も足りなくなったからです。毎回手作業でタブを閉じるのは、本当の解決策ではありませんでした。",
      zh: "我们开发 Tabroost，是因为在开着大量浏览器标签页时加载本地模型，我们自己的电脑总是内存不足。每次都手动关闭标签页并不是真正的解决办法。",
      ar: "أنشأنا Tabroost لأن ذاكرة حاسوبنا كانت تنفد مراراً عندما نحمّل نموذجاً محلياً مع وجود تبويبات كثيرة مفتوحة في المتصفح. ولم يكن إغلاق التبويبات يدوياً في كل مرة حلاً حقيقياً.",
      ko: "브라우저 탭을 많이 열어 둔 채 로컬 모델을 불러오면 저희 PC의 RAM이 자꾸 부족해져서 Tabroost를 만들었습니다. 매번 손으로 탭을 닫는 것은 제대로 된 해결책이 아니었습니다.",
    },
    fullQuote: {
      en: ["We built Tabroost because our own PC kept running out of RAM when we loaded a local model with many browser tabs open. Closing tabs by hand each time was not a real answer.", "So Tabroost unloads the tabs you are not using when the model starts, and they load again on click.", "Next, we are working on more help for long jobs and on making Tabroost easier to use from AI coding tools. We are a small team, and honest feedback from people who run local models helps us a lot."],
      de: ["Wir haben Tabroost gebaut, weil unserem eigenen PC immer wieder der Arbeitsspeicher ausging, wenn wir ein lokales Modell bei vielen offenen Browser-Tabs geladen haben. Die Tabs jedes Mal von Hand zu schließen, war keine echte Lösung.", "Deshalb entlädt Tabroost beim Start des Modells die Tabs, die Sie gerade nicht nutzen, und sie laden beim Anklicken wieder.", "Als Nächstes arbeiten wir an mehr Unterstützung für lange Aufgaben und daran, Tabroost aus KI-Coding-Werkzeugen heraus leichter nutzbar zu machen. Wir sind ein kleines Team, und ehrliches Feedback von Leuten, die lokale Modelle betreiben, hilft uns sehr."],
      fr: ["Nous avons créé Tabroost parce que notre propre PC manquait sans cesse de RAM lorsque nous chargions un modèle local avec de nombreux onglets ouverts. Fermer les onglets à la main à chaque fois n’était pas une vraie réponse.", "Tabroost décharge donc les onglets que vous n’utilisez pas au démarrage du modèle, et ils se rechargent d’un clic.", "Nous travaillons maintenant à mieux accompagner les longues tâches et à rendre Tabroost plus facile à utiliser depuis les outils de code à base d’IA. Nous sommes une petite équipe, et les retours sincères des personnes qui font tourner des modèles locaux nous aident beaucoup."],
      es: ["Creamos Tabroost porque nuestro propio PC se quedaba una y otra vez sin RAM al cargar un modelo local con muchas pestañas abiertas. Cerrar pestañas a mano cada vez no era una solución de verdad.", "Por eso Tabroost descarga las pestañas que no estás usando cuando arranca el modelo, y vuelven a cargarse al hacer clic.", "Ahora estamos trabajando en más ayuda para las tareas largas y en que Tabroost sea más fácil de usar desde las herramientas de programación con IA. Somos un equipo pequeño, y las opiniones sinceras de quienes ejecutan modelos locales nos ayudan mucho."],
      pt: ["Criamos o Tabroost porque o nosso próprio PC ficava sem RAM sempre que carregávamos um modelo local com muitas abas abertas no navegador. Fechar abas à mão toda vez não era uma solução de verdade.", "Por isso, o Tabroost descarrega as abas que você não está usando quando o modelo inicia, e elas carregam de novo com um clique.", "Agora estamos trabalhando em mais ajuda para tarefas longas e em tornar o Tabroost mais fácil de usar a partir de ferramentas de programação com IA. Somos uma equipe pequena, e o retorno sincero de quem roda modelos locais nos ajuda muito."],
      ja: ["私たちがTabroostを作ったのは、ブラウザのタブをたくさん開いたままローカルモデルを読み込むと、自分たちのPCのRAMが何度も足りなくなったからです。毎回手作業でタブを閉じるのは、本当の解決策ではありませんでした。", "そこでTabroostは、モデルが起動するときに使っていないタブを解放し、クリックすれば再び読み込まれるようにしています。", "次は、長時間の処理をもっと支援することと、AIコーディングツールからTabroostを使いやすくすることに取り組んでいます。私たちは小さなチームなので、ローカルモデルを動かしている方々の率直なご意見がとても助けになります。"],
      zh: ["我们开发 Tabroost，是因为在开着大量浏览器标签页时加载本地模型，我们自己的电脑总是内存不足。每次都手动关闭标签页并不是真正的解决办法。", "因此，Tabroost 会在模型启动时卸载你没有在用的标签页，点击后它们会重新加载。", "接下来，我们正在为长时间任务提供更多帮助，并让 Tabroost 更容易从 AI 编程工具中使用。我们是一个小团队，运行本地模型的用户给出的真实反馈对我们帮助很大。"],
      ar: ["أنشأنا Tabroost لأن ذاكرة حاسوبنا كانت تنفد مراراً عندما نحمّل نموذجاً محلياً مع وجود تبويبات كثيرة مفتوحة في المتصفح. ولم يكن إغلاق التبويبات يدوياً في كل مرة حلاً حقيقياً.", "لذلك يفرّغ Tabroost التبويبات التي لا تستخدمها عند تشغيل النموذج، ثم تُحمَّل من جديد عند النقر عليها.", "ونعمل الآن على مزيد من المساعدة في المهام الطويلة، وعلى تسهيل استخدام Tabroost من أدوات البرمجة بالذكاء الاصطناعي. نحن فريق صغير، والرأي الصادق ممّن يشغّلون النماذج المحلية يساعدنا كثيراً."],
      ko: ["브라우저 탭을 많이 열어 둔 채 로컬 모델을 불러오면 저희 PC의 RAM이 자꾸 부족해져서 Tabroost를 만들었습니다. 매번 손으로 탭을 닫는 것은 제대로 된 해결책이 아니었습니다.", "그래서 Tabroost는 모델이 시작될 때 사용하지 않는 탭을 내리고, 클릭하면 다시 불러옵니다.", "다음으로는 긴 작업을 더 잘 돕고 AI 코딩 도구에서 Tabroost를 더 쉽게 쓸 수 있도록 만들고 있습니다. 저희는 작은 팀이라, 로컬 모델을 돌리는 분들의 솔직한 의견이 큰 도움이 됩니다."],
    },
  },
  verdict: 'Best for Windows users who run local models with many browser tabs open and want the browser to hand RAM back first; limited by a Windows-only helper, paid trimming, no freeing of GPU memory and no published source code, and not tested by PromptQuorum.',
  lastVerifiedDate: '2027-01-01',
  hqCountry: 'GB',
  hqCountrySource: 'https://ohteq.com/privacy/',
  lastUpstreamUpdate: '2026-12-20', // Chrome Web Store "Updated" date of extension 0.1.7
  lastUpstreamUpdateSource: 'https://chromewebstore.google.com/detail/agpdfekmcnjhpbeoojalackglhikbeko',
}
