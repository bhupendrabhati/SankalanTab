import type { ProviderInterface, MediaResult } from './types'

function id() { return `videvo-${crypto.randomUUID().slice(0, 20)}` }
const VIDEVO_KEY = import.meta.env.VITE_VIDEVO_KEY || ''

export const videvoProvider: ProviderInterface = {
  name: 'videvo',

  async search(query: string, count = 20): Promise<MediaResult[]> {
    const res = await fetch(`https://api.videvo.net/api/v2/videos?q=${encodeURIComponent(query)}&per_page=${count}`, {
      headers: VIDEVO_KEY ? { Authorization: VIDEVO_KEY } : {},
    })
    if (!res.ok) throw new Error('Videvo search failed')
    const json = await res.json()
    const hits = json.data || json.videos || json.hits || []
    return hits.map((r: any) => ({
      url: r.download_url || r.urls?.mp4?.url || r.video_files?.[0]?.link || '',
      thumbnail: r.thumbnail || r.poster || '',
      title: r.title || r.name || '',
      author: r.author?.name || r.user?.name || '',
      authorUrl: r.author?.url || r.user?.url || '',
      sourceUrl: r.page_url || r.url || '',
      width: r.width,
      height: r.height,
      type: 'video',
      provider: 'videvo',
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
