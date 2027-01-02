// Shared wording for the developer and smart-home lists of 2027-01-02. Each spec passes its own text; the headings,
// labels, method notes and read time come from here, so the nine locales stay identical across these pages.
import type { Lang, ListCopy } from './list-spec'
import { copy as de } from './specs/best-local-ai-photo-libraries/de'
import { copy as fr } from './specs/best-local-ai-photo-libraries/fr'
import { copy as ja } from './specs/best-local-ai-photo-libraries/ja'
import { copy as zh } from './specs/best-local-ai-photo-libraries/zh'
import { copy as es } from './specs/best-local-ai-photo-libraries/es'
import { copy as pt } from './specs/best-local-ai-photo-libraries/pt'
import { copy as ar } from './specs/best-local-ai-photo-libraries/ar'
import { copy as ko } from './specs/best-local-ai-photo-libraries/ko'
import { en } from './specs/best-local-ai-photo-libraries'

const REF: Record<Lang, ListCopy> = { en, de, fr, ja, zh, es, pt, ar, ko }

// [read time, table text, method paragraph 1, method paragraph 2 (picks and testing), method paragraph 3 (inclusion)]
const W: Record<Lang, [string, string, string, string, string]> = {
  en: ['6 min read',
    'Read across a row to compare one pick, or down a column to compare one fact. Click a name to open its PromptQuorum review. The facts come from the directory records.',
    'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there.',
    'The picks follow each maker’s website, README or documentation and are chosen by the task each one is built for. PromptQuorum did not install or test them for this page, so it makes no claim about speed or output quality.',
    'A pick needs its own PromptQuorum review and an upstream update dated within the three months before this page was written. The picks are not ranked against each other.'],
  de: ['6 Min. Lesezeit',
    'Lesen Sie eine Zeile, um eine Empfehlung zu betrachten, oder eine Spalte, um eine Angabe zu vergleichen. Ein Klick auf den Namen öffnet den PromptQuorum-Testbericht. Die Angaben stammen aus dem Verzeichnis.',
    'Preis, Lizenz, Plattformen, Ausführungsort und Datum des letzten Updates sind einmal im Verzeichniseintrag jeder App gespeichert. Diese Seite liest sie von dort.',
    'Die Empfehlungen stützen sich auf Website, README oder Dokumentation des Anbieters und richten sich nach der Aufgabe, für die das Werkzeug gebaut ist. PromptQuorum hat sie für diese Seite weder installiert noch getestet und macht daher keine Aussage zu Tempo oder Ergebnisqualität.',
    'Eine Empfehlung braucht einen eigenen PromptQuorum-Testbericht und ein Upstream-Update aus den drei Monaten vor dem Schreiben dieser Seite. Die Empfehlungen sind nicht gegeneinander gerankt.'],
  fr: ['6 min de lecture',
    'Lisez une ligne pour examiner un choix, ou une colonne pour comparer une information. Cliquez sur un nom pour ouvrir sa fiche d’évaluation PromptQuorum. Les informations viennent de l’annuaire.',
    'Le prix, la licence, les plateformes, le lieu d’exécution et la date de la dernière mise à jour sont enregistrés une seule fois, dans la fiche d’annuaire de chaque application. Cette page les y lit.',
    'Les choix s’appuient sur le site, le README ou la documentation de chaque éditeur et suivent la tâche pour laquelle l’outil est conçu. PromptQuorum ne les a ni installés ni testés pour cette page et n’avance donc rien sur la vitesse ou la qualité des résultats.',
    'Un choix doit avoir sa propre évaluation PromptQuorum et une mise à jour en amont datant des trois mois précédant la rédaction de cette page. Les choix ne sont pas classés entre eux.'],
  ja: ['約6分で読めます',
    '行を横に読むと1つのおすすめを、列を縦に読むと1つの項目を比較できます。名前をクリックするとPromptQuorumのレビューが開きます。情報はディレクトリの記録に基づきます。',
    '価格、ライセンス、対応環境、実行場所、最終更新日は、各アプリのディレクトリ記録に一度だけ保存されています。このページはそこから読み込みます。',
    'おすすめは各開発元の公式サイト、README、ドキュメントに基づき、その道具が想定する用途で選びました。このページのためにPromptQuorumがインストールやテストをしたわけではないため、速度や出力品質については述べていません。',
    'おすすめに入るには、PromptQuorumの個別レビューと、このページの執筆前3か月以内の開発元の更新が必要です。おすすめ同士の順位は付けていません。'],
  zh: ['阅读约6分钟',
    '横向阅读可了解一款推荐，纵向阅读可比较某一项信息。点击名称可打开 PromptQuorum 评测。信息来自目录记录。',
    '价格、许可证、支持平台、运行位置和最后更新日期在每款应用的目录记录中只保存一次，本页直接读取。',
    '推荐依据各开发方的官网、README 或文档，按工具所针对的任务挑选。PromptQuorum 未为本页安装或测试这些工具，因此不对速度或输出质量作任何判断。',
    '入选需要有单独的 PromptQuorum 评测，且在本页撰写前三个月内有上游更新。推荐之间不分名次。'],
  es: ['6 min de lectura',
    'Lea una fila para ver una opción o una columna para comparar un dato. Haga clic en un nombre para abrir su reseña de PromptQuorum. Los datos salen del directorio.',
    'El precio, la licencia, las plataformas, el lugar de ejecución y la fecha de la última actualización se guardan una sola vez en la ficha de cada aplicación. Esta página los lee de ahí.',
    'Las opciones se basan en la web, el README o la documentación de cada fabricante y se eligen según la tarea para la que está hecha cada herramienta. PromptQuorum no las instaló ni las probó para esta página, así que no afirma nada sobre velocidad ni calidad de los resultados.',
    'Una opción necesita su propia reseña de PromptQuorum y una actualización del proyecto en los tres meses anteriores a la redacción de esta página. Las opciones no están ordenadas por puesto.'],
  pt: ['6 min de leitura',
    'Leia uma linha para ver uma opção ou uma coluna para comparar uma informação. Clique no nome para abrir a análise da PromptQuorum. Os dados vêm do diretório.',
    'Preço, licença, plataformas, onde roda e a data da última atualização ficam registrados uma única vez na ficha de cada aplicativo. Esta página lê de lá.',
    'As opções seguem o site, o README ou a documentação de cada desenvolvedor e foram escolhidas pela tarefa para a qual cada ferramenta foi feita. A PromptQuorum não as instalou nem testou para esta página, portanto não afirma nada sobre velocidade ou qualidade dos resultados.',
    'Uma opção precisa de análise própria da PromptQuorum e de uma atualização do projeto nos três meses anteriores à redação desta página. As opções não são classificadas entre si.'],
  ar: ['6 دقائق للقراءة',
    'اقرأ الصف لمعرفة خيار واحد، أو العمود لمقارنة معلومة واحدة. انقر على الاسم لفتح مراجعة PromptQuorum. المعلومات مأخوذة من سجلات الدليل.',
    'يُحفظ السعر والترخيص والمنصات ومكان التشغيل وتاريخ آخر تحديث مرة واحدة في سجل كل تطبيق في الدليل، وهذه الصفحة تقرأها منه.',
    'تستند الخيارات إلى موقع كل مطوّر أو ملف README أو الوثائق، واختيرت حسب المهمة التي صُممت لها كل أداة. لم تثبّت PromptQuorum هذه الأدوات ولم تختبرها لأجل هذه الصفحة، لذلك لا تقدّم أي ادعاء عن السرعة أو جودة النتائج.',
    'يشترط في كل خيار أن تكون له مراجعة خاصة من PromptQuorum وتحديث من المشروع خلال الأشهر الثلاثة السابقة لكتابة هذه الصفحة. الخيارات غير مرتبة بعضها فوق بعض.'],
  ko: ['약 6분 분량',
    '행을 가로로 읽으면 추천 하나를, 열을 세로로 읽으면 한 가지 항목을 비교할 수 있습니다. 이름을 누르면 PromptQuorum 리뷰가 열립니다. 정보는 디렉터리 기록에서 가져옵니다.',
    '가격, 라이선스, 지원 플랫폼, 실행 위치, 마지막 업데이트 날짜는 각 앱의 디렉터리 기록에 한 번만 저장되며, 이 페이지는 거기에서 읽어 옵니다.',
    '추천은 각 개발사의 웹사이트, README, 문서를 근거로 하며 도구가 만들어진 용도에 따라 골랐습니다. PromptQuorum은 이 페이지를 위해 설치하거나 테스트하지 않았으므로 속도나 결과 품질에 대해서는 말하지 않습니다.',
    '추천에 오르려면 PromptQuorum 개별 리뷰와 이 페이지 작성 전 3개월 이내의 개발 업데이트가 있어야 합니다. 추천 사이에 순위는 매기지 않았습니다.'],
}

