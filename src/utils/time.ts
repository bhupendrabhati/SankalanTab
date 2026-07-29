export function getGreeting(hour: number): string {
  if (hour < 12) return 'Good Morning'
  if (hour < 17) return 'Good Afternoon'
  if (hour < 21) return 'Good Evening'
  return 'Good Night'
}

export function getGreetingByMode(
  mode: 'auto' | 'morning' | 'afternoon' | 'evening' | 'night'
): string {
  if (mode !== 'auto') {
    const map = {
      morning: 'Good Morning',
      afternoon: 'Good Afternoon',
      evening: 'Good Evening',
      night: 'Good Night',
    } as const
    return map[mode]
  }
  return getGreeting(new Date().getHours())
}

export function formatTime(
  date: Date,
  format: '12h' | '24h',
  showSeconds: boolean,
  timezone?: string
): string {
  const options: Intl.DateTimeFormatOptions = {
    hour: '2-digit',
    minute: '2-digit',
    ...(showSeconds && { second: '2-digit' }),
    ...(format === '12h' ? { hour12: true } : { hour12: false }),
    ...(timezone && { timeZone: timezone }),
  }
  return date.toLocaleTimeString('en-US', options)
}

export function formatDate(date: Date, dateFormat: string, timezone?: string): string {
  const options: Intl.DateTimeFormatOptions = {
    ...(timezone && { timeZone: timezone }),
  }

  switch (dateFormat) {
    case 'weekday, month day, year':
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        ...options,
      })
    case 'month/day/year':
      return date.toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
        ...options,
      })
    case 'day/month/year':
      return date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        ...options,
      })
    case 'year-month-day':
      return date.toISOString().split('T')[0]
    default:
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        ...options,
      })
  }
}

export function getTimeInTimezone(timezone: string): { time: string; date: string } {
  const now = new Date()
  return {
    time: formatTime(now, '12h', false, timezone),
    date: formatDate(now, 'weekday, month day, year', timezone),
  }
}
