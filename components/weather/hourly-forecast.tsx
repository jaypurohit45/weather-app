"use client"

import type { HourlyData } from "@/lib/zip-weather-data"
import { formatTime, getWeatherEmoji, getWindDirection } from "@/lib/zip-weather-data"

interface HourlyForecastProps {
  hourlyData: HourlyData[]
}

export function HourlyForecast({ hourlyData }: HourlyForecastProps) {
  return (
    <div className="rounded-2xl bg-slate-800/50 p-4 backdrop-blur-sm">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
        Next 6 Hours · Detailed
      </h2>

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {hourlyData.map((hour, index) => {
          const rain = hour.rain ?? 0
          const showers = hour.showers ?? 0
          const totalPrecip = hour.precipitation ?? 0
          const hasRain = totalPrecip > 0
          const prob = hour.precipitation_probability ?? 0
          const feelsLike = hour.apparent_temperature
          const uv = hour.uv_index
          const gusts = hour.wind_gusts_10m
          const windDir = hour.wind_direction_10m

          return (
            <div
              key={index}
              className={`flex min-w-[90px] flex-shrink-0 flex-col items-center rounded-2xl p-3 transition-all ${
                hasRain
                  ? "bg-gradient-to-b from-blue-500/30 to-blue-600/20 ring-1 ring-blue-400/30"
                  : "bg-slate-700/50"
              }`}
            >
              {/* Time */}
              <span className="mb-1 text-xs font-medium text-slate-300">
                {formatTime(hour.time)}
              </span>

              {/* Icon */}
              <span className="mb-1 text-xl">{getWeatherEmoji(hour.weather_code)}</span>

              {/* Temp + feels like */}
              <span className="text-lg font-bold text-white">
                {Math.round(hour.temperature_2m ?? 0)}°
              </span>
              {feelsLike !== null && (
                <span className="text-[10px] text-slate-400">
                  FL {Math.round(feelsLike)}°
                </span>
              )}

              {/* Divider */}
              <div className="my-2 w-full border-t border-slate-600/50" />

              {/* Precipitation breakdown */}
              <div className="w-full space-y-0.5 text-[10px]">
                <div className="flex justify-between text-slate-400">
                  <span>Rain</span>
                  <span className={rain > 0 ? "text-blue-300 font-medium" : ""}>
                    {rain > 0 ? `${rain.toFixed(1)}mm` : "—"}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Shower</span>
                  <span className={showers > 0 ? "text-cyan-300 font-medium" : ""}>
                    {showers > 0 ? `${showers.toFixed(1)}mm` : "—"}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300 font-medium">
                  <span>Total</span>
                  <span className={hasRain ? "text-blue-200" : "text-slate-500"}>
                    {hasRain ? `${totalPrecip.toFixed(1)}mm` : "—"}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400 pt-0.5">
                  <span>Prob</span>
                  <span>{Math.round(prob)}%</span>
                </div>
              </div>

              {/* Divider */}
              <div className="my-2 w-full border-t border-slate-600/50" />

              {/* Wind */}
              <div className="w-full space-y-0.5 text-[10px] text-slate-400">
                <div className="flex justify-between">
                  <span>Wind</span>
                  <span>{Math.round(hour.wind_speed_10m ?? 0)} km/h {getWindDirection(windDir)}</span>
                </div>
                {gusts !== null && (
                  <div className="flex justify-between">
                    <span>Gust</span>
                    <span>{Math.round(gusts)} km/h</span>
                  </div>
                )}
              </div>

              {/* UV */}
              {uv !== null && uv > 0 && (
                <div className="mt-2 rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                  UV {Math.round(uv)}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
