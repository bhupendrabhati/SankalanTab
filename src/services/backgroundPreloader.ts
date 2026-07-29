import type { MediaResult, BackgroundProvider, VideoProvider, BackgroundType } from '../types'
import { fetchBackground, fetchVideoBackground } from './bridge'

class BackgroundPreloader {
  private queue: MediaResult[] = []
  private preloadedUrls: Set<string> = new Set()
  private maxQueue = 3
  private isPreloading = false

  async preloadNext(
    type: BackgroundType,
    provider: BackgroundProvider,
    videoProvider: VideoProvider,
    keyword: string,
    count = 2
  ) {
    if (this.isPreloading) return
    this.isPreloading = true

    try {
      const needed = Math.min(count, this.maxQueue - this.queue.length)
      if (needed <= 0) return

      const promises: Promise<MediaResult>[] = []
      for (let i = 0; i < needed; i++) {
        if (type === 'videos') {
          promises.push(fetchVideoBackground(videoProvider, keyword || 'nature'))
        } else {
          promises.push(fetchBackground(provider, keyword || 'nature'))
        }
      }

      const results = await Promise.allSettled(promises)
      for (const r of results) {
        if (r.status === 'fulfilled' && !this.preloadedUrls.has(r.value.url)) {
          this.preloadMedia(r.value)
          this.queue.push(r.value)
          this.preloadedUrls.add(r.value.url)
        }
      }
    } finally {
      this.isPreloading = false
    }
  }

  private preloadMedia(item: MediaResult) {
    if (item.type === 'image' || item.url.match(/\.(jpg|jpeg|png|gif|webp|avif)/i)) {
      const img = new Image()
      img.src = item.url
    } else {
      const link = document.createElement('link')
      link.rel = 'preload'
      link.as = 'video'
      link.href = item.url
      document.head.appendChild(link)
      setTimeout(() => link.remove(), 5000)
    }
  }

  pop(): MediaResult | null {
    if (this.queue.length === 0) return null
    const item = this.queue.shift()
    if (item) this.preloadedUrls.delete(item.url)
    return item || null
  }

  peek(): MediaResult | null {
    return this.queue[0] || null
  }

  clear() {
    this.queue = []
    this.preloadedUrls.clear()
  }

  get length() { return this.queue.length }
}

export const backgroundPreloader = new BackgroundPreloader()
