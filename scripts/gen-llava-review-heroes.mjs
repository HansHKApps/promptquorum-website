#!/usr/bin/env node
// One-off hero generator for llava-review (all 9 locales).
const BASE = process.env.HERO_BASE || 'http://localhost:3921';

const SPECS = {
  en: {
    title: 'LLaVA Review (2026): The Research Model That Started Local Vision AI',
    subtitle: 'The vision-encoder-plus-LLM pattern most local multimodal AI still follows — Apache-2.0 code; checkpoint terms depend on the base model.',
    bullets: [
      'Created by UW-Madison, Microsoft Research, and Columbia University researchers',
      'Code: Apache-2.0; checkpoint terms depend on the base model (Vicuna, Mistral, Yi)',
      'Runs via `ollama pull llava` (7B, 13B, or 34B)',
      'Official repository: no update since August 12, 2024',
    ],
    footer: 'PromptQuorum Guide',
  },
  de: {
    title: 'LLaVA im Test (2026): Das Forschungsmodell, das lokale Vision-KI begründete',
    subtitle: 'Das Muster Vision-Encoder-plus-LLM, dem die meiste lokale multimodale KI noch folgt — Apache-2.0-Code; Checkpoint-Bedingungen je nach Basismodell.',
    bullets: [
      'Entwickelt von Forschern der UW-Madison, Microsoft Research und Columbia University',
      'Code: Apache-2.0; Checkpoint-Bedingungen hängen vom Basismodell ab (Vicuna, Mistral, Yi)',
      'Läuft über `ollama pull llava` (7B, 13B oder 34B)',
      'Offizielles Repository: kein Update seit dem 12. August 2024',
    ],
    footer: 'PromptQuorum-Leitfaden',
  },
  fr: {
    title: 'LLaVA : avis (2026) — le modèle de recherche à l\'origine de l\'IA visuelle locale',
    subtitle: 'Le schéma encodeur-visuel-plus-LLM que suit encore la plupart de l\'IA multimodale locale — code Apache-2.0, conditions de checkpoint selon le modèle de base.',
    bullets: [
      'Créé par des chercheurs de l\'UW-Madison, de Microsoft Research et de l\'université Columbia',
      'Code : Apache-2.0 ; conditions des checkpoints selon le modèle de base (Vicuna, Mistral, Yi)',
      's\'exécute via `ollama pull llava` (7B, 13B ou 34B)',
      'Dépôt officiel : aucune mise à jour depuis le 12 août 2024',
    ],
    footer: 'Guide PromptQuorum',
  },
  es: {
    title: 'LLaVA: análisis (2026) — el modelo de investigación que inició la IA visual local',
    subtitle: 'El patrón codificador-visual-más-LLM que aún sigue la mayoría de la IA multimodal local — código Apache-2.0, condiciones de checkpoint según el modelo base.',
    bullets: [
      'Creado por investigadores de la UW-Madison, Microsoft Research y la Universidad de Columbia',
      'Código: Apache-2.0; las condiciones de los checkpoints dependen del modelo base (Vicuna, Mistral, Yi)',
      'Se ejecuta mediante `ollama pull llava` (7B, 13B o 34B)',
      'Repositorio oficial: sin actualizaciones desde el 12 de agosto de 2024',
    ],
    footer: 'Guía de PromptQuorum',
  },
  ja: {
    title: 'LLaVAレビュー(2026):ローカルビジョンAIの原点となった研究モデル',
    subtitle: '多くのローカルマルチモーダルAIが今も従うビジョンエンコーダー+LLMパターン。Apache-2.0コード、チェックポイント条件はベースモデル次第。',
    bullets: [
      'UW-Madison、Microsoft Research、コロンビア大学の研究者が開発',
      'コード:Apache-2.0。チェックポイント条件はベースモデル次第(Vicuna、Mistral、Yi)',
      '`ollama pull llava`(7B、13B、34B)で実行可能',
      '公式リポジトリは2024年8月12日以降更新なし',
    ],
    footer: 'PromptQuorumガイド',
  },
  pt: {
    title: 'LLaVA: análise (2026) — o modelo de pesquisa que iniciou a IA visual local',
    subtitle: 'O padrão codificador-visual-mais-LLM que a maioria da IA multimodal local ainda segue — código Apache-2.0, termos de checkpoint conforme o modelo base.',
    bullets: [
      'Criado por pesquisadores da UW-Madison, Microsoft Research e Universidade Columbia',
      'Código: Apache-2.0; os termos dos checkpoints dependem do modelo base (Vicuna, Mistral, Yi)',
      'Executa via `ollama pull llava` (7B, 13B ou 34B)',
      'Repositório oficial: sem atualização desde 12 de agosto de 2024',
    ],
    footer: 'Guia PromptQuorum',
  },
  ar: {
    title: 'مراجعة LLaVA (2026): النموذج البحثي الذي أطلق الذكاء الاصطناعي البصري المحلي',
    subtitle: 'نمط مشفِّر بصري بالإضافة إلى نموذج لغوي كبير الذي لا يزال يتبعه معظم الذكاء الاصطناعي المتعدد الوسائط المحلي — كود Apache-2.0، وشروط نقاط التحقق تتبع النموذج الأساسي.',
    bullets: [
      'طوّره باحثون من جامعة ويسكونسن-ماديسون ومايكروسوفت ريسيرش وجامعة كولومبيا',
      'الكود: Apache-2.0؛ شروط نقاط التحقق تعتمد على النموذج الأساسي (Vicuna وMistral وYi)',
      'يعمل عبر `ollama pull llava` (7B أو 13B أو 34B)',
      'المستودع الرسمي: لا تحديث منذ 12 أغسطس 2024',
    ],
    footer: 'دليل PromptQuorum',
  },
  zh: {
    title: 'LLaVA评测(2026):开启本地视觉AI的研究模型',
    subtitle: '大多数本地多模态AI仍在遵循的视觉编码器加LLM模式——Apache-2.0代码,检查点条款取决于基础模型。',
    bullets: [
      '由UW-Madison、微软研究院和哥伦比亚大学的研究人员创建',
      '代码:Apache-2.0;检查点条款取决于基础模型(Vicuna、Mistral、Yi)',
      '通过`ollama pull llava`运行(7B、13B或34B)',
      '官方仓库自2024年8月12日起无更新',
    ],
    footer: 'PromptQuorum 指南',
  },
  ko: {
    title: 'LLaVA 리뷰(2026): 로컬 비전 AI의 시작을 연 연구 모델',
    subtitle: '대부분의 로컬 멀티모달 AI가 여전히 따르는 비전 인코더 플러스 LLM 패턴 — Apache-2.0 코드, 체크포인트 조건은 기반 모델에 따름.',
    bullets: [
      'UW-Madison, Microsoft Research, 컬럼비아 대학교 연구진이 개발',
      '코드: Apache-2.0; 체크포인트 조건은 기반 모델에 따름(Vicuna, Mistral, Yi)',
      '`ollama pull llava`(7B, 13B, 34B)로 실행 가능',
      '공식 저장소는 2024년 8월 12일 이후 업데이트 없음',
    ],
    footer: 'PromptQuorum 가이드',
  },
};

const OUT_DIR = 'public/images';

async function main() {
  for (const [lang, spec] of Object.entries(SPECS)) {
    const res = await fetch(`${BASE}/api/hero-image`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang, ...spec }),
    });
    if (!res.ok) {
      const text = await res.text();
      console.error(`[${lang}] FAILED ${res.status}: ${text}`);
      continue;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    const outPath = `${OUT_DIR}/llava-review-hero-${lang}.png`;
    await import('fs/promises').then((fs) => fs.writeFile(outPath, buf));
    console.log(`[${lang}] OK -> ${outPath} (${buf.length} bytes)`);
  }
}

main();
