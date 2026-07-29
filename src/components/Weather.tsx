import { useWeather } from '../hooks/useWeather'
import type { TemperatureUnit } from '../types'

interface WeatherProps {
  enabled: boolean
  apiKey: string
  unit: TemperatureUnit
  locations: string[]
}

export function Weather({ enabled, apiKey, unit, locations }: WeatherProps) {
  if (!enabled || !apiKey || locations.length === 0) return null

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-6">
      {locations.map((loc) => (
        <WeatherCard key={loc} apiKey={apiKey} unit={unit} location={loc} />
      ))}
    </div>
  )
}

function WeatherCard({ apiKey, unit, location }: { apiKey: string; unit: TemperatureUnit; location: string }) {
  const { data, loading, error } = useWeather(true, apiKey, unit, location)

  if (loading) {
    return (
      <div className="glass-card px-5 py-3 text-center">
        <div className="text-[var(--muted)] text-sm">Loading...</div>
      </div>
    )
  }

  if (error || !data) {
    return null
  }

  return (
    <div className="inline-flex items-center gap-3 glass-card px-5 py-3">
      <img src={data.icon} alt={data.description} className="w-10 h-10" />
      <div className="text-left">
        <div className="text-xs text-[var(--muted)]">{data.city}</div>
        <div className="text-xl font-semibold text-[var(--fg)]">
          {data.temp}°{unit === 'celsius' ? 'C' : 'F'}
        </div>
        <div className="text-xs text-[var(--muted)] capitalize">{data.description}</div>
      </div>
      <div className="text-xs text-[var(--subtle)] border-l border-[var(--border)] pl-3">
        <div>💧 {data.humidity}%</div>
        <div>💨 {data.windSpeed} {unit === 'celsius' ? 'm/s' : 'mph'}</div>
      </div>
    </div>
  )
}
