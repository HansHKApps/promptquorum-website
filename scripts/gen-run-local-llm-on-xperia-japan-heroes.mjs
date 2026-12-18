#!/usr/bin/env node
// Heroes for /prompt-bites/run-local-llm-on-xperia-japan. Needs a running server (BASE).
import fs from 'node:fs/promises';
import sharp from 'sharp';
const BASE = process.env.BASE || 'http://localhost:3437';
const SPECS = {
  en: ['Can You Run a Local LLM on an Xperia Phone?', ['6 GB RAM: start with 1–2B', '8 GB RAM: 4B models', '12–16 GB RAM: 8–9B models'], 'PromptQuorum estimates'],
  de: ['Kann man auf einem Xperia ein lokales LLM ausführen?', ['6 GB RAM: mit 1–2B beginnen', '8 GB RAM: 4B-Modelle', '12–16 GB RAM: 8–9B-Modelle'], 'Schätzung von PromptQuorum'],
  fr: ['Peut-on exécuter un LLM local sur un Xperia ?', ['6 Go de RAM : débuter en 1–2B', '8 Go de RAM : modèles 4B', '12–16 Go : modèles 8–9B'], 'Estimation PromptQuorum'],
  es: ['¿Puedes ejecutar un LLM local en un teléfono Xperia?', ['6 GB de RAM: empieza con 1–2B', '8 GB de RAM: modelos 4B', '12–16 GB de RAM: modelos 8–9B'], 'Estimación de PromptQuorum'],
  pt: ['Você pode executar um LLM local em um telefone Xperia?', ['6 GB de RAM: comece com 1–2B', '8 GB de RAM: modelos 4B', '12–16 GB de RAM: modelos 8–9B'], 'Estimativa da PromptQuorum'],
  ja: ['XperiaでローカルLLMを動かせる？', ['RAM 6 GB：1〜2Bから', 'RAM 8 GB：4Bモデル', 'RAM 12〜16 GB：8〜9B'], 'PromptQuorumの推定'],
  zh: ['Xperia手机能运行本地LLM吗？', ['6 GB内存：从1–2B开始', '8 GB内存：4B模型', '12–16 GB内存：8–9B'], 'PromptQuorum估算'],
  ko: ['Xperia 스마트폰에서 로컬 LLM을 실행할 수 있습니까?', ['RAM 6 GB: 1–2B부터', 'RAM 8 GB: 4B 모델', 'RAM 12–16 GB: 8–9B'], 'PromptQuorum 추정'],
  ar: ['هل يستطيع هاتف Xperia تشغيل نموذج لغة محلي\u200A؟', ['ذاكرة 6 GB: ابدأ بنموذج 1–2B', 'ذاكرة 8 GB: نماذج 4B', 'ذاكرة 12–16 GB: نماذج 8–9B'], 'تقدير PromptQuorum'],
};
const TITLE_LINES = { ja: ['XperiaでローカルLLMを', '動かせる？'], zh: ['Xperia手机能运行', '本地LLM吗？'] };
for (const [lang, [title, highlights, footer]] of Object.entries(SPECS)) {
  const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, title, titleLines: TITLE_LINES[lang], highlights, footer }) });
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status} ${await res.text()}`);
  const out = `public/images/run-local-llm-on-xperia-japan-overview-hero-${lang}.webp`;
  await fs.writeFile(out, await sharp(Buffer.from(await res.arrayBuffer())).webp({ lossless: true }).toBuffer());
  console.log(out);
}
