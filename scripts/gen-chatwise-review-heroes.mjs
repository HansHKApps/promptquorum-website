#!/usr/bin/env node
// Hero generator for chatwise-review (all 9 locales). Same poster style as amuse-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/chatwise.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3611  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3611'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['ChatWise Review: Desktop Chat App for Your Own API Keys and an Ollama Provider', ['Mac and Windows chat client', 'Ollama and LM Studio documented', 'Data stored locally, per maker'], ['Platform', 'Price', 'License', 'Version'], ['Mac, Windows', 'See maker', 'Closed'], 'PromptQuorum Guide'],
  de: ['ChatWise-Rezension: Desktop-Chat-App für eigene API-Schlüssel und einen Ollama-Anbieter', ['Chat-Client für Mac und Windows', 'Ollama und LM Studio dokumentiert', 'Daten lokal, laut Hersteller'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Mac, Windows', 'Siehe Hersteller', 'Geschlossen'], 'PromptQuorum-Leitfaden'],
  fr: ['Test de ChatWise : application de chat de bureau pour vos clés API et un fournisseur Ollama', ['Client de chat Mac et Windows', 'Ollama et LM Studio documentés', 'Données locales, selon l’éditeur'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Mac, Windows', 'Voir l’éditeur', 'Fermée'], 'Guide PromptQuorum'],
  es: ['Reseña de ChatWise: app de chat de escritorio para tus claves API y un proveedor Ollama', ['Cliente de chat Mac y Windows', 'Ollama y LM Studio documentados', 'Datos locales, según el fabricante'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Mac, Windows', 'Ver fabricante', 'Cerrada'], 'Guía de PromptQuorum'],
  pt: ['Análise do ChatWise: app de chat para desktop com suas chaves de API e um provedor Ollama', ['Cliente de chat Mac e Windows', 'Ollama e LM Studio documentados', 'Dados locais, segundo o fabricante'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Mac, Windows', 'Ver fabricante', 'Fechada'], 'Guia PromptQuorum'],
  ja: ['ChatWiseレビュー：自分のAPIキーとOllamaプロバイダーに対応するデスクトップチャットアプリ', ['Mac・Windows向けチャットクライアント', 'OllamaとLM Studioを文書化', '提供元によるとデータはローカル'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['Mac・Windows', '提供元を参照', 'クローズド'], 'PromptQuorumガイド'],
  zh: ['ChatWise 评测：支持自带 API 密钥和 Ollama 提供商的桌面聊天应用', ['Mac 和 Windows 聊天客户端', '文档介绍 Ollama 和 LM Studio', '据开发者称数据存本地'], ['平台', '价格', '许可证', '版本'], ['Mac、Windows', '见开发者页面', '闭源'], 'PromptQuorum 指南'],
  ar: ['مراجعة ChatWise: تطبيق دردشة لسطح المكتب بمفاتيح API الخاصة بك ومزوّد Ollama', ['عميل دردشة لـ Mac وWindows', 'Ollama وLM Studio موثّقان', 'بيانات محلية بحسب الشركة'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['Mac وWindows', 'راجع الشركة', 'مغلق'], 'دليل PromptQuorum'],
  ko: ['ChatWise 리뷰: 내 API 키와 Ollama 제공자를 쓰는 데스크톱 채팅 앱', ['Mac·Windows 채팅 클라이언트', 'Ollama와 LM Studio 문서화', '개발사 설명상 데이터는 로컬'], ['플랫폼', '가격', '라이선스', '버전'], ['Mac·Windows', '개발사 확인', '비공개'], 'PromptQuorum 가이드'],
}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const SPECS = Object.fromEntries(
  Object.entries(L).map(([lang, [title, highlights, labels, values, footer]]) => [
    lang,
    {
      title,
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: '26.4.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `chatwise-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `chatwise-review-hero-${lang}.png`)
      fs.writeFileSync(pngPath, buf)
      await sharp(pngPath).webp({ lossless: true, effort: 6 }).toFile(webpPath)
      fs.unlinkSync(pngPath)
      console.log(`  ${webpPath}`)
      generated++
    } catch (e) {
      console.error(`FAILED ${lang}:`, e.message)
    }
  }
  console.log(`done: ${generated}`)
}
main()
