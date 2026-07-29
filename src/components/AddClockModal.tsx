import { useState, useEffect, useRef } from 'react'
import { Search, X, MapPin } from 'lucide-react'
import { cities, searchCities, type CityEntry } from '../utils/cities'
import type { WorldClock } from '../types'
import { v4 } from '../utils/id'

interface AddClockModalProps {
  open: boolean
  onClose: () => void
  onAdd: (clock: WorldClock) => void
}

export function AddClockModal({ open, onClose, onAdd }: AddClockModalProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<CityEntry[]>([])
  const [selectedIdx, setSelectedIdx] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setQuery('')
      setResults(cities.slice(0, 10))
      setSelectedIdx(-1)
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open])

  useEffect(() => {
    setResults(searchCities(query))
    setSelectedIdx(-1)
  }, [query])

  const handleSelect = (city: CityEntry) => {
    const exists = results.some((r) => r.timezone === city.timezone && r.city === city.city)
    if (!exists) return

    onAdd({
      id: v4(),
      label: city.city,
      timezone: city.timezone,
      format: '12h',
      showSeconds: true,
      clockStyle: 'both',
      pinned: false,
      order: 0,
    })
    onClose()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIdx((prev) => Math.min(prev + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIdx((prev) => Math.max(prev - 1, 0))
    } else if (e.key === 'Enter' && selectedIdx >= 0) {
      handleSelect(results[selectedIdx])
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  if (!open) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-[999]" onClick={onClose} />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-[1000] glass-panel rounded-card overflow-hidden animate-fade-in">
        <div className="flex items-center justify-between p-4 border-b border-[var(--border)]">
          <h3 className="text-sm font-semibold text-[var(--fg)]">Add World Clock</h3>
          <button onClick={onClose} className="p-1 rounded text-[var(--muted)] hover:bg-[var(--surface-raised)] cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4">
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--subtle)]" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search cities worldwide..."
              className="input-field pl-9"
            />
          </div>

          <div className="max-h-64 overflow-y-auto space-y-0.5">
            {results.length === 0 ? (
              <p className="text-sm text-[var(--subtle)] text-center py-8">No cities found</p>
            ) : (
              results.map((city, idx) => (
                <button
                  key={`${city.timezone}-${city.city}`}
                  onClick={() => handleSelect(city)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-left transition-all cursor-pointer ${
                    idx === selectedIdx
                      ? 'bg-[var(--surface-raised)]'
                      : 'hover:bg-[var(--surface-overlay)]'
                  }`}
                >
                  <MapPin className="w-4 h-4 shrink-0 text-[var(--subtle)]" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-[var(--fg)] truncate">{city.label}</div>
                    <div className="text-[11px] text-[var(--subtle)]">{city.timezone}</div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  )
}
