#!/usr/bin/env node
const BASE = 'http://localhost:3411';
const SPECS = {
  'msty-review': {
    en: { title: "Msty Review 2026: Local + Cloud Chat in One Desktop App", subtitle: '', bullets: ["Msty runs local models (via Ollama, LM Studio, llama.cpp) and cloud models (via provider APIs) in one desktop app", "The $0 tier (personal, non-commercial use) includes chat and Split Chats side-by-side comparison; some features are limited", "Work use needs a paid license: Aurum costs $149/user/year or $349/user one-time and unlocks all features"], footer: "PromptQuorum Guide" },
    de: { title: "Msty Review 2026: Lokaler + Cloud-Chat in einer Desktop-App", subtitle: '', bullets: ["Msty führt lokale Modelle (über Ollama, LM Studio, llama.cpp) und Cloud-Modelle (über Anbieter-APIs) in einer Desktop-App zusammen", "Die $0-Stufe (private, nicht kommerzielle Nutzung) umfasst Chat und den Split-Chats-Vergleich; einige Funktionen sind begrenzt", "Für die Arbeit braucht es eine Lizenz: Aurum kostet $149/Nutzer/Jahr oder $349/Nutzer einmalig und schaltet alles frei"], footer: "PromptQuorum-Leitfaden" },
    fr: { title: "Msty Review 2026 : chat local et cloud dans une seule application de bureau", subtitle: '', bullets: ["Msty exécute des modèles locaux (via Ollama, LM Studio, llama.cpp) et des modèles cloud (via les API des fournisseurs) dans une seule application de bureau", "L'offre à 0 $ (usage personnel non commercial) inclut le chat et la comparaison Split Chats ; certaines fonctions sont limitées", "Au travail, il faut une licence : Aurum coûte 149 $/utilisateur/an ou 349 $ en une fois et débloque toutes les fonctions"], footer: "Guide PromptQuorum" },
    es: { title: "Msty Review 2026: chat local y en la nube en una sola app de escritorio", subtitle: '', bullets: ["Msty ejecuta modelos locales (vía Ollama, LM Studio, llama.cpp) y modelos en la nube (vía APIs de proveedores) en una sola app de escritorio", "El nivel de $0 (uso personal no comercial) incluye chat y la comparación con Split Chats; algunas funciones están limitadas", "Para trabajar hace falta licencia: Aurum cuesta $149/usuario/año o $349 en un pago y desbloquea todas las funciones"], footer: "Guía de PromptQuorum" },
    ja: { title: "Mstyレビュー2026：1つのデスクトップアプリでローカル+クラウドチャット", subtitle: '', bullets: ["Mstyはローカルモデル（Ollama、LM Studio、llama.cpp経由）とクラウドモデル（プロバイダーAPI経由）を1つのデスクトップアプリで動かします", "$0の無料版（個人の非商用利用）はチャットとSplit Chatsの比較を含みます。一部の機能には制限があります", "仕事で使うには有料ライセンスが必要です。Aurumは1ユーザー年$149または買い切り$349で全機能が使えます"], footer: "PromptQuorumガイド" },
    zh: { title: "Msty评测2026：本地+云端聊天合一的桌面应用", subtitle: '', bullets: ["Msty在一个桌面应用中运行本地模型（通过Ollama、LM Studio、llama.cpp）和云端模型（通过厂商API）", "$0免费版（个人非商业使用）包含聊天和Split Chats并排对比，部分功能受限", "用于工作需要付费许可：Aurum每用户每年$149或一次性$349，解锁全部功能"], footer: "PromptQuorum 指南" },
    pt: { title: "Msty Review 2026: chat local + na nuvem em um só app de desktop", subtitle: '', bullets: ["O Msty roda modelos locais (via Ollama, LM Studio, llama.cpp) e modelos na nuvem (via APIs de provedores) em um único app de desktop", "O plano de $0 (uso pessoal e não comercial) inclui chat e a comparação com Split Chats; alguns recursos são limitados", "Para trabalhar é preciso licença: o Aurum custa $149/usuário/ano ou $349 único e libera todos os recursos"], footer: "Guia PromptQuorum" },
    ar: { title: "مراجعة Msty لعام 2026: محادثة محلية وسحابية في تطبيق سطح مكتب واحد", subtitle: '', bullets: ["يشغّل Msty نماذج محلية ونماذج سحابية في تطبيق سطح مكتب واحد", "باقة $0 للاستخدام الشخصي غير التجاري تشمل المحادثة ومقارنة Split Chats، وبعض الميزات مقيدة", "العمل يتطلب ترخيصًا مدفوعًا: Aurum بسعر $149 سنويًا أو $349 دفعة واحدة، ويفتح كل الميزات"], footer: "دليل PromptQuorum" },
    ko: { title: "Msty 리뷰 2026: 하나의 데스크톱 앱에서 로컬 + 클라우드 채팅", subtitle: '', bullets: ["Msty는 하나의 데스크톱 앱에서 로컬 모델(Ollama, LM Studio, llama.cpp를 통해)과 클라우드 모델(제공업체 API를 통해)을 실행합니다", "$0 무료 요금제(개인의 비상업적 사용)는 채팅과 Split Chats 비교를 포함하며, 일부 기능은 제한됩니다", "업무 사용에는 유료 라이선스가 필요합니다. Aurum은 사용자당 연 $149 또는 1회 $349이며 모든 기능을 엽니다"], footer: "PromptQuorum 가이드" },
  },
};

async function generate(basename, lang, spec) {
  const res = await fetch(`${BASE}/api/hero-image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lang, title: spec.title, subtitle: spec.subtitle, bullets: spec.bullets, footer: spec.footer }),
  });
  if (!res.ok) throw new Error(`${basename}/${lang}: HTTP ${res.status} ${await res.text()}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const path = `public/images/${basename}-hero-${lang}.png`;
  await import('node:fs/promises').then(fs => fs.writeFile(path, buf));
  console.log(`  ${path} (${buf.length} bytes)`);
}

(async () => {
  for (const [basename, locales] of Object.entries(SPECS)) {
    console.log(`=== ${basename} ===`);
    for (const [lang, spec] of Object.entries(locales)) {
      await generate(basename, lang, spec);
    }
  }
  console.log('done');
})();
