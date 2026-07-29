import type { ProviderInterface, MediaResult } from './types'

function id() { return `bing-${crypto.randomUUID().slice(0, 20)}` }

export const bingProvider: ProviderInterface = {
  name: 'bing-daily',

  async search(_query: string, _count?: number): Promise<MediaResult[]> {
    const results = await this.getRandom()
    return [results]
  },

  async getRandom(): Promise<MediaResult> {
    const res = await fetch('https://www.bing.com/HPImageArchive.aspx?format=js&idx=0&n=1')
    if (!res.ok) throw new Error('Bing daily failed')
    const json = await res.json()
    const image = json.images[0]
    const url = `https://www.bing.com${image.url}`
    return {
      url,
      thumbnail: url,
      title: image.copyright?.split(' (')[0] || 'Bing Daily',
      author: image.copyright?.match(/\(([^)]+)\)/)?.[1] || '',
      authorUrl: '',
      sourceUrl: image.copyrightlink || '',
      type: 'image',
      provider: 'bing-daily',
      id: id(),
    }
  },

  async getTrending(): Promise<MediaResult[]> {
    return [await this.getRandom()]
  },
}
