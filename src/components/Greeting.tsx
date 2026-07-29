import { getGreetingByMode } from '../utils'
import type { GreetingMode } from '../types'

interface GreetingProps {
  enabled: boolean
  mode: GreetingMode
  customName: string
  animation: boolean
  size: number
}

export function Greeting({ enabled, mode, customName, animation, size }: GreetingProps) {
  if (!enabled) return null

  const greeting = getGreetingByMode(mode)
  const name = customName || 'there'

  return (
    <div
      className={`text-center mb-2 ${animation ? 'animate-slide-up' : ''}`}
      style={{ fontSize: `${size}px` }}
    >
      <h1
        className="font-bold leading-tight" style={{ color: 'var(--fg)', fontSize: 'inherit' }}
      >
        {greeting}, {name}
      </h1>
    </div>
  )
}
