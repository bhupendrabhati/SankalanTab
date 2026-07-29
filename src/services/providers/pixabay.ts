import type { ProviderInterface, MediaResult } from './types'

function id() { return `pixabay-${crypto.randomUUID().slice(0, 20)}` }
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY || ''

export const pixabayProvider: ProviderInterface = {
  name: 'pixabay',

  async search(query: string, count = 20): Promise<MediaResult[]> {
    const res = await fetch(`https://pixabay.com/api/?key=${PIXABAY_KEY}&q=${encodeURIComponent(query)}&per_page=${count}&image_type=photo`)
    if (!res.ok) throw new Error('Pixabay search failed')
    const json = await res.json()
    return json.hits.map((r: any) => ({
      url: r.largeImageURL,
      thumbnail: r.previewURL,
      title: r.tags,
      author: r.user,
      authorUrl: `https://pixabay.com/users/${r.user}-${r.user_id}/`,
      sourceUrl: r.pageURL,
      width: r.imageWidth,
      height: r.imageHeight,
      type: 'image' as const,
      provider: 'pixabay',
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
