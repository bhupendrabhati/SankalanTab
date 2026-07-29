import type { ProviderInterface, MediaResult } from './types'

function id() { return `pexels-${crypto.randomUUID().slice(0, 20)}` }
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY || ''

export const pexelsProvider: ProviderInterface = {
  name: 'pexels',

  async search(query: string, count = 20): Promise<MediaResult[]> {
    const res = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${count}`, {
      headers: { Authorization: PEXELS_KEY },
    })
    if (!res.ok) throw new Error('Pexels search failed')
    const json = await res.json()
    return json.photos.map((r: any) => ({
      url: r.src.original,
      thumbnail: r.src.medium,
      title: r.alt || '',
      author: r.photographer,
      authorUrl: r.photographer_url,
      sourceUrl: r.url,
      width: r.width,
      height: r.height,
      type: 'image' as const,
      provider: 'pexels',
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
