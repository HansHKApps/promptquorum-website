#!/usr/bin/env node
// One-off hero image generator for the Noema review article (9 locales).
const BASE = process.env.BASE ?? 'http://localhost:3415';

const SPECS = {
  en: {
    title: 'Noema Review (2026): Multi-Format Local AI for iPhone, iPad, and Mac',
    footer: 'PromptQuorum Guide',
    bullets: [
      'Free on the Apple App Store — no subscription, no in-app purchases.',
      'Loads models in 5 formats: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
      'On-device document chat: import PDFs and EPUBs for grounded Q&A.',
      '4.4/5 from 49 ratings on the US App Store: a small sample.',
    ],
  },
  de: {
    title: 'Noema im Test (2026): Multi-Format-KI lokal für iPhone, iPad und Mac',
    footer: 'PromptQuorum-Leitfaden',
    bullets: [
      'Kostenlos im Apple App Store — kein Abonnement, keine In-App-Käufe.',
      'Lädt Modelle in 5 Formaten: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
      'Dokument-Chat auf dem Gerät: PDFs und EPUBs für fundierte Fragen und Antworten importieren.',
      '4,4/5 aus 49 Bewertungen im US-App-Store: eine kleine Stichprobe.',
    ],
  },
  fr: {
    title: 'Noema : notre avis (2026) — IA multi-format en local pour iPhone, iPad et Mac',
    footer: 'Guide PromptQuorum',
    bullets: [
      'Gratuite sur l’App Store d’Apple — sans abonnement ni achat intégré.',
      'Charge les modèles dans 5 formats : GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
      'Chat de documents sur l’appareil : importez des PDF et EPUB pour des réponses fondées.',
      '4,4/5 pour 49 avis sur l’App Store américain : un échantillon restreint.',
    ],
  },
  es: {
    title: 'Noema: reseña (2026) — IA local multiformato para iPhone, iPad y Mac',
    footer: 'Guía de PromptQuorum',
    bullets: [
      'Gratis en la App Store de Apple — sin suscripción ni compras dentro de la app.',
      'Carga modelos en 5 formatos: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
      'Chat de documentos en el dispositivo: importa PDF y EPUB para respuestas fundamentadas.',
      '4.4/5 con 49 valoraciones en la App Store de EE. UU.: muestra pequeña.',
    ],
  },
  pt: {
    title: 'Noema: análise (2026) — IA local multiformato para iPhone, iPad e Mac',
    footer: 'Guia PromptQuorum',
    bullets: [
      'Gratuito na App Store da Apple — sem assinatura, sem compras no aplicativo.',
      'Carrega modelos em 5 formatos: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
      'Chat de documentos no dispositivo: importe PDFs e EPUBs para respostas fundamentadas.',
      '4,4/5 com 49 avaliações na App Store dos EUA: amostra pequena.',
    ],
  },
  ja: {
    title: 'Noemaレビュー(2026):iPhone・iPad・Mac向けマルチフォーマットのローカルAI',
    footer: 'PromptQuorumガイド',
    bullets: [
      'Apple App Storeで無料 — サブスクリプションもアプリ内課金もなし。',
      '5つの形式でモデルを読み込み:GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models。',
      'オンデバイス文書チャット:PDFやEPUBをインポートして根拠のある回答。',
      '米国App Storeで49件の評価、4.4/5。小さなサンプル。',
    ],
  },
  zh: {
    title: 'Noema 评测(2026):适用于 iPhone、iPad 和 Mac 的多格式本地 AI',
    footer: 'PromptQuorum 指南',
    bullets: [
      '在 Apple App Store 免费提供 — 无订阅,无应用内购买。',
      '支持5种模型格式:GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models。',
      '设备端文档聊天:导入 PDF 和 EPUB 获取有据可查的回答。',
      '美国区 App Store 49 条评价,4.4/5,样本较小。',
    ],
  },
  ar: {
    title: 'مراجعة Noema (2026): ذكاء اصطناعي محلي متعدد الصيغ لأجهزة iPhone وiPad وMac',
    footer: 'دليل PromptQuorum',
    bullets: [
      'مجاني على متجر تطبيقات Apple — لا اشتراك ولا مشتريات داخل التطبيق',
      'يُحمّل النماذج بخمس صيغ: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation',
      'محادثة مستندات على الجهاز: استيراد PDF وEPUB للحصول على إجابات مبنية على الجهاز',
      '4.4 من 5 من 49 تقييمًا على المتجر الأمريكي: عينة صغيرة',
    ],
  },
  ko: {
    title: 'Noema 리뷰(2026): iPhone·iPad·Mac용 멀티 포맷 로컬 AI',
    footer: 'PromptQuorum 가이드',
    bullets: [
      'Apple App Store에서 무료 — 구독 없음, 인앱 구매 없음.',
      '5가지 형식으로 모델 로드: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
      '온디바이스 문서 채팅: PDF와 EPUB를 가져와 근거 기반 답변.',
      '미국 App Store 평가 49개, 4.4/5점. 작은 표본.',
    ],
  },
};

async function generate(lang, spec) {
  const res = await fetch(`${BASE}/api/hero-image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lang, title: spec.title, subtitle: spec.bullets[0], bullets: spec.bullets, footer: spec.footer }),
  });
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status} ${await res.text()}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const path = `public/images/noema-review-hero-${lang}.png`;
  await import('node:fs/promises').then(fs => fs.writeFile(path, buf));
  console.log(`  ${path} (${buf.length} bytes)`);
}

(async () => {
  for (const [lang, spec] of Object.entries(SPECS)) {
    console.log(`=== ${lang} ===`);
    await generate(lang, spec);
  }
  console.log('done');
})();
