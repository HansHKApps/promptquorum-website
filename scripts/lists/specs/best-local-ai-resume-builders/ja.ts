import type { ListCopy } from '../../list-spec'
import { copy as ref } from '../best-local-ai-photo-libraries/ja'

export const copy: ListCopy = {
  title: 'ローカルAIで履歴書・職務経歴書を作る：おすすめ3選',
  seoTitle: '職務経歴書をローカルAIで作成：Ollama対応3選',
  metaDescription: 'ローカルモデルで職務経歴書を作成・調整。Reactive Resume、Resume Matcher、Dossierを用途、対応OS、ライセンス、データの流れで比較します。',
  twitterDescription: 'Ollama経由のローカルモデルで使える無料の履歴書作成ツール3選と、その選び方。',
  intro: '作成とデザインには{app:reactive-resume}、求人ごとの調整には{app:resume-matcher}、転職活動全体の管理には{app:dossier}を選びます。3つとも無料のオープンソースで、Ollamaを通じて手元のコンピューターのモデルを使えます。価格、対応環境、ライセンス、最終更新は各アプリのディレクトリ記録によります。末尾の表にはディレクトリ内の履歴書作成ツール全{N}件を掲載しています。',
  audience: '職務経歴書やカバーレターにAIの助けがほしく、文章は自分のコンピューターに置いておきたい求職者・転職希望者',
  readTime: '6分で読める',
  primaryTerm: 'ローカルAI 職務経歴書 作成',
  targetKeywords: ['職務経歴書 ai ローカル', '履歴書作成 ollama', '職務経歴書 セルフホスト', '履歴書 オープンソース ai', '職務経歴書 ai 無料 クラウドなし', 'カバーレター ローカルai', '履歴書 オフライン 作成'],
  leadAnswerBlock: '**多くの人に向くローカルAIの履歴書作成ツールは、作成とデザインならReactive Resumeです。1つの基本経歴を求人ごとに調整するならResume Matcher、調整、カバーレター、応募管理をまとめるならDossierを選びます。**',
  quickAnswer: {
    question: 'ローカルAIで使える履歴書作成ツールはどれがおすすめですか？',
    answer: '書類そのものの作成には、テンプレートとPDF・Word出力を備えたReactive Resumeをおすすめします。求人への調整はResume Matcher、転職活動全体の管理はDossierです。いずれもOllama経由でローカルモデルを使えます。',
    bullets: [
      '作成とデザイン：Reactive Resume（無料、MIT。オンライン、iOS、Android、セルフホスト）。',
      '求人ごとの調整：Resume Matcher（無料、Apache-2.0。自分で実行します）。',
      '活動全体の管理：Dossier（無料、AGPL-3.0。Windows、Linux、セルフホスト）。',
      '文章を手元に置くには、自分で実行してローカルモデルを接続します。',
    ],
  },
  tldr: {
    title: '重要ポイント',
    one: 'Reactive Resumeは書類を作り、Resume Matcherは求人に合わせ、Dossierは活動全体を管理します。3つともローカルモデルを使えます。',
    plain: 'ローカルAIの履歴書作成ツールは、手元のコンピューターで動く言語モデルで文章の作成や調整を助けます。文章をクラウドのAIサービスに送る必要はありません。ただし、アプリを自分で実行し、ローカルモデルを接続した場合に限ります。',
    items: [
      '作成、テンプレート、出力：{app:reactive-resume}。',
      '基本の経歴を1つ用意し、求人ごとに調整版を作成：{app:resume-matcher}。',
      '調整した書類と応募管理：{app:dossier}。',
      'クラウド事業者を使うと、経歴の文章はその事業者に送られます。',
    ],
  },
  which: {
    title: '用途別の選び方',
    text: '**いちばん時間がかかる作業で選びます。** 各行は最初に試すアプリです。',
    items: [
      '**見栄えのよい書類を一から作る：** {app:reactive-resume}。',
      '**手元の経歴を多くの求人に合わせる：** {app:resume-matcher}。',
      '**求人、書類、応募状況をまとめる：** {app:dossier}。',
      '**サーバーなしでブラウザーやスマホで使う：** {app:reactive-resume}にはホスト型サービスがあり、書類は運営者のサーバーに保存されます。',
      '**日本語の画面で使う：** {app:resume-matcher}の公式リポジトリは日本語の画面を掲載しています。日本の応募書類の様式に合うかは、出力して確認してください。',
    ],
  },
  picks: [
    {
      slug: 'reactive-resume',
      role: 'テンプレート付きの履歴書・カバーレター作成',
      bestFor: '書類の作成とデザイン',
      why: '**Reactive Resumeは、MITライセンスの無料の履歴書・カバーレター作成ツールです。** [README](https://github.com/reactive-resume/reactive-resume)には、PDFのライブプレビュー、18種類のテンプレート、PDF・Word・Markdown・JSON出力、求人のキーワード確認、応募管理が挙げられています。AIアシスタントは任意で、Ollamaなど自分で接続した提供元を使えます。',
      skip: 'AIが最初から内蔵されたものを求める人には向きません。モデルは自分で接続します。ローカルで使うならセルフホストしてください。[プライバシーポリシー](https://docs.rxresu.me/legal/privacy-policy)（2026年12月23日確認）は、アカウントと書類を保存するホスト型サービスを説明しています。',
    },
    {
      slug: 'resume-matcher',
      role: '求人ごとに経歴書を調整',
      bestFor: '多くの求人への調整',
      why: '**Resume Matcherは、応募先ごとに基本の経歴書のコピーを書き直します。** [リポジトリ](https://github.com/srbhr/Resume-Matcher)によると、カバーレターの作成とPDF出力もできます。[1.4.0のリリースノート](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0)では、数字、名称、ツール、スキルが増減する書き換えを破棄する事実確認が説明されています。',
      skip: 'Dockerもソースからの実行も使いたくない人には向きません。[開発元の記事](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)（2027年1月2日確認）によると、内容は手元の環境に暗号化されずに保存され、クラウド事業者を使うと連絡先を含む経歴書全体が送られます。',
    },
    {
      slug: 'dossier',
      role: '書類調整ができる転職活動ワークスペース',
      bestFor: '転職活動全体の管理',
      why: '**Dossierは、求人に合わせた履歴書とカバーレターを下書きし、応募状況を管理します。** [プロジェクト](https://github.com/AienTech/dossier)によると、求人の要件のうちプロフィールが満たすものを示し、プロフィールにある事実だけで下書きします。OllamaとLM Studioに対応します。',
      skip: 'Mac用デスクトップアプリや日本語の画面が必要な人には向きません。デスクトップ版はWindowsとLinux向けで、画面は英語です。ホスト型モデルを使うと、[経歴書の取り込み時にファイル全文が送られます](https://github.com/AienTech/dossier/blob/main/PRIVACY.md)。',
    },
  ],
  table: { title: 'おすすめ3件の比較', text: ref.table.text },
  how: {
    title: '選び方',
    items: [
      '**文章をどこまで出してよいか決めます。** 完全にローカルにするには、アプリを自分で実行し、Ollamaなどのローカルサーバーを接続します。',
      '**コンピューターを確認します。** [Dossierの提供元ガイド](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider)は約6 GBのメモリを使う7Bモデルを提案し、提案は未測定だとしています。',
      '**必要な出力形式を確認します。** 応募フォームによってはPDFではなくWordを求められます。',
      '**AIの修正はすべて読みます。** 送る前に日付、会社名、数字、スキルを確認します。',
    ],
  },
  all: { title: 'ディレクトリ内の履歴書作成ツール一覧', text: '表はPromptQuorumのレビューがある履歴書作成ツール全{N}件を、アルファベット順に掲載しています。' },
  method: {
    title: ref.method.title,
    content: [
      '価格、ライセンス、プラットフォーム、動作場所、最終更新日は、各アプリのディレクトリ記録に1か所だけ保存されています。このページはそこから読み込みます。',
      '候補は各開発元のWebサイト、README、ドキュメントに基づき、各アプリが想定する作業で選んでいます。PromptQuorumはこれらのアプリをインストールもテストもしていないため、文章の品質、採用管理システムでの結果、速度については何も主張しません。',
      'PromptQuorum自身のレビューがあるアプリだけを掲載しています。候補同士に順位はありません。',
    ],
  },
  mistakes: {
    title: ref.mistakes.title,
    items: [
      '**無料アプリならローカルモデルだと思い込む。** 文章の送り先は、接続するモデルで決まります。',
      '**AIの文章を読まずに送る。** モデルは事実でないスキルや数字を加えることがあります。',
      '**セルフホストしたツールをインターネットに公開する。** [1.4.0のノート](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0)によると、Resume Matcherにはログイン機能がありません。手元の環境で使ってください。',
    ],
  },
  faq: {
    title: ref.faq.title,
    faqs: [
      { q: 'ローカルAIで使える履歴書作成ツールはどれがおすすめですか？', a: '作成とデザインはReactive Resume、求人への調整はResume Matcher、転職活動の管理はDossierです。どの作業がいちばん必要かで選びます。' },
      { q: 'クラウドに送らずにAIで職務経歴書を書けますか？', a: 'はい。これらのアプリを自分のコンピューターやサーバーで実行し、Ollamaなどのローカルモデルを接続します。クラウド事業者やホスト型サービスを使うと、文章は外部に送られます。' },
      { q: 'これらのツールは無料ですか？', a: '3つとも無料のオープンソースとして記録されています。サーバーの運用や有料のAI事業者には費用がかかる場合があります。' },
      { q: 'どのローカルモデルが必要ですか？', a: 'Resume Matcherの開発元はOllamaの選択肢の1つとしてLlama 3.2を挙げ、Dossierのガイドは約6 GBのメモリを使うqwen2.5:7bを提案しています。どちらもPromptQuorumがテストした最低要件ではありません。' },
      { q: 'AIで作った書類なら採用管理システムを通過できますか？', a: 'それを約束できるツールはありません。キーワード確認は書類と求人の差を示すもので、判断するのは採用側です。' },
    ],
  },
  sources: {
    title: ref.sources.title,
    items: [
      '[Reactive ResumeのREADME](https://github.com/reactive-resume/reactive-resume)：機能、ライセンス、AI提供元。',
      '[Resume Matcherのリポジトリ](https://github.com/srbhr/Resume-Matcher)：機能、導入、ライセンス。',
      '[Dossierのリポジトリ](https://github.com/AienTech/dossier)：機能、対応環境、プライバシー。',
    ],
  },
  related: {
    title: ref.related.title,
    items: [
      '[ローカルAIの文章・メール・文書ツール比較](/power-local-llm/local-ai-writing-document-apps-compared)：機能一覧表。',
      '[Reactive Resumeレビュー](/power-local-llm/reactive-resume-review)：導入、プライバシー、制限。',
      '[Resume Matcherレビュー](/power-local-llm/resume-matcher-review)：データの流れと導入。',
      '[Dossierレビュー](/power-local-llm/dossier-review)：導入前の確認点。',
    ],
  },
  breadcrumbHome: ref.breadcrumbHome,
  aboutTerms: ['職務経歴書', 'ローカルAI', 'Ollama'],
  labels: ref.labels,
}
