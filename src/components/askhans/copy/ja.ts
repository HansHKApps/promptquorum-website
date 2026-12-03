import type { AskCopy } from './types'

export const copy: AskCopy = {
  name: 'Ask Hans',
  tagline: 'ローカルAIのためのAIアシスタント',
  close: '閉じる — Ask Hans はアイコンとして残ります',
  maximize: '全画面表示',
  restore: 'ウィンドウサイズを元に戻す',
  newChat: '新規',
  newChatLabel: '新しい会話を始める',
  powerSwitch: "パワーモード",
  powerSwitchTitle: "ガイド付きセットアップと詳細レポート",
  logoLabel: 'Ask Hans を開く',
  logoTitle: 'Ask Hans — クリックで開く',
  // Button wording experiment (askhans-cta-v1): A brand-led, B function-led, C benefit-led. Label + subtitle per variant.
  ctaVariants: {
    A: { label: 'Ask Hans とチャット', sub: 'インタラクティブな AI アシスタント' },
    B: { label: 'AI との会話を始める', sub: '質問しながら、選択肢を探せます' },
    C: { label: 'あなたに合う AI のおすすめを見る', sub: 'ニーズに合うローカル AI ツールが見つかります' },
  },

  welcomeTitle: 'Ask Hans へようこそ。ローカルAIのインタラクティブなガイドです。',
  welcomeBody:
    'PromptQuorum のコンテンツを検索し、アプリ、ハードウェア、ガイドに関するご質問にお答えします。下から入口を選ぶか、ご自身の質問を入力してください。',
  welcomeCards: [
    { icon: 'LayoutGrid', title: '自分に合うアプリとガイドを探す', question: '自分に合うアプリとガイドを教えてください。ローカルAIを試してみたいです。' },
    { icon: 'ArrowLeftRight', title: 'アプリを比較し、代替候補を知る', question: 'アプリの比較と、代替アプリ探しを手伝ってもらえますか?' },
    { icon: 'Cpu', title: 'お使いのハードウェアでモデルを動かせるか確認する', question: '自分のハードウェアで特定のAIモデルを動かせますか?私のパソコンについて質問してください。' },
    { icon: 'Scale', title: 'ライセンスを理解し、最適なソフトウェア構成を提案してもらう', question: 'ライセンスについて説明し、ローカルAIに適したソフトウェア構成を提案してください。' },
  ],

  previousChat: (n: number) => `以前の会話 · ${n}件のメッセージ`,
  continueChat: 'ここから会話を続ける',

  inputLabel: 'Ask Hans へのご質問',
  inputPlaceholder: '質問を入力 …',
  send: '送信',
  charCount: (n: number, max: number) => `${n} / ${max}`,
  aiNotice: 'Ask Hans はAIのため、誤りを含む場合があります。個人情報は入力しないでください。',
  withdraw: '同意を撤回する',
  thinking: 'Ask Hans が考えています …',
  explainThis: 'これを説明',
  searching: 'PromptQuorum を検索しています …',
  panelTools: 'ツールを使用しています …',

  errors: {
    unavailable: '現在、Ask Hans に接続できません。',
    failed: '処理に失敗しました。もう一度お試しください。',
    rephrase: 'このご質問には回答できませんでした。表現を変えるか、質問をいくつかに分けてお試しください。',
    rate: 'ただいま質問が集中しています。しばらくお待ちのうえ、もう一度お試しください。',
    limit: (n: number) => `今回のご利用では、メッセージ数の上限(${n}件)に達しました。`,
    refused: '申し訳ありませんが、その件にはお答えできません。別の質問をどうぞ。',
    disabled: '現在、Ask Hans はご利用いただけません。',
    tooLong: (max: number) => `もう少し短くまとめてください。質問は最大${max}文字までです。`,
  },
  retry: '再試行',
  followupsLabel: "次の質問の候補",

  panelLabelPrefix: 'トピック',
  panelLinksHeading: '関連ページ',

  // Consent text as of 2026-11-06 (see docs/askhans-privacy.de.md). On any change bump ASK_HANS_CONSENT_TEXT_VERSION.
  consentTitle: '始める前に',
  consentParagraphs: [
    'Ask Hans は、PromptQuorum のコンテンツに基づき、AI(Anthropic の Claude)を使ってご質問にお答えします。そのため、入力内容は当社のサーバーと Anthropic に送信されます。個人情報は入力しないでください。',
    '「はい、同意します」を選択すると、統計およびAsk Hansと当社コンテンツの改善のために、次の事項を匿名で記録することに同意したことになります：質問のテーマ、回答のためにAsk Hansが調べたアプリ、ディレクトリのカテゴリ、ツール、言語、クリックしたリンク、利用した機能（例：提案されたフォローアップ質問、新しいチャットの開始）、日時、およびお客様個人とは結び付かないランダムな訪問ID。統計には、質問文や回答文、IPアドレス、氏名は含まれません。公開するのは集計した数値のみです。 あわせて、再訪問かどうかと、Ask Hansを開いていた時間を、大まかな範囲で集計します。そのため、お使いのブラウザーが端末内（当社のサーバーではありません）に、初回訪問の日付とAsk Hansの利用回数を記憶します。同意を撤回すると、この情報は削除されます。',
    '同意は任意です。同意しなくても Ask Hans をご利用いただけ、同意はいつでも将来に向けて撤回できます。選択の証明として、その日時、文面のバージョン、ランダムな訪問IDを保存します。同意がない場合、Ask Hansのご利用は集計しません。この証明は1年間保管します。 お客様の選択（はい／いいえ）は、お使いのブラウザーに1か月間保存されます。その後はこのお知らせが再表示され、改めて同意をお願いします。',
  ],
  consentPrivacyLink: '詳しくはプライバシーポリシーをご覧ください。',
  consentPrivacyHref: '/ja/privacy',
  consentSaveLabel: "会話をこの端末に7日間保存する",
  consentSaveOn: "このコンピューターのブラウザに7日間保存されます。いつでも削除できます。",
  consentSaveOff: "会話は保存されません。ページを閉じると消えます。",
  consentYes: 'はい、同意します',
  consentNo: 'いいえ、結構です',
  consentQuestionLabel: 'ご質問(選択後に送信されます):',

  dir: 'ltr',
  devNotice: '開発中のツールです。ご意見をお待ちしています。',
  copyright: "Ask Hans の回答は PromptQuorum のコンテンツであり、著作権で保護されています。個人での利用、および promptquorum.com へのリンクを付けた短い引用は問題ありません。大量のコピー、自動的な収集、再公開、AI の学習への利用には、書面による許可が必要です。",
  contactLabel: 'メールでフィードバックを送る',
  welcomeAria: 'ようこそ',
  feedback: {
    prompt: 'Ask Hans はお役に立ちましたか?',
    star: (n: number) => `5段階中${n}`,
    thanks: 'フィードバックありがとうございます!',
    error: 'フィードバックを送信できませんでした。しばらくしてからもう一度お試しください。',
    followup: {
      title: 'お役に立てず申し訳ありません。',
      body: '改善できる点はありますか?メールでフィードバックをお寄せいただけますか?詳細はあらかじめ入力されます。送信前にご自身の言葉を追記してください。',
      include: '何が問題だったかHansが確認できるよう、私の質問と回答をメールに含める。',
      note: '送信前にメールを編集できます。送信するまで何も送られません。個人情報は記入しないでください。',
      write: 'メールを書く',
      skip: 'いいえ、結構です',
      copied: '詳細はクリップボードにもコピーされました。',
      mail: { subject: 'Ask Hans フィードバック({n}/5)', intro: '改善点をこちらにご記入ください:', rating: '評価', language: '言語', page: 'ページ', question: '直近の質問', answer: '直近の回答' },
    },
  },
  info: {
    label: "Ask Hans について",
    title: "Ask Hans とは？",
    intro: "Ask Hans は、PromptQuorum 独自のコンテンツ（このサイトのソフトウェアディレクトリ、ガイド、レビュー、ハードウェアデータ）のみを使ってご質問にお答えする AI アシスタントです。Hans 本人ではありません。",
    canTitle: "できること",
    can: ["ソフトウェアディレクトリからローカルAIアプリを探して比較し、代替アプリを挙げます。", "お使いのハードウェア（RAM、VRAM）でモデルを実行できるかを確認します。", "ソフトウェアのライセンスをわかりやすく説明し、ソフトウェアスタックを提案します。", "このサイト内の該当するガイド、レビュー、ハードウェアのページを、お使いの言語でご案内します。"],
    cannotTitle: "できないこと",
    cannot: ["promptquorum.com の外にある情報の検索：Web検索、ニュース、天気、リアルタイムの価格には対応していません。", "常に正しく答えること：AIのため誤りを含む場合があります。重要な事実はリンク先のページでご確認ください。", "法律、医療、金融、電気工事に関するアドバイス。これらは資格のある専門家にご相談ください。", "退出後にあなたを覚えておくこと：会話はお使いのブラウザ内に残り（保存を選んだ場合のみ7日間）、当社のサーバーには保存されません。", "代わりにインストール、変更、購入を行うこと、および無制限の回答：1回の訪問につき {messages} 件の質問、1件の質問につき {chars} 文字までです。"],
    privacy: "ご質問は、回答を作成するために当社のサーバーと Anthropic（Claude）に送信されます。個人情報は入力しないでください。",
    close: "閉じる",
  },

  copyUi: {
    copy: "コピー",
    copied: "コピーしました",
    copyAnswer: "回答をコピー",
    moreOptions: "コピーと共有のその他の方法",
    copyFormatted: "書式付きでコピー",
    copyPlain: "テキストのみでコピー",
    shareEmail: "メールで送信",
    shareWhatsApp: "WhatsAppで送信",
    shareTelegram: "Telegramで送信",
    shareMore: "共有…",
    emailSubject: "Ask Hansの回答（PromptQuorum）",
  },

  promo: {
    title: "Ask Hansはいかがですか？",
    body: "私たちの知る限り、Ask HansとPromptQuorumのMCPサーバーは、サイト全体を読めるAIアシスタントとMCPサーバーの両方を備えた、ローカルAIのウェブサイトとしては唯一のものです。お役に立てましたら、ぜひお友だちにも教えてください。",
    share: "友だちに共有",
    copyLink: "リンクをコピー",
    linkCopied: "リンクをコピーしました",
    shareText: "Ask Hans：ローカルAI、ハードウェア、スマートホームに答えるPromptQuorumのAIアシスタント。",
    close: "閉じる",
    imageAlt: "Ask HansとPromptQuorum MCP：私たちの知る限り、両方を備えた唯一のローカルAIサイト",
  },

  panel: {
    relatedHeading: "ご質問に関連する内容",
    relatedEarlier: "以前の回答",
    panelHide: "トピックパネルを閉じる",
    panelShow: "トピックパネルを開く",
    historyHeading: "過去の会話",
    historyHide: "過去の会話を閉じる",
    historyShow: (n: number) => `過去の会話を表示（${n}）`,
    historyClear: "保存した会話を削除",
    pictureCta: "価格を比較する ↗",
    pictureCaption: "AI生成画像・外部リンク（参考用、紹介料なし）",
    pictureLinkLabel: (label) => `${label}：価格を比較する（外部リンク、新しいタブで開きます）`,
  },

  search: {
    badge: "新機能",
    headline: "質問してください — Ask Hans が回答します",
    pitch: "リンクの一覧ではなく、PromptQuorum のソフトウェアディレクトリ、ガイド、ハードウェアデータをもとにした回答を、お使いの言語でお届けします。サイト内検索の新しい形で、現在も開発中です。",
    examples: ["PDFをローカルで検索できるアプリはどれですか？", "16 GBのMacでLlamaは動きますか？", "Home Assistantサーバーに向くミニPCはどれですか？"],
    placeholder: '質問を入力してください...',
    ariaLabel: 'アシスタントに質問する',
    modalAriaLabel: 'AIによる質問と回答',
    hint: '質問を入力して Enter キーを押してください',
    close: '閉じる',
  },
  categories: {
    "prompt-engineering": {
      "label": "プロンプトエンジニアリング",
      "links": {
        "pe-hub": {
          "title": "プロンプトエンジニアリング",
          "description": "関連ガイドの一覧"
        },
        "pe-ides": {
          "title": "プロンプトエンジニアリング用IDE",
          "description": "プロンプト作成に最適なツール"
        },
        "pe-mgmt": {
          "title": "プロンプト管理",
          "description": "プロンプトを管理するプラットフォーム"
        }
      }
    },
    "local-llms": {
      "label": "ローカルLLM",
      "links": {
        "ll-what": {
          "title": "ローカルLLMとは?",
          "description": "ローカルAI入門"
        },
        "ll-ollama": {
          "title": "Ollama のインストール",
          "description": "最初のモデルまでを手順で解説"
        },
        "ll-beginner": {
          "title": "初心者向けモデル",
          "description": "始めるのに適したモデル"
        }
      }
    },
    "mini-pcs": {
      "label": "ミニPC",
      "links": {
        "mp-best": {
          "title": "ローカルAI向けミニPCのおすすめ",
          "description": "適したミニPCの比較"
        },
        "mp-amd": {
          "title": "AMD搭載ミニPC",
          "description": "AMDプロセッサ搭載ミニPCの一覧"
        },
        "mp-run": {
          "title": "何を動かせる?",
          "description": "ハードウェアを確認して合うモデルを探す"
        }
      }
    },
    "gpus-vram": {
      "label": "GPUとVRAM",
      "links": {
        "gp-best": {
          "title": "ローカルLLM向けGPUのおすすめ",
          "description": "グラフィックカードの比較"
        },
        "gp-apple": {
          "title": "Apple Silicon か NVIDIA か?",
          "description": "2つのプラットフォームを比較"
        },
        "gp-can": {
          "title": "自分のPCで動く?",
          "description": "互換性を自分で確認"
        }
      }
    },
    "mac-local-ai": { "label": "ローカルAI向けMac", "links": { "mc-best": { "title": "ローカルAIに最適なMac", "description": "選び方ガイド" }, "mc-server": { "title": "ローカルAIサーバーとしてのMac mini", "description": "セットアップと性能" }, "mc-mem": { "title": "ユニファイドメモリはどれくらい必要?", "description": "ローカルLLMに必要な容量" } } },
    "cloud-gpu": { "label": "クラウドGPU", "links": { "cg-compare": { "title": "クラウドGPUレンタルの比較", "description": "事業者と料金の一覧" }, "cg-providers": { "title": "クラウドGPU事業者", "description": "主な事業者の概要" }, "cg-cost": { "title": "ローカルかクラウドか:コスト", "description": "どちらが割に合うか" } } },
    "memory-storage": { "label": "メモリとストレージ", "links": { "ms-hw": { "title": "ハードウェアガイド", "description": "ローカルLLMに必要なもの" }, "ms-vram": { "title": "どれくらいのメモリが必要?", "description": "モデルサイズ別のVRAM目安" }, "ms-quant": { "title": "量子化とは", "description": "少ないメモリでモデルを動かす" } } },
    "vpn": { "label": "VPN", "links": { "vp-guide": { "title": "ローカルLLM利用者向けVPN", "description": "VPNが役立つ場面" }, "vp-best": { "title": "AIのプライバシー向けVPNのおすすめ", "description": "サービスの比較" } } },
    "nas": { "label": "NAS", "links": { "na-guide": { "title": "ローカルLLM向けNAS", "description": "モデルとデータの保存先" }, "na-best": { "title": "AIモデル向けNASのおすすめ", "description": "製品の比較" } } },
    "laptop": { "label": "ノートPC", "links": { "lp-best": { "title": "ローカルLLM向けノートPCのおすすめ", "description": "機種の比較" }, "lp-guide": { "title": "ノートPCの選び方", "description": "重視すべきポイント" }, "lp-vs": { "title": "ノートPCかデスクトップか", "description": "2つの形態を比較" } } },
    "smart-home": {
      "label": "スマートホーム",
      "links": {
        "sh-hub": {
          "title": "スマートホーム",
          "description": "家庭で使うローカルAI"
        },
        "sh-ha": {
          "title": "Home Assistant を始める",
          "description": "Home Assistant の第一歩"
        },
        "sh-hw": {
          "title": "ローカルスマートホーム向けハードウェア",
          "description": "適したデバイスの紹介"
        }
      }
    },
    "balcony-solar": {
      "label": "ベランダ発電",
      "links": {
        "bs-hub": {
          "title": "ベランダ発電",
          "description": "基本と概要"
        },
        "bs-batt": {
          "title": "ベランダ発電用の蓄電池",
          "description": "バッテリーストレージの概要"
        },
        "bs-anker": {
          "title": "Anker Solix の概要",
          "description": "1つのシステムを詳しく解説"
        }
      }
    },
    "find-app": {
      "label": "アプリを探す",
      "links": {
        "fa-dir": {
          "title": "ソフトウェアディレクトリ",
          "description": "すべてのアプリを検索・絞り込み"
        },
        "fa-iphone": {
          "title": "iPhone向けアプリ",
          "description": "iPhoneで使うローカルAI"
        },
        "fa-android": {
          "title": "Android向けアプリ",
          "description": "Androidで使うローカルAI"
        }
      }
    },
    "chat-clients": {
      "label": "チャットクライアント",
      "links": {
        "cc-comp": {
          "title": "チャットアプリの比較",
          "description": "チャットとアシスタントを比較"
        },
        "cc-anything": {
          "title": "AnythingLLM レビュー",
          "description": "チャットクライアントを詳しく解説"
        },
        "cc-jan": {
          "title": "Jan レビュー",
          "description": "チャットクライアントを詳しく解説"
        }
      }
    },
    "inference-engines": {
      "label": "推論エンジン",
      "links": {
        "ie-comp": {
          "title": "エンジンの比較",
          "description": "実行と提供の概要"
        },
        "ie-ollama": {
          "title": "Ollama レビュー",
          "description": "定番エンジンを詳しく解説"
        },
        "ie-lms": {
          "title": "LM Studio レビュー",
          "description": "デスクトップアプリを詳しく解説"
        }
      }
    },
    "agent-frameworks": {
      "label": "エージェントフレームワーク",
      "links": {
        "af-comp": {
          "title": "コードと開発の比較",
          "description": "エージェントとフレームワークを比較"
        },
        "af-langchain": {
          "title": "LangChain レビュー",
          "description": "フレームワークを詳しく解説"
        },
        "af-openclaw": {
          "title": "OpenClaw レビュー",
          "description": "エージェントを詳しく解説"
        }
      }
    },
    "code-assistants": {
      "label": "コードアシスタント",
      "links": {
        "ca-comp": {
          "title": "コードと開発の比較",
          "description": "アシスタントとプラグインを比較"
        },
        "ca-continue": {
          "title": "Continue レビュー",
          "description": "IDEプラグインを詳しく解説"
        },
        "ca-cline": {
          "title": "Cline レビュー",
          "description": "アシスタントを詳しく解説"
        }
      }
    },
    "document-pdf-chat": {
      "label": "ドキュメントとPDFチャット",
      "links": {
        "dp-comp": {
          "title": "ナレッジと検索の比較",
          "description": "ドキュメントとRAGを比較"
        },
        "dp-anything": {
          "title": "AnythingLLM レビュー",
          "description": "ドキュメントとチャットする"
        },
        "dp-ragflow": {
          "title": "RAGFlow レビュー",
          "description": "ドキュメント理解を詳しく解説"
        }
      }
    },
    "rag-vector-databases": {
      "label": "RAGとベクトルデータベース",
      "links": {
        "rv-comp": {
          "title": "ナレッジと検索の比較",
          "description": "RAGとベクトルデータベースの概要"
        },
        "rv-llama": {
          "title": "LlamaIndex レビュー",
          "description": "RAGフレームワークを詳しく解説"
        },
        "rv-qdrant": {
          "title": "Qdrant レビュー",
          "description": "ベクトルデータベースを詳しく解説"
        }
      }
    },
    "image-generation": {
      "label": "画像生成",
      "links": {
        "ig-comp": {
          "title": "画像と動画の比較",
          "description": "ツールを比較"
        },
        "ig-comfy": {
          "title": "ComfyUI レビュー",
          "description": "画像生成ツールを詳しく解説"
        },
        "ig-fooocus": {
          "title": "Fooocus レビュー",
          "description": "手軽に始められる入門ツール"
        }
      }
    },
    "speech-to-text": {
      "label": "音声認識",
      "links": {
        "st-comp": {
          "title": "音声とオーディオの比較",
          "description": "ツールを比較"
        },
        "st-whisper": {
          "title": "Whisper.cpp レビュー",
          "description": "音声認識を詳しく解説"
        },
        "st-ha": {
          "title": "Home Assistant 用 Whisper",
          "description": "音声操作をローカルで運用"
        }
      }
    },
    "text-to-speech-voice": {
      "label": "音声合成とボイス",
      "links": {
        "tv-comp": {
          "title": "音声とオーディオの比較",
          "description": "ツールを比較"
        },
        "tv-voicebox": {
          "title": "Voicebox レビュー",
          "description": "音声合成を詳しく解説"
        },
        "tv-dir": {
          "title": "ソフトウェアディレクトリ",
          "description": "すべてのアプリを検索"
        }
      }
    },
    "personal-assistants": {
      "label": "パーソナルアシスタント",
      "links": {
        "pa-comp": {
          "title": "チャットとアシスタントの比較",
          "description": "アシスタントを比較"
        },
        "pa-ha": {
          "title": "Home Assistant Assist レビュー",
          "description": "音声アシスタントを詳しく解説"
        },
        "pa-claw": {
          "title": "OpenClaw レビュー",
          "description": "アシスタントを詳しく解説"
        }
      }
    },
    "vision-ocr": {
      "label": "画像認識とOCR",
      "links": {
        "vo-comp": {
          "title": "画像と動画の比較",
          "description": "ツールを比較"
        },
        "vo-llava": {
          "title": "LLaVA レビュー",
          "description": "画像理解を詳しく解説"
        },
        "vo-immich": {
          "title": "Immich レビュー",
          "description": "写真をローカルで管理"
        }
      }
    },
    "workflow-automation": {
      "label": "ワークフローと自動化",
      "links": {
        "wa-n8n": {
          "title": "n8n レビュー",
          "description": "ワークフロー構築を詳しく解説"
        },
        "wa-dify": {
          "title": "Dify レビュー",
          "description": "ワークフロービルダーを詳しく解説"
        },
        "wa-langflow": {
          "title": "Langflow レビュー",
          "description": "ビジュアルなオーケストレーションを詳しく解説"
        }
      }
    },
    "promptquorum-apps": {
      "label": "PQ アプリ",
      "links": {
        "pq-hub": {
          "title": "PQ アプリ",
          "description": "PromptQuorum のアプリ"
        },
        "pq-dir": {
          "title": "ソフトウェアディレクトリ",
          "description": "すべてのアプリを検索"
        },
        "pq-about": {
          "title": "私たちについて",
          "description": "PromptQuorum の運営者"
        }
      }
    },
    "default": {
      "label": "一般",
      "links": {
        "df-dir": {
          "title": "ソフトウェアディレクトリ",
          "description": "すべてのアプリを検索・絞り込み"
        },
        "df-ll": {
          "title": "ローカルLLM",
          "description": "ローカルAI入門"
        },
        "df-run": {
          "title": "何を動かせる?",
          "description": "ハードウェアを確認"
        }
      }
    }
  },
}
