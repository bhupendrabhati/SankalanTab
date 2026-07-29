import type { ProviderInterface, MediaResult } from './types'

export const wallhavenProvider: ProviderInterface = {
  name: 'wallhaven',

  async search(query: string, count = 20): Promise<MediaResult[]> {
    const res = await fetch(`https://wallhaven.cc/api/v1/search?q=${encodeURIComponent(query)}&per_page=${count}`)
    if (!res.ok) throw new Error('Wallhaven search failed')
    const json = await res.json()
    return json.data.map((r: any) => ({
      url: r.path,
      thumbnail: r.thumbs?.small || r.path,
      title: r.tags?.map((t: any) => t.name).join(', ') || '',
      author: '',
      authorUrl: '',
      sourceUrl: r.url,
      width: r.dimensions_x,
      height: r.dimensions_y,
      type: 'image' as const,
      provider: 'wallhaven',
      id: r.id,
    }))
  },

  async getRandom(query?: string): Promise<MediaResult> {
    const results = await this.search(query || 'nature', 1)
    if (results.length === 0) throw new Error('No results')
    return results[0]
  },

  async getTrending(count = 20): Promise<MediaResult[]> {
    return this.search('toplist', count)
  },
}
