import { useState, useEffect } from 'react'

interface WeatherData {
  temp: number
  feelsLike: number
  humidity: number
  windSpeed: number
  description: string
  icon: string
  city: string
  forecast: { day: string; temp: number; icon: string }[]
}

export function useWeather(
  enabled: boolean,
  apiKey: string,
  unit: 'celsius' | 'fahrenheit',
  location: string
) {
  const [data, setData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled || !apiKey || !location) return

    const abortController = new AbortController()

    const fetchWeather = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&units=${unit === 'celsius' ? 'metric' : 'imperial'}&appid=${apiKey}`,
          { signal: abortController.signal }
        )
        if (!res.ok) throw new Error('Weather fetch failed')
        const json = await res.json()
        if (abortController.signal.aborted) return
        setData({
          temp: Math.round(json.main.temp),
          feelsLike: Math.round(json.main.feels_like),
          humidity: json.main.humidity,
          windSpeed: json.wind.speed,
          description: json.weather[0].description,
          icon: `https://openweathermap.org/img/wn/${json.weather[0].icon}@2x.png`,
          city: json.name,
          forecast: [],
        })
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setError(err instanceof Error ? err.message : 'Failed to fetch weather')
      } finally {
        if (!abortController.signal.aborted) setLoading(false)
      }
    }

    fetchWeather()

    return () => abortController.abort()
  }, [enabled, apiKey, unit, location])

  return { data, loading, error }
}
