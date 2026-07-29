import { useState, useEffect } from 'react'
import { formatTime, formatDate } from '../utils'

export function useTime(format: '12h' | '24h', showSeconds: boolean, dateFormat: string, enabled = true) {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    if (!enabled) return
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [enabled])

  return {
    time: formatTime(now, format, showSeconds),
    date: formatDate(now, dateFormat),
    hours: now.getHours(),
    minutes: now.getMinutes(),
    seconds: now.getSeconds(),
  }
}
