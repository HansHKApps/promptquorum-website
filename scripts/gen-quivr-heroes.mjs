#!/usr/bin/env node
// One-off hero generator for quivr-self-hosted-knowledge-assistant-review (all 9 locales).
const BASE = 'http://localhost:3410';

const SPECS = {
  en: {
    title: 'Quivr Review: The Former "Second Brain" Is Now a Search Engine',
    subtitle: 'Many descriptions of Quivr still show a chat interface for your own files, or the quivr-core Python RAG library. The current repository is neither: Quivr V2 replaced that code and is now a self-hosted engine for search and alerts over a stream of content.',
    footer: 'PromptQuorum Guide',
  },
  de: {
    title: 'Quivr-Rezension: Aus dem „Second Brain“ wurde eine Suchmaschine',
    subtitle: 'Viele Beschreibungen zeigen Quivr noch als Chat-Oberfläche für eigene Dateien oder als RAG-Bibliothek quivr-core. Das aktuelle Repository ist keines von beidem: Quivr V2 hat diesen Code ersetzt und ist heute eine selbst gehostete Engine für Suche und Alerts über einen Strom von Inhalten.',
    footer: 'PromptQuorum-Leitfaden',
  },
  fr: {
    title: 'Avis Quivr : l\'ancien « second cerveau » est devenu un moteur',
    subtitle: 'Beaucoup de descriptions montrent encore Quivr comme une interface de chat pour vos fichiers, ou comme la bibliothèque RAG quivr-core. Le dépôt actuel n\'est ni l\'un ni l\'autre : Quivr V2 a remplacé ce code et constitue désormais un moteur auto-hébergé de recherche et d\'alertes sur un flux de contenus.',
    footer: 'Guide PromptQuorum',
  },
  ja: {
    title: 'Quivrレビュー：「セカンドブレイン」は検索エンジンに',
    subtitle: '今も多くの紹介記事が、Quivrを自分のファイル向けのチャット画面や、RAGライブラリquivr-coreとして説明しています。現在のリポジトリはそのどちらでもありません。Quivr V2がそのコードを置き換え、コンテンツの流れに対する検索とアラートの自前ホスト型エンジンになりました。',
    footer: 'PromptQuorumガイド',
  },
  zh: {
    title: 'Quivr评测：昔日的“第二大脑”已变成搜索引擎',
    subtitle: '很多介绍仍把 Quivr 说成面向个人文件的聊天界面，或 RAG 库 quivr-core。当前代码仓库两者都不是：Quivr V2 替换了那套代码，现在是一个针对内容流做搜索与提醒的自托管引擎。',
    footer: 'PromptQuorum 指南',
  },
  es: {
    title: 'Reseña de Quivr: el antiguo «segundo cerebro» es un buscador',
    subtitle: 'Muchas descripciones siguen mostrando Quivr como una interfaz de chat para tus archivos, o como la librería RAG quivr-core. El repositorio actual no es ninguna de las dos: Quivr V2 sustituyó ese código y hoy es un motor autoalojado de búsqueda y alertas sobre un flujo de contenidos.',
    footer: 'Guía de PromptQuorum',
  },
  pt: {
    title: 'Análise do Quivr: o antigo “segundo cérebro” virou um motor',
    subtitle: 'Muitas descrições ainda mostram o Quivr como uma interface de chat para seus arquivos, ou como a biblioteca RAG quivr-core. O repositório atual não é nenhum dos dois: o Quivr V2 substituiu esse código e hoje é um motor auto-hospedado de busca e alertas sobre um fluxo de conteúdo.',
    footer: 'Guia PromptQuorum',
  },
  ar: {
    title: 'مراجعة Quivr: "الدماغ الثاني" صار محرك بحث وتنبيهات',
    subtitle: 'ما زالت أوصاف كثيرة تعرض Quivr كواجهة دردشة لملفاتك أو كمكتبة RAG باسم quivr-core. المستودع الحالي ليس أياً منهما: حلّ Quivr V2 محل ذلك الكود وصار محركاً مستضافاً ذاتياً للبحث والتنبيهات على تدفق من المحتوى.',
    footer: 'دليل PromptQuorum',
  },
  ko: {
    title: 'Quivr 리뷰: "세컨드 브레인"은 이제 검색 엔진입니다',
    subtitle: '많은 소개 글이 아직도 Quivr를 내 파일용 채팅 화면이나 RAG 라이브러리 quivr-core로 설명합니다. 현재 저장소는 둘 다 아닙니다. Quivr V2가 그 코드를 대체했으며, 지금은 콘텐츠 흐름을 검색하고 알림을 보내는 자체 호스팅 엔진입니다.',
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
    const outPath = `${OUT_DIR}/quivr-self-hosted-knowledge-assistant-review-hero-${lang}.png`;
    await import('fs/promises').then((fs) => fs.writeFile(outPath, buf));
    console.log(`[${lang}] OK -> ${outPath} (${buf.length} bytes)`);
  }
}

main();