export interface Own {
  title: string; seoTitle: string; meta: string; tw: string; intro: string; audience: string
  term: string; keywords: string[]; lead: string
  q: string; a: string; bullets: string[]
  tldr: { one: string; plain: string; items: string[] }
  which: { title: string; text: string; items: string[] }
  picks: Array<[slug: string, role: string, bestFor: string, why: string, skip: string]>
  tableTitle: string; how: string[]
  allTitle: string; allText: string
  mistakes: string[]; faq: Array<[string, string]>; sources: string[]; related: string[]
  about: string[]
}

export function mk(lang: Lang, x: Own): ListCopy {
  const r = REF[lang]
  const w = W[lang]
  return {
    title: x.title, seoTitle: x.seoTitle, metaDescription: x.meta, twitterDescription: x.tw, intro: x.intro,
    audience: x.audience, readTime: w[0], primaryTerm: x.term, targetKeywords: x.keywords, leadAnswerBlock: x.lead,
    quickAnswer: { question: x.q, answer: x.a, bullets: x.bullets },
    tldr: { title: r.tldr.title, ...x.tldr },
    which: x.which,
    picks: x.picks.map(([slug, role, bestFor, why, skip]) => ({ slug, role, bestFor, why, skip })),
    table: { title: x.tableTitle, text: w[1] },
    how: { title: r.how.title, items: x.how },
    all: { title: x.allTitle, text: x.allText },
    method: { title: r.method.title, content: [w[2], w[3], w[4]] },
    mistakes: { title: r.mistakes.title, items: x.mistakes },
    faq: { title: r.faq.title, faqs: x.faq.map(([q, a]) => ({ q, a })) },
    sources: { title: r.sources.title, items: x.sources },
    related: { title: r.related.title, items: x.related },
    breadcrumbHome: r.breadcrumbHome,
    aboutTerms: x.about,
    labels: r.labels,
  }
}
