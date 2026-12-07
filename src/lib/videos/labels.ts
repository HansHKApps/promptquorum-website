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
