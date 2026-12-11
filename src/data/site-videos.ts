// English videos from the PromptQuorum YouTube channel, shown on the Local AI App Directory and the Academy (all 9 locales).
// Titles come from YouTube oEmbed. Thumbnails are self-hosted: public/video-thumbs/<id>.jpg.

export interface SiteVideo { id: string; kind: 'long' | 'twoMin' | 'short'; seconds: number; title: string }

export const DIRECTORY_VIDEOS: SiteVideo[] = [
  { id: '_jbzXDXaZns', kind: 'long', seconds: 599, title: "Local LLM Apps & Software Directory: Full Tour of 441 Tools (2026)" },
  { id: '1HYhazyfBRw', kind: 'twoMin', seconds: 115, title: "How to Pick a Local AI Tool in 2 Minutes (2026 Directory Guide)" },
  { id: 'CbTG7A2RkZ4', kind: 'twoMin', seconds: 103, title: "Local, Hybrid or Cloud? What \"Local\" AI Apps Really Are" },
  { id: 'mTq8qZsBJ60', kind: 'twoMin', seconds: 100, title: "Replace Your Cloud AI Apps With Local Ones (ChatGPT Images, Voice)" },
  { id: 'F0X8xgmeqYU', kind: 'short', seconds: 32, title: "441 Local AI Tools: You Only Need Two" },
  { id: 'ZfTiksKb6yQ', kind: 'short', seconds: 33, title: "7 Local AI Apps Not Updated in Months" },
  { id: 'g8eCgF-8oUU', kind: 'short', seconds: 32, title: "Do You Need a GPU for Local AI?" },
  { id: 'v4Y1-JoRojM', kind: 'short', seconds: 33, title: "AGPL Local AI Apps: Check the License First" },
  { id: 'yPyOviRuPFg', kind: 'short', seconds: 34, title: "Replace ChatGPT Images With a Local App?" },
  { id: 'QTjmA8C4Llk', kind: 'short', seconds: 32, title: "Local, Hybrid or Cloud? Check the Label" },
]

export const ACADEMY_VIDEOS: SiteVideo[] = [
  { id: 'jnKo3Iu9X0A', kind: 'long', seconds: 406, title: "PromptQuorum Academy Explained: Free Local AI Learning in 7 Steps" },
  { id: 'SQW4WxEns-s', kind: 'twoMin', seconds: 122, title: "Learn Local AI in 7 Steps: How the Free PromptQuorum Academy Works" },
  { id: 'kn269NFl3Mw', kind: 'twoMin', seconds: 100, title: "What Academy Learners Actually Choose: Real Usage Numbers" },
  { id: 'wRLoCs6FHVc', kind: 'short', seconds: 35, title: "Learn Local AI in 7 Steps: PromptQuorum Academy #Shorts" },
  { id: '7uRKZxXye-U', kind: 'short', seconds: 31, title: "Is the PromptQuorum Academy Really Free? #Shorts" },
  { id: '57eq08ROR8I', kind: 'short', seconds: 31, title: "How to Earn the PromptQuorum Academy Certificate #Shorts" },
  { id: 'J5ZbnKfwktk', kind: 'short', seconds: 31, title: "Learn AI in Your Own Language: PromptQuorum Academy #Shorts" },
  { id: '5m3GIRfq944', kind: 'short', seconds: 29, title: "Stuck on a Lesson? Ask the AI Tutor #Shorts" },
  { id: 'yiDCroqFg_o', kind: 'short', seconds: 28, title: "How Much Time Do You Need to Learn AI? PromptQuorum Academy #Shorts" },
]

export const videoDuration = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`

/** One VideoObject per video. `source` completes the description: "<title>. A video from <source>." */
export function videoObjects(videos: SiteVideo[], source: string) {
  return videos.map((v) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: `${v.title.replace(/ #Shorts$/, '')}. A video from ${source}.`,
    thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`],
    uploadDate: '2026-12-11',
    duration: videoDuration(v.seconds),
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    inLanguage: 'en',
  }))
}
