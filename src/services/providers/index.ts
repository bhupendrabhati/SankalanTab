import type { MediaResult, BackgroundProvider, VideoProvider } from '../../types'
import { unsplashProvider } from './unsplash'
import { pexelsProvider } from './pexels'
import { pixabayProvider } from './pixabay'
import { bingProvider } from './bing'
import { nasaProvider } from './nasa'
import { wallhavenProvider } from './wallhaven'
import { pixabayVideoProvider } from './pixabayVideos'
import { pexelsVideoProvider } from './pexelsVideos'
import { coverrProvider } from './coverr'
import { mixkitProvider } from './mixkit'
import { videvoProvider } from './videvo'
import type { ProviderInterface } from './types'

const imageProviders: Record<string, ProviderInterface> = {
  unsplash: unsplashProvider,
  pexels: pexelsProvider,
  pixabay: pixabayProvider,
  'bing-daily': bingProvider,
  'nasa-apod': nasaProvider,
  wallhaven: wallhavenProvider,
}

const videoProviders: Record<string, ProviderInterface> = {
  'pixabay-videos': pixabayVideoProvider,
  'pexels-videos': pexelsVideoProvider,
  coverr: coverrProvider,
  mixkit: mixkitProvider,
  videvo: videvoProvider,
}

export function getImageProvider(name: BackgroundProvider): ProviderInterface {
  const p = imageProviders[name]
  if (!p) return imageProviders['unsplash']
  return p
}

export function getVideoProvider(name: VideoProvider): ProviderInterface {
  const p = videoProviders[name]
  if (!p) return videoProviders['coverr']
  return p
}

export async function fetchBackground(
  providerName: BackgroundProvider,
  keyword: string
): Promise<MediaResult> {
  const provider = getImageProvider(providerName)
  const results = await provider.search(keyword, 20)
  return results[Math.floor(Math.random() * results.length)]
}

export async function fetchVideoBackground(
  providerName: VideoProvider,
  keyword: string
): Promise<MediaResult> {
  const provider = getVideoProvider(providerName)
  const results = await provider.search(keyword, 20)
  return results[Math.floor(Math.random() * results.length)]
}

export async function searchBackgrounds(
  providerName: BackgroundProvider,
  keyword: string,
  count = 20
): Promise<MediaResult[]> {
  const provider = getImageProvider(providerName)
  return provider.search(keyword, count)
}

export async function searchVideoBackgrounds(
  providerName: VideoProvider,
  keyword: string,
  count = 20
): Promise<MediaResult[]> {
  const provider = getVideoProvider(providerName)
  return provider.search(keyword, count)
}

export type { ProviderInterface } from './types'
