import type { MediaResult, BackgroundProvider, VideoProvider, BackgroundType } from '../types'
import { fetchBackground, fetchVideoBackground } from './bridge'
import { backgroundCache } from './backgroundCache'

export class BackgroundManager {
  private history: MediaResult[] = []
  private currentIndex = -1
  private favourites: MediaResult[] = []
  private timer: ReturnType<typeof setInterval> | null = null
  private listeners: Array<(state: BackgroundManagerState) => void> = []

  constructor() {
    this.loadPersisted()
  }

  private async loadPersisted() {
    this.history = await backgroundCache.getHistory(100)
    this.favourites = await backgroundCache.getFavourites()
    this.currentIndex = this.history.length - 1
    this.notify()
  }

  getState(): BackgroundManagerState {
    return {
      current: this.currentIndex >= 0 ? this.history[this.currentIndex] : null,
      history: this.history,
      favourites: this.favourites,
      loading: false,
      error: null,
      index: this.currentIndex,
      isFavourite: this.currentIndex >= 0
        ? this.favourites.some((f) => f.id === this.history[this.currentIndex]?.id)
        : false,
    }
  }

  subscribe(listener: (state: BackgroundManagerState) => void) {
    this.listeners.push(listener)
    listener(this.getState())
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener)
    }
  }

  private notify() {
    const state = this.getState()
    this.listeners.forEach((l) => l(state))
  }

  async next(type: BackgroundType, provider: BackgroundProvider, videoProvider?: VideoProvider, keyword?: string) {
    if (this.currentIndex < this.history.length - 1) {
      this.currentIndex++
      this.notify()
      return
    }
    await this.fetchNew(type, provider, videoProvider, keyword)
  }

  async prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--
      this.notify()
    }
  }

  async refresh(type: BackgroundType, provider: BackgroundProvider, videoProvider?: VideoProvider, keyword?: string) {
    await this.fetchNew(type, provider, videoProvider, keyword)
  }

  private async fetchNew(type: BackgroundType, provider: BackgroundProvider, videoProvider?: VideoProvider, keyword?: string) {
    try {
      let result: MediaResult
      if (type === 'videos') {
        result = await fetchVideoBackground(videoProvider || 'coverr', keyword || 'nature')
      } else {
        result = await fetchBackground(provider, keyword || 'nature')
      }
      await backgroundCache.set(result)
      await backgroundCache.addToHistory(result)
      this.history.push(result)
      if (this.history.length > 100) this.history.shift()
      this.currentIndex = this.history.length - 1
    } catch (err) {
      console.error('Background fetch failed:', err)
    }
    this.notify()
  }

  async toggleFavourite(): Promise<boolean> {
    const current = this.getState().current
    if (!current) return false
    const isFav = await backgroundCache.toggleFavourite(current)
    this.favourites = await backgroundCache.getFavourites()
    this.notify()
    return isFav
  }

  startAutoRefresh(frequency: string, type: BackgroundType, provider: BackgroundProvider, videoProvider?: VideoProvider, keyword?: string) {
    this.stopAutoRefresh()
    const intervals: Record<string, number> = {
      'every-5m': 5 * 60 * 1000,
      'every-15m': 15 * 60 * 1000,
      'every-hour': 60 * 60 * 1000,
      'every-day': 24 * 60 * 60 * 1000,
      'weekly': 7 * 24 * 60 * 60 * 1000,
    }
    const ms = intervals[frequency]
    if (ms) {
      this.timer = setInterval(() => this.fetchNew(type, provider, videoProvider, keyword), ms)
    }
  }

  stopAutoRefresh() {
    if (this.timer) {
      clearInterval(this.timer)
      this.timer = null
    }
  }
}

export interface BackgroundManagerState {
  current: MediaResult | null
  history: MediaResult[]
  favourites: MediaResult[]
  loading: boolean
  error: string | null
  index: number
  isFavourite: boolean
}

export const backgroundManager = new BackgroundManager()
