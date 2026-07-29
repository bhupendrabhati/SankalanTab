import { fetchBackground, fetchVideoBackground } from '../services/providers'

type Handler = (params: any) => Promise<any>

const handlers: Record<string, Handler> = {
  fetchBackground: (params) => fetchBackground(params.provider, params.keyword),
  fetchVideoBackground: (params) => fetchVideoBackground(params.provider, params.keyword),
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  const handler = handlers[message.method]
  if (!handler) {
    sendResponse({ error: `Unknown method: ${message.method}` })
    return false
  }
  handler(message.params)
    .then((result) => sendResponse(result))
    .catch((err: Error) => sendResponse({ error: err.message }))
  return true
})

console.log('SankalanTab background service worker loaded')
