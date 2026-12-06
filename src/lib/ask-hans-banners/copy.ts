// Ask Hans banner copy: 4 headline variants x 9 locales, keyed by variant id + locale (owner 2026-12-06, copy of the Academy banner pilot).
// PLACEHOLDER WORDING until the owner confirms. Variant A reuses the already published Ask Hans promo wording (src/components/promo/promo-copy.ts); B-D are new, written per
// docs/geo-translation.md (register: DE Sie, FR vous, ES tu neutral, PT voce BR, JA desu/masu, ZH simplified, AR MSA, KO formal), idiomatic and not literal.
// Same rules as the promo copy: all copy says "local AI", no "free", no superlatives, no accuracy claims. "Ask Hans" and "PromptQuorum" are brand names and stay untranslated.
// headline = strip 728; short = strips 468 and 320 and the side panel (panel also shows sub).
import type { Lang } from '@/hooks/useLang'
import type { AskHansBannerVariant } from './types'

export interface AskHansBannerText {
  headline: string
  sub: string
  short: string
}

/** Marker pill text: the product name is not localized, so the marker is the same everywhere. */
export const ASK_HANS_BANNER_MARKER = 'ASK HANS'

export interface AskHansBannerUi {
  /** honest labelling that this is our own offer */
  own: string
  /** aria-label suffix: what the whole banner does */
  open: string
}

export const ASK_HANS_BANNER_UI: Record<Lang, AskHansBannerUi> = {
  en: { own: 'PromptQuorum’s own offer', open: 'Open Ask Hans' },
  de: { own: 'Eigenes Angebot von PromptQuorum', open: 'Ask Hans öffnen' },
  fr: { own: 'Offre propre de PromptQuorum', open: 'Ouvrir Ask Hans' },
  es: { own: 'Oferta propia de PromptQuorum', open: 'Abrir Ask Hans' },
  pt: { own: 'Oferta própria do PromptQuorum', open: 'Abrir o Ask Hans' },
  ja: { own: 'PromptQuorum自身のサービス', open: 'Ask Hansを開く' },
  zh: { own: 'PromptQuorum 自家服务', open: '打开 Ask Hans' },
  ko: { own: 'PromptQuorum 자체 서비스', open: 'Ask Hans 열기' },
  ar: { own: 'عرض خاص بـ PromptQuorum', open: 'افتح Ask Hans' },
}

