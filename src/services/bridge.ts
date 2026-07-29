import type { MediaResult, BackgroundProvider, VideoProvider } from '../types'

function sendMessage<T>(msg: { method: string; params: any }, timeoutMs = 5000): Promise<T> {
  return new Promise((resolve, reject) => {
    if (typeof chrome !== 'undefined' && chrome.runtime?.id) {
      const timeout = setTimeout(() => reject(new Error('Bridge timeout')), timeoutMs)
      chrome.runtime.sendMessage(msg, (response) => {
        clearTimeout(timeout)
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message))
        } else if (response?.error) {
          reject(new Error(response.error))
        } else {
          resolve(response as T)
        }
      })
    } else {
      reject(new Error('Not in extension context'))
    }
  })
}

export async function fetchBackground(provider: BackgroundProvider, keyword: string): Promise<MediaResult> {
  if (typeof chrome !== 'undefined' && chrome.runtime?.id) {
    return await sendMessage({ method: 'fetchBackground', params: { provider, keyword } })
  }
  const mod = await import('./providers')
  return mod.fetchBackground(provider, keyword)
}

export async function fetchVideoBackground(provider: VideoProvider, keyword: string): Promise<MediaResult> {
  if (typeof chrome !== 'undefined' && chrome.runtime?.id) {
    return await sendMessage({ method: 'fetchVideoBackground', params: { provider, keyword } })
  }
  const mod = await import('./providers')
  return mod.fetchVideoBackground(provider, keyword)
}
