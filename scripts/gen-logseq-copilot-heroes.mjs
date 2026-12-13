#!/usr/bin/env node
// One-off generator for logseq-copilot-review hero images (9 languages).
import { writeFile, unlink } from 'node:fs/promises';
import sharp from 'sharp';
const BASE = process.env.HERO_BASE ?? 'http://localhost:3000';
const SPECS = {
  en: ['logseq-copilot Review: Local-Model AI Chat Inside Logseq', ['Works with Ollama and LM Studio', 'Free, MIT license', 'No update since January 2025'], 'PromptQuorum Guide'],
  de: ['logseq-copilot Review: KI-Chat mit lokalem Modell in Logseq', ['Mit Ollama und LM Studio', 'Kostenlos, MIT-Lizenz', 'Kein Update seit Januar 2025'], 'PromptQuorum-Leitfaden'],
  fr: ['logseq-copilot Review : chat IA avec modèle local dans Logseq', ['Avec Ollama et LM Studio', 'Gratuit, licence MIT', 'Aucune mise à jour depuis janvier 2025'], 'Guide PromptQuorum'],
  ja: ['logseq-copilot レビュー：Logseq内のローカルモデルAIチャット', ['Ollama・LM Studio対応', '無料、MITライセンス', '2025年1月から更新なし'], 'PromptQuorumガイド'],
  zh: ['logseq-copilot评测：在Logseq中使用本地模型AI聊天', ['支持Ollama和LM Studio', '免费，MIT许可证', '2025年1月后无更新'], 'PromptQuorum 指南'],
  es: ['logseq-copilot Review: chat con IA de modelo local en Logseq', ['Con Ollama y LM Studio', 'Gratis, licencia MIT', 'Sin actualizaciones desde enero de 2025'], 'Guía de PromptQuorum'],
  pt: ['logseq-copilot Review: chat com IA de modelo local no Logseq', ['Com Ollama e LM Studio', 'Grátis, licença MIT', 'Sem atualização desde janeiro de 2025'], 'Guia PromptQuorum'],
  ar: ['مراجعة logseq-copilot: دردشة بالذكاء الاصطناعي بنموذج محلي داخل Logseq', ['تعمل مع Ollama أو LM Studio', 'مجانية بترخيص MIT', 'لا تحديث منذ يناير 2025'], 'دليل PromptQuorum'],
  ko: ['logseq-copilot 리뷰: Logseq 안에서 로컬 모델로 AI 채팅하기', ['Ollama와 LM Studio 지원', '무료, MIT 라이선스', '2025년 1월 이후 업데이트 없음'], 'PromptQuorum 가이드'],
};
for (const [lang, [title, highlights, footer]] of Object.entries(SPECS)) {
  const res = await fetch(`${BASE}/api/hero-image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lang, title, highlights, footer }),
  });
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status} - ${await res.text()}`);
  const out = `public/images/logseq-copilot-review-hero-${lang}`;
  await writeFile(`${out}.png`, Buffer.from(await res.arrayBuffer()));
  await sharp(`${out}.png`).webp({ lossless: true, effort: 6 }).toFile(`${out}.webp`);
  await unlink(`${out}.png`);
  console.log(`  ${out}.webp`);
}
