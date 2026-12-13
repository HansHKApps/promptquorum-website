#!/usr/bin/env node
// One-off hero generator for asus-mini-pc-local-ai-2026 (all 9 locales).
const BASE = 'http://localhost:3406';

const SPECS = {
  en: {
    title: 'ASUS Mini PC for Local AI: NUC 16 Pro vs. ExpertCenter PN55 (2026)',
    subtitle: 'ASUS NUC 16 Pro and ExpertCenter PN55 compared with the GMKtec EVO-X2, Beelink SER10 MAX and MINISFORUM AI X1 Pro. The NUC 16 Pro reaches 128GB on its DDR5 versions, the PN55 up to 96GB. The EVO-X2 has the larger integrated GPU at a higher price.',
    footer: 'PromptQuorum Guide',
  },
  de: {
    title: 'ASUS Mini-PC für lokale KI: NUC 16 Pro vs. ExpertCenter PN55 (2026)',
    subtitle: 'ASUS NUC 16 Pro und ExpertCenter PN55 im Vergleich mit GMKtec EVO-X2, Beelink SER10 MAX und MINISFORUM AI X1 Pro. Der NUC 16 Pro erreicht in den DDR5-Versionen 128 GB, der PN55 bis 96 GB. Der EVO-X2 hat die größere GPU zum höheren Preis.',
    footer: 'PromptQuorum-Leitfaden',
  },
  fr: {
    title: 'Mini PC ASUS pour l\'IA locale : NUC 16 Pro vs. ExpertCenter PN55 (2026)',
    subtitle: 'ASUS NUC 16 Pro et ExpertCenter PN55 face au GMKtec EVO-X2, au Beelink SER10 MAX et au MINISFORUM AI X1 Pro. Le NUC 16 Pro atteint 128 Go sur ses versions DDR5, le PN55 jusqu\'à 96 Go. L\'EVO-X2 a le plus gros GPU, à un prix plus élevé.',
    footer: 'Guide PromptQuorum',
  },
  ja: {
    title: 'ローカルAI向けASUS mini PC: NUC 16 Pro vs. ExpertCenter PN55（2026年）',
    subtitle: 'ASUS NUC 16 ProとExpertCenter PN55をGMKtec EVO-X2、Beelink SER10 MAX、MINISFORUM AI X1 Proと比較。NUC 16 ProはDDR5版で128GB、PN55は最大96GB。EVO-X2は内蔵GPUが大きいものの価格は高めです。',
    footer: 'PromptQuorumガイド',
  },
  zh: {
    title: '本地AI用ASUS迷你主机：NUC 16 Pro对比ExpertCenter PN55（2026版）',
    subtitle: '将ASUS NUC 16 Pro和ExpertCenter PN55与GMKtec EVO-X2、Beelink SER10 MAX、MINISFORUM AI X1 Pro对比。NUC 16 Pro的DDR5版本可达128GB，PN55最高96GB。EVO-X2核显更大，价格也更高。',
    footer: 'PromptQuorum 指南',
  },
  es: {
    title: 'Mini PC ASUS para IA local: NUC 16 Pro vs. ExpertCenter PN55 (2026)',
    subtitle: 'ASUS NUC 16 Pro y ExpertCenter PN55 frente al GMKtec EVO-X2, Beelink SER10 MAX y MINISFORUM AI X1 Pro. El NUC 16 Pro llega a 128 GB en sus versiones DDR5 y el PN55 hasta 96 GB. El EVO-X2 tiene la GPU más grande, a un precio mayor.',
    footer: 'Guía de PromptQuorum',
  },
  pt: {
    title: 'Mini PC ASUS para IA local: NUC 16 Pro vs. ExpertCenter PN55 (2026)',
    subtitle: 'ASUS NUC 16 Pro e ExpertCenter PN55 comparados ao GMKtec EVO-X2, Beelink SER10 MAX e MINISFORUM AI X1 Pro. O NUC 16 Pro chega a 128 GB nas versões DDR5 e o PN55 até 96 GB de memória. O EVO-X2 tem a GPU integrada maior, por um preço mais alto.',
    footer: 'Guia PromptQuorum',
  },
  ar: {
    title: 'كمبيوتر ASUS المصغر للذكاء الاصطناعي المحلي: NUC 16 Pro مقابل ExpertCenter PN55 (2026)',
    subtitle: 'مقارنة ASUS NUC 16 Pro وExpertCenter PN55 مع GMKtec EVO-X2 وBeelink SER10 MAX وMINISFORUM AI X1 Pro. يصل NUC 16 Pro إلى 128GB في نسخ DDR5 وPN55 حتى 96GB. ولدى GMKtec EVO-X2 معالج رسومي مدمج أكبر، لكن بسعر أعلى من جهازي ASUS.',
    footer: 'دليل PromptQuorum',
  },
  ko: {
    title: '로컬 AI용 ASUS 미니 PC: NUC 16 Pro와 ExpertCenter PN55 비교 (2026)',
    subtitle: 'ASUS NUC 16 Pro와 ExpertCenter PN55를 GMKtec EVO-X2, Beelink SER10 MAX, MINISFORUM AI X1 Pro와 비교. NUC 16 Pro는 DDR5 모델에서 128GB, PN55는 최대 96GB입니다. EVO-X2는 더 큰 내장 GPU를 갖지만 더 비쌉니다.',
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
    const outPath = `${OUT_DIR}/asus-mini-pc-local-ai-2026-hero-${lang}.png`;
    await import('fs/promises').then((fs) => fs.writeFile(outPath, buf));
    console.log(`[${lang}] OK -> ${outPath} (${buf.length} bytes)`);
  }
}

main();
