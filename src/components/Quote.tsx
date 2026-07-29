import { memo, useState, useCallback } from 'react'
import { RefreshCw } from 'lucide-react'
import type { QuoteCategory } from '../types'
import { getRandomQuote } from '../utils'

interface QuoteProps {
  enabled: boolean
  category: QuoteCategory
}

export const Quote = memo(function Quote({ enabled, category }: QuoteProps) {
  const [quote, setQuote] = useState(() => getRandomQuote(category))

  if (!enabled) return null

  const handleRefresh = useCallback(() => {
    setQuote(getRandomQuote(category))
  }, [category])

  return (
    <div className="mb-10 animate-fade-in">
      <div
        className="text-center p-8 rounded-[20px] relative glass-card"
      >
        <div
          className="text-[60px] leading-none mb-[-20px]"
          style={{ color: 'var(--fg)', fontFamily: 'Georgia, serif' }}
        >
          &ldquo;
        </div>
        <div className="text-lg font-medium italic leading-relaxed text-[var(--fg)] mb-4">
          {quote.text}
        </div>
        <div className="text-sm text-[var(--subtle)]">&mdash; {quote.author}</div>
        <button
          onClick={handleRefresh}
          className="absolute top-4 right-4 p-2 rounded-[8px] text-[var(--muted)] cursor-pointer transition-all duration-200 hover:text-[var(--fg)] hover:bg-[var(--surface-raised)] hover:rotate-180"
          style={{ background: 'rgba(255,255,255,0.1)' }}
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
})
