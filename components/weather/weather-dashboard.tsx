"use client"

import { useEffect, useState, useCallback } from "react"
import { RefreshCw } from "lucide-react"
import { HeroCard } from "./hero-card"
import { HourlyForecast } from "./hourly-forecast"
import { DailyForecast } from "./daily-forecast"
import { PrecipitationChart } from "./precipitation-chart"
import { MinutelyForecast } from "./minutely-forecast"
import { LoadingSkeleton } from "./loading-skeleton"
import { ErrorState } from "./error-state"
import {
  zipWeatherData,
  getCurrentHourIndex,
  getCurrentMinutely15Index,
  type ProcessedWeatherData,
  type RawWeatherData,
} from "@/lib/zip-weather-data"

const LATITUDE = 21.0476
const LONGITUDE = 71.6231

const API_URL =
  `https://api.open-meteo.com/v1/forecast` +
  `?latitude=${LATITUDE}&longitude=${LONGITUDE}` +
  `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m` +
  `&minutely_15=temperature_2m,precipitation,precipitation_probability,wind_speed_10m,relative_humidity_2m,weather_code` +
  `&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation_probability,precipitation,rain,showers,snowfall,weather_code,cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,uv_index,is_day` +
  `&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,rain_sum,precipitation_probability_max,wind_speed_10m_max,uv_index_max,sunrise,sunset` +
  `&timezone=Asia%2FKolkata` +
  `&forecast_days=7`

export function WeatherDashboard() {
  const [weatherData, setWeatherData] = useState<ProcessedWeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchWeather = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error("Failed to fetch weather data")
      const rawData: RawWeatherData = await response.json()
      const processed = zipWeatherData(rawData)
      setWeatherData(processed)
      setLastUpdated(new Date())
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchWeather()
  }, [fetchWeather])

  if (loading && !weatherData) return <LoadingSkeleton />
  if (error && !weatherData) return <ErrorState message={error} onRetry={fetchWeather} />
  if (!weatherData) return null

  const currentIndex = getCurrentHourIndex(weatherData.hourly)
  const currentData = weatherData.hourly[currentIndex]
  const nextFiveHours = weatherData.hourly.slice(currentIndex, currentIndex + 6)
  const chartHourly = weatherData.hourly.slice(currentIndex)

  const m15Index = getCurrentMinutely15Index(weatherData.minutely15)
  const next15MinSlots = weatherData.minutely15.slice(m15Index, m15Index + 12) // next 3 hours in 15-min slots

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          {lastUpdated && (
            <p className="text-xs text-slate-500">
              Updated {lastUpdated.toLocaleTimeString()}
            </p>
          )}
        </div>
        <button
          onClick={fetchWeather}
          disabled={loading}
          className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 transition-all hover:bg-slate-700 active:scale-95 disabled:opacity-50"
        >
          <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Hero card uses live current data if available, else falls back to hourly */}
      <HeroCard currentData={weatherData.current ?? null} hourlyFallback={currentData} />

      {/* 15-min forecast — next 3 hours */}
      <MinutelyForecast data={next15MinSlots} />

      {/* Hourly — next 6 hours */}
      <HourlyForecast hourlyData={nextFiveHours} />

      {/* Multi-day hourly precipitation — the main new section */}
      <PrecipitationChart hourlyData={chartHourly} />

      {/* 7-day daily summary */}
      <DailyForecast dailyData={weatherData.daily} />
    </div>
  )
}
