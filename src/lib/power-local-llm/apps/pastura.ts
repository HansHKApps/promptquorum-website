// Local AI App Directory — Pastura (layer: iPhone multi-agent scenario simulator on local LLMs)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: pastura.app (home, support, scenario guide, privacy policy effective 2026-04-25; robots.txt allows all),
// the App Store listing id6788409688 (free, iOS 18.0+, "Data Not Collected") and the iTunes lookup API (version 1.3, currentVersionReleaseDate 2026-09-28),
// the GitHub repository tyabu12/pastura (license MIT, tag v1.3+908).
// HQ: individual developer; the privacy policy gives no address or country -> no flag.
// Last upstream update: App Store version 1.3 on 2026-09-28 -> 89 days before the entry date, NOT stale yet (the warning starts on day 91, 2026-12-29).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pastura',
  name: 'Pastura',
  categories: ['multi-agent-orchestration', 'experimental-concepts'],
  interfaces: ['mobile'],
  locality: 'local', // inference runs on the iPhone through llama.cpp; network only for the model download (Hugging Face) and the Shared Scenarios index (GitHub)
  platforms: ['ios'],
  stars: null,
  worksWith: ['llama.cpp', 'Hugging Face', 'Gemma', 'Qwen'],
  engine: 'builtin',
  license: 'MIT', // GitHub reports MIT for tyabu12/pastura, read 2026-12-26
  price: 'free', // free, no subscription, no in-app purchases (store listing, 2026-12-26)
  hardware: { ramGb: 6.5, vramGb: null, cpuOnly: false, variesByModel: false }, // maker: about 6.5 GB of RAM, iPhone 15 Pro or newer
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['agent'],
  url: 'pastura.app',
  storeLinks: {
    web: 'https://pastura.app',
    appStore: 'https://apps.apple.com/us/app/pastura-local-llms-simulator/id6788409688',
    github: 'https://github.com/tyabu12/pastura',
  },
  installEffort: 'installer',
  installOn: ['ios'],
  installEvidence: 'Checked 2026-12-26: the App Store listing (id6788409688, version 1.3, free, iOS 18.0+) installs with no terminal step; the model (about 3 GB) is downloaded inside the app on first use.',
  tagline: {
    en: 'Free iPhone app that lets local AI agents act out scenarios you write, entirely on the phone; you watch, you do not chat',
    de: 'Kostenlose iPhone-App, in der lokale KI-Agenten Szenarien aufführen, die Sie schreiben, komplett auf dem Telefon; Sie sehen zu, Sie chatten nicht',
    es: 'App gratuita para iPhone en la que agentes de IA locales representan escenarios que tú escribes, todo en el teléfono; observas, no chateas',
    fr: 'App gratuite pour iPhone où des agents d’IA locale jouent les scénarios que vous écrivez, entièrement sur le téléphone ; vous observez, vous ne discutez pas',
    ja: '自分で書いたシナリオをローカルAIのエージェントが端末内で演じる無料のiPhoneアプリ。見るだけでチャットはしない',
    pt: 'App gratuito para iPhone em que agentes de IA local encenam cenários que você escreve, tudo no celular; você observa, não conversa',
    ar: 'تطبيق مجاني لـ iPhone يمثّل فيه وكلاء ذكاء اصطناعي محلي سيناريوهات تكتبها، كل ذلك على الهاتف؛ تراقب ولا تدردش',
    zh: '免费的 iPhone 应用，让本地 AI 智能体在手机上演绎你写的场景；你只观察，不聊天',
    ko: '직접 쓴 시나리오를 로컬 AI 에이전트가 휴대폰 안에서 연기하는 무료 iPhone 앱. 지켜보기만 하고 대화는 하지 않음',
  },
  reviewSlug: 'pastura-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.3',
    versionSourceUrl: 'https://apps.apple.com/us/app/pastura-local-llms-simulator/id6788409688',
  },
  verdict: 'Best for people with an iPhone 15 Pro or newer who want to watch local AI agents play scenarios they write; limited by a first download of about 3 GB, two models, no chat with the agents and speed and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-09-28', // App Store version 1.3, currentVersionReleaseDate 2026-09-28, read 2026-12-26
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6788409688',
}
