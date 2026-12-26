// Local AI App Directory: L3M (Private AI Chat Offline: L3M; layer: iPhone and iPad local AI chat app with file questions)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: cuprbotlabs.com/products/l3m/ (product page, still labelled "Coming soon to the App Store"; robots.txt allows all but /signInWithPopup),
// /ios/l3m/privacy/ and /ios/l3m/terms/ (both effective 2026-11-03), cuprbotlabs.com/privacy (last updated 2026-08-12), the App Store page and the iTunes lookup API
// for id6827596001 (v1.0.0, currentVersionReleaseDate 2026-11-06, free, iOS 18.0+, 78.6 MB, English only; the store also lists macOS 15 with Apple M1+ and visionOS 2.0,
// the product page names only iPhone and iPad; no in-app purchase list shown; no ratings yet).
// HQ: not clear. CuprBot Labs Inc.: no postal address, country of incorporation or governing-law country on the privacy policy, terms or company page -> no flag.
// Last upstream update: 2026-11-06 (App Store version 1.0.0) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'l3m',
  name: 'L3M',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // maker: chats, files, prompts and answers never leave the phone; network only for model downloads, purchase checks, always-on anonymous usage events and optional feedback
  platforms: ['ios'], // product page: iPhone and iPad; the store also lists macOS 15 (Apple M1+) and visionOS 2.0, not verified
  worksWith: ['Apple Intelligence', 'Hugging Face', 'GGUF'],
  engine: 'both', // Apple's on-device model plus downloaded or own GGUF models
  license: 'Closed source', // no repository or licence text found; terms: personal-use right, no copying or reverse engineering
  price: 'paid', // free download, 14-day trial of all features, then a one-time unlock (amount not stated anywhere read)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'cuprbotlabs.com/products/l3m',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001',
    web: 'https://cuprbotlabs.com/products/l3m/',
  },
  installEffort: 'installer',
  installOn: ['ios'],
  installEvidence: 'Checked 2026-12-26: App Store listing id6827596001 (iTunes lookup) shows version 1.0.0 released 2026-11-06, free download, iOS 18.0 or later, 78.6 MB; the product page still says "Coming soon to the App Store"; no terminal step',
  tagline: {
    en: 'iPhone and iPad local AI chat app that runs Apple’s built-in or downloaded open models and answers questions about your files with citations; the unlock price after the 14-day trial is not listed',
    de: 'Lokale KI-Chat-App für iPhone und iPad, die Apples eingebaute oder geladene offene Modelle ausführt und Fragen zu Ihren Dateien mit Quellen beantwortet; der Freischaltpreis nach der 14-tägigen Testphase ist nicht angegeben',
    fr: 'App de chat d’IA locale pour iPhone et iPad qui exécute le modèle intégré d’Apple ou des modèles ouverts téléchargés et répond à des questions sur vos fichiers avec des citations ; le prix du déblocage après les 14 jours d’essai n’est pas indiqué',
    ja: 'Apple内蔵またはダウンロードしたオープンなモデルを動かし、ファイルへの質問に引用付きで答えるiPhone・iPad向けローカルAIチャットアプリ。14日間の体験後のアンロック価格は記載なし',
    zh: '适用于 iPhone 和 iPad 的本地 AI 聊天应用，运行 Apple 内置或下载的开放模型，并带引用回答关于文件的问题；14 天试用后的解锁价格未公布',
    es: 'App de chat de IA local para iPhone y iPad que ejecuta el modelo integrado de Apple o modelos abiertos descargados y responde preguntas sobre tus archivos con citas; el precio del desbloqueo tras los 14 días de prueba no se indica',
    pt: 'App de chat de IA local para iPhone e iPad que executa o modelo integrado da Apple ou modelos abertos baixados e responde a perguntas sobre seus arquivos com citações; o preço do desbloqueio após os 14 dias de teste não é informado',
    ar: 'تطبيق دردشة بالذكاء الاصطناعي المحلي لهاتف iPhone وجهاز iPad يشغّل نموذج Apple المدمج أو نماذج مفتوحة منزّلة ويجيب عن أسئلة حول ملفاتك مع اقتباسات؛ ولا يُعلن سعر الفتح بعد تجربة 14 يومًا',
    ko: 'Apple 내장 모델이나 내려받은 오픈 모델을 실행하고 파일에 관한 질문에 인용과 함께 답하는 iPhone·iPad용 로컬 AI 채팅 앱으로, 14일 체험 후 잠금 해제 가격은 공개되지 않음',
  },
  compare: { offline: true, importModels: true, modelDownloads: true, voice: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'l3m-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.0.0',
    versionSourceUrl: 'https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001',
  },
  // No compare block: the chat-clients category has no comparison segment in compare-schema.ts.
  verdict: 'Best for iPhone owners on iOS 18 or later who want to try open models and file questions on the phone and can accept a one-time unlock after a 14-day trial; limited by an unlisted unlock price, usage events the privacy policy calls not optional, a first release with no ratings yet, and speed, quality and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-11-06', // App Store version 1.0.0, currentVersionReleaseDate via iTunes lookup, read 2026-12-26
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6827596001',
}
