import { useState, useEffect, useCallback, useRef } from 'react'
import type { BackgroundType, BackgroundProvider, VideoProvider, BackgroundFrequency, SolidStyle, TextureType, LocalFile, LocalFileMode } from '../types'
import { backgroundManager } from '../services/backgroundManager'
import { fetchBackground, fetchVideoBackground } from '../services/bridge'
import { backgroundCache } from '../services/backgroundCache'
import { backgroundPreloader } from '../services/backgroundPreloader'

interface UseBackgroundOptions {
  type: BackgroundType
  provider: BackgroundProvider
  videoProvider: VideoProvider
  keyword: string
  frequency: BackgroundFrequency
  brightness: number
  blur: number
  fadeInTime: number
  solidStyle: SolidStyle
  solidColor: string
  solidSecondary: string
  textureOverlay: TextureType
  muteVideo: boolean
  volume: number
  loop: boolean
  playbackSpeed: number
  urlInput: string
  localFiles: LocalFile[]
  localFileMode: LocalFileMode
  preloadNext: boolean
}

export function useBackground(options: UseBackgroundOptions) {
  const [imageUrl, setImageUrl] = useState('')
  const [videoUrl, setVideoUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isFavourite, setIsFavourite] = useState(false)
  const [currentMedia, setCurrentMedia] = useState<Awaited<ReturnType<typeof fetchBackground>> | null>(null)
  const [localIndex, setLocalIndex] = useState(0)
  const prevKeyRef = useRef('')

  const getLocalFile = useCallback((files: LocalFile[] | undefined, mode: LocalFileMode, currentIdx: number): { file: LocalFile; nextIndex: number } | null => {
    if (!files || files.length === 0) return null
    let idx: number
    switch (mode) {
      case 'random':
        idx = Math.floor(Math.random() * files.length)
        break
      case 'sequential':
        idx = (currentIdx + 1) % files.length
        break
      case 'single':
        idx = 0
        break
      default:
        idx = 0
    }
    return { file: files[idx], nextIndex: idx }
  }, [])

  const fetchBg = useCallback(async () => {
    const { type, provider, videoProvider, keyword, localFiles, localFileMode } = options

    if (type === 'solid') {
      setImageUrl('')
      setVideoUrl('')
      setLoading(false)
      setError(null)
      return
    }

    if (type === 'urls' && options.urlInput) {
      setImageUrl(options.urlInput)
      setVideoUrl('')
      setLoading(false)
      return
    }

    if (type === 'local') {
      const result = getLocalFile(localFiles, localFileMode, localIndex)
      if (result) {
        setLocalIndex(result.nextIndex)
        if (result.file.type === 'video') {
          setVideoUrl(result.file.data)
          setImageUrl('')
        } else {
          setImageUrl(result.file.data)
          setVideoUrl('')
        }
        setCurrentMedia({
          url: result.file.data,
          type: result.file.type,
          provider: 'local',
          id: result.file.id,
        })
      }
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      if (type === 'videos') {
        const result = await fetchVideoBackground(videoProvider, keyword || 'nature')
        setVideoUrl(result.url)
        setImageUrl('')
        setCurrentMedia(result)
        await backgroundCache.set(result)
        await backgroundCache.addToHistory(result)
        const fav = await backgroundCache.isFavourite(result.id)
        setIsFavourite(fav)
        localStorage.setItem('bgUrl', JSON.stringify({ url: result.url, isVideo: true }))
        if (options.preloadNext) backgroundPreloader.preloadNext(type, provider, videoProvider, keyword, 2)
      } else if (type === 'images') {
        const result = await fetchBackground(provider, keyword || 'nature')
        setImageUrl(result.url)
        setVideoUrl('')
        setCurrentMedia(result)
        await backgroundCache.set(result)
        await backgroundCache.addToHistory(result)
        const fav = await backgroundCache.isFavourite(result.id)
        setIsFavourite(fav)
        localStorage.setItem('bgUrl', JSON.stringify({ url: result.url, isVideo: false }))
        if (options.preloadNext) backgroundPreloader.preloadNext(type, provider, videoProvider, keyword, 2)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Fetch failed')
    } finally {
      setLoading(false)
    }
  }, [options.type, options.provider, options.videoProvider, options.keyword, options.frequency, options.urlInput, options.localFiles, options.localFileMode, options.preloadNext, localIndex, getLocalFile])

  useEffect(() => {
    const key = `${options.type}-${options.provider}-${options.keyword}-${options.localFileMode}-${(options.localFiles || []).length}`
    if (key !== prevKeyRef.current) {
      prevKeyRef.current = key
      fetchBg()
    }
  }, [options.type, options.provider, options.keyword, options.frequency, options.localFileMode, options.localFiles?.length])

  useEffect(() => {
    if (options.type === 'images' || options.type === 'videos') {
      backgroundManager.startAutoRefresh(options.frequency, options.type, options.provider, options.videoProvider, options.keyword)
    }
    return () => backgroundManager.stopAutoRefresh()
  }, [options.type, options.provider, options.videoProvider, options.keyword, options.frequency])

  const refresh = useCallback(async () => {
    const { type, provider, videoProvider, keyword, localFiles, localFileMode } = options
    setLoading(true)
    try {
      if (type === 'local') {
        const result = getLocalFile(localFiles, localFileMode, localIndex)
        if (result) {
          setLocalIndex(result.nextIndex)
          if (result.file.type === 'video') {
            setVideoUrl(result.file.data)
            setImageUrl('')
          } else {
            setImageUrl(result.file.data)
            setVideoUrl('')
          }
          setCurrentMedia({
            url: result.file.data,
            type: result.file.type,
            provider: 'local',
            id: result.file.id,
          })
        }
      } else if (type === 'videos') {
        const result = await fetchVideoBackground(videoProvider, keyword || 'nature')
        setVideoUrl(result.url)
        setCurrentMedia(result)
      } else if (type === 'images') {
        const result = await fetchBackground(provider, keyword || 'nature')
        setImageUrl(result.url)
        setCurrentMedia(result)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed')
    } finally {
      setLoading(false)
    }
  }, [options, localIndex, getLocalFile])

  const prev = useCallback(async () => {
    backgroundManager.prev()
    const state = backgroundManager.getState()
    if (state.current) {
      setCurrentMedia(state.current)
      if (state.current.type === 'video') {
        setVideoUrl(state.current.url)
        setImageUrl('')
      } else {
        setImageUrl(state.current.url)
        setVideoUrl('')
      }
      setIsFavourite(state.isFavourite)
    }
  }, [])

  const next = useCallback(async () => {
    const { type, provider, videoProvider, keyword, localFiles, localFileMode, preloadNext } = options
    if (type === 'local') {
      const result = getLocalFile(localFiles, localFileMode, localIndex)
      if (result) {
        setLocalIndex(result.nextIndex)
        if (result.file.type === 'video') {
          setVideoUrl(result.file.data)
          setImageUrl('')
        } else {
          setImageUrl(result.file.data)
          setVideoUrl('')
        }
        setCurrentMedia({
          url: result.file.data,
          type: result.file.type,
          provider: 'local',
          id: result.file.id,
        })
      }
    } else {
      const preloaded = backgroundPreloader.pop()
      if (preloaded) {
        if (preloaded.type === 'video') {
          setVideoUrl(preloaded.url)
          setImageUrl('')
        } else {
          setImageUrl(preloaded.url)
          setVideoUrl('')
        }
        setCurrentMedia(preloaded)
        if (preloadNext) backgroundPreloader.preloadNext(type, provider, videoProvider, keyword, 2)
      } else {
        await backgroundManager.next(type, provider, videoProvider, keyword)
        const state = backgroundManager.getState()
        if (state.current) {
          setCurrentMedia(state.current)
          if (state.current.type === 'video') {
            setVideoUrl(state.current.url)
            setImageUrl('')
          } else {
            setImageUrl(state.current.url)
            setVideoUrl('')
          }
          setIsFavourite(state.isFavourite)
        }
      }
    }
  }, [options, localIndex, getLocalFile])

  const toggleFavourite = useCallback(async () => {
    const isFav = await backgroundManager.toggleFavourite()
    setIsFavourite(isFav)
  }, [])

  const download = useCallback(() => {
    const url = imageUrl || videoUrl
    if (!url) return
    const a = document.createElement('a')
    a.href = url
    a.download = 'wallpaper'
    a.click()
  }, [imageUrl, videoUrl])

  return {
    imageUrl,
    videoUrl,
    loading,
    error,
    isFavourite,
    currentMedia,
    refresh,
    prev,
    next,
    toggleFavourite,
    download,
    backgroundStyle: {
      filter: `brightness(${options.brightness}%) blur(${options.blur}px)`,
    },
  }
}
