// Academy banner copy: 4 headline variants x 9 locales. One file, keyed by variant id + locale (brief 2026-12-06).
// PLACEHOLDER WORDING until the owner confirms the final lines (open item 1). Written per docs/geo-translation.md (register: DE Sie, FR vous, ES tu neutral, PT voce BR,
// JA desu/masu, ZH simplified, AR MSA, KO formal), idiomatic and not literal; all copy says "local AI" (owner rule), never general AI.
// "Free" appears because docs/academy/SPEC.md decision 11 says Academy is free for learners. No banned words (docs/academy/SPEC.md section 18): diploma, degree,
// accredited, certified/certification, university, official, qualification, graduate; no superlatives. "Academy" and "PromptQuorum" are brand names and stay untranslated.
// headline = strip 728; short = strips 468 and 320 and the side panel (panel also shows sub).
import type { Lang } from '@/hooks/useLang'
import type { AcademyBannerVariant } from './types'

export interface AcademyBannerText {
  headline: string
  sub: string
  short: string
}

/** Marker pill text: "Academy" is not localized in the product, so the marker is the same everywhere. */
export const ACADEMY_BANNER_MARKER = 'PROMPTQUORUM ACADEMY'

export interface AcademyBannerUi {
  /** honest labelling that this is our own offer */
  own: string
  /** aria-label suffix: what the whole banner does */
  open: string
}

export const ACADEMY_BANNER_UI: Record<Lang, AcademyBannerUi> = {
  en: { own: 'PromptQuorum’s own offer', open: 'Open PromptQuorum Academy' },
  de: { own: 'Eigenes Angebot von PromptQuorum', open: 'PromptQuorum Academy öffnen' },
  fr: { own: 'Offre propre de PromptQuorum', open: 'Ouvrir PromptQuorum Academy' },
  es: { own: 'Oferta propia de PromptQuorum', open: 'Abrir PromptQuorum Academy' },
  pt: { own: 'Oferta própria do PromptQuorum', open: 'Abrir o PromptQuorum Academy' },
  ja: { own: 'PromptQuorum自身のサービス', open: 'PromptQuorum Academyを開く' },
  zh: { own: 'PromptQuorum 自家服务', open: '打开 PromptQuorum Academy' },
  ko: { own: 'PromptQuorum 자체 서비스', open: 'PromptQuorum Academy 열기' },
  ar: { own: 'عرض خاص بـ PromptQuorum', open: 'افتح PromptQuorum Academy' },
}

