import type { ProviderInterface, MediaResult } from './types'

export const nasaProvider: ProviderInterface = {
  name: 'nasa-apod',

  async search(): Promise<MediaResult[]> {
    return [await this.getRandom()]
  },

  async getRandom(): Promise<MediaResult> {
    const date = new Date()
    date.setDate(date.getDate() - Math.floor(Math.random() * 365))
    const dateStr = date.toISOString().split('T')[0]
    const res = await fetch(`https://api.nasa.gov/planetary/apod?date=${dateStr}&api_key=DEMO_KEY`)
    if (!res.ok) throw new Error('NASA APOD failed')
    const json = await res.json()
    return {
      url: json.hdurl || json.url,
      thumbnail: json.url,
      title: json.title,
      author: json.copyright || 'NASA',
      authorUrl: '',
      sourceUrl: 'https://apod.nasa.gov',
      type: json.media_type === 'video' ? 'video' : 'image',
      provider: 'nasa-apod',
      id: `nasa-${dateStr}`,
    }
  },

  async getTrending(): Promise<MediaResult[]> {
    return [await this.getRandom()]
  },
}
