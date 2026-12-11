// Caption/aria strings for YouTubeEmbed, all 9 site locales (geo-translation rules applied:
// DE Sie, ES neutral, FR, JA です/ます, ZH, PT-BR, AR MSA, KO formal). Video titles stay English.
export type VideoLabelLang = 'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko'

export const VIDEO_LABELS: Record<VideoLabelLang, { caption: string; play: string }> = {
  en: { caption: 'Video (English audio, AI-generated voice-over)', play: 'Play video' },
  de: { caption: 'Video (englischer Ton, KI-generierte Sprecherstimme)', play: 'Video abspielen' },
  fr: { caption: 'Vidéo (audio en anglais, voix off générée par IA)', play: 'Lire la vidéo' },
  ja: { caption: '動画（英語音声、AI生成のナレーション）', play: '動画を再生' },
  zh: { caption: '视频（英文音频，AI 生成配音）', play: '播放视频' },
  es: { caption: 'Vídeo (audio en inglés, locución generada por IA)', play: 'Reproducir vídeo' },
  pt: { caption: 'Vídeo (áudio em inglês, narração gerada por IA)', play: 'Reproduzir vídeo' },
  ar: { caption: 'فيديو (الصوت بالإنجليزية، تعليق صوتي مُنشأ بالذكاء الاصطناعي)', play: 'تشغيل الفيديو' },
  ko: { caption: '동영상(영어 음성, AI 생성 내레이션)', play: '동영상 재생' },
}

// Strings for the per-page summary + full videos (src/data/page-videos.json). {topic} = the page's own localized H1.
export const PAGE_VIDEO_LABELS: Record<VideoLabelLang, {
  sectionHeading: string; kindTwoMin: string; kindFull: string; kindShort: string; playLabel: string; watchOnYouTube: string
  englishNarration: string; aiNote: string; thumbAltPrefix: string
}> = {
  en: { sectionHeading: 'Watch: video summary and full guide', kindTwoMin: '2-minute summary', kindFull: 'Full video', kindShort: '30-second version', playLabel: 'Play video', watchOnYouTube: 'Watch on YouTube', englishNarration: 'Narration in English', aiNote: 'AI-generated narration and visuals', thumbAltPrefix: 'Video thumbnail' },
  de: { sectionHeading: 'Video ansehen: Kurzfassung und komplette Anleitung', kindTwoMin: 'Zusammenfassung in 2 Minuten', kindFull: 'Komplettes Video', kindShort: 'Kurzfassung in 30 Sekunden', playLabel: 'Video abspielen', watchOnYouTube: 'Auf YouTube ansehen', englishNarration: 'Sprache im Video: Englisch', aiNote: 'KI-generierte Sprache und Bilder', thumbAltPrefix: 'Videovorschau' },
  fr: { sectionHeading: 'Voir la vidéo : résumé et guide complet', kindTwoMin: 'Résumé en 2 minutes', kindFull: 'Vidéo complète', kindShort: 'Version en 30 secondes', playLabel: 'Lire la vidéo', watchOnYouTube: 'Voir sur YouTube', englishNarration: 'Narration en anglais', aiNote: 'Narration et visuels générés par IA', thumbAltPrefix: 'Miniature de la vidéo' },
  ja: { sectionHeading: '動画で見る:要約と完全ガイド', kindTwoMin: '2分でわかる要約', kindFull: '完全版動画', kindShort: '30秒版', playLabel: '動画を再生', watchOnYouTube: 'YouTubeで見る', englishNarration: '音声は英語です', aiNote: 'ナレーションと映像はAIで生成', thumbAltPrefix: '動画のサムネイル' },
  zh: { sectionHeading: '观看视频:精华摘要与完整指南', kindTwoMin: '2分钟摘要', kindFull: '完整视频', kindShort: '30秒版本', playLabel: '播放视频', watchOnYouTube: '在 YouTube 观看', englishNarration: '视频旁白为英语', aiNote: '旁白与画面由 AI 生成', thumbAltPrefix: '视频缩略图' },
  es: { sectionHeading: 'Ver el vídeo: resumen y guía completa', kindTwoMin: 'Resumen en 2 minutos', kindFull: 'Vídeo completo', kindShort: 'Versión en 30 segundos', playLabel: 'Reproducir vídeo', watchOnYouTube: 'Ver en YouTube', englishNarration: 'Narración en inglés', aiNote: 'Narración e imágenes generadas con IA', thumbAltPrefix: 'Miniatura del vídeo' },
  pt: { sectionHeading: 'Assista: resumo em vídeo e guia completo', kindTwoMin: 'Resumo em 2 minutos', kindFull: 'Vídeo completo', kindShort: 'Versão em 30 segundos', playLabel: 'Reproduzir vídeo', watchOnYouTube: 'Assistir no YouTube', englishNarration: 'Narração em inglês', aiNote: 'Narração e imagens geradas por IA', thumbAltPrefix: 'Miniatura do vídeo' },
  ar: { sectionHeading: 'شاهد الفيديو: ملخص وشرح كامل', kindTwoMin: 'ملخص في دقيقتين', kindFull: 'الفيديو الكامل', kindShort: 'نسخة في 30 ثانية', playLabel: 'تشغيل الفيديو', watchOnYouTube: 'شاهد على YouTube', englishNarration: 'التعليق الصوتي بالإنجليزية', aiNote: 'التعليق والصور مُنشأة بالذكاء الاصطناعي', thumbAltPrefix: 'الصورة المصغّرة للفيديو' },
  ko: { sectionHeading: '영상으로 보기: 요약과 전체 가이드', kindTwoMin: '2분 요약', kindFull: '전체 영상', kindShort: '30초 버전', playLabel: '영상 재생', watchOnYouTube: 'YouTube에서 보기', englishNarration: '영어 내레이션', aiNote: '내레이션과 영상은 AI로 생성', thumbAltPrefix: '동영상 썸네일' },
}

// Heading and language note for the video block (directory + Academy). The videos themselves are English only.
export const VIDEO_BLOCK_LABELS: Record<VideoLabelLang, { heading: string; inEnglish: string }> = {
  en: { heading: 'Videos', inEnglish: 'Video in English' },
  de: { heading: 'Videos', inEnglish: 'Video auf Englisch' },
  fr: { heading: 'Vidéos', inEnglish: 'Vidéo en anglais' },
  ja: { heading: '動画', inEnglish: '動画は英語です' },
  zh: { heading: '视频', inEnglish: '视频为英语' },
  es: { heading: 'Vídeos', inEnglish: 'Vídeo en inglés' },
  pt: { heading: 'Vídeos', inEnglish: 'Vídeo em inglês' },
  ar: { heading: 'الفيديوهات', inEnglish: 'الفيديو باللغة الإنجليزية' },
  ko: { heading: '동영상', inEnglish: '영어 동영상입니다' },
}
