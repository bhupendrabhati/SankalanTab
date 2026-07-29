import { memo } from 'react'
import { useTime } from '../hooks/useTime'
import type { TimeFormat } from '../types'

interface ClockProps {
  enabled: boolean
  format: TimeFormat
  showSeconds: boolean
  clockSize: number
}

export const Clock = memo(function Clock({ enabled, format, showSeconds, clockSize }: ClockProps) {
  const { time, date } = useTime(format, showSeconds, 'weekday, month day, year', enabled)

  if (!enabled) return null

  return (
    <div className="text-center mb-6 animate-slide-up">
      <div
        className="font-bold text-[var(--fg)] leading-none mb-2 tabular-nums"
        style={{ fontSize: `${clockSize}px` }}
      >
        {time}
      </div>
      <div className="text-sm text-[var(--muted)]">{date}</div>
    </div>
  )
})
