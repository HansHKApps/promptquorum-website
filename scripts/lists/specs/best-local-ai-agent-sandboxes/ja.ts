import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/ja'

export const copy: ListCopy = {
  title: 'ローカルAIエージェント向けサンドボックスおすすめ：自分のマシンで明確な制限',
  seoTitle: 'AIエージェント用ローカルサンドボックスおすすめ',
  metaDescription: 'AIエージェントに明確な制限を。nono、Agent Safehouse、sandboxd、ToolHiveを対応OS、ライセンス、隔離方式、最終更新で比較し、選び方と各ツールの注意点もまとめます。',
  twitterDescription: '自分のマシンでAIエージェントとツールサーバーに制限をかける4ツール。対応OS、ライセンス、開発元が示す制約を掲載。',
  intro: '自分のマシンでAIエージェントに制限をかける主な方法は、4つのツールで押さえられます：{app:nono}、{app:agent-safehouse}、{app:sandboxd}、{app:toolhive}です。2つは今お使いのエージェントを包み、1つはエージェントの作業をコンテナで実行し、1つはエージェントが呼び出すツールサーバーをコンテナに入れます。末尾の表にはこのリストの全{N}件を掲載しています。',
  audience: '自分のPCやサーバーでAIエージェントにコマンド実行やツール呼び出しを任せる方',
  readTime: '6分で読める',
  primaryTerm: 'AIエージェント サンドボックス',
  targetKeywords: ['aiエージェント サンドボックス', 'ローカルai サンドボックス', 'claude code サンドボックス mac', 'コーディングエージェント 隔離', 'mcpサーバー コンテナ 隔離', 'エージェント サンドボックス オープンソース'],
  leadAnswerBlock: '**今お使いのコーディングエージェントを囲うなら、MacやLinuxはnono、MacならAgent Safehouseも有力です。**エージェントの作業をコンテナで行うならsandboxd、MCPツールサーバーならToolHiveを選びます。',
  quickAnswer: {
    question: 'AIエージェント向けの最適なローカルサンドボックスはどれですか？',
    answer: '何を囲いたいかで決まります。nonoとAgent Safehouseは既存のエージェントを包み、sandboxdは作業やアプリ構築をコンテナで実行し、ToolHiveはMCPサーバーをコンテナで起動します。',
    bullets: [
      'MacやLinuxでネットワーク規則と鍵プロキシを使うなら：nono。',
      '「すべて拒否」から始まるMac用の単一スクリプト：Agent Safehouse。',
      '作業とアプリ構築を別々のコンテナで：sandboxd。',
      'MCPツールサーバーをコンテナで：ToolHive。',
    ],
  },
  tldr: {
    title: '重要ポイント',
    one: 'AIエージェントとツールサーバーの到達範囲を制限する4ツールを、方式、OS、ライセンスで選びました。',
    plain: 'サンドボックスはプログラムを囲う柵です。使えるフォルダ、サイト、鍵を決めると、OSやコンテナがそれを守らせます。被害を抑える仕組みであり、危険なエージェントを安全にするものではないため、何が開いたままかを確認してください。',
    items: [
      '今のエージェントを包む：{app:nono}と{app:agent-safehouse}。',
      '作業用コンテナ：{app:sandboxd}。ツールサーバー用コンテナ：{app:toolhive}。',
      'どのサンドボックスも、頼る前に通信の初期設定を確認してください。',
      'PromptQuorumはこれらを実行も監査もしていません。',
    ],
  },
  which: {
    title: '構成に合うサンドボックス',
    text: 'まず、何を囲いたいかから考えます。',
    items: [
      'Linuxのターミナルで動くコーディングエージェント：{app:nono}。',
      'Macのコーディングエージェントやデスクトップクライアント：{app:agent-safehouse}または{app:nono}。',
      'サーバーでの定期実行エージェントや小さなアプリ構築：{app:sandboxd}。',
      'AIクライアント用の他社製MCPサーバー：{app:toolhive}。',
    ],
  },
  picks: [
    { slug: 'nono', role: 'ファイル・通信・鍵をカーネルで制御', bestFor: 'Mac/Linuxのエージェント',
      why: '**nonoはApache 2.0ライセンスのサンドボックスで、コマンドを包み、ファイルと通信の規則をOSのカーネルで適用します。**[ドキュメント](https://github.com/nolabs-ai/nono)には、macOS、Linux、WSL2経由のWindows、APIキーを外に置くプロキシ、セッション記録、ファイル変更の巻き戻しが記載されています。',
      skip: '注意点：`--block-net`やドメイン一覧を指定するまで通信は開いており、[セキュリティモデル](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx)はnonoが仮想マシンではないと説明しています。' },
    { slug: 'agent-safehouse', role: '全拒否から始まるMac用の単一スクリプト', bestFor: 'Macで手軽に導入',
      why: '**Agent Safehouseは無料のApache 2.0スクリプトで、[公式サイト](https://agent-safehouse.dev)によると「すべて拒否」から始まるmacOSサンドボックスでコーディングエージェントを動かします。**Claude Code、Codex、OpenCode、Aider、Goose、Gemini CLI用のプロファイルがあり、Homebrewで導入できます。',
      skip: '注意点：macOS専用で、通信は初期状態で開いています。[README](https://github.com/eugene1g/agent-safehouse)は完全な安全境界ではなく、守りを固める層だと説明しています。' },
    { slug: 'sandboxd', role: '作業とアプリ構築を分けるコンテナ', bestFor: '自前のエージェントサーバー',
      why: '**sandboxdはMITライセンスのエンジンで、[リポジトリ](https://github.com/tastyeffectco/sandboxd)によると、作業やアプリをそれぞれ専用コンテナで自分のマシン上で動かします。**Web管理画面、定期実行エージェント、モデルの鍵をサンドボックス外で付与するプロキシを備えます。',
      skip: '注意点：Dockerソケットをマウントします。プロジェクトは、API認証が初期状態で無効、隔離はコンテナ方式、外向き通信は開いていると述べています。' },
    { slug: 'toolhive', role: 'エージェントが呼ぶMCPサーバー用コンテナ', bestFor: 'ツールサーバーの隔離',
      why: '**ToolHiveはStacklokのApache 2.0ツールで、各MCPサーバーをコンテナで動かし、AIクライアントに接続します。**[ドキュメント](https://docs.stacklok.com/toolhive/guides-ui/network-isolation)によると、ローカルサーバーではネットワーク隔離が初期状態で有効で、HTTPとHTTPSの通信が対象です。',
      skip: '注意点：囲うのはツールサーバーで、エージェント本体ではありません。DockerやPodmanなどが必要で、[デスクトップ版のREADME](https://github.com/stacklok/toolhive-studio#privacy-and-telemetry)によると、エラー送信はオフにするまで有効です。' },
  ],
  table: { title: 'おすすめの比較', text: '対応OS、価格、ライセンス、最終更新は各ツールの登録情報から表示しています。' },
  how: {
    title: '選び方',
    items: [
      '**何を囲うか。**エージェント本体、作業全体、ツールサーバーのみ。',
      '**通信の初期設定。**頼る前に、外向き通信が遮断か許可かを確認します。',
      '**鍵。**エージェントがAPIキーを読めるのか、プロキシ経由で使うだけかを確認します。',
      '**境界の強さ。**プロセス規則やコンテナは仮想マシンより軽い分、隔離は弱くなります。',
    ],
  },
  all: { title: 'このリストのサンドボックス全{N}件', text: 'ディレクトリでsandboxingに分類された項目と、ツールサーバー向けのToolHiveです。最近更新のない項目には警告が付きます。' },
  method: {
    title: '選定方法',
    content: [
      '選定条件は、PromptQuorumの個別レビューがあること、自分のマシン上でエージェントやツールの到達範囲を制限する方法が文書化されていること、直近3か月以内に更新があることです。用途別の編集判断であり、測定による順位ではありません。',
      '情報は各ツールのレビューと、そこにリンクされた開発元ページに基づき、2026年12月25日から2027年1月2日に確認しました。PromptQuorumはこれらのツールの実行、攻撃テスト、監査をしておらず、サンドボックスの強度については述べません。',
    ],
  },
  mistakes: {
    title: 'よくある失敗',
    items: [
      '**通信が遮断されていると思い込む。**制限するまで外向き通信を許すツールがあります。',
      '**ホームフォルダ全体を許可する。**作業に必要なプロジェクトフォルダだけを開きます。',
      '**サンドボックスを保証とみなす。**被害の範囲を狭めるものです。バックアップと変更の確認は引き続き必要です。',
      '**認証なしでエージェントサーバーを公開する。**先に認証を有効にしてください。本ページは一般情報で、セキュリティ助言ではありません。',
    ],
  },
  faq: {
    title: 'よくある質問',
    faqs: [
      { q: 'ローカルモデルでもサンドボックスは必要ですか？', a: 'サンドボックスはモデルの場所ではなく、エージェントができることを対象にします。ローカルモデルでもファイル削除やサイトへの接続は起こり得ます。' },
      { q: 'コンテナは仮想マシンと同じ強さですか？', a: 'いいえ。コンテナはホストのカーネルを共有します。独自のカーネルを持つ仮想マシンのほうが強い境界です。' },
      { q: 'Windowsで使えるのはどれですか？', a: 'ToolHiveにはWindows版デスクトップアプリ、sandboxdにはWindowsプレビュー版があり、nonoはWSL2で動きます。Agent SafehouseはmacOS用です。' },
      { q: '無料ですか？', a: 'nonoとAgent Safehouseは無料として登録されています。sandboxdとToolHiveはオープンソースの本体に有料サービスがあるフリーミアムです。' },
      { q: 'AIモデルは含まれますか？', a: 'nonoとAgent Safehouseは手元のエージェントを包みます。sandboxdとToolHiveは、ご自身で設定または選んだモデルやクライアントに接続します。' },
      { q: 'PromptQuorumはリンクから収益を得ますか？', a: '執筆時点で、本ページのツールとアフィリエイト関係はなく、リンクから手数料は発生しません。' },
    ],
  },
  sources: {
    title: '出典',
    items: [
      '各ツールのレビューと、各項目にリンクした開発元ページ（2026年12月25日から2027年1月2日に確認）。',
      '[PromptQuorumローカルAIアプリ一覧](/directory)：本ページが参照する登録情報。',
    ],
  },
  related: {
    title: '関連記事',
    items: [
      '[ローカルAIエージェント比較](/power-local-llm/local-ai-agents-compared)：囲う対象になるエージェント。',
      '[ターミナル型ローカルコーディングエージェントおすすめ](/power-local-llm/best-local-terminal-coding-agents)：ターミナルで使うコーディングエージェント。',
      '[ローカルMCPサーバーおすすめ](/power-local-llm/best-local-mcp-servers)：AIクライアント用のツールサーバー。',
    ],
  },
  breadcrumbHome: 'ホーム',
  aboutTerms: ['AIエージェント', 'サンドボックス', 'ローカルAI'],
  labels: base.labels,
}
