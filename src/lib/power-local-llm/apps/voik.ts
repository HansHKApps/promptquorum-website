// Local AI App Directory — Voik (layer: voice agent that operates apps on a Mac; Windows beta; closed source).
// Added 2027-01-01 after a maker email (Ilya Ryabov, founder, support@voik.app). Maker comment added 2027-01-01. Founder-reviewed 2027-01-01. Not hands-on tested.
// Facts read 2027-01-01 from voik.app (home, /windows/, /press/, /privacy/, /terms/), github.com/tenlyra-ai/voik (releases) and docs.ollama.com/context-length.
// - Last upstream update: 0.3.1, published 2027-01-01 (GitHub release) -> NOT stale. First release v0.1.0 dated 2026-12-31 UTC.
// - Windows: beta 0.3.1, unsigned, installOn stays Mac only.
// - Licence: press kit "Source code: Closed". HQ: Kazakhstan (terms and privacy policy name the seller in Astana).
// - Price: $9/month with own AI after 7 free days; $29/$49/$99 plans with AI included.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voik',
  name: 'Voik',
  categories: ['computer-browser-agents', 'autonomous-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win'], // Windows is a beta
  worksWith: ['Ollama', 'Anthropic', 'OpenAI', 'Gemini', 'Grok', 'Mistral', 'OpenRouter'],
  engine: 'external',
  license: 'Proprietary (closed source)',
  price: 'paid', // 7 days free with own AI, then $9/month
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['agent'],
  url: 'voik.app',
  storeLinks: {
    web: 'https://voik.app',
    github: 'https://github.com/tenlyra-ai/voik',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'GitHub release v0.3.1 asset Voik-0.3.1-arm64.dmg, linked from voik.app/download/mac; press kit: signed and notarized. Windows VoikSetup.exe 0.3.1 is an unsigned beta. Read 2027-01-01, not downloaded.',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/tenlyra-ai/voik/releases',
  pqReview: { date: '2027-01-01', version: '0.3.1', versionSourceUrl: 'https://github.com/tenlyra-ai/voik/releases' },
  hqCountry: 'KZ', // terms and privacy policy: individual entrepreneur "INTERWOOD KAZAKHSTAN", Astana
  hqCountrySource: 'https://voik.app/terms/',
  tagline: {
    en: 'Closed-source voice agent for the Mac (Windows beta): say it and it opens apps, clicks and types, with a local model through Ollama or your own cloud key; $9 a month after 7 free days',
    de: 'Proprietärer Sprachagent für den Mac (Windows-Beta): sagen statt klicken, er öffnet Apps, klickt und tippt, mit lokalem Modell über Ollama oder eigenem Cloud-Schlüssel; nach 7 Gratistagen 9 $ im Monat',
    fr: 'Agent vocal propriétaire pour Mac (bêta Windows) : à la voix, il ouvre des applis, clique et tape, avec un modèle local via Ollama ou votre clé cloud ; 9 $ par mois après 7 jours gratuits',
    es: 'Agente de voz de código cerrado para Mac (beta para Windows): abre apps, hace clic y escribe por voz, con un modelo local en Ollama o tu clave en la nube; 9 $ al mes tras 7 días gratis',
    pt: 'Agente de voz de código fechado para Mac (beta para Windows): abre apps, clica e digita por voz, com modelo local via Ollama ou sua chave na nuvem; US$ 9 por mês após 7 dias grátis',
    ja: 'Mac向けのクローズドソース音声エージェント（Windowsはベータ版）。話すだけでアプリを開き、クリックと入力を行う。Ollamaのローカルモデルか自分のクラウドキーを利用。7日間無料、以後月9ドル',
    zh: '适用于 Mac 的闭源语音智能体（Windows 为测试版）：开口即可打开应用、点击和输入；可用 Ollama 本地模型或自己的云端密钥；免费试用 7 天后每月 9 美元',
    ar: 'وكيل صوتي مغلق المصدر لنظام Mac (ونسخة تجريبية لنظام Windows): يفتح التطبيقات وينقر ويكتب بأمر صوتي، بنموذج محلي عبر Ollama أو بمفتاحك السحابي؛ 9 دولارات شهرياً بعد 7 أيام مجانية',
    ko: 'Mac용 비공개 소스 음성 에이전트(Windows는 베타). 말하면 앱을 열고 클릭하고 입력합니다. Ollama 로컬 모델이나 본인의 클라우드 키를 사용하며 7일 무료 후 월 9달러',
  },
  compare: { localLlm: true, ollama: true, memory: true }, // home page: Ollama; plain-text memory files
  reviewSlug: 'voik-review',
  founderReviewedDate: '2027-01-01', // maker replied with corrections and a comment, both included (owner rule 2027-01-01)
  founder: {
    who: {
      en: "Ilya Ryabov, founder of Voik",
      de: "Ilya Ryabov, Gründer von Voik",
      fr: "Ilya Ryabov, fondateur de Voik",
      es: "Ilya Ryabov, fundador de Voik",
      pt: "Ilya Ryabov, fundador do Voik",
      ja: "Voik創業者 Ilya Ryabov氏",
      zh: "Voik 创始人 Ilya Ryabov",
      ar: "Ilya Ryabov، مؤسس Voik",
      ko: "Voik 창업자 Ilya Ryabov",
    },
    providedDate: '2027-01-01',
    why: {
      en: "So we made Voik: an agent you can keep working with, and one that lets you connect the AI you choose, whether that is your own key for Claude, GPT, Gemini or others, or a local model on your own computer. How much you can use it then depends on your own key or your own computer, not on our plan.",
      de: "Deshalb haben wir Voik gebaut: einen Agenten, mit dem man weiterarbeiten kann und an den man die KI seiner Wahl anschließt, sei es mit dem eigenen Schlüssel für Claude, GPT, Gemini oder andere, sei es mit einem lokalen Modell auf dem eigenen Computer. Wie viel man ihn nutzen kann, hängt dann vom eigenen Schlüssel oder vom eigenen Computer ab, nicht von unserem Tarif.",
      fr: "Nous avons donc créé Voik : un agent avec lequel on peut continuer à travailler et auquel on connecte l’IA de son choix, avec sa propre clé pour Claude, GPT, Gemini ou d’autres, ou avec un modèle local sur son propre ordinateur. La quantité d’utilisation dépend alors de votre clé ou de votre ordinateur, pas de notre forfait.",
      es: "Por eso hicimos Voik: un agente con el que puedes seguir trabajando y que te permite conectar la IA que elijas, ya sea con tu propia clave de Claude, GPT, Gemini u otras, o con un modelo local en tu propio ordenador. Así, cuánto puedes usarlo depende de tu clave o de tu ordenador, no de nuestro plan.",
      pt: "Então criamos o Voik: um agente com o qual dá para continuar trabalhando e que permite conectar a IA que você escolher, seja com sua própria chave do Claude, GPT, Gemini ou outras, seja com um modelo local no seu próprio computador. Assim, quanto você pode usá-lo depende da sua chave ou do seu computador, não do nosso plano.",
      ja: "そこで私たちはVoikを作りました。使い続けられるエージェントであり、好きなAIを接続できます。Claude、GPT、Geminiなどの自分のキーでも、自分のコンピューター上のローカルモデルでもかまいません。どれだけ使えるかは、私たちのプランではなく、自分のキーや自分のコンピューターによって決まります。",
      zh: "所以我们做了 Voik：一个可以让你持续工作的智能体，并且可以接入你选择的 AI，无论是用你自己的 Claude、GPT、Gemini 等密钥，还是用你自己电脑上的本地模型。这样一来，能用多少取决于你自己的密钥或电脑，而不是我们的套餐。",
      ar: "لذلك صنعنا Voik: وكيلاً يمكنك مواصلة العمل معه، ويتيح لك ربط الذكاء الاصطناعي الذي تختاره، سواء بمفتاحك الخاص لـ Claude أو GPT أو Gemini أو غيرها، أو بنموذج محلي على حاسوبك. وعندها يعتمد مقدار استخدامك له على مفتاحك أو حاسوبك، لا على خطتنا.",
      ko: "저는 Pro 요금제로 OpenAI의 Skydive를 썼는데, 작업한 지 이틀 정도 만에 사용 한도가 모두 소진되었습니다. 하루 종일 쓰고 싶은 도구치고는 비쌉니다.",
    },
    fullQuote: {
      en: ["I used OpenAI's Skydive on a Pro plan, and in about two days of work my limits were gone. That is expensive for something you want to use all day.", "So we made Voik: an agent you can keep working with, and one that lets you connect the AI you choose, whether that is your own key for Claude, GPT, Gemini or others, or a local model on your own computer. How much you can use it then depends on your own key or your own computer, not on our plan.", "Next come the phone apps: give your Mac a task from the phone, watch the steps and answer its questions. They are in testing now and not released."],
      de: ["Ich habe Skydive von OpenAI mit einem Pro-Tarif genutzt, und nach etwa zwei Tagen Arbeit war mein Kontingent aufgebraucht. Das ist teuer für etwas, das man den ganzen Tag nutzen will.", "Deshalb haben wir Voik gebaut: einen Agenten, mit dem man weiterarbeiten kann und an den man die KI seiner Wahl anschließt, sei es mit dem eigenen Schlüssel für Claude, GPT, Gemini oder andere, sei es mit einem lokalen Modell auf dem eigenen Computer. Wie viel man ihn nutzen kann, hängt dann vom eigenen Schlüssel oder vom eigenen Computer ab, nicht von unserem Tarif.", "Als Nächstes kommen die Smartphone-Apps: dem Mac vom Telefon aus eine Aufgabe geben, die Schritte verfolgen und seine Fragen beantworten. Sie werden derzeit getestet und sind noch nicht veröffentlicht."],
      fr: ["J’ai utilisé Skydive d’OpenAI avec un forfait Pro et, en environ deux jours de travail, mes limites étaient épuisées. C’est cher pour un outil que l’on veut utiliser toute la journée.", "Nous avons donc créé Voik : un agent avec lequel on peut continuer à travailler et auquel on connecte l’IA de son choix, avec sa propre clé pour Claude, GPT, Gemini ou d’autres, ou avec un modèle local sur son propre ordinateur. La quantité d’utilisation dépend alors de votre clé ou de votre ordinateur, pas de notre forfait.", "Viennent ensuite les applications pour téléphone : confier une tâche à son Mac depuis le téléphone, suivre les étapes et répondre à ses questions. Elles sont actuellement en test et ne sont pas encore publiées."],
      es: ["Usé Skydive de OpenAI con un plan Pro y, en unos dos días de trabajo, se me habían agotado los límites. Es caro para algo que quieres usar todo el día.", "Por eso hicimos Voik: un agente con el que puedes seguir trabajando y que te permite conectar la IA que elijas, ya sea con tu propia clave de Claude, GPT, Gemini u otras, o con un modelo local en tu propio ordenador. Así, cuánto puedes usarlo depende de tu clave o de tu ordenador, no de nuestro plan.", "Lo siguiente son las apps para el teléfono: encargar una tarea a tu Mac desde el móvil, ver los pasos y responder a sus preguntas. Están ahora en pruebas y no se han publicado."],
      pt: ["Usei o Skydive da OpenAI em um plano Pro e, em cerca de dois dias de trabalho, meus limites tinham acabado. Isso é caro para algo que você quer usar o dia inteiro.", "Então criamos o Voik: um agente com o qual dá para continuar trabalhando e que permite conectar a IA que você escolher, seja com sua própria chave do Claude, GPT, Gemini ou outras, seja com um modelo local no seu próprio computador. Assim, quanto você pode usá-lo depende da sua chave ou do seu computador, não do nosso plano.", "Em seguida vêm os apps para celular: dar uma tarefa ao Mac pelo telefone, acompanhar os passos e responder às perguntas dele. Eles estão em testes e ainda não foram lançados."],
      ja: ["OpenAIのSkydiveをProプランで使っていたところ、作業を始めて約2日で利用上限に達してしまいました。一日中使いたいものとしては高すぎます。", "そこで私たちはVoikを作りました。使い続けられるエージェントであり、好きなAIを接続できます。Claude、GPT、Geminiなどの自分のキーでも、自分のコンピューター上のローカルモデルでもかまいません。どれだけ使えるかは、私たちのプランではなく、自分のキーや自分のコンピューターによって決まります。", "次はスマートフォンアプリです。スマートフォンからMacにタスクを任せ、手順を見守り、質問に答えられます。現在テスト中で、まだ公開されていません。"],
      zh: ["我用 Pro 套餐使用 OpenAI 的 Skydive，工作大约两天，额度就用完了。对于一个想整天使用的工具来说，这太贵了。", "所以我们做了 Voik：一个可以让你持续工作的智能体，并且可以接入你选择的 AI，无论是用你自己的 Claude、GPT、Gemini 等密钥，还是用你自己电脑上的本地模型。这样一来，能用多少取决于你自己的密钥或电脑，而不是我们的套餐。", "接下来是手机应用：用手机给 Mac 布置任务，查看执行步骤并回答它的问题。这些应用目前正在测试，尚未发布。"],
      ar: ["استخدمت Skydive من OpenAI على خطة Pro، وخلال نحو يومين من العمل نفدت حدود استخدامي. هذا مكلف لشيء تريد استخدامه طوال اليوم.", "لذلك صنعنا Voik: وكيلاً يمكنك مواصلة العمل معه، ويتيح لك ربط الذكاء الاصطناعي الذي تختاره، سواء بمفتاحك الخاص لـ Claude أو GPT أو Gemini أو غيرها، أو بنموذج محلي على حاسوبك. وعندها يعتمد مقدار استخدامك له على مفتاحك أو حاسوبك، لا على خطتنا.", "والخطوة التالية تطبيقات الهاتف: أن تكلّف جهاز Mac بمهمة من الهاتف، وتتابع الخطوات وتجيب عن أسئلته. وهي قيد الاختبار الآن ولم تُطرح بعد."],
      ko: ["저는 Pro 요금제로 OpenAI의 Skydive를 썼는데, 작업한 지 이틀 정도 만에 사용 한도가 모두 소진되었습니다. 하루 종일 쓰고 싶은 도구치고는 비쌉니다.", "그래서 Voik를 만들었습니다. 계속 함께 일할 수 있고, Claude, GPT, Gemini 등의 본인 키든 본인 컴퓨터의 로컬 모델이든 원하는 AI를 연결할 수 있는 에이전트입니다. 그러면 얼마나 쓸 수 있는지는 저희 요금제가 아니라 본인의 키나 컴퓨터에 달려 있습니다.", "다음은 휴대전화 앱입니다. 휴대전화에서 Mac에 작업을 맡기고, 진행 단계를 지켜보고, 질문에 답할 수 있습니다. 현재 테스트 중이며 아직 출시되지 않았습니다."],
    },
  },
  verdict: 'Best for Mac users who want to operate apps by voice with their own Ollama model or cloud key; it is early, closed source and paid after 7 days.',
  lastVerifiedDate: '2027-01-01',
}
