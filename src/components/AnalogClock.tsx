import { memo } from 'react'

interface AnalogClockProps {
  size?: number
  hours: number
  minutes: number
  seconds: number
}

export const AnalogClock = memo(function AnalogClock({ size = 80, hours, minutes, seconds }: AnalogClockProps) {
  const hourAngle = ((hours % 12) * 30) + (minutes * 0.5)
  const minuteAngle = minutes * 6 + seconds * 0.1
  const secondAngle = seconds * 6
  const cx = size / 2
  const cy = size / 2
  const r = size / 2 - 4

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="mx-auto">
      <circle cx={cx} cy={cy} r={r} fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
      {Array.from({ length: 60 }).map((_, i) => {
        const a = (i * 6 - 90) * (Math.PI / 180)
        const isHour = i % 5 === 0
        const isMain = i % 15 === 0
        const inner = r * (isHour ? (isMain ? 0.82 : 0.86) : 0.91)
        const outer = r * (isHour ? (isMain ? 0.92 : 0.93) : 0.935)
        return (
          <line
            key={i}
            x1={cx + inner * Math.cos(a)}
            y1={cy + inner * Math.sin(a)}
            x2={cx + outer * Math.cos(a)}
            y2={cy + outer * Math.sin(a)}
            stroke="rgba(255,255,255,0.4)"
            strokeWidth={isHour ? (isMain ? 2 : 1.2) : 0.5}
            strokeLinecap="round"
          />
        )
      })}
      <line
        x1={cx}
        y1={cy}
        x2={cx + r * 0.5 * Math.cos((hourAngle - 90) * (Math.PI / 180))}
        y2={cy + r * 0.5 * Math.sin((hourAngle - 90) * (Math.PI / 180))}
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1={cx}
        y1={cy}
        x2={cx + r * 0.7 * Math.cos((minuteAngle - 90) * (Math.PI / 180))}
        y2={cy + r * 0.7 * Math.sin((minuteAngle - 90) * (Math.PI / 180))}
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1={cx}
        y1={cy}
        x2={cx + r * 0.8 * Math.cos((secondAngle - 90) * (Math.PI / 180))}
        y2={cy + r * 0.8 * Math.sin((secondAngle - 90) * (Math.PI / 180))}
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx={cx} cy={cy} r="3" fill="var(--accent)" />
    </svg>
  )
})