export const ACADEMY_BANNER_COPY: Record<AcademyBannerVariant, Record<Lang, AcademyBannerText>> = {
  A: {
    en: { headline: 'Learn local AI. Free. Built around you.', sub: 'A personal program that adapts as you learn. Start in one click.', short: 'Learn local AI. Free.' },
    de: { headline: 'Lokale KI lernen. Kostenlos. Auf Sie zugeschnitten.', sub: 'Ein persönliches Programm, das sich Ihrem Lernfortschritt anpasst. Starten mit einem Klick.', short: 'Lokale KI lernen. Kostenlos.' },
    fr: { headline: 'Apprenez l’IA locale. Gratuit. Conçu pour vous.', sub: 'Un programme personnel qui s’adapte à votre progression. Démarrez en un clic.', short: 'Apprenez l’IA locale. Gratuit.' },
    es: { headline: 'Aprende IA local. Gratis. Hecho a tu medida.', sub: 'Un programa personal que se adapta mientras aprendes. Empieza con un clic.', short: 'Aprende IA local. Gratis.' },
    pt: { headline: 'Aprenda IA local. De graça. Feito para você.', sub: 'Um programa pessoal que se adapta conforme você aprende. Comece com um clique.', short: 'Aprenda IA local. De graça.' },
    ja: { headline: 'ローカルAIを学ぼう。無料。あなたに合わせて。', sub: '学ぶにつれて調整される個人向けプログラム。ワンクリックで始められます。', short: 'ローカルAIを学ぼう。無料。' },
    zh: { headline: '学习本地 AI。免费。为您量身定制。', sub: '会随学习进度自动调整的个人学习计划。一键开始。', short: '学习本地 AI。免费。' },
    ko: { headline: '로컬 AI 학습. 무료. 나에게 맞춘 프로그램.', sub: '배우는 속도에 맞춰 조정되는 개인 프로그램입니다. 한 번의 클릭으로 시작할 수 있습니다.', short: '로컬 AI 학습, 무료.' },
    ar: { headline: 'تعلّم الذكاء الاصطناعي المحلي. مجاناً. مصمَّم لك.', sub: 'برنامج شخصي يتكيّف مع تقدّمك في التعلّم. ابدأ بنقرة واحدة.', short: 'تعلّم الذكاء الاصطناعي المحلي. مجاناً.' },
  },
  B: {
    en: { headline: 'Pick a subject. Get your own local AI program.', sub: 'Lessons, quizzes and a final test, planned around your time. Free.', short: 'Your own local AI program.' },
    de: { headline: 'Thema wählen. Eigenes Programm für lokale KI erhalten.', sub: 'Lektionen, Quizfragen und Abschlusstest, geplant nach Ihrer Zeit. Kostenlos.', short: 'Ihr eigenes Programm für lokale KI.' },
    fr: { headline: 'Choisissez un sujet. Obtenez votre programme d’IA locale.', sub: 'Leçons, quiz et test final, planifiés selon votre temps. Gratuit.', short: 'Votre programme d’IA locale.' },
    es: { headline: 'Elige un tema. Recibe tu programa de IA local.', sub: 'Lecciones, cuestionarios y una prueba final, planificados según tu tiempo. Gratis.', short: 'Tu programa de IA local.' },
    pt: { headline: 'Escolha um assunto. Receba o seu programa de IA local.', sub: 'Lições, questionários e uma prova final, planejados conforme o seu tempo. De graça.', short: 'Seu programa de IA local.' },
    ja: { headline: 'テーマを選ぶだけ。あなた専用のローカルAIプログラム。', sub: 'レッスン、クイズ、最終テストを、あなたの時間に合わせて構成。無料です。', short: 'あなた専用のローカルAI学習。' },
    zh: { headline: '选个主题，获得专属的本地 AI 学习计划。', sub: '课程、测验和最终测试，按您的时间安排。免费。', short: '您的专属本地 AI 计划。' },
    ko: { headline: '주제를 고르고 나만의 로컬 AI 프로그램을 받아 보십시오.', sub: '레슨, 퀴즈, 최종 테스트를 가능한 시간에 맞춰 구성합니다. 무료입니다.', short: '나만의 로컬 AI 프로그램.' },
    ar: { headline: 'اختر موضوعاً واحصل على برنامجك الخاص في الذكاء الاصطناعي المحلي.', sub: 'دروس واختبارات قصيرة واختبار نهائي، مخطَّطة وفق وقتك. مجاناً.', short: 'برنامجك الخاص للذكاء الاصطناعي المحلي.' },
  },
  C: {
    en: { headline: 'Learn local AI at your level. Free.', sub: 'Tell Academy your subject, time and level. It builds the program, and an AI tutor answers your questions.', short: 'Learn local AI at your pace.' },
    de: { headline: 'Lokale KI lernen, auf Ihrem Niveau. Kostenlos.', sub: 'Nennen Sie Thema, Zeit und Wissensstand. Academy erstellt das Programm, ein KI-Tutor beantwortet Ihre Fragen.', short: 'Lokale KI lernen, in Ihrem Tempo.' },
    fr: { headline: 'Apprenez l’IA locale à votre niveau. Gratuit.', sub: 'Indiquez sujet, temps et niveau. Academy crée le programme, un tuteur IA répond à vos questions.', short: 'Apprenez l’IA locale à votre rythme.' },
    es: { headline: 'Aprende IA local a tu nivel. Gratis.', sub: 'Indica tema, tiempo y nivel. Academy crea el programa y un tutor de IA responde tus preguntas.', short: 'Aprende IA local a tu ritmo.' },
    pt: { headline: 'Aprenda IA local no seu nível. De graça.', sub: 'Informe assunto, tempo e nível. O Academy cria o programa e um tutor de IA responde às suas perguntas.', short: 'Aprenda IA local no seu ritmo.' },
    ja: { headline: 'ローカルAIを、あなたのレベルで学ぼう。無料。', sub: 'テーマ、時間、レベルを伝えるだけ。Academyがプログラムを作り、AIチューターが質問に答えます。', short: 'ローカルAIを自分のペースで。' },
    zh: { headline: '按您的水平学习本地 AI。免费。', sub: '告诉 Academy 主题、时间和水平，它会生成学习计划，AI 导师随时解答疑问。', short: '按您的节奏学本地 AI。' },
    ko: { headline: '내 수준에 맞춰 배우는 로컬 AI. 무료.', sub: '주제, 시간, 수준을 알려 주시면 Academy가 프로그램을 만들고 AI 튜터가 질문에 답합니다.', short: '내 속도로 배우는 로컬 AI.' },
    ar: { headline: 'تعلّم الذكاء الاصطناعي المحلي بما يناسب مستواك. مجاناً.', sub: 'أخبر Academy بالموضوع والوقت والمستوى، فتنشئ البرنامج ويجيب مدرّس بالذكاء الاصطناعي عن أسئلتك.', short: 'تعلّم الذكاء الاصطناعي المحلي بوتيرتك.' },
  },
  D: {
    en: { headline: 'Don’t just read. Start learning local AI.', sub: 'A personal program with lessons, quizzes and a final test. Free.', short: 'Start learning local AI.' },
    de: { headline: 'Nicht nur lesen. Lokale KI selbst lernen.', sub: 'Ein persönliches Programm mit Lektionen, Quizfragen und Abschlusstest. Kostenlos.', short: 'Jetzt lokale KI lernen.' },
    fr: { headline: 'Ne vous contentez pas de lire. Apprenez l’IA locale.', sub: 'Un programme personnel avec leçons, quiz et test final. Gratuit.', short: 'Apprenez l’IA locale.' },
    es: { headline: 'No solo leas. Empieza a aprender IA local.', sub: 'Un programa personal con lecciones, cuestionarios y una prueba final. Gratis.', short: 'Empieza a aprender IA local.' },
    pt: { headline: 'Não só leia. Comece a aprender IA local.', sub: 'Um programa pessoal com lições, questionários e uma prova final. De graça.', short: 'Comece a aprender IA local.' },
    ja: { headline: '読むだけで終わらせない。ローカルAIを学び始めよう。', sub: 'レッスン、クイズ、最終テストを備えた個人向けプログラム。無料です。', short: 'ローカルAIを学び始めよう。' },
    zh: { headline: '别只是读文章，开始学习本地 AI。', sub: '包含课程、测验和最终测试的个人学习计划。免费。', short: '开始学习本地 AI。' },
    ko: { headline: '읽는 데서 그치지 않고 로컬 AI를 익히십시오.', sub: '레슨, 퀴즈, 최종 테스트를 갖춘 개인 프로그램입니다. 무료입니다.', short: '로컬 AI 학습 시작하기.' },
    ar: { headline: 'لا تكتفِ بالقراءة. تعلّم الذكاء الاصطناعي المحلي فعلاً.', sub: 'برنامج شخصي من دروس واختبارات قصيرة واختبار نهائي. مجاناً.', short: 'ابدأ تعلّم الذكاء الاصطناعي المحلي.' },
  },
}
