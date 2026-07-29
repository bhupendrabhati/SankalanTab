import type { ProviderInterface, MediaResult } from './types'

function id() { return `pixabay-video-${crypto.randomUUID().slice(0, 20)}` }
const PIXABAY_VIDEO_KEY = import.meta.env.VITE_PIXABAY_KEY || ''

export const pixabayVideoProvider: ProviderInterface = {
  name: 'pixabay-videos',

  async search(query: string, count = 20): Promise<MediaResult[]> {
    const res = await fetch(`https://pixabay.com/api/videos/?key=${PIXABAY_VIDEO_KEY}&q=${encodeURIComponent(query)}&per_page=${count}`)
    if (!res.ok) throw new Error('Pixabay Videos search failed')
    const json = await res.json()
    return json.hits.map((r: any) => ({
      url: r.videos.large?.url || r.videos.medium?.url || r.videos.small?.url,
      thumbnail: r.videos.tiny?.url || '',
      title: r.tags,
      author: r.user,
      authorUrl: `https://pixabay.com/users/${r.user}-${r.user_id}/`,
      sourceUrl: r.pageURL,
      width: r.videos.large?.width || r.imageWidth,
      height: r.videos.large?.height || r.imageHeight,
      type: 'video',
      provider: 'pixabay-videos',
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
