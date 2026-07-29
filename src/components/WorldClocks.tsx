import { Clock, Pin, PinOff, Trash2, GripVertical, Copy, Pencil } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { WorldClock, ClockDisplayFormat, ClockStyle } from '../types'
import { AnalogClock } from './AnalogClock'

interface WorldClocksProps {
  enabled: boolean
  clocks: WorldClock[]
  onAdd: () => void
  onDelete: (id: string) => void
  onDuplicate: (clock: WorldClock) => void
  onTogglePin: (id: string) => void
  onUpdateFormat: (id: string, format: ClockDisplayFormat) => void
  onUpdateStyle: (id: string, style: ClockStyle) => void
  onToggleSeconds: (id: string) => void
  onRename: (id: string, label: string) => void
  onReorder: (clocks: WorldClock[]) => void
}

function getTZOffset(timezone: string): string {
  try {
    const now = new Date()
    const tz = now.toLocaleString('en-US', { timeZone: timezone, timeZoneName: 'shortOffset' })
    const parts = tz.split(' ')
    return parts[parts.length - 1] || ''
  } catch { return '' }
}

function formatClockTime(date: Date, format: ClockDisplayFormat, showSeconds: boolean, timezone: string) {
  const opts: Intl.DateTimeFormatOptions = {
    hour: '2-digit',
    minute: '2-digit',
    ...(showSeconds && { second: '2-digit' }),
    hour12: format === '12h',
    timeZone: timezone,
  }
  return date.toLocaleTimeString('en-US', opts)
}

function formatClockDate(date: Date, timezone: string) {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: timezone,
  })
}

