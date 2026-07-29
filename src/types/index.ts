export type TabAppearance = 'new-tab' | 'dashboard' | 'minimal' | 'developer'
export type ThemeMode = 'system' | 'night' | 'enabled' | 'disabled'
export type BackgroundType = 'images' | 'videos' | 'local' | 'urls' | 'solid'
export type BackgroundProvider =
  | 'unsplash' | 'pexels' | 'pixabay' | 'wallhaven'
  | 'bing-daily' | 'nasa-apod' | 'google-earth'
  | 'national-geographic' | 'reddit' | 'wikimedia'
  | 'bonjourr' | 'local-collection'
  | 'custom'
export type VideoProvider =
  | 'pixabay-videos' | 'pexels-videos' | 'coverr' | 'mixkit' | 'videvo' | 'local-videos'
export type BackgroundFrequency = 'every-tab' | 'every-5m' | 'every-15m' | 'every-hour' | 'every-day' | 'weekly' | 'manual' | 'never'
export type SolidStyle = 'single' | 'gradient' | 'animated' | 'glass' | 'aurora' | 'mesh'
export type TextureType = 'none' | 'noise' | 'paper' | 'dots' | 'grid' | 'fabric' | 'glass' | 'carbon' | 'cyber-grid' | 'particles'
export type LocalFileMode = 'random' | 'sequential' | 'single'

export interface MediaResult {
  url: string
  thumbnail?: string
  title?: string
  author?: string
  authorUrl?: string
  sourceUrl?: string
  width?: number
  height?: number
  type: 'image' | 'video'
  provider: string
  id: string
}

export interface BackgroundState {
  current: MediaResult | null
  history: MediaResult[]
  favourites: MediaResult[]
  loading: boolean
  error: string | null
  index: number
}
export type TimeFormat = '12h' | '24h'
export type TemperatureUnit = 'celsius' | 'fahrenheit'
export type SearchEngine = 'google' | 'bing' | 'duckduckgo' | 'brave' | 'kagi' | 'perplexity'
export type AIProvider = 'openai' | 'claude' | 'gemini' | 'groq' | 'openrouter' | 'deepseek' | 'mistral'
export type WeatherProvider = 'openweather' | 'accuweather' | 'weatherapi' | 'tomorrow'
export type QuoteCategory = 'classic' | 'programming' | 'motivation' | 'business' | 'ai' | 'cloud' | 'devops' | 'bhagavad-gita'
export type QuoteFrequency = 'hourly' | 'daily'
export type GreetingMode = 'auto' | 'morning' | 'afternoon' | 'evening' | 'night'
export type LinkSize = 'small' | 'medium' | 'large'
export type ClockStyle = 'analog' | 'digital' | 'both'
export type ClockDisplayFormat = '12h' | '24h'

export interface WorldClock {
  id: string
  label: string
  timezone: string
  format: ClockDisplayFormat
  showSeconds: boolean
  clockStyle: ClockStyle
  pinned: boolean
  order: number
}

export interface TabCategorySite {
  id: string
  name: string
  url: string
  pinned: boolean
}

export interface TabCategory {
  id: string
  name: string
  icon: string
  accentColor: string
  bgColor: string
  sites: TabCategorySite[]
  pinned: boolean
  collapsed: boolean
  order: number
}

export interface QuickLink {
  id: string
  title: string
  url: string
  icon: string
}

export interface QuickLinkGroup {
  id: string
  name: string
  links: QuickLink[]
}

export interface LocalFile {
  id: string
  name: string
  data: string
  type: 'image' | 'video'
  size: number
  addedAt: number
}

export interface Note {
  id: string
  content: string
  createdAt: number
  updatedAt: number
}

export interface TabGroup {
  id: string
  name: string
  icon: string
  color: string
  tabs: { name: string; url: string }[]
}

export interface PomodoroState {
  isRunning: boolean
  mode: 'work' | 'break' | 'long-break'
  timeRemaining: number
  sessionsCompleted: number
  totalSessions: number
}

export interface UserSettings {
  appearance: TabAppearance
  theme: ThemeMode
  language: string
  hideSettingsIcon: boolean

  background: {
    type: BackgroundType
    provider: BackgroundProvider
    videoProvider: VideoProvider
    customProvider: string
    keyword: string
    frequency: BackgroundFrequency
    blur: number
    brightness: number
    fadeInTime: number
    muteVideos: boolean
    textureOverlay: TextureType
    solidStyle: SolidStyle
    solidColor: string
    solidSecondary: string
    localFileMode: LocalFileMode
    localFiles: LocalFile[]
    urlInput: string
    volume: number
    playbackSpeed: number
    loop: boolean
    preloadNext: boolean
  }

  time: {
    enabled: boolean
    format: TimeFormat
    showSeconds: boolean
    clockStyle: ClockStyle
    clockSize: number
    timezone: string
    dateFormat: string
  }

  weather: {
    enabled: boolean
    provider: WeatherProvider
    unit: TemperatureUnit
    showForecast: boolean
    showHumidity: boolean
    showWind: boolean
    showRain: boolean
    apiKey: string
    locations: string[]
  }

  greeting: {
    enabled: boolean
    mode: GreetingMode
    customName: string
    animation: boolean
    size: number
  }

  search: {
    engine: SearchEngine
    aiProvider: AIProvider
    aiApiKey: string
  }

  quickLinks: {
    enabled: boolean
    groups: QuickLinkGroup[]
    showGroups: boolean
    openInNewTab: boolean
    iconRadius: number
    linksPerRow: number
    linkSize: LinkSize
    glassStyle: boolean
  }

  notes: {
    enabled: boolean
    sync: boolean
  }

  quotes: {
    enabled: boolean
    category: QuoteCategory
    frequency: QuoteFrequency
  }

  pomodoro: {
    enabled: boolean
    workDuration: number
    breakDuration: number
    longBreakDuration: number
    sessionsBeforeLongBreak: number
    alarmSound: string
    alarmVolume: number
  }

  worldClocks: {
    enabled: boolean
    clocks: WorldClock[]
  }

  tabCategories: {
    enabled: boolean
    categories: TabCategory[]
  }

  fonts: {
    family: string
    weight: number
    color: string
    size: number
    shadow: boolean
    letterSpacing: number
  }

  layout: {
    columns: number
    width: number
    spacing: number
    alignment: 'left' | 'center' | 'right'
  }

  accentColor: string

  customCSS: string
  _schemaVersion?: number
}

export type SettingsKey = keyof UserSettings
