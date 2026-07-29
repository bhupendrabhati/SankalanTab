import type { MediaResult } from '../types'

const DB_NAME = 'FocusHubCache'
const DB_VERSION = 3
const STORE_NAME = 'backgrounds'
const HISTORY_STORE = 'history'
const FAVOURITES_STORE = 'favourites'
const LOCAL_STORE = 'localFiles'

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains(HISTORY_STORE)) {
        const h = db.createObjectStore(HISTORY_STORE, { keyPath: 'timestamp' })
        h.createIndex('timestamp', 'timestamp', { unique: false })
      }
      if (!db.objectStoreNames.contains(FAVOURITES_STORE)) {
        db.createObjectStore(FAVOURITES_STORE, { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains(LOCAL_STORE)) {
        db.createObjectStore(LOCAL_STORE, { keyPath: 'id' })
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

const STATE_KEY = 'backgroundState'

function saveToLocal(key: string, data: any) {
  try { localStorage.setItem(key, JSON.stringify(data)) } catch {}
}

function loadFromLocal(key: string): any {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

export const backgroundCache = {
  async get(key: string): Promise<MediaResult | undefined> {
    const db = await openDB()
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly')
      const req = tx.objectStore(STORE_NAME).get(key)
      req.onsuccess = () => {
        resolve(req.result || undefined)
        db.close()
      }
      req.onerror = () => { resolve(undefined); db.close() }
    })
  },

  async set(item: MediaResult): Promise<void> {
    const db = await openDB()
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite')
      tx.objectStore(STORE_NAME).put(item)
      tx.oncomplete = () => { db.close(); resolve() }
    })
  },

  async getHistory(limit = 100): Promise<MediaResult[]> {
    const db = await openDB()
    return new Promise((resolve) => {
      const tx = db.transaction(HISTORY_STORE, 'readonly')
      const req = tx.objectStore(HISTORY_STORE).index('timestamp').openCursor(null, 'prev')
      const results: MediaResult[] = []
      req.onsuccess = () => {
        const cursor = req.result
        if (cursor && results.length < limit) {
          results.push(cursor.value)
          cursor.continue()
        } else {
          resolve(results)
          db.close()
        }
      }
      req.onerror = () => { resolve([]); db.close() }
    })
  },

  async addToHistory(item: MediaResult): Promise<void> {
    const db = await openDB()
    return new Promise((resolve) => {
      const tx = db.transaction(HISTORY_STORE, 'readwrite')
      tx.objectStore(HISTORY_STORE).put({ ...item, timestamp: Date.now() })
      tx.oncomplete = () => { db.close(); resolve() }
    })
  },

  async getFavourites(): Promise<MediaResult[]> {
    const db = await openDB()
    return new Promise((resolve) => {
      const tx = db.transaction(FAVOURITES_STORE, 'readonly')
      const req = tx.objectStore(FAVOURITES_STORE).getAll()
      req.onsuccess = () => { resolve(req.result); db.close() }
      req.onerror = () => { resolve([]); db.close() }
    })
  },

  async toggleFavourite(item: MediaResult): Promise<boolean> {
    const db = await openDB()
    const existing = await this.getFavourites()
    const found = existing.find((f) => f.id === item.id)
    if (found) {
      return new Promise((resolve) => {
        const tx = db.transaction(FAVOURITES_STORE, 'readwrite')
        tx.objectStore(FAVOURITES_STORE).delete(item.id)
        tx.oncomplete = () => { db.close(); resolve(false) }
      })
    } else {
      return new Promise((resolve) => {
        const tx = db.transaction(FAVOURITES_STORE, 'readwrite')
        tx.objectStore(FAVOURITES_STORE).put(item)
        tx.oncomplete = () => { db.close(); resolve(true) }
      })
    }
  },

  async persistState(state: { current: MediaResult | null; index: number }): Promise<void> {
    saveToLocal(STATE_KEY, state)
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.set({ [STATE_KEY]: state as any })
    }
  },

  async loadState(): Promise<{ current: MediaResult | null; index: number } | null> {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      return new Promise((resolve) => {
        chrome.storage.local.get(STATE_KEY, (result: any) => {
          resolve(result?.[STATE_KEY] || loadFromLocal(STATE_KEY) || null)
        })
      })
    }
    return loadFromLocal(STATE_KEY) as { current: MediaResult | null; index: number } | null
  },

  async isFavourite(id: string): Promise<boolean> {
    const db = await openDB()
    return new Promise((resolve) => {
      const tx = db.transaction(FAVOURITES_STORE, 'readonly')
      const req = tx.objectStore(FAVOURITES_STORE).get(id)
      req.onsuccess = () => { resolve(!!req.result); db.close() }
      req.onerror = () => { resolve(false); db.close() }
    })
  },
}
