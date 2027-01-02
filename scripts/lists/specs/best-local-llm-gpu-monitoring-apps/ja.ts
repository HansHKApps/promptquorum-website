import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/ja'

export const copy: ListCopy = {
  title: 'ローカルLLM向けGPUモニターおすすめ：ハードウェアの動きを見える化',
  seoTitle: 'ローカルLLM向けGPU・システム監視アプリおすすめ',
  metaDescription: 'ローカルモデル実行中のGPUとメモリの使用状況を確認。SiliconScope、LLM Radar、1Panelを対応OS、価格、ライセンス、表示項目、最終更新で比較し、選び方も紹介します。',
  twitterDescription: 'ローカルLLMのGPU、メモリ、システム負荷を表示する3つのアプリ。Apple Silicon搭載MacとLinuxサーバー向け。',
  intro: 'ディレクトリの3つのアプリは、ローカルモデル実行中にハードウェアが何をしているかを表示します：{app:siliconscope}、{app:llm-radar}、{app:1panel}です。2つはApple Silicon搭載Mac向け、1つはLinuxサーバー向けのブラウザ管理画面です。Mac向けの2つはモデルを実行せず、サーバー管理画面は実行するプログラムを導入します。末尾の表にはこのリストの全{N}件を掲載しています。',
  audience: 'ローカルLLMを動かし、GPU、メモリ、システム負荷を確認したい方',
  readTime: '5分で読める',
  primaryTerm: 'ローカルLLM GPUモニター',
  targetKeywords: [
    'gpuモニター ローカルllm',
    'vram 使用量 確認 llm',
    'mac gpu モニター ollama',
    'apple silicon llm モニター',
    'linux サーバー nvidia gpu 監視 ollama',
    'モデル メモリ使用量 mac',
    'ローカルai システムモニター',
  ],
  leadAnswerBlock: '**Apple Silicon搭載Macなら、チップとメモリの状況はSiliconScope、モデルを保持中のアプリはLLM Radarで確認します。**NVIDIAカードのあるLinuxサーバーでは、1PanelがGPU使用状況をブラウザに表示します。',
  quickAnswer: {
    question: 'ローカルLLM実行中のGPU監視には、どのアプリがおすすめですか？',
    answer: 'お使いのマシンで決まります。SiliconScopeはApple Silicon搭載Macのチップを読み取り、LLM RadarはどのMacアプリがモデルを保持しているかを示し、1PanelはLinuxサーバーのNVIDIA GPUを表示します。',
    bullets: [
      'Macのメモリ帯域、演算、発熱、電力：SiliconScope。',
      'Macでどのアプリがどのモデルを保持中か：LLM Radar。',
      'Ollamaを使うLinuxサーバーのブラウザ管理：1Panel。',
      '複数のマシンを1画面で：エージェント併用のSiliconScope。',
    ],
  },
  tldr: {
    title: '重要ポイント',
    one: 'ローカルAIのハードウェア負荷を表示する3つのアプリを、対応OSと測定内容で選びました。',
    plain: 'ローカルモデルはメモリに収まり、チップで計算される必要があります。モニターはメモリの使用量、GPUの稼働、発熱を表示し、マシンに合うモデルサイズ選びに役立ちます。',
    items: [
      'Apple Siliconの各種表示：{app:siliconscope}。',
      'Macでアプリごとの読み込みモデル：{app:llm-radar}。',
      'GPUページを持つLinuxサーバー管理画面：{app:1panel}。',
      'PromptQuorumはこれらを実行も測定もしていません。',
    ],
  },
  which: {
    title: 'マシンに合うモニター',
    text: 'まず、モデルを動かすコンピューターから考えます。',
    items: [
      'モデルが遅く感じるApple Silicon搭載Mac：{app:siliconscope}。',
      '複数のアプリがモデルを読み込むMac：{app:llm-radar}。',
      'ブラウザで管理するLinuxサーバー：{app:1panel}。',
      'MacからLinuxのGPUマシンを監視：エージェント併用の{app:siliconscope}。',
    ],
  },
  picks: [
    {
      slug: 'siliconscope',
      role: 'Apple Siliconのチップ・メモリ・発熱を表示',
      bestFor: 'モデルの制約要因を確認',
      why: '**SiliconScopeは無料のMITライセンスのMac用モニターで、[README](https://github.com/kennss/SiliconScope)にはCPU、GPU、Neural Engine、メモリ帯域、電力、温度の表示が記載されています。**ローカルAI向けのカードは稼働中の演算部と読み込み中のモデルを示し、小さなエージェントでLinuxのNVIDIA機や別のMacの情報も集められます。',
      skip: '注意点：完全版はApple Silicon上のmacOS 14以降が必要で、Appleの非公開インターフェースを読み取るため、macOSの更新で表示が変わる可能性があります。',
    },
    {
      slug: 'llm-radar',
      role: 'メモリにモデルを保持するMacアプリを表示',
      bestFor: '置き忘れたモデルを発見',
      why: '**LLM RadarはMacのメニューバーアプリで、[開発元](https://llm-radar-eta.vercel.app)によると、どのローカルAIアプリがモデルを保持し、各モデルがどれだけメモリを使い、どれだけ待機しているかを一覧表示します。**監視は無料で、買い切りのProライセンスでモデルファイルの削除が加わります。',
      skip: '注意点：ソースは非公開で、[プライバシーポリシー](https://llm-radar-eta.vercel.app/#privacy)によると、利用統計とクラッシュ報告はオフにするまで有効です。',
    },
    {
      slug: '1panel',
      role: 'Linuxサーバー管理画面のGPUページ',
      bestFor: 'NVIDIAサーバーをブラウザで',
      why: '**1PanelはGPL-3.0のLinux向けサーバー管理画面で、[GPUページ](https://1panel.pro/docs/v2/user_manual/ai/gpu/)はnvidia-smiで読み取ったNVIDIAカードを表示します。**同じ画面からOllamaを導入し、モデルやコンテナを管理できます。',
      skip: '注意点：本格的なサーバー管理画面で、ログインするとサーバーを操作できます。最新に保ち、インターネットに公開しないでください。一部のAI機能は有料版が必要です。',
    },
  ],
  table: {
    title: 'おすすめの比較',
    text: '対応OS、価格、ライセンス、最終更新は各アプリの登録情報から表示しています。',
  },
  how: {
    title: '選び方',
    items: [
      '**対応OS。**2つはApple Silicon搭載Mac向け、1つはLinuxサーバー向けです。',
      '**知りたいこと。**チップの数値、読み込み中モデルの一覧、サーバーの全体像のどれかを決めます。',
      '**見る場所。**メニューバー、デスクトップの画面、別のPCのブラウザ。',
      '**データ。**アプリが何を送信し、何をオフにできるかを確認します。',
    ],
  },
  all: {
    title: 'このリストの監視アプリ全{N}件',
    text: 'ディレクトリでGPU監視に分類された項目です。最近更新のない項目には警告が付きます。',
  },
  method: {
    title: '選定方法',
    content: [
      '選定条件は、PromptQuorumの個別レビューがあること、GPUまたはモデルのメモリ使用を表示する方法が文書化されていること、直近3か月以内に更新があることです。マシン別の編集判断であり、測定による順位ではありません。',
      '情報は各アプリのレビューと、そこにリンクされた開発元ページに基づき、2026年12月17日から2027年1月2日に確認しました。PromptQuorumはこれらを実行しておらず、表示の正確さについては述べません。',
    ],
  },
  mistakes: {
    title: 'よくある失敗',
    items: [
      '**GPU使用率だけを見る。**GPUが空いて見えても、メモリ量や帯域がモデルの足かせになることがあります。',
      '**読み込んだモデルを忘れる。**会話を終えてもモデルがメモリに残ることがあります。',
      '**ぎりぎり収まるモデルを読み込む。**コンテキストとOSの分の余裕を残してください。',
      '**サーバー管理画面をインターネットに公開する。**先にアクセスを制限してください。本ページは一般情報で、セキュリティ助言ではありません。',
    ],
  },
  faq: {
    title: 'よくある質問',
    faqs: [
      {
        q: 'ローカルモデルの実行にモニターは必要ですか？',
        a: 'いいえ。モデルが遅い理由や収まらない理由、どのプログラムがメモリを使うかを確認するのに役立ちます。',
      },
      {
        q: 'Windowsではどうですか？',
        a: 'ここでの選定はMacとLinuxサーバー向けです。ドキュメントによると、SiliconScopeのエージェントは表示項目が少ない形でWindows PCの情報も送れます。',
      },
      {
        q: '無料ですか？',
        a: 'SiliconScopeは無料として登録されています。LLM Radarと1Panelは、無料の監視に有料機能があるフリーミアムです。',
      },
      {
        q: 'モニターにAIモデルは含まれますか？',
        a: 'SiliconScopeとLLM Radarは他のアプリが動かすモデルを監視します。1Panelはモデルを動かすOllamaなどを導入して管理します。',
      },
      {
        q: 'モデルにはどれくらいのメモリが必要ですか？',
        a: 'モデルの大きさと量子化によります。モニターは読み込んだモデルが実際に使う量を示します。',
      },
      {
        q: 'PromptQuorumはリンクから収益を得ますか？',
        a: '執筆時点で、本ページのアプリとアフィリエイト関係はなく、リンクから手数料は発生しません。',
      },
    ],
  },
  sources: {
    title: '出典',
    items: [
      '各アプリのレビューと、各項目にリンクした開発元ページ（2026年12月17日から2027年1月2日に確認）。',
      '[PromptQuorumローカルAIアプリ一覧](/directory)：本ページが参照する登録情報。',
    ],
  },
  related: {
    title: '関連記事',
    items: [
      '[ローカルLLMの実行・配信ツール比較](/power-local-llm/local-llm-run-serve-compared)：負荷を監視する対象のプログラム。',
      '[ローカル推論エンジンおすすめ](/power-local-llm/best-local-inference-engines)：モデルを実行する仕組み。',
      '[ローカルAIアプリ一覧](/directory)：その他のローカルAIツール。',
    ],
  },
  breadcrumbHome: 'ホーム',
  aboutTerms: [
    'GPU監視',
    'ローカルLLM',
    'VRAM',
  ],
  labels: base.labels,
}