export const ASK_HANS_BANNER_COPY: Record<AskHansBannerVariant, Record<Lang, AskHansBannerText>> = {
  A: {
    en: { headline: 'Stop searching. Just ask Hans.', sub: 'Tell Ask Hans your goal and your computer. Get one app recommendation with the reasons and the sources.', short: 'Just ask Hans.' },
    de: { headline: 'Schluss mit Suchen. Fragen Sie einfach Hans.', sub: 'Nennen Sie Ask Hans Ihr Ziel und Ihren Computer. Sie erhalten eine App-Empfehlung mit Begründung und Quellen.', short: 'Fragen Sie einfach Hans.' },
    fr: { headline: 'Arrêtez de chercher. Demandez à Hans.', sub: 'Décrivez à Ask Hans votre objectif et votre ordinateur. Recevez une application recommandée, avec les raisons et les sources.', short: 'Demandez à Hans.' },
    es: { headline: 'Deja de buscar. Pregúntale a Hans.', sub: 'Cuéntale a Ask Hans tu objetivo y tu ordenador. Recibe una aplicación recomendada, con los motivos y las fuentes.', short: 'Pregúntale a Hans.' },
    pt: { headline: 'Chega de procurar. Pergunte ao Hans.', sub: 'Conte ao Ask Hans o seu objetivo e o seu computador. Receba um aplicativo recomendado, com os motivos e as fontes.', short: 'Pergunte ao Hans.' },
    ja: { headline: '探すのは終わり。Hansに聞くだけ。', sub: '目的とパソコンの環境をAsk Hansに伝えるだけで、理由と出典付きでアプリを1つおすすめします。', short: 'Hansに聞くだけ。' },
    zh: { headline: '别再到处搜索，直接问 Hans。', sub: '告诉 Ask Hans 您的目标和电脑配置，即可获得一款应用推荐，并附上理由和来源。', short: '直接问 Hans。' },
    ko: { headline: '그만 검색하세요. Hans에게 물어보세요.', sub: '목표와 컴퓨터를 Ask Hans에게 알려 주세요. 이유와 출처를 곁들여 앱 하나를 추천해 드립니다.', short: 'Hans에게 물어보세요.' },
    ar: { headline: 'كفى بحثاً. اسأل Hans فقط.', sub: 'أخبر Ask Hans بهدفك وحاسوبك. ستحصل على توصية بتطبيق واحد مع الأسباب والمصادر.', short: 'اسأل Hans فقط.' },
  },
  B: {
    en: { headline: 'Which local AI app fits your computer? Ask Hans.', sub: 'Describe your goal and your PC. Ask Hans recommends an app and shows the reasons and sources.', short: 'Find your local AI app.' },
    de: { headline: 'Welche lokale KI-App passt zu Ihrem Rechner? Fragen Sie Hans.', sub: 'Beschreiben Sie Ihr Ziel und Ihren PC. Ask Hans empfiehlt eine App und nennt Gründe und Quellen.', short: 'Ihre lokale KI-App finden.' },
    fr: { headline: 'Quelle application d’IA locale pour votre PC ? Demandez à Hans.', sub: 'Décrivez votre objectif et votre PC. Ask Hans recommande une application, avec les raisons et les sources.', short: 'Trouvez votre application d’IA locale.' },
    es: { headline: '¿Qué aplicación de IA local va con tu equipo? Pregúntale a Hans.', sub: 'Describe tu objetivo y tu PC. Ask Hans recomienda una aplicación y muestra los motivos y las fuentes.', short: 'Encuentra tu aplicación de IA local.' },
    pt: { headline: 'Qual aplicativo de IA local combina com o seu PC? Pergunte ao Hans.', sub: 'Descreva o seu objetivo e o seu PC. O Ask Hans recomenda um aplicativo e mostra os motivos e as fontes.', short: 'Encontre seu aplicativo de IA local.' },
    ja: { headline: 'あなたのPCに合うローカルAIアプリは？Hansに聞こう。', sub: '目的とPCの環境を伝えるだけ。Ask Hansが理由と出典つきでアプリをおすすめします。', short: 'ローカルAIアプリを探そう。' },
    zh: { headline: '哪款本地 AI 应用适合您的电脑？直接问 Hans。', sub: '说明您的目标和电脑配置，Ask Hans 会推荐一款应用，并附上理由和来源。', short: '找到适合您的本地 AI 应用。' },
    ko: { headline: '내 PC에 맞는 로컬 AI 앱은? Hans에게 물어보세요.', sub: '목표와 PC 환경을 알려 주시면 Ask Hans가 이유와 출처를 곁들여 앱을 추천합니다.', short: '내게 맞는 로컬 AI 앱 찾기.' },
    ar: { headline: 'أي تطبيق ذكاء اصطناعي محلي يناسب حاسوبك؟ اسأل Hans.', sub: 'صِف هدفك وحاسوبك، فيوصي Ask Hans بتطبيق ويعرض الأسباب والمصادر.', short: 'اعثر على تطبيق الذكاء الاصطناعي المحلي.' },
  },
  C: {
    en: { headline: 'Your goal. Your computer. One app recommendation.', sub: 'Ask Hans names one local AI app that fits, with the reasons and sources behind it.', short: 'One app, with reasons.' },
    de: { headline: 'Ihr Ziel. Ihr Computer. Eine App-Empfehlung.', sub: 'Ask Hans nennt eine passende lokale KI-App, mit Gründen und Quellen dahinter.', short: 'Eine App, mit Begründung.' },
    fr: { headline: 'Votre objectif. Votre ordinateur. Une application recommandée.', sub: 'Ask Hans propose une application d’IA locale adaptée, avec les raisons et les sources.', short: 'Une application, avec les raisons.' },
    es: { headline: 'Tu objetivo. Tu equipo. Una aplicación recomendada.', sub: 'Ask Hans te indica una aplicación de IA local adecuada, con los motivos y las fuentes.', short: 'Una aplicación, con motivos.' },
    pt: { headline: 'Seu objetivo. Seu computador. Um aplicativo recomendado.', sub: 'O Ask Hans indica um aplicativo de IA local adequado, com os motivos e as fontes.', short: 'Um aplicativo, com motivos.' },
    ja: { headline: 'あなたの目的とパソコンから、アプリを1つおすすめ。', sub: 'Ask Hansが合うローカルAIアプリを1つ、理由と出典つきで紹介します。', short: 'アプリを1つ、理由つきで。' },
    zh: { headline: '您的目标，您的电脑，一款应用推荐。', sub: 'Ask Hans 会推荐一款合适的本地 AI 应用，并附上理由和来源。', short: '一款应用，附上理由。' },
    ko: { headline: '내 목표와 내 컴퓨터에 맞는 앱 하나.', sub: 'Ask Hans가 알맞은 로컬 AI 앱 하나를 이유와 출처와 함께 추천합니다.', short: '앱 하나, 이유와 함께.' },
    ar: { headline: 'هدفك وحاسوبك وتوصية بتطبيق واحد.', sub: 'يقترح Ask Hans تطبيق ذكاء اصطناعي محلياً مناسباً مع الأسباب والمصادر.', short: 'تطبيق واحد مع الأسباب.' },
  },
  D: {
    en: { headline: 'Skip the research. Ask Hans about local AI.', sub: 'Tell Ask Hans what you want to do and which computer you have. You get an app and the sources behind it.', short: 'Ask Hans about local AI.' },
    de: { headline: 'Recherche sparen. Hans zur lokalen KI fragen.', sub: 'Sagen Sie Ask Hans, was Sie vorhaben und welchen Computer Sie haben. Sie erhalten eine App samt Quellen.', short: 'Hans zur lokalen KI fragen.' },
    fr: { headline: 'Évitez les recherches. Interrogez Hans sur l’IA locale.', sub: 'Dites à Ask Hans ce que vous voulez faire et quel ordinateur vous avez. Vous recevez une application et ses sources.', short: 'Interrogez Hans sur l’IA locale.' },
    es: { headline: 'Ahorra la búsqueda. Pregúntale a Hans sobre IA local.', sub: 'Dile a Ask Hans qué quieres hacer y qué equipo tienes. Recibes una aplicación y las fuentes.', short: 'Pregúntale a Hans sobre IA local.' },
    pt: { headline: 'Poupe a pesquisa. Pergunte ao Hans sobre IA local.', sub: 'Diga ao Ask Hans o que você quer fazer e qual computador você tem. Você recebe um aplicativo e as fontes.', short: 'Pergunte ao Hans sobre IA local.' },
    ja: { headline: '調べる手間を省こう。ローカルAIはHansに聞こう。', sub: 'やりたいこととパソコンの環境をAsk Hansに伝えると、アプリと出典が届きます。', short: 'ローカルAIはHansに聞こう。' },
    zh: { headline: '省去搜索，直接问 Hans 本地 AI 的问题。', sub: '告诉 Ask Hans 您想做什么、用什么电脑，即可获得一款应用及其来源。', short: '本地 AI，问 Hans。' },
    ko: { headline: '검색은 줄이고, 로컬 AI는 Hans에게 물어보세요.', sub: '하고 싶은 일과 컴퓨터를 Ask Hans에게 알려 주시면 앱과 출처를 알려 드립니다.', short: '로컬 AI는 Hans에게.' },
    ar: { headline: 'وفّر البحث. اسأل Hans عن الذكاء الاصطناعي المحلي.', sub: 'أخبر Ask Hans بما تريد فعله وبحاسوبك، فتحصل على تطبيق ومصادره.', short: 'اسأل Hans عن الذكاء الاصطناعي المحلي.' },
  },
}
