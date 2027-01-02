import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/ja'

export const copy: ListCopy = {
  title: 'ローカルで使えるデータラベリングツールおすすめ：自分のマシンでデータセット作成',
  seoTitle: 'ローカルで使うデータラベリングツールおすすめ8選',
  metaDescription: '自分のマシンでデータにラベル付け。Labelme、X-AnyLabeling、Label Studio、CVATなどを、データの種類、チーム利用、対応OS、価格、ライセンスで比較します。',
  twitterDescription: '自分のPCやサーバーで動くラベリングツール。画像、動画、テキスト、音声、細胞、動物の姿勢に対応し、価格とライセンスも掲載。',
  intro: 'これらのツールは、自分で管理するハードウェア上でデータに注釈を付けます。モデルの学習や検証の第一歩です。1人向けのデスクトップ作業（{app:labelme}、{app:x-anylabeling}）、チーム用サーバー（{app:cvat}、{app:label-studio}、{app:geti}）、データセットの点検（{app:fiftyone}）、研究画像（{app:sleap}、{app:cellpose}）を選びました。末尾の表にはこのリストの全{N}件を掲載しています。',
  audience: 'データセットを作成・整理し、データを自分の機器に置いておきたい方',
  readTime: '6分で読める',
  primaryTerm: 'ローカル データラベリングツール',
  targetKeywords: [
    'データラベリングツール ローカル',
    'アノテーションツール セルフホスト',
    '画像アノテーション オフライン',
    '画像ラベリング オープンソース',
    'label studio 代替 セルフホスト',
    'ローカルai データセット作成',
    '動画アノテーション セルフホスト',
  ],
  leadAnswerBlock: '**1人で画像にラベルを付けるなら、LabelmeかX-AnyLabelingから始めます。**チームならCVAT、テキストや音声と画像をまとめて扱うならLabel Studioが向いています。',
  quickAnswer: {
    question: 'ローカルで使うデータラベリングツールはどれがおすすめですか？',
    answer: 'データと人数で決まります。1人で画像を扱うならLabelmeかX-AnyLabeling、画像や動画のチームならCVAT、テキスト・音声・画像を1台のサーバーで扱うならLabel Studioです。',
    bullets: [
      '1人でのデスクトップ画像ラベリング：LabelmeかX-AnyLabeling。',
      '確認工程のある画像・動画チーム：CVAT。',
      'テキスト、音声、画像、時系列：Label Studio。',
      '細胞や動物の姿勢：CellposeかSLEAP。',
    ],
  },
  tldr: {
    title: '重要ポイント',
    one: 'ローカルのラベリングツールは、データの種類、チームの規模、モデル支援の必要度で選びます。',
    plain: 'モデルに学習させるには、データの中身を誰かが示す必要があります。物体を囲む枠や、文の分類などです。これらのツールはその作業を自分のPCやサーバーで行います。',
    items: [
      '1人で画像：{app:labelme}か{app:x-anylabeling}。',
      'チーム：{app:cvat}、{app:label-studio}、{app:geti}。',
      'データセットの問題を探す：{app:fiftyone}。',
      '研究画像：細胞は{app:cellpose}、動物の姿勢は{app:sleap}。',
    ],
  },
  which: {
    title: '作業に合うツール',
    text: 'データの種類と人数から考えます。',
    items: [
      'シンプルなデスクトップアプリが欲しい：{app:labelme}。',
      'モデルにラベル案を出させたい：{app:x-anylabeling}。',
      '複数人で1台のサーバーを使う：{app:cvat}か{app:label-studio}。',
      'ラベル付け、学習、実行をまとめたい：{app:geti}。',
    ],
  },
  picks: [
    {
      slug: 'x-anylabeling',
      role: 'モデルの下書き付きデスクトップ作業',
      bestFor: '1人で大量の画像',
      why: '**X-AnyLabelingは無料のGPL-3.0デスクトップツールで、YOLO、SAM、OCRなどのモデルでラベル案を作ります。**画像、動画、点群を扱えます。',
      skip: '注意点：[リリースページ](https://github.com/CVHub520/X-AnyLabeling/releases/tag/v4.3.5)のmacOS版は未署名と表示されています。チャットボットと文書解析の機能は、設定した外部サービスにデータを送る場合があります。',
    },
    {
      slug: 'labelme',
      role: 'JSONに保存するシンプルな注釈',
      bestFor: '手軽に始めたい人',
      why: '**Labelmeは画像ごとにJSONファイルを保存し、多角形や矩形などの図形とオフラインのAI下書きに対応します。**[プライバシーポリシー](https://labelme.io/privacy-policy)によると、画像はアップロードされません。有料アプリでAIエージェントを接続すると、開いている画像とラベルがそのエージェントに渡る場合があります。',
      skip: '注意点：オープンソースのGPL-3.0 Pythonパッケージと、ログインしてダウンロードする有料の[単体アプリ](https://labelme.io/docs/install-labelme-app)（短い試用あり）の2通りがあります。',
    },
    {
      slug: 'label-studio',
      role: '多様なデータを扱う1台のサーバー',
      bestFor: 'テキスト・音声・画像の混在作業',
      why: '**Label Studio Community Editionは、テキスト、音声、画像、動画、HTML、時系列に対応するApache-2.0のWebアプリで、REST APIがあります。**pipかDockerで導入し、公式文書は8GB以上のRAMを求めています。',
      skip: '注意点：利用統計とエラー報告は初期状態で有効、無料版にユーザー権限はありません。公開された[セキュリティ勧告](https://github.com/HumanSignal/label-studio/security/advisories)のため、1.23.2以降を使ってください。',
    },
    {
      slug: 'cvat',
      role: 'チーム向けの画像・動画注釈',
      bestFor: '確認工程と権限',
      why: '**CVAT CommunityはMITライセンスのセルフホスト型ツールで、画像、動画、音声、3Dデータに対応し、組織、権限、確認工程があります。**Docker Composeで導入します。',
      skip: '注意点：最新のセグメンテーションモデルは無料版に含まれません。公開された[セキュリティ勧告](https://github.com/cvat-ai/cvat/security/advisories)のため、2.87.0以降を使ってください。',
    },
    {
      slug: 'geti',
      role: '画像モデルのラベル付けから実行まで',
      bestFor: '写真からモデルまで',
      why: '**Getiは画像にラベルを付け、画像モデルを学習し、自分の機器で実行するオープンソースの基盤です。**公式文書はCPU8スレッド、RAM16GB、ディスク40GBを求めています。',
      skip: '注意点：[導入ガイド](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)には組み込みのログインがなく、初期設定で全ネットワークインターフェースを待ち受けると記載されています。AGPLなど独自ライセンスのモデルもあります。',
    },
    {
      slug: 'fiftyone',
      role: '既存データセットの点検',
      bestFor: '注釈ミスの発見',
      why: '**FiftyOneはデータセットを閲覧し、モデルの予測を比べ、注釈ミスを探すツールです。**[注釈ガイド](https://docs.voxel51.com/user_guide/annotation.html)では、内蔵の編集機能はその場の修正向けと説明されています。',
      skip: '注意点：利用状況の追跡は初期状態で有効で、FIFTYONE_DO_NOT_TRACKで止められます。CVAT連携は変更しない限りホスト型サーバーに向きます。',
    },
    {
      slug: 'sleap',
      role: '動物の姿勢追跡',
      bestFor: '行動研究の動画',
      why: '**SLEAPは動物の姿勢を追跡します。少数のフレームにラベルを付け、学習、予測、修正の順に進めます。**特許権を許諾しないBSD-3-Clause-Clearライセンスで無料です。',
      skip: '注意点：端末から導入し、[設定ファイル](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py)のとおり利用状況の通知は初期状態で有効です。',
    },
    {
      slug: 'cellpose',
      role: '細胞と核のマスク',
      bestFor: '顕微鏡画像',
      why: '**Cellposeは細胞や核のマスクを描き、画面で修正でき、修正内容で追加学習します。**Pythonで導入し、8GB以上のRAMが必要です。',
      skip: '注意点：[プロジェクトページ](https://github.com/MouseLand/cellpose)によると、モデルは非商用ライセンスのデータで学習されています。商用利用の前に確認してください。',
    },
  ],
  table: {
    title: 'おすすめの比較',
    text: '対応OS、価格、ライセンス、最終更新は各アプリの登録情報から表示しています。',
  },
  how: {
    title: '選び方',
    items: [
      '**データの種類。**画像、動画、テキスト、音声、3D、研究画像でかなり絞れます。',
      '**人数。**1人ならデスクトップアプリで足り、チームにはアカウントと確認工程が必要です。',
      '**モデル支援。**下書きは操作を減らしますが、人の確認が必要です。',
      '**書き出し。**学習ツールが読める形式かを確認します。',
    ],
  },
  all: {
    title: 'このリストのラベリングツール全{N}件',
    text: 'ディレクトリのデータラベリング分類の項目です。最近更新のない項目には警告が付きます。',
  },
  method: {
    title: '選定方法',
    content: [
      '選定条件は、PromptQuorumの個別レビューがあること、自分のPCやサーバーで動かせること、直近3か月以内に更新があることです。用途別の編集判断であり、測定による順位ではありません。',
      '情報は各アプリのレビューと、そこにリンクされた開発元ページに基づき、2027年1月2日までに確認しました。PromptQuorumはこれらを実行も計測もしておらず、ラベルの品質や速度については述べません。',
    ],
  },
  mistakes: {
    title: 'よくある失敗',
    items: [
      '**下書きを確認せず採用する。**モデルの誤りがデータ全体で繰り返される場合があります。',
      '**基準を決めずに始める。**最初のまとまりの前に、各クラスの意味を書き出してください。',
      '**根拠なく人物にラベルを付ける。**人の画像、音声、文章はプライバシーと同意のルールを確認してください。本ページは一般情報で、法律の助言ではありません。',
      '**サーバーをインターネットに公開する。**ログインの内側に置き、最新に保ってください。セキュリティ助言ではありません。',
    ],
  },
  faq: {
    title: 'よくある質問',
    faqs: [
      {
        q: 'データは自分のマシンに残りますか？',
        a: 'ローカル導入ならファイルは手元に残りますが、利用統計を送るものや設定した外部サービスに接続するものもあります。各項目の注意点を確認してください。',
      },
      {
        q: 'テキストのラベリングに向くツールは？',
        a: 'ここではLabel Studioを選んでいます。音声や画像も扱えます。',
      },
      {
        q: '無料ですか？',
        a: '複数がオープンソースです。Labelmeは有料の単体アプリもあり、有料版を持つプロジェクトもあります。価格とライセンスは表をご覧ください。',
      },
      {
        q: 'グラフィックカードは必要ですか？',
        a: '手作業のラベル付けには通常不要です。下書き生成と学習は、あると速くなります。',
      },
      {
        q: 'このラベルでファインチューニングできますか？',
        a: '書き出し形式が学習ツールに合い、データの権利があれば可能です。',
      },
      {
        q: 'PromptQuorumはリンクから収益を得ますか？',
        a: '執筆時点で、本ページのツールとアフィリエイト関係はなく、リンクから手数料は発生しません。',
      },
    ],
  },
  sources: {
    title: '出典',
    items: [
      '各アプリのレビューと、各項目にリンクした開発元ページ（2027年1月2日までに確認）。',
      '[PromptQuorumローカルAIアプリ一覧](/directory)：本ページが参照する登録情報。',
    ],
  },
  related: {
    title: '関連記事',
    items: [
      '[ローカルLLMの学習・運用ツール比較](/power-local-llm/local-llm-train-operate-compared)：できたデータセットの使い道。',
      '[LoRAでローカルLLMをファインチューニング](/local-llms/fine-tuning-local-llms-lora)：学習で例がどう使われるか。',
      '[ローカルAIアプリ一覧](/directory)：その他のローカルAIツール。',
    ],
  },
  breadcrumbHome: 'ホーム',
  aboutTerms: [
    'データラベリング',
    '画像アノテーション',
    'データセット',
  ],
  labels: base.labels,
}
