import { create } from 'zustand'
import type { UserSettings, TabCategory, WorldClock, TabCategorySite, LocalFile, ClockDisplayFormat, ClockStyle } from '../types'
import { defaultCategories } from '../utils/defaultCategories'
import { addItem, deleteItem, duplicateItem, toggleItem, updateItem } from './arrayHelpers'

const SCHEMA_VERSION = 3
const LOCAL_STORE = 'localFiles'
const DB_NAME = 'FocusHubCache'

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 3)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains('backgrounds')) {
        db.createObjectStore('backgrounds', { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains('history')) {
        const h = db.createObjectStore('history', { keyPath: 'timestamp' })
        h.createIndex('timestamp', 'timestamp', { unique: false })
      }
      if (!db.objectStoreNames.contains('favourites')) {
        db.createObjectStore('favourites', { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains(LOCAL_STORE)) {
        db.createObjectStore(LOCAL_STORE, { keyPath: 'id' })
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function loadLocalFiles(): Promise<LocalFile[]> {
  try {
    const db = await openDB()
    return new Promise((resolve) => {
      const tx = db.transaction(LOCAL_STORE, 'readonly')
      const req = tx.objectStore(LOCAL_STORE).get('localFiles')
      req.onsuccess = () => {
        resolve(req.result?.files || [])
        db.close()
      }
      req.onerror = () => { resolve([]); db.close() }
    })
  } catch (err) {
    console.error('Failed to load local files:', err)
    return []
  }
}

function deepMerge<T extends Record<string, any>>(target: T, source: Partial<T>): T {
  const result = { ...target }
  for (const key of Object.keys(source)) {
    const targetVal = target[key]
    const sourceVal = source[key]
    if (
      targetVal && sourceVal &&
      typeof targetVal === 'object' && !Array.isArray(targetVal) &&
      typeof sourceVal === 'object' && !Array.isArray(sourceVal)
    ) {
      result[key as keyof T] = deepMerge(targetVal, sourceVal)
    } else if (sourceVal !== undefined) {
      result[key as keyof T] = sourceVal
    }
  }
  return result
}

function migrateSettings(saved: Record<string, any>): UserSettings {
  const version = saved._schemaVersion || 1
  let migrated = { ...saved }

  if (version < 2) {
    migrated = {
      ...migrated,
      background: {
        ...defaultSettings.background,
        ...(migrated.background || {}),
        localFiles: (migrated.background?.localFiles || []).map((f: any) =>
          typeof f === 'string' ? { id: crypto.randomUUID(), name: 'file', data: f, type: 'image' as const, size: 0, addedAt: Date.now() } : f
        ),
      },
      _schemaVersion: 2,
    }
  }

  if (version < 3) {
    migrated = {
      ...migrated,
      settingsPanelOpen: undefined,
      _schemaVersion: 3,
    }
    delete (migrated as any).settingsPanelOpen
  }

  return migrated as UserSettings
}

const API_KEY = import.meta.env.VITE_OWM_API_KEY || ''

const defaultSettings: UserSettings = {
  appearance: 'new-tab',
  theme: 'system',
  language: 'en',
  hideSettingsIcon: false,

  background: {
    type: 'solid',
    provider: 'bing-daily',
    videoProvider: 'coverr',
    customProvider: '',
    keyword: 'nature',
    frequency: 'every-day',
    blur: 0,
    brightness: 100,
    fadeInTime: 800,
    muteVideos: true,
    textureOverlay: 'none',
    solidStyle: 'glass',
    solidColor: '#0b1120',
    solidSecondary: '#1a1f36',
    localFileMode: 'random',
    localFiles: [],
    urlInput: '',
    volume: 100,
    playbackSpeed: 1,
    loop: true,
    preloadNext: true,
  },

  time: {
    enabled: true,
    format: '12h',
    showSeconds: false,
    clockStyle: 'digital',
    clockSize: 64,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    dateFormat: 'weekday, month day, year',
  },

  weather: {
    enabled: true,
    provider: 'openweather',
    unit: 'celsius',
    showForecast: true,
    showHumidity: false,
    showWind: false,
    showRain: false,
    apiKey: API_KEY,
    locations: ['Mumbai'],
  },

  greeting: {
    enabled: true,
    mode: 'auto',
    customName: 'Bhupendra Bhati',
    animation: true,
    size: 42,
  },

  search: {
    engine: 'google',
    aiProvider: 'openai',
    aiApiKey: '',
  },

  quickLinks: {
    enabled: true,
    groups: [],
    showGroups: false,
    openInNewTab: true,
    iconRadius: 8,
    linksPerRow: 6,
    linkSize: 'medium',
    glassStyle: true,
  },

  notes: {
    enabled: false,
    sync: true,
  },

  quotes: {
    enabled: true,
    category: 'motivation',
    frequency: 'daily',
  },

  pomodoro: {
    enabled: false,
    workDuration: 1500,
    breakDuration: 300,
    longBreakDuration: 900,
    sessionsBeforeLongBreak: 4,
    alarmSound: 'default',
    alarmVolume: 50,
  },

  worldClocks: {
    enabled: true,
    clocks: [
      { id: crypto.randomUUID(), label: 'Mumbai', timezone: 'Asia/Kolkata', format: '12h', showSeconds: true, clockStyle: 'both', pinned: false, order: 0 },
      { id: crypto.randomUUID(), label: 'New York', timezone: 'America/New_York', format: '12h', showSeconds: true, clockStyle: 'both', pinned: false, order: 1 },
      { id: crypto.randomUUID(), label: 'London', timezone: 'Europe/London', format: '12h', showSeconds: true, clockStyle: 'both', pinned: false, order: 2 },
      { id: crypto.randomUUID(), label: 'Tokyo', timezone: 'Asia/Tokyo', format: '12h', showSeconds: true, clockStyle: 'both', pinned: false, order: 3 },
    ],
  },

  tabCategories: {
    enabled: true,
    categories: defaultCategories,
  },

  fonts: {
    family: 'Inter',
    weight: 400,
    color: '',
    size: 14,
    shadow: false,
    letterSpacing: 0,
  },

  accentColor: '#6366f1',

  layout: {
    columns: 3,
    width: 1200,
    spacing: 16,
    alignment: 'center',
  },

  customCSS: '',
  _schemaVersion: SCHEMA_VERSION,
}

let saveTimeout: ReturnType<typeof setTimeout> | null = null
let loadingSettings = false

function debouncedSave(fn: () => Promise<void>) {
  if (saveTimeout) clearTimeout(saveTimeout)
  saveTimeout = setTimeout(() => {
    fn()
    saveTimeout = null
  }, 300)
}

export const useSettingsStore = create<{
  settings: UserSettings
  setSetting: <K extends keyof UserSettings>(key: K, value: UserSettings[K]) => void
  updateNestedSetting: <T extends object>(parentKey: keyof UserSettings, key: keyof T, value: T[keyof T]) => void
  resetSettings: () => void
  loadSettings: () => Promise<void>
  saveSettings: () => Promise<void>
  settingsPanelOpen: boolean
  setSettingsPanelOpen: (open: boolean) => void

  draft: UserSettings | null
  setDraftSetting: <K extends keyof UserSettings>(key: K, value: UserSettings[K]) => void
  updateDraftNestedSetting: <T extends object>(parentKey: keyof UserSettings, key: keyof T, value: T[keyof T]) => void
  commitDraft: () => void
  discardDraft: () => void

  addClock: (clock: WorldClock) => void
  deleteClock: (id: string) => void
  duplicateClock: (clock: WorldClock) => void
  togglePinClock: (id: string) => void
  updateClockFormat: (id: string, format: ClockDisplayFormat) => void
  updateClockStyle: (id: string, style: ClockStyle) => void
  toggleClockSeconds: (id: string) => void
  renameClock: (id: string, label: string) => void
  reorderClocks: (clocks: WorldClock[]) => void

  addCategory: (cat: TabCategory) => void
  deleteCategory: (id: string) => void
  duplicateCategory: (cat: TabCategory) => void
  togglePinCategory: (id: string) => void
  toggleCollapseCategory: (id: string) => void
  renameCategory: (id: string, name: string) => void
  reorderCategories: (categories: TabCategory[]) => void
  addSiteToCategory: (catId: string, site: TabCategorySite) => void
  removeSiteFromCategory: (catId: string, siteId: string) => void
}>((set, get) => ({
  settings: defaultSettings,
  settingsPanelOpen: false,
  draft: null,

  setSettingsPanelOpen: (open) => {
    if (open) {
      const s = get().settings
      set({ settingsPanelOpen: true, draft: structuredClone(s) })
    } else {
      set({ settingsPanelOpen: false, draft: null })
    }
  },

  setDraftSetting: (key, value) => {
    const draft = get().draft
    if (!draft) return
    set({ draft: { ...draft, [key]: value } })
  },

  updateDraftNestedSetting: (parentKey, key, value) => {
    const draft = get().draft
    if (!draft) return
    const parent = draft[parentKey]
    if (typeof parent === 'object' && parent !== null) {
      set({
        draft: {
          ...draft,
          [parentKey]: { ...parent, [key]: value },
        },
      })
    }
  },

  commitDraft: () => {
    const draft = get().draft
    if (!draft) return
    set({ settings: { ...draft, background: { ...draft.background } }, draft: null })
    get().saveSettings()
  },

  discardDraft: () => {
    set({ draft: null })
  },

  setSetting: (key, value) => {
    set({ settings: { ...get().settings, [key]: value } })
    debouncedSave(() => get().saveSettings())
  },

  updateNestedSetting: (parentKey, key, value) => {
    const parent = get().settings[parentKey]
    if (typeof parent === 'object' && parent !== null) {
      set({
        settings: {
          ...get().settings,
          [parentKey]: { ...parent, [key]: value },
        },
      })
      debouncedSave(() => get().saveSettings())
    }
  },

  resetSettings: async () => {
    set({ settings: defaultSettings })
    try {
      const db = await openDB()
      for (const store of ['backgrounds', 'history', 'favourites', LOCAL_STORE]) {
        if (db.objectStoreNames.contains(store)) {
          db.transaction(store, 'readwrite').objectStore(store).clear()
        }
      }
      db.close()
    } catch (_) {}
    get().saveSettings()
  },

  loadSettings: async () => {
    if (loadingSettings) return
    loadingSettings = true
    const load = async (data: any) => {
      if (!data) return
      try {
        const migrated = migrateSettings(data)
        const merged = deepMerge(structuredClone(defaultSettings) as UserSettings, migrated)
        const localFiles = await loadLocalFiles()
        if (localFiles.length > 0) {
          merged.background.localFiles = localFiles
        }
        set({ settings: { ...merged, _schemaVersion: SCHEMA_VERSION } })
      } catch (e) {
        console.error('Settings load error:', e)
      }
    }

    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.sync.get('focusHubSettings', (result) => {
        load(result.focusHubSettings).finally(() => { loadingSettings = false })
      })
    } else {
      try {
        const saved = localStorage.getItem('focusHubSettings')
        if (saved) {
          const parsed = JSON.parse(saved)
          await load(parsed)
        }
      } finally {
        loadingSettings = false
      }
    }
  },

  saveSettings: async () => {
    const { settings } = get()
    const files = settings.background.localFiles
    if (files && files.length > 0) {
      try {
        const db = await openDB()
        const tx = db.transaction(LOCAL_STORE, 'readwrite')
        tx.objectStore(LOCAL_STORE).put({ id: 'localFiles', files })
        tx.oncomplete = () => db.close()
      } catch (err) {
        console.error('Failed to persist local files:', err)
      }
    }

    const { background, ...rest } = settings
    const { localFiles: _, ...bgRest } = background
    const toSave = { ...rest, background: bgRest, _schemaVersion: SCHEMA_VERSION }

    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.sync.set({ focusHubSettings: toSave })
    }
    localStorage.setItem('focusHubSettings', JSON.stringify(toSave))
  },

  addClock: (clock) => {
    const clocks = addItem(get().settings.worldClocks.clocks, clock)
    set({ settings: { ...get().settings, worldClocks: { ...get().settings.worldClocks, clocks } } })
    get().saveSettings()
  },

  deleteClock: (id) => {
    const clocks = deleteItem(get().settings.worldClocks.clocks, id)
    set({ settings: { ...get().settings, worldClocks: { ...get().settings.worldClocks, clocks } } })
    get().saveSettings()
  },

  duplicateClock: (clock) => {
    const clocks = duplicateItem(get().settings.worldClocks.clocks, clock)
    set({ settings: { ...get().settings, worldClocks: { ...get().settings.worldClocks, clocks } } })
    get().saveSettings()
  },

  togglePinClock: (id) => {
    const clocks = toggleItem(get().settings.worldClocks.clocks, id, 'pinned')
    set({ settings: { ...get().settings, worldClocks: { ...get().settings.worldClocks, clocks } } })
    get().saveSettings()
  },

  updateClockFormat: (id, format) => {
    const clocks = updateItem(get().settings.worldClocks.clocks, id, { format })
    set({ settings: { ...get().settings, worldClocks: { ...get().settings.worldClocks, clocks } } })
    get().saveSettings()
  },

  updateClockStyle: (id, clockStyle) => {
    const clocks = updateItem(get().settings.worldClocks.clocks, id, { clockStyle })
    set({ settings: { ...get().settings, worldClocks: { ...get().settings.worldClocks, clocks } } })
    get().saveSettings()
  },

  toggleClockSeconds: (id) => {
    const clocks = updateItem(get().settings.worldClocks.clocks, id, { showSeconds: !get().settings.worldClocks.clocks.find((c) => c.id === id)?.showSeconds })
    set({ settings: { ...get().settings, worldClocks: { ...get().settings.worldClocks, clocks } } })
    get().saveSettings()
  },

  renameClock: (id, label) => {
    const clocks = updateItem(get().settings.worldClocks.clocks, id, { label })
    set({ settings: { ...get().settings, worldClocks: { ...get().settings.worldClocks, clocks } } })
    get().saveSettings()
  },

  reorderClocks: (clocks) => {
    set({ settings: { ...get().settings, worldClocks: { ...get().settings.worldClocks, clocks } } })
    get().saveSettings()
  },

  addCategory: (cat) => {
    const categories = addItem(get().settings.tabCategories.categories, cat)
    set({ settings: { ...get().settings, tabCategories: { ...get().settings.tabCategories, categories } } })
    get().saveSettings()
  },

  deleteCategory: (id) => {
    const categories = deleteItem(get().settings.tabCategories.categories, id)
    set({ settings: { ...get().settings, tabCategories: { ...get().settings.tabCategories, categories } } })
    get().saveSettings()
  },

  duplicateCategory: (cat) => {
    const categories = duplicateItem(get().settings.tabCategories.categories, cat)
    set({ settings: { ...get().settings, tabCategories: { ...get().settings.tabCategories, categories } } })
    get().saveSettings()
  },

  togglePinCategory: (id) => {
    const categories = toggleItem(get().settings.tabCategories.categories, id, 'pinned')
    set({ settings: { ...get().settings, tabCategories: { ...get().settings.tabCategories, categories } } })
    get().saveSettings()
  },

  toggleCollapseCategory: (id) => {
    const categories = toggleItem(get().settings.tabCategories.categories, id, 'collapsed')
    set({ settings: { ...get().settings, tabCategories: { ...get().settings.tabCategories, categories } } })
    get().saveSettings()
  },

  renameCategory: (id, name) => {
    const categories = updateItem(get().settings.tabCategories.categories, id, { name })
    set({ settings: { ...get().settings, tabCategories: { ...get().settings.tabCategories, categories } } })
    get().saveSettings()
  },

  reorderCategories: (categories) => {
    set({ settings: { ...get().settings, tabCategories: { ...get().settings.tabCategories, categories } } })
    get().saveSettings()
  },

  addSiteToCategory: (catId, site) => {
    const categories = get().settings.tabCategories.categories.map((c) =>
      c.id === catId ? { ...c, sites: [...c.sites, site] } : c
    )
    set({ settings: { ...get().settings, tabCategories: { ...get().settings.tabCategories, categories } } })
    get().saveSettings()
  },

  removeSiteFromCategory: (catId, siteId) => {
    const categories = get().settings.tabCategories.categories.map((c) =>
      c.id === catId ? { ...c, sites: c.sites.filter((s) => s.id !== siteId) } : c
    )
    set({ settings: { ...get().settings, tabCategories: { ...get().settings.tabCategories, categories } } })
    get().saveSettings()
  },
}))
