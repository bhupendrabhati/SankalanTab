import { useState } from 'react'
import { Search } from 'lucide-react'
import type { SearchEngine } from '../types'
import { getSearchUrl } from '../utils'

interface SearchBarProps {
  engine: SearchEngine
}

export function SearchBar({ engine }: SearchBarProps) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      const a = document.createElement('a')
      a.href = getSearchUrl(engine, query.trim())
      a.target = '_blank'
      a.rel = 'noopener noreferrer'
      a.click()
      setQuery('')
    }
  }

  return (
    <div className="max-w-[600px] mx-auto mb-10 animate-slide-up">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search with ${engine.charAt(0).toUpperCase() + engine.slice(1)}...`}
          className="w-full py-4 pr-14 pl-6 rounded-[50px] text-base text-[var(--fg)] outline-none transition-all duration-300"
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'rgba(129, 140, 248, 0.5)'
            e.target.style.boxShadow = '0 0 20px rgba(129, 140, 248, 0.2)'
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(255,255,255,0.1)'
            e.target.style.boxShadow = 'none'
          }}
        />
        <button
          type="submit"
          className="visionos-btn-icon w-11 h-11 absolute right-2 top-1/2 -translate-y-1/2"
          aria-label="Search"
        >
          <Search className="w-5 h-5" />
        </button>
      </form>
    </div>
  )
}
