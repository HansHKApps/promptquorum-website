// Videos for the English directory page (/directory), PromptQuorum channel.
// A video renders (and gets VideoObject markup) only when `live` is true. To switch one on: confirm it is public,
// fill title + seconds, add public/video-thumbs/<id>.jpg, set live: true.

export interface DirectoryVideo { id: string; kind: 'long' | 'twoMin' | 'short'; seconds: number; title: string; live: boolean }

export const DIRECTORY_VIDEOS: DirectoryVideo[] = [
  { id: '_jbzXDXaZns', kind: 'long', seconds: 599, title: 'Local LLM Apps & Software Directory: Full Tour of 441 Tools (2026)', live: true },
  { id: '1HYhazyfBRw', kind: 'twoMin', seconds: 115, title: 'How to Pick a Local AI Tool in 2 Minutes (2026 Directory Guide)', live: true },
  { id: 'CbTG7A2RkZ4', kind: 'twoMin', seconds: 0, title: '', live: false },
  { id: 'mTq8qZsBJ60', kind: 'twoMin', seconds: 0, title: '', live: false },
  { id: 'F0X8xgmeqYU', kind: 'short', seconds: 32, title: '441 Local AI Tools: You Only Need Two', live: true },
  { id: 'ZfTiksKb6yQ', kind: 'short', seconds: 33, title: '7 Local AI Apps Not Updated in Months', live: true },
  { id: 'g8eCgF-8oUU', kind: 'short', seconds: 32, title: 'Do You Need a GPU for Local AI?', live: true },
  { id: 'v4Y1-JoRojM', kind: 'short', seconds: 33, title: 'AGPL Local AI Apps: Check the License First', live: true },
  { id: 'yPyOviRuPFg', kind: 'short', seconds: 34, title: 'Replace ChatGPT Images With a Local App?', live: true },
  { id: 'QTjmA8C4Llk', kind: 'short', seconds: 32, title: 'Local, Hybrid or Cloud? Check the Label', live: true },
]

export const liveDirectoryVideos = () => DIRECTORY_VIDEOS.filter((v) => v.live)

const iso = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`
export const directoryVideoDuration = iso

export function directoryVideoObjects() {
  return liveDirectoryVideos().map((v) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: `${v.title}. A video from the PromptQuorum Local AI App Directory.`,
    thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`],
    uploadDate: '2026-12-11',
    duration: iso(v.seconds),
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    inLanguage: 'en',
  }))
}
