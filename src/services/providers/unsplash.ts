import type { ProviderInterface, MediaResult } from './types'

function id() { return `unsplash-${crypto.randomUUID().slice(0, 20)}` }

export const unsplashProvider: ProviderInterface = {
  name: 'unsplash',

  async search(query: string, count = 20): Promise<MediaResult[]> {
    const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=${count}`
    const res = await fetch(url, { headers: { Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}` } })
    if (!res.ok) throw new Error('Unsplash search failed')
    const json = await res.json()
    return json.results.map((r: any) => ({
      url: r.urls.regular,
      thumbnail: r.urls.thumb,
      title: r.alt_description || '',
      author: r.user.name,
      authorUrl: r.user.links.html,
      sourceUrl: r.links.html,
      width: r.width,
      height: r.height,
      type: 'image' as const,
      provider: 'unsplash',
      id: id(),
    }))
  },

  async getRandom(query?: string): Promise<MediaResult> {
    const q = query ? `&query=${encodeURIComponent(query)}` : ''
    const res = await fetch(`https://api.unsplash.com/photos/random?count=1${q}`, {
      headers: { Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}` },
    })
    if (!res.ok) throw new Error('Unsplash random failed')
    const json = await res.json()
    const r = Array.isArray(json) ? json[0] : json
    return {
      url: r.urls.regular,
      thumbnail: r.urls.thumb,
      title: r.alt_description || '',
      author: r.user.name,
      authorUrl: r.user.links.html,
      sourceUrl: r.links.html,
      width: r.width,
      height: r.height,
      type: 'image',
      provider: 'unsplash',
      id: id(),
    }
  },

  async getTrending(count = 20): Promise<MediaResult[]> {
    return this.search('nature', count)
  },
}

const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY || ''
