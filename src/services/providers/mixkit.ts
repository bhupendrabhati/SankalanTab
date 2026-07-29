import type { ProviderInterface, MediaResult } from './types'

function id() { return `mixkit-${crypto.randomUUID().slice(0, 20)}` }

export const mixkitProvider: ProviderInterface = {
  name: 'mixkit',

  async search(query: string, count = 20): Promise<MediaResult[]> {
    const res = await fetch(`https://api.mixkit.co/api/videos/search?query=${encodeURIComponent(query)}&per_page=${count}`)
    if (!res.ok) throw new Error('Mixkit search failed')
    const json = await res.json()
    const hits = json.data || json.hits || json.videos || []
    return hits.map((r: any) => ({
      url: r.download_url || r.urls?.mp4 || r.video_url || '',
      thumbnail: r.thumbnail_url || r.poster_url || '',
      title: r.title || r.name || '',
      author: r.author?.name || r.user?.name || '',
      authorUrl: r.author?.url || r.user?.url || '',
      sourceUrl: r.page_url || r.url || '',
      width: r.width,
      height: r.height,
      type: 'video',
      provider: 'mixkit',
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
