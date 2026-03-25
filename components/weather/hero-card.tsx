"use client"

import { MapPin, Eye, Gauge, Sunrise, Wind } from "lucide-react"
import type { CurrentData, HourlyData } from "@/lib/zip-weather-data"
import { getWeatherDescription, getWeatherEmoji, getWindDirection } from "@/lib/zip-weather-data"

interface HeroCardProps {
  currentData: CurrentData | null
  hourlyFallback: HourlyData
}

function UVBadge({ uv }: { uv: number | null }) {
  if (uv === null) return null
  const level =
    uv <= 2 ? { label: "Low", color: "bg-green-500/30 text-green-300" } :
    uv <= 5 ? { label: "Moderate", color: "bg-yellow-500/30 text-yellow-300" } :
    uv <= 7 ? { label: "High", color: "bg-orange-500/30 text-orange-300" } :
    uv <= 10 ? { label: "Very High", color: "bg-red-500/30 text-red-300" } :
               { label: "Extreme", color: "bg-purple-500/30 text-purple-300" }
  return (
    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${level.color}`}>
      UV {Math.round(uv)} · {level.label}
    </span>
  )
}

export function HeroCard({ currentData, hourlyFallback }: HeroCardProps) {
  // Prefer live current, fall back to hourly snapshot
  const temperature = currentData?.temperature_2m ?? hourlyFallback.temperature_2m ?? 0
  const feelsLike = currentData?.apparent_temperature ?? hourlyFallback.apparent_temperature ?? null
  const cloudCover = currentData?.cloud_cover ?? hourlyFallback.cloud_cover ?? 0
  const windSpeed = currentData?.wind_speed_10m ?? hourlyFallback.wind_speed_10m ?? 0
  const windDir = currentData?.wind_direction_10m ?? hourlyFallback.wind_direction_10m ?? null
  const humidity = currentData?.relative_humidity_2m ?? hourlyFallback.relative_humidity_2m ?? 0
  const weatherCode = currentData?.weather_code ?? hourlyFallback.weather_code ?? null
  const visibility = hourlyFallback.visibility
  const uvIndex = hourlyFallback.uv_index
  const dewPoint = hourlyFallback.dew_point_2m
  const gusts = hourlyFallback.wind_gusts_10m
  const isDay = hourlyFallback.is_day

  const description = getWeatherDescription(weatherCode)
  const emoji = getWeatherEmoji(weatherCode)

  const gradientClass =
    isDay === 0
      ? "from-slate-700 via-slate-800 to-slate-900"
      : cloudCover > 70
      ? "from-slate-500 via-slate-600 to-slate-700"
      : "from-teal-500 via-cyan-500 to-blue-600"

  return (
    <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${gradientClass} p-6 text-white shadow-2xl`}>
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-cyan-300/20 blur-2xl" />

      <div className="relative z-10">
        {/* Location + badges */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span className="text-sm font-medium opacity-90">Rabhada · Gujarat</span>
          </div>
          <UVBadge uv={uvIndex} />
        </div>

        {/* Condition */}
        <div className="mb-2 flex items-center gap-2">
          <span className="text-2xl">{emoji}</span>
          <span className="text-sm font-medium opacity-80">{description}</span>
        </div>

        {/* Temperature */}
        <div className="mb-1 flex items-end gap-2">
          <span className="text-7xl font-bold tracking-tighter">{Math.round(temperature)}</span>
          <span className="mb-3 text-3xl font-light">°C</span>
        </div>
        {feelsLike !== null && (
          <p className="mb-5 text-xs opacity-70">
            Feels like {Math.round(feelsLike)}°C
            {dewPoint !== null ? ` · Dew point ${Math.round(dewPoint)}°C` : ""}
          </p>
        )}

        {/* Stats grid */}
        <div className="grid grid-cols-4 gap-2">
          <div className="flex flex-col items-center rounded-2xl bg-white/15 p-2.5 backdrop-blur-sm">
            <span className="mb-0.5 text-lg">💧</span>
            <span className="text-[10px] opacity-70">Humidity</span>
            <span className="text-xs font-bold">{Math.round(humidity)}%</span>
          </div>

          <div className="flex flex-col items-center rounded-2xl bg-white/15 p-2.5 backdrop-blur-sm">
            <Wind className="mb-0.5 h-4 w-4" />
            <span className="text-[10px] opacity-70">Wind</span>
            <span className="text-xs font-bold">
              {Math.round(windSpeed)} <span className="font-normal opacity-70">km/h</span>
            </span>
            {windDir !== null && (
              <span className="text-[10px] opacity-60">{getWindDirection(windDir)}</span>
            )}
          </div>

          <div className="flex flex-col items-center rounded-2xl bg-white/15 p-2.5 backdrop-blur-sm">
            <Gauge className="mb-0.5 h-4 w-4" />
            <span className="text-[10px] opacity-70">Gusts</span>
            <span className="text-xs font-bold">
              {gusts !== null ? `${Math.round(gusts)}` : "—"}{" "}
              <span className="font-normal opacity-70">km/h</span>
            </span>
          </div>

          <div className="flex flex-col items-center rounded-2xl bg-white/15 p-2.5 backdrop-blur-sm">
            <Eye className="mb-0.5 h-4 w-4" />
            <span className="text-[10px] opacity-70">Visibility</span>
            <span className="text-xs font-bold">
              {visibility !== null ? `${(visibility / 1000).toFixed(0)}km` : "—"}
            </span>
          </div>
        </div>

        {/* Cloud layers */}
        {(hourlyFallback.cloud_cover_low !== null) && (
          <div className="mt-3 flex gap-2 text-[10px] opacity-60">
            <span>☁ Low {Math.round(hourlyFallback.cloud_cover_low ?? 0)}%</span>
            <span>· Mid {Math.round(hourlyFallback.cloud_cover_mid ?? 0)}%</span>
            <span>· High {Math.round(hourlyFallback.cloud_cover_high ?? 0)}%</span>
          </div>
        )}
      </div>
    </div>
  )
}
