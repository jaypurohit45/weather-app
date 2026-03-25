"use client"

import type { Minutely15Data } from "@/lib/zip-weather-data"
import { formatTime15, getWeatherEmoji } from "@/lib/zip-weather-data"

interface MinutelyForecastProps {
  data: Minutely15Data[]
}

export function MinutelyForecast({ data }: MinutelyForecastProps) {
  if (!data.length) return null

  const maxPrecip = Math.max(...data.map((d) => d.precipitation ?? 0), 0.1)

  return (
    <div className="rounded-2xl bg-slate-800/50 p-4 backdrop-blur-sm">
      <h2 className="mb-1 text-sm font-semibold uppercase tracking-wider text-slate-400">
        15-Min Forecast · Next 3 Hours
      </h2>
      <p className="mb-4 text-[10px] text-slate-500">
        Interpolated from hourly model data for this region
      </p>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {data.map((slot, index) => {
          const precip = slot.precipitation ?? 0
          const prob = slot.precipitation_probability ?? 0
          const temp = slot.temperature_2m ?? 0
          const barH = maxPrecip > 0 ? Math.round((precip / maxPrecip) * 32) : 0

          return (
            <div
              key={index}
              className="flex min-w-[68px] flex-shrink-0 flex-col items-center gap-1 rounded-xl bg-slate-700/40 p-2"
            >
              <span className="text-[10px] font-medium text-slate-300">
                {formatTime15(slot.time)}
              </span>

              <span className="text-base">{getWeatherEmoji(slot.weather_code)}</span>

              <span className="text-xs font-bold text-white">{Math.round(temp)}°</span>

              {/* Precipitation bar */}
              <div className="flex h-8 w-4 items-end">
                <div
                  className="w-full rounded-sm bg-blue-400/70 transition-all"
                  style={{ height: `${Math.max(barH, precip > 0 ? 3 : 0)}px` }}
                />
              </div>

              <span className={`text-[10px] font-medium ${precip > 0 ? "text-blue-300" : "text-slate-500"}`}>
                {precip > 0 ? `${precip.toFixed(1)}mm` : "—"}
              </span>

              <span className="text-[10px] text-slate-400">{Math.round(prob)}%</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
