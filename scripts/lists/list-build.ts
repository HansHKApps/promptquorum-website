// Compact builder for list specs: a locale file gives only the text that is specific to the list; section titles, labels and
// the standard method lines are shared (taken from the resume-builder list, so they match the other list pages).
import type { Lang, ListCopy } from './list-spec'
import { en } from './specs/best-local-ai-resume-builders'
import { copy as de } from './specs/best-local-ai-resume-builders/de'
import { copy as fr } from './specs/best-local-ai-resume-builders/fr'
import { copy as ja } from './specs/best-local-ai-resume-builders/ja'
import { copy as zh } from './specs/best-local-ai-resume-builders/zh'
import { copy as es } from './specs/best-local-ai-resume-builders/es'
import { copy as pt } from './specs/best-local-ai-resume-builders/pt'
import { copy as ar } from './specs/best-local-ai-resume-builders/ar'
import { copy as ko } from './specs/best-local-ai-resume-builders/ko'

const REF: Record<Lang, ListCopy> = { en, de, fr, ja, zh, es, pt, ar, ko }

interface Std { read: string; which: string; whichText: string; table: (n: number) => string; tableText: string; basis: string; src: string; rev: (n: string) => string; note: string; c: string }
const STD: Record<Lang, Std> = {
  en: { read: '7 min read', which: 'Which Tool for Which Job', whichText: '**Pick by the job you need done first.** Each line names the app to try.', table: (n) => `Comparison of the ${n} Picks`, tableText: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.', basis: 'The picks follow each maker’s website, repository or documentation, and are chosen by the job each app is built for. PromptQuorum did not install or test these apps, so it makes no claim about speed or quality. Sources were read for the linked reviews.', src: 'features, setup and licence.', rev: (n) => `${n} review`, note: 'setup, privacy and limits.', c: ': ' },
  de: { read: '7 Min. Lesezeit', which: 'Welches Werkzeug für welche Aufgabe', whichText: '**Wählen Sie nach der Aufgabe, die zuerst erledigt werden muss.** Jede Zeile nennt die App zum Ausprobieren.', table: (n) => `Die ${n} Empfehlungen im Vergleich`, tableText: 'Lesen Sie eine Zeile, um eine App einzuschätzen, oder eine Spalte, um einen Punkt zu vergleichen. Ein Klick auf den Namen öffnet den PromptQuorum-Testbericht. Alle Angaben stammen aus den Verzeichniseinträgen.', basis: 'Die Empfehlungen folgen den Angaben der Anbieter auf Website, Repository oder Dokumentation und richten sich nach der Aufgabe, für die jede App gebaut ist. PromptQuorum hat diese Apps nicht installiert oder getestet und macht daher keine Aussage zu Tempo oder Qualität. Die Quellen wurden für die verlinkten Berichte gelesen.', src: 'Funktionen, Einrichtung und Lizenz.', rev: (n) => `${n} im Bericht`, note: 'Einrichtung, Datenschutz und Grenzen.', c: ': ' },
  fr: { read: '7 min de lecture', which: 'Quel outil pour quelle tâche', whichText: '**Choisissez selon la tâche à régler en premier.** Chaque ligne nomme l’application à essayer.', table: (n) => `Comparatif des ${n} choix`, tableText: 'Lisez une ligne pour une application, ou une colonne pour comparer un critère. Cliquez sur un nom pour ouvrir sa fiche PromptQuorum. Toutes les données viennent des fiches de l’annuaire.', basis: 'Les choix suivent le site, le dépôt ou la documentation de chaque éditeur et dépendent de la tâche pour laquelle l’application est conçue. PromptQuorum n’a ni installé ni testé ces applications et n’affirme donc rien sur leur vitesse ou leur qualité. Les sources ont été lues pour les fiches liées.', src: 'fonctions, installation et licence.', rev: (n) => `Fiche ${n}`, note: 'installation, confidentialité et limites.', c: ' : ' },
  es: { read: '7 min de lectura', which: 'Qué herramienta para cada tarea', whichText: '**Elige según la tarea que necesites resolver primero.** Cada línea indica la aplicación que probar.', table: (n) => `Comparativa de las ${n} opciones`, tableText: 'Lee una fila para valorar una aplicación o una columna para comparar un dato. Haz clic en un nombre para abrir su reseña de PromptQuorum. Todos los datos proceden de las fichas del directorio.', basis: 'La selección se basa en la web, el repositorio o la documentación de cada desarrollador y en la tarea para la que está hecha cada aplicación. PromptQuorum no instaló ni probó estas aplicaciones, así que no afirma nada sobre velocidad ni calidad. Las fuentes se leyeron para las reseñas enlazadas.', src: 'funciones, instalación y licencia.', rev: (n) => `Reseña de ${n}`, note: 'instalación, privacidad y límites.', c: ': ' },
  pt: { read: '7 min de leitura', which: 'Qual ferramenta para cada tarefa', whichText: '**Escolha pela tarefa que você precisa resolver primeiro.** Cada linha indica o app para experimentar.', table: (n) => `Comparação das ${n} opções`, tableText: 'Leia uma linha para avaliar um app ou uma coluna para comparar um dado. Clique no nome para abrir a análise da PromptQuorum. Todos os dados vêm das fichas do diretório.', basis: 'As opções seguem o site, o repositório ou a documentação de cada desenvolvedor e a tarefa para a qual o app foi feito. A PromptQuorum não instalou nem testou esses apps e, por isso, não afirma nada sobre velocidade ou qualidade. As fontes foram lidas para as análises vinculadas.', src: 'recursos, instalação e licença.', rev: (n) => `Análise do ${n}`, note: 'instalação, privacidade e limites.', c: ': ' },
  ja: { read: '読了7分', which: '用途別のおすすめ', whichText: '**最初に片づけたい作業で選びます。**各行は、まず試すアプリを示します。', table: (n) => `厳選${n}件の比較`, tableText: '行を横に読むと1つのアプリを、列を縦に読むと1つの項目を比べられます。名前をクリックするとPromptQuorumのレビューが開きます。情報はすべてディレクトリの登録データによります。', basis: '選定は各開発元のサイト、リポジトリ、ドキュメントの記載と、アプリが想定する用途にもとづきます。PromptQuorumはこれらのアプリをインストールも検証もしていないため、速度や品質については述べません。出典はリンク先のレビュー作成時に確認したものです。', src: '機能、導入方法、ライセンス。', rev: (n) => `${n} のレビュー`, note: '導入、プライバシー、制限。', c: '：' },
  zh: { read: '阅读约7分钟', which: '按任务选工具', whichText: '**按您最先要解决的任务来选。**每一行给出建议先试的应用。', table: (n) => `${n}款精选对比`, tableText: '横向看一行了解一款应用，纵向看一列比较一项信息。点击名称可打开 PromptQuorum 评测。所有信息来自目录记录。', basis: '推荐依据各开发方网站、代码仓库或文档中的说明，并按应用的设计用途挑选。PromptQuorum 没有安装或测试这些应用，因此不对速度或质量作任何判断。资料在撰写所链接的评测时阅读。', src: '功能、安装与许可证。', rev: (n) => `${n} 评测`, note: '安装、隐私与限制。', c: '：' },
  ko: { read: '읽는 시간 7분', which: '작업별 추천 도구', whichText: '**가장 먼저 해결해야 할 작업을 기준으로 고르세요.** 각 줄은 먼저 써 볼 앱을 알려 줍니다.', table: (n) => `추천 ${n}개 비교`, tableText: '한 행을 읽으면 앱 하나를, 한 열을 읽으면 항목 하나를 비교할 수 있습니다. 이름을 누르면 PromptQuorum 리뷰가 열립니다. 모든 정보는 디렉터리 기록에서 가져옵니다.', basis: '추천은 각 개발사의 웹사이트, 저장소, 문서 설명과 앱이 만들어진 용도를 기준으로 했습니다. PromptQuorum은 이 앱들을 설치하거나 테스트하지 않았으므로 속도나 품질은 판단하지 않습니다. 출처는 링크된 리뷰를 작성할 때 확인했습니다.', src: '기능, 설치, 라이선스.', rev: (n) => `${n} 리뷰`, note: '설치, 개인정보, 한계.', c: ': ' },
  ar: { read: 'قراءة 7 دقائق', which: 'أي أداة لأي مهمة', whichText: '**اختر بحسب المهمة التي تريد إنجازها أولاً.** يذكر كل سطر التطبيق الذي تجرّبه.', table: (n) => `مقارنة الخيارات الـ${n}`, tableText: 'اقرأ الصف لتقييم تطبيق واحد، أو العمود لمقارنة معلومة واحدة. انقر على الاسم لفتح مراجعة PromptQuorum. كل المعلومات مأخوذة من سجلات الدليل.', basis: 'تستند الخيارات إلى موقع كل مطوّر أو مستودعه أو وثائقه، وإلى المهمة التي صُمم لها التطبيق. لم تثبّت PromptQuorum هذه التطبيقات ولم تختبرها، ولذلك لا تقدم أي حكم على السرعة أو الجودة. قُرئت المصادر عند إعداد المراجعات المرتبطة.', src: 'الميزات والإعداد والترخيص.', rev: (n) => `مراجعة ${n}`, note: 'الإعداد والخصوصية والقيود.', c: ': ' },
}

/** slug -> [app name, primary source URL] */
export type Src = Record<string, [string, string]>

export interface Compact {
  title: string; seo: string; meta: string; tw: string; intro: string; audience: string; term: string; kw: string[]
  lead: string; q: string; a: string; one: string; plain: string; caveat: string
  /** [role, bestFor, why, skip] in the order of the Src keys */
  picks: Array<[string, string, string, string]>
  how: string[]; allTitle: string; allText: string; mistakes: string[]
  faqs: Array<[string, string]>
  about: string[]
  /** related guide links as markdown, already with text */
  guides: string[]
}

export function build(lang: Lang, src: Src, d: Compact): ListCopy {
  const R = REF[lang], S = STD[lang]
  const slugs = Object.keys(src)
  if (slugs.length !== d.picks.length) throw new Error(`${lang}: ${d.picks.length} picks for ${slugs.length} apps`)
  const picks = d.picks.map(([role, bestFor, why, skip], i) => ({ slug: slugs[i]!, role, bestFor, why, skip }))
  const name = (s: string) => src[s]![0]
  const stop = lang === 'ja' || lang === 'zh' ? '。' : '.'
  return {
    title: d.title, seoTitle: d.seo, metaDescription: d.meta, twitterDescription: d.tw, intro: d.intro,
    audience: d.audience, readTime: S.read, primaryTerm: d.term, targetKeywords: d.kw,
    leadAnswerBlock: d.lead,
    quickAnswer: { question: d.q, answer: d.a, bullets: picks.map((p) => `${p.bestFor}${S.c}${name(p.slug)}${stop}`) },
    tldr: { title: R.tldr.title, one: d.one, plain: d.plain, items: [...picks.map((p) => `${p.bestFor}${S.c}{app:${p.slug}}${stop}`), d.caveat] },
    which: { title: S.which, text: S.whichText, items: picks.map((p) => `**${p.bestFor}${S.c.trim()}** {app:${p.slug}}${stop}`) },
    picks,
    table: { title: S.table(picks.length), text: S.tableText },
    how: { title: R.how.title, items: d.how },
    all: { title: d.allTitle, text: d.allText },
    method: { title: R.method.title, content: [R.method.content[0]!, S.basis, R.method.content[2]!] },
    mistakes: { title: R.mistakes.title, items: d.mistakes },
    faq: { title: R.faq.title, faqs: d.faqs.map(([q, a]) => ({ q, a })) },
    sources: { title: R.sources.title, items: slugs.map((s) => `[${name(s)}](${src[s]![1]})${S.c}${S.src}`) },
    related: { title: R.related.title, items: [...d.guides, ...slugs.map((s) => `[${S.rev(name(s))}](/power-local-llm/${s}-review)${S.c}${S.note}`)] },
    breadcrumbHome: R.breadcrumbHome,
    aboutTerms: d.about,
    labels: R.labels,
  }
}
