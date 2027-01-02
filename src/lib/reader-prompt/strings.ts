export interface ReaderPromptStrings {
  question: string
  using: string
  want: string
  thanks: string
  congrats: string
  close: string
}

export const READER_PROMPT_STRINGS: Record<string, ReaderPromptStrings> = {
  en: { question: 'Are you using this tool? Do you want to use it?', using: "I'm using it", want: 'I want to use it', thanks: 'Thank you. We have counted that you use it.', congrats: 'Great choice. Enjoy trying it!', close: 'Close' },
  de: { question: 'Nutzen Sie dieses Tool? Möchten Sie es nutzen?', using: 'Ich nutze es', want: 'Ich möchte es nutzen', thanks: 'Danke. Wir haben gezählt, dass Sie es nutzen.', congrats: 'Gute Wahl. Viel Spaß beim Ausprobieren!', close: 'Schließen' },
  fr: { question: 'Utilisez-vous cet outil ? Souhaitez-vous l’utiliser ?', using: 'Je l’utilise', want: 'Je veux l’utiliser', thanks: 'Merci. Nous avons bien compté que vous l’utilisez.', congrats: 'Excellent choix. Bonne découverte !', close: 'Fermer' },
  es: { question: '¿Usas esta herramienta? ¿Quieres usarla?', using: 'La estoy usando', want: 'Quiero usarla', thanks: 'Gracias. Hemos contado que la usas.', congrats: 'Gran elección. ¡Disfruta probándola!', close: 'Cerrar' },
  pt: { question: 'Você usa esta ferramenta? Quer usá-la?', using: 'Estou usando', want: 'Quero usar', thanks: 'Obrigado. Contamos que você usa esta ferramenta.', congrats: 'Ótima escolha. Aproveite para experimentar!', close: 'Fechar' },
  ja: { question: 'このツールを使っていますか？使ってみたいですか？', using: '使っています', want: '使ってみたいです', thanks: 'ありがとうございます。利用中としてカウントしました。', congrats: '素敵な選択です。ぜひ試してみてください！', close: '閉じる' },
  zh: { question: '您在用这个工具吗？想用它吗？', using: '我正在用', want: '我想用', thanks: '谢谢。我们已记录您正在使用它。', congrats: '好选择。祝您试用愉快！', close: '关闭' },
  ko: { question: '이 도구를 사용하고 계신가요? 사용해 보고 싶으신가요?', using: '사용 중이에요', want: '사용해 보고 싶어요', thanks: '감사합니다. 사용 중으로 집계했습니다.', congrats: '좋은 선택입니다. 즐겁게 사용해 보세요!', close: '닫기' },
  ar: { question: 'هل تستخدم هذه الأداة؟ هل تريد استخدامها؟', using: 'أنا أستخدمها', want: 'أريد استخدامها', thanks: 'شكرًا. سجّلنا أنك تستخدمها.', congrats: 'اختيار رائع. استمتع بتجربتها!', close: 'إغلاق' },
}