export function WorldClocks({
  enabled,
  clocks,
  onAdd,
  onDelete,
  onDuplicate,
  onTogglePin,
  onUpdateFormat,
  onUpdateStyle,
  onToggleSeconds,
  onRename,
  onReorder,
}: WorldClocksProps) {
  const [now, setNow] = useState(new Date())
  const [dragIdx, setDragIdx] = useState<number | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [localOrder, setLocalOrder] = useState<string[] | null>(null)

  useEffect(() => {
    if (!enabled || clocks.length === 0) return
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [enabled, clocks.length])

  if (!enabled || clocks.length === 0) return null

  const sorted = [...clocks].sort((a, b) => a.order - b.order)
  const displayList = localOrder
    ? localOrder.map(id => sorted.find(c => c.id === id)!).filter(Boolean)
    : sorted

  const handleDragStart = (idx: number) => setDragIdx(idx)

  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault()
    if (dragIdx === null || dragIdx === idx) return
    const current = displayList
    const reordered = [...current]
    const [moved] = reordered.splice(dragIdx, 1)
    reordered.splice(idx, 0, moved)
    setLocalOrder(reordered.map(c => c.id))
    setDragIdx(idx)
  }

  const handleDrop = () => {
    if (localOrder) {
      const reordered = localOrder.map((id, i) => ({ ...sorted.find(c => c.id === id)!, order: i }))
      onReorder(reordered)
      setLocalOrder(null)
    }
    setDragIdx(null)
  }

  const handleDragEnd = () => {
    setLocalOrder(null)
    setDragIdx(null)
  }

  return (
    <div className="mb-10 animate-fade-in">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-sm font-semibold flex items-center gap-2 text-[var(--muted)] uppercase tracking-wider">
          <Clock className="w-4 h-4" />
          World Clocks
        </h2>
        <button onClick={onAdd} className="visionos-btn px-4 py-1.5 text-xs">
          + Add
        </button>
      </div>
      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {displayList.map((clock, idx) => {
          const tz = getTZOffset(clock.timezone)
          const timeStr = formatClockTime(now, clock.format, clock.showSeconds, clock.timezone)
          const dateStr = formatClockDate(now, clock.timezone)
          const hours = parseInt(now.toLocaleString('en-US', { timeZone: clock.timezone, hour: '2-digit', hour12: false }))
          const minutes = now.toLocaleString('en-US', { timeZone: clock.timezone, minute: '2-digit' })
          const seconds = now.toLocaleString('en-US', { timeZone: clock.timezone, second: '2-digit' })

          return (
            <div
              key={clock.id}
              draggable
              onDragStart={() => handleDragStart(idx)}
              onDragOver={(e) => handleDragOver(e, idx)}
              onDrop={handleDrop}
              onDragEnd={handleDragEnd}
              className={`glass-card p-4 text-center relative group ${dragIdx === idx ? 'opacity-50' : ''}`}
            >
              <div className="absolute top-1 left-1 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity text-[var(--subtle)]">
                <GripVertical className="w-3.5 h-3.5" />
              </div>
              <div className="absolute top-1 right-1 flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => onTogglePin(clock.id)} className="p-1 rounded text-[var(--subtle)] hover:text-[var(--fg)] cursor-pointer">
                  {clock.pinned ? <PinOff className="w-3 h-3" /> : <Pin className="w-3 h-3" />}
                </button>
                <button onClick={() => { setEditingId(clock.id); setEditName(clock.label) }} className="p-1 rounded text-[var(--subtle)] hover:text-[var(--fg)] cursor-pointer">
                  <Pencil className="w-3 h-3" />
                </button>
                <button onClick={() => onDuplicate(clock)} className="p-1 rounded text-[var(--subtle)] hover:text-[var(--fg)] cursor-pointer">
                  <Copy className="w-3 h-3" />
                </button>
                <button onClick={() => onDelete(clock.id)} className="p-1 rounded text-[var(--subtle)] hover:text-[var(--danger)] cursor-pointer">
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>

              <div className="text-[10px] uppercase tracking-wider text-[var(--muted)] mb-2 font-medium">
                {editingId === clock.id ? (
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onBlur={() => { onRename(clock.id, editName); setEditingId(null) }}
                    onKeyDown={(e) => { if (e.key === 'Enter') { onRename(clock.id, editName); setEditingId(null) } }}
                    className="input-field text-center text-xs py-0.5"
                    autoFocus
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : (
                  <span onDoubleClick={() => { setEditingId(clock.id); setEditName(clock.label) }} className="truncate block">{clock.label}</span>
                )}
              </div>

              {(clock.clockStyle === 'analog' || clock.clockStyle === 'both') && (
                <AnalogClock size={72} hours={hours} minutes={parseInt(minutes)} seconds={parseInt(seconds)} />
              )}

              {(clock.clockStyle === 'digital' || clock.clockStyle === 'both') && (
                <div className={`text-xl font-bold text-[var(--fg)] tabular-nums ${clock.clockStyle === 'both' ? 'mt-1' : 'mt-3'}`}>
                  {timeStr}
                </div>
              )}

              <div className="text-[10px] text-[var(--subtle)] mt-1">{dateStr}</div>
              <div className="text-[10px] text-[var(--subtle)] font-medium mt-0.5">GMT {tz}</div>

              {/* Quick controls */}
              <div className="flex justify-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => onUpdateFormat(clock.id, clock.format === '12h' ? '24h' : '12h')}
                  className="text-[9px] px-1.5 py-0.5 rounded bg-[var(--surface-overlay)] text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                >
                  {clock.format === '12h' ? '24h' : '12h'}
                </button>
                <button
                  onClick={() => onToggleSeconds(clock.id)}
                  className={`text-[9px] px-1.5 py-0.5 rounded bg-[var(--surface-overlay)] cursor-pointer ${clock.showSeconds ? 'text-[var(--fg)]' : 'text-[var(--muted)] hover:text-[var(--fg)]'}`}
                >
                  SS
                </button>
                <button
                  onClick={() => {
                    const next: ClockStyle = clock.clockStyle === 'analog' ? 'digital' : clock.clockStyle === 'digital' ? 'both' : 'analog'
                    onUpdateStyle(clock.id, next)
                  }}
                  className="text-[9px] px-1.5 py-0.5 rounded bg-[var(--surface-overlay)] text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                >
                  {clock.clockStyle === 'analog' ? 'Dig' : clock.clockStyle === 'digital' ? 'Ana' : 'A/D'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
