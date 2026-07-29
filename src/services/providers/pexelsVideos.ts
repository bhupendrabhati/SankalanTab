import type { ProviderInterface, MediaResult } from './types'

function id() { return `pexels-video-${crypto.randomUUID().slice(0, 20)}` }
const PEXELS_VIDEO_KEY = import.meta.env.VITE_PEXELS_KEY || ''

export const pexelsVideoProvider: ProviderInterface = {
  name: 'pexels-videos',

  async search(query: string, count = 20): Promise<MediaResult[]> {
    const res = await fetch(`https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=${count}`, {
      headers: { Authorization: PEXELS_VIDEO_KEY },
    })
    if (!res.ok) throw new Error('Pexels Videos search failed')
    const json = await res.json()
    return json.videos.map((r: any) => ({
      url: r.video_files.find((f: any) => f.quality === 'hd')?.link || r.video_files[0]?.link,
      thumbnail: r.image,
      title: r.url,
      author: r.user?.name || '',
      authorUrl: r.user?.url || '',
      sourceUrl: r.url,
      width: r.width,
      height: r.height,
      type: 'video',
      provider: 'pexels-videos',
      id: id(),
    }))
  },

  async getRandom(query?: string): Promise<MediaResult> {
    const results = await this.search(query || 'nature', 1)
    if (results.length === 0) throw new Error('No results')
    return results[0]
  },

  async getTrending(count = 20): Promise<MediaResult[]> {
    return this.search('popular', count)
  },
}
