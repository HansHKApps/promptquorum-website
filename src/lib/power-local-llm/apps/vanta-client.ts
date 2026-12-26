// Local AI App Directory — Vanta: iPhone and iPad chat client for your own server, on-device GGUF/MLX models and your own API keys (layer: mobile)
// Slug is `vanta-client` on purpose: the site also covers Vanta (vanta.com), an unrelated compliance platform.
// Added 2026-12-12 after the developer (Ezel Bayraktar) emailed the owner and disclosed that the app is their own.
// Facts verified 2026-12-12 against the App Store listing / iTunes lookup (id6758898098: version 3.1.3, current version dated 2026-12-08, first release 2026-03-18,
// iOS 18.0+, about 66 MB, US $5.99, 7 US ratings), vantaclient.app (/privacy, /about, /pricing, /compatibility, /changelog, /faq, /docs/on-device) and github.com/EzeLLM/vanta (docs and issue tracker only, app not open source).
// Locality = hybrid: on-device GGUF/MLX and Apple Intelligence run on the phone; self-hosted servers and cloud APIs with the user's own key receive the request directly.
// Not hands-on tested, no network capture. No terms or imprint page (both 404 on 2026-12-12).
// Prices per App Store storefront (iTunes lookup 2026-12-12): US $5.99, DE/FR/ES EUR 6,99, JP JPY 1,000, CN CNY 38.00, BR R$ 19,90, KR KRW 9,900, SA SAR 24.99.
// HQ country: NOT set. The privacy policy, about, support and pricing pages name no country or governing law (the developer's personal GitHub profile says Istanbul; owner to decide).
// Last upstream update: 2026-12-08 (App Store current version date). Stale warning OFF.
// 2026-12-12: developer confirmed the review and sent a maker note (Founder-reviewed).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vanta-client',
  name: 'Vanta',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'hybrid',
  platforms: ['ios', 'ipados'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'vLLM', 'OpenRouter', 'Apple Foundation Models', 'Hugging Face', 'ModelScope'],
  engine: 'both',
  license: 'Closed source',
  price: 'paid', // US $5.99 once, no subscription, no in-app purchase (App Store, vantaclient.app/pricing)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null, // app is not open source; github.com/EzeLLM/vanta holds docs and issues only
  addedDate: '2026-12-12',
  status: 'listed',
  uses: ['chat', 'phone'],
  url: 'vantaclient.app',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/id6758898098',
    web: 'https://vantaclient.app',
    github: 'https://github.com/EzeLLM/vanta',
  },
  installEffort: 'installer',
  installEvidence: 'App Store listing id6758898098 checked 2026-12-12: US $5.99, iOS 18.0+, version 3.1.3 (2026-12-08), about 66 MB; connected mode needs your own server or API key, on-device models download inside the app',
  tagline: {
    en: 'iPhone and iPad chat app for your own Ollama or LM Studio server, offline GGUF and MLX models, and your own API keys, bought once',
    de: 'Chat-App für iPhone und iPad für den eigenen Ollama- oder LM-Studio-Server, Offline-Modelle in GGUF und MLX und eigene API-Schlüssel, Einmalkauf',
    fr: 'Appli de chat pour iPhone et iPad : votre serveur Ollama ou LM Studio, des modèles GGUF et MLX hors ligne et vos clés API, en achat unique',
    ja: '自分のOllamaやLM Studioサーバー、オフラインのGGUF・MLXモデル、自分のAPIキーを使える、買い切りのiPhone・iPad向けチャットアプリ',
    zh: '连接自建 Ollama 或 LM Studio 服务器、离线运行 GGUF 和 MLX 模型、使用自有 API 密钥的 iPhone 和 iPad 聊天应用，一次买断',
    es: 'App de chat para iPhone y iPad para tu servidor Ollama o LM Studio, modelos GGUF y MLX sin conexión y tus claves API, en un solo pago',
    pt: 'App de chat para iPhone e iPad para o seu servidor Ollama ou LM Studio, modelos GGUF e MLX offline e suas chaves de API, em compra única',
    ar: 'تطبيق دردشة لـ iPhone وiPad لخادم Ollama أو LM Studio الخاص بك ونماذج GGUF وMLX دون اتصال ومفاتيح API خاصة بك، بشراء لمرة واحدة',
    ko: '직접 운영하는 Ollama·LM Studio 서버, 오프라인 GGUF·MLX 모델, 본인 API 키를 쓰는 iPhone·iPad 채팅 앱으로 한 번만 구매',
  },
  // mobile-chat attributes, all stated on the App Store listing / vantaclient.app 2026-12-12 (image input: vision-capable MLX or remote models; voice = input and read-aloud).
  compare: { offline: true, importModels: true, modelDownloads: true, visionInput: true, voice: true },
  reviewSlug: 'vanta-client-review',
  pqReview: { date: '2026-12-12', version: '3.1.3', versionSourceUrl: 'https://apps.apple.com/us/app/id6758898098' },
  verdict: 'Best for iPhone and iPad owners on iOS 18 or later who want one paid-once chat app for their own Ollama or LM Studio server, offline GGUF or MLX models and their own API keys; limited by closed source, a price paid before trying, few store ratings, and privacy claims PromptQuorum could not verify.',
  lastVerifiedDate: '2026-12-12',
  lastUpstreamUpdate: '2026-12-17', // App Store: version 3.1.4, current version release date 2026-12-17 (iTunes lookup, read 2026-12-26)
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/id6758898098',
  founderReviewedDate: '2026-12-12', // Ezel Bayraktar read the review against the app, confirmed it and asked for it to be marked as reviewed. Single review, so no founderReviewDates.
  founder: {
    who: {
      en: "Ezel Bayraktar, developer of Vanta",
      de: "Ezel Bayraktar, Entwickler von Vanta",
      es: "Ezel Bayraktar, desarrollador de Vanta",
      fr: "Ezel Bayraktar, développeur de Vanta",
      ja: "Ezel Bayraktar氏、Vantaの開発者",
      pt: "Ezel Bayraktar, desenvolvedor do Vanta",
      ar: "Ezel Bayraktar، مطوّر Vanta",
      zh: "Ezel Bayraktar，Vanta 开发者",
      ko: "Ezel Bayraktar, Vanta 개발자",
    },
    providedDate: '2026-12-12',
    why: {
      en: "I built Vanta because I wanted one app on my iPhone for every model I use: the Ollama or LM Studio server on my own computer, small models on the phone for when there is no connection, and cloud models through my own API keys.",
      de: "Ich habe Vanta gebaut, weil ich auf meinem iPhone eine App für jedes Modell wollte, das ich nutze: den Ollama- oder LM-Studio-Server auf meinem eigenen Computer, kleine Modelle auf dem Telefon für den Fall, dass es keine Verbindung gibt, und Cloud-Modelle über meine eigenen API-Schlüssel.",
      es: "Creé Vanta porque quería en mi iPhone una sola app para todos los modelos que uso: el servidor Ollama o LM Studio de mi propio ordenador, modelos pequeños en el teléfono para cuando no hay conexión y modelos en la nube mediante mis propias claves API.",
      fr: "J'ai créé Vanta parce que je voulais sur mon iPhone une seule application pour tous les modèles que j'utilise : le serveur Ollama ou LM Studio de mon propre ordinateur, de petits modèles sur le téléphone quand il n'y a pas de connexion, et des modèles cloud avec mes propres clés API.",
      ja: "私がVantaを作ったのは、自分が使うすべてのモデルを扱えるアプリがiPhoneに一つ欲しかったからです。",
      pt: "Criei o Vanta porque queria no meu iPhone um único app para todos os modelos que uso: o servidor Ollama ou LM Studio no meu próprio computador, modelos pequenos no telefone para quando não há conexão e modelos na nuvem por meio das minhas próprias chaves de API.",
      ar: "بنيت Vanta لأنني أردت تطبيقًا واحدًا على iPhone لكل نموذج أستخدمه: خادم Ollama أو LM Studio على حاسوبي الخاص، ونماذج صغيرة على الهاتف عندما لا يتوفر اتصال، ونماذج سحابية عبر مفاتيح API الخاصة بي.",
      zh: "我开发 Vanta，是因为我想在 iPhone 上用一个应用使用我用到的所有模型：我自己电脑上的 Ollama 或 LM Studio 服务器、没有网络时在手机上运行的小模型，以及用我自己的 API 密钥调用的云端模型。",
      ko: "제가 Vanta를 만든 이유는 제가 쓰는 모든 모델을 위한 앱 하나를 iPhone에 두고 싶었기 때문입니다.",
    },
    best: {
      en: "Vanta does all three, and you can switch between them in the same conversation.",
      de: "Vanta kann alle drei, und man kann innerhalb desselben Gesprächs zwischen ihnen wechseln.",
      es: "Vanta hace las tres, y puedes cambiar entre ellas en la misma conversación.",
      fr: "Vanta fait les trois, et vous pouvez passer de l'une à l'autre dans la même conversation.",
      ja: "Vantaは三つすべてに対応し、同じ会話の中で切り替えられます。",
      pt: "O Vanta faz as três, e você pode alternar entre elas na mesma conversa.",
      ar: "أما Vanta فيقدّم الثلاثة، ويمكنك التبديل بينها في المحادثة نفسها.",
      zh: "Vanta 三样都做，而且可以在同一段对话里切换。",
      ko: "Vanta는 세 가지를 모두 지원하며, 같은 대화 안에서 서로 전환할 수 있습니다.",
    },
    fullQuote: {
      en: ["I built Vanta because I wanted one app on my iPhone for every model I use: the Ollama or LM Studio server on my own computer, small models on the phone for when there is no connection, and cloud models through my own API keys. Most apps do one of these. Vanta does all three, and you can switch between them in the same conversation. It is a paid app you buy once, with no account and no server of mine in between. I work on it alone, and requests from the people who use it decide what I build next."],
      de: ["Ich habe Vanta gebaut, weil ich auf meinem iPhone eine App für jedes Modell wollte, das ich nutze: den Ollama- oder LM-Studio-Server auf meinem eigenen Computer, kleine Modelle auf dem Telefon für den Fall, dass es keine Verbindung gibt, und Cloud-Modelle über meine eigenen API-Schlüssel. Die meisten Apps können eines davon. Vanta kann alle drei, und man kann innerhalb desselben Gesprächs zwischen ihnen wechseln. Es ist eine kostenpflichtige App, die man einmal kauft, ohne Konto und ohne einen Server von mir dazwischen. Ich arbeite allein daran, und die Wünsche der Nutzer entscheiden, was ich als Nächstes baue."],
      es: ["Creé Vanta porque quería en mi iPhone una sola app para todos los modelos que uso: el servidor Ollama o LM Studio de mi propio ordenador, modelos pequeños en el teléfono para cuando no hay conexión y modelos en la nube mediante mis propias claves API. La mayoría de las apps hacen una de estas cosas. Vanta hace las tres, y puedes cambiar entre ellas en la misma conversación. Es una app de pago que se compra una sola vez, sin cuenta y sin ningún servidor mío de por medio. Trabajo en ella yo solo, y las peticiones de quienes la usan deciden lo que construyo a continuación."],
      fr: ["J'ai créé Vanta parce que je voulais sur mon iPhone une seule application pour tous les modèles que j'utilise : le serveur Ollama ou LM Studio de mon propre ordinateur, de petits modèles sur le téléphone quand il n'y a pas de connexion, et des modèles cloud avec mes propres clés API. La plupart des applications font l'une de ces choses. Vanta fait les trois, et vous pouvez passer de l'une à l'autre dans la même conversation. C'est une application payante que l'on achète une fois, sans compte et sans serveur à moi entre les deux. J'y travaille seul, et les demandes de ceux qui l'utilisent décident de ce que je développe ensuite."],
      ja: ["私がVantaを作ったのは、自分が使うすべてのモデルを扱えるアプリがiPhoneに一つ欲しかったからです。自分のコンピューター上のOllamaやLM Studioのサーバー、接続がないときのためのスマートフォン上の小型モデル、そして自分のAPIキーで使うクラウドモデルです。多くのアプリはこのうちの一つに対応しています。Vantaは三つすべてに対応し、同じ会話の中で切り替えられます。一度購入すれば使える有料アプリで、アカウントは不要で、間に私のサーバーが入ることもありません。私は一人で開発していて、次に何を作るかは使っている人たちからの要望で決まります。"],
      pt: ["Criei o Vanta porque queria no meu iPhone um único app para todos os modelos que uso: o servidor Ollama ou LM Studio no meu próprio computador, modelos pequenos no telefone para quando não há conexão e modelos na nuvem por meio das minhas próprias chaves de API. A maioria dos apps faz uma dessas coisas. O Vanta faz as três, e você pode alternar entre elas na mesma conversa. É um app pago que se compra uma única vez, sem conta e sem nenhum servidor meu no meio. Trabalho nele sozinho, e os pedidos de quem o usa decidem o que vou criar em seguida."],
      ar: ["بنيت Vanta لأنني أردت تطبيقًا واحدًا على iPhone لكل نموذج أستخدمه: خادم Ollama أو LM Studio على حاسوبي الخاص، ونماذج صغيرة على الهاتف عندما لا يتوفر اتصال، ونماذج سحابية عبر مفاتيح API الخاصة بي. معظم التطبيقات تقدّم واحدًا من هذه. أما Vanta فيقدّم الثلاثة، ويمكنك التبديل بينها في المحادثة نفسها. إنه تطبيق مدفوع تشتريه مرة واحدة، بلا حساب ولا خادم لي في الوسط. أعمل عليه بمفردي، وطلبات من يستخدمونه هي التي تحدد ما أبنيه بعد ذلك."],
      zh: ["我开发 Vanta，是因为我想在 iPhone 上用一个应用使用我用到的所有模型：我自己电脑上的 Ollama 或 LM Studio 服务器、没有网络时在手机上运行的小模型，以及用我自己的 API 密钥调用的云端模型。大多数应用只做其中一样。Vanta 三样都做，而且可以在同一段对话里切换。它是一款一次买断的付费应用，不需要账号，中间也没有我的服务器。我一个人开发，下一步做什么由使用者的需求决定。"],
      ko: ["제가 Vanta를 만든 이유는 제가 쓰는 모든 모델을 위한 앱 하나를 iPhone에 두고 싶었기 때문입니다. 제 컴퓨터의 Ollama 또는 LM Studio 서버, 연결이 없을 때 쓰는 휴대전화의 소형 모델, 그리고 제 API 키로 사용하는 클라우드 모델입니다. 대부분의 앱은 이 중 하나를 지원합니다. Vanta는 세 가지를 모두 지원하며, 같은 대화 안에서 서로 전환할 수 있습니다. 한 번 구매하는 유료 앱이며, 계정이 필요 없고 중간에 제 서버도 없습니다. 저는 혼자 개발하고 있으며, 다음에 무엇을 만들지는 사용자들의 요청이 결정합니다."],
    },
  },
}
