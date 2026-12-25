// Local AI App Directory — Immersive Translate (layer: bilingual translation extension and apps for web pages, PDFs, subtitles and images; engines the user selects, with a documented Ollama setup and a Local Translation option for paying members, so hybrid)
// Added 2026-12-24 from the owner's list (the list entry is only a pointer, not a source). NOT hands-on tested. Review: immersive-translate-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: immersivetranslate.com (home, /en/pricing, /en/security, /download, /en/docs/installation, /en/docs/services/ai, /en/docs/CHANGELOG, /en/docs/PRIVACY (Last Updated 2026-09-24),
// /docs/TERMS (Last updated August 31, 2026)), GitHub API + README of immersive-translate/immersive-translate (release repository: v1.36.6 on 2026-12-22, README says the repository holds no source code and the old
// open-source project was archived 2023-01-17; GitHub lists no licence), iTunes lookup + App Store listing id6447957425 ("Immersive Translate AI", seller Funstory.ai limited, v2.6.19 of 2026-12-18, free with in-app purchases,
// iOS 15.5+, macOS 12.0+). GitHub star count (20k) is not typed anywhere.
// Local vs cloud (maker statements, attributed in the review): privacy policy "your translation content will only be sent to the translation engine you select"; PDF files "encrypted and transmitted to our third-party service provider Mathpix";
// security page: only the text to translate goes to the translation API, no translation logs stored, own API keys (Pro) go directly to the provider, "Layout logic and structural analysis are completed locally".
// Local parts per the maker: docs "Translation Service API" page: Ollama via the OpenAI service option (key "ollama", http://localhost:11434/v1/chat/completions; section headed "Temporary Integration of Other AI Models");
// release note 1.35.2 (2026-11-13): "Local Translation lets Pro and Max members use browser-based local translation in supported browsers" (no browsers/models/languages named); pricing page lists "Offline image translation" as unlimited.
// -> hybrid. Plan needed for the Ollama option is not stated (unconfirmed, said so in the review).
// Prices (US App Store in-app purchases, USD, read 2026-12-24): Pro $9.99/month or $79.99/year, Max $34.99/month or $289.99/year; Free plan per the maker's pricing page; the website pricing page showed euro prices and a New Year Sale, so it is not used for amounts.
// HQ: terms and privacy policy name Funstory.ai Limited (Hong Kong); the terms define the governing-law "Country" as Hong Kong -> HK. (The EULA names Midheaven Newscoin Limited; not used.)
// Last upstream update: 2026-12-22 (GitHub release v1.36.6); the maker's change log lists 1.36.5 Release 2026-12-15 and 1.36.7 Preview 2026-12-24 -> NOT stale (3-month rule).
// Review category: translation only. Category compare: no attribute segment exists for translation tools, so no compare block. Roundup step 4b: not applicable (not an LLM chat app).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'immersive-translate',
  name: 'Immersive Translate',
  categories: ['translation'],
  interfaces: ['plugin', 'mobile'],
  locality: 'hybrid', // text goes to the engine the user selects (cloud services such as ChatGPT, DeepL, DeepSeek, Gemini per the maker); Ollama setup documented, Local Translation for Pro and Max members, image translation listed as offline
  platforms: ['mac', 'win', 'ios', 'android'], // desktop browser extensions (Edge, Chrome, Firefox, Safari), iPhone/iPad/Mac app, Android browser app; the maker names no desktop operating systems
  worksWith: ['Ollama', 'ChatGPT', 'DeepL', 'DeepSeek', 'Gemini', 'Claude', 'OpenRouter'],
  engine: 'external', // no translation model of its own is stated; translation runs in the engine the user selects (including an Ollama server)
  license: 'Closed source', // maker's GitHub repository holds releases and issues only and says it has no source code; GitHub lists no licence
  price: 'freemium', // Free plan; Pro $9.99/month or $79.99/year, Max $34.99/$289.99 (US App Store listing, 2026-12-24)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no hardware requirement stated; depends on the model used through Ollama
  stars: null, // no public source repository (the release repository's star count is not shown)
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['docs', 'phone'],
  url: 'immersivetranslate.com',
  storeLinks: {
    web: 'https://immersivetranslate.com',
    appStore: 'https://apps.apple.com/app/immersive-translate/id6447957425',
  },
  installEffort: 'hosted',
  installEvidence: 'immersivetranslate.com/download and /en/docs/installation checked 2026-12-24: browser extension links for Edge, Chrome, Firefox and Mac Safari (App Store), Tampermonkey script and manual zip; Android browser app (APK or Google Play) with the extension built in; no terminal step. The Ollama option additionally needs the Ollama app.',
  hqCountry: 'HK',
  hqCountrySource: 'https://immersivetranslate.com/docs/TERMS/', // terms name Funstory.ai Limited (Hong Kong); "Country" for governing law is Hong Kong
  tagline: {
    en: 'Bilingual translation extension and apps for web pages, PDFs, subtitles and images; text goes to the engine you select, with a documented Ollama setup and a Local Translation option for Pro and Max, from $9.99 a month',
    de: 'Zweisprachige Übersetzungserweiterung und Apps für Webseiten, PDFs, Untertitel und Bilder; der Text geht an die gewählte Engine, mit dokumentiertem Ollama-Setup und Local-Translation-Option für Pro und Max, ab 9,99 $ im Monat',
    fr: 'Extension et applications de traduction bilingue pour pages web, PDF, sous-titres et images ; le texte va au moteur choisi, avec une configuration Ollama documentée et une option Local Translation pour Pro et Max, dès 9,99 $ par mois',
    ja: 'Webページ、PDF、字幕、画像を対訳で表示する翻訳拡張機能とアプリ。テキストは選んだエンジンへ送られ、Ollama設定が文書化され、ProとMax向けにLocal Translationの選択肢あり（月9.99ドルから）',
    zh: '用于网页、PDF、字幕和图片的双语翻译扩展及应用；文本发送到所选引擎，文档介绍了 Ollama 设置，Pro 和 Max 另有 Local Translation 选项，每月 $9.99 起',
    es: 'Extensión y apps de traducción bilingüe para páginas web, PDF, subtítulos e imágenes; el texto va al motor elegido, con configuración de Ollama documentada y opción Local Translation para Pro y Max, desde 9,99 $ al mes',
    pt: 'Extensão e apps de tradução bilíngue para páginas da web, PDFs, legendas e imagens; o texto vai ao motor escolhido, com configuração do Ollama documentada e opção Local Translation para Pro e Max, a partir de US$ 9,99 por mês',
    ar: 'إضافة وتطبيقات ترجمة ثنائية اللغة لصفحات الويب وملفات PDF والترجمات النصية والصور؛ يذهب النص إلى المحرك المختار، مع إعداد Ollama موثّق وخيار Local Translation لخطتي Pro وMax، بدءًا من 9.99 دولارًا شهريًا',
    ko: '웹페이지, PDF, 자막, 이미지를 이중 언어로 번역하는 확장 프로그램과 앱. 텍스트는 선택한 엔진으로 전송되며 Ollama 설정이 문서화되어 있고 Pro·Max용 Local Translation 옵션이 있음(월 $9.99부터)',
  },
  reviewSlug: 'immersive-translate-review',
  pqReview: {
    date: '2026-12-24',
    version: '1.36.6',
    versionSourceUrl: 'https://github.com/immersive-translate/immersive-translate/releases/tag/v1.36.6',
  },
  verdict: 'Best for readers of foreign-language pages, PDFs and subtitles who want a bilingual view and are fine choosing their own engine, with a documented Ollama connection if you already run it; limited by text going to the engine you pick (cloud services included), PDFs going to a third-party provider, Local Translation described in one release-note line, an unclear plan requirement for Ollama, closed source, and claims PromptQuorum could not test.',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { webPages: true, documents: true, subtitles: true },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-22', // GitHub release v1.36.6, read 2026-12-24
  lastUpstreamUpdateSource: 'https://github.com/immersive-translate/immersive-translate/releases/tag/v1.36.6',
}
