// Local AI App Directory — Rakugo (layer: tools / web, roleplay)
// Added 2026-12-16. Facts from rakugo.chat (home, /guide/*, /privacy, /terms, /guides/sillytavern-iphone), read 2026-12-16; no hands-on testing.
// Run by PlusDocs Inc. rakugo.app is an unrelated Japanese-learning product.
// hybrid: replies come from hosted models or a BYOK provider, or a user's own OpenAI-format server (https://, or http:// on the same device).
// hqCountry US: owner's decision 2026-12-16, based on the Delaware address in the maker's email; privacy policy and terms name no country.
// No version number or dated release is published, so pqReview and lastUpstreamUpdate stay unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'rakugo',
  name: 'Rakugo',
  categories: ['roleplay-companions'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['web'],
  worksWith: ['OpenAI API', 'OpenRouter'],
  engine: 'external',
  license: 'Proprietary',
  price: 'free',
  hardware: null, // browser app; no hardware floor published
  stars: null, // no public repository found
  addedDate: '2026-12-16',
  status: 'listed',
  uses: ['chat', 'phone'],
  url: 'rakugo.chat',
  hqCountry: 'US',
  hqCountrySource: 'https://rakugo.chat/terms', // names the operator (PlusDocs Inc.) only; country is the owner's decision, see header
  storeLinks: { web: 'https://rakugo.chat' },
  installEffort: 'hosted',
  installEvidence: 'rakugo.chat/guide/what-is-rakugo: "runs in your web browser ... There is nothing to install." checked 2026-12-16',
  tagline: {
    en: 'Browser roleplay and story chat that imports SillyTavern cards, with hosted models, your own API key or your own server',
    de: 'Rollenspiel- und Story-Chat im Browser, liest SillyTavern-Karten; gehostete Modelle, eigener API-Schlüssel oder eigener Server',
    fr: 'Jeu de rôle et histoires dans le navigateur, avec import des cartes SillyTavern ; modèles hébergés, votre clé ou votre serveur',
    ja: 'SillyTavernのカードを読み込めるブラウザ版ロールプレイ。ホスト型モデル、APIキー、自前サーバーに対応',
    zh: '可导入SillyTavern角色卡的浏览器角色扮演聊天，支持托管模型、自带密钥或自建服务器',
    es: 'Rol e historias en el navegador con tarjetas de SillyTavern; modelos alojados, tu clave API o tu servidor',
    pt: 'Roleplay e histórias no navegador com cartões do SillyTavern; modelos hospedados, sua chave de API ou seu servidor',
    ar: 'لعب أدوار وقصص في المتصفح مع استيراد بطاقات SillyTavern، بنماذج مستضافة أو مفتاحك أو خادمك',
    ko: 'SillyTavern 카드를 가져오는 브라우저 롤플레이 채팅, 호스팅 모델·내 API 키·개인 서버 지원',
  },
  reviewSlug: 'rakugo-review',
  compare: { lorebooks: true }, // rakugo.chat/guide/importing (SillyTavern World Info), 2026-12-16; group chats not stated
  lastVerifiedDate: '2026-12-16',
}
