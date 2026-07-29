import type { ProviderInterface, MediaResult } from './types'

function id() { return `coverr-${crypto.randomUUID().slice(0, 20)}` }

export const coverrProvider: ProviderInterface = {
  name: 'coverr',

  async search(query: string, count = 20): Promise<MediaResult[]> {
    const res = await fetch(`https://api.coverr.co/videos?query=${encodeURIComponent(query)}&per_page=${count}`)
    if (!res.ok) throw new Error('Coverr search failed')
    const json = await res.json()
    const hits = json.hits || json.videos || []
    return hits.map((r: any) => ({
      url: r.urls?.mp4 || r.videos?.mp4?.url || r.url,
      thumbnail: r.thumbnail || r.poster || '',
      title: r.title || r.name || '',
      author: r.author?.name || '',
      authorUrl: r.author?.url || '',
      sourceUrl: r.page_url || r.url || '',
      width: r.width,
      height: r.height,
      type: 'video',
      provider: 'coverr',
      id: id(),
    }))
  },

  async getRandom(query?: string): Promise<MediaResult> {
    const results = await this.search(query || 'nature', 1)
    if (results.length === 0) throw new Error('No results')
    return results[0]
  },

  async getTrending(count = 20): Promise<MediaResult[]> {
    return this.search('', count)
  },
}
