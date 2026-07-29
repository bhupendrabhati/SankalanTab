import { Play, Pause, RotateCcw, SkipForward, CircleStop } from 'lucide-react'
import { usePomodoro } from '../hooks/usePomodoro'
import { useEffect, useRef } from 'react'

interface PomodoroTimerProps {
  enabled: boolean
  workDuration: number
  breakDuration: number
  longBreakDuration: number
  sessionsBeforeLongBreak: number
  alarmSound: string
  alarmVolume: number
}

function AlarmVisualizer({ isAlarming }: { isAlarming: boolean }) {
  const barsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isAlarming || !barsRef.current) return
    const bars = barsRef.current.querySelectorAll<HTMLDivElement>('.bar')
    const anim = setInterval(() => {
      bars.forEach((bar) => {
        const h = 8 + Math.random() * 48
        bar.style.height = `${h}px`
      })
    }, 120)
    return () => clearInterval(anim)
  }, [isAlarming])

  return (
    <div ref={barsRef} className="flex items-center justify-center gap-[3px] h-16">
      {Array.from({ length: 24 }).map((_, i) => (
        <div
          key={i}
          className="bar w-[4px] rounded-full transition-all duration-100"
          style={{
            height: isAlarming ? `${8 + Math.random() * 48}px` : '4px',
            background: isAlarming
              ? `linear-gradient(to top, var(--accent), ${i % 2 === 0 ? '#f59e0b' : '#ef4444'})`
              : 'rgba(255,255,255,0.1)',
            boxShadow: isAlarming ? '0 0 6px var(--accent)' : 'none',
            opacity: isAlarming ? 0.9 : 0.3,
          }}
        />
      ))}
    </div>
  )
}

export function PomodoroTimer({
  enabled,
  workDuration,
  breakDuration,
  longBreakDuration,
  sessionsBeforeLongBreak,
  alarmSound,
  alarmVolume,
}: PomodoroTimerProps) {
  const {
    mode,
    isRunning,
    minutes,
    seconds,
    progress,
    sessionsCompleted,
    isAlarming,
    start,
    pause,
    reset,
    skip,
    stopAlarm,
  } = usePomodoro({ workDuration, breakDuration, longBreakDuration, sessionsBeforeLongBreak, alarmSound, alarmVolume })

  if (!enabled) return null

  const modeColors = {
    work: 'text-[var(--accent)]',
    break: 'text-[#22c55e]',
    'long-break': 'text-[#3b82f6]',
  }

  const modeLabels = {
    work: 'Focus',
    break: 'Break',
    'long-break': 'Long Break',
  }

  return (
    <div className="glass-card p-5 mb-10 animate-fade-in">
      <div className="flex gap-6">
        <div className="flex flex-col items-center flex-1 min-w-0">
          <div className="text-xs uppercase tracking-wider text-[var(--muted)] mb-3">
            {modeLabels[mode]} — Session {sessionsCompleted + 1}
          </div>

          <div className="w-32 h-32 mx-auto rounded-full bg-[var(--glass-bg)] backdrop-blur-md border border-[var(--glass-border)] flex items-center justify-center mb-4 relative shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <svg className={`absolute inset-0 w-full h-full -rotate-90 ${modeColors[mode]}`}>
              <circle
                cx="64"
                cy="64"
                r="58"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="4"
              />
              <circle
                cx="64"
                cy="64"
                r="58"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 58}`}
                strokeDashoffset={`${2 * Math.PI * 58 * (1 - progress)}`}
                style={{ transition: 'stroke-dashoffset 1s linear', filter: 'drop-shadow(0 0 6px currentColor)' }}
              />
            </svg>
            <span className="text-3xl font-bold text-[var(--fg)] tabular-nums relative z-10">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>

          <div className="flex justify-center gap-3">
            {isRunning ? (
              <button onClick={pause} className="visionos-btn-primary p-3 rounded-full">
                <Pause className="w-5 h-5" />
              </button>
            ) : (
              <button onClick={start} className="visionos-btn-primary p-3 rounded-full">
                <Play className="w-5 h-5" />
              </button>
            )}
            <button onClick={reset} className="visionos-btn-icon w-11 h-11">
              <RotateCcw className="w-5 h-5" />
            </button>
            <button onClick={skip} className="visionos-btn-icon w-11 h-11">
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="w-px bg-[var(--glass-border)] self-stretch" />

        <div className="flex flex-col items-center justify-center flex-1 min-w-0 gap-4">
          <AlarmVisualizer isAlarming={isAlarming} />
          <button
            onClick={stopAlarm}
            disabled={!isAlarming}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
              isAlarming
                ? 'bg-red-500/20 text-red-400 border border-red-500/40 hover:bg-red-500/30 hover:border-red-500/60'
                : 'bg-[var(--glass-bg)] text-[var(--muted)] border border-[var(--glass-border)] cursor-not-allowed'
            }`}
          >
            <CircleStop className="w-4 h-4" />
            Stop Alarm
          </button>
        </div>
      </div>
    </div>
  )
}
