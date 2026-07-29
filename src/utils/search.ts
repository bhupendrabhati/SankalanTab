import type { SearchEngine } from '../types'

const searchUrls: Record<SearchEngine, string> = {
  google: 'https://www.google.com/search?q=',
  bing: 'https://www.bing.com/search?q=',
  duckduckgo: 'https://duckduckgo.com/?q=',
  brave: 'https://search.brave.com/search?q=',
  kagi: 'https://kagi.com/search?q=',
  perplexity: 'https://www.perplexity.ai/search?q=',
}

export function getSearchUrl(engine: SearchEngine, query: string): string {
  return `${searchUrls[engine]}${encodeURIComponent(query)}`
}
